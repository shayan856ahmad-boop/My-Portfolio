/* ===================================================================
   EDIT ONLY THIS BLOCK. The whole page is generated from it.
   =================================================================== */
const C = {
  name: "Shayan Ahmad",
  roles: ["Full-Stack Developer","Web Designer","Problem Solver"],
  available: "Open to work and freelance projects",
  bio: "I build fast, modern and good-looking web applications. From the first idea to launch, I turn real problems into simple software that people enjoy using.",
  tagline: "A developer who cares about clean code, clear communication and results.",
  about: [
    "I am Shayan Ahmad, a software developer who enjoys building complete products, from clean interfaces to the servers and databases behind them.",
    "I learn quickly, write readable code and communicate clearly with clients and teammates. Outside of work I contribute to open source, keep learning new tools and share what I learn.",
    "Right now I am looking for opportunities where I can grow, ship useful features and work with great people."
  ],
  location: "Pakistan",
  email: "your.email@example.com",
  phone: "+92 300 0000000",
  githubUser: "your-github-username",
  linkedin: "https://www.linkedin.com/in/your-linkedin-handle/",
  twitter: "",
  cv: "cv.pdf",
  photo: "images/profile.jpg",
  stats: [["3+","Years of experience"],["repos","Public repositories"],["20+","Projects delivered"]],
  facts: [["Based in","Pakistan"],["Languages","English, Urdu"],["Work style","Remote or on-site"],["Availability","Immediately"],["Focus","Web apps and APIs"]],
  marquee: ["HTML","CSS","JavaScript","React","Node.js","Python","SQL","Git","Docker","Figma","REST APIs","Tailwind"],
  services: [
    {i:"🖥️",t:"Web development",d:"Responsive websites and web apps built fast and built to last."},
    {i:"🎨",t:"UI and UX design",d:"Clean, accessible interfaces that guide people to what they need."},
    {i:"⚙️",t:"Backend and APIs",d:"Secure servers, databases and integrations that scale."},
    {i:"🚀",t:"Performance and SEO",d:"Faster load times and better search visibility for your site."},
    {i:"🛠️",t:"Maintenance and fixes",d:"Bug fixing, updates and improvements to existing projects."},
    {i:"🤝",t:"Consulting",d:"Honest technical advice to help you pick the right approach."}
  ],
  skills: [["HTML and CSS",95],["JavaScript",90],["React",85],["Node.js",80],["Python",75],["SQL and databases",78]],
  tools: ["Git","GitHub","VS Code","Docker","Figma","Postman","Linux","Vercel","MongoDB","PostgreSQL"],
  soft: ["Communication","Teamwork","Time management","Problem solving","Fast learner"],
  featured: [
    {t:"Project one",d:"A full-stack app that solves a real problem. Say what it does, who it helps and what you used.",tags:["React","Node.js","MongoDB"],code:"",demo:""},
    {t:"Project two",d:"Describe the challenge, your solution and the result, such as time saved or users reached.",tags:["JavaScript","API","CSS"],code:"",demo:""},
    {t:"Project three",d:"Another highlight. Replace this text with your own project details and add your links.",tags:["Python","Flask","SQL"],code:"",demo:""}
  ],
  process: [
    {t:"Discover",d:"We talk about your goals, users and deadline so I understand the real need."},
    {t:"Design",d:"I plan the structure and design so you can approve the direction early."},
    {t:"Build",d:"I develop in small steps and share progress so there are no surprises."},
    {t:"Launch and support",d:"I test, deploy and stay available to fix and improve after launch."}
  ],
  experience: [
    {w:"2024 – Present",t:"Software Developer",o:"Company Name",d:"Built and shipped features for thousands of users. Add a result you are proud of."},
    {w:"2022 – 2024",t:"Junior Developer",o:"Company Name",d:"Delivered client projects and helped improve code quality across the team."}
  ],
  education: [
    {w:"2018 – 2022",t:"BS Computer Science",o:"Your University",d:"Software engineering, algorithms and databases."}
  ],
  certs: [["Web Development Certificate","Course provider, 2021"],["JavaScript Certification","Platform name, 2022"]],
  reviews: [
    {q:"Delivered ahead of schedule and the quality was excellent. Communication was clear from start to finish.",n:"Client Name",r:"Founder, Company"},
    {q:"A reliable teammate who solves hard problems calmly and writes code that is easy to maintain.",n:"Colleague Name",r:"Engineering Lead"},
    {q:"Turned our rough idea into a polished product. I would happily work with Shayan again.",n:"Client Name",r:"Product Manager"}
  ],
  faqs: [
    ["What kind of projects do you take?","Websites, web apps, dashboards, APIs and improvements to existing products, for both small businesses and larger teams."],
    ["How long does a project take?","A simple site takes one to two weeks. A full web app usually takes four to eight weeks, depending on features. I give a clear estimate after we talk."],
    ["Do you work remotely?","Yes. I work with clients and teams in any time zone and use chat, email and video calls to stay in sync."],
    ["Do you offer support after launch?","Yes. I fix bugs after launch and can continue with monthly maintenance and new features."]
  ],
  maxRepos: 9,
  hideRepos: []
};

/* ======================= code below needs no editing ======================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LC={JavaScript:"#F1E05A",TypeScript:"#3178C6",Python:"#3572A5",HTML:"#E34C26",CSS:"#7C4DFF",Java:"#B07219",PHP:"#4F5D95","C++":"#F34B7D",C:"#777",Go:"#00ADD8",Rust:"#DEA584",Kotlin:"#A97BFF",Swift:"#F05138",Dart:"#00B4AB","Jupyter Notebook":"#DA5B0B",Shell:"#89E051"};
const IC={gh:'<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
li:'<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
x:'<svg viewBox="0 0 24 24"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
m:'<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.5l8 5 8-5V7H4zm16 3.8-8 5-8-5V17h16v-6.2z"/></svg>'};
const toast=t=>{const e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2200)};

/* fill content */
document.title=C.name+" — Portfolio";
$("name").textContent=C.name;$("bio").textContent=C.bio;$("tagline").textContent=C.tagline;$("avail").textContent=C.available;
$("loc").textContent="📍 "+C.location;$("yr").textContent=new Date().getFullYear();
$("cv").href=C.cv;$("cv").setAttribute("download","");$("li").href=C.linkedin;
const gh="https://github.com/"+C.githubUser;$("all").href=gh;
$("hm").src=`https://ghchart.rshah.org/0FB67F/${encodeURIComponent(C.githubUser)}`;
const so=[[gh,"GitHub",IC.gh],[C.linkedin,"LinkedIn",IC.li],[C.twitter,"X",IC.x],["mailto:"+C.email,"Email",IC.m]].filter(s=>s[0]).map(s=>`<a href="${esc(s[0])}" target="_blank" rel="noopener" aria-label="${s[1]}">${s[2]}</a>`).join("");
$("soc").innerHTML=so;$("soc2").innerHTML=so;
$("about-text").innerHTML=C.about.map(p=>`<p style="margin-bottom:14px;font-size:1.04rem">${esc(p)}</p>`).join("");
$("facts").innerHTML=C.facts.map(f=>`<div class="row" style="cursor:default;justify-content:space-between"><span style="color:var(--muted)">${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join("");
$("svc").innerHTML=C.services.map(s=>`<div class="bx"><div class="ico">${s.i}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join("");
$("bars").innerHTML=`<h3>Proficiency</h3>`+C.skills.map(s=>`<div class="bar"><div><span>${esc(s[0])}</span><span>${s[1]}%</span></div><div class="trk"><div class="fill" data-w="${s[1]}"></div></div></div>`).join("");
$("tools").innerHTML=C.tools.map(t=>`<span class="chip">${esc(t)}</span>`).join("");
$("soft").innerHTML=C.soft.map(t=>`<span class="chip">${esc(t)}</span>`).join("");
const mq=C.marquee.map(t=>`<span>${esc(t)}</span>`).join("");$("mq").innerHTML=mq+mq;
$("feat").innerHTML=C.featured.map(p=>`<div class="bx pc ft"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="chips" style="margin:0">${p.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div><div class="lk">${p.code?`<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>`:""}${p.demo?`<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>`:""}</div></div>`).join("");
$("steps").innerHTML=C.process.map(s=>`<div class="bx step"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join("");
const tl=a=>a.map(e=>`<div class="it"><time>${esc(e.w)}</time><h4>${esc(e.t)}</h4><em>${esc(e.o)}</em><p>${esc(e.d)}</p></div>`).join("");
$("exp").innerHTML=tl(C.experience);$("edu").innerHTML=tl(C.education);
$("certs").innerHTML=C.certs.map(c=>`<div class="row cert" style="cursor:default"><span>🏅</span><div><b>${esc(c[0])}</b><small>${esc(c[1])}</small></div></div>`).join("");
$("rev").innerHTML=C.reviews.map(r=>`<div class="bx q"><p>“${esc(r.q)}”</p><div class="who"><div class="av">${esc(r.n[0])}</div><div><b>${esc(r.n)}</b><small>${esc(r.r)}</small></div></div></div>`).join("");
$("faqs").innerHTML=C.faqs.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");
$("em").textContent=C.email;$("tel").innerHTML=`<span>📞</span>${esc(C.phone)}`;$("tel").href="tel:"+C.phone.replace(/\s/g,"");$("pl").innerHTML=`<span>📍</span>${esc(C.location)}`;
if(C.photo)$("photo").src=C.photo;
$("copy").onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(C.email):Promise.reject()).then(()=>toast("Email copied"),()=>toast(C.email))};

/* typing role */
(function(){const el=$("role");let r=0,c=0,d=false;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=C.roles[0];return}
 (function t(){const w=C.roles[r];el.textContent=w.slice(0,c)+"▎";
  if(!d&&c===w.length){d=true;return setTimeout(t,1500)}
  if(d&&c===0){d=false;r=(r+1)%C.roles.length}
  c+=d?-1:1;setTimeout(t,d?35:75)})()})();

/* stats (count-up) */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const el=e.target,n=+el.dataset.n,s=el.dataset.s,t0=performance.now();
 (function f(t){const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
function stats(v){C.stats.forEach((s,i)=>{const raw=s[0]==="repos"?String(v.repos||0):s[0]==="stars"?String(v.stars||0):s[0];
 const m=raw.match(/^(\d+)(.*)$/),el=$("n"+(i+1));$("l"+(i+1)).textContent=s[1];
 if(m){el.dataset.n=m[1];el.dataset.s=m[2];el.textContent="0"+m[2];cio.observe(el)}else el.textContent=raw})}
stats({});

/* GitHub projects with search and filter */
let repos=[],lang="All";
function draw(){const q=$("q").value.trim().toLowerCase();
 const list=repos.filter(r=>(lang==="All"||r.language===lang)&&(!q||(r.name+" "+(r.description||"")).toLowerCase().includes(q)));
 $("repos").innerHTML=list.length?list.map(r=>`<a class="bx pc" href="${esc(r.html_url)}" target="_blank" rel="noopener"><h3>${esc(r.name)}<span style="color:var(--acc)">↗</span></h3><p>${esc(r.description||"No description added yet.")}</p><div class="meta">${r.language?`<span class="lang" style="--c:${LC[r.language]||"var(--acc)"}">${esc(r.language)}</span>`:""}<span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span></div></a>`).join(""):`<p class="empty">No projects match your search.</p>`}
async function loadGH(){
 try{
  const [u,r]=await Promise.all([fetch("https://api.github.com/users/"+C.githubUser),fetch(`https://api.github.com/users/${C.githubUser}/repos?per_page=100&sort=updated`)]);
  if(!u.ok||!r.ok)throw 0;
  const user=await u.json(),all=await r.json();
  if(!C.photo)$("photo").src=user.avatar_url;
  stats({repos:user.public_repos,stars:all.reduce((n,x)=>n+x.stargazers_count,0)});
  repos=all.filter(x=>!x.fork&&!C.hideRepos.includes(x.name)).sort((a,b)=>b.stargazers_count-a.stargazers_count||new Date(b.pushed_at)-new Date(a.pushed_at)).slice(0,C.maxRepos);
  const langs=["All",...new Set(repos.map(x=>x.language).filter(Boolean))];
  $("filters").innerHTML=langs.map((l,i)=>`<button class="${i?"":"on"}" data-l="${esc(l)}">${esc(l)}</button>`).join("");
  $("filters").onclick=e=>{const b=e.target.closest("button");if(!b)return;$("filters").querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");lang=b.dataset.l;draw()};
  $("q").oninput=draw;
  repos.length?draw():$("repos").innerHTML=`<p class="empty">No public repositories yet. Push a project to GitHub and refresh.</p>`;
 }catch(e){$("repos").innerHTML=`<p class="empty">Couldn’t load GitHub projects. Check that <b>githubUser</b> is correct in the settings block, or try again later.</p>`}
}
loadGH();

/* reveal + skill bars */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");
 e.target.querySelectorAll(".fill").forEach(f=>f.style.width=f.dataset.w+"%");rio.unobserve(e.target)}),{threshold:.1});
document.querySelectorAll(".rv").forEach(el=>rio.observe(el));

/* contact form opens the visitor's email app */
$("form").onsubmit=e=>{e.preventDefault();
 const b=`${$("fg").value}\n\nFrom: ${$("fn").value} (${$("fm").value})`;
 location.href=`mailto:${C.email}?subject=${encodeURIComponent($("fs").value)}&body=${encodeURIComponent(b)}`};

/* theme, menu, progress, active link, back to top */
const root=document.documentElement,tb=$("theme");let sv=null;try{sv=localStorage.getItem("theme")}catch(e){}
function setT(d){root.dataset.theme=d?"dark":"light";tb.textContent=d?"☀":"☾"}
setT(sv?sv==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
tb.onclick=()=>{const d=root.dataset.theme!=="dark";setT(d);try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}};
$("menu").onclick=()=>$("links").classList.toggle("open");
$("links").onclick=e=>{if(e.target.tagName==="A")$("links").classList.remove("open")};
const secs=[...document.querySelectorAll("main section[id]")],nav=[...document.querySelectorAll(".links a:not(.btn)")];
addEventListener("scroll",()=>{const h=document.documentElement,y=h.scrollTop;
 $("bar").style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";$("top").classList.toggle("show",y>700);
 let cur="";secs.forEach(s=>{if(y>=s.offsetTop-160)cur=s.id});
 nav.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur))},{passive:true});
$("top").onclick=()=>scrollTo({top:0,behavior:"smooth"});
