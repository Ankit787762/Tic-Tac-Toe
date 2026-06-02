const player={
    player1:"",
    player2:""
};
let playerfield1=document.querySelector(".player1");
let playerfield2 =document.querySelector(".player2");

let playerfields=[playerfield1,playerfield2];

playerfields.forEach((playerfield)=>{
playerfield.addEventListener("input",(e)=>{
    player[playerfield.className]=e.target.value;
    

})
})
let enter =document.querySelector("#button");
enter.addEventListener("click",()=>{
    console.log(player);
    localStorage.setItem("player",JSON.stringify(player));
})

