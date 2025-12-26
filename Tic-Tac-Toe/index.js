   var val;
    var completed=0;
    var arr=[["","",""],["","",""],["","",""]];
let display=document.getElementsByClassName("display")[0];
display.textContent="Select who will play first";

document.getElementsByClassName("playerOne")[0].addEventListener("click", function(){
    if (val!=="X"&&val!=="O"){
    val="X";
display.textContent=val+" it's your turn";
    }
})

document.getElementsByClassName("playerTwo")[0].addEventListener("click", function(){
    if (val!=="X"&&val!=="O"){
    val="O";
display.textContent=val+" it's your turn";
}
})
function swap(x){
    if (x==="X")val="O";
    else val="X";
}

for(let i=0;i<9;i++){
    let box=document.getElementsByClassName("box")[i];
    box.addEventListener("click",function(){
        if (completed===1)return;
        if(val!=="X"&&val!=="O")return;
        else{
            if (box.textContent!=="X"&&box.textContent!=="O"){
                let m=Math.floor(i/3);
                let n=Math.floor(i%3);
            box.textContent=val;
            box.style.opacity="0.7";
            box.style.fontSize="3.5rem";
            arr[m][n]=val;
            swap(val);
            display.textContent=val+" it's your turn";
            completed=check();
            
            }
        }
    })
}
// Game win logic

function check(){
    for (let a=0;a<3;a++){
        if (arr[a][0]==="X"&&arr[a][1]==="X"&&arr[a][2]==="X"){
            display.textContent="X is the winner";
            return 1;
        }
        else if (arr[a][0]==="O"&&arr[a][1]==="O"&&arr[a][2]==="O"){
            display.textContent="O is the winner";
            return 1;
        }
    }
    for (let a=0;a<3;a++){
        if (arr[0][a]==="X"&&arr[1][a]==="X"&&arr[2][a]==="X"){
            display.textContent="X is the winner";
            return 1;
        }
        else if (arr[0][a]==="O"&&arr[1][a]==="O"&&arr[2][a]==="O"){
            display.textContent="O is the winner";
            return 1;
        }
    }
    if (arr[0][0]=="X"&& arr[1][1]=="X"&& arr[2][2]=="X"){
        display.textContent="X is the winner";
        return 1;
    }
    if (arr[0][0]=="O"&& arr[1][1]=="O"&& arr[2][2]=="O"){
        display.textContent="O is the winner";
        return 1;
    }
    if (arr[0][2]=="X"&& arr[1][1]=="X"&& arr[2][0]=="X"){
        display.textContent="X is the winner";
        return 1;
    }
    if (arr[0][2]=="O"&& arr[1][1]=="O"&& arr[2][0]=="O"){
        display.textContent="O is the winner";
        return 1;
    }
    else {
        let xyz=0;
        for(let k=0;k<9;k++){
            let m=Math.floor(k/3);
          
            let n=Math.floor(k%3);
        
            if (arr[m][n]!=="X"&& arr[m][n]!=="O"){
               xyz=1;
            }
        }
        if (xyz===0){
            display.textContent="MATCH DRAWN, TRY AGAIN";
            return 1;
        }
    }
}

let reSet=document.getElementById("resetBtn");
reSet.addEventListener("click",function(){
    val=null;
    display.textContent="Select who will play first";
    for (let i=0;i<9;i++){
        document.getElementsByClassName("box")[i].textContent="";
        document.getElementsByClassName("box")[i].style.opacity="1";
    }
    arr=[["","",""],["","",""],["","",""]];
    completed=0;
})