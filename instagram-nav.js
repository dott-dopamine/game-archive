// Instagram AI is visible only after the existing archive server verifies admin access.
(()=>{'use strict';
const nav=document.querySelector('.archive-nav');if(!nav||!window.supabase)return;
const KEY='dott_shelf_session_v123';
const archiveConfig={url:"https://yqvjgalmjrydfygtozgo.supabase.co",publishableKey:"sb_publishable_8K_sITH95Nkikw8-tdyDwQ_-JFzo94Z"};
const archive=supabase.createClient(archiveConfig.url,archiveConfig.publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const css=document.createElement('style');
css.textContent=`.archive-header .archive-nav.instagram-enabled{grid-template-columns:118px 142px 8px 120px 8px 112px 8px 158px 8px 158px 8px 130px!important;width:1048px!important}
@media(min-width:1101px) and (max-width:1250px){.archive-header .archive-nav.instagram-enabled{display:flex!important;flex-wrap:wrap!important;width:auto!important;height:auto!important}.archive-header .archive-nav.instagram-enabled .archive-link{width:auto!important}.archive-header:has(.instagram-enabled){height:auto!important}}
@media(max-width:1100px){.archive-header .archive-nav.instagram-enabled{grid-template-columns:repeat(2,minmax(0,1fr))!important;width:min(100%,440px)!important;grid-template-rows:auto 32px 32px 32px!important}}`;
document.head.append(css);
let epoch=0;
function apply(allowed){
 nav.querySelectorAll('[data-instagram-link]').forEach(el=>el.remove());
 nav.classList.toggle('instagram-enabled',!!allowed);
 if(!allowed)return;
 const divider=document.createElement('span');divider.className='archive-divider';divider.dataset.instagramLink='true';divider.textContent='|';
 const a=document.createElement('a');a.className='archive-link';a.href='instagram-ai.html';a.dataset.instagramLink='true';a.textContent='인스타 AI 📸';nav.append(divider,a);
}
window.setInstagramNavAccess=(allowed)=>{epoch++;apply(allowed===true)};
async function check(){const n=++epoch;let session;try{session=JSON.parse(localStorage.getItem(KEY)||'null')?.session}catch{}if(!session){apply(false);return}
 try{const {data,error}=await archive.rpc('dott_shelf_me',{p_session:session});if(n!==epoch)return;apply(!error&&data?.ok&&data?.is_admin===true)}catch{if(n===epoch)apply(false)}
}
window.addEventListener('storage',e=>{if(e.key===KEY)check()});
if(!/\/(?:index|games)\.html$/.test(location.pathname)&&!location.pathname.endsWith('/game-archive/'))void check();
})();