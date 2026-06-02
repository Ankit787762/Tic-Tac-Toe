const player =JSON.parse(localStorage.getItem("player"))

let boxes = document.querySelectorAll(".box");
let resetbtn =document.querySelector(".reset");
let newbutton=document.querySelector(".new-Game");

let turn0 =true;

const winpattern=[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let player_1=document.querySelector("#player-name1");
let player_2=document.querySelector("#player-name2");

player_1.innerText = `Player 1 = ${player.player1}`;
player_2.innerText = `Player 2 = ${player.player2}`;

 let msg = document.querySelector("#winner_player");


const showWinner=(winner)=>{
msg.innerText=`winner is ${winner}`;
}
const resetgame=()=>{
    turn0=true;
    boxes.forEach((box)=>{
        box.innerText="";
        msg.innerText="";
        box.classList.remove("disabled");
    });
};
const checkwinner=()=>{
    for(let pattern of winpattern){
        let pos0val =boxes[pattern[0]].innerText;
        let pos1val =boxes[pattern[1]].innerText;
        let pos2val =boxes[pattern[2]].innerText;

        if(pos0val!==""&&pos1val!==""&&pos2val!==""){
        if(pos0val==pos1val&&pos1val==pos2val){
            
            let winner;
            if(pos0val=='O'){
                winner=player.player1;
            }
            else{
                winner=player.player2;
            }
           showWinner(winner);
            
            return true;
        }
    }
    }
    return false;
};
const disableBoxes=()=>{
    boxes.forEach((box)=>{
        box.classList.add("disabled");
    });
};
// add click listener to box
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(!box.classList.contains("disabled")){
        if(turn0){
            box.innerText='O';
            turn0=false;
        }
        else{
            box.innerText='X';
            turn0=true;
        }
        box.classList.add("disabled");
    }
    if(!checkwinner()){
       //check of draw
       if([...boxes].every((box)=>box.innerText!=="")) {
        disableBoxes();
       }
    }
    });
});

resetbtn.addEventListener('click',resetgame);
newbutton.addEventListener('click',resetgame);






