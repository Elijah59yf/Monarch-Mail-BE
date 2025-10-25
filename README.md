# Monarch Personal Website - Mail Backend

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) ## 📜 Overview

This repository contains the backend service responsible for handling contact form submissions from the [Monarch Personal Website Frontend]([Link to your Frontend Repo]). It uses Node.js, Express, and the SendGrid API to receive form data and send email notifications reliably.

---

## ✨ Features

* **API Endpoint:** Provides a `/send-email` endpoint to receive POST requests with contact form data (name, email, message).
* **Asynchronous Email Sending:** Sends an immediate `202 Accepted` response to the frontend for a fast user experience, then processes email sending via SendGrid in the background.
* **SendGrid Integration:** Utilizes the `@sendgrid/mail` library.
* **Environment Variables:** Securely manages credentials (SendGrid API Key, recipient email, sender email) using a `.env` file (which is **not** committed to Git).
* **CORS Configuration:** Configured to accept requests only from specified frontend origins (localhost and production domain).
* **Basic Validation:** Checks for the presence of required form fields.
* **IPv4 Preference:** Configured Node.js DNS to prefer IPv4.

---

## 🛠️ Technology Stack

* **Runtime:** [Node.js](https://nodejs.org/)
* **Framework:** [Express](https://expressjs.com/)
* **Email Service:** [SendGrid](https://sendgrid.com/) (`@sendgrid/mail` library)
* **Dependencies:** `cors`, `dotenv`, `express`, `@sendgrid/mail`
* **Process Management:** [PM2](https://pm2.keymetrics.io/)

---

## 🚀 Getting Started (Local Development / Replication)

### Prerequisites

* Node.js and npm installed (use `nvm` recommended).
* PM2 installed globally (`npm install pm2 -g`).
* A SendGrid account, an API Key, and a Verified Sender email address.

### Steps

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/](https://github.com/)[your-username]/[your-repo-name].git
    cd [your-repo-name]
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create `.env` file:** Create a file named `.env` in the root directory and add the required variables:
    ```dotenv
    # .env
    SENDGRID_API_KEY=SG.YourActualGeneratedApiKey...
    SENDGRID_VERIFIED_SENDER=your_verified_sender@example.com
    EMAIL_USER=your_recipient_email@example.com
    # Optional:
    # NODE_ENV=development
    # PORT=3000
    ```
4.  **Run the server:**
    * For development: `node server.js`
    * Using PM2: `pm2 start server.js --name monarch-backend`

The server will start, typically on `http://localhost:3000`.

---

## ⚙️ Configuration

Environment variables are managed via the `.env` file:

* `SENDGRID_API_KEY`: Your SendGrid API key.
* `SENDGRID_VERIFIED_SENDER`: The 'From' email address verified in SendGrid.
* `EMAIL_USER`: The email address where contact notifications are sent 'To'.
* `PORT`: (Optional) The port the server listens on (defaults to 3000).
* `NODE_ENV`: (Optional) Set to `production` for production environments.

---

## ☁️ Deployment

This backend service is designed to run continuously. It is currently deployed on a local machine (Parrot OS) using PM2 and exposed via a Cloudflare Tunnel:

* **Public URL:** `https://mail.monarchdem.me`
* **Local Service:** `http://localhost:3000`

The PM2 process is configured to start automatically on system boot using `pm2 startup` and `pm2 save`.

---

## 🤝 Contributing

This is a service component for a personal project. Issues or suggestions related to its integration with the main site are welcome via the [frontend repository's issues page]([Link to Frontend Repo Issues]).

---

## 📝 License

Distributed under the MIT License. See `LICENSE` file for more information (if you add one).

---

_Developed by Akinseloyin Elijah Oluwademilade (Monarch)_