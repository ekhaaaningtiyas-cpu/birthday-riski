// ===============================
// BIRTHDAY WEBSITE - PART 3A
// ===============================

// Element
const opening = document.getElementById("opening");
const main = document.getElementById("main");
const openBtn = document.getElementById("openBtn");
const music = document.getElementById("music");
const stars = document.getElementById("stars");
const days = document.getElementById("days");

// ===============================
// BUKA WEBSITE
// ===============================

openBtn.addEventListener("click", () => {

    opening.style.display = "none";

    main.style.display = "block";

    music.play().catch(() => {});

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===============================
// HITUNG LAMA KENAL
// ===============================

const firstMeet = new Date("2021-07-25");

function updateCounter(){

    const today = new Date();

    const diff = today - firstMeet;

    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    days.innerHTML = totalDays + " Hari";

}

updateCounter();

// ===============================
// BINTANG
// ===============================

function createStar(){

    const star = document.createElement("div");

    const size = Math.random() * 3 + 1;

    star.style.position = "absolute";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.borderRadius = "50%";
    star.style.background = "white";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * window.innerHeight + "px";

    star.style.opacity = Math.random();

    stars.appendChild(star);

}

for(let i=0;i<250;i++){

    createStar();

}

// ===============================
// HATI BERTERBANGAN
// ===============================

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,700);

// ===============================
// SCROLL ANIMATION
// ===============================

const cards = document.querySelectorAll(".card");

function revealCards(){

    cards.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            card.style.opacity = 1;

            card.style.transform = "translateY(0)";

        }

    });

}

cards.forEach(card=>{

    card.style.opacity = 0;

    card.style.transform = "translateY(70px)";

    card.style.transition = ".8s";

});

window.addEventListener("scroll", revealCards);

revealCards();
// ===============================
// PART 3B
// Galeri + Surat + Ending
// ===============================

// ===============================
// LIGHTBOX FOTO
// ===============================

const images = document.querySelectorAll(".photos img");

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = `
    <span id="closeLightbox">&times;</span>
    <img id="lightboxImg">
`;

document.body.appendChild(lightbox);

const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=img.src;

    });

});

closeLightbox.onclick=()=>{

    lightbox.style.display="none";

}

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

}

// ===============================
// STYLE LIGHTBOX
// ===============================

const style=document.createElement("style");

style.innerHTML=`

#lightbox{

position:fixed;

left:0;

top:0;

width:100%;

height:100%;

display:none;

justify-content:center;

align-items:center;

background:rgba(0,0,0,.95);

z-index:99999;

}

#lightbox img{

max-width:90%;

max-height:90%;

border-radius:15px;

box-shadow:0 0 40px rgba(255,255,255,.25);

animation:zoom .4s;

}

#closeLightbox{

position:absolute;

top:25px;

right:35px;

font-size:45px;

cursor:pointer;

color:white;

}

@keyframes zoom{

from{

transform:scale(.6);

opacity:0;

}

to{

transform:scale(1);

opacity:1;

}

}

`;

document.head.appendChild(style);

// ===============================
// SURAT EFEK MENGETIK
// ===============================

const letter = `

Happy Birthday, Riski ❤️

Hari ini, tepat di tanggal 25 Juli,
aku hanya ingin mengucapkan
selamat ulang tahun.

Terima kasih...

karena pernah hadir
dalam hidupku.

Terima kasih
untuk semua tawa,
cerita,
perhatian,
dan kenangan
yang pernah kita buat bersama.

Aku tahu...

tidak semua cerita
berakhir seperti yang kita harapkan.

Kita pernah saling mencintai.

Kita juga pernah
saling menyakiti.

Namun...

aku tidak pernah menyesal
pernah mengenalmu.

Semoga
di umurmu yang baru,

kamu selalu bahagia.

Semoga semua impianmu
menjadi nyata.

Dan semoga...

orang yang nanti
menemanimu,

mampu mencintaimu
lebih baik.

Terima kasih
karena pernah
menjadi rumah.

— Eka ❤️

`;

const typing=document.getElementById("typing");

let index=0;

function typeLetter(){

if(index<letter.length){

typing.innerHTML+=letter.charAt(index);

index++;

setTimeout(typeLetter,35);

}

}

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

if(index===0){

typeLetter();

}

}

});

});

observer.observe(document.querySelector(".letter"));

// ===============================
// PARALLAX
// ===============================

window.addEventListener("scroll",()=>{

const scroll=window.pageYOffset;

document.body.style.backgroundPositionY=

scroll*.2+"px";

});

// ===============================
// HERO FADE
// ===============================

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

hero.style.opacity=1-window.scrollY/500;

});

// ===============================
// FOTO BERGERAK
// ===============================

images.forEach((img,i)=>{

img.style.animation=

`floatPhoto ${4+i%3}s ease-in-out infinite`;

});

const photoStyle=document.createElement("style");

photoStyle.innerHTML=`

@keyframes floatPhoto{

0%{

transform:translateY(0);

}

50%{

transform:translateY(-10px);

}

100%{

transform:translateY(0);

}

}

`;

document.head.appendChild(photoStyle);
// ======================================
// PART 3C
// Firework + Ending + Music Fade
// ======================================

// Tombol terakhir
const lastBtn = document.getElementById("last");
const lastMessage = document.getElementById("lastMessage");

// ===========================
// FIREWORK
// ===========================

function firework(){

    for(let i=0;i<40;i++){

        const spark=document.createElement("div");

        spark.className="spark";

        spark.style.left=Math.random()*window.innerWidth+"px";

        spark.style.top=Math.random()*window.innerHeight+"px";

        spark.style.background=
        `hsl(${Math.random()*360},100%,70%)`;

        document.body.appendChild(spark);

        setTimeout(()=>{

            spark.remove();

        },1500);

    }

}

const fireStyle=document.createElement("style");

fireStyle.innerHTML=`

.spark{

position:fixed;

width:8px;

height:8px;

border-radius:50%;

animation:explode 1.5s linear forwards;

z-index:99999;

}

@keyframes explode{

0%{

transform:scale(1);

opacity:1;

}

100%{

transform:
translate(
${Math.random()*500-250}px,
${Math.random()*500-250}px
)
scale(.2);

opacity:0;

}

}

`;

document.head.appendChild(fireStyle);

// ===========================
// Firework saat Ending terlihat
// ===========================

const ending=document.querySelector(".ending");

const endingObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

firework();

setInterval(firework,2500);

}

});

});

endingObserver.observe(ending);

// ===========================
// Tombol Terakhir
// ===========================

lastBtn.addEventListener("click",()=>{

// Musik mengecil perlahan
let volume=music.volume;

const fade=setInterval(()=>{

if(volume>0){

volume-=0.02;

music.volume=volume;

}else{

clearInterval(fade);

music.pause();

}

},100);

// Tampilkan layar terakhir
lastMessage.style.display="flex";

document.body.style.overflow="hidden";

});

// ===========================
// Efek Bintang Berkedip
// ===========================

const allStars=document.querySelectorAll("#stars div");

setInterval(()=>{

allStars.forEach(star=>{

star.style.opacity=Math.random();

});

},800);

// ===========================
// Scroll Halus
// ===========================

window.addEventListener("load",()=>{

window.scrollTo(0,0);

});

// ===========================
// Console Message ❤️
// ===========================

console.log(`
Happy Birthday Riski ❤️

Semoga kamu selalu bahagia.

Website ini dibuat
dengan penuh kenangan.

— Eka
`);