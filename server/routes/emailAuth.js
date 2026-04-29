const express = require('express');
const router = express.Router();
const SibApiV3Sdk = require('sib-api-v3-sdk');
const crypto = require('crypto');
const Otp = require('../models/Otp');

// Brevo config
const client = SibApiV3Sdk.ApiClient.instance;
const apiKey = client.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;

// Send OTP
router.post('/send-otp', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email required' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP (security)
    const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

    // Save in DB (5 min expiry)
    await Otp.create({
      email,
      otp: hashedOtp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    // Send email via Brevo
    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    await apiInstance.sendTransacEmail({
      sender: { 
        email: process.env.MAIL_SENDER,
        name: "Attendance System" 
    },
      to: [{ email }],
      subject: "Your OTP Code",
      htmlContent: `<h2>Your OTP is: ${otp}</h2><p>Valid for 5 minutes</p>`
    });

    res.json({ message: 'OTP sent successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

    const record = await Otp.findOne({ email, otp: hashedOtp });

    if (!record) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    res.json({ message: 'Email verified successfully' });

  } catch (err) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

module.exports = router;