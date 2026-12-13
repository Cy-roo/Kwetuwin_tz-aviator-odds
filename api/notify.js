export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({message:'Method not allowed'});
  const {phone, pkg, amount, method, site, ref, shot} = req.body;
  const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  if(!TOKEN || !CHAT_ID) return res.json({message:'Telegram not configured'});
  const msg = `🔔 MALIPO MAPYA - KwetuWin TZ\n\n📱 Mteja: ${phone}\n🎯 Tovuti: ${site}\n📦 Kifurushi: ${pkg}\n💰 Kiasi: TZS ${amount}\n💳 Njia: ${method}\n🧾 Ref: ${ref}\n\nFungua Admin Panel u-approve.`;
  try{
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:CHAT_ID,text:msg})});
    if(shot && shot.startsWith('data:image')){
      let base64 = shot.split(',')[1];
      let buffer = Buffer.from(base64,'base64');
      let form = new FormData();
      form.append('chat_id', CHAT_ID);
      form.append('photo', new Blob([buffer],{type:'image/jpeg'}), 'screenshot.jpg');
      form.append('caption', 'Screenshot - '+ref);
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendPhoto`,{method:'POST',body:form});
    }
    return res.json({status:'sent'});
  }catch(e){ return res.status(500).json({message:e.message}); }
}
