(() => {
  "use strict";
  const presentation = "https://docs.google.com/videos/d/1RL1eJfaTRec4Gv91lq2Nd7gKuNDkNMPDGc2fb_V4gZg/play?usp=sharing";
  const pdf = (title, label, filename) => ({title, label, file:"works/"+filename+".pdf", kind:"pdf"});
  const synthesis = pdf("Synthesis Practice Worksheet","Coursework · Source comparison","synthesis-practice");
  const sections = [
    {name:"Mercury",title:"Narrative Essay",color:"#b0aaa0",texture:"2k_mercury.jpg",intro:"My Journey to America is a personal narrative about moving from Uzbekistan to New York, adapting to a different environment, and deciding to continue my education.",
      revision:"The final draft expands the arrival at JFK, the experience of commuting and working, and the decision to pursue education. It adds specific sensory details and a fuller reflection on unexpected experiences.",
      works:[pdf("My Journey to America","Final draft · PDF","narrative-final"),pdf("Narrative Essay","First draft · PDF","narrative-first-draft")]},
    {name:"Venus",title:"Research Preparation",color:"#e5b479",texture:"2k_venus_surface.jpg",intro:"These worksheets show how the research topic developed from initial interests in cross-cultural encounters into a focused proposal on the Sultanah and historical diplomacy.",
      works:[pdf("Research Topics Brainstorm Worksheet","Brainstorm · PDF","research-brainstorm"),pdf("Analysis Research Essay Proposal Worksheet","Research proposal · PDF","research-proposal")]},
    {name:"Earth",title:"Research Essay",color:"#76b5ff",texture:"2k_earth_daymap.jpg",intro:"Sultanah: Ship Arrival from Oman to NYC, 1840 explores an early diplomatic encounter between Oman and the United States, including its historical context and later relationships.",
      revision:"The first draft outlines the main ideas and begins to explore trade and diplomacy. The final draft develops the diplomatic motives in more detail, adds source citations and a Works Cited section, and concludes by reflecting on international relationships.",
      works:[pdf("Sultanah: Ship Arrival from Oman to NYC, 1840","Final draft · PDF","research-final"),pdf("Sultanah: Ship Arrival from Oman to NYC, 1840","First draft · PDF","research-first-draft")]},
    {name:"Mars",title:"Process Letter",color:"#dc856b",texture:"2k_mars.jpg",intro:"This letter explains the purpose, audience, organization, and research decisions behind my essay and reflects on the value of questioning and revising my writing.",
      works:[pdf("The Process Letter","Process letter · PDF","process-letter")]},
    {name:"Jupiter",title:"Presentation",color:"#d0ad85",texture:"2k_jupiter.jpg",intro:"My English class presentation is part of this portfolio's multimedia collection.",works:[{title:"English Class Presentation",label:"Google Vids · Video",file:presentation,kind:"video"}]},
    {name:"Saturn",title:"Additional Coursework",color:"#e6c982",texture:"2k_saturn.jpg",intro:"This section includes a sample of the coursework that helped me prepare to connect evidence from multiple sources and develop a claim.",works:[synthesis]},
    {name:"Uranus",title:"Reading & Sources",color:"#89d9dd",texture:"2k_uranus.jpg",intro:"The research proposal lists proposed sources, and the synthesis worksheet shows practice connecting passages across texts. These are examples of source-based work rather than separate annotation samples.",works:[pdf("Analysis Research Essay Proposal Worksheet","Related source list · PDF","research-proposal"),{...synthesis,label:"Related reading exercise · PDF"}]},
    {name:"Neptune",title:"Final Self-Reflection",color:"#96a9fa",texture:"2k_neptune.jpg",intro:"These reflections examine genres, audience, rhetorical situations, linguistic standards, and finding my own writing voice while learning English as a third language.",
      revision:"The final reflection expands the earlier discussion of Amy Tan's Mother Tongue with a personal connection, gives examples of writing for particular audiences, and adds a concluding reflection on my progress and future learning.",
      works:[pdf("Final (Portfolio) Draft of Final Reflection Essay","Final draft · PDF","reflection-final"),pdf("Reflection Essay","Earlier draft · PDF","reflection-earlier")]}
  ];
  const sun = {name:"Sun",title:"Cover & Welcome",color:"#f1bd75",texture:"2k_sun.jpg"};
  const panel = document.getElementById("portfolio-panel");
  const body = document.getElementById("panel-body");
  const intro = document.getElementById("intro");
  const nav = document.getElementById("planet-nav");
  const reader = document.getElementById("reader");
  const frame = document.getElementById("pdf-frame");
  let lastFocus;
  const make = (tag, cls, content) => { const node = document.createElement(tag); if(cls) node.className=cls; if(content) node.textContent=content; return node; };
  function disc(section){
    const d=make("span","planet-disc");
    d.dataset.planet=section.name;
    d.setAttribute("aria-hidden","true");
    d.style.setProperty("--planet",section.color);
    d.style.backgroundImage="radial-gradient(circle at 25% 25%,#ffffff24,transparent 40%), radial-gradient(circle at 40% 35%,transparent 20%,#0009 100%),url('./textures/"+section.texture+"')";
    return d;
  }
  function changeScene(name){window.dispatchEvent(new CustomEvent("portfolio:focus",{detail:name}));}
  function setPanel(name){
    if(!panel.hidden && document.activeElement && panel.contains(document.activeElement)) lastFocus=null;
    else lastFocus=document.activeElement;
    panel.hidden=false; intro.hidden=true; nav.hidden=true;
    document.querySelector(".hint").hidden=true;
    panel.classList.toggle("hub",name==="Sun");
    document.getElementById("back-hub").hidden=name==="Sun";
    body.replaceChildren();
    panel.style.setProperty("--accent",name==="Sun"?sun.color:sections.find(s=>s.name===name).color);
    changeScene(name);
  }
  function showHub(){
    setPanel("Sun");
    const layout=make("div","hub-layout");
    const cover=make("div","cover");
    cover.append(make("p","eyebrow","ENGLISH WRITING PORTFOLIO"));
    const h=make("h1",null);h.id="panel-title";h.append("A universe of ",make("i",null,"words."));cover.append(h);
    cover.append(make("p","author","Shakhzod Mamadiyorov"),make("p","school","The City College of New York · Fall 2026"));
    const welcome=make("div","welcome");
    welcome.append(make("h2",null,"Welcome to my portfolio"),
      make("p",null,"My name is Shakhzod Mamadiyorov. I am a student at the City College of New York, originally from Uzbekistan. English is my third language, and this portfolio follows my development as a writer throughout the semester. Each planet represents a different part of my writing journey, from personal narrative and research to revisions and reflection. Select a planet to explore my work and see how my ideas developed."));
    cover.append(welcome);
    const index=make("div","index");
    index.append(make("h2","section-label","Explore my writing"));
    const grid=make("div","hub-grid");
    sections.forEach(s=>{
      const b=make("button","section-card");b.type="button";b.style.setProperty("--planet",s.color);
      const t=make("span","card-text");
      t.append(make("span","planet-label",s.name),make("strong",null,s.title),make("small",null,s.works.length+(s.works.length===1?" item":" items")));
      b.append(disc(s),t);b.addEventListener("click",()=>showSection(s.name));grid.append(b);
    });
    index.append(grid);
    const credit=make("p","credits","Planet textures: ");
    const link=make("a",null,"Solar System Scope");link.href="https://www.solarsystemscope.com/textures/";link.target="_blank";link.rel="noopener";credit.append(link," (CC BY 4.0).");index.append(credit);
    layout.append(cover,index);body.append(layout);
    h.tabIndex=-1;h.focus({preventScroll:true});
  }
  function openPDF(work,section){
    lastFocus=document.activeElement;
    document.getElementById("reader-title").textContent=work.title;
    document.getElementById("reader-category").textContent=section.name+" · "+work.label;
    document.getElementById("reader-open").href=work.file;
    document.getElementById("reader-download").href=work.file;
    frame.src=work.file;
    reader.showModal();
  }
  function workCard(w,s){
    const card=make("article","work-card");
    if(w.kind==="video"){
      card.classList.add("is-video");
      const preview=make("a","video-visual");preview.href=w.file;preview.target="_blank";preview.rel="noopener";preview.setAttribute("aria-label","Watch English class presentation");preview.append(make("span",null,"▶"));card.append(preview);
      const title=make("div");title.append(make("strong",null,w.title),make("span","work-meta",w.label));card.append(title);
      const a=make("a","primary-button","Watch presentation ↗");a.href=w.file;a.target="_blank";a.rel="noopener";card.append(a);
      return card;
    }
    const icon=make("div","file-icon","PDF");icon.setAttribute("aria-hidden","true");
    const text=make("div");text.append(make("strong",null,w.title),make("span","work-meta",w.label));
    const b=make("button","open-work","Read PDF →");b.type="button";b.addEventListener("click",()=>openPDF(w,s));card.append(icon,text,b);return card;
  }
  function showSection(name){
    const s=sections.find(section=>section.name===name);
    if(!s)return;
    setPanel(name);
    const heading=make("div","section-head"), titleBlock=make("div");
    titleBlock.append(make("p","eyebrow",s.name));
    const h=make("h1",null,s.title);h.id="panel-title";h.tabIndex=-1;titleBlock.append(h);heading.append(disc(s),titleBlock);
    body.append(heading,make("p","section-intro",s.intro));
    if(s.revision){const rev=make("div","revision-note");rev.append(make("strong",null,"Revision process"),s.revision);body.append(rev);}
    body.append(make("h2","section-label",name==="Jupiter"?"Presentation":"My work"));
    const list=make("div","works-list");s.works.forEach(w=>list.append(workCard(w,s)));body.append(list);
    h.focus({preventScroll:true});
  }
  function closePanel(){
    if(reader.open)reader.close();
    panel.hidden=true;intro.hidden=false;nav.hidden=false;document.querySelector(".hint").hidden=false;
    changeScene(null);
    document.getElementById("explore").focus({preventScroll:true});
  }
  [sun,...sections].forEach(s=>{
    const b=make("button","nav-button");b.type="button";b.title=s.title;b.setAttribute("aria-label",s.name+" — "+s.title);
    b.append(disc(s),make("span",null,s.name));b.addEventListener("click",()=>s.name==="Sun"?showHub():showSection(s.name));nav.append(b);
  });
  ["hub-button","explore","back-hub"].forEach(id=>document.getElementById(id).addEventListener("click",showHub));
  ["home","close-panel","back-system"].forEach(id=>document.getElementById(id).addEventListener("click",closePanel));
  document.getElementById("reader-close").addEventListener("click",()=>reader.close());
  reader.addEventListener("close",()=>{frame.src="about:blank";if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!reader.open&&!panel.hidden)closePanel();});
  window.addEventListener("portfolio:select",e=>e.detail==="Sun"?showHub():showSection(e.detail));
})();
