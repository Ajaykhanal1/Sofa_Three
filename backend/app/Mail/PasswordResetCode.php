<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * The code a customer needs to set a new password.
 */
class PasswordResetCode extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public string $code) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Your SofaShop password reset code');
    }

    public function content(): Content
    {
        return new Content(
            text: "Your SofaShop password reset code is {$this->code}.\n\n"
                ."It expires in 15 minutes.\n\n"
                ."If you did not ask for this, you can ignore this email - your password stays as it is.",
        );
    }
}
