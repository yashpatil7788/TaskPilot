const nodemailer = require('nodemailer');

// Create reusable transporter object using SMTP transport
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "ansh54052@gmail.com", // your Gmail address
        pass: "zged zkdf cqxu fjdo", // your Gmail App Password
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Function to send invite email
const sendInviteEmail = async (recipientEmail, inviteToken) => {
    const inviteUrl = `http://localhost:5173/register?token=${inviteToken}`;

    const mailOptions = {
        from: 'TaskPilot Team <ansh54052@gmail.com>',
        to: recipientEmail,
        subject: 'Invitation to join TaskPilot',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>Invitation to TaskPilot</title>
            </head>
            <body>
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #0f5132;">Welcome to TaskPilot!</h2>
                    <p>You have been invited to join TaskPilot. Please use this link to create your account:</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${inviteUrl}" style="
                            background-color: #0f5132;
                            color: white;
                            padding: 12px 24px;
                            text-decoration: none;
                            border-radius: 4px;
                            font-weight: bold;
                            display: inline-block;
                        ">Create Your Account</a>
                    </div>
                    <p>Your invitation link: <a href="${inviteUrl}">${inviteUrl}</a></p>
                    <p><strong>Note:</strong> This invitation will expire in 7 days.</p>
                    <p style="color: #666; font-size: 12px; margin-top: 30px;">
                        If you did not request this invitation, please ignore this email.
                    </p>
                </div>
            </body>
            </html>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully:', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw new Error('Failed to send email: ' + error.message);
    }
};

module.exports = {
    sendInviteEmail
};