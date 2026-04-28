import {
  Injectable,
  Logger,
} from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private lastLogTime = 0;

  constructor(
    private readonly mailerService: MailerService,
  ) {}

  async sendEmail(
    to: string,
    subject: string,
    text: string,
  ) {
    const emailTemplate = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                }
                .container {
                    padding: 20px;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                    max-width: 600px;
                    margin: 0 auto;
                    background-color: #f9f9f9;
                }
                .header {
                    font-size: 24px;
                    margin-bottom: 20px;
                }
                .content {
                    font-size: 18px;
                    margin-bottom: 20px;
                }
                .footer {
                    font-size: 16px;
                    color: #666;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>${subject}</h2><br>
                    New Info From NewsLetter !!!
                </div>
                <div class="content">
                    ${text}
                </div>
                <div class="footer">
                    Thank you,<br>
                    Team NewsLetter
                </div>
            </div>
        </body>
        </html>
        `;

    if (process.env.MAILGUN_PASS === 'replace-with-mail-password') {
      const now = Date.now();
      if (now - this.lastLogTime > 5000) {
        this.lastLogTime = now;
        
        const clickMatch = text.match(/http:\/\/localhost:8000\/api\/click-stats\/t\/[a-zA-Z0-9.\-_]+/);
        const openMatch = text.match(/http:\/\/localhost:8000\/api\/click-stats\/o\/[a-zA-Z0-9.\-_]+/);
        
        if (clickMatch || openMatch) {
          this.logger.debug(`\n============================\n🧪 DUMMY MODE TEST LINKS 🧪\n============================`);
        }
        if (clickMatch) {
          this.logger.debug(`Click Event: ${clickMatch[0]}`);
        }
        if (openMatch) {
          this.logger.debug(`Open Event:  ${openMatch[0]}`);
        }
        if (clickMatch || openMatch) {
          this.logger.debug(`============================\n`);
        }
      }
      
      return;
    }

    await this.mailerService.sendMail({
      to,
      subject,
      html: emailTemplate,
    });
  }
}
