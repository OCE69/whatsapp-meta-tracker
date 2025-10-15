import express from 'express';
import axios from 'axios';

const app = express();
app.use(express.json());

// --- Konfigurasi ---
const ACCESS_TOKEN = 'EAAaKyP3NTvMBPncTRNmxTMCyyjXsTqQ2nYqWVWvXiGQTA1IZBMTcNRBXfZBZBD8yhoKog7uyuJSP11jeXvAQZB2U8DlrVRflbXzgjQDO4EjSg8GU5DdGxkeyX0rDIydXZCgWgHxRwIsZAGZB2BmPIUAYJw7c4P1hLTkyuCzcOAJkVsc9DgrAZBVGIqX2jZCyRbAZDZD';
const PIXEL_ID = '1237703225052711';

// --- Endpoint Webhook WhatsApp ---
app.post('/whatsapp-webhook', async (req, res) => {
  // contoh data dikirim dari WA Cloud API
  const { phone_number, name, message, purchase_value } = req.body;

  // kirim event Purchase ke Meta
  const eventData = {
    data: [
      {
        event_name: 'Purchase',
        event_time: Math.floor(Date.now() / 1000),
        action_source: 'chat',
        user_data: {
          ph: phone_number, // nomor WA
          fn: name,         // nama
        },
        custom_data: {
          currency: 'IDR',
          value: purchase_value || 0,
        },
      },
    ],
  };

  try {
    const response = await axios.post(
      `https://graph.facebook.com/v18.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      eventData
    );
    console.log('Event terkirim:', response.data);
    res.status(200).send('Event berhasil dikirim ke Meta!');
  } catch (error) {
    console.error('Gagal kirim event:', error.response?.data || error);
    res.status(500).send('Gagal kirim event ke Meta');
  }
});

app.listen(3000, () => console.log('Webhook aktif di port 3000'));
