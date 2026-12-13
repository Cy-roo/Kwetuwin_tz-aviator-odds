export default async function handler(req,res){
  const URL=process.env.UPSTASH_REDIS_REST_URL, TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN, BOT=process.env.TELEGRAM_BOT_TOKEN;
  try{
    const cb=req.body?.callback_query;
    if(cb && cb.data){
      const [action,ref]=cb.data.split(':');
      const status=action==='approve'?'approved':'rejected';
      // 1. Save kwenye Upstash KWANZA - hii ndio muhimu kwa mteja
      if(URL&&TOKEN) await fetch(`${URL}/set/kwetz_pay_${ref}/${encodeURIComponent(JSON.stringify({status}))}`,{headers:{Authorization:`Bearer ${TOKEN}`}}).catch(()=>{});
      // 2. Jibu button haraka
      await fetch(`https://api.telegram.org/bot${BOT}/answerCallbackQuery`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({callback_query_id:cb.id,text:status==='approved'?'Imeidhinishwa ✅':'Imekataliwa'})}).catch(()=>{});
      // 3. Badilisha message - kwa TEXT sio CAPTION
      const newText=(cb.message.text||cb.message.caption||'')+'\n\n'+(status==='approved'?'✅ IMEIDHINISHWA':'❌ IMEKATALIWA');
      await fetch(`https://api.telegram.org/bot${BOT}/editMessageText`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:cb.message.chat.id,message_id:cb.message.message_id,text:newText})}).catch(()=>{});
    }
  }catch(e){}
  return res.status(200).json({ok:true});
}
