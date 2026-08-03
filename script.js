let selectedAnswer = null;


// =======================
// AVVIO VIAGGIO
// =======================

document.getElementById("startBtn").onclick = function(){

    document.getElementById("startScreen")
    .classList.add("hidden");

    document.getElementById("gameScreen")
    .classList.remove("hidden");

};



// =======================
// DATA PONEGLYPH
// =======================

const startDate = new Date(2026, 7, 7);

const today = new Date();

const difference = Math.floor(
    (today - startDate) / (1000 * 60 * 60 * 24)
);


let todayKey = null;


if(difference >= 0 && difference <= 11){

    let day = 7 + difference;

    todayKey = "08-" + String(day).padStart(2,"0");

}



const questionData = questions[todayKey];





// =======================
// DATI SALVATI
// =======================

let score =
Number(localStorage.getItem("score")) || 0;


let streak =
Number(localStorage.getItem("streak")) || 0;


let solved =
Number(localStorage.getItem("solved")) || 0;



let completed =
localStorage.getItem("completed_" + todayKey);





// =======================
// GRADO
// =======================

function getRank(){


let rank="Recluta";


if(solved>=3)
rank="Pirata";


if(solved>=6)
rank="Supernova";


if(solved>=9)
rank="Imperatore";


if(solved>=12)
rank="Re dei Pirati";


return rank;

}





// =======================
// STATISTICHE
// =======================

function updateStats(){


document.getElementById("score").innerText =
score;


document.getElementById("streak").innerText =
streak;


document.getElementById("rank").innerText =
getRank();



let percent =
(solved / 12) * 100;



document.getElementById("progressFill")
.style.width =
percent + "%";



document.getElementById("progressText")
.innerText =
solved + " / 12";


}



updateStats();





// =======================
// DATA
// =======================

document.getElementById("todayDate").innerText =

today.toLocaleDateString(
"it-IT",
{
day:"numeric",
month:"long",
year:"numeric"
}
);







// =======================
// CARICA DOMANDA
// =======================

function loadQuestion(){


if(!questionData){


document.getElementById("questionText")
.innerHTML =
"🏴‍☠️ Nessun Poneglyph disponibile oggi.";


document.getElementById("submitBtn")
.style.display="none";


return;

}



document.getElementById("questionTitle")
.innerText =
questionData.title;



document.getElementById("questionText")
.innerText =
questionData.question;




const box =
document.getElementById("answers");


box.innerHTML="";



questionData.answers.forEach(
(answer,index)=>{


let div =
document.createElement("div");


div.className="answer";


div.innerText =
answer;



div.onclick=function(){


if(completed)
return;



document.querySelectorAll(".answer")
.forEach(a =>
a.classList.remove("selected")
);



div.classList.add("selected");


selectedAnswer=index;


};



box.appendChild(div);


});




if(completed){


document.getElementById("questionText")
.innerHTML +=

"<br><br>✅ Questo Poneglyph è già stato decifrato oggi.";


document.getElementById("submitBtn")
.style.display="none";


}


}



loadQuestion();







// =======================
// CONTROLLO RISPOSTA
// =======================

document.getElementById("submitBtn")
.onclick=function(){



if(selectedAnswer===null){


alert("Scegli una risposta!");

return;


}





const resultBox =
document.getElementById("resultBox");


resultBox.classList.remove("hidden");






if(selectedAnswer === questionData.correct){


document.getElementById("resultTitle")
.innerText =
"✅ Poneglyph decifrato!";


document.getElementById("resultText")
.innerText =
"+1 Punto";


score++;

streak++;

solved++;


}

else{


document.getElementById("resultTitle")
.innerText =
"❌ Decifrazione fallita";


document.getElementById("resultText")
.innerText =

"La risposta corretta era: "

+

questionData.answers[questionData.correct];


streak=0;


}




document.getElementById("explanation")
.innerText =
questionData.explanation;




localStorage.setItem(
"score",
score
);


localStorage.setItem(
"streak",
streak
);


localStorage.setItem(
"solved",
solved
);



localStorage.setItem(
"completed_" + todayKey,
"true"
);



completed=true;



updateStats();



document.getElementById("submitBtn")
.style.display="none";





// =======================
// FINALE
// =======================


if(solved >= 12){


setTimeout(function(){


document.getElementById("resultBox")
.innerHTML = `


<h2>
🏆 VIAGGIO COMPLETATO
</h2>


<p>
Hai decifrato tutti i Poneglyph.
</p>


<p>
🗿 Poneglyph trovati:
${solved}/12
</p>


<h2>
👑 ${getRank()}
</h2>


<p>
La verità del mondo è stata rivelata.
</p>


`;


},1200);



}



};