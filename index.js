const express = require('express');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('البوت شغال ✅');
});

app.listen(PORT, () => console.log('Server شغال'));

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

const alghaz = [
  { q: 'ايه اللي ليه عين واحدة ومش بيشوف؟', a: 'الابرة' },
  { q: 'ايه اللي بيمشي من غير رجلين ويدخل الاذن؟', a: 'الصوت' },
  { q: 'ايه اللي كل ما تاخد منه يكبر؟', a: 'الحفرة' },
  { q: 'ايه اللي له اسنان ومش بيعض؟', a: 'المشط' }
];

client.on('qr', qr => {
  console.log('امسح الكود ده:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => console.log('البوت جاهز ✅'));

client.on('message', async msg => {
  const text = msg.body.trim().toLowerCase();
  
  if (text === '!لغز' || text === 'لغز') {
    const l = alghaz[Math.floor(Math.random() * alghaz.length)];
    msg.reply('🧩 اللغز: ' + l.q + '\n\nاكتب !لغز تاني للغز جديد');
  }

  if (text === '!مساعدة' || text === '!help') {
    msg.reply('الأوامر:\n!لغز - يبعتلك لغز\n!مساعدة - القايمة دي');
  }
});

client.initialize();
