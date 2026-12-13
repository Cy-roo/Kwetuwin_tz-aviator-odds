export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'POST only'});
  const { phone, site, pkg, amount, method, ref } = req.body || {};
  const BOT = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT = process.env.TELEGRAM_CHAT_ID;
  const text = `🔔 MALIPO MAPYA - KwetuWin TZ\n\n📱 Mteja: ${phone}\n🌐 Tovuti: ${site}\n📦 Kifurushi: ${pkg}\n💰 Kiasi: TZS ${amount}\n💳 Njia: ${method}\n🆔 Ref: ${ref}\n\n👉 Angalia screenshot kwenye simu ya mteja au WhatsApp.`;
  await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`,{
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({
      chat_id: CHAT,
      text,
      reply_markup: { inline_keyboard: [[ { text:'✅ IDHINISHA', callback_data:`approve:${ref}` }, { text:'❌ KATAA', callback_data:`reject:${ref}` } ]] }
    })
  });
  return res.status(200).json({ok:true});
}
