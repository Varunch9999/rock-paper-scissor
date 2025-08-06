let userscore=0;
let compscore=0;


const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const usersc=document.querySelector("#user-score");
const compsc=document.querySelector("#comp-score");



const randomgenerate= () => {
    const array=["rock","paper","scissor"];

    const index=Math.floor(Math.random() *3);
    return array[index];

}

const showwinner= (userwin,userchoice,compchoice) => {

    if(userwin){
        userscore++;
        usersc.innerText=userscore;
        msg.innerText=`You win!!!,your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }

    else{
        compscore++;
        compsc.innerText=compscore;
         msg.innerText=`you lose, ${compchoice} beats your ${userchoice}`;
         msg.style.backgroundColor="red";
    }

}

const verifywinner= (userchoice,compchoice) => {

    let userwin=true;

     if(userchoice===compchoice){
        msg.innerText="Game was draw";
        msg.style.backgroundColor="black";
        return;
    }

        if(compchoice==="rock"){
        userwin=(userchoice==="paper" ? true: false);
    }

    else if(compchoice==="paper"){
        userwin=(userchoice==="scissor" ? true:false);
    }

    else{
        userwin=(userchoice==="rock" ? true:false);
    }

    showwinner(userwin,userchoice,compchoice);

}




const playgame= (userchoice) => {
    let compchoice=randomgenerate();
    verifywinner(userchoice,compchoice);
}


choices.forEach((choice) => {
    choice.addEventListener("click",() =>{

        const userchoice=choice.getAttribute("id");
        playgame(userchoice);

    });

});





