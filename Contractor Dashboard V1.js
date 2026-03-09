
// ══════════════════════════════════════════════════════════
//  DATA — BRAND PRESETS (Tool 1 accuracy)
// ══════════════════════════════════════════════════════════
var BRANDS = [
  { id:'dulux',   name:'ICI Dulux',      col:'#1e3a6e' },
  { id:'nippon',  name:'Nippon Paint',   col:'#8b1a1a' },
  { id:'diamond', name:'Diamond Paints', col:'#1a5c2a' },
  { id:'brighto', name:'Brighto',        col:'#7a4a00' },
  { id:'master',  name:'Master Paints',  col:'#3d0080' },
  { id:'custom',  name:'Custom',         col:'#3d3d3d' }
];

// Rs per unit: gallons for paint/primer, kg for putty
var BRAND_PRICES = {
  dulux:   { int_primer:4800,int_paint:7200,int_putty:350, ext_primer:4800,ext_paint:9600,ext_putty:0, ceil_primer:4800,ceil_paint:4000,ceil_putty:350,  metal_paint:2600,wood_paint:3200,wood_polish:1800,deco_paint:6000 },
  nippon:  { int_primer:4600,int_paint:7000,int_putty:330, ext_primer:4600,ext_paint:9200,ext_putty:0, ceil_primer:4600,ceil_paint:3800,ceil_putty:330,  metal_paint:2400,wood_paint:3000,wood_polish:1700,deco_paint:5800 },
  diamond: { int_primer:3800,int_paint:5600,int_putty:300, ext_primer:3800,ext_paint:8000,ext_putty:0, ceil_primer:3800,ceil_paint:3200,ceil_putty:300,  metal_paint:1600,wood_paint:2000,wood_polish:1200,deco_paint:3500 },
  brighto: { int_primer:3600,int_paint:5200,int_putty:280, ext_primer:3600,ext_paint:7600,ext_putty:0, ceil_primer:3600,ceil_paint:3000,ceil_putty:280,  metal_paint:1500,wood_paint:1900,wood_polish:1100,deco_paint:3200 },
  master:  { int_primer:1800,int_paint:3700,int_putty:260, ext_primer:2300,ext_paint:4000,ext_putty:0, ceil_primer:1800,ceil_paint:2000,ceil_putty:260,  metal_paint:1700,wood_paint:2100,wood_polish:1300,deco_paint:3800 },
  custom:  { int_primer:0,   int_paint:0,   int_putty:0,   ext_primer:0,   ext_paint:0,   ext_putty:0, ceil_primer:0,   ceil_paint:0,   ceil_putty:0,    metal_paint:0,   wood_paint:0,   wood_polish:0,   deco_paint:0    }
};

// sqft per gallon (paint/primer) | sqft per kg (putty) — per coat
var BRAND_COV = {
  dulux:   { int_primer:540,int_paint:540,int_putty:18, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:18, metal_paint:350,wood_paint:300 },
  nippon:  { int_primer:540,int_paint:540,int_putty:18, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:18, metal_paint:350,wood_paint:300 },
  diamond: { int_primer:540,int_paint:540,int_putty:17, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:17, metal_paint:340,wood_paint:280 },
  brighto: { int_primer:540,int_paint:540,int_putty:17, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:17, metal_paint:340,wood_paint:280 },
  master:  { int_primer:540,int_paint:540,int_putty:18, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:18, metal_paint:345,wood_paint:290 },
  custom:  { int_primer:540,int_paint:540,int_putty:18, ext_primer:540,ext_paint:400, ceil_primer:540,ceil_paint:580,ceil_putty:18, metal_paint:350,wood_paint:300 }
};

var SERVICES = [
  { id:'interior',   name:'Interior Painting',         desc:'Rooms, walls, indoor surfaces',    icon:'🏠', labDef:25  },
  { id:'exterior',   name:'Exterior Painting',         desc:'Facade, trim, external walls',     icon:'🏗️', labDef:30  },
  { id:'featceil',   name:'Featured Ceiling',          desc:'Borders, coffers, ornate ceilings',icon:'✨', labDef:40  },
  { id:'gray',       name:'Gray Structure',            desc:'Full house fresh — sqft or marla', icon:'🏛️', labDef:28  },
  { id:'repaint',    name:'Full House Repaint',        desc:'Complete repaint — all surfaces',  icon:'🔄', labDef:28  },
  { id:'metal',      name:'Metal Painting',            desc:'Doors, gates, ironwork',           icon:'🚪', labDef:45  },
  { id:'wood',       name:'Wood Painting / Polish',    desc:'Wooden doors, trim, furniture',    icon:'🪵', labDef:50  },
  { id:'decorative', name:'Decorative Finishes',       desc:'Texture, stucco, special effects', icon:'🎨', labDef:120 },
  { id:'antidamp',   name:'Anti-Damp Treatment',       desc:'All-in rate per sqft',             icon:'💧', labDef:120 },
  { id:'waterproof', name:'Exterior Waterproofing',    desc:'All-in waterproofing rate',        icon:'🌧️', labDef:150 },
  { id:'prepwork',   name:'Prep Work',                 desc:'Masking, polythene, cleaning',     icon:'🛡️', labDef:0   }
];

var LABOR_MAP = {
  interior:'Interior Walls + Ceilings', exterior:'Exterior Walls',
  featceil:'Featured Ceiling', gray:'Gray Structure (Full)', repaint:'Full House Repaint',
  metal:'Metal Work', wood:'Wood Work', decorative:'Decorative Finishes',
  antidamp:'Anti-Damp (all-in)', waterproof:'Waterproofing (all-in)'
};

// ══════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════
var G = {
  selBrand: 'dulux',
  services: [],
  areas: { interior:0, roomceil:0, exterior:0, ceiling:0, metal:0, wood:0, decorative:0, antidamp:0, waterproof:0 },
  matRows: [],
  pricing: { mat:0, lab:0, extras:0, base:0, ovh:0, profit:0, discount:0, gst:0, final:0 },
  crew: { painters:2, helpers:1, days:0, finish:'' },
  projects: [],
  logos: { est:null, quot:null },
  lang: { est:'en', quot:'en' },
  extraCnt: 0,
  rowCnt: 0
};

// ══════════════════════════════════════════════════════════
//  UTILITIES
// ══════════════════════════════════════════════════════════
var $ = function(id){ return document.getElementById(id); };
var v = function(id, def){ var e=$(id); return e ? (parseFloat(e.value)||(def!==undefined?def:0)) : (def!==undefined?def:0); };
var sv = function(id, def){ var e=$(id); return e ? (e.value||def||'') : (def||''); };
var fmtRs = function(n){ return 'Rs '+(Math.round(n||0)).toLocaleString(); };
var fmtRsR = function(n){ var r=Math.round(n||0), rem=r%1000; return 'Rs '+(rem<500?r-rem:r-rem+1000).toLocaleString(); };
var hasSvc = function(id){ return G.services.indexOf(id)>=0; };

function toast(msg, type){
  var t=$('toast'); if(!t) return;
  t.textContent=msg; t.className='';
  if(type) t.classList.add(type);
  t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 2600);
}

function genQid(){
  var id='QT-'+Date.now().toString().slice(-6);
  var el=$('qId'); if(el) el.value=id;
  return id;
}

// ══════════════════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════════════════
var STEPS = [
  {id:'projects', lbl:'Projects'},
  {id:'details',  lbl:'Details'},
  {id:'services', lbl:'Services'},
  {id:'area',     lbl:'Areas'},
  {id:'materials',lbl:'Materials'},
  {id:'costs',    lbl:'Costs'},
  {id:'timeline', lbl:'Timeline'},
  {id:'estimate', lbl:'Estimate'},
  {id:'quotation',lbl:'Quotation'}
];

function renderNav(){
  var ns=$('nav-steps'); if(!ns) return;
  ns.innerHTML=STEPS.map(function(s,i){
    var p=$('p-'+s.id);
    var done=p&&p.classList.contains('done');
    var open=p&&p.classList.contains('open');
    return '<div class="mh-step'+(open?' active':done?' done':'')+'" onclick="openPanel(\''+s.id+'\')">'+
      '<span class="mh-step-num">'+String(i).padStart(2,'0')+'</span>'+
      '<span class="mh-step-lbl">'+s.lbl+'</span>'+
      (done&&!open?'<span class="mh-check">✓</span>':'')+
    '</div>';
  }).join('');
}

function togglePanel(id){
  var p=$('p-'+id); if(!p) return;
  var wasOpen=p.classList.contains('open');
  p.classList.toggle('open', !wasOpen);
  renderNav();
}

function openPanel(id){
  var p=$('p-'+id); if(!p) return;
  p.classList.add('open');
  setTimeout(function(){ p.scrollIntoView({behavior:'smooth',block:'start'}); }, 80);
  renderNav();
  if(id==='costs'){ buildLabTable(); buildMatRatesTable(); calcCosts(); }
  if(id==='materials'){ calcMaterials(); }
  if(id==='timeline'){ calcTimeline(); }
}

// ══════════════════════════════════════════════════════════
//  PROJECTS
// ══════════════════════════════════════════════════════════
function saveProject(){
  var name=sv('cName','').trim();
  if(!name){ toast('Enter client name first.','err'); return; }
  var pid=sv('qId','')||genQid();
  var proj={
    pid, name,
    phone:sv('cPhone'), email:sv('cEmail'),
    addr:sv('pAddr'), city:sv('pCity','Lahore'),
    type:sv('pType'), marla:sv('pMarla'), floors:sv('pFloors','1'), height:sv('pHeight'),
    notes:sv('pNotes'),
    date:new Date().toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric'}),
    svcs:G.services.slice(), areas:JSON.parse(JSON.stringify(G.areas)),
    pricing:JSON.parse(JSON.stringify(G.pricing)), crew:JSON.parse(JSON.stringify(G.crew)),
    final:G.pricing.final
  };
  var idx=G.projects.findIndex(function(p){ return p.pid===pid; });
  if(idx>=0) G.projects[idx]=proj; else G.projects.unshift(proj);
  dbSave(); renderProjects(); updateStatus(); toast('Project saved ✓','ok');
}

function loadProject(pid){
  var proj=G.projects.find(function(p){ return p.pid===pid; }); if(!proj) return;
  var m={cName:'name',cPhone:'phone',cEmail:'email',pAddr:'addr',pCity:'city',pType:'type',pMarla:'marla',pFloors:'floors',pHeight:'height',pNotes:'notes',qId:'pid'};
  Object.keys(m).forEach(function(id){ var el=$(id); if(el) el.value=proj[m[id]]||''; });
  G.services=proj.svcs?proj.svcs.slice():[];
  G.areas=JSON.parse(JSON.stringify(proj.areas||G.areas));
  G.pricing=JSON.parse(JSON.stringify(proj.pricing||G.pricing));
  G.crew=JSON.parse(JSON.stringify(proj.crew||G.crew));
  renderServices(); renderAreaPanels(); updateTicker(); checkScaff();
  openPanel('details'); toast('Loaded: '+proj.name,'ok');
}

function deleteProject(pid){
  if(!confirm('Delete this project?')) return;
  G.projects=G.projects.filter(function(p){ return p.pid!==pid; });
  dbSave(); renderProjects(); updateStatus(); toast('Deleted.');
}

function newProject(){
  if(!confirm('Start fresh? Unsaved changes will be lost.')) return;
  ['cName','cPhone','cEmail','pAddr','pNotes','pMarla','pHeight'].forEach(function(id){ var e=$(id); if(e) e.value=''; });
  $('pFloors').value=1; $('pType').value=''; $('pCity').value='Lahore';
  G.services=[]; G.areas={interior:0,roomceil:0,exterior:0,ceiling:0,metal:0,wood:0,decorative:0,antidamp:0,waterproof:0};
  G.matRows=[]; G.pricing={mat:0,lab:0,extras:0,base:0,ovh:0,profit:0,discount:0,gst:0,final:0};
  G.crew={painters:2,helpers:1,days:0,finish:''};
  genQid(); renderServices(); renderAreaPanels(); updateTicker(); toast('New project started','ok');
}

function renderProjects(){
  var g=$('proj-grid'); if(!g) return;
  var ps=$('ps-projects'); if(ps) ps.textContent=G.projects.length+' saved';
  if(!G.projects.length){
    g.innerHTML='<div style="color:var(--dim);font-size:13px;padding:8px 0;">No saved projects yet. Create your first estimate in Step 01.</div>';
    return;
  }
  var tL={fresh:'Fresh Gray',repaint:'Re-Paint',commercial:'Commercial',decorative:'Decorative'};
  g.innerHTML=G.projects.map(function(proj){
    return '<div class="proj-card">'+
      '<button class="proj-card-del" onclick="deleteProject(\''+proj.pid+'\')">✕</button>'+
      '<div class="proj-card-name">'+proj.name+'</div>'+
      '<div class="proj-card-info">'+(proj.addr?proj.addr+', ':'')+proj.city+(proj.marla?' · '+proj.marla+' Marla':'')+'</div>'+
      '<div style="display:flex;gap:5px;flex-wrap:wrap;margin:5px 0 7px;">'+
        (proj.type?'<span class="badge badge-accent">'+(tL[proj.type]||proj.type)+'</span>':'')+
        (proj.date?'<span class="badge badge-ink">'+proj.date+'</span>':'')+
      '</div>'+
      (proj.final?'<div class="proj-card-total">'+fmtRsR(proj.final)+'</div>':'')+
      '<button class="proj-card-load" onclick="loadProject(\''+proj.pid+'\')">↑ Load Project</button>'+
    '</div>';
  }).join('');
}

function dbSave(){ try{ localStorage.setItem('ppsBP_v1',JSON.stringify(G.projects)); }catch(e){} }
function dbLoad(){ try{ var r=localStorage.getItem('ppsBP_v1'); if(r) G.projects=JSON.parse(r); }catch(e){} }

// ══════════════════════════════════════════════════════════
//  DETAILS
// ══════════════════════════════════════════════════════════
function onDetailsChange(){
  var name=sv('cName');
  var ps=$('ps-details'); if(ps) ps.textContent=name?'✓ '+name:'Incomplete';
}

function checkScaff(){
  var h=v('pHeight',0);
  var sw=$('scaff-warn'); if(sw) sw.style.display=h>30?'block':'none';
  var sc=$('scaff-charge'); if(sc) sc.style.display=h>30?'block':'none';
}

// ══════════════════════════════════════════════════════════
//  SERVICES
// ══════════════════════════════════════════════════════════
function renderServices(){
  var g=$('svc-grid'); if(!g) return;
  g.innerHTML=SERVICES.map(function(s){
    var on=hasSvc(s.id);
    return '<div class="svc-card'+(on?' on':'')+'" onclick="toggleSvc(\''+s.id+'\')">'+
      '<div class="svc-chk">'+(on?'✓':'')+'</div>'+
      '<div class="svc-icon">'+s.icon+'</div>'+
      '<div class="svc-name">'+s.name+'</div>'+
      '<div class="svc-desc">'+s.desc+'</div>'+
    '</div>';
  }).join('');
  var ps=$('ps-services'); if(ps) ps.textContent=G.services.length+' selected';
}

function toggleSvc(id){
  var idx=G.services.indexOf(id);
  if(idx>=0) G.services.splice(idx,1); else G.services.push(id);
  renderServices(); renderAreaPanels(); buildLabTable();
}

function clearSvcs(){ G.services=[]; renderServices(); renderAreaPanels(); }

// ══════════════════════════════════════════════════════════
//  AREA PANELS
// ══════════════════════════════════════════════════════════
function renderAreaPanels(){
  var container=$('area-panels'); if(!container) return;
  var empty=$('area-empty-msg');
  if(!G.services.length){
    if(empty) empty.style.display='';
    container.querySelectorAll('.area-block').forEach(function(b){ b.remove(); });
    updateAreaTotals(); return;
  }
  if(empty) empty.style.display='none';
  container.querySelectorAll('.area-block').forEach(function(b){ b.remove(); });

  // INTERIOR
  if(hasSvc('interior')){
    container.appendChild(makeAreaBlock('interior','Interior Painting','🏠',
      [{label:'+ Room',type:'room'},{label:'+ Wall',type:'intwall'}],
      'interior'
    ));
  }

  // EXTERIOR
  if(hasSvc('exterior')){
    container.appendChild(makeAreaBlock('exterior','Exterior Painting','🏗️',
      [{label:'+ Ext. Wall',type:'extwall'},{label:'+ Trim',type:'trim'},{label:'+ Body',type:'body'}],
      'exterior'
    ));
  }

  // FEATURED CEILING
  if(hasSvc('featceil')){
    container.appendChild(makeAreaBlock('featceil','Featured Ceiling','✨',
      [{label:'+ Ceiling Area',type:'fcarea'},{label:'+ Border',type:'fcborder'},{label:'+ Beam',type:'fcbeam'}],
      'featceil'
    ));
  }

  // FULL HOUSE panels
  ['gray','repaint'].forEach(function(sid){
    if(!hasSvc(sid)) return;
    var defs={gray:{title:'Gray Structure (Full House)',icon:'🏛️'},repaint:{title:'Full House Repaint',icon:'🔄'}};
    var def=defs[sid];
    var blk=makeFHBlock(sid, def.title, def.icon);
    container.appendChild(blk);
  });

  // METAL
  if(hasSvc('metal')){
    container.appendChild(makeAreaBlock('metal','Metal Painting','🚪',
      [{label:'+ Metal Door / Gate',type:'metaldoor'},{label:'+ Ironwork',type:'ironwork'}],
      'metal'
    ));
  }

  // WOOD
  if(hasSvc('wood')){
    container.appendChild(makeAreaBlock('wood','Wood Painting / Polish','🪵',
      [{label:'+ Wooden Door',type:'wooddoor'},{label:'+ Trim',type:'woodtrim'},{label:'+ Per Piece',type:'woodpc'}],
      'wood'
    ));
  }

  // DECORATIVE
  if(hasSvc('decorative')){
    container.appendChild(makeAreaBlock('decorative','Decorative Finishes','🎨',
      [{label:'+ Decorative Wall',type:'decowall'}],
      'decorative'
    ));
  }

  // ANTI-DAMP
  if(hasSvc('antidamp')){
    container.appendChild(makeAreaBlock('antidamp','Anti-Damp Treatment','💧',
      [{label:'+ Area (L×W)',type:'simple'}],
      'antidamp'
    ));
  }

  // WATERPROOFING
  if(hasSvc('waterproof')){
    container.appendChild(makeAreaBlock('waterproof','Exterior Waterproofing','🌧️',
      [{label:'+ Area (L×W)',type:'simple'}],
      'waterproof'
    ));
  }

  // PREP WORK
  if(hasSvc('prepwork')){
    var blk=makePrepBlock();
    container.appendChild(blk);
  }

  updateAreaTotals();
}

function makeAreaBlock(panelId, title, icon, addBtns, areaKey){
  var div=document.createElement('div');
  div.className='area-block'; div.id='ab-'+panelId;
  var btnsHtml=addBtns.map(function(b){
    return '<button class="btn btn-ink btn-sm" onclick="addRow(\''+panelId+'\',\''+b.type+'\')">'+b.label+'</button>';
  }).join('');
  div.innerHTML=
    '<div class="area-block-hdr" onclick="toggleAB(\''+panelId+'\')">'+
      '<span class="area-block-ico">'+icon+'</span>'+
      '<span class="area-block-title">'+title+'</span>'+
      '<span class="area-block-sqft" id="ab-sqft-'+panelId+'">0 sqft</span>'+
    '</div>'+
    '<div class="area-block-body" id="ab-body-'+panelId+'">'+
      '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;">'+btnsHtml+'</div>'+
      '<div id="ab-rows-'+panelId+'"></div>'+
      '<div style="color:var(--dim2);font-size:12px;font-family:var(--font-m);" id="ab-empty-'+panelId+'">No measurements yet.</div>'+
    '</div>';
  return div;
}

function makeFHBlock(sid, title, icon){
  var div=document.createElement('div');
  div.className='area-block'; div.id='ab-'+sid;
  var sqBtns=[
    {label:'+ Room',type:'room'},{label:'+ Interior Wall',type:'intwall'},
    {label:'+ Exterior Wall',type:'extwall'},{label:'+ Metal Door',type:'metaldoor'},
    {label:'+ Featured Ceiling',type:'fcarea'}
  ].map(function(b){ return '<button class="btn btn-ink btn-sm" onclick="addRow(\''+sid+'\',\''+b.type+'\')">'+b.label+'</button>'; }).join('');

  var marlaId=sid+'_marla';
  div.innerHTML=
    '<div class="area-block-hdr" onclick="toggleAB(\''+sid+'\')">'+
      '<span class="area-block-ico">'+icon+'</span>'+
      '<span class="area-block-title">'+title+'</span>'+
      '<span class="area-block-sqft" id="ab-sqft-'+sid+'">0 sqft</span>'+
    '</div>'+
    '<div class="area-block-body" id="ab-body-'+sid+'">'+
      '<div class="fh-toggle">'+
        '<button class="fh-btn on" id="fhb-sqft-'+sid+'" onclick="setFHMode(\''+sid+'\',\'sqft\')">📐 SqFt / Room Based</button>'+
        '<button class="fh-btn" id="fhb-marla-'+sid+'" onclick="setFHMode(\''+sid+'\',\'marla\')">🏠 Marla Based</button>'+
      '</div>'+
      '<div id="fh-sqft-'+sid+'">'+
        '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;">'+sqBtns+'</div>'+
        '<div id="ab-rows-'+sid+'"></div>'+
        '<div style="color:var(--dim2);font-size:12px;font-family:var(--font-m);" id="ab-empty-'+sid+'">No measurements yet.</div>'+
      '</div>'+
      '<div id="fh-marla-'+sid+'" style="display:none;">'+buildMarlaUI(sid)+'</div>'+
    '</div>';
  return div;
}

function buildMarlaUI(sid){
  var p=sid+'_ml';
  return '<div class="note note-amber" style="margin-bottom:11px;">Area estimated from property Marla. All multipliers are editable.</div>'+
    '<div class="grid g3" style="margin-bottom:12px;">'+
      '<div class="f"><label>Plot Size (Marla)</label><input type="number" id="'+p+'_m" value="10" min="1" step="0.5" oninput="calcMarla(\''+sid+'\')"></div>'+
      '<div class="f"><label>1 Marla = (sqft)</label><input type="number" id="'+p+'_mf" value="272" min="100" oninput="calcMarla(\''+sid+'\')"><div class="f-hint">Standard = 272</div></div>'+
      '<div class="f"><label>Floors</label><input type="number" id="'+p+'_fl" value="1" min="1" max="20" oninput="calcMarla(\''+sid+'\')"></div>'+
      '<div class="f"><label>Interior Mult.</label><input type="number" id="'+p+'_im" value="3.2" step="0.1" min="0.1" oninput="calcMarla(\''+sid+'\')"><div class="f-hint">Typical 3.0–3.5</div></div>'+
      '<div class="f"><label>Exterior Mult.</label><input type="number" id="'+p+'_em" value="0.6" step="0.1" min="0" oninput="calcMarla(\''+sid+'\')"><div class="f-hint">Typical 0.5–0.8</div></div>'+
      '<div class="f"><label>Ceiling Mult.</label><input type="number" id="'+p+'_cm" value="1.0" step="0.1" min="0" oninput="calcMarla(\''+sid+'\')"><div class="f-hint">Typical 0.8–1.0</div></div>'+
    '</div>'+
    '<div style="display:flex;gap:9px;flex-wrap:wrap;">'+
      ['covered','interior','exterior','ceiling','total'].map(function(k){
        return '<div style="background:var(--paper2);border:1px solid var(--rule);border-radius:var(--r);padding:9px 13px;text-align:center;flex:1;min-width:70px;">'+
          '<div style="font-family:var(--font-h);font-size:22px;color:var(--accent);" id="'+p+'_'+k+'">0</div>'+
          '<div style="font-family:var(--font-m);font-size:8.5px;letter-spacing:1.5px;text-transform:uppercase;color:var(--dim);margin-top:2px;">'+k+'</div></div>';
      }).join('')+
    '</div>';
}

function setFHMode(sid, mode){
  var sqEl=$('fh-sqft-'+sid), maEl=$('fh-marla-'+sid);
  var sqBtn=$('fhb-sqft-'+sid), maBtn=$('fhb-marla-'+sid);
  if(!sqEl) return;
  if(mode==='marla'){
    sqEl.style.display='none'; maEl.style.display='';
    sqBtn.classList.remove('on'); maBtn.classList.add('on');
    calcMarla(sid);
  } else {
    sqEl.style.display=''; maEl.style.display='none';
    sqBtn.classList.add('on'); maBtn.classList.remove('on');
    recalcPanel(sid); updateAreaTotals();
  }
}

function calcMarla(sid){
  var p=sid+'_ml';
  function gv(k){ return v(p+'_'+k, k==='mf'?272:k==='fl'?1:k==='im'?3.2:k==='em'?0.6:k==='cm'?1.0:10); }
  var marlaFt=gv('mf'), floors=gv('fl'), plotM=v(p+'_m',10);
  var covered=Math.round(plotM*marlaFt*floors);
  var interior=Math.round(covered*gv('im')), exterior=Math.round(covered*gv('em')), ceiling=Math.round(covered*gv('cm'));
  var total=interior+exterior+ceiling;
  function se(k,val){ var el=$(p+'_'+k); if(el) el.textContent=val.toLocaleString(); }
  se('covered',covered); se('interior',interior); se('exterior',exterior); se('ceiling',ceiling); se('total',total);
  G.areas['fh_'+sid+'_int']=interior; G.areas['fh_'+sid+'_ext']=exterior;
  G.areas['fh_'+sid+'_ceil']=ceiling; G.areas['fh_'+sid+'_total']=total;
  var badge=$('ab-sqft-'+sid); if(badge) badge.textContent=total.toLocaleString()+' sqft';
  updateAreaTotals();
}

function makePrepBlock(){
  var div=document.createElement('div');
  div.className='area-block'; div.id='ab-prepwork';
  var items=[{id:'tap',n:'Masking Tape',u:'rolls'},{id:'rol',n:'Rollers (9")',u:'pcs'},{id:'bru',n:'Brushes (Assorted)',u:'pcs'},{id:'ppr',n:'Sanding Paper',u:'sheets'},{id:'cov',n:'Polythene Sheets',u:'pcs'},{id:'cls',n:'Cleaning Cloths',u:'pcs'}];
  var rows=items.map(function(it){
    return '<div style="display:grid;grid-template-columns:1fr 70px 60px 100px 90px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--rule);">'+
      '<div style="font-size:12.5px;font-weight:500;">'+it.n+'</div>'+
      '<input type="number" id="prep_'+it.id+'_q" value="0" min="0" placeholder="Qty" class="cov-inp" style="width:100%;text-align:center;" oninput="updatePrepTotal()">'+
      '<div style="font-size:11px;color:var(--dim);text-align:center;">'+it.u+'</div>'+
      '<input type="number" id="prep_'+it.id+'_r" value="0" min="0" placeholder="Rs/unit" class="cov-inp" style="width:100%;" oninput="updatePrepTotal()">'+
      '<div style="font-family:var(--font-m);font-size:12px;font-weight:600;text-align:right;" id="prep_'+it.id+'_t">Rs 0</div>'+
    '</div>';
  }).join('');
  div.innerHTML=
    '<div class="area-block-hdr" onclick="toggleAB(\'prepwork\')">'+
      '<span class="area-block-ico">🛡️</span>'+
      '<span class="area-block-title">Prep Work Materials</span>'+
      '<span class="area-block-sqft" id="ab-sqft-prepwork">Rs 0</span>'+
    '</div>'+
    '<div class="area-block-body" id="ab-body-prepwork">'+
      '<div style="display:grid;grid-template-columns:1fr 70px 60px 100px 90px;gap:8px;padding:4px 0 7px;font-family:var(--font-m);font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--dim);">'+
        '<div>Item</div><div style="text-align:center;">Qty</div><div style="text-align:center;">Unit</div><div style="text-align:right;">Rate (Rs)</div><div style="text-align:right;">Total</div>'+
      '</div>'+
      rows+
      '<div style="display:flex;justify-content:flex-end;padding-top:9px;"><div style="font-family:var(--font-m);font-size:13px;font-weight:700;">Total: <span id="prep-grand">Rs 0</span></div></div>'+
    '</div>';
  return div;
}

function updatePrepTotal(){
  var items=['tap','rol','bru','ppr','cov','cls'];
  var grand=0;
  items.forEach(function(id){
    var qty=v('prep_'+id+'_q',0), rate=v('prep_'+id+'_r',0), tot=Math.round(qty*rate);
    var el=$('prep_'+id+'_t'); if(el) el.textContent=fmtRs(tot);
    grand+=tot;
  });
  var g=$('prep-grand'); if(g) g.textContent=fmtRs(grand);
  var badge=$('ab-sqft-prepwork'); if(badge) badge.textContent=fmtRs(grand);
  calcCosts();
}

function toggleAB(id){
  var body=$('ab-body-'+id); if(!body) return;
  body.style.display=body.style.display==='none'?'':'none';
}

// ══════════════════════════════════════════════════════════
//  AREA ROWS
// ══════════════════════════════════════════════════════════
function addRow(panelId, rowType){
  G.rowCnt++;
  var rid='row'+G.rowCnt;
  var rowsEl=$('ab-rows-'+panelId); if(!rowsEl) return;
  var emptyEl=$('ab-empty-'+panelId); if(emptyEl) emptyEl.style.display='none';

  var defaults={room:'Room',intwall:'Interior Wall',extwall:'Exterior Wall',trim:'Trim',body:'Body Wall',
    fcarea:'Ceiling Area',fcborder:'Border',fcbeam:'Beam',metaldoor:'Metal Door',ironwork:'Ironwork',
    wooddoor:'Wooden Door',woodtrim:'Wood Trim',woodpc:'Piece',decowall:'Deco Wall',simple:'Area'};
  var defName=(defaults[rowType]||'Item')+' '+G.rowCnt;

  var div=document.createElement('div');
  div.className='mrow'; div.id=rid; div.dataset.type=rowType; div.dataset.panel=panelId;

  div.innerHTML=
    '<div class="mrow-top">'+
      '<input class="mrow-name" type="text" value="'+defName+'" placeholder="Name">'+
      '<div class="mrow-sqft" id="'+rid+'-sqft">0 sqft</div>'+
      '<button class="mrow-del" onclick="delRow(\''+rid+'\')">✕</button>'+
    '</div>'+
    buildRowInputs(rid, rowType);

  rowsEl.appendChild(div);
  recalcRow(rid);
}

function buildRowInputs(rid, type){
  function num(k,lbl,val,hint){
    return '<div class="f"><label>'+lbl+'</label>'+
      '<input type="number" id="'+rid+'_'+k+'" value="'+(val||0)+'" min="0" step="0.1" oninput="recalcRow(\''+rid+'\')">'+
      (hint?'<div class="f-hint">'+hint+'</div>':'')+
    '</div>';
  }
  var html='<div class="grid ';
  switch(type){
    case 'room':
      html+='g4">'+num('l','Length (ft)',14)+num('w','Width (ft)',12)+num('h','Height (ft)',10)+num('d','Doors (sqft)',21,'combined')+num('wi','Windows (sqft)',24,'combined')+'</div>'+
        '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dim);margin-top:7px;cursor:pointer;"><input type="checkbox" id="'+rid+'_ceil" checked onchange="recalcRow(\''+rid+'\')">Include ceiling (L × W)</label>';
      break;
    case 'intwall':
      html+='g3">'+num('w','Width (ft)',12)+num('h','Height (ft)',10)+num('d','Deductions (sqft)',0,'doors/windows')+'</div>';
      break;
    case 'extwall':
      html+='g4">'+num('w','Width (ft)',20)+num('h','Height (ft)',12)+num('d','Door Area (sqft)',21)+num('wi','Window Area (sqft)',24)+'</div>';
      break;
    case 'trim': case 'body':
      html+='g2">'+num('l','Length (ft)',20)+num('h','Height (ft)',4)+'</div>';
      break;
    case 'fcarea':
      html+='g3">'+num('l','Length (ft)',15)+num('w','Width (ft)',12)+
        '<div class="f"><label>Surface Factor</label><input type="number" id="'+rid+'_sf" value="1.0" min="0.5" max="5" step="0.1" oninput="recalcRow(\''+rid+'\')"><div class="f-hint">1.0=flat, >1 for ornate</div></div></div>';
      break;
    case 'fcborder':
      html+='g2">'+num('l','Length (ft)',20)+num('h','Depth (ft)',1)+'</div>';
      break;
    case 'fcbeam':
      html+='g3">'+num('p','Perimeter (ft)',4)+num('d','Depth (ft)',1)+num('q','Quantity',1)+'</div>';
      break;
    case 'metaldoor': case 'wooddoor':
      html+='g2">'+num('l','Leaf Width (ft)',type==='wooddoor'?3:3.5)+num('h','Height (ft)',7)+'</div>'+
        '<div style="font-size:10.5px;color:var(--dim);font-family:var(--font-m);margin-top:4px;">× 2 sides automatically</div>';
      break;
    case 'ironwork':
      html+='g2">'+num('l','Length (ft)',10)+num('h','Height (ft)',4)+'</div>';
      break;
    case 'woodtrim':
      html+='g2">'+num('l','Length (ft)',10)+num('w','Width (ft)',0.5)+'</div>';
      break;
    case 'woodpc':
      html+='g2">'+num('q','Quantity (pieces)',1)+'</div>'+
        '<div style="font-size:10.5px;color:var(--dim);font-family:var(--font-m);margin-top:4px;">Rate per piece in Cost Calculator</div>';
      break;
    case 'decowall':
      html+='g2">'+num('w','Width (ft)',12)+num('h','Height (ft)',10)+'</div>';
      break;
    case 'simple':
      html+='g2">'+num('l','Length (ft)',10)+num('w','Width (ft)',10)+'</div>';
      break;
    default:
      html+='g2">'+num('w','Width (ft)',10)+num('h','Height (ft)',10)+'</div>';
  }
  return html;
}

function recalcRow(rid){
  var el=$(rid); if(!el) return 0;
  var type=el.dataset.type;
  function g(k){ var inp=$(rid+'_'+k); return inp?(parseFloat(inp.value)||0):0; }
  function chk(k){ var inp=$(rid+'_'+k); return inp?inp.checked:false; }
  var sqft=0, ceilSqft=0;
  switch(type){
    case 'room': var l=g('l'),w=g('w'),h=g('h'); sqft=Math.max(0,2*(l+w)*h-g('d')-g('wi')); ceilSqft=chk('ceil')?(l*w):0; break;
    case 'intwall': sqft=Math.max(0,g('w')*g('h')-g('d')); break;
    case 'extwall': sqft=Math.max(0,g('w')*g('h')-g('d')-g('wi')); break;
    case 'trim': case 'body': case 'ironwork': sqft=g('l')*g('h'); break;
    case 'fcarea': sqft=g('l')*g('w')*(g('sf')||1); break;
    case 'fcborder': sqft=g('l')*g('h'); break;
    case 'fcbeam': sqft=g('p')*g('d')*g('q'); break;
    case 'metaldoor': case 'wooddoor': sqft=g('l')*g('h')*2; break;
    case 'woodtrim': sqft=g('l')*g('w'); break;
    case 'woodpc': sqft=g('q'); break;
    case 'decowall': sqft=g('w')*g('h'); break;
    case 'simple': sqft=g('l')*g('w'); break;
    default: sqft=g('w')*g('h');
  }
  sqft=Math.round(sqft*10)/10;
  var badge=$(rid+'-sqft');
  if(badge) badge.textContent=sqft.toLocaleString()+(type==='woodpc'?' pcs':' sqft');
  el.dataset.sqft=sqft; el.dataset.ceilsqft=ceilSqft;
  recalcPanel(el.dataset.panel); return sqft;
}

function recalcPanel(panelId){
  var rows=document.querySelectorAll('[data-panel="'+panelId+'"]');
  var total=0;
  rows.forEach(function(r){ total+=parseFloat(r.dataset.sqft)||0; });
  var badge=$('ab-sqft-'+panelId);
  if(badge) badge.textContent=Math.round(total).toLocaleString()+' sqft';
  updateAreaTotals();
}

function recalcAll(){
  document.querySelectorAll('.mrow').forEach(function(r){ recalcRow(r.id); });
  updateAreaTotals(); toast('Recalculated ✓','ok');
}

function delRow(rid){
  var el=$(rid); if(!el) return;
  var panelId=el.dataset.panel; el.remove(); recalcPanel(panelId);
}

function updateAreaTotals(){
  var t={interior:0,roomceil:0,exterior:0,ceiling:0,metal:0,wood:0,decorative:0,antidamp:0,waterproof:0};
  document.querySelectorAll('.mrow').forEach(function(row){
    var sqft=parseFloat(row.dataset.sqft)||0;
    var ceilSqft=parseFloat(row.dataset.ceilsqft)||0;
    var pid=row.dataset.panel, rtype=row.dataset.type;
    var isInt=['interior','gray','repaint'].indexOf(pid)>=0;
    if(isInt&&(rtype==='room'||rtype==='intwall')){ t.interior+=sqft; t.roomceil+=ceilSqft; }
    else if(isInt&&rtype==='extwall') t.exterior+=sqft;
    else if(isInt&&(rtype==='fcarea'||rtype==='fcborder'||rtype==='fcbeam')) t.ceiling+=sqft;
    else if(isInt&&rtype==='metaldoor') t.metal+=sqft;
    if(pid==='exterior') t.exterior+=sqft;
    if(pid==='featceil') t.ceiling+=sqft;
    if(pid==='metal') t.metal+=sqft;
    if(pid==='wood') t.wood+=sqft;
    if(pid==='decorative') t.decorative+=sqft;
    if(pid==='antidamp') t.antidamp+=sqft;
    if(pid==='waterproof') t.waterproof+=sqft;
  });
  // Marla overrides for FH panels
  ['gray','repaint'].forEach(function(sid){
    var fht=G.areas['fh_'+sid+'_total']||0;
    if(fht>0){
      t.interior+=(G.areas['fh_'+sid+'_int']||0);
      t.exterior+=(G.areas['fh_'+sid+'_ext']||0);
      t.ceiling+=(G.areas['fh_'+sid+'_ceil']||0);
    }
  });
  Object.keys(t).forEach(function(k){ G.areas[k]=Math.round(t[k]*10)/10; });
  var grand=t.interior+t.roomceil+t.exterior+t.ceiling+t.metal+t.wood+t.decorative+t.antidamp+t.waterproof;
  // Totals bar
  var bar=$('area-totals-bar'); if(bar) bar.style.display=grand>0?'':'none';
  var inner=$('totals-bar-inner'); if(inner){
    var items=[
      {key:'interior',lbl:'Interior',val:Math.round(t.interior+t.roomceil)},
      {key:'exterior',lbl:'Exterior',val:Math.round(t.exterior)},
      {key:'ceiling',lbl:'Ceiling',val:Math.round(t.ceiling)},
      {key:'metal',lbl:'Metal',val:Math.round(t.metal)},
      {key:'wood',lbl:'Wood',val:Math.round(t.wood)},
      {key:'deco',lbl:'Deco',val:Math.round(t.decorative)}
    ].filter(function(i){ return i.val>0; });
    inner.innerHTML=items.map(function(i){
      return '<div class="tot-item"><div class="tot-val">'+i.val.toLocaleString()+'</div><div class="tot-lbl">'+i.lbl+' sqft</div></div><div class="tot-divider"></div>';
    }).join('')+'<div class="tot-item"><div class="tot-val" style="font-size:32px;">'+Math.round(grand).toLocaleString()+'</div><div class="tot-lbl">Total sqft</div></div>';
  }
  var ps=$('ps-area'); if(ps) ps.textContent=Math.round(grand).toLocaleString()+' sqft';
  updateTicker();
  buildLabTable(); calcCosts();
}

// ══════════════════════════════════════════════════════════
//  MATERIALS ENGINE (Tool 1 logic)
// ══════════════════════════════════════════════════════════
function renderBrandChips(){
  var chips=$('brand-chips'); if(!chips) return;
  chips.innerHTML=BRANDS.map(function(b){
    return '<div class="brand-chip'+(G.selBrand===b.id?' on':'')+'" onclick="selectBrand(\''+b.id+'\')">'+b.name+'</div>';
  }).join('');
}

function selectBrand(id){
  G.selBrand=id; renderBrandChips(); renderCovFields(); calcMaterials();
}

function getCov(){ return BRAND_COV[G.selBrand]||BRAND_COV.dulux; }
function getPrice(){ return BRAND_PRICES[G.selBrand]||BRAND_PRICES.dulux; }

function renderCovFields(){
  var el=$('cov-fields'); if(!el) return;
  var cov=getCov();
  var fields=[];
  var hasInt=hasSvc('interior')||hasSvc('gray')||hasSvc('repaint');
  var hasExt=hasSvc('exterior')||hasSvc('gray')||hasSvc('repaint');
  var hasFc=hasSvc('featceil')||hasSvc('gray')||hasSvc('repaint');
  if(hasInt){
    fields.push({id:'cov_ip',lbl:'Int. Primer (sqft/gal)',def:cov.int_primer});
    fields.push({id:'cov_ipt',lbl:'Int. Paint (sqft/gal)',def:cov.int_paint});
    fields.push({id:'cov_ipu',lbl:'Int. Putty (sqft/kg)',def:cov.int_putty});
  }
  if(hasExt){
    fields.push({id:'cov_ep',lbl:'Ext. Primer (sqft/gal)',def:cov.ext_primer});
    fields.push({id:'cov_ept',lbl:'Ext. Paint (sqft/gal)',def:cov.ext_paint});
  }
  if(hasFc){
    fields.push({id:'cov_cp',lbl:'Ceil. Primer (sqft/gal)',def:cov.ceil_primer});
    fields.push({id:'cov_cpt',lbl:'Ceil. Paint (sqft/gal)',def:cov.ceil_paint});
    fields.push({id:'cov_cpu',lbl:'Ceil. Putty (sqft/kg)',def:cov.ceil_putty});
  }
  if(hasSvc('metal')){
    fields.push({id:'cov_mp',lbl:'Metal Paint (sqft/gal)',def:cov.metal_paint});
  }
  if(hasSvc('wood')){
    fields.push({id:'cov_wp',lbl:'Wood Paint (sqft/gal)',def:cov.wood_paint});
  }
  if(!fields.length){ el.innerHTML='<div class="note note-blue">Select services and add area measurements first.</div>'; return; }
  var existing={};
  fields.forEach(function(f){ var inp=$(f.id); if(inp) existing[f.id]=inp.value; });
  el.innerHTML='<div class="grid g4">'+fields.map(function(f){
    var val=existing[f.id]||f.def;
    return '<div class="f"><label>'+f.lbl+'</label><input type="number" id="'+f.id+'" value="'+val+'" min="1" oninput="calcMaterials()"></div>';
  }).join('')+'</div>';
}

function gcv(id, def){ var e=$(id); return e?(parseFloat(e.value)||def):def; }

function calcMaterials(){
  renderCovFields();
  var wa=1+(v('wastage',10)/100);
  var priC=parseInt(($('priCoats')||{value:'2'}).value)||2;
  var putC=parseInt(($('putCoats')||{value:'2'}).value)||0;
  var pntC=parseInt(($('pntCoats')||{value:'2'}).value)||2;

  // gallons per area (Tool 1 formula: area × coats / coverage × wastage)
  function gals(area, coats, cov){ if(!area||!coats||!cov) return 0; return Math.round(area*coats/cov*wa*100)/100; }
  function kgs(area, coats, cov){ if(!area||!coats||!cov) return 0; return Math.round(area*coats/cov*wa*10)/10; }

  G.matRows=[];
  var results=$('mat-results'); if(!results){ buildMatRatesTable(); return; }
  var html='';
  var prices=getPrice();

  var hasInt=hasSvc('interior')||hasSvc('gray')||hasSvc('repaint');
  var hasExt=hasSvc('exterior')||hasSvc('gray')||hasSvc('repaint');
  var hasFc=hasSvc('featceil')||hasSvc('gray')||hasSvc('repaint');
  var intArea=G.areas.interior+G.areas.roomceil;
  var extArea=G.areas.exterior;
  var fcArea=G.areas.ceiling;

  // INTERIOR
  if(hasInt && intArea>0){
    var rows=[];
    var scrap=($('scrapSel')||{value:'none'}).value;
    var grind=($('grindSel')||{value:'no'}).value;
    var glue=($('glueSel')||{value:'no'}).value;
    if(scrap!=='none') rows.push({k:'scrap',n:'Surface Scraping/Prep',qty:intArea,u:'sqft',defRate:0,notes:scrap});
    if(grind==='yes') rows.push({k:'grind',n:'Grinding Discs',qty:Math.ceil(intArea/200),u:'pcs',defRate:80,notes:'Surface grind'});
    if(glue==='yes') rows.push({k:'glue',n:'Glue-Cement Coat',qty:Math.ceil(intArea/150),u:'bags',defRate:650,notes:'Bonding agent'});
    rows.push({k:'int_primer',n:'Interior Primer',qty:gals(intArea,priC,gcv('cov_ip',400)),u:'gallons',defRate:prices.int_primer,notes:priC+' coat(s)'});
    if(putC>0){
      rows.push({k:'int_putty',n:'Wall Putty (Walls)',qty:kgs(G.areas.interior,putC,gcv('cov_ipu',18)),u:'kg',defRate:prices.int_putty,notes:putC+' coat(s)'});
      if(G.areas.roomceil>0) rows.push({k:'ceil_putty',n:'Wall Putty (Room Ceiling)',qty:kgs(G.areas.roomceil,Math.max(1,putC-1),gcv('cov_ipu',18)),u:'kg',defRate:prices.int_putty,notes:'Ceiling coats'});
    }
    rows.push({k:'int_paint',n:'Interior Emulsion Paint',qty:gals(G.areas.interior,pntC,gcv('cov_ipt',400)),u:'gallons',defRate:prices.int_paint,notes:pntC+' coat(s)'});
    if(G.areas.roomceil>0) rows.push({k:'rc_paint',n:'Room Ceiling Paint',qty:gals(G.areas.roomceil,pntC,gcv('cov_ipt',400)),u:'gallons',defRate:prices.int_paint,notes:pntC+' coat(s)'});
    rows.push({k:'int_sand',n:'Sanding Paper',qty:Math.ceil(intArea/50),u:'sheets',defRate:20,notes:'Between coats'});
    rows.push({k:'int_tape',n:'Masking Tape (2")',qty:Math.ceil(intArea/200),u:'rolls',defRate:150,notes:'Edge masking'});
    rows.push({k:'int_rol',n:'Rollers (9")',qty:Math.ceil(intArea/500)+1,u:'pcs',defRate:350,notes:''});
    rows.push({k:'int_bru',n:'Paint Brushes',qty:Math.ceil(intArea/400)+2,u:'pcs',defRate:200,notes:'Assorted'});
    html+=buildMatCard('Interior',rows,'🏠'); G.matRows=G.matRows.concat(rows);
  }

  // EXTERIOR
  if(hasExt && extArea>0){
    var rows=[];
    rows.push({k:'ext_primer',n:'Exterior Primer / Sealer',qty:gals(extArea,1,gcv('cov_ep',380)),u:'gallons',defRate:prices.ext_primer,notes:'1 sealer coat'});
    rows.push({k:'ext_paint',n:'Exterior Weather Paint',qty:gals(extArea,pntC,gcv('cov_ept',300)),u:'gallons',defRate:prices.ext_paint,notes:pntC+' coat(s)'});
    rows.push({k:'ext_sand',n:'Sanding Paper',qty:Math.ceil(extArea/60),u:'sheets',defRate:20,notes:'Exterior prep'});
    rows.push({k:'ext_rol',n:'Rollers (9")',qty:Math.ceil(extArea/600)+1,u:'pcs',defRate:350,notes:''});
    html+=buildMatCard('Exterior',rows,'🏗️'); G.matRows=G.matRows.concat(rows);
  }

  // FEATURED CEILING
  if(hasFc && fcArea>0){
    var rows=[];
    rows.push({k:'fc_primer',n:'Ceiling Primer',qty:gals(fcArea,priC,gcv('cov_cp',400)),u:'gallons',defRate:prices.ceil_primer,notes:priC+' coat(s)'});
    if(putC>0) rows.push({k:'fc_putty',n:'Ceiling Putty',qty:kgs(fcArea,putC,gcv('cov_cpu',18)),u:'kg',defRate:prices.ceil_putty,notes:putC+' coat(s)'});
    rows.push({k:'fc_paint',n:'Featured Ceiling Paint',qty:gals(fcArea,pntC,gcv('cov_cpt',350)),u:'gallons',defRate:prices.ceil_paint,notes:pntC+' coat(s)'});
    rows.push({k:'fc_sand',n:'Sanding Paper',qty:Math.ceil(fcArea/50),u:'sheets',defRate:20,notes:'Ceiling'});
    html+=buildMatCard('Featured Ceiling',rows,'✨'); G.matRows=G.matRows.concat(rows);
  }

  // METAL
  if(hasSvc('metal') && G.areas.metal>0){
    var rows=[];
    rows.push({k:'met_primer',n:'Metal Primer / Rust Inhibitor',qty:gals(G.areas.metal,1,gcv('cov_mp',350)),u:'gallons',defRate:prices.int_primer,notes:'1 coat'});
    rows.push({k:'met_paint',n:'Metal Enamel / Gloss Paint',qty:gals(G.areas.metal,pntC,gcv('cov_mp',350)),u:'gallons',defRate:prices.metal_paint,notes:pntC+' coat(s)'});
    rows.push({k:'met_sand',n:'Wire Brush / Sandpaper',qty:Math.ceil(G.areas.metal/60),u:'pcs',defRate:80,notes:'De-rusting'});
    html+=buildMatCard('Metal Work',rows,'🚪'); G.matRows=G.matRows.concat(rows);
  }

  // WOOD
  if(hasSvc('wood') && G.areas.wood>0){
    var rows=[];
    rows.push({k:'wd_primer',n:'Wood Primer',qty:gals(G.areas.wood,1,gcv('cov_wp',300)),u:'gallons',defRate:prices.int_primer,notes:'1 coat'});
    rows.push({k:'wd_paint',n:'Wood Paint / Polish',qty:gals(G.areas.wood,pntC,gcv('cov_wp',300)),u:'gallons',defRate:prices.wood_paint,notes:pntC+' coat(s)'});
    rows.push({k:'wd_sand',n:'Fine Sanding Paper',qty:Math.ceil(G.areas.wood/40),u:'sheets',defRate:30,notes:'Between coats'});
    html+=buildMatCard('Wood Work',rows,'🪵'); G.matRows=G.matRows.concat(rows);
  }

  if(!html) html='<div class="note note-blue">Add area measurements in Step 03 to generate material quantities.</div>';
  results.innerHTML=html;
  var ps=$('ps-materials'); if(ps) ps.textContent='Calculated ✓';
  buildMatRatesTable(); buildLabTable(); calcCosts();
}

function buildMatCard(title, rows, icon){
  var rowsHtml=rows.map(function(r){
    return '<tr><td>'+r.n+'</td><td class="bold">'+r.qty+'</td><td>'+r.u+'</td><td class="muted">'+r.notes+'</td></tr>';
  }).join('');
  return '<div class="mat-card">'+
    '<div class="mat-card-hdr">'+
      '<span style="font-size:15px;">'+icon+'</span>'+
      '<span class="mat-card-title">'+title+' — Materials</span>'+
      '<span class="mat-card-qty">'+rows.length+' items</span>'+
    '</div>'+
    '<table class="mat-table"><thead><tr><th>Material</th><th>Qty</th><th>Unit</th><th>Notes</th></tr></thead><tbody>'+rowsHtml+'</tbody></table>'+
  '</div>';
}

// ══════════════════════════════════════════════════════════
//  COST CALCULATOR
// ══════════════════════════════════════════════════════════
function getAreaForSvc(sid){
  if(sid==='interior') return Math.round(G.areas.interior+G.areas.roomceil);
  if(sid==='exterior') return Math.round(G.areas.exterior);
  if(sid==='featceil') return Math.round(G.areas.ceiling);
  if(sid==='gray'){ var t=G.areas['fh_gray_total']||0; return Math.round(t>0?t:(G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling)); }
  if(sid==='repaint'){ var t=G.areas['fh_repaint_total']||0; return Math.round(t>0?t:(G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling)); }
  if(sid==='metal') return Math.round(G.areas.metal);
  if(sid==='wood') return Math.round(G.areas.wood);
  if(sid==='decorative') return Math.round(G.areas.decorative);
  if(sid==='antidamp') return Math.round(G.areas.antidamp||0);
  if(sid==='waterproof') return Math.round(G.areas.waterproof||0);
  return 0;
}

function buildLabTable(){
  var wrap=$('lab-table-wrap'); if(!wrap) return;
  var active=SERVICES.filter(function(s){ return hasSvc(s.id)&&s.id!=='prepwork'; });
  if(!active.length){ wrap.innerHTML='<div class="note note-blue">Select services to see labour fields.</div>'; return; }
  var prices=getPrice();
  var html='<table class="mat-table"><thead><tr><th>Service</th><th>Area</th><th>Rate (Rs/sqft)</th><th class="right">Min. Rate</th><th class="right">Labour Total</th></tr></thead><tbody>';
  active.forEach(function(s){
    var area=getAreaForSvc(s.id);
    var existEl=$('lab_'+s.id);
    var rate=existEl?(parseFloat(existEl.value)||s.labDef):s.labDef;
    var total=Math.round(area*rate);
    var minRate=calcMinRate(s.id, prices);
    html+='<tr>'+
      '<td>'+s.icon+' '+s.name+'</td>'+
      '<td class="bold">'+area.toLocaleString()+' sqft</td>'+
      '<td><input class="rate-field lab-inp" id="lab_'+s.id+'" data-svc="'+s.id+'" data-area="'+area+'" value="'+rate+'" oninput="onLabChange(this)"></td>'+
      '<td class="right muted">'+(minRate>0?'<span style="color:'+(rate<minRate?'#c0392b':'var(--green2)')+'">Rs '+minRate+'</span>':'—')+'</td>'+
      '<td class="right bold" id="labt_'+s.id+'">'+fmtRs(total)+'</td>'+
    '</tr>';
  });
  html+='</tbody></table>';
  wrap.innerHTML=html; calcCosts();
}

function calcMinRate(svc, prices){
  var priC=v('priCoats',2), putC=v('putCoats',2), pntC=v('pntCoats',2);
  if(svc==='interior'||svc==='gray'||svc==='repaint'){
    return Math.ceil((priC/gcv('cov_ip',400))*prices.int_primer+(putC/gcv('cov_ipu',18))*prices.int_putty+(pntC/gcv('cov_ipt',400))*prices.int_paint);
  }
  if(svc==='exterior'){
    return Math.ceil((1/gcv('cov_ep',380))*prices.ext_primer+(pntC/gcv('cov_ept',300))*prices.ext_paint);
  }
  return 0;
}

function onLabChange(inp){
  var area=parseFloat(inp.dataset.area)||0, rate=parseFloat(inp.value)||0;
  var t=$('labt_'+inp.dataset.svc); if(t) t.textContent=fmtRs(area*rate);
  var prices=getPrice(); var min=calcMinRate(inp.dataset.svc, prices);
  if(min>0){
    var cell=inp.parentElement.nextElementSibling;
    if(cell) cell.innerHTML='<span style="color:'+(rate<min?'#c0392b':'var(--green2)')+'">Rs '+min+'</span>';
  }
  calcCosts();
}

function buildMatRatesTable(){
  var wrap=$('mat-rates-wrap'); if(!wrap) return;
  if(!G.matRows.length){ wrap.innerHTML='<div class="note note-blue">Calculate materials in Step 04 first.</div>'; return; }
  var html='<table class="mat-table"><thead><tr><th>Material</th><th>Qty</th><th>Unit</th><th>Rate (Rs/unit)</th><th class="right">Total</th></tr></thead><tbody>';
  G.matRows.forEach(function(r){
    var defR=r.defRate||0;
    var total=Math.round(r.qty*defR);
    html+='<tr>'+
      '<td>'+r.n+'</td>'+
      '<td class="bold">'+r.qty+'</td>'+
      '<td class="muted">'+r.u+'</td>'+
      '<td><input class="rate-field mat-inp" data-key="'+r.k+'" data-qty="'+r.qty+'" value="'+defR+'" oninput="onMatChange(this)"></td>'+
      '<td class="right bold" id="matt_'+r.k+'">'+fmtRs(total)+'</td>'+
    '</tr>';
  });
  html+='</tbody></table>';
  wrap.innerHTML=html; calcCosts();
}

function onMatChange(inp){
  var qty=parseFloat(inp.dataset.qty)||0, rate=parseFloat(inp.value)||0, tot=Math.round(qty*rate);
  var t=$('matt_'+inp.dataset.key); if(t) t.textContent=fmtRs(tot);
  calcCosts();
}

function addExtra(){
  G.extraCnt++;
  var eid='extra'+G.extraCnt;
  var wrap=$('extras-wrap'); if(!wrap) return;
  var div=document.createElement('div');
  div.id=eid;
  div.style.cssText='display:flex;gap:9px;align-items:center;margin-bottom:7px;flex-wrap:wrap;';
  div.innerHTML=
    '<input type="text" placeholder="Charge name" style="flex:2;background:var(--paper2);border:1px solid var(--rule2);border-radius:var(--r);padding:7px 11px;color:var(--ink);font-family:var(--font-s);font-size:13px;outline:none;min-width:120px;">'+
    '<input type="number" placeholder="Amount (Rs)" min="0" style="flex:1;background:var(--paper2);border:1px solid var(--rule2);border-radius:var(--r);padding:7px 11px;color:var(--ink);font-family:var(--font-s);font-size:13px;outline:none;min-width:100px;" oninput="calcCosts()">'+
    '<button class="btn btn-red btn-xs" onclick="$(\''+eid+'\').remove();calcCosts()">✕</button>';
  wrap.appendChild(div);
}

function getExtrasTotal(){
  var tot=0;
  if(v('pHeight',0)>30) tot+=v('scaff-amt',0);
  // prep work
  ['tap','rol','bru','ppr','cov','cls'].forEach(function(id){ tot+=Math.round(v('prep_'+id+'_q',0)*v('prep_'+id+'_r',0)); });
  document.querySelectorAll('#extras-wrap > div').forEach(function(div){
    var inputs=div.querySelectorAll('input'); if(inputs[1]) tot+=parseFloat(inputs[1].value)||0;
  });
  return tot;
}

function calcCosts(){
  var matTot=0;
  document.querySelectorAll('.mat-inp').forEach(function(inp){ matTot+=(parseFloat(inp.dataset.qty)||0)*(parseFloat(inp.value)||0); });
  var labTot=0;
  document.querySelectorAll('.lab-inp').forEach(function(inp){ labTot+=(parseFloat(inp.dataset.area)||0)*(parseFloat(inp.value)||0); });
  var extTot=getExtrasTotal();
  var base=matTot+labTot+extTot;
  var ovhPct=v('biz-ovh',0), proPct=v('biz-pro',20), disPct=v('biz-dis',0), gstPct=v('biz-gst',0);
  var ovhAmt=Math.round(base*ovhPct/100);
  var sub=base+ovhAmt;
  var proAmt=Math.round(sub*proPct/100);
  var bDis=sub+proAmt;
  var disAmt=Math.round(bDis*disPct/100);
  var afterDis=bDis-disAmt;
  var gstAmt=Math.round(afterDis*gstPct/100);
  var final=afterDis+gstAmt;
  G.pricing={mat:Math.round(matTot),lab:Math.round(labTot),extras:Math.round(extTot),base:Math.round(base),ovh:ovhAmt,profit:proAmt,discount:disAmt,gst:gstAmt,final:final};
  renderWaterfall(); updateTicker();
  var ps=$('ps-costs'); if(ps) ps.textContent=fmtRsR(final);
}

function renderWaterfall(){
  var p=G.pricing;
  var wf=$('waterfall-wrap'); if(!wf) return;
  function row(lbl,val,cls){ return '<div class="wf-row'+(cls?' '+cls:'')+'"><span class="wf-lbl">'+lbl+'</span><span class="wf-val '+(cls&&cls.indexOf('total')>=0?'':'')+'">'+fmtRs(val)+'</span></div>'; }
  wf.innerHTML=
    row('Material Cost', p.mat)+
    row('Labour Cost', p.lab)+
    row('Additional Charges', p.extras)+
    '<div class="wf-row sub"><span class="wf-lbl">Base Cost</span><span class="wf-val">'+fmtRs(p.base)+'</span></div>'+
    row('Overhead ('+v('biz-ovh',0)+'%)', p.ovh)+
    row('Profit Margin ('+v('biz-pro',20)+'%)', p.profit, 'wf-green')+
    row('Before Discount', p.base+p.ovh+p.profit)+
    (p.discount>0?'<div class="wf-row"><span class="wf-lbl">Discount ('+v('biz-dis',0)+'%)</span><span class="wf-val wf-amber">− '+fmtRs(p.discount)+'</span></div>':'')+
    (p.gst>0?row('GST ('+v('biz-gst',0)+'%)',p.gst):'') +
    '<div class="wf-row total"><span class="wf-lbl">FINAL QUOTED PRICE</span><span class="wf-val" style="font-family:var(--font-h);font-size:28px;color:var(--accent2);">'+fmtRsR(p.final)+'</span></div>';
}

// ══════════════════════════════════════════════════════════
//  TIMELINE / CREW
// ══════════════════════════════════════════════════════════
function adjCrew(type, delta){
  if(type==='painters') G.crew.painters=Math.max(1,G.crew.painters+delta);
  else G.crew.helpers=Math.max(0,G.crew.helpers+delta);
  var pe=$('cr-painters'), he=$('cr-helpers');
  if(pe) pe.textContent=G.crew.painters;
  if(he) he.textContent=G.crew.helpers;
  calcTimeline();
}

function calcTimeline(){
  var totalArea=G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling+G.areas.metal+G.areas.wood+G.areas.decorative;
  var painters=G.crew.painters, BASE=150;
  var mod=1.0;
  var putC=parseInt(($('putCoats')||{value:'2'}).value)||0;
  var scrap=($('scrapSel')||{value:'none'}).value;
  var surf=($('surfType')||{value:'smooth'}).value;
  if(putC>1) mod*=0.75;
  if(scrap!=='none') mod*=0.80;
  if(surf==='uneven') mod*=0.85;
  if(surf==='repaint_rough') mod*=0.80;
  mod=Math.round(mod*100)/100;
  var eff=Math.round(BASE*mod);
  var crm=$('cr-modifier'); if(crm) crm.textContent=mod+'×';
  var ep=$('cr-eff-prod'); if(ep) ep.textContent=eff+' sqft/day effective';
  var ta=$('cr-totalarea'); if(ta) ta.textContent=Math.round(totalArea).toLocaleString()+' sqft';
  if(!totalArea){ var d=$('cr-days'); if(d) d.textContent='—'; var f=$('cr-finish'); if(f) f.textContent='—'; return; }
  var days=Math.max(1,Math.ceil(totalArea/(painters*eff)));
  G.crew.days=days;
  var cd=$('cr-days'); if(cd) cd.textContent=days;
  var svEl=$('startDate');
  if(svEl&&svEl.value){
    var skipFri=($('skipFri')||{value:'yes'}).value==='yes';
    var d=new Date(svEl.value); var cnt=0;
    while(cnt<days){ d.setDate(d.getDate()+1); if(skipFri&&d.getDay()===5) continue; cnt++; }
    G.crew.finish=d.toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric'});
    var cf=$('cr-finish'); if(cf) cf.textContent=G.crew.finish;
  }
  var ps=$('ps-timeline'); if(ps) ps.textContent=days+' days';
  renderPhaseBar(days);
}

function renderPhaseBar(total){
  var phases=[
    {n:'Prep',pct:20,c:'#8b4513'},{n:'Priming',pct:15,c:'#1e3a6e'},
    {n:'Putty',pct:20,c:'#1a5c2a'},{n:'Sanding',pct:10,c:'#7a4a00'},
    {n:'Painting',pct:30,c:'#c8521a'},{n:'Finish',pct:5,c:'#660066'}
  ];
  var bar=$('phase-bar'), leg=$('phase-legend');
  if(!bar) return;
  bar.innerHTML=phases.map(function(p){
    var d=Math.max(1,Math.ceil(total*p.pct/100));
    return '<div class="phase-seg" style="width:'+p.pct+'%;background:'+p.c+';" title="'+p.n+': ~'+d+' days">'+(p.pct>=15?p.n:'')+'</div>';
  }).join('');
  if(leg) leg.innerHTML=phases.map(function(p){
    var d=Math.max(1,Math.ceil(total*p.pct/100));
    return '<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--dim);font-family:var(--font-m);">'+
      '<div style="width:9px;height:9px;background:'+p.c+';border-radius:1px;"></div>'+p.n+' (~'+d+'d)</div>';
  }).join('');
}

// ══════════════════════════════════════════════════════════
//  LANGUAGE & LOGOS
// ══════════════════════════════════════════════════════════
var UR={
  quotation:'کوٹیشن',estimate:'تخمینہ',preparedFor:'کلائنٹ',siteAddress:'پتہ',
  projectType:'قسم',quoteId:'حوالہ',scopeOfWork:'کام کی تفصیل',
  materialsIncluded:'سامان',labourBreakdown:'مزدوری',projectTimeline:'ٹائم لائن',
  costSummary:'لاگت',paymentSchedule:'ادائیگی',materials:'سامان',labour:'مزدوری',
  additionalCharges:'اضافی',grandTotal:'کل رقم',workingDays:'کام کے دن',
  discount:'رعایت',gst:'جی ایس ٹی',advance:'ایڈوانس',midWork:'درمیانی',completion:'آخری',
  termsConditions:'شرائط'
};
function T(k,lang){ return (lang==='ur'&&UR[k])?UR[k]:(k.replace(/([A-Z])/g,' $1').replace(/^./,function(s){ return s.toUpperCase(); })); }

function setLang(doc, lang){
  G.lang[doc]=lang;
  $( doc+'-en').classList.toggle('on',lang==='en');
  $( doc+'-ur').classList.toggle('on',lang==='ur');
  if(doc==='est') buildEstimate(); else buildQuotation();
}

function loadLogo(doc){
  var inp=$(doc+'-logo'); if(!inp||!inp.files[0]) return;
  var r=new FileReader();
  r.onload=function(e){ G.logos[doc]=e.target.result; toast('Logo loaded ✓','ok'); };
  r.readAsDataURL(inp.files[0]);
}

// ══════════════════════════════════════════════════════════
//  OUTPUT HELPERS
// ══════════════════════════════════════════════════════════
function getClientInfo(){
  return {
    name:sv('cName','Client'), phone:sv('cPhone'), email:sv('cEmail'),
    addr:sv('pAddr'), city:sv('pCity','Lahore'), type:sv('pType'),
    marla:sv('pMarla'), floors:sv('pFloors','1'), pid:sv('qId','QT-000'),
    notes:sv('pNotes')
  };
}

function getScopeLines(){
  var brand=BRANDS.find(function(b){ return b.id===G.selBrand; });
  var bName=brand?brand.name:'Selected Brand';
  var priC=($('priCoats')||{value:'2'}).value, putC=($('putCoats')||{value:'0'}).value, pntC=($('pntCoats')||{value:'2'}).value;
  var scrap=($('scrapSel')||{value:'none'}).value;
  var lines=['Surface preparation and thorough cleaning'];
  if(scrap!=='none') lines.push('Surface scraping: '+scrap);
  lines.push(bName+' Primer — '+priC+' coat(s)');
  if(+putC>0) lines.push('Wall putty / skim coat — '+putC+' coat(s)');
  lines.push('Sanding and smoothing between coats');
  lines.push(bName+' Finish Paint — '+pntC+' coat(s)');
  if(hasSvc('interior')||hasSvc('gray')||hasSvc('repaint')) lines.push('Interior painting — all rooms and walls');
  if(hasSvc('exterior')||hasSvc('gray')||hasSvc('repaint')) lines.push('Exterior painting — facade and external walls');
  if(hasSvc('featceil')||hasSvc('gray')||hasSvc('repaint')) lines.push('Featured ceiling — borders, beams and coffers');
  if(hasSvc('metal')) lines.push('Metal doors and ironwork painting');
  if(hasSvc('wood')) lines.push('Wooden doors and woodwork painting / polishing');
  if(hasSvc('decorative')) lines.push('Decorative finishes and special effects');
  if(hasSvc('antidamp')) lines.push('Anti-dampness treatment on affected areas');
  if(hasSvc('waterproof')) lines.push('Exterior waterproofing system');
  return lines;
}

function getScopeHtml(color){
  var c=color||'#1a5c2a';
  return getScopeLines().map(function(l){
    return '<div style="display:flex;gap:9px;padding:5px 0;border-bottom:1px solid #f0f5f0;font-size:12.5px;align-items:flex-start;">'+
      '<span style="color:'+c+';font-weight:800;flex-shrink:0;margin-top:1px;">✓</span><span>'+l+'</span></div>';
  }).join('');
}

function getKeyMatsHtml(){
  if(!G.matRows.length) return '<p style="color:#888;font-size:12px;">Calculate materials in Step 04.</p>';
  var skip=['sand','tape','rol','bru','scrap','grind','glue'];
  var shown=G.matRows.filter(function(r){ return !skip.some(function(k){ return r.k.indexOf(k)>=0; }); });
  return '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'+
    '<thead><tr style="background:#1a1f2e;color:#f5f0e8;"><th style="padding:7px 11px;text-align:left;">Material</th><th style="padding:7px 11px;text-align:right;">Qty</th><th style="padding:7px 11px;text-align:left;">Unit</th></tr></thead>'+
    '<tbody>'+shown.map(function(r,i){
      return '<tr style="background:'+(i%2===0?'#fff':'#f7f9f7')+';">'+
        '<td style="padding:6px 11px;border-bottom:1px solid #eee;">'+r.n+'</td>'+
        '<td style="padding:6px 11px;border-bottom:1px solid #eee;text-align:right;font-weight:700;color:#1a5c2a;">'+r.qty+'</td>'+
        '<td style="padding:6px 11px;border-bottom:1px solid #eee;color:#888;">'+r.u+'</td></tr>';
    }).join('')+'</tbody></table>';
}

function getPaymentHtml(){
  var boxes=[['30%','Advance','Before work begins'],['40%','Mid-Work','After base coat complete'],['30%','Completion','On satisfactory finish']];
  return '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:11px;margin:11px 0;">'+
    boxes.map(function(b){
      return '<div style="background:#f5f9f5;border:1px solid #c8e0c8;border-radius:6px;padding:13px;text-align:center;">'+
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:32px;color:#1a5c2a;line-height:1;">'+b[0]+'</div>'+
        '<div style="font-size:12px;font-weight:700;color:#333;margin-top:3px;">'+b[1]+'</div>'+
        '<div style="font-size:11px;color:#777;margin-top:2px;line-height:1.35;">'+b[2]+'</div></div>';
    }).join('')+'</div>';
}

function getTermsHtml(){
  var terms=['Quotation valid 7 days from issue date.','Additional scope items billed separately.','Client ensures site access during agreed hours.','Furniture and valuables to be cleared before commencement.','Pak Paint Solutions is not liable for pre-existing structural defects.','Workmanship defects must be reported within 30 days of completion.','Working hours: 8:00 AM – 6:00 PM unless agreed otherwise.','Paint colours to be confirmed by client before purchase.'];
  return terms.map(function(t){ return '<div style="display:flex;gap:7px;font-size:11px;color:#555;padding:2px 0;line-height:1.5;"><span style="color:#1a5c2a;font-weight:700;flex-shrink:0;">•</span><span>'+t+'</span></div>'; }).join('');
}

function buildLogoHtml(logo){
  if(logo) return '<img src="'+logo+'" style="height:52px;object-fit:contain;max-width:200px;" alt="Logo">';
  return '<div style="font-family:\'Bebas Neue\',sans-serif;"><div style="font-size:24px;letter-spacing:3px;line-height:1;">PAK PAINT SOLUTIONS</div><div style="font-size:9px;letter-spacing:2px;opacity:0.6;text-transform:uppercase;margin-top:2px;">Professional Painting, Exceptional Results</div></div>';
}

// ══════════════════════════════════════════════════════════
//  BUILD QUOTATION
// ══════════════════════════════════════════════════════════
function buildQuotation(){
  var cl=getClientInfo(), p=G.pricing, lang=G.lang.quot;
  var coPhone=sv('co-phone'), coEmail=sv('co-email'), coAddr=sv('co-addr');
  var today=new Date().toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric'});
  var valid=new Date(); valid.setDate(valid.getDate()+7);
  var validStr=valid.toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric'});
  var totalArea=G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling+G.areas.metal+G.areas.wood+G.areas.decorative;
  var brand=BRANDS.find(function(b){ return b.id===G.selBrand; });
  var bName=brand?brand.name:'Selected Brand';
  var tL={fresh:'Fresh Gray Structure',repaint:'House Re-Paint',commercial:'Commercial Building',decorative:'Decorative / Luxury'};

  // Labour rows - itemized + combined
  var active=SERVICES.filter(function(s){ return hasSvc(s.id)&&s.id!=='prepwork'; });
  var labRows='', labTotal=0;
  active.forEach(function(s){
    var area=getAreaForSvc(s.id);
    var rEl=$('lab_'+s.id); var rate=rEl?(parseFloat(rEl.value)||s.labDef):s.labDef;
    var tot=Math.round(area*rate); if(!area) return;
    labTotal+=tot;
    labRows+='<tr><td style="padding:8px 11px;border-bottom:1px solid #f0f5f0;">'+s.icon+' '+s.name+'</td>'+
      '<td style="padding:8px 11px;border-bottom:1px solid #f0f5f0;text-align:right;color:#888;">'+area.toLocaleString()+' sqft</td>'+
      '<td style="padding:8px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:700;color:#1a5c2a;">'+fmtRsR(tot)+'</td></tr>';
  });
  if(labRows) labRows+='<tr style="background:#f5f9f5;"><td style="padding:9px 11px;font-weight:700;" colspan="2">Total Labour</td><td style="padding:9px 11px;text-align:right;font-weight:800;color:#1a5c2a;">'+fmtRsR(labTotal)+'</td></tr>';

  var urduLine=lang==='ur'?'<div style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:15px;direction:rtl;text-align:right;color:#1a5c2a;margin-bottom:5px;">یہ کوٹیشن ۷ دن تک درست ہے</div>':'';

  var html='<div style="font-family:\'IBM Plex Sans\',sans-serif;font-size:13px;color:#1a1f2e;background:white;">'+
    // HEADER
    '<div style="background:#1a1f2e;color:#f5f0e8;padding:26px 36px;display:flex;justify-content:space-between;align-items:center;gap:18px;border-bottom:3px solid #c8521a;">'+
      '<div>'+buildLogoHtml(G.logos.quot)+'</div>'+
      '<div style="text-align:right;font-size:12px;line-height:2;opacity:0.85;">'+
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:22px;letter-spacing:3px;color:#f5f0e8;">'+(lang==='ur'?'<span style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:20px;">'+UR.quotation+'</span>':T('quotation',lang).toUpperCase())+'</div>'+
        '<div>Ref: <strong>'+cl.pid+'</strong></div>'+
        '<div>'+today+'</div>'+
        '<div>Valid until '+validStr+'</div>'+
        (coPhone?'<div>'+coPhone+'</div>':'')+
        (coEmail?'<div>'+coEmail+'</div>':'')+
      '</div>'+
    '</div>'+
    // CLIENT BAR
    '<div style="display:grid;grid-template-columns:1fr 1fr;background:#f5f9f5;border-left:4px solid #c8521a;margin-bottom:20px;">'+
      ['Prepared For|'+cl.name+(cl.phone?'<br><span style="font-size:11px;color:#888;">'+cl.phone+'</span>':''),
       'Site Address|'+(cl.addr||'—')+(cl.city?', '+cl.city:''),
       'Project Type|'+(tL[cl.type]||cl.type||'Painting'),
       'Quote Reference|'+cl.pid
      ].map(function(x){ var ps=x.split('|'); return '<div style="padding:11px 16px;border-bottom:1px solid #ddeedd;border-right:1px solid #ddeedd;"><div style="font-size:9px;text-transform:uppercase;letter-spacing:1.5px;color:#999;margin-bottom:3px;">'+ps[0]+'</div><div style="font-size:13.5px;font-weight:600;">'+ps[1]+'</div></div>'; }).join('')+
    '</div>'+
    '<div style="padding:0 36px 26px;">'+
    urduLine+
    // AREA BADGE
    '<div style="background:#f5f9f5;border:1px solid #c8e0c8;border-radius:6px;padding:12px 18px;display:flex;align-items:center;gap:14px;margin-bottom:18px;">'+
      '<div><div style="font-size:9px;text-transform:uppercase;letter-spacing:2px;color:#999;">Total Paintable Area</div><div style="font-family:\'Bebas Neue\',sans-serif;font-size:32px;color:#1a5c2a;line-height:1.1;">'+Math.round(totalArea).toLocaleString()+' <span style="font-size:16px;">sqft</span></div></div>'+
      '<div style="margin-left:auto;text-align:right;"><div style="font-size:9px;text-transform:uppercase;letter-spacing:2px;color:#999;">Brand</div><div style="font-size:14px;font-weight:700;">'+bName+'</div></div>'+
    '</div>'+
    // SCOPE
    '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:0 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+
      (lang==='ur'?'<span style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:13px;direction:rtl;">'+UR.scopeOfWork+'</span>':T('scopeOfWork',lang))+'</div>'+
    getScopeHtml('#1a5c2a')+
    // LABOUR
    (labRows?'<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:18px 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+T('labourBreakdown',lang)+'</div>'+
      '<table style="width:100%;border-collapse:collapse;font-size:12.5px;"><thead><tr style="background:#1a1f2e;color:#f5f0e8;"><th style="padding:8px 11px;text-align:left;">Service</th><th style="padding:8px 11px;text-align:right;">Area</th><th style="padding:8px 11px;text-align:right;">Amount</th></tr></thead><tbody>'+labRows+'</tbody></table>':'')+
    // MATERIALS
    '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:18px 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+T('materialsIncluded',lang)+'</div>'+
    getKeyMatsHtml()+
    // TIMELINE
    '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:18px 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+T('projectTimeline',lang)+'</div>'+
    '<div style="background:#f5f9f5;border:1px solid #c8e0c8;border-radius:6px;padding:14px 18px;display:flex;align-items:center;gap:14px;">'+
      '<div><div style="font-family:\'Bebas Neue\',sans-serif;font-size:48px;color:#1a5c2a;line-height:1;">'+(G.crew.days||'—')+'</div><div style="font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#999;">Working Days</div></div>'+
      '<div style="border-left:2px solid #c8e0c8;padding-left:14px;font-size:12.5px;color:#555;">Estimated project duration based on '+G.crew.painters+' painter(s). Actual timeline may vary with site conditions.</div>'+
    '</div>'+
    // COST SUMMARY
    '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:18px 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+T('costSummary',lang)+'</div>'+
    '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'+
      '<tbody>'+
        '<tr><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;color:#888;">'+T('materials',lang)+'</td><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:600;">'+fmtRsR(p.mat)+'</td></tr>'+
        '<tr style="background:#f9fcf9;"><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;color:#888;">'+T('labour',lang)+'</td><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:600;">'+fmtRsR(p.lab)+'</td></tr>'+
        (p.extras>0?'<tr><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;color:#888;">'+T('additionalCharges',lang)+'</td><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:600;">'+fmtRs(p.extras)+'</td></tr>':'')+
        (p.discount>0?'<tr><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;color:#1a5c2a;">'+T('discount',lang)+'</td><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:600;color:#1a5c2a;">− '+fmtRs(p.discount)+'</td></tr>':'')+
        (p.gst>0?'<tr><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;color:#888;">'+T('gst',lang)+'</td><td style="padding:7px 11px;border-bottom:1px solid #f0f5f0;text-align:right;font-weight:600;">'+fmtRs(p.gst)+'</td></tr>':'')+
        '<tr style="background:#1a1f2e;color:#f5f0e8;"><td style="padding:12px 14px;font-family:\'Bebas Neue\',sans-serif;font-size:18px;letter-spacing:1px;">'+T('grandTotal',lang).toUpperCase()+'</td><td style="padding:12px 14px;text-align:right;font-family:\'Bebas Neue\',sans-serif;font-size:22px;color:#e06020;">'+fmtRsR(p.final)+'</td></tr>'+
      '</tbody>'+
    '</table>'+
    // PAYMENT
    '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin:18px 0 8px;padding-bottom:5px;border-bottom:2px solid #c8521a;">'+T('paymentSchedule',lang)+'</div>'+
    getPaymentHtml()+
    '</div>'+
    // FOOTER
    '<div style="background:#f5f0e8;padding:16px 36px;border-top:2px solid #e4ddd0;">'+
      '<div style="font-size:10px;font-weight:700;color:#333;margin-bottom:7px;text-transform:uppercase;letter-spacing:0.5px;">'+T('termsConditions',lang)+'</div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;">'+getTermsHtml()+'</div>'+
      '<div style="margin-top:10px;padding-top:9px;border-top:1px solid #ddd;display:flex;justify-content:space-between;font-size:11px;color:#888;">'+
        '<span>Pak Paint Solutions'+(coAddr?' — '+coAddr:'')+'</span><span>Pak Paint Solutions Field Estimator</span>'+
      '</div>'+
    '</div></div>';

  var d=$('quot-doc'); if(!d) return;
  d.innerHTML=html; d.style.display='';
  var ps=$('ps-quotation'); if(ps) ps.textContent='Ready ✓';
  toast('Quotation generated ✓','ok');
}

// ══════════════════════════════════════════════════════════
//  BUILD ESTIMATE
// ══════════════════════════════════════════════════════════
function buildEstimate(){
  var cl=getClientInfo(), p=G.pricing, lang=G.lang.est;
  var varPct=v('est-var',10);
  var totalArea=G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling+G.areas.metal+G.areas.wood+G.areas.decorative;
  var today=new Date().toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric'});
  var estId=cl.pid.replace('QT-','EST-');
  var varAmt=Math.round(p.final*varPct/100);
  var low=Math.round((p.final-varAmt)/1000)*1000;
  var high=Math.round((p.final+varAmt)/1000)*1000;
  var tL={fresh:'Fresh Gray Structure',repaint:'House Re-Paint',commercial:'Commercial',decorative:'Decorative / Luxury'};

  var urLabel=lang==='ur'?'<span style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:18px;display:block;margin-top:3px;direction:rtl;">'+UR.estimate+'</span>':'';
  var urScope=lang==='ur'?'<div style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:13px;direction:rtl;text-align:right;color:#c8521a;margin-bottom:5px;">'+UR.scopeOfWork+'</div>':'';
  var urTotal=lang==='ur'?'<div style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:13px;direction:rtl;opacity:0.7;margin-top:4px;">'+UR.estimate+'</div>':'';
  var urNote=lang==='ur'?'<div style="font-family:\'Noto Nastaliq Urdu\',serif;font-size:12px;direction:rtl;text-align:right;color:#8b4513;margin-top:5px;">یہ صرف تخمینہ ہے، حتمی قیمت معائنہ کے بعد دی جائے گی</div>':'';

  var html='<div style="font-family:\'IBM Plex Sans\',sans-serif;font-size:13px;color:#1a1f2e;background:white;">'+
    // HEADER STRIP
    '<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:24px 32px 18px;border-bottom:3px solid #1a1f2e;">'+
      '<div>'+buildLogoHtml(G.logos.est)+'</div>'+
      '<div style="text-align:right;">'+
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:36px;letter-spacing:4px;color:#1a1f2e;line-height:1;">ESTIMATE'+urLabel+'</div>'+
        '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:9.5px;color:#999;margin-top:3px;">'+estId+' · '+today+'</div>'+
      '</div>'+
    '</div>'+
    // DISCLAIMER
    '<div style="background:#fef9e7;padding:9px 32px;border-bottom:1px solid #f0c030;font-size:12px;color:#8b6914;display:flex;gap:9px;align-items:center;">'+
      '<span>⚠</span><span><strong>Budget Estimate Only</strong> — For planning purposes. Confirmed price after site inspection.</span>'+
    '</div>'+
    '<div style="padding:20px 32px;">'+
    // CLIENT INFO
    '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px;">'+
      [['Prepared For',cl.name+(cl.phone?'<br><span style="font-size:11px;color:#999;">'+cl.phone+'</span>':'')],
       ['Property',(cl.addr||'—')+(cl.city?', '+cl.city:'')+(cl.marla?'<br><span style="font-size:11px;color:#999;">'+cl.marla+' Marla'+(+cl.floors>1?' · '+cl.floors+' Floors':'')+'</span>':'')],
       ['Project Type',(tL[cl.type]||cl.type||'Painting')+'<br><span style="font-size:11px;color:#999;">Brand: '+(BRANDS.find(function(b){ return b.id===G.selBrand; })||{name:'—'}).name+'</span>']
      ].map(function(x){
        return '<div><div style="font-family:\'IBM Plex Mono\',monospace;font-size:8.5px;text-transform:uppercase;letter-spacing:2px;color:#bbb;margin-bottom:3px;">'+x[0]+'</div><div style="font-size:13px;font-weight:600;">'+x[1]+'</div></div>';
      }).join('')+
    '</div>'+
    '<div style="height:1px;background:#eee;margin:4px 0 16px;"></div>'+
    // TWO COLUMN
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;">'+
      // SCOPE
      '<div>'+urScope+'<div style="font-family:\'IBM Plex Mono\',monospace;font-size:8.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin-bottom:8px;">Scope of Work</div>'+
        getScopeHtml('#1a5c2a')+
        (totalArea>0?'<div style="background:#f5f9f5;border:1px solid #c8e0c8;border-radius:5px;padding:9px 13px;margin-top:11px;display:flex;align-items:center;gap:11px;">'+
          '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:28px;color:#1a5c2a;line-height:1;">'+Math.round(totalArea).toLocaleString()+'</div>'+
          '<div style="font-size:11px;color:#888;line-height:1.4;">sqft<br>paintable area</div>'+
          (G.crew.days>0?'<div style="margin-left:auto;text-align:right;"><div style="font-family:\'Bebas Neue\',sans-serif;font-size:24px;color:#c8521a;">'+G.crew.days+'</div><div style="font-size:10px;color:#bbb;">working days</div></div>':'')+
        '</div>':'')+'</div>'+
      // MATERIALS
      '<div><div style="font-family:\'IBM Plex Mono\',monospace;font-size:8.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin-bottom:8px;">Key Materials</div>'+getKeyMatsHtml()+'</div>'+
    '</div>'+
    '<div style="height:1px;background:#eee;margin:16px 0;"></div>'+
    // COST + RANGE
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;">'+
      '<div><div style="font-family:\'IBM Plex Mono\',monospace;font-size:8.5px;text-transform:uppercase;letter-spacing:2px;color:#c8521a;margin-bottom:9px;">Cost Breakdown</div>'+
        '<div style="border:1px solid #e8e8e8;border-radius:5px;overflow:hidden;">'+
          '<div style="display:flex;justify-content:space-between;padding:7px 13px;border-bottom:1px solid #f0f0f0;font-size:12px;"><span style="color:#888;">Materials</span><span style="font-weight:600;font-family:\'IBM Plex Mono\',monospace;">'+fmtRsR(p.mat)+'</span></div>'+
          '<div style="display:flex;justify-content:space-between;padding:7px 13px;border-bottom:1px solid #f0f0f0;font-size:12px;background:#fafafa;"><span style="color:#888;">Labour</span><span style="font-weight:600;font-family:\'IBM Plex Mono\',monospace;">'+fmtRsR(p.lab)+'</span></div>'+
          (p.extras>0?'<div style="display:flex;justify-content:space-between;padding:7px 13px;font-size:12px;"><span style="color:#888;">Other Charges</span><span style="font-weight:600;font-family:\'IBM Plex Mono\',monospace;">'+fmtRs(p.extras)+'</span></div>':'')+
        '</div></div>'+
      '<div style="background:#1a1f2e;color:#f5f0e8;border-radius:8px;padding:18px;">'+
        urTotal+
        '<div style="font-family:\'IBM Plex Mono\',monospace;font-size:8.5px;text-transform:uppercase;letter-spacing:2.5px;opacity:0.5;margin-bottom:5px;">Total Estimate</div>'+
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:38px;letter-spacing:1px;color:#e06020;line-height:1;">'+fmtRsR(p.final)+'</div>'+
        (varAmt>0?'<div style="font-size:10.5px;opacity:0.55;margin-top:7px;border-top:1px solid rgba(255,255,255,0.1);padding-top:7px;">Estimated Range<br><strong style="font-size:12px;opacity:0.8;">Rs '+low.toLocaleString()+' – Rs '+high.toLocaleString()+'</strong></div>':'')+
      '</div>'+
    '</div>'+
    '<div style="margin-top:14px;padding:10px 14px;border:1px dashed #c8c0a0;border-radius:4px;background:#fef9e7;font-size:11.5px;color:#8b6914;text-align:center;line-height:1.65;">⚠ <strong>Budget estimate.</strong> Final price subject to site inspection, material selection and client confirmation.'+urNote+'</div>'+
    '</div>'+
    '<div style="background:#f5f0e8;border-top:1px solid #e4ddd0;padding:10px 32px;display:flex;justify-content:space-between;font-size:10.5px;color:#999;">'+
      '<span>'+(sv('est-phone')||'')+(sv('est-email')?' · '+sv('est-email'):'')+'</span>'+
      '<span style="font-family:\'Bebas Neue\',sans-serif;font-size:13px;letter-spacing:1px;color:#1a1f2e;">PAK PAINT SOLUTIONS</span>'+
    '</div></div>';

  var d=$('est-doc'); if(!d) return;
  d.innerHTML=html; d.style.display='';
  var ps=$('ps-estimate'); if(ps) ps.textContent='Ready ✓';
  toast('Estimate generated ✓','ok');
}

// ══════════════════════════════════════════════════════════
//  PRINT + PDF EXPORT
// ══════════════════════════════════════════════════════════
function printDoc(elId){
  var el=$(elId); if(!el||el.style.display==='none'){ toast('Generate document first.','err'); return; }
  var name=(sv('cName','Document')).replace(/\s+/g,'_');
  var win=window.open('','_blank','width=960,height=760');
  if(!win){ toast('Popup blocked — allow popups','err'); return; }
  win.document.write(
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Pak Paint — '+name+'</title>'+
    '<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap" rel="stylesheet">'+
    '<style>*{margin:0;padding:0;box-sizing:border-box;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;}body{font-family:"IBM Plex Sans",sans-serif;color:#1a1f2e;background:white;}@page{size:A4 portrait;margin:8mm;}table{border-collapse:collapse;width:100%;}tr{page-break-inside:avoid;}</style>'+
    '</head><body>'+el.innerHTML+'<script>window.onload=function(){window.print();};<\/script></body></html>'
  );
  win.document.close(); toast('Print dialog opening…');
}

function exportPDF(elId, docType){
  var el=$(elId);
  if(!el||el.style.display==='none'){ toast('Generate document first.','err'); return; }
  var clientName=(sv('cName','PakPaint')).replace(/\s+/g,'_');
  var fileName='PakPaint_'+docType+'_'+clientName+'.pdf';
  toast('Preparing PDF…');

  // Dynamically load html2canvas + jsPDF if not already loaded
  function doExport(){
    var clone=el.cloneNode(true);
    clone.style.cssText='position:fixed;top:0;left:0;width:794px;background:white;z-index:-9999;font-family:"IBM Plex Sans",sans-serif;';
    document.body.appendChild(clone);
    html2canvas(clone,{
      scale:2,
      useCORS:true,
      allowTaint:true,
      backgroundColor:'#ffffff',
      width:794,
      windowWidth:794
    }).then(function(canvas){
      document.body.removeChild(clone);
      var imgData=canvas.toDataURL('image/jpeg',0.95);
      var pdf=new window.jspdf.jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
      var pdfW=pdf.internal.pageSize.getWidth();
      var pdfH=pdf.internal.pageSize.getHeight();
      var imgW=canvas.width, imgH=canvas.height;
      var ratio=pdfW/imgW;
      var totalH=imgH*ratio;
      var pages=Math.ceil(totalH/pdfH);
      for(var i=0;i<pages;i++){
        if(i>0) pdf.addPage();
        pdf.addImage(imgData,'JPEG',0,-(i*pdfH),pdfW,totalH,undefined,'FAST');
      }
      pdf.save(fileName);
      toast('PDF saved: '+fileName,'ok');
    }).catch(function(err){
      console.error(err);
      toast('PDF failed — try Print instead','err');
    });
  }

  // Load libs sequentially if missing
  if(window.html2canvas && window.jspdf){
    doExport(); return;
  }
  var s1=document.createElement('script');
  s1.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  s1.onload=function(){
    var s2=document.createElement('script');
    s2.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    s2.onload=function(){ doExport(); };
    s2.onerror=function(){ toast('CDN load failed — use Print instead','err'); };
    document.head.appendChild(s2);
  };
  s1.onerror=function(){ toast('CDN load failed — use Print instead','err'); };
  document.head.appendChild(s1);
}

// ══════════════════════════════════════════════════════════
//  TICKER + STATUS
// ══════════════════════════════════════════════════════════
function updateTicker(){
  var ticker=$('live-ticker');
  var final=G.pricing.final;
  if(final>0){
    ticker.classList.add('show');
    var ta=$('ticker-amount'); if(ta) ta.textContent=fmtRsR(final);
    var ts=$('ticker-sub');
    var totalArea=G.areas.interior+G.areas.roomceil+G.areas.exterior+G.areas.ceiling+G.areas.metal+G.areas.wood+G.areas.decorative;
    if(ts) ts.textContent=(totalArea>0?Math.round(totalArea).toLocaleString()+' sqft — ':'')+(sv('cName')||'');
  } else { ticker.classList.remove('show'); }
}

function updateStatus(){
  var n=sv('cName',''); var ps=$('ps-details'); if(ps) ps.textContent=n?'✓ '+n:'Incomplete';
  renderNav();
}

// ══════════════════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════════════════
window.addEventListener('DOMContentLoaded', function(){
  dbLoad(); renderProjects(); genQid();
  renderServices(); renderBrandChips(); renderCovFields();
  var sd=$('startDate'); if(sd) sd.value=new Date().toISOString().split('T')[0];
  openPanel('details'); renderNav();
  // auto-save every 2 min
  setInterval(function(){ if(sv('cName','').trim()) saveProject(); }, 120000);
  checkScaff();
});
