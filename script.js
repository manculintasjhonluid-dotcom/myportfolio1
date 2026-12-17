// EDIT YOUR DETAILS HERE
const ME={name:"Jhonluid Manculintas",initials:"JM",email:"manculintas.jhonluid@gmail.com",social:{ /* GitHub:"https://..." */ }};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
document.documentElement.classList.add("js");
$$("[data-name]").forEach(e=>e.textContent=ME.name);$("[data-initials]").textContent=ME.initials;
$("[data-email]").textContent=ME.email||"[YOUR EMAIL]";
for(const[k,u]of Object.entries(ME.social)){const a=document.createElement("a");a.href=u;a.textContent=k+" ";a.target="_blank";a.rel="noopener";$("[data-social]").append(a)}
const d=document.querySelector("dialog");document.querySelectorAll("button.shot").forEach(b=>b.onclick=()=>{const i=b.firstElementChild,t=d.querySelector("img");t.src=i.src;t.alt=i.alt;d.showModal()});d.querySelector("button").onclick=()=>d.close();
$("#yr").textContent=new Date().getFullYear();
const nav=$("#nav"),menu=$("#menu"),set=o=>{nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>set(!nav.classList.contains("open"));nav.onclick=e=>{if(e.target.closest("a"))set(false)};
addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("see");io.unobserve(e.target)}}),{threshold:.05});
$$(".rv").forEach(e=>io.observe(e));
function spy(){let id="home";$$("main section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});nav.querySelectorAll("a:not(.btn)").forEach(a=>a.classList.toggle("on",a.hash==="#"+id));$("#top").style.display=scrollY>600?"block":"none"}
addEventListener("scroll",spy,{passive:true});spy();
$$("[data-subject]").forEach(a=>a.onclick=()=>$("[name=subject]").value=a.dataset.subject);
$("form").onsubmit=e=>{e.preventDefault();const f=e.target,st=$("#status");let bad;
for(const i of f.querySelectorAll("input,textarea")){const x=!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value.trim()));i.setAttribute("aria-invalid",x);if(x&&!bad)bad=i}
if(bad){st.textContent=bad.name==="email"?"Enter a valid email address.":"Fill in your "+bad.name+".";bad.focus();return}
if(!ME.email){st.textContent="Not sent: this site has no email address set up yet.";return}
const v=n=>f.elements[n].value;
location.href="mailto:"+ME.email+"?subject="+encodeURIComponent(v("subject"))+"&body="+encodeURIComponent(v("message")+"\n\n"+v("name")+"\n"+v("email"));
st.textContent="Email draft requested. Press Send in your email app to deliver it."};
