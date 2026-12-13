export default async function handler(req, res){
  const BOT = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT = process.env.TELEGRAM_CHAT_ID;
  const body = req.body || {};
  // Mtu akibonyeza button Telegram
  if(body.callback_query){
    const data = body.callback_query.data; // approve:PAY-xxx au reject:PAY-xxx
    const [action, ref] = data.split(':');
    const status = action === 'approve' ? 'approved' : 'rejected';
    // Hifadhi kwenye status API
    await fetch(`${process.env.VERCEL_URL ? 'https://'+process.env.VERCEL_URL : ''}/api/status?ref=${ref}&status=${status}`).catch(()=>{});
    // Badilisha ujumbe Telegram uonyeshe imeshafanyika
    await fetch(`https://api.telegram.org/bot${BOT}/editMessageText`,{
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({chat_id: CHAT, message_id: body.callback_query.message.message_id, text: body.callback_query.message.caption + `\n\n${status==='approved'?'✅ IMEIDHINISHWA':'❌ IMEKATAA'}`})
    }).catch(()=>{});
    await fetch(`https://api.telegram.org/bot${BOT}/answerCallbackQuery`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({callback_query_id: body.callback_query.id, text: status==='approved'?'Imeidhinishwa ✅':'Imekataliwa ❌'})}).catch(()=>{});
  }
  return res.status(200).json({ok:true});
}
