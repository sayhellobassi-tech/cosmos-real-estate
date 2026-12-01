// Public, published CMS content. Customer enquiries stay in the private backend.
export const CMS_URL='https://cosmos-real-estate-content.sanity.studio/';
const query='{"settings":*[_id=="cosmos-settings"][0]{contact_email,whatsapp_number,primary_color,accent_color,heroTitle,heroDescription,"heroImage":heroImage.asset->url},"properties":*[_type=="property"]|order(sort_order asc,_id asc){_id,name,listingId,legacyId,slug,country,city,kind,type,beds,baths,area,price,description,amenities,availability,sort_order,is_sample,existingImages,"uploadedImages":images[].asset->url}}';
function imageURL(value){try{const u=new URL(value);return u.protocol==='https:'&&(u.hostname==='cdn.sanity.io'||u.hostname==='cosmos-real-estate-demo.vercel.app'||u.hostname==='iylhpckitjozlxgqzflk.supabase.co')?u.href:null;}catch{return null;}}
export async function loadContent(){
  const r=await fetch('https://4b29j4pd.apicdn.sanity.io/v2026-12-01/data/query/production?perspective=published&query='+encodeURIComponent(query),{signal:AbortSignal.timeout(8000)});
  if(!r.ok)throw new Error('Content is temporarily unavailable.');
  const {result}=await r.json();
  if(!result?.settings)throw new Error('Content setup is not complete.');
  const properties=(result.properties||[]).filter(p=>p.name&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug||'')&&Number.isFinite(p.price)&&p.price>=0).map(p=>({
    ...p,id:p.listingId||p._id,legacyId:p.legacyId||null,
    kind:p.kind==='rent'?'rent':'sale',type:['villa','house','apartment'].includes(p.type)?p.type:'house',
    beds:Math.max(0,Number(p.beds)||0),baths:Math.max(0,Number(p.baths)||0),area:Math.max(0,Number(p.area)||0),
    city:String(p.city||''),country:String(p.country||''),availability:String(p.availability||'available'),description:String(p.description||''),
    amenities:Array.isArray(p.amenities)?p.amenities.filter(a=>typeof a==='string'):[],
    images:[...(p.uploadedImages||[]),...(p.existingImages||[])].map(imageURL).filter(Boolean),image:1,is_sample:p.is_sample!==false
  }));
  return {properties,settings:result.settings};
}
