const message =
"just a few words for someone who means a lot to me. happy reading, birthday boy.";

let i = 0;

function typeWriter(){

    if(i < message.length){

        document.getElementById("typing").innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter, 50);
    }
}

typeWriter();

function openLetter(){

    document.getElementById("letter").style.display = "flex";

    const music =
        document.getElementById("bgMusic");

    music.play();
}

function closeLetter(){
    document.getElementById("letter").style.display = "none";
}

function startExperience(){

    document
        .getElementById("startScreen")
        .style.display = "none";

    const music =
        document.getElementById("bgMusic");

    music.play();
}

/* PARTICLES KUCING & RAKUN */

function createParticle(){

    const particle = document.createElement("img");

    particle.classList.add("particle");

    const icons = [
        "images/kucing.png",
        "images/rakun.png"
    ];

    particle.src =
        icons[Math.floor(Math.random() * icons.length)];

    particle.style.left =
        Math.random() * 100 + "vw";

    const size =
        Math.random() * 30 + 40;

    particle.style.width =
        size + "px";

    particle.style.height =
        size + "px";

    particle.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    particle.style.opacity =
        Math.random() * 0.4 + 0.6;

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 10000);
}

setInterval(createParticle, 400);