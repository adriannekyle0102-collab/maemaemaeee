/* ==========================================
   🔓 UNLOCK SYSTEM
========================================== */

function unlock() {

    const password = document.getElementById("password").value.trim();
    const wrongPassword = document.getElementById("wrongPassword");
    const lockScreen = document.getElementById("lockScreen");
    const mainContent = document.getElementById("mainContent");

    // June 29, 2012
    const correctPassword = "06292012";

    if (password === correctPassword) {

        wrongPassword.style.color = "#ff4f93";
        wrongPassword.textContent = "💕 Welcome, Birthday Girl! 💕";

        setTimeout(() => {

            lockScreen.style.opacity = "0";
            lockScreen.style.transition = "0.8s";

            setTimeout(() => {

                lockScreen.style.display = "none";
                mainContent.style.display = "block";
                
                confettiBurst();

                document.body.scrollTop = 0;
                document.documentElement.scrollTop = 0;

                mainContent.animate([
                    {
                        opacity:0,
                        transform:"translateY(40px)"
                    },
                    {
                        opacity:1,
                        transform:"translateY(0)"
                    }
                ],{
                    duration:800,
                    easing:"ease-out",
                    fill:"forwards"
                });

            },800);

        },700);

    } else {

        wrongPassword.style.color = "#ff2f55";
        wrongPassword.textContent = "❌ That's not your birthday. Try again!";

        const input = document.getElementById("password");

        input.animate([
            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(0)"}
        ],{
            duration:400
        });

        input.value = "";
        input.focus();

    }

}

/* ==========================================
   PRESS ENTER TO UNLOCK
========================================== */

document.getElementById("password").addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        unlock();

    }

});
/* ==========================================
   🎂 BIRTHDAY CAKE
========================================== */

const blowButton = document.getElementById("blowButton");
const flame = document.getElementById("flame");
const cakeMessage = document.getElementById("cakeMessage");

let candleBlown = false;

blowButton.addEventListener("click", () => {

    if(candleBlown) return;

    candleBlown = true;

    /* Extinguish the flame */

    flame.animate([
        {
            opacity:1,
            transform:"translateX(-50%) rotate(45deg) scale(1)"
        },
        {
            opacity:0,
            transform:"translateX(-50%) rotate(45deg) scale(0)"
        }
    ],{
        duration:600,
        fill:"forwards"
    });

    setTimeout(()=>{

        flame.style.display = "none";

    },550);

    /* Disable button */

    blowButton.disabled = true;
    blowButton.textContent = "🎉 Wish Made!";
    
    confettiCannons();

    /* Birthday Message */

    setTimeout(()=>{

        cakeMessage.innerHTML = `
        🎂 Happy Birthday, My Love! ❤️<br><br>
        I hope every wish you made today comes true.
        Thank you for bringing so much happiness into my life.
        You deserve all the love, joy, and blessings in the world.
        I'm always proud of you. 💕
        `;

    },700);

    /* Floating Hearts */

    for(let i=0;i<30;i++){

        createCakeHeart();

    }

});

/* ==========================================
   FLOATING HEARTS
========================================== */

function createCakeHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "🩷";

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random()*20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    const animation = heart.animate([

        {
            transform:"translateY(0) rotate(0deg)",
            opacity:1
        },

        {
            transform:`translateY(-${window.innerHeight+200}px)
                       rotate(${Math.random()*360}deg)`,
            opacity:0
        }

    ],{

        duration:3000 + Math.random()*2000,
        easing:"ease-out"

    });

    animation.onfinish = ()=>{

        heart.remove();

    };

}
/* ==========================================
   💌 ENVELOPE & LETTER
========================================== */

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

let letterOpened = false;

envelope.addEventListener("click", function(){

    if(letterOpened) return;

    letterOpened = true;

    /* Open Envelope */

    envelope.classList.add("open");

    envelope.style.pointerEvents = "none";

    /* Small delay before showing letter */

    setTimeout(()=>{

        letter.style.display = "block";

        letter.animate([

            {
                opacity:0,
                transform:"translateY(60px) scale(.9)"
            },

            {
                opacity:1,
                transform:"translateY(0) scale(1)"
            }

        ],{

            duration:900,
            easing:"ease-out",
            fill:"forwards"

        });

        /* Scroll smoothly to the letter */

        letter.scrollIntoView({

            behavior:"smooth",
            block:"start"

        });

    },600);

});

/* ==========================================
   LETTER HOVER EFFECT
========================================== */

letter.addEventListener("mouseenter",()=>{

    letter.style.transform = "scale(1.01)";
    letter.style.transition = ".3s";

});

letter.addEventListener("mouseleave",()=>{

    letter.style.transform = "scale(1)";

});

/* ==========================================
   LITTLE HEART POP WHEN OPENED
========================================== */

function envelopeHeartBurst(){

    for(let i=0;i<15;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        const rect=envelope.getBoundingClientRect();

        heart.style.left=(rect.left+rect.width/2)+"px";
        heart.style.top=(rect.top+rect.height/2)+"px";

        heart.style.fontSize=(18+Math.random()*15)+"px";

        heart.style.pointerEvents="none";

        heart.style.zIndex="9999";

        document.body.appendChild(heart);

        heart.animate([

            {

                transform:"translate(0,0) scale(1)",

                opacity:1

            },

            {

                transform:`
                    translate(
                        ${(Math.random()-0.5)*300}px,
                        ${-Math.random()*250}px
                    )
                    scale(1.8)
                `,

                opacity:0

            }

        ],{

            duration:1200,

            easing:"ease-out"

        }).onfinish=()=>heart.remove();

    }

}

/* Trigger heart burst */

envelope.addEventListener("click",()=>{

    envelopeHeartBurst();

});
/* ==========================================
   ⬆ GO BACK TO TOP
========================================== */

const backTop = document.getElementById("backTop");

backTop.addEventListener("click", function(){

    // Smoothly scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Optional little animation on the button
    backTop.animate([
        {
            transform: "scale(1)"
        },
        {
            transform: "scale(.9)"
        },
        {
            transform: "scale(1.1)"
        },
        {
            transform: "scale(1)"
        }
    ],{
        duration:400,
        easing:"ease-out"
    });

});

/* ==========================================
   SHOW/HIDE BUTTON (OPTIONAL)
========================================== */

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        backTop.style.opacity = "1";
        backTop.style.pointerEvents = "auto";

    }else{

        backTop.style.opacity = ".7";

    }

});
/* ==========================================
   📸 PHOTO GALLERY
========================================== */

const galleryImages = document.querySelectorAll(".galleryGrid img");

/* Create Lightbox */

const lightbox = document.createElement("div");
lightbox.id = "lightbox";

lightbox.style.position = "fixed";
lightbox.style.left = "0";
lightbox.style.top = "0";
lightbox.style.width = "100%";
lightbox.style.height = "100%";
lightbox.style.background = "rgba(255,192,203,.85)";
lightbox.style.backdropFilter = "blur(10px)";
lightbox.style.display = "none";
lightbox.style.justifyContent = "center";
lightbox.style.alignItems = "center";
lightbox.style.zIndex = "99999";
lightbox.style.cursor = "pointer";

const lightboxImg = document.createElement("img");

lightboxImg.style.maxWidth = "85%";
lightboxImg.style.maxHeight = "85%";
lightboxImg.style.borderRadius = "25px";
lightboxImg.style.border = "8px solid white";
lightboxImg.style.boxShadow =
"0 20px 40px rgba(255,105,180,.35)";

lightbox.appendChild(lightboxImg);

document.body.appendChild(lightbox);

/* ==========================================
   CLICK IMAGE
========================================== */

galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        /* Animation */

        image.animate([

            {

                transform:"scale(1)"

            },

            {

                transform:"scale(1.12) rotate(3deg)"

            },

            {

                transform:"scale(1)"

            }

        ],{

            duration:500,

            easing:"ease"

        });

        /* Open Lightbox */

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

        lightbox.animate([

            {

                opacity:0

            },

            {

                opacity:1

            }

        ],{

            duration:300,

            fill:"forwards"

        });

        createGalleryHearts();

    });

});

/* ==========================================
   CLOSE LIGHTBOX
========================================== */

lightbox.addEventListener("click",()=>{

    lightbox.animate([

        {

            opacity:1

        },

        {

            opacity:0

        }

    ],{

        duration:250,

        fill:"forwards"

    });

    setTimeout(()=>{

        lightbox.style.display = "none";

    },250);

});

/* ESC KEY */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.style.display="none";

    }

});

/* ==========================================
   HEART EFFECT
========================================== */

function createGalleryHearts(){

    for(let i=0;i<18;i++){

        const heart=document.createElement("div");

        heart.innerHTML="🩷";

        heart.style.position="fixed";

        heart.style.left=Math.random()*window.innerWidth+"px";

        heart.style.top=(window.innerHeight/2)+"px";

        heart.style.fontSize=(18+Math.random()*18)+"px";

        heart.style.pointerEvents="none";

        heart.style.zIndex="100000";

        document.body.appendChild(heart);

        heart.animate([

            {

                transform:"translateY(0) scale(1)",

                opacity:1

            },

            {

                transform:`
                translate(
                ${(Math.random()-0.5)*300}px,
                ${-Math.random()*300}px)
                scale(1.8)
                `,

                opacity:0

            }

        ],{

            duration:1500,

            easing:"ease-out"

        }).onfinish=()=>{

            heart.remove();

        };

    }

}

/* ==========================================
js-scroll
Smooth Scroll Reveal (Recommended)
========================================== */

const revealItems = document.querySelectorAll(`
.hero,
.cakeSection,
.reasons,
.letterSection,
.gallery,
.ending,
.reason,
.galleryGrid img
`);

revealItems.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";
    item.style.transition =
        "opacity .8s ease, transform .8s ease";

});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.15
});

revealItems.forEach(item => {

    revealObserver.observe(item);

});

/* ==========================================
js-confetti
Pink Confetti Celebration
========================================== */

/* Confetti Colors */

const confettiColors = [
    "#ff4f93",
    "#ff73b3",
    "#ff9cc8",
    "#ffc2dc",
    "#ffd8eb",
    "#ffffff"
];

/* Create One Confetti */

function createConfetti(x = window.innerWidth / 2){

    const confetti = document.createElement("div");

    document.body.appendChild(confetti);

    confetti.style.position = "fixed";
    confetti.style.left = x + "px";
    confetti.style.top = "-20px";
    confetti.style.width = (6 + Math.random()*8) + "px";
    confetti.style.height = (10 + Math.random()*12) + "px";
    confetti.style.background =
        confettiColors[Math.floor(Math.random()*confettiColors.length)];

    confetti.style.borderRadius =
        Math.random() > .5 ? "50%" : "3px";

    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "999999";

    const endX = (Math.random() - 0.5) * 600;
    const endY = window.innerHeight + 150;
    const rotation = Math.random() * 1080;

    confetti.animate([

        {
            transform: "translate(0,0) rotate(0deg)",
            opacity:1
        },

        {
            transform:`translate(${endX}px,${endY}px)
                      rotate(${rotation}deg)`,
            opacity:0.95
        }

    ],{

        duration:3000 + Math.random()*2000,
        easing:"cubic-bezier(.15,.8,.3,1)",
        fill:"forwards"

    }).onfinish=()=>{

        confetti.remove();

    };

}

/* Burst Effect */

function confettiBurst(count = 120){

    for(let i=0;i<count;i++){

        setTimeout(()=>{

            createConfetti(
                Math.random()*window.innerWidth
            );

        },i*12);

    }

}

/* Left & Right Cannons */

function confettiCannons(){

    for(let i=0;i<70;i++){

        setTimeout(()=>{

            createConfetti(0);
            createConfetti(window.innerWidth);

        },i*10);

    }

}

/* ==========================================
ENDING CONFETTI
========================================== */

const ending = document.querySelector(".ending");

const endingObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            confettiBurst(180);

            endingObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.6
});

endingObserver.observe(ending);