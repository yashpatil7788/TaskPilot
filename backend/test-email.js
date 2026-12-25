require('dotenv').config();
const { sendEmail } = require('./utils/mailer');

async function main() {
  const to = process.env.TEST_EMAIL_TO;
  if (!to) throw new Error('Set TEST_EMAIL_TO to an address you control');
  await sendEmail({ to, subject: 'TaskPilot email test', html: '<p>TaskPilot email is working.</p>', text: 'TaskPilot email is working.' });
  console.log('Test email submitted');
}

main().catch(() => {
  console.error('Email test failed. Check your sender and email provider configuration.');
  process.exitCode = 1;
});
