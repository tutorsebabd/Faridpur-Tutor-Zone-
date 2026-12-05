// Class -> group -> subject catalog. Edit the lists below to add/remove subjects.
const C1=["Bangla","English","Mathematics","Religion"];
const C35=[...C1,"Science","Bangladesh & Global Studies"];
const C68=[...C35,"ICT"];
const COMMON910=["Bangla","English","ICT","Religion"];
const G910={
 Science:["Mathematics","Higher Mathematics","Physics","Chemistry","Biology"],
 Arts:["General Mathematics","General Science","Geography & Environment","History of Bangladesh & World Civilization","Civics & Citizenship","Economics"],
 Business:["General Mathematics","Accounting","Finance & Banking","Business Entrepreneurship"]
};
const COMMONHSC=["Bangla","English","ICT"];
const GHSC={
 Science:["Physics","Chemistry","Biology","Mathematics","Higher Mathematics"],
 Arts:["Economics","Civics & Good Governance","History","Islamic History & Culture","Geography","Logic","Social Work","Sociology"],
 Business:["Accounting","Business Organization & Management","Marketing","Finance, Banking & Insurance","Production Management & Marketing"]
};
export const CLASSES=[
 {id:"Class 1",subjects:C1},{id:"Class 2",subjects:C1},
 {id:"Class 3",subjects:C35},{id:"Class 4",subjects:C35},{id:"Class 5",subjects:C35},
 {id:"Class 6",subjects:C68},{id:"Class 7",subjects:C68},{id:"Class 8",subjects:C68},
 {id:"Class 9",common:COMMON910,groups:G910},{id:"Class 10",common:COMMON910,groups:G910},
 {id:"Class 11",common:COMMONHSC,groups:GHSC},{id:"Class 12",common:COMMONHSC,groups:GHSC},
 {id:"University",subjects:["Mathematics","Physics","Chemistry","Biology","English","Accounting","Economics","Computer Science"]},
 {id:"Admission preparation",subjects:["Medical Admission","Engineering Admission","Varsity Admission","English","Mathematics","Physics","Chemistry","Biology"]}
];
const find=id=>CLASSES.find(c=>c.id===id);
const uniq=a=>[...new Set(a)];
export const classLabel=e=>e.cls+(e.group?" · "+e.group:"");
export function subjectsFor(cls,group){
 if(!cls)return uniq(CLASSES.flatMap(c=>c.groups?[...c.common,...Object.values(c.groups).flat()]:c.subjects));
 const c=find(cls);if(!c)return[];
 if(!c.groups)return c.subjects;
 if(group)return uniq([...c.common,...(c.groups[group]||[])]);
 return uniq([...c.common,...Object.values(c.groups).flat()]);
}
function h(tag,props={},kids=[]){const e=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==="text")e.textContent=v;else if(k==="class")e.className=v;else e.setAttribute(k,v);}kids.forEach(k=>e.append(k));return e;}
function opts(sel,first,list){sel.innerHTML="";sel.append(h("option",{value:"",text:first}));list.forEach(x=>sel.append(h("option",{value:x,text:x})));}

// Search filter: Class -> Group (if any) -> one subject
export function mountFilter(root){
 root.classList.add("pick");
 const sc=h("select"),sg=h("select"),ss=h("select");
 const lc=h("label",{text:"Class"},[sc]),lg=h("label",{text:"Group"},[sg]),ls=h("label",{text:"Subject"},[ss]);
 root.append(lc,lg,ls);
 opts(sc,"Any class",CLASSES.map(c=>c.id));
 function refresh(){const keep=ss.value;opts(ss,"Any subject",subjectsFor(sc.value,sg.value));if([...ss.options].some(o=>o.value===keep))ss.value=keep;}
 function onClass(){const c=find(sc.value);lg.hidden=!(c&&c.groups);opts(sg,"Any group",c&&c.groups?Object.keys(c.groups):[]);refresh();}
 sc.addEventListener("change",onClass);sg.addEventListener("change",refresh);
 onClass();
 return{
  getValue:()=>({cls:sc.value,group:sg.value,subject:ss.value}),
  setValue(v){sc.value=v.cls||"";onClass();sg.value=v.group||"";refresh();ss.value=v.subject||"";}
 };
}

// One entry: Class -> Group (if any) -> several subjects (checkboxes)
function makeEntry(){
 const box=h("div",{class:"entry"});
 const sc=h("select"),sg=h("select"),chips=h("div",{class:"chips"});
 const lc=h("label",{text:"Class"},[sc]),lg=h("label",{text:"Group"},[sg]);
 const ls=h("div",{class:"field"},[h("span",{class:"ftitle",text:"Subjects (একাধিক select করা যাবে)"}),chips]);
 box.append(lc,lg,ls);
 opts(sc,"Select class",CLASSES.map(c=>c.id));
 lg.hidden=true;ls.hidden=true;
 function draw(){chips.innerHTML="";const c=find(sc.value);ls.hidden=!c||(!!c.groups&&!sg.value);if(ls.hidden)return;
  subjectsFor(sc.value,sg.value).forEach(s=>{const cb=h("input",{type:"checkbox",value:s});chips.append(h("label",{class:"chip"},[cb,document.createTextNode(s)]));});}
 sc.addEventListener("change",()=>{const c=find(sc.value);lg.hidden=!(c&&c.groups);opts(sg,"Select group",c&&c.groups?Object.keys(c.groups):[]);draw();});
 sg.addEventListener("change",draw);
 const get=()=>({cls:sc.value,group:sg.value,subjects:[...chips.querySelectorAll("input:checked")].map(i=>i.value)});
 const valid=()=>{const v=get(),c=find(v.cls);return !!c&&(!c.groups||!!v.group)&&v.subjects.length>0;};
 const set=v=>{sc.value=v.cls||"";sc.dispatchEvent(new Event("change"));if(v.group){sg.value=v.group;sg.dispatchEvent(new Event("change"));}
  (v.subjects||[]).forEach(x=>{const i=[...chips.querySelectorAll("input")].find(c=>c.value===x);if(i)i.checked=true;});};
 return{box,get,valid,set};
}
export function mountEntry(root){
 let cur;function build(){root.innerHTML="";cur=makeEntry();root.append(cur.box);}build();
 return{getValue:()=>cur.get(),valid:()=>cur.valid(),reset:build};
}
// Several entries (tutor signup): add another class
export function mountMulti(root,initial=[]){
 const list=h("div"),add=h("button",{type:"button",class:"btn secondary small",text:"+ আরেকটি class যোগ করো"});
 root.append(list,add);
 const items=[];
 function addOne(v){const it=makeEntry();if(v)it.set(v);items.push(it);
  const rm=h("button",{type:"button",class:"btn secondary small",text:"Remove"});
  rm.addEventListener("click",()=>{items.splice(items.indexOf(it),1);it.box.remove();});
  it.box.append(rm);list.append(it.box);}
 add.addEventListener("click",()=>addOne());if(initial.length)initial.forEach(v=>addOne(v));else addOne();
 return{getValue:()=>items.filter(i=>i.valid()).map(i=>i.get())};
}

// Matching helpers (legacy profiles without structured data only match on subject text)
export function matchTutor(p,f){
 if(Array.isArray(p.teaching)&&p.teaching.length)return p.teaching.some(e=>(!f.cls||e.cls===f.cls)&&(!f.group||e.group===f.group)&&(!f.subject||(e.subjects||[]).includes(f.subject)));
 if(f.cls||f.group)return false;
 return !f.subject||String(p.subjects||"").toLowerCase().includes(f.subject.toLowerCase());
}
export function matchAd(a,f){
 if(a.cls)return (!f.cls||a.cls===f.cls)&&(!f.group||a.group===f.group)&&(!f.subject||(a.subjectList||[]).includes(f.subject));
 if(f.cls||f.group)return false;
 return !f.subject||String(a.subject||"").toLowerCase().includes(f.subject.toLowerCase());
}

// Education: SSC / HSC GPA (year optional) + university
export function mountEducation(root,init={}){
 const f=(label,attrs)=>{const i=h("input",attrs);return{l:h("label",{text:label},[i]),i};};
 const ssc=f("SSC GPA",{type:"number",step:"0.01",min:"1",max:"5",placeholder:"e.g. 5.00"}),sscY=f("SSC result year (optional)",{type:"number",min:"1990",max:"2100",placeholder:"e.g. 2018"});
 const hsc=f("HSC GPA",{type:"number",step:"0.01",min:"1",max:"5",placeholder:"e.g. 5.00"}),hscY=f("HSC result year (optional)",{type:"number",min:"1990",max:"2100",placeholder:"e.g. 2020"});
 const uni=f("University / Institution",{type:"text",maxlength:"100",placeholder:"e.g. Dhaka University"}),dept=f("Department (optional)",{type:"text",maxlength:"100",placeholder:"e.g. Physics"});
 root.append(h("div",{class:"entry"},[h("span",{class:"ftitle",text:"Education (profile e public dekhabe)"}),ssc.l,sscY.l,hsc.l,hscY.l,uni.l,dept.l]));
 if(init.ssc){ssc.i.value=init.ssc.result??"";sscY.i.value=init.ssc.year??"";}
 if(init.hsc){hsc.i.value=init.hsc.result??"";hscY.i.value=init.hsc.year??"";}
 if(init.university){uni.i.value=init.university.name||"";dept.i.value=init.university.department||"";}
 const okGpa=v=>v!==""&&Number(v)>=1&&Number(v)<=5;
 const okYear=v=>v===""||(Number.isInteger(Number(v))&&Number(v)>=1990&&Number(v)<=2100);
 return{
  validate(){
   if(!okGpa(ssc.i.value))return "সঠিক SSC GPA দাও (1.00–5.00)।";
   if(!okGpa(hsc.i.value))return "সঠিক HSC GPA দাও (1.00–5.00)।";
   if(!uni.i.value.trim())return "University এর নাম দাও।";
   if(!okYear(sscY.i.value)||!okYear(hscY.i.value))return "Result year সঠিক নয় (1990–2100)।";
   return "";
  },
  getValue(){
   const e={ssc:{result:Number(ssc.i.value)},hsc:{result:Number(hsc.i.value)},university:{name:uni.i.value.trim()}};
   if(sscY.i.value)e.ssc.year=Number(sscY.i.value);
   if(hscY.i.value)e.hsc.year=Number(hscY.i.value);
   if(dept.i.value.trim())e.university.department=dept.i.value.trim();
   return e;
  }
 };
}
export function eduLines(ed){
 if(!ed)return[];const out=[];
 if(ed.ssc&&ed.ssc.result)out.push(["SSC",`GPA ${Number(ed.ssc.result).toFixed(2)}`+(ed.ssc.year?` (${ed.ssc.year})`:"")]);
 if(ed.hsc&&ed.hsc.result)out.push(["HSC",`GPA ${Number(ed.hsc.result).toFixed(2)}`+(ed.hsc.year?` (${ed.hsc.year})`:"")]);
 if(ed.university&&ed.university.name)out.push(["University",ed.university.name+(ed.university.department?`, ${ed.university.department}`:"")]);
 return out;
}
