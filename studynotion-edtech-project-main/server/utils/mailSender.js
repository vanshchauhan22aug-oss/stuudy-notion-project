const fetch = require("node-fetch");
const mailSender = async (email, title, body) => {
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Studynotion", email: process.env.MAIL_USER },
        to: [{ email }],
        subject: title,
        htmlContent: body,
      }),
    });
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error.message);
    return error.message;
  }
};

module.exports = mailSender;
