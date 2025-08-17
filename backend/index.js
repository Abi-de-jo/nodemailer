import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

// App setup
const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Default Gmail settings
const EMAIL_USER = "codebyabi@gmail.com";          
const EMAIL_PASS = "wcmb hxau nutz zghq";       

// Route to handle contact form
app.post("/api/contact", async (req, res) => {
  const { name, subject, message } = req.body;

  if (!name || !subject || !message) {
    return res.status(400).json({ message: "All fieldss required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host:"smtp.gmail.com",
 
      secure:true,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from:  EMAIL_USER,         
      to: "abisheikabisheik102@gmail.com",           
      subject: `${subject}`,
      text: `From: ${name}\n\n${message}`,
    });

    res.json({ message: "Message sent successfully" });
  } catch (err) {
    console.error("Email Error:", err);
    res.status(500).json({ message: "Failedd message" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(` Server is running at http://localhost:${PORT}`);
});
