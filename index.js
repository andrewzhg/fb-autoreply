import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import twilio from "twilio";

const app = express();
app.use(bodyParser.json());

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post("/webhook", async (req, res) => {
  try {
    const entry = req.body.entry?.[0];
    const messaging = entry?.messaging?.[0];
    const text = messaging?.message?.text?.toLowerCase();

    if (text?.includes("be there soon")) {
      const senderId = messaging.sender.id;

      await axios.post(
        "https://graph.facebook.com/v18.0/me/messages",
        {
          recipient: { id: senderId },
          message: { text: "Be there soon" }
        },
        { params: { access_token: process.env.PAGE_TOKEN } }
      );

      await client.messages.create({
        body: "Buyer just said they'll be there soon.",
        from: process.env.TWILIO_FROM,
        to: process.env.EMPLOYEE_NUMBER
      });
    }

    res.sendStatus(200);
  } catch (error) {
    console.error("Webhook processing failed", error.response?.data || error.message);
    res.sendStatus(500);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Webhook listening on port ${PORT}`);
});
