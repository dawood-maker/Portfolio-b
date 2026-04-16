// email notification and save to database
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendContactMessage = async (req, res) => {
    //React form se data aaya:
  const { username, Email, message } = req.body;

  try {
    // 1. MongoDB  save karo
    const newContact = new Contact({ username, Email, message });
    await newContact.save();
    console.log(" MongoDB mein save ho gaya");

    // 2. transporter se email notification send kara tha ha 
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `📬 New Message from ${username}`,
      html: `
      <div style="background:#0f172a; padding:40px 20px; font-family:'Segoe UI',sans-serif;">
        <div style="max-width:580px; margin:auto; background:#1e293b; border-radius:20px; overflow:hidden; border:1px solid #334155;">
          
          <!-- Header -->
          <div style="background:linear-gradient(135deg,#06b6d4,#6366f1); padding:40px 30px; text-align:center;">
            <div style="width:60px;height:60px;background:rgba(255,255,255,0.2);border-radius:50%;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:28px;">📬</div>
            <h1 style="color:#fff;margin:0;font-size:24px;font-weight:700;letter-spacing:0.5px;">New Message Received</h1>
            <p style="color:rgba(255,255,255,0.75);margin:8px 0 0;font-size:14px;">via Portfolio Contact Form</p>
          </div>

          <!-- Content -->
          <div style="padding:32px 30px;">

            <!-- Name -->
            <div style="background:#0f172a;border-radius:12px;padding:18px 20px;margin-bottom:14px;border:1px solid #334155;">
              <p style="color:#64748b;font-size:11px;margin:0 0 6px;text-transform:uppercase;letter-spacing:1.5px;">👤 Sender Name</p>
              <p style="color:#f1f5f9;font-size:16px;margin:0;font-weight:600;">${username}</p>
            </div>

            <!-- Email -->
            <div style="background:#0f172a;border-radius:12px;padding:18px 20px;margin-bottom:14px;border:1px solid #334155;">
              <p style="color:#64748b;font-size:11px;margin:0 0 6px;text-transform:uppercase;letter-spacing:1.5px;">✉️ Email Address</p>
              <p style="color:#06b6d4;font-size:16px;margin:0;font-weight:600;">${Email}</p>
            </div>

            <!-- Message -->
            <div style="background:#0f172a;border-radius:12px;padding:18px 20px;margin-bottom:14px;border:1px solid #334155;">
              <p style="color:#64748b;font-size:11px;margin:0 0 10px;text-transform:uppercase;letter-spacing:1.5px;">💬 Message</p>
              <p style="color:#cbd5e1;font-size:15px;margin:0;line-height:1.8;">${message}</p>
            </div>

            <!-- CTA -->
            <div style="text-align:center;margin-top:28px;">
              <a href="mailto:${Email}" style="display:inline-block;background:linear-gradient(135deg,#06b6d4,#6366f1);color:#fff;text-decoration:none;padding:14px 36px;border-radius:50px;font-size:15px;font-weight:600;letter-spacing:0.5px;">
                Reply to ${username} →
              </a>
            </div>

          </div>

          <!-- Footer -->
          <div style="background:#0f172a;border-top:1px solid #1e293b;padding:20px 30px;text-align:center;">
            <p style="color:#334155;font-size:12px;margin:0;">© 2025 Dawood Shahzad — Portfolio</p>
          </div>

        </div>
      </div>
      `,
    });
    console.log(" Aapko notification email gayi");

    // 3. Contact karne wale ko reply bajtha ha 
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: Email,
      subject: ` Message Received, ${username}!`,
      html: `
      <div style="background:#0f172a; padding:40px 20px; font-family:'Segoe UI',sans-serif;">
        <div style="max-width:580px; margin:auto; background:#1e293b; border-radius:20px; overflow:hidden; border:1px solid #334155;">

          <!-- Header -->
          <div style="background:linear-gradient(135deg,#06b6d4,#6366f1); padding:40px 30px; text-align:center;">
            <div style="font-size:50px; margin-bottom:12px;">👋</div>
            <h1 style="color:#fff;margin:0;font-size:24px;font-weight:700;">Hello, ${username}!</h1>
            <p style="color:rgba(255,255,255,0.75);margin:8px 0 0;font-size:14px;">Thank you for contacting me</p>
          </div>

          <!-- Content -->
          <div style="padding:32px 30px;">

            <p style="color:#94a3b8;font-size:15px;line-height:1.8;margin:0 0 24px;">
              I have received your message and will get back to you as soon as possible. Here's a copy of what you sent:
            </p>

            <!-- Message Copy -->
            <div style="background:#0f172a;border-radius:12px;padding:20px;margin-bottom:24px;border-left:4px solid #6366f1;border-top:1px solid #334155;border-right:1px solid #334155;border-bottom:1px solid #334155;">
              <p style="color:#64748b;font-size:11px;margin:0 0 10px;text-transform:uppercase;letter-spacing:1.5px;">💬 Your Message</p>
              <p style="color:#cbd5e1;font-size:15px;margin:0;line-height:1.8;">${message}</p>
            </div>

            <!-- Reply Time Badge -->
            <div style="background:linear-gradient(135deg,rgba(6,182,212,0.1),rgba(99,102,241,0.1));border:1px solid rgba(6,182,212,0.25);border-radius:12px;padding:18px;text-align:center;margin-bottom:28px;">
              <p style="color:#06b6d4;font-size:14px;margin:0;">⚡ I typically reply within <strong style="color:#f1f5f9;">24 hours</strong></p>
            </div>

          </div>

          <!-- Signature -->
          <div style="padding:0 30px 30px;">
            <div style="border-top:1px solid #334155;padding-top:24px;">
              <p style="color:#64748b;font-size:13px;margin:0 0 4px;">Best Regards,</p>
              <p style="color:#f1f5f9;font-size:20px;font-weight:700;margin:0 0 4px;">Dawood Shahzad</p>
              <p style="color:#06b6d4;font-size:13px;margin:0;">Full Stack Developer</p>
            </div>
          </div>

          <!-- Footer -->
          <div style="background:#0f172a;border-top:1px solid #1e293b;padding:20px 30px;text-align:center;">
            <p style="color:#334155;font-size:12px;margin:0;">© 2025 Dawood Shahzad — Portfolio</p>
          </div>

        </div>
      </div>
      `,
    });
    console.log("✅ Contact wale ko reply email gayi");

    res.json({ message: "Message sent and saved successfully!" });
  } catch (error) {
    console.error("❌ Error details:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong!", error: error.message });
  }
};

module.exports = { sendContactMessage };
