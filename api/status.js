// Hifadhi hali ya malipo kwa muda - Vercel in-memory
globalThis.__kwetz_status = globalThis.__kwetz_status || {};
export default function handler(req, res){
  const { ref, status } = req.query;
  if(req.method === 'POST' || status){
    globalThis.__kwetz_status[ref] = status;
    return res.status(200).json({ok:true});
  }
  return res.status(200).json({status: globalThis.__kwetz_status[ref] || 'pending'});
}
