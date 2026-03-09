const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  console.log(log.trim());
  fs.appendFile(path.join(__dirname, 'log.txt'), log, (err) => {
    if (err) console.error('Log write error:', err);
  });
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────

// Home with navigation buttons
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Express Server</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: Arial, sans-serif; background: #f0f2f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 50px 40px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.1); text-align: center; width: 380px; }
        h1 { color: #333; margin-bottom: 10px; font-size: 24px; }
        p { color: #777; margin-bottom: 30px; font-size: 14px; }
        .btn { display: block; width: 100%; padding: 12px; margin: 10px 0; border: none; border-radius: 8px; font-size: 15px; cursor: pointer; text-decoration: none; color: white; transition: opacity 0.2s; }
        .btn:hover { opacity: 0.85; }
        .btn-about   { background: #4CAF50; }
        .btn-contact { background: #2196F3; }
        .btn-greet   { background: #9C27B0; }
        .btn-form    { background: #FF9800; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Welcome to the Express Server!</h1>
        <p>Choose a page to navigate to:</p>
        <a href="/about"        class="btn btn-about">About Page</a>
        <a href="/contact"      class="btn btn-contact">Contact Page</a>
        <a href="/greet?name=John" class="btn btn-greet">Greet (with name)</a>
        <a href="/greet"        class="btn btn-greet" style="background:#7B1FA2">Greet (no name)</a>
        <a href="/form"         class="btn btn-form">Submit Form</a>
      </div>
    </body>
    </html>
  `);
});

// About
app.get('/about', (req, res) => {
  res.send('This is the About page.');
});

// Contact
app.get('/contact', (req, res) => {
  res.send('Contact us at contact@domain.com');
});

// Dynamic Greeting
app.get('/greet', (req, res) => {
  const name = req.query.name;
  if (name) {
    res.send(`Hello, ${name}!`);
  } else {
    res.send('Hello, Stranger!');
  }
});

// HTML Form Page
app.get('/form', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Contact Form</title>
      <style>
        body { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; font-family: Arial, sans-serif; background: #f0f2f5; }
        .form-box { background: white; padding: 40px; border-radius: 10px; border: 1px solid #ddd; box-shadow: 0 4px 12px rgba(0,0,0,0.1); width: 320px; }
        h2 { text-align: center; margin-bottom: 20px; color: #333; }
        input { width: 100%; padding: 10px; margin: 8px 0 16px 0; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
        button { width: 100%; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; }
        button:hover { background: #45a049; }
        label { color: #555; font-size: 14px; }
        .back { display: block; text-align: center; margin-top: 15px; color: #2196F3; text-decoration: none; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="form-box">
        <h2>Contact Us</h2>
        <form action="/submit" method="POST">
          <label>Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />
          <label>Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />
          <button type="submit">Submit</button>
        </form>
        <a href="/" class="back">← Back to Home</a>
      </div>
    </body>
    </html>
  `);
});

// POST Submit
app.post('/submit', (req, res) => {
  const { name, email } = req.body;
  res.send(`Form submitted! Name: ${name}, Email: ${email}`);
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(4000, () => {
  console.log('Server running on port 4000');
});