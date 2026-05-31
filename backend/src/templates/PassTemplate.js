export const qrEmailTemplate = ({
  name,
  ticketId,
  eventName,
  eventDate,
  eventTime,
  location,
  city,
  qrImage,
}) => {
  return `
  <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
    <div style="max-width:600px; margin:auto; background:#ffffff; padding:20px; border-radius:8px;">
      
      <h2 style="color:#333;">🎟 Event Pass Confirmed</h2>

      <p>Hello <strong>${name}</strong>,</p>
      <p>Your pass for <strong>${eventName}</strong> has been successfully generated.</p>

      <hr />

      <p><strong>Ticket ID:</strong> ${ticketId}</p>
      <p><strong>Date:</strong> ${eventDate}</p>
      <p><strong>Time:</strong> ${eventTime}</p>
      <p><strong>Location:</strong> ${location}, ${city}</p>

      <hr />

      <h3 style="margin-top:20px;">📱 Scan this QR at the entrance</h3>

      <!-- ✅ THIS IS THE MOST IMPORTANT PART -->
      <img 
        src="${qrImage}" 
        alt="Event QR Code"
        style="width:220px; height:220px; margin-top:10px;"
      />

      <p style="margin-top:20px; font-size:14px; color:#666;">
        Please keep this email safe. This QR code is valid for one-time entry only.
      </p>

      <p style="margin-top:30px;">
        Regards,<br/>
        <strong>QR Event Manager</strong>
      </p>

    </div>
  </div>
  `;
};
