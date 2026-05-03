const symbols = ["Rock", "Scissor", "Paper"];

const choices = document.querySelectorAll(".Btn");
const player = document.querySelector("#playerInput");
const computer = document.querySelector("#computerInput");
const Cscore = document.querySelector("#Cscore");
const Pscore = document.querySelector("#Pscore");
const p = document.querySelector("#p");

let playerscore = 0;
let computerscore = 0;

function Play(){
    const rock = document.querySelector("#rock");
    rock.addEventListener("click", function(){
        
    })

    const paper = document.querySelector("#paper");
    paper.addEventListener("click", function(){
        
    })
    
    const scissor = document.querySelector("#scissor");
    scissor.addEventListener("click", function(){
        
    })

     for(let i = 0; i < choices.length; i++){
        choices[i].addEventListener("click", function(){
            const playerChoice = symbols[i];
            player.innerText = "Player: " + playerChoice;

            const computerChoice = symbols[Math.floor(Math.random() * 3)];
            computer.innerText = "Computer: " + computerChoice;

            let result = "";
            if(computerChoice == playerChoice){
                result = "draw";
                p.innerText = "Draw!"

            }else if(
                playerChoice ==="Rock" && computerChoice === "Scissor" ||
                playerChoice ==="Paper" && computerChoice ==="Rock" ||
                playerChoice ==="Scissor" && computerChoice ==="Paper"
            ){
                result = "win"
                p.innerText = "you win!";
                playerscore++;
                Pscore.innerText = "Player score: " + playerscore;
            }else{
                result = "lose"
                p.innerText = "you lose hahaha you suck how do you lose to a bot😂"
                computerscore++;
                Cscore.innerText = "Computer score: " + computerscore;
            }
            
        })
        
        
    }
  

}

Play()