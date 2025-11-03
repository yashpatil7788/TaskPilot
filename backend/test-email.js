require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
    // Create test account
    const testAccount = await nodemailer.createTestAccount();
    
    console.log('Test Account:', testAccount);

    // Create transporter with test account
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD // Using app password instead of regular password
        }
    });

    try {
        // Send test email
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: 'ansh54052@gmail.com', // the email you provided
            subject: 'Test Email from TaskPilot',
            text: 'This is a test email to verify the email configuration.',
            html: '<b>This is a test email to verify the email configuration.</b>'
        });

        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    } catch (error) {
        console.error('Error details:', error);
    }
}

testEmail();