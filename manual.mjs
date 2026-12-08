import { getStore } from '@netlify/blobs';
const hotelMap={
 straiv:['frisia','hafen','delft'],umnify:['frisia','hafen','delft'],dialogshift:['frisia','hafen','delft'],progros:['frisia','hafen','delft'],haefele:['hafen','delft'],schulte:['frisia'],expedia:['frisia','hafen','delft'],check24:['frisia','hafen','delft'],tse1:['frisia','hafen','delft'],tse2:['frisia','hafen','delft'],outlook:['frisia','hafen','delft']
};
const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default async function handler(req){
try{
 const store=getStore({name:'leda-monitor-manual-v1',consistency:'strong'});
 if(req.method==='GET'){
  const keys=Object.entries(hotelMap).flatMap(([service,hotels])=>hotels.map(hotel=>({service,hotel,key:`${service}::${hotel}`})));
  const found=await Promise.all(keys.map(async ({key})=>[key,await store.get(key,{type:'json',consistency:'strong'})]));
  return json({records:Object.fromEntries(found.filter(([,v])=>v))});
 }
 if(req.method!=='POST')return json({error:'Methode nicht erlaubt'},405);
 const expected=process.env.LEDA_EDIT_KEY;
 if(!expected||expected.length<12)return json({error:'LEDA_EDIT_KEY fehlt oder ist zu kurz. In Netlify als Umgebungsvariable (mindestens 12 Zeichen) setzen.'},503);
 const supplied=req.headers.get('x-leda-edit-key')||'';
 // A shared edit key is a pilot-only measure, not user authentication.
 if(supplied!==expected)return json({error:'Bearbeitungscode ungültig'},401);
 let body;try{body=await req.json()}catch{return json({error:'Ungültige Eingabe'},400)}
 if(body.action==='verify')return json({ok:true,editor:true});
 const {service,hotel,status,reset}=body;
 if(!hotelMap[service]?.includes(hotel))return json({error:'System und Hotel nicht erlaubt oder live-geprüft'},400);
 if(!['ok','warn','down'].includes(status))return json({error:'Ungültiger Status'},400);
 const key=`${service}::${hotel}`;
 if(reset){await store.delete(key);return json({ok:true,removed:true});}
 const note=String(body.note||'').trim().slice(0,500);
 const record={service,hotel,status,note,time:new Date().toISOString()};
 await store.setJSON(key,record);return json({ok:true,record});
}catch(e){return json({error:'Speicherfehler: '+String(e.message).slice(0,150)},500)}
}
export const config={path:'/.netlify/functions/manual'};
