let score = 0;

function showEidMessage(){
    document.getElementById("message").innerHTML =
        "Eid Mubarak! Ilaahay ha naga aqbalo cibaadada dhammaanteen.";

    playGame();   // marka la riixo hambalyo, ciyaarta ha bilaabato
}

function changeBackground(){
    document.body.style.backgroundColor = "#d9ffd9";
}

// ===== Barnaamijka abaal-marinta =====
function playGame(){

    let prizes = [
        "🎁 Waxaad ku guuleysatay hadiyad yar!",
        "🏆 Hambalyo! Waxaad ku guuleysatay abaal-marin weyn!",
        "🎉 Waad guuleysatay – Eid Gift!",
        "😢 Nasiib darro, mar kale isku day."
    ];

    let randomNumber = Math.floor(Math.random() * prizes.length);

    let result = prizes[randomNumber];

    if(result !== "😢 Nasiib darro, mar kale isku day."){
        score++;
    }

    document.getElementById("reward").innerHTML =
        result + "<br>Guulahaaga: " + score;
}