/* ResumeOS local draft and workspace controls. No data sent to a server. */
const DRAFT_KEY='resumeos.draft.v2';
const fieldIds=['firstName','lastName','jobTitle','email','phone','location','linkedin','summary'];
const params=new URLSearchParams(location.search);
const demoMode=params.get('demo')==='1';
let ready=false, saveTimer;
function fields(){return Object.fromEntries(fieldIds.map(id=>[id,document.getElementById(id).value]));}
function snapshot(){return {fields:fields(),skills,experiences,educations,projects,photo:photoData,template:currentTemplate};}
function queueSave(){if(!ready||demoMode)return;document.getElementById('save-status').textContent='Saving…';clearTimeout(saveTimer);saveTimer=setTimeout(saveDraft,250);}
function saveDraft(){if(!ready||demoMode)return;clearTimeout(saveTimer);try{localStorage.setItem(DRAFT_KEY,JSON.stringify(snapshot()));document.getElementById('save-status').textContent='Saved on device';}catch(e){document.getElementById('save-status').textContent='Not saved';}}
function applyDraft(d){
 photoRequest++;
 fieldIds.forEach(id=>document.getElementById(id).value=typeof d.fields?.[id]==='string'?d.fields[id]:'');
 skills=Array.isArray(d.skills)?d.skills.filter(x=>typeof x==='string'):[];
 function entries(arr,keys){return Array.isArray(arr)?arr.filter(x=>x&&typeof x==='object').map((x,i)=>({id:i+1,...Object.fromEntries(keys.map(k=>[k,typeof x[k]==='string'?x[k]:'']))})):[];}
 experiences=entries(d.experiences,['company','role','start','end','loc','desc']);educations=entries(d.educations,['school','degree','field','year']);projects=entries(d.projects,['name','role','desc']);
 expId=experiences.length;eduId=educations.length;projId=projects.length;
 photoData=typeof d.photo==='string'&&/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(d.photo)?d.photo:'';
 document.getElementById('photo-input').value='';paintPhoto();renderExperienceList();renderEducationList();renderProjectsList();renderSkills();setTemplate(d.template||'executive');updatePreview();
}
function sampleData(){return {fields:{firstName:'Alex',lastName:'Morgan',jobTitle:'Product Designer',email:'alex@example.com',phone:'+1 415 555 0134',location:'San Francisco, CA',linkedin:'',summary:'Product designer focused on creating clear, accessible digital experiences. Skilled in turning customer insights into practical design decisions and collaborating across teams.'},experiences:[{company:'Studio North',role:'Product Designer',start:'2022',end:'Present',loc:'',desc:'• Designed user flows and prototypes for web products.\n• Partnered with engineering to deliver consistent, accessible interfaces.'}],educations:[{school:'Westbridge University',degree:'B.A.',field:'Visual Communication',year:'2021'}],skills:['UI Design','User Research','Prototyping','Design Systems'],projects:[],template:currentTemplate};}
function loadExample(){if(!demoMode&&(Object.values(fields()).some(x=>x.trim())||skills.length||photoData||[...experiences,...educations,...projects].some(e=>Object.entries(e).some(([k,v])=>k!=='id'&&String(v).trim())))&&!confirm('Replace your current draft with sample content?'))return;applyDraft(sampleData());showToast('Sample content loaded. Edit it to make it yours.','success');}
function resetDraft(){if(!confirm('Clear all resume content and the saved local draft?'))return;applyDraft({template:currentTemplate});addExperience();addEducation();saveDraft();showToast('Draft cleared.','success');}
window.addEventListener('DOMContentLoaded',()=>{
 setupResponsive();let stored=null;try{stored=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');}catch(e){}
 if(demoMode){applyDraft(sampleData());document.getElementById('save-status').textContent='Sample preview';const banner=document.createElement('div');banner.className='demo-banner';banner.innerHTML='You are editing sample data. Changes here are not saved. <a href="about.html">Open your own workspace →</a>';document.querySelector('.editor-intro').prepend(banner);}else if(stored&&typeof stored==='object'){applyDraft(stored);}else{addExperience();addEducation();}
 const tpl=params.get('template');if(tpl)setTemplate(tpl);
 document.querySelectorAll('.tpl-card').forEach(el=>el.addEventListener('click',()=>{if(window.innerWidth<=640){closeSidebar();showMobilePanel('preview');}}));
 document.querySelectorAll('.nav-item,.tpl-card').forEach(el=>{el.tabIndex=0;el.setAttribute('role','button');el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});});
 document.getElementById('photo-preview-box').tabIndex=0;document.getElementById('photo-preview-box').setAttribute('role','button');document.getElementById('photo-preview-box').setAttribute('aria-label','Upload profile photo');document.getElementById('photo-preview-box').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();document.getElementById('photo-input').click();}});
 // Associate existing labels, including dynamically inserted entry fields.
 let n=0;function labels(){document.querySelectorAll('.form-group').forEach(g=>{const label=g.querySelector('label'), input=g.querySelector('input:not([type=file]),textarea');if(label&&input){if(!input.id)input.id='field-'+(++n);label.htmlFor=input.id;}});document.querySelectorAll('.entry-delete').forEach(b=>b.setAttribute('aria-label','Remove entry'));}
 labels();new MutationObserver(labels).observe(document.getElementById('editor'),{childList:true,subtree:true});
 document.getElementById('summary').setAttribute('aria-label','Professional summary');document.getElementById('skill-input').setAttribute('aria-label','Add a skill');
 ready=true;updatePreview();if(!demoMode)saveDraft();
 new ResizeObserver(updateWrapperHeight).observe(document.querySelector('.preview-scroll'));if(document.fonts)document.fonts.ready.then(updateWrapperHeight);
 window.addEventListener('resize',updateWrapperHeight);window.addEventListener('pagehide',saveDraft);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveDraft();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar();});
});
