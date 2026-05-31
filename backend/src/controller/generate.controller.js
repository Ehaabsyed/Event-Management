import passModal from "../models/pass.model.js";
import { v4 as uuidv4 } from "uuid";
import qrCode from "qrcode";
import sendMail from "../utils/brevoMail.js";
import { qrEmailTemplate } from "../templates/PassTemplate.js";
import fs from "fs";
import { generateTicketPdf } from "../utils/generateTicketPdf.js";
export const generatePass = async (req, res) => {
  // console.log("Generate Pass Request Body:", req.body);
  const { name, email, phone } = req.body.userData;
  // console.log(name,email,phone);

  if (!name || !email) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const pass = await passModal.findOne({ email });
  if (pass) {
    return res.json({
      sucess: false,
      exist: true,
      message: "Pass already generated for this email",
      email: pass.email,
    });
  }
  const shortId = uuidv4().replace(/-/g, "").slice(0, 6);
  const ticketId = `TICKET-${shortId}`;
  //save details in qr(need only email and id)
  const qrData = `Email: ${email}\nID: TICKET-${shortId}`;
  //generate qr
  const qrImage = await qrCode.toDataURL(qrData);

  const newPass = new passModal({
    name,
    email,
    phone,
    ticketId: "TICKET-" + shortId,
    eventName: "Tech Conference 2024",
    eventDate: new Date("2024-12-15"),
    eventTime: "10:00 AM",
    qrCode: qrImage,
    location: "Convention Center Hall A",
    city: "Mangalore",
  });
  await newPass.save();
  // after saving newPass

  res.status(201).json({
    success: true,
    exist: false,
    message: "Pass generated successfully",
    pass: newPass,
  });
  const pdfPath = await generateTicketPdf({
    name,
    email,
    ticketId,
    eventName: "Tech Conference 2024",
    eventDate: "15 December 2024",
    eventTime: "10:00 AM",
    location: "Convention Center Hall A",
    city: "Mangalore",
    qrImage,
  });
  sendMail(
    email,
    "🎟 Your Event Ticket (PDF)",
    qrEmailTemplate({ name, ticketId }),
    [
      {
        content: fs.readFileSync(pdfPath).toString("base64"),
        name: `${ticketId}.pdf`,
      },
    ]
  );
};
