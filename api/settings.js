export default async function handler(req,res){
  try{
    const URL=process.env.UPSTASH_REDIS_REST_URL;
    const TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN;
    if(!URL || !TOKEN){
      return res.status(200).json({});
    }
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
  }catch(e){
    return res.status(200).json({ok:false, error:String(e.message||e)});
  }
}
