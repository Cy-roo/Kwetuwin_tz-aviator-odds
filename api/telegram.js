export default async function handler(req,res){
  const URL=process.env.UPSTASH_REDIS_REST_URL, TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN, BOT=process.env.TELEGRAM_BOT_TOKEN;
  try{
    const cb=req.body?.callback_query;
    if(cb && cb.data){
      const [action,ref]=cb.data.split(':');
      const status=action==='approve'?'approved':'rejected';
      if(URL&&TOKEN) await fetch(`${URL}/set/kwetz_pay_${ref}/${encodeURIComponent(JSON.stringify({status}))}`,{headers:{Authorization:`Bearer ${TOKEN}`}}).catch(()=>{});
      // Badilisha message kwenye Telegram
      await fetch(`https://api.telegram.org/bot${BOT}/editMessageCaption`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:cb.message.chat.id,message_id:cb.message.message_id,caption:cb.message.caption+'\n\n'+(status==='approved'?'✅ IMEIDHINISHWA':'❌ IMEKATALIWA')})}).catch(()=>{});
      await fetch(`https://api.telegram.org/bot${BOT}/answerCallbackQuery`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({callback_query_id:cb.id,text:status==='approved'?'Imeidhinishwa ✅':'Imekataliwa'})}).catch(()=>{});
    }
  }catch(e){}
  return res.status(200).json({ok:true});
}
