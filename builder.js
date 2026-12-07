// ── STATE VARS ──
var currentTemplate = 'executive';
var skills = [];
var experiences = [];
var educations = [];
var projects = [];
var expId = 0;
var eduId = 0;
var projId = 0;
var photoData = '';

// ── PHOTO UPLOAD ──
var photoRequest=0;
function paintPhoto(){var img=document.getElementById('photo-img-preview');if(photoData)img.src=photoData;else img.removeAttribute('src');img.style.display=photoData?'block':'none';document.getElementById('photo-placeholder').style.display=photoData?'none':'block';document.getElementById('photo-placeholder-text').style.display=photoData?'none':'block';document.getElementById('photo-remove-btn').style.display=photoData?'inline-flex':'none';}
function handlePhotoUpload(event){
 var file=event.target.files[0];if(!file)return;var req=++photoRequest;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024){showToast('Choose a JPG, PNG or WebP under 10 MB.','error');event.target.value='';return;}
 var url=URL.createObjectURL(file),img=new Image();img.onload=function(){try{if(req!==photoRequest)return;var ratio=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*ratio));c.height=Math.max(1,Math.round(img.height*ratio));var ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);photoData=c.toDataURL('image/jpeg',0.88);paintPhoto();updatePreview();}finally{URL.revokeObjectURL(url);}};img.onerror=function(){URL.revokeObjectURL(url);showToast('This image could not be opened.','error');};img.src=url;
}

function removePhoto() {
  photoRequest++;
  photoData = '';
  var img = document.getElementById('photo-img-preview');
  var placeholder = document.getElementById('photo-placeholder');
  var placeholderTxt = document.getElementById('photo-placeholder-text');
  var removeBtn = document.getElementById('photo-remove-btn');
  if (img) { img.src = ''; img.style.display = 'none'; }
  if (placeholder) placeholder.style.display = 'block';
  if (placeholderTxt) placeholderTxt.style.display = 'block';
  if (removeBtn) removeBtn.style.display = 'none';
  var inp = document.getElementById('photo-input');
  if (inp) inp.value = '';
  updatePreview();
}

// ── RESPONSIVE ──
function setupResponsive() {
  var mq = window.matchMedia('(max-width: 900px)');
  function check(e) {
    var btn = document.getElementById('menu-btn');
    if (btn) btn.style.display = e.matches ? 'flex' : 'none';
    if (!e.matches) closeSidebar();
  }
  mq.addEventListener('change', check);
  check(mq);
}

function toggleSidebar() {
  var sb = document.getElementById('sidebar');
  var ov = document.getElementById('sidebar-overlay');
  if (sb.classList.contains('open')) { sb.classList.remove('open'); ov.classList.remove('open'); }
  else { sb.classList.add('open'); ov.classList.add('open'); }
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
}

function showMobilePanel(panel) {
  closeSidebar();
  var editor = document.getElementById('editor');
  var preview = document.getElementById('preview-panel');
  var tabEdit = document.getElementById('tab-edit');
  var tabPrev = document.getElementById('tab-preview');
  if (panel === 'edit') {
    editor.classList.add('mobile-active'); preview.classList.remove('mobile-active');
    tabEdit.classList.add('active'); tabPrev.classList.remove('active');
  } else {
    preview.classList.add('mobile-active'); editor.classList.remove('mobile-active');
    tabPrev.classList.add('active'); tabEdit.classList.remove('active');
    // Recalculate after panel is visible in DOM
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        scaleMobilePreview();
      });
    });
  }
}

function scrollToSection(id) {
  if (window.innerWidth <= 640) showMobilePanel('edit');
  var el = document.getElementById('section-' + id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
  var nav = document.getElementById('nav-' + id);
  if (nav) nav.classList.add('active');
  closeSidebar();
}

function setTemplate(tpl) {
  if (!document.getElementById("tpl-"+tpl)) return;
  currentTemplate = tpl;
  document.querySelectorAll('.tpl-card').forEach(function(c) { c.classList.remove('active'); });
  var card = document.getElementById('tpl-' + tpl);
  if (card) card.classList.add('active');
  updatePreview();
}

// ── EXPERIENCE ──
function addExperience() {
  expId++;
  experiences.push({ id: expId, company:'', role:'', start:'', end:'', loc:'', desc:'' });
  renderExperienceList(); updatePreview();
}
function removeExperience(id) {
  experiences = experiences.filter(function(e) { return e.id !== id; });
  renderExperienceList(); updatePreview();
}
function getExp(id) { return experiences.find(function(e) { return e.id === id; }) || {}; }
function renderExperienceList() {
  var el = document.getElementById('experience-list');
  if (!el) return;
  el.innerHTML = experiences.map(function(e) {
    return '<div class="entry-card">' +
      '<div class="entry-card-header"><div class="entry-card-title">Experience #' + e.id + '</div><button class="entry-delete" onclick="removeExperience(' + e.id + ')">×</button></div>' +
      '<div class="form-row"><div class="form-group"><label class="form-label">Company</label><input class="form-input" value="' + esc(e.company) + '" placeholder="Acme Corp" oninput="getExp(' + e.id + ').company=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">Job Title</label><input class="form-input" value="' + esc(e.role) + '" placeholder="Software Engineer" oninput="getExp(' + e.id + ').role=this.value;updatePreview()"></div></div>' +
      '<div class="form-row triple"><div class="form-group"><label class="form-label">Start</label><input class="form-input" value="' + esc(e.start) + '" placeholder="Jan 2021" oninput="getExp(' + e.id + ').start=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">End</label><input class="form-input" value="' + esc(e.end) + '" placeholder="Present" oninput="getExp(' + e.id + ').end=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">Location</label><input class="form-input" value="' + esc(e.loc||'') + '" placeholder="Remote" oninput="getExp(' + e.id + ').loc=this.value;updatePreview()"></div></div>' +
      '<div class="form-row single"><div class="form-group"><label class="form-label">Description / Achievements</label><textarea class="form-textarea" rows="3" placeholder="• Led development of..." oninput="getExp(' + e.id + ').desc=this.value;updatePreview()">' + esc(e.desc) + '</textarea></div></div>' +
    '</div>';
  }).join('');
}

// ── EDUCATION ──
function addEducation() {
  eduId++;
  educations.push({ id: eduId, school:'', degree:'', field:'', year:'' });
  renderEducationList(); updatePreview();
}
function removeEducation(id) {
  educations = educations.filter(function(e) { return e.id !== id; });
  renderEducationList(); updatePreview();
}
function getEdu(id) { return educations.find(function(e) { return e.id === id; }) || {}; }
function renderEducationList() {
  var el = document.getElementById('education-list');
  if (!el) return;
  el.innerHTML = educations.map(function(e) {
    return '<div class="entry-card">' +
      '<div class="entry-card-header"><div class="entry-card-title">Education #' + e.id + '</div><button class="entry-delete" onclick="removeEducation(' + e.id + ')">×</button></div>' +
      '<div class="form-row"><div class="form-group"><label class="form-label">School / University</label><input class="form-input" value="' + esc(e.school) + '" placeholder="MIT" oninput="getEdu(' + e.id + ').school=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">Degree</label><input class="form-input" value="' + esc(e.degree) + '" placeholder="B.Sc. Computer Science" oninput="getEdu(' + e.id + ').degree=this.value;updatePreview()"></div></div>' +
      '<div class="form-row"><div class="form-group"><label class="form-label">Field of Study</label><input class="form-input" value="' + esc(e.field) + '" placeholder="Computer Science" oninput="getEdu(' + e.id + ').field=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">Year</label><input class="form-input" value="' + esc(e.year) + '" placeholder="2022" oninput="getEdu(' + e.id + ').year=this.value;updatePreview()"></div></div>' +
    '</div>';
  }).join('');
}

// ── PROJECTS ──
function addProject() {
  projId++;
  projects.push({ id: projId, name:'', role:'', desc:'' });
  renderProjectsList(); updatePreview();
}
function removeProject(id) {
  projects = projects.filter(function(e) { return e.id !== id; });
  renderProjectsList(); updatePreview();
}
function getProj(id) { return projects.find(function(e) { return e.id === id; }) || {}; }
function renderProjectsList() {
  var el = document.getElementById('projects-list');
  if (!el) return;
  el.innerHTML = projects.map(function(e) {
    return '<div class="entry-card">' +
      '<div class="entry-card-header"><div class="entry-card-title">Project #' + e.id + '</div><button class="entry-delete" onclick="removeProject(' + e.id + ')">×</button></div>' +
      '<div class="form-row"><div class="form-group"><label class="form-label">Project Name</label><input class="form-input" value="' + esc(e.name) + '" placeholder="Analytics Dashboard" oninput="getProj(' + e.id + ').name=this.value;updatePreview()"></div><div class="form-group"><label class="form-label">Your Role</label><input class="form-input" value="' + esc(e.role) + '" placeholder="Lead Developer" oninput="getProj(' + e.id + ').role=this.value;updatePreview()"></div></div>' +
      '<div class="form-row single"><div class="form-group"><label class="form-label">Description</label><textarea class="form-textarea" rows="2" placeholder="What you built and your impact..." oninput="getProj(' + e.id + ').desc=this.value;updatePreview()">' + esc(e.desc) + '</textarea></div></div>' +
    '</div>';
  }).join('');
}

// ── SKILLS ──
function addSkill() {
  var input = document.getElementById('skill-input');
  var val = input.value.trim();
  if (!val || skills.some(s=>s.toLowerCase()===val.toLowerCase())) { input.value = ''; return; }
  skills.push(val);
  input.value = '';
  renderSkills(); updatePreview(); calcStrength();
}
function removeSkill(skill) {
  skills = skills.filter(function(s) { return s !== skill; });
  renderSkills(); updatePreview();
}
function renderSkills() {
  var el = document.getElementById('skills-container'); el.replaceChildren();
  skills.forEach(function(skill){var tag=document.createElement('div');tag.className='skill-tag';tag.append(document.createTextNode(skill+' '));var b=document.createElement('button');b.type='button';b.className='skill-tag-remove';b.textContent='×';b.setAttribute('aria-label','Remove '+skill);b.onclick=function(){removeSkill(skill)};tag.append(b);el.append(tag);});
}

// ── HELPERS ──
function esc(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function getData() {
  return {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    jobTitle: document.getElementById('jobTitle').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value || '',
    location: document.getElementById('location').value || '',
    linkedin: document.getElementById('linkedin').value || '',
    summary: document.getElementById('summary').value || '',
    photo: photoData || '',
  };
}

// ── PREVIEW ──
function updatePreview() {
  var d = getData();
  var name = [d.firstName,d.lastName].filter(Boolean).join(' ') || 'Your Name';

  // Passport photo HTML — shown in top-right of header for most templates
  var photoHTML = d.photo
    ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">'
    : '';

  // Build smart clickable contact links
  function contactLink(val) {
    if (!val) return '';
    var v = val.trim();
    var href = '';
    if (/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(v)) {
      href = 'mailto:' + v;
    } else if (/^[\d\s().+\-]{6,}$/.test(v)) {
      href = 'tel:' + v.replace(/\s/g,'');
    } else if (/^(?:https?:\/\/)?(?:www\.)?linkedin\.com(?:\/|$)/i.test(v)) {
      href = (/^https?:\/\//i.test(v) ? '' : 'https://') + v;
    } else if (/^(https?:\/\/|www\.)/i.test(v)) {
      href = (/^https?:\/\//i.test(v) ? '' : 'https://') + v;
    }
    if (href) {
      return '<a href="' + esc(href) + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;border-bottom:1px dotted currentColor;">' + esc(v) + '</a>';
    }
    return '<span>' + esc(v) + '</span>';
  }

  var contactItems = [d.email, d.phone, d.location, d.linkedin].filter(Boolean);
  var contactHTML = contactItems.map(function(c) {
    return '<span>' + contactLink(c) + '</span>';
  }).join('');

  var expHTML = experiences.filter(function(e) { return e.company || e.role; }).map(function(e) {
    var date = [e.start, e.end].filter(Boolean).join(' – ');
    return '<div class="r-entry"><div class="r-entry-head"><div class="r-entry-company">' + esc(e.company||'') + '</div><div class="r-entry-date">' + esc(date) + '</div></div>' +
      (e.role || e.loc ? '<div class="r-entry-role">' + esc([e.role,e.loc].filter(Boolean).join(' · ')) + '</div>' : '') +
      (e.desc ? '<div class="r-entry-desc">' + esc(e.desc).replace(/\n/g,'<br>') + '</div>' : '') +
    '</div>';
  }).join('');

  var eduHTML = educations.filter(function(e) { return e.school || e.degree; }).map(function(e) {
    return '<div class="r-entry"><div class="r-entry-head"><div class="r-entry-company">' + esc(e.school||'') + '</div><div class="r-entry-date">' + esc(e.year||'') + '</div></div>' +
      '<div class="r-entry-role">' + esc([e.degree,e.field].filter(Boolean).join(', ')) + '</div></div>';
  }).join('');

  var projHTML = projects.filter(function(p) { return p.name; }).map(function(p) {
    return '<div class="r-entry"><div class="r-entry-head"><div class="r-entry-company">' + esc(p.name) + '</div><div class="r-entry-date">' + esc(p.role||'') + '</div></div>' +
      (p.desc ? '<div class="r-entry-desc">' + esc(p.desc).replace(/\n/g,'<br>') + '</div>' : '') + '</div>';
  }).join('');

  var html = '';
  if (currentTemplate === 'executive') {
    html = '<div class="tpl-executive"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div>';
  } else if (currentTemplate === 'modern') {
    var initials = ((d.firstName[0]||'') + (d.lastName[0]||'')).toUpperCase();
    html = '<div class="tpl-modern"><div class="resume-header"><div class="r-avatar">' + esc(initials) + '</div><div><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div></div>' +
      '<div class="resume-body"><div class="r-sidebar">' +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<div class="r-skill">• '+esc(s)+'</div>';}).join('') + '</div></div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
      '</div><div class="r-main">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">About Me</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div></div>';
  } else if (currentTemplate === 'minimal') {
    html = '<div class="tpl-minimal"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-section-body"><div class="r-summary">' + esc(d.summary) + '</div></div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div><div class="r-section-body">' + expHTML + '</div></div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div><div class="r-section-body">' + eduHTML + '</div></div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-section-body"><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div><div class="r-section-body">' + projHTML + '</div></div>' : '') +
      '</div></div>';
  } else if (currentTemplate === 'classic') {
    html = '<div class="tpl-classic"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(esc).join(' · ') + '</div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div>';


  } else if (currentTemplate === 'bold') {
    html = '<div class="tpl-bold"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div>';

  } else if (currentTemplate === 'elegant') {
    html = '<div class="tpl-elegant"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;text-align:center;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><hr class="r-divider"><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(184,134,11,0.4);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Profile</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div>';

  } else if (currentTemplate === 'tech') {
    html = '<div class="tpl-tech"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div>' +
      '<div class="resume-body">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">About</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (skills.length ? '<div class="r-section"><div class="r-section-title">Stack</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div></div>';

  } else if (currentTemplate === 'sidebar') {
    var contactItems2 = [d.email, d.phone, d.location, d.linkedin].filter(Boolean);
    var initials2 = ((d.firstName[0]||'') + (d.lastName[0]||'')).toUpperCase();
    html = '<div class="tpl-sidebar"><div class="resume-page-wrap">' +
      '<div class="r-left">' +
        '<div class="r-avatar-lg">' + esc(initials2) + '</div>' +
        '<div class="r-name">' + esc(name) + '</div>' +
        '<div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div>' +
        (contactItems2.length ? '<div class="r-side-section"><div class="r-side-label">Contact</div>' + contactItems2.map(function(c){return '<div class="r-contact-item">'+contactLink(c)+'</div>';}).join('') + '</div>' : '') +
        (skills.length ? '<div class="r-side-section"><div class="r-side-label">Skills</div>' + skills.map(function(s){return '<div class="r-skill-side">'+esc(s)+'</div>';}).join('') + '</div>' : '') +
      '</div>' +
      '<div class="r-right">' +
        (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') +
        (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') +
        (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') +
        (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') +
      '</div>' +
    '</div></div>';


  } else if (currentTemplate === 'crimson') {
    html = '<div class="tpl-crimson"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'forest') {
    html = '<div class="tpl-forest"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'slate') {
    html = '<div class="tpl-slate"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body"><div class="r-main">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div><div class="r-aside">' + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<div class="r-skill">'+esc(s)+'</div>';}).join('') + '</div></div>' : '') + '</div></div></div>';
  } else if (currentTemplate === 'violet') {
    html = '<div class="tpl-violet"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'coral') {
    html = '<div class="tpl-coral"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div><div class="r-header-bar"></div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'obsidian') {
    html = '<div class="tpl-obsidian"><div class="resume-wrapper"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.15);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div></div>';
  } else if (currentTemplate === 'teal') {
    html = '<div class="tpl-teal"><div class="r-accent-bar"></div><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(13,148,136,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'copper') {
    html = '<div class="tpl-copper"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'ice') {
    html = '<div class="tpl-ice"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'noir') {
    html = '<div class="tpl-noir"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'rose') {
    html = '<div class="tpl-rose"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'sand') {
    html = '<div class="tpl-sand"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(0,0,0,0.15);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'midnight') {
    html = '<div class="tpl-midnight"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'mint') {
    html = '<div class="tpl-mint"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-accent-line"></div><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(16,185,129,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  } else if (currentTemplate === 'dusk') {
    html = '<div class="tpl-dusk"><div class="resume-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div style="flex:1;"><div class="r-name">' + esc(name) + '</div><div class="r-title">' + esc(d.jobTitle || 'Professional title') + '</div><div class="r-contact">' + contactHTML + '</div></div>' + (d.photo ? '<img src="' + d.photo + '" alt="Photo" style="width:110px;height:135px;object-fit:cover;border-radius:4px;border:3px solid rgba(255,255,255,0.3);flex-shrink:0;">' : '') + '</div><div class="resume-body">' + (d.summary ? '<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">' + esc(d.summary) + '</div></div>' : '') + (expHTML ? '<div class="r-section"><div class="r-section-title">Experience</div>' + expHTML + '</div>' : '') + (eduHTML ? '<div class="r-section"><div class="r-section-title">Education</div>' + eduHTML + '</div>' : '') + (skills.length ? '<div class="r-section"><div class="r-section-title">Skills</div><div class="r-skills-list">' + skills.map(function(s){return '<span class="r-skill">'+esc(s)+'</span>';}).join('') + '</div></div>' : '') + (projHTML ? '<div class="r-section"><div class="r-section-title">Projects</div>' + projHTML + '</div>' : '') + '</div></div>';
  }
  var previewEl = document.getElementById('resume-preview');
  if (previewEl) {
    previewEl.innerHTML = html;
    if(d.photo && ['modern','sidebar'].includes(currentTemplate)) {var avatar=previewEl.querySelector('.r-avatar,.r-avatar-lg');if(avatar){avatar.textContent='';var img=document.createElement('img');img.src=d.photo;img.alt='Profile photo';img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:inherit';avatar.append(img);}}
    previewEl.dataset.template=currentTemplate; previewEl.classList.toggle("missing-title",!d.jobTitle);
    requestAnimationFrame(updateWrapperHeight);
    calcStrength(); queueSave();
  }
}

function scaleMobilePreview(){updateWrapperHeight();}
function updateWrapperHeight(){
  var page=document.getElementById('resume-preview'), wrapper=document.querySelector('.resume-page-wrapper'), scroll=document.querySelector('.preview-scroll');
  if(!scroll.clientWidth)return;
  var cs=getComputedStyle(scroll), avail=scroll.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight), scale=Math.min(1,avail/794);
  wrapper.style.width=(794*scale)+'px';page.style.transform='scale('+scale+')';wrapper.style.height=Math.ceil(page.scrollHeight*scale)+'px';
  document.getElementById('page-info').textContent=page.scrollHeight>1125?'A4 · Multiple pages in print':'A4 · Live document';
}
function calcStrength(){
 var d=getData(), score=0,tips=[];
 [[d.firstName||d.lastName,15,'Add your name'],[d.email && document.getElementById('email').validity.valid,15,'Add a valid email'],[d.jobTitle,10,'Add a job title'],[d.summary.trim(),20,'Write a summary'],[experiences.some(e=>e.company||e.role),20,'Add experience if applicable'],[skills.length>=3,15,'Add 3 skills'],[educations.some(e=>e.school||e.degree),5,'Add education']].forEach(function(x){if(x[0])score+=x[1];else tips.push(x[2]);});
 document.getElementById('strength-pct').textContent=score+'%';document.getElementById('strength-bar').style.width=score+'%';document.getElementById('strength-tips').textContent=tips.slice(0,2).join(' · ')||'All suggested sections complete.';document.getElementById('editor-progress').textContent=score+'% complete';
}
function exportPDF(){
 var d=getData();if(!d.firstName&&!d.lastName){showToast('Add your name before exporting.','error');scrollToSection('personal');return;}
 if(!d.jobTitle && !confirm('Your professional title is empty. Export without it?'))return;
 var old=document.title;document.title=[d.firstName,d.lastName,'Resume'].filter(Boolean).join('_');
 document.body.classList.add('printing');
 window.print();document.body.classList.remove('printing');document.title=old;
}

// ── TOAST ──
function showToast(msg, type) {
  var t = document.getElementById('toast');
  clearTimeout(window.resumeToastTimer);
  t.textContent = (type==='success'?'✓ ':type==='error'?'✕ ':'') + msg;
  t.className = 'toast ' + (type||'') + ' show';
  window.resumeToastTimer=setTimeout(function(){ t.classList.remove('show'); }, 3000);
}

