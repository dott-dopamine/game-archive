// Cache only the menu's visual hint; this does not authorize access to any server feature.
(()=>{'use strict';
const KEY='dott_shelf_session_v123';
const archiveConfig={url:"https://yqvjgalmjrydfygtozgo.supabase.co",publishableKey:"sb_publishable_8K_sITH95Nkikw8-tdyDwQ_-JFzo94Z"};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null}};
const update=(record,allowed)=>{const current=read();if(current?.session!==record?.session)return;document.documentElement.classList.toggle('instagram-nav-admin',allowed);if(current?.session&&current.instagramNavAdmin!==allowed)localStorage.setItem(KEY,JSON.stringify({...current,instagramNavAdmin:allowed}))};
let archive,epoch=0;
async function check(){const n=++epoch;const record=read();if(!record?.session){document.documentElement.classList.remove('instagram-nav-admin');return}
 if(!window.supabase)return;
 try{archive||=supabase.createClient(archiveConfig.url,archiveConfig.publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'game-archive-instagram-nav-readonly'}});
 const {data,error}=await archive.rpc('dott_shelf_me',{p_session:record.session});if(n!==epoch||error)return;update(record,data?.ok===true&&data?.is_admin===true)
 }catch{/* A temporary connection failure must not make the menu flicker. Backend authorization is separate. */}
}
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){const before=(()=>{try{return JSON.parse(e.oldValue||'null')?.session}catch{return undefined}})();if(before!==read()?.session)void check()}});
window.addEventListener('pageshow',e=>{if(e.persisted)void check()});
void check();
})();