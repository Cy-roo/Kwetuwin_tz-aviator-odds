export default async function handler(req, res){
  const URL = process.env.UPSTASH_REDIS_REST_URL;
  const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
  if(!URL || !TOKEN) return res.status(200).json({});
  const headers = { Authorization: `Bearer ${TOKEN}` };
  if(req.method === 'POST'){
    const body = req.body || {};
    await fetch(`${URL}/set/kwetz_settings/${encodeURIComponent(JSON.stringify(body))}`, { headers }).catch(()=>{});
    return res.status(200).json({ok:true});
  }
  let r = await fetch(`${URL}/get/kwetz_settings`, { headers }).catch(()=>null);
  let j = r ? await r.json() : null;
  if(!j || !j.result) return res.status(200).json({});
  try{ return res.status(200).json(JSON.parse(j.result)); }catch(e){ return res.status(200).json({}); }
}
