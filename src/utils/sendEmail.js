const formData = require('form-data');
const Mailgun = require('mailgun.js');
const mailgun = new Mailgun(formData);
const mg = mailgun.client({username: 'api', key: process.env.MAILGUN_API_KEY});


const sendUserEmail = async (userEmail, subject, text, html) => {

  mg.messages.create(process.env.MAILGUN_DOMAIN_NAME, {
      from: `RecruitBridge ${process.env.EMAIL_HOST}`,
      to: userEmail,
      subject: subject,
      text: text,
      html: html
    })
    .then(msg => console.log(msg)) // logs response data
    .catch(err => console.error(err)); // logs any error
}

module.exports = sendUserEmail

