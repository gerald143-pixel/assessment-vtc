<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use Symfony\Component\Filesystem\Filesystem;

class EmailService
{
    public function __construct(
        private string $projectDir
    ) {
    }

    public function sendConfirmationEmail(User $user): void
    {
        $emailsDir = $this->projectDir . '/var/emails';
        
        // Ensure directory exists
        $filesystem = new Filesystem();
        if (!$filesystem->exists($emailsDir)) {
            $filesystem->mkdir($emailsDir);
        }

        $confirmationUrl = "http://localhost:8081/api/auth/confirm/{$user->getConfirmationToken()}";
        
        $emailContent = $this->generateEmailContent($user, $confirmationUrl);
        
        $filename = sprintf(
            '%s/confirmation_%s_%s.html',
            $emailsDir,
            $user->getId(),
            date('Y-m-d_H-i-s')
        );
        
        file_put_contents($filename, $emailContent);
    }

    private function generateEmailContent(User $user, string $confirmationUrl): string
    {
        return sprintf('
<!DOCTYPE html>
<html>
<head>
    <title>Email Confirmation - VTC Challenge</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #007bff; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .button { 
            display: inline-block; 
            padding: 12px 24px; 
            background: #28a745; 
            color: white; 
            text-decoration: none; 
            border-radius: 5px; 
            margin: 20px 0;
        }
        .footer { padding: 20px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to VTC Challenge!</h1>
        </div>
        <div class="content">
            <h2>Hello %s!</h2>
            <p>Thank you for registering with VTC Challenge. To complete your registration and start using your account, please confirm your email address by clicking the button below:</p>
            
            <a href="%s" class="button">Confirm Email Address</a>
            
            <p>If the button doesn\'t work, you can also copy and paste this link into your browser:</p>
            <p><a href="%s">%s</a></p>
            
            <p>This confirmation link will expire in 24 hours for security reasons.</p>
            
            <p>If you didn\'t create an account with us, please ignore this email.</p>
            
            <p>Best regards,<br>The VTC Challenge Team</p>
        </div>
        <div class="footer">
            <p>This email was sent on %s</p>
            <p>VTC Challenge Application - Email Confirmation System</p>
        </div>
    </div>
</body>
</html>',
            $user->getFullName(),
            $confirmationUrl,
            $confirmationUrl,
            $confirmationUrl,
            date('Y-m-d H:i:s')
        );
    }
}
