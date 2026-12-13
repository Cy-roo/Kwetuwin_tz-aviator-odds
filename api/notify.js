export default async function handler(req, res){
  const URL = process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_URL;
  const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_TOKEN;
  const { ref, status } = req.query;
  if(!URL || !TOKEN) return res.status(500).json({error:'Redis not configured'});
  const headers = { Authorization: `Bearer ${TOKEN}` };
  if(status){
    await fetch(`${URL}/set/${ref}/${status}`, { headers });
    return res.status(200).json({ok:true});
  }
  let r = await fetch(`${URL}/get/${ref}`, { headers });
  let j = await r.json();
  return res.status(200).json({ status: j.result || 'pending' });
}
