<?php
/**
 * POST /api/contact.php: sends website enquiries by email (for Hostinger / PHP hosting).
 * Used by every form on the site (quote popup, FAQ form, Contact page).
 *  1. Emails the enquiry to the company (to: in mail-config.php)
 *  2. Sends a short thank-you email to the customer
 * Settings: api/mail-config.php. No extra libraries needed (built-in SMTP client).
 */
header('Content-Type: application/json; charset=utf-8');

function reply($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'Method not allowed']);

$cfg  = require __DIR__ . '/mail-config.php';
$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) $body = $_POST;

// spam trap: real visitors never fill the hidden "website" field
if (!empty($body['website'])) reply(200, ['ok' => true]);

$val = function ($k) use ($body) { return trim(mb_substr((string)($body[$k] ?? ''), 0, 3000)); };
$name = $val('name'); $phone = $val('phone'); $email = $val('email');
if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(400, ['ok' => false, 'error' => 'Please fill in your name, phone and a valid email.']);
}
if (strpos($cfg['smtp_pass'], 'PUT-') === 0) {
    reply(500, ['ok' => false, 'error' => 'Mail is not set up on the server (add the password in api/mail-config.php). Please call us.']);
}

$FIELDS = [
    'name' => 'Name', 'company' => 'Company', 'phone' => 'Phone', 'email' => 'Email',
    'type' => 'Requirement', 'area' => 'Approx. area (sq ft)', 'location' => 'Project location',
    'message' => 'Message', 'source' => 'Form', 'page' => 'Page',
];
$e = function ($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); };
$rows = ''; $text = '';
foreach ($FIELDS as $k => $label) {
    $v = $val($k);
    if ($v === '') continue;
    $rows .= '<tr><td style="padding:8px 12px;background:#f1f3f6;font:600 13px Arial;color:#4a5361;width:170px;vertical-align:top">' . $label .
             '</td><td style="padding:8px 12px;font:14px Arial;color:#1f242b;white-space:pre-wrap">' . $e($v) . '</td></tr>';
    $text .= "$label: $v\n";
}
$html = '<div style="max-width:640px;margin:auto;border:1px solid #e3e7ec">'
      . '<div style="background:#282e36;color:#fff;padding:18px 20px;font:700 18px Arial">New website enquiry</div>'
      . '<table style="width:100%;border-collapse:collapse">' . $rows . '</table>'
      . '<div style="padding:14px 20px;font:12px Arial;color:#7e8a9a">Reply to this email to answer ' . $e($name) . ' directly.</div></div>';

/* ---------------- tiny SMTP client (SSL 465 or STARTTLS 587) ---------------- */
function smtp_send($cfg, $to, $subject, $html, $text, $replyTo = null, $replyName = '') {
    $port = (int)$cfg['smtp_port'];
    $host = ($port === 465 ? 'ssl://' : 'tcp://') . $cfg['smtp_host'];
    $fp = @stream_socket_client("$host:$port", $errno, $errstr, 20);
    if (!$fp) throw new Exception("cannot reach the mail server ($errstr)");
    stream_set_timeout($fp, 20);
    $read = function () use ($fp) {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) { $data .= $line; if (isset($line[3]) && $line[3] === ' ') break; }
        return $data;
    };
    $cmd = function ($c, $expect) use ($fp, $read) {
        if ($c !== null) fwrite($fp, $c . "\r\n");
        $r = $read();
        if (!in_array((int)substr($r, 0, 3), (array)$expect, true)) throw new Exception(trim($r));
        return $r;
    };
    $cmd(null, 220);
    $cmd('EHLO bmstructural.in', 250);
    if ($port !== 465) {
        $cmd('STARTTLS', 220);
        stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        $cmd('EHLO bmstructural.in', 250);
    }
    $cmd('AUTH LOGIN', 334);
    $cmd(base64_encode($cfg['smtp_user']), 334);
    try { $cmd(base64_encode(preg_replace('/\s+/', '', $cfg['smtp_pass'])), 235); }
    catch (Exception $ex) { throw new Exception('mail login failed'); }
    $cmd('MAIL FROM:<' . $cfg['from'] . '>', 250);
    foreach ((array)$to as $rcpt) $cmd('RCPT TO:<' . trim($rcpt) . '>', [250, 251]);
    $cmd('DATA', 354);

    $b = 'b' . bin2hex(random_bytes(8));
    $enc = function ($s) { return '=?UTF-8?B?' . base64_encode($s) . '?='; };
    $h  = 'Date: ' . date('r') . "\r\n";
    $h .= 'From: ' . $enc($cfg['company_name']) . ' <' . $cfg['from'] . ">\r\n";
    $h .= 'To: ' . implode(', ', (array)$to) . "\r\n";
    if ($replyTo) $h .= 'Reply-To: ' . $enc($replyName) . ' <' . $replyTo . ">\r\n";
    $h .= 'Subject: ' . $enc($subject) . "\r\n";
    $h .= 'Message-ID: <' . bin2hex(random_bytes(12)) . '@bmstructural.in>' . "\r\n";
    $h .= "MIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$b\"\r\n\r\n";
    $msg  = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));
    $msg .= "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html));
    $msg .= "--$b--\r\n";
    $data = $h . $msg;
    $data = preg_replace('/^\./m', '..', $data); // dot-stuffing
    fwrite($fp, $data . "\r\n.\r\n");
    $cmd(null, 250);
    fwrite($fp, "QUIT\r\n");
    fclose($fp);
}

try {
    // 1. enquiry to the company
    $type = $val('type');
    smtp_send($cfg, $cfg['to'], 'New enquiry: ' . $name . ($type ? ' · ' . $type : ''), $html, $text, $email, $name);

    // 2. thank-you to the customer (a failure here does not fail the request)
    if (!empty($cfg['send_autoreply'])) {
        try {
            $c = $cfg['company_name'];
            $thanks = '<div style="max-width:560px;margin:auto;font:15px/1.6 Arial;color:#1f242b">'
                    . '<p>Dear ' . $e($name) . ',</p>'
                    . '<p>Thank you for contacting <b>' . $e($c) . '</b>. Our engineering team will get back to you within one working day.</p>'
                    . '<p style="color:#4a5361">Phone: ' . $e($cfg['company_phone']) . '<br>' . $e($cfg['company_website']) . '</p>'
                    . '<p style="color:#7e8a9a;font-size:12px">Experience · Dedication · Excellence</p></div>';
            smtp_send($cfg, [$email], 'We received your enquiry · ' . $c, $thanks,
                "Dear $name,\n\nThank you for contacting $c. Our engineering team will get back to you within one working day.\n\nPhone: {$cfg['company_phone']}\n{$cfg['company_website']}");
        } catch (Exception $ex) { error_log('Auto-reply failed: ' . $ex->getMessage()); }
    }
    reply(200, ['ok' => true]);
} catch (Exception $ex) {
    error_log('Mail error: ' . $ex->getMessage());
    $m = $ex->getMessage();
    $reason = (strpos($m, 'login') !== false || strpos($m, 'cannot reach') !== false) ? $m : 'mail server refused';
    reply(500, ['ok' => false, 'error' => "Could not send your enquiry ($reason). Please call us or try again."]);
}
