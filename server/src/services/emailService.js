const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendBookingConfirmationToClient = async (booking) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"Taylor Ann Photography" <${process.env.EMAIL_USER}>`,
    to: booking.email,
    subject: 'Booking Request Received — Taylor Ann Photography',
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2C2C2C; background: #FAF7F2; padding: 40px 30px;">
        <h1 style="font-size: 28px; color: #2C2C2C; margin-bottom: 8px;">Taylor Ann Photography</h1>
        <div style="height: 2px; background: #C9A96E; width: 60px; margin-bottom: 30px;"></div>
        <p style="font-size: 16px; line-height: 1.7;">Dear ${booking.firstName},</p>
        <p style="font-size: 16px; line-height: 1.7;">
          Thank you for reaching out to Taylor Ann Photography. We have received your booking request
          and will be in touch within 24–48 hours to discuss the details of your special day.
        </p>
        <div style="background: #fff; border-left: 3px solid #C9A96E; padding: 20px 25px; margin: 25px 0; border-radius: 2px;">
          <p style="margin: 0 0 8px; font-size: 14px;"><strong>Session Type:</strong> ${booking.sessionType}</p>
          ${booking.date ? `<p style="margin: 0 0 8px; font-size: 14px;"><strong>Preferred Date:</strong> ${new Date(booking.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>` : ''}
          ${booking.location ? `<p style="margin: 0; font-size: 14px;"><strong>Location:</strong> ${booking.location}</p>` : ''}
        </div>
        <p style="font-size: 16px; line-height: 1.7;">
          In the meantime, feel free to browse our portfolio at our website. We look forward to
          capturing your most meaningful moments.
        </p>
        <p style="font-size: 16px; line-height: 1.7; margin-top: 30px;">
          With warmth,<br/>
          <strong>Taylor Ann</strong><br/>
          Taylor Ann Photography
        </p>
      </div>
    `,
  });
};

const sendBookingNotificationToAdmin = async (booking) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"Taylor Ann Photography" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New Booking Inquiry — ${booking.sessionType} from ${booking.firstName} ${booking.lastName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2C2C2C; padding: 30px;">
        <h2 style="color: #2C2C2C; border-bottom: 2px solid #C9A96E; padding-bottom: 10px;">New Booking Inquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 35%;">Name</td><td>${booking.firstName} ${booking.lastName}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td><a href="mailto:${booking.email}">${booking.email}</a></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td>${booking.phone || 'Not provided'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Session Type</td><td>${booking.sessionType}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Date</td><td>${booking.date ? new Date(booking.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Not specified'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Location</td><td>${booking.location || 'Not specified'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">How they found us</td><td>${booking.referral || 'Not specified'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Message</td><td>${booking.message || 'No message provided'}</td></tr>
        </table>
      </div>
    `,
  });
};

const sendContactNotificationToAdmin = async (contact) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"Taylor Ann Photography" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New Contact Inquiry — ${contact.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2C2C2C; padding: 30px;">
        <h2 style="border-bottom: 2px solid #C9A96E; padding-bottom: 10px;">New Contact Message</h2>
        <p><strong>From:</strong> ${contact.name} (${contact.email})</p>
        <p><strong>Subject:</strong> ${contact.subject}</p>
        <p><strong>Message:</strong></p>
        <p style="background: #f9f9f9; padding: 15px; border-radius: 4px;">${contact.message}</p>
      </div>
    `,
  });
};

module.exports = {
  sendBookingConfirmationToClient,
  sendBookingNotificationToAdmin,
  sendContactNotificationToAdmin,
};
