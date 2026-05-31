import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateTicketPdf = (data) => {
  return new Promise((resolve, reject) => {
    const {
      name,
      email,
      ticketId,
      eventName,
      eventDate,
      eventTime,
      location,
      city,
      qrImage,
    } = data;

    // 📂 tickets folder
    const ticketsDir = path.join(process.cwd(), "tickets");
    if (!fs.existsSync(ticketsDir)) {
      fs.mkdirSync(ticketsDir);
    }

    const filePath = path.join(ticketsDir, `${ticketId}.pdf`);
    const doc = new PDFDocument({ size: "A4", margin: 50 });
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    // 🎟 TITLE
    doc
      .fontSize(24)
      .text("EVENT ENTRY PASS", { align: "center" })
      .moveDown(2);

    // 👤 USER DETAILS
    doc.fontSize(14);
    doc.text(`Name: ${name}`);
    doc.text(`Email: ${email}`);
    doc.text(`Ticket ID: ${ticketId}`);
    doc.moveDown();

    // 📅 EVENT DETAILS
    doc.text(`Event: ${eventName}`);
    doc.text(`Date: ${eventDate}`);
    doc.text(`Time: ${eventTime}`);
    doc.text(`Location: ${location}, ${city}`);
    doc.moveDown(2);

    // 🔳 QR CODE
    const qrBuffer = Buffer.from(qrImage.split(",")[1], "base64");
    doc.image(qrBuffer, {
      fit: [200, 200],
      align: "center",
    });

    doc.moveDown(2);
    doc
      .fontSize(10)
      .text("This QR code is valid for one-time entry only.", {
        align: "center",
      });

    doc.end();

    stream.on("finish", () => resolve(filePath));
    stream.on("error", reject);
  });
};
