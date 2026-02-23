let gameSeq=[];
let userSeq=[];

let level=0;
let started=false;
let highScore=0;

let h3=document.querySelector("h3");
let body=document.querySelector("body");
let pHighScore=document.querySelector("#highScore")

function randomNum(n){
    return Math.floor(Math.random()*n);
}

//Starting the game
document.addEventListener("keypress",function(){
    // console.log(event);
    if(event.code=="Space"){
        if(started==false){
            started=true;
            levelUp();        
        } 
    }   
})
    
//Levelling up
function levelUp(){
    // console.log("start");    
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    pHighScore.innerText="";

    let btns=["red","yellow","blue","green"];
    let randomBtn=btns[randomNum(4)];
    btn=document.querySelector(`#${randomBtn}`)
    // console.log(btn);

    btnFalsh(btn);
    gameSeq.push(randomBtn);
    // console.log(gameSeq);

}

//flashing the button both by game and user
function btnFalsh(btn){
    btn.style.backgroundColor="White";
    setTimeout(function(){
        btn.style.backgroundColor=btn.getAttribute("id");
    },250);
}

//Making buttons interactive
let allBtns=document.querySelectorAll(".box");
for(btn of allBtns){
    btn.addEventListener("click", btnPress)
}

//making the button flash and updating user sequence
function btnPress(){
    btnFalsh(this);
    userSeq.push(`${this.getAttribute("id")}`)

    // console.log("game:",gameSeq)
    // console.log("user:",userSeq)
    
    checkAns();
}

function checkAns(){
    if(gameSeq[userSeq.length-1]===userSeq[userSeq.length-1]){
        if(userSeq.length==level){
            setTimeout(levelUp,1000);
        }
        
    }else{
        h3.innerHTML=`Incorrect your score was <b>${level-1}</b?<br><p>Press Space to restart.<p>`;
        if(level-1>highScore){
            highScore=level-1;
        }
        pHighScore.innerText=`Highest Score: ${highScore}`;

        body.style.backgroundColor="red";
        setTimeout(function(){
            body.style.backgroundColor="white";
        },250)

        reset();
    }
}

function reset(){
    level=0;
    gameSeq=[];
    started=false;    
}