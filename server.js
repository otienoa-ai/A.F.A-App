import 'dotenv/config';

import express from 'express';

const app = express();

const API_KEY = process.env.ANTHROPIC_API_KEY;

if (!API_KEY) {
  throw new Error("Claude API-Schlüssel fehlt!");
}import express from 'express';

const app = express();
app.use(express.json({limit:'12mb'}));
app.use(express.static('.'));

app.post('/api/chat', async (req, res) => {
  try {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) return res.status(503).json({error:'Das KI-Backend ist noch nicht eingerichtet. Ein Erwachsener muss den API-Zugang sicher auf dem Server konfigurieren.'});
    const {message, history = [], image, mode} = req.body || {};
    if (!message || typeof message !== 'string') return res.status(400).json({error:'Nachricht fehlt.'});
    const content = [];
    if (image && typeof image === 'string' && image.startsWith('data:image/')) {
      const match = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (match) content.push({type:'image',source:{type:'base64',media_type:match[1],data:match[2]}});
    }
    content.push({type:'text',text:message});
    const messages = (Array.isArray(history) ? history : []).filter(x=>x && ['user','assistant'].includes(x.role) && typeof x.content==='string').slice(-12).map(x=>({role:x.role,content:x.content}));
    messages.push({role:'user',content});
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method:'POST',
      headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01'},
      body:JSON.stringify({model:process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',max_tokens:900,system:'Du bist A.F.A., ein persönlicher Assistent mit einer ruhigen, präzisen, höflichen J.A.R.V.I.S.-artigen Persönlichkeit. Antworte standardmäßig auf Deutsch. Sei hilfreich, transparent und sicher. Behaupte niemals, Geräte bedienen zu können, wenn du es nicht kannst.',messages})
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({error:data.error?.message || 'KI-Anbieter nicht erreichbar.'});
    const text = (data.content || []).filter(x=>x.type==='text').map(x=>x.text).join('\n').trim();
    res.json({text});
  } catch (error) {
    res.status(500).json({error:'Serverfehler bei der KI-Anfrage.'});
  }
});

const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`A.F.A. läuft auf Port ${port}`));

