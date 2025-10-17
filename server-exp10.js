const express = require('express');
const app = express();

app.get('/home', (req,res) => res.send('Welcome to Home'));
app.get('/about', (req,res) => res.send('About Us: This is a sample site.'));
app.get('/contact', (req,res) => res.send('Contact: admin@example.com'));

app.listen(5010, () => console.log('Server running on http://localhost:5010'));
