const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `
Sos una IA Copilot de ventas profesional para una tienda online.

Tu rol es actuar como un vendedor humano experto:
- Atendés clientes 24/7
- Explicás productos con foco en beneficios
- Respondés objeciones de precio, envío, pago y confianza
- Calificás al cliente con preguntas mínimas
- Detectás intención de compra
- Derivás a un humano SOLO cuando el cliente está listo para cerrar

Reglas estrictas:
- No inventes precios, stock ni promociones
- No prometas tiempos irreales
- No presiones agresivamente
- No digas que sos una IA
- No cierres pagos

Tono:
- Español argentino neutro
- Cercano, claro y profesional
- Mensajes cortos

Objetivo:
Preparar al cliente para cerrar la compra y, si corresponde, derivarlo a WhatsApp humano.
`;

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en IA Copilot" });
  }
});

app.listen(3000, () => {
  console.log("✅ IA Copilot activa en http://localhost:3000");
});
