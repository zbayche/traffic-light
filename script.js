const rouge = document.getElementById("rouge");
const orange = document.getElementById("orange");
const vert = document.getElementById("vert");
const timeDisplay = document.getElementById("time");

//durée des feux
const durees = {
    rouge:30,
    vert:45,
    orange:2
};

let etat = "rouge";
let tempsRestant = durees[etat];
let interval;

function activerFeu(couleur){
    //réinitiliser toutes les lampes
    rouge.classList.remove('active');
    orange.classList.remove('active');
    vert.classList.remove('active');

    //activer celle demandée
    if(couleur === "rouge") rouge.classList.add("active");
    else if(couleur === "orange") orange.classList.add("active");
    else if(couleur === "vert") vert.classList.add("active");
}

function cycleFeux(){
    activerFeu(etat);
    tempsRestant = durees[etat];
    timeDisplay.textContent = tempsRestant;

    clearInterval(interval);

    interval = setInterval(()=>{
        tempsRestant--;
        timeDisplay.textContent = tempsRestant;

        if(tempsRestant <= 0){
            clearInterval(interval);
            if(etat === "rouge") etat = "vert";
            else if(etat === "vert") etat = "orange";
            else etat = "rouge";

            cycleFeux();
        }
    }, 1000);
}

//lancer le pe premier cycle
cycleFeux();