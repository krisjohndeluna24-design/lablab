/* ========================== */
/* ELEMENTS */
/* ========================== */


const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const message = document.getElementById("message");


const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");


const loveGif = document.getElementById("loveGif");

const secondGif = document.getElementById("secondGif");


const loveLetter = document.getElementById("loveLetter");





/* ========================== */
/* BACKGROUND MUSIC */
/* ========================== */


musicBtn.addEventListener("click",()=>{


    if(music.paused){


        music.play();


        musicBtn.innerHTML =
        "⏸ Pause Music";


    }else{


        music.pause();


        musicBtn.innerHTML =
        "🎵 Play Music";


    }


});







/* ========================== */
/* FLOATING HEARTS */
/* ========================== */


function createHeart(){


    const heart =
    document.createElement("div");



    heart.className="heart";



    const heartList=[

        "❤️",

        "💖",

        "💕",

        "💗",

        "💝",

        "💘"

    ];



    heart.innerHTML =
    heartList[
        Math.floor(
            Math.random()*heartList.length
        )
    ];



    heart.style.left =
    Math.random()*100+"vw";



    heart.style.fontSize =
    (15+Math.random()*25)+"px";



    heart.style.animationDuration =
    (4+Math.random()*4)+"s";



    document.body.appendChild(heart);




    setTimeout(()=>{


        heart.remove();


    },8000);


}





// Create hearts continuously

setInterval(createHeart,300);







/* ========================== */
/* SPARKLES */
/* ========================== */


function createSparkle(){


    const sparkle =
    document.createElement("div");



    sparkle.className="sparkle";



    sparkle.style.left =
    Math.random()*100+"vw";



    sparkle.style.top =
    Math.random()*100+"vh";



    document.body.appendChild(sparkle);



    setTimeout(()=>{


        sparkle.remove();


    },2000);



}




setInterval(createSparkle,250);







/* ========================== */
/* WELCOME EFFECT */
/* ========================== */


for(let i=0;i<25;i++){


    setTimeout(()=>{


        createHeart();


    },i*180);


}




window.addEventListener("load",()=>{


    document.body.style.opacity="0";


    document.body.style.transition=
    "opacity 1s";



    setTimeout(()=>{


        document.body.style.opacity="1";


    },100);


});


/* ========================== */
/* FUNNY NO BUTTON TEXTS */
/* ========================== */


const funnyTexts=[


    "NO 😅",

    "Ayaw chuy 😂",

    "SURE KA? 😜",

    "FINAL? 🤭",

    "TARONG BA ❤️",

    "AYAW MO SAKIN? 💔",

    "Mia nimo tuk-on 🏃",

    "YES nalang 😆",

    "Never 😝",

    "Click YES 💖"


];







/* ========================== */
/* SMOOTH ESCAPING NO BUTTON */
/* ========================== */


noBtn.addEventListener("mouseenter",()=>{


    const buttonArea =
    document.querySelector(".buttons");



    const maxX =
    buttonArea.clientWidth -
    noBtn.offsetWidth;



    const maxY =
    buttonArea.clientHeight -
    noBtn.offsetHeight;



    const randomX =
    Math.random()*maxX;



    const randomY =
    Math.random()*maxY;



    noBtn.style.left =
    randomX+"px";



    noBtn.style.top =
    randomY+"px";



    noBtn.innerHTML =
    funnyTexts[
        Math.floor(
            Math.random()*funnyTexts.length
        )
    ];



    // Shake animation

    noBtn.classList.remove("shake");


    void noBtn.offsetWidth;


    noBtn.classList.add("shake");


});








/* ========================== */
/* YES BUTTON */
/* ========================== */


yesBtn.addEventListener("click",()=>{



    // Change background

    document.body.style.background =
    "linear-gradient(135deg,#ff4d6d,#ff85a2,#ffb6c1)";





    // Change first GIF

    loveGif.src =
    "asset/yes.gif";





    // Show second GIF only after YES

    if(secondGif){


        secondGif.src =
        "asset/yes.gif";


    }







    // Reveal Love Letter Section

    loveLetter.classList.remove("hidden");







    // Romantic message


    message.innerHTML = `


    <h2>

    🥹 Daan ko lagi! Lab jud ko nimo! ❤️

    </h2>


    <br>


    <p>


    Thank you sa pag-click ug YES. 😆💕


    <br><br>


    I pray for your success bisan sige kag pangaway nako. 😂


    <br><br>


    Amping pirmi.

    Kaon sakto.

    Ayaw sigeg puyat.


    <br><br>


    🌹 Lablab yarn sha.

    Mwahhh! 💕

    </p>


    `;







    // Heart explosion


    for(let i=0;i<120;i++){


        setTimeout(()=>{


            createHeart();


        },i*20);


    }







    // Change YES button


    yesBtn.innerHTML =

    "❤️ Bigaaaa Yieee ❤️";



    yesBtn.disabled=true;



    yesBtn.style.transform =
    "scale(1.1)";







    // Hide NO button


    noBtn.style.display="none";








    // Scroll to love letter


    setTimeout(()=>{


        loveLetter.scrollIntoView({


            behavior:"smooth"


        });


    },1000);



});


/* ========================== */
/* CONFETTI EFFECT */
/* ========================== */


function createConfetti(){


    const confetti =
    document.createElement("div");



    const emojis=[

        "💖",
        "✨",
        "🌸",
        "🎉",
        "❤️",
        "💕"

    ];



    confetti.innerHTML =
    emojis[
        Math.floor(
            Math.random()*emojis.length
        )
    ];



    confetti.style.position="fixed";

    confetti.style.top="-20px";

    confetti.style.left =
    Math.random()*100+"vw";



    confetti.style.fontSize =
    (15+Math.random()*25)+"px";



    confetti.style.zIndex="9999";



    confetti.style.animation =
    "confettiFall 4s linear forwards";



    document.body.appendChild(confetti);



    setTimeout(()=>{


        confetti.remove();


    },4000);


}







/* ========================== */
/* CONFETTI ANIMATION STYLE */
/* ========================== */


const confettiStyle =
document.createElement("style");



confettiStyle.innerHTML = `


@keyframes confettiFall{


0%{

transform:
translateY(0)
rotate(0deg);

opacity:1;

}


100%{

transform:
translateY(110vh)
rotate(720deg);

opacity:0;

}


}


`;



document.head.appendChild(confettiStyle);








/* ========================== */
/* YES CLICK CELEBRATION */
/* ========================== */


function celebrate(){


    for(let i=0;i<80;i++){


        setTimeout(()=>{


            createConfetti();


        },i*30);


    }


}







// Run celebration when YES is clicked

yesBtn.addEventListener("click",()=>{


    celebrate();


});








/* ========================== */
/* TYPING EFFECT FOR MESSAGE */
/* ========================== */


function typeText(element,text,speed=40){


    element.innerHTML="";


    let index=0;



    function typing(){


        if(index < text.length){


            element.innerHTML +=
            text.charAt(index);



            index++;


            setTimeout(
                typing,
                speed
            );


        }


    }



    typing();


}







/* ========================== */
/* LOVE MESSAGE TYPING AFTER YES */
/* ========================== */


yesBtn.addEventListener("click",()=>{


    const text = `

🥹 Daan ko lagi! Lab jud ko nimo! ❤️


Yes yarn HAHAHH. 💕


Amping kas manila haa basta kay promise me
na imong i achive tanan nimo na gusto goal!


🌹 Lablab yarn sha.

Mwahhh! 💖

`;



    setTimeout(()=>{


        typeText(
            message,
            text,
            35
        );


    },500);



});







/* ========================== */
/* IMAGE POP EFFECT */
/* ========================== */


yesBtn.addEventListener("click",()=>{


    loveGif.style.animation =
    "pop .6s ease";



    if(secondGif){


        secondGif.style.animation =
        "pop .6s ease";


    }


});







const popStyle =
document.createElement("style");



popStyle.innerHTML=`


@keyframes pop{


0%{

transform:
scale(.5);

opacity:0;

}


70%{

transform:
scale(1.2);

}


100%{

transform:
scale(1);

opacity:1;

}


}


`;



document.head.appendChild(popStyle);








/* ========================== */
/* OPTIONAL RIGHT CLICK BLOCK */
/* ========================== */


// document.addEventListener("contextmenu",(e)=>{

//     e.preventDefault();

// });

yesBtn.addEventListener("click",()=>{


    // AUTO PLAY MUSIC AFTER YES

    if (music) {

        music.play()
        .then(() => {

            musicBtn.innerHTML = "⏸ Pause Music";

        })
        .catch(error => {

            console.log("Music autoplay blocked:", error);

        });

    }



    // Change background

    document.body.style.background =
    "linear-gradient(135deg,#ff4d6d,#ff85a2,#ffb6c1)";



    // Your GIF change here

    loveGif.src =
    "asset/yes.gif";



    // Show love letter

    loveLetter.classList.remove("hidden");


});