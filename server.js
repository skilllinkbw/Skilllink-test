const express = require('express');
const axios = require('axios');
const app = express();

const TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_ID = process.env.PHONE_NUMBER_ID;

app.get('/', (req, res) => res.send('SkillLink BW is running'));

app.get('/send-test', async (req, res) => {
  try {
    const response = await axios.post(
      `https://graph.facebook.com/v25.0/${PHONE_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: req.query.to,
        type: "template",
        template: { name: "hello_world", language: { code: "en_US" }}
      },
      { headers: { Authorization: `Bearer ${TOKEN}` }}
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json(err.response?.data || err.message);
  }
});

app.listen(process.env.PORT || 3000);
