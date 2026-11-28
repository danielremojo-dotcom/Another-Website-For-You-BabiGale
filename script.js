"use strict";
const MEMORIES = [
  { img: "images/photo1.jpg", label: "Zoe Gala", title: "U wanting to gala", pos: "50% 40%",
    text: "Wrapped up Zoe Gale wanting to gala kaso tinatamad yung isa" },
  { img: "images/photo2.jpg", label: "Break time", title: "Folk dance practice break", pos: "50% 30%",
    text: "awweee look at us resting on my ebike during a break from folk dance practice. we were tired, I'm sweaty, towel everywhere, and still one of my favorite little moments. Sitting next to you made the break the best part of practice." },
  { img: "images/photo3.jpg", label: "My spectator", title: "You watching my random football game", pos: "60% 62%",
    text: "You showed up to watch a totally random football game of mine, ganda din nung skyy" },
  { img: "images/photo4.jpg", label: "Not that close yet", title: "Us when we weren’t that close yet", pos: "50% 25%",
    text: "Look at us on that bench, sitting very far apart and smiling like we had no idea what was coming. few months later, I’d close that gap in a heartbeat." },
  { img: "images/photo5.jpg", label: "Matching keychains", title: "Matching keychains on our IDs", pos: "50% 60%",
    text: "Tiny keychains soper cute kaso nagsi walaan e :<<<" },
  { img: "images/photo6.jpg", label: "Buwan ng Wika", title: "Buwan ng Wika outfits", pos: "55% 50%",
    text: "cotieee usssss" }
];


const REASONS = [
  { front: "You’re patient with me", back: "I ragebait you, annoy you, and test you daily, and you’re still here. That’s either love or a very high tolerance. I’m hoping for both." },
  { front: "You stayed",             back: "Thank you for staying on the easy days and the harder ones. I never take it for granted." },
  { front: "Your laugh",             back: "Even when I’m being unnecessarily annoying, you laugh. It’s my favorite reward for my own bad jokes." },
  { front: "You can be not okay",    back: "You don’t have to pretend with me. I want to understand you, even the parts that are hard to explain." },
  { front: "Your little things",     back: "The ones you probably don’t realize I notice. I notice. I appreciate every single one." },
  { front: "My random-thoughts person", back: "Telling you about random things like what I do is my favorite part of the day. Please keep letting me." },
  { front: "Even our fights",        back: "We argue over the smallest things and we're still here still choosing us. HAHAHA." }
];

const FUTURE = [
  "More random dates",
  "More pictures together",
  "Trying new food together",
  "Conversations that last longer than we planned",
  "Ordinary days where we do absolutely nothing",
  "Saying “Remember when we did that?”"
];
const NOTE_DEFAULT = "Every one of these gets better because it’s with you.";
const NOTE_DONE    = "Everything checked off. Okay, let’s start the list over. ♥";

const $ = id => document.getElementById(id);

function spawnHeart(){
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = Math.random() > .3 ? "♥" : "❤";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
  h.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
  h.style.animationDuration = 9 + Math.random() * 8 + "s";
  $("hearts").appendChild(h);
  setTimeout(() => h.remove(), 18000);
}
setInterval(() => { if (!document.hidden) spawnHeart(); }, 1100);
for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 250);

function burst(x, y, n = 8){
  for (let i = 0; i < n; i++){
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.cssText = `position:fixed;left:${x}px;top:${y}px;bottom:auto;opacity:1;color:#9c1c33;font-size:${12 + Math.random() * 14}px;z-index:60`;
    h.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    h.style.setProperty("--rot", (Math.random() * 90 - 45) + "deg");
    h.style.animationDuration = ".9s";
    h.style.animationName = "pop";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  }
}
const style = document.createElement("style");
style.textContent = "@keyframes pop{to{transform:translate(var(--dx),-120px) rotate(var(--rot));opacity:0}}";
document.head.appendChild(style);

$("enterBtn").addEventListener("click", e => {
  burst(e.clientX, e.clientY, 12);
  $("welcome").classList.add("leaving");
  setTimeout(() => {
    $("welcome").style.display = "none";
    $("world").hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, 700);
});

const lb = $("lightbox");
let lastFocus = null;
function openPhoto(m, btn){
  lastFocus = btn;
  $("lbImg").src = m.img;
  $("lbImg").alt = m.label;
  $("lbTitle").textContent = m.title;
  $("lbText").textContent = m.text;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  $("lbClose").focus();
}
function closePhoto(){
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  if (lastFocus) lastFocus.focus();
}
MEMORIES.forEach((m, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "polaroid";
  b.style.setProperty("--r", ((i % 2 ? 1 : -1) * (1 + (i * 7 % 3))) + "deg");
  const img = document.createElement("img");
  img.className = "ph"; img.src = m.img; img.alt = m.label; img.loading = "lazy";
  img.style.objectPosition = m.pos || "center";
  img.addEventListener("error", () => img.removeAttribute("src"));
  const cap = document.createElement("span");
  cap.textContent = m.label;
  b.append(img, cap);
  b.addEventListener("click", () => openPhoto(m, b));
  $("wall").appendChild(b);
});
$("lbImg").addEventListener("error", () => $("lbImg").removeAttribute("src"));
$("lbClose").addEventListener("click", closePhoto);
lb.addEventListener("click", e => { if (e.target === lb) closePhoto(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && lb.classList.contains("open")) closePhoto(); });

let flipped = 0;
function updateCount(){
  $("cardCount").textContent = flipped === 0 ? "" :
    flipped === REASONS.length ? "That’s all of them for now, but I’m still counting. ♥" :
    `${flipped} of ${REASONS.length} found`;
}
REASONS.forEach(r => {
  const c = document.createElement("button");
  c.type = "button";
  c.className = "card";
  c.setAttribute("aria-pressed", "false");
  c.innerHTML = '<span class="in"><span class="face front"><b>♥</b></span><span class="face back"></span></span>';
  c.querySelector(".front").append(r.front);
  c.querySelector(".back").textContent = r.back;
  let seen = false;
  c.addEventListener("click", e => {
    const on = c.classList.toggle("flipped");
    c.setAttribute("aria-pressed", on);
    if (on && !seen){ seen = true; flipped++; updateCount(); burst(e.clientX, e.clientY, 5); }
  });
  $("cards").appendChild(c);
});

let doneCount = 0;
$("listNote").textContent = NOTE_DEFAULT;
FUTURE.forEach(t => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.className = "item";
  b.setAttribute("aria-pressed", "false");
  b.innerHTML = '<span class="box">✓</span><span class="txt"></span><span class="stamp">yes!</span>';
  b.querySelector(".txt").textContent = t;
  b.addEventListener("click", e => {
    const on = b.classList.toggle("done");
    b.setAttribute("aria-pressed", on);
    doneCount += on ? 1 : -1;
    if (on) burst(e.clientX, e.clientY, 7);
    $("listNote").textContent = doneCount === FUTURE.length ? NOTE_DONE : NOTE_DEFAULT;
  });
  li.appendChild(b);
  $("list").appendChild(li);
});

$("envelope").addEventListener("click", e => {
  const env = $("envelope");
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  env.setAttribute("aria-expanded", "true");
  $("envHint").textContent = "";
  burst(e.clientX, e.clientY, 14);
  setTimeout(() => {
    $("letterWrap").classList.add("show");
    setTimeout(() => $("letterWrap").scrollIntoView({ behavior: "smooth", block: "start" }), 600);
  }, 1100);
});
