let gameSeq=[];
let userSeq=[];

let btns = ["upperleft","upperright","lowerleft","lowerright"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;
        levelup();
    }
});

function levelup(){
    userSeq=[];
    level++;
    console.log("level up",level);
    h2.innerText=`Level ${level}`;

    let randIdx =Math.floor(Math.random()*3.9);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    btnflash(randbtn);
}

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function gflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },250);
}

function checkans(idx){
    console.log(`${userSeq.length} == ${gameSeq.length}`)
    if(userSeq[idx] === gameSeq[idx]){

        if(userSeq.length == gameSeq.length){
            console.log("calling level up");
            setTimeout(levelup,250);
            console.log("event ends");

        }
    }else{
        h2.innerHTML=`Game Over! Your score was <b> ${level}</b> <br> press any key to restat`;
        started=false;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        gameSeq=[];
        userSeq=[];
        level=0;
    }

}

function btnPress(){
    let btn=(this);
    gflash(btn);
    
    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);

    checkans(userSeq.length - 1);
}

let allBtn = document.querySelectorAll(".box");
for(box of allBtn){
    box.addEventListener("click",btnPress);

}