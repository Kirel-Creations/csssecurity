#!/usr/bin/env python3
"""Writes the mailbox settings for the enquiry forms into the built site.

The deploy workflow runs this after the build. It reads the mailbox details from the
repository secrets (passed in as environment variables) and writes them to
dist/form/config.php, which public/form/send.php reads when a visitor sends an enquiry.
The file is never committed to the repository.
"""
import base64
import json
import os
import re
import secrets
import sys

target = sys.argv[1] if len(sys.argv) > 1 else "dist/form/config.php"


def setting(name):
    return os.environ.get(name, "").strip()


missing = [name for name in ("SMTP_HOST", "SMTP_USERNAME", "SMTP_PASSWORD") if not setting(name)]
if missing:
    print(
        "::warning::The enquiry forms are not connected to a mailbox yet. "
        f"Missing repository secrets: {', '.join(missing)}. "
        "Until they are added, the forms open the visitor's own mail app."
    )
    sys.exit(0)

# Accept a host typed as smtp://mail.example.com:465/ as well as plain mail.example.com
host = re.sub(r"^[a-z]+://", "", setting("SMTP_HOST"), flags=re.I).strip("/")
port = setting("SMTP_PORT")
if ":" in host:
    host, _, port_in_host = host.partition(":")
    port = port or port_in_host
if port and not port.isdigit():
    sys.exit(f"::error::SMTP_PORT must be a number such as 465 or 587, not '{port}'.")

config = {
    "smtp_host": host,
    "smtp_port": int(port or 465),
    "smtp_username": setting("SMTP_USERNAME"),
    "smtp_password": os.environ["SMTP_PASSWORD"].strip("\r\n"),
    # Where enquiries are delivered. Empty means the mailbox itself.
    "mail_to": setting("ENQUIRY_TO"),
    # Makes the file different on every deploy, so nothing can be worked out from its checksum.
    "salt": secrets.token_hex(32),
}
if setting("SMTP_VERIFY_TLS").lower() == "false":  # local testing only
    config["smtp_verify_tls"] = False

encoded = base64.b64encode(json.dumps(config).encode()).decode()
os.makedirs(os.path.dirname(target), exist_ok=True)
with open(target, "w") as handle:
    handle.write(f"<?php return json_decode(base64_decode('{encoded}'), true);\n")
print(f"Enquiry forms connected: mail goes out through {host} on port {config['smtp_port']}.")
