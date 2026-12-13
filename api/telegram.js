export default async function handler(req, res){
  try{
    const BOT = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT = process.env.TELEGRAM_CHAT_ID;
    const allUrls = [process.env.UPSTASH_REDIS_REST_URL, process.env.KV_REST_API_URL, process.env.REDIS_URL];
    const REDIS_URL = allUrls.find(u => u && u.startsWith('https://'));
    const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || process.env.REDIS_TOKEN;
    const body = req.body || {};
    if(!body.callback_query) return res.status(200).json({ok:true});
    const cb = body.callback_query;
    const data = cb.data || "";
    const parts = data.split(":");
    const action = parts[0];
    const ref = parts[1];
    if(!ref) return res.status(200).json({ok:true});
    const status = action === "approve" ? "approved" : "rejected";
    if(REDIS_URL && REDIS_TOKEN){
      await fetch(`${REDIS_URL}/set/${ref}/${status}`, { headers: { Authorization: `Bearer ${REDIS_TOKEN}` } }).catch(()=>{});
    }
    const msg = cb.message;
    const oldCaption = msg.caption || msg.text || "Malipo";
    const newText = oldCaption + `\n\n${status === "approved" ? "✅ IMEIDHINISHWA" : "❌ IMEKATAA"}`;
    if(msg.caption){
      await fetch(`https://api.telegram.org/bot${BOT}/editMessageCaption`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: CHAT, message_id: msg.message_id, caption: newText, reply_markup: { inline_keyboard: [] } }) }).catch(()=>{});
    } else {
      await fetch(`https://api.telegram.org/bot${BOT}/editMessageText`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: CHAT, message_id: msg.message_id, text: newText, reply_markup: { inline_keyboard: [] } }) }).catch(()=>{});
    }
    await fetch(`https://api.telegram.org/bot${BOT}/answerCallbackQuery`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ callback_query_id: cb.id, text: status === "approved" ? "Imeidhinishwa ✅" : "Imekataliwa ❌" }) }).catch(()=>{});
    return res.status(200).json({ok:true});
  } catch(e){ return res.status(200).json({ok:true}); }
}
