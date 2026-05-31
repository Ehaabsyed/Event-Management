import SibApiV3Sdk from "sib-api-v3-sdk";

const client = SibApiV3Sdk.ApiClient.instance;
client.authentications["api-key"].apiKey = process.env.BREVO_API_KEY;

const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

const sendMail = async (to, subject, html, attachments = []) => {
  try {
    await tranEmailApi.sendTransacEmail({
      sender: {
        email: "testehaabsyed@gmail.com",
        name: "QR Event Manager",
      },
      to: [{ email: to }],
      subject,
      htmlContent: html,
      attachment: attachments,
    });

    console.log("📧 Email sent with PDF ticket");
  } catch (error) {
    console.error("❌ Email failed:", error.message);
  }
};

export default sendMail;

