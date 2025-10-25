// monarch-backend/server.js

// --- Force Node.js to prefer IPv4 ---
// Add this line at the very top
require('node:dns').setDefaultResultOrder('ipv4first');

// Load environment variables
require('dotenv').config();

const express = require('express');
const sgMail = require('@sendgrid/mail'); // Use SendGrid library
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000; // Use port from .env or default to 3000

// --- Check for Required Environment Variables ---
if (!process.env.SENDGRID_API_KEY) {
    console.error("CRITICAL ERROR: SENDGRID_API_KEY environment variable not set!");
    process.exit(1); // Exit if API key is missing
}
if (!process.env.EMAIL_USER) {
    console.error("CRITICAL ERROR: EMAIL_USER (recipient) environment variable not set!");
    process.exit(1);
}
 if (!process.env.SENDGRID_VERIFIED_SENDER) {
    console.error("CRITICAL ERROR: SENDGRID_VERIFIED_SENDER environment variable not set!");
    process.exit(1);
}

// Set SendGrid API Key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// --- Middleware ---
// Configure CORS for allowed origins
app.use(cors({
    origin: [
        'http://localhost:8080',      // Your local Apache server
        'http://127.0.0.1:8080',    // Your local Apache server
        'https://monarchdem.me',      // Your main domain (Cloudflare Tunnel)
        // Add www if you use it: 'https://www.monarchdem.me'
        // Add your test server if you still need it:
        // 'http://localhost:5500',
        // 'http://127.0.0.1:5500',
    ],
    methods: "POST", // Only allow POST requests
}));
// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// --- The API Endpoint ---
app.post('/send-email', (req, res) => {
    console.log(`[${new Date().toISOString()}] Received form data:`, req.body);

    const { name, email, message } = req.body;

    // --- Basic Input Validation ---
    if (!name || !email || !message) {
        console.warn(`[${new Date().toISOString()}] Received incomplete form data from ${req.ip}. Body:`, req.body);
        return res.status(400).send('Missing required form fields.');
    }

    // --- 1. Immediately send response to the frontend ---
    res.status(202).send('Message accepted for sending!');
    console.log(`[${new Date().toISOString()}] Sent 202 Accepted response to client ${req.ip}.`);

    // --- 2. Prepare email for SendGrid ---
    const msg = {
      to: process.env.EMAIL_USER, // Your email address (where you receive the message)
      from: process.env.SENDGRID_VERIFIED_SENDER, // Must be your verified sender email
      replyTo: email, // The actual sender's email
      subject: `New Contact Form Message from ${name} (Monarch Website)`,
      text: `You received a new message from:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    // --- 3. Send the email via SendGrid (asynchronously) ---
    sgMail
      .send(msg)
      .then(() => {
        console.log(`[${new Date().toISOString()}] Email sent successfully via SendGrid for ${email}`);
      })
      .catch((error) => {
        console.error(`[${new Date().toISOString()}] Error sending email via SendGrid for ${email}:`, error);
        if (error.response) {
          console.error('SendGrid Error Body:', error.response.body)
        }
      });
});

// --- Simple Root Route for Health Check ---
app.get('/', (req, res) => {
    res.status(200).send('Monarch Mail Backend (SendGrid) is running.');
});

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Contact form backend (SendGrid) running on http://localhost:${PORT}`);
    console.log(`Emails will be sent FROM: ${process.env.SENDGRID_VERIFIED_SENDER}`);
    console.log(`Contact form submissions will be sent TO: ${process.env.EMAIL_USER}`);
    console.log(`Node.js DNS default lookup order: ${require('node:dns').getDefaultResultOrder()}`); // Confirm ipv4first is set
});