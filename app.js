let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#User-score");
const compScorePara=document.querySelector("#Comp-score");
const Reset=document.querySelector("#Reset");

const draw = () =>{
    msg.innerText="It was a draw!"
    msg.style.backgroundColor="#081b31" ;
}

const compPlay = () =>{
    let choose=["Rock","Paper","Scissors"];
    let randomInt=Math.floor(Math.random()*3);
    return choose[randomInt];
}

const winStatement = (winUser,userChoice,compChoice) => {
    if(winUser){
        userScore++;
        msg.innerText=`Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userScorePara.innerText=userScore;

    }
    else{
        compScore++;
        msg.innerText=`${compChoice} beats your ${userChoice}  `;
        msg.style.backgroundColor="red";
        compScorePara.innerText=compScore;
    }
}

const play = (userChoice) =>{
    let compChoice=compPlay();
    console.log("the computer choice is ",compChoice);
    console.log("The user choice is ",userChoice);

    if(userChoice===compChoice){
        draw();
    }
    else{
        let winUser=true;
        if(userChoice==="Paper"){
            winUser=compChoice==="Rock"?true:false;
        }
        else if(userChoice==="Rock"){
                winUser=compChoice==="Paper"?false:true;
        }
        else{
            winUser=compChoice==="Rock"?false:true;
        }
        winStatement(winUser,userChoice,compChoice);
    }

}

choices.forEach((choice)=>{
    let userChoice=choice.getAttribute("id");
    choice.addEventListener("click",()=>{
        play(userChoice);
    })
});

Reset.addEventListener("click",()=>{
    msg.style.backgroundColor="#081b31" ;
    userScore=0;
    compScore=0;
    msg.innerText="Play your move";
    compScorePara.innerText=compScore;
    userScorePara.innerText=userScore;
});