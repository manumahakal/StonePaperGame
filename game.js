let userGame =0;
let compGame =0;

let userGame1 = document.querySelector("#score1");
let compGame1 = document.querySelector("#score2");
let reset = document.querySelector("#msg2");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector('#msg');


  const resetGame =()=>{   
   reset.addEventListener("click",()=>{
        userGame1.innerText=0;
        compGame1.innerText=0;
   }) ;
}


const drawGame =()=>{
       msg.innerText="The Game is Draw !"
       msg.style.backgroundColor="yellow";
       msg.style.color="black";
}


const genCompChoice =()=>{
        let option =["rock","paper","scissors"];
        const randmIndx =Math.floor(Math.random() * 3);
        return option[randmIndx];
}

const showWin =(userWin)=>{
        if (userWin){
           userGame++;
           userGame1.innerText=userGame;
            console.log('user is win ');
            msg.innerText="you win !";
            msg.style.backgroundColor="green";
            msg.style.color="white";
           

        }
        else {
          console.log('computer is winner ');
          msg.innerText="Comp win !";
          msg.style.backgroundColor="red";
          msg.style.color="white";
          compGame++;
          compGame1.innerText=compGame;
        }


}

const gamePlay =(userchoice)=>{
        const compChoice = genCompChoice();
        if ( compChoice===userchoice){
                drawGame();
        }
         else{
                let userWin= true;
                if (userchoice==="rock"){
                userWin = compChoice === "paper" ? false : true ;
         }
                else if (userchoice === "paper"){
                        userWin = compChoice === "scissors" ?false : true ;   
                }
                else {
                        userWin = compChoice === "rock" ? false : true ;
                }
                showWin(userWin);
        }

}

 choices.forEach((choice)=>{
        choice.addEventListener("click", () =>{
                const userchoice = choice.getAttribute("id");
           gamePlay(userchoice);
           resetGame();
           
          
        });
});
