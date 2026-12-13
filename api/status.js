export default async function handler(req,res){
  const URL=process.env.UPSTASH_REDIS_REST_URL, TOKEN=process.env.UPSTASH_REDIS_REST_TOKEN;
  const ref=req.query.ref;
  if(!URL||!TOKEN||!ref) return res.status(200).json({status:'pending'});
  let r=await fetch(`${URL}/get/kwetz_pay_${ref}`,{headers:{Authorization:`Bearer ${TOKEN}`}}).catch(()=>null);
  let j=r?await r.json():null;
  if(!j||!j.result) return res.status(200).json({status:'pending'});
  try{return res.status(200).json(JSON.parse(j.result));}catch(e){return res.status(200).json({status:'pending'});}
}
