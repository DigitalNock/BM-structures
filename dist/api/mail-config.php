<?php
/**
 * Mail settings for api/contact.php (Hostinger / any PHP hosting).
 * This file is never shown to visitors (see api/.htaccess).
 *
 * Gmail:     host smtp.gmail.com, port 465, user = full Gmail address,
 *            pass = 16-letter App Password (Google Account → Security →
 *            2-Step Verification → App passwords). NOT the normal password.
 * Hostinger: host smtp.hostinger.com, port 465, user/pass of a mailbox you
 *            created in hPanel → Emails (once bmstructural.in email is set up).
 */
return [
    'smtp_host' => 'smtp.gmail.com',
    'smtp_port' => 465,                      // 465 = SSL, 587 = STARTTLS
    'smtp_user' => 'testmaildigitalnock@gmail.com',
    'smtp_pass' => 'hknh xgym mhmr oomx',

    'from' => 'testmaildigitalnock@gmail.com', // normally the same as smtp_user
    'to' => ['testmaildigitalnock@gmail.com'], // who receives enquiries (add more in the list)

    'send_autoreply' => true,               // thank-you email to the customer
    'company_name' => 'B M Structural Engineering Solutions',
    'company_phone' => '+91 99001 62497',
    'company_website' => 'www.bmstructural.in',
];