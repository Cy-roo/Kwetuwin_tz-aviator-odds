export default async function handler(req, res){
  try{
    const BOT = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT = process.env.TELEGRAM_CHAT_ID;
    const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
    const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

    const body = req.body || {};

    // Kama si callback (mfano mtu akituma /start), jibu ok tu
    if(!body.callback_query){
      return res.status(200).json({ok:true});
    }

    const cb = body.callback_query;
    const data = cb.data || ""; // approve:PAY-xxx au reject:PAY-xxx
    const parts = data.split(":");
    const action = parts[0];
    const ref = parts[1];

    if(!ref){
      return res.status(200).json({ok:true});
    }

    const status = action === "approve" ? "approved" : "rejected";

    // 1. HIFADHI KWENYE REDIS - hii ndio mteja atauliza
    if(REDIS_URL && REDIS_TOKEN){
      await fetch(`${REDIS_URL}/set/${ref}/${status}`, {
        headers: { Authorization: `Bearer ${REDIS_TOKEN}` }
      }).catch(()=>{});
    }

    // 2. BADILISHA UJUMBE TELEGRAM UONYESHE IMESHAFANYIKA
    const msg = cb.message;
    const old
