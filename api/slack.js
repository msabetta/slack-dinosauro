export default function handler(req, res) {
  // Slack URL verification
  if (req.body?.type === "url_verification") {
    return res.status(200).send(req.body.challenge);
  }

  const event = req.body?.event;

  // sicurezza base
  if (!event || event.bot_id) {
    return res.status(200).send();
  }

  const text = (event.text || "").toLowerCase();

  if (text.includes("dinosauro")) {
    return res.status(200).json({
      text: "🦖 ROAR! Il dinosauro è apparso!"
    });
  }

  return res.status(200).send();
}
