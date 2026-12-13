export default async function handler(req,res){
  if(req.method!=='POST') return res.status(200).json({ok:true});
  const URL=process.env.UPSTASH_REDIS_REST_URL, TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN, BOT=process.env.TELEGRAM_BOT_TOKEN, CHAT=process.env.TELEGRAM_CHAT_ID;
  const b=req.body||{};
  // Save pending kwenye Upstash
  if(URL&&TOKEN) await fetch(`${URL}/set/kwetz_pay_${b.ref}/${encodeURIComponent(JSON.stringify({status:'pending'}))}`,{headers:{Authorization:`Bearer ${TOKEN}`}}).catch(()=>{});
  if(!BOT||!CHAT) return res.status(200).json({ok:true});
  const caption=`💰 Malipo Mpya\n\n📱 Namba: ${b.phone}\n📦 ${b.pkg} - TZS ${Number(b.amount).toLocaleString()}\n🏦 ${b.method}\n🌐 ${b.site}\nRef: ${b.ref}`;
  // Tuma picha + buttons za Telegram
  await fetch(`https://api.telegram.org/bot${BOT}/sendPhoto`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:CHAT,photo:b.shot,caption,reply_markup:{inline_keyboard:[[{text:'✅ Idhinisha',callback_data:'approve:'+b.ref},{text:'❌ Kataa',callback_data:'reject:'+b.ref}]]}})}).catch(()=>{});
  return res.status(200).json({ok:true});
}
