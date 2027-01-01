<?php
// Receives the website's enquiry forms and emails each enquiry through the mailbox
// described in config.php. That file is written during the deploy from the repository
// secrets on GitHub; it is not kept in the repository.

declare(strict_types=1);

mb_internal_encoding('UTF-8');

// The visitor's address can be shared by many people (an office, a mobile network, the
// hosting's own network), so the limit only has to stop floods, not ordinary use.
const MAX_PER_WINDOW = 20;    // enquiries allowed from one address...
const WINDOW_SECONDS = 600;   // ...in this many seconds

$wantsJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function finish(int $status, string $result): void
{
    global $wantsJson;
    header('Cache-Control: no-store');
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $result === 'sent', 'result' => $result]);
        exit;
    }
    // A browser without JavaScript gets a small page of its own.
    $back = '/contact';
    $referer = parse_url($_SERVER['HTTP_REFERER'] ?? '');
    if (is_array($referer) && ($referer['host'] ?? '') === site_host() && isset($referer['path'])) {
        $back = $referer['path'];
    }
    $texts = [
        'sent' => ['Thank you', 'We have received your enquiry and will call you back.'],
        'invalid' => ['Please check the form', 'Your name and a valid phone number are needed. If you gave an email address, check it too.'],
        'too_many' => ['Please try again shortly', 'Several enquiries were sent in a short time. Please try again in a few minutes.'],
    ];
    [$title, $text] = $texts[$result] ?? ['Sorry, that did not go through', 'Your enquiry could not be sent. Please call or email us using the details on our Contact page.'];
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>' . htmlspecialchars($title) . '</title>'
        . '<style>body{font-family:system-ui,sans-serif;max-width:520px;margin:18vh auto;padding:0 24px;color:#222;line-height:1.6}'
        . 'h1{font-size:28px;margin:0 0 12px}a{color:#b1241a}</style></head><body>'
        . '<h1>' . htmlspecialchars($title) . '</h1><p>' . htmlspecialchars($text) . '</p>'
        . '<p><a href="' . htmlspecialchars($back) . '">Back to the website</a></p></body></html>';
    exit;
}

function site_host(): string
{
    return strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
}

function one_line(string $key, int $max): string
{
    $value = (string) ($_POST[$key] ?? '');
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

function too_many_requests(): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/enquiry-' . hash('sha256', __DIR__ . '|' . $ip);
    $now = time();
    $times = [];
    if (is_file($file)) {
        $times = array_filter(
            array_map('intval', explode(',', (string) @file_get_contents($file))),
            fn (int $t) => $t > $now - WINDOW_SECONDS
        );
    }
    if (count($times) >= MAX_PER_WINDOW) {
        return true;
    }
    $times[] = $now;
    @file_put_contents($file, implode(',', $times), LOCK_EX);
    return false;
}

function smtp_read($socket): array
{
    $text = '';
    while (($line = fgets($socket, 1024)) !== false) {
        $text .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') {
            break;
        }
    }
    if ($text === '') {
        throw new RuntimeException('The mail server closed the connection.');
    }
    return [(int) substr($text, 0, 3), $text];
}

function smtp_command($socket, ?string $command, array $expect, string $label): string
{
    if ($command !== null) {
        fwrite($socket, $command . "\r\n");
    }
    [$code, $text] = smtp_read($socket);
    if (!in_array($code, $expect, true)) {
        // The label is used so that passwords never end up in the error log.
        throw new RuntimeException($label . ' was refused: ' . trim($text));
    }
    return $text;
}

function send_mail(array $config, string $replyTo, string $subject, string $body): void
{
    $host = (string) $config['smtp_host'];
    $port = (int) ($config['smtp_port'] ?: 465);
    $user = (string) $config['smtp_username'];
    $from = (string) ($config['mail_from'] ?: $user);
    $to = array_values(array_filter(array_map('trim', explode(',', (string) ($config['mail_to'] ?: $user)))));
    $verify = ($config['smtp_verify_tls'] ?? true) !== false;

    $context = stream_context_create(['ssl' => [
        'verify_peer' => $verify,
        'verify_peer_name' => $verify,
        'allow_self_signed' => !$verify,
        'peer_name' => $host,
    ]]);
    $address = ($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $socket = @stream_socket_client($address, $errno, $error, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException('Could not connect to the mail server: ' . $error);
    }
    stream_set_timeout($socket, 20);

    try {
        $name = site_host() ?: 'localhost';
        smtp_command($socket, null, [220], 'The connection');
        $hello = smtp_command($socket, 'EHLO ' . $name, [250], 'EHLO');
        if ($port !== 465) {
            // Never send the password over a connection that is not encrypted.
            if (stripos($hello, 'STARTTLS') === false) {
                throw new RuntimeException('The mail server does not offer an encrypted connection on this port.');
            }
            smtp_command($socket, 'STARTTLS', [220], 'STARTTLS');
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('Could not start the encrypted connection.');
            }
            smtp_command($socket, 'EHLO ' . $name, [250], 'EHLO');
        }
        smtp_command($socket, 'AUTH LOGIN', [334], 'AUTH');
        smtp_command($socket, base64_encode($user), [334], 'The mailbox username');
        smtp_command($socket, base64_encode((string) $config['smtp_password']), [235], 'The mailbox login');
        smtp_command($socket, 'MAIL FROM:<' . $from . '>', [250], 'The sender address');
        foreach ($to as $recipient) {
            smtp_command($socket, 'RCPT TO:<' . $recipient . '>', [250, 251], 'The recipient address');
        }
        smtp_command($socket, 'DATA', [354], 'DATA');

        $headers = [
            'Date: ' . date('r'),
            'From: ' . mb_encode_mimeheader('CSS website', 'UTF-8') . ' <' . $from . '>',
            'To: ' . implode(', ', $to),
            'Subject: ' . mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n"),
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $name . '>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];
        if ($replyTo !== '') {
            $headers[] = 'Reply-To: ' . $replyTo;
        }
        $message = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($body), 76, "\r\n");
        smtp_command($socket, $message . '.', [250], 'The message');
        fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

// ---------------------------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    $wantsJson = true;
    finish(405, 'post_only');
}

// Only accept forms sent from this website's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== site_host()) {
    finish(403, 'failed');
}

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : null;
if (!is_array($config) || empty($config['smtp_host']) || empty($config['smtp_username']) || empty($config['smtp_password'])) {
    finish(503, 'not_configured');
}

// A hidden field that people never see. Only automated spam fills it in, so
// pretend it worked and send nothing.
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    finish(200, 'sent');
}

$name = one_line('Name', 100);
$phone = one_line('Phone', 30);
$email = one_line('Email', 150);
$service = one_line('Service', 100);
$page = one_line('Page', 300);
$message = trim(mb_substr((string) ($_POST['Message'] ?? ''), 0, 5000));

$phoneDigits = preg_replace('/\D/', '', $phone) ?? '';
if ($name === '' || strlen($phoneDigits) < 7 || strlen($phoneDigits) > 15
    || ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false)) {
    finish(422, 'invalid');
}

if (too_many_requests()) {
    finish(429, 'too_many');
}

$body = "New enquiry from the website\n\n"
    . 'Name:    ' . $name . "\n"
    . 'Phone:   ' . $phone . "\n"
    . 'Email:   ' . ($email !== '' ? $email : '(not given)') . "\n"
    . 'Service: ' . ($service !== '' ? $service : '(not chosen)') . "\n"
    . ($page !== '' ? 'Page:    ' . $page . "\n" : '')
    . "\nMessage:\n" . ($message !== '' ? $message : '(none)') . "\n";
$subject = 'Website enquiry: ' . ($service !== '' ? $service . ' - ' : '') . $name;

try {
    send_mail($config, $email, $subject, $body);
} catch (Throwable $problem) {
    error_log('Enquiry form: ' . $problem->getMessage());
    finish(502, 'failed');
}

finish(200, 'sent');
