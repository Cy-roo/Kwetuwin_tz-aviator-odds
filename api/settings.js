export default async function handler(req,res){
  const URL=process.env.UPSTASH_REDIS_REST_URL, TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN;
  if(req.method==='POST'){
    const b=req.body||{};
    await fetch(`${URL}/set/kwetz_settings/${encodeURIComponent(JSON.stringify(b))}`,{headers:{Authorization:`Bearer ${TOKEN}`}});
    return res.status(200).json({ok:true});
  }
  const r=await fetch(`${URL}/get/kwetz_settings`,{headers:{Authorization:`Bearer ${TOKEN}`}});
  const j=await r.json();
  let data={};
  try{ data=JSON.parse(j.result||'{}'); }catch(e){}
  return res.status(200).json(data);
}
