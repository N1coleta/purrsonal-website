
const board = document.getElementById("board");

const youWon=document.getElementById("won");
const youLost=document.getElementById("lost");

youLost.style.display= "none";
youWon.style.display= "none";

const cells = [];
let solved=[];//daca am rezolvat un anumit cell sau nu
let lastCell=null;
let solution;
let cntWrong=0;
let maxTries=5;
let leftUnsolved=81;
board.addEventListener('click',(e) => {
    const cell = e.target.closest(".cell");
    if(!cell) return;
    lastCell.classList.remove("selected");
    lastCell = cell;
    lastCell.classList.add("selected");
});

function ended(){
    return cntWrong>=maxTries || leftUnsolved<=0;
}

document.addEventListener('keypress',function(event){
    let isNumber = isFinite(event.key) && event.key !== ' ';
    let idx=lastCell.dataset.index;
    console.log(leftUnsolved);
            if(leftUnsolved<=0){
                youWon.style.display="flex";
            }
    if(isNumber && !solved[idx] && !ended()){
        if(event.key==solution[idx]){ 
            lastCell.textContent = event.key;
             solved[lastCell.dataset.index] = 1;
            leftUnsolved--;
            if(leftUnsolved==0){
                youWon.style.display="flex";
            }
        }else{
            cntWrong++;
            document.getElementById("count").innerHTML=cntWrong;
            if(cntWrong>=maxTries){
                youLost.style.display="flex";
            }
        }
    }
});

for (let i = 0; i < 81; i++) {
    solved[i]=0;
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.index = i;
    board.appendChild(cell);
    cells.push(cell);
    if(i==0){
        lastCell=cell;
    }
}

const query = encodeURIComponent("{newboard(limit:1){grids{value,solution,difficulty}}}");
const response = await fetch(`https://sudoku-api.vercel.app/api/dosuku?query=${query}`);
const data = await response.json();
const grid = data.newboard.grids[0];
solution = grid.solution.flat();

grid.value.flat().forEach((number, i) => {
    cells[i].textContent = number === 0 ? "" : number;
    if(number!=0){
        solved[i]=1;
        leftUnsolved--;
    }
});


var r = document.querySelector(':root');

function modifyColor(color,newVal){
  r.style.setProperty(color, newVal);
  localStorage.setItem(color, newVal);
}
function changeColors(cell, border1,border2,cellSelected,nrs){
   modifyColor('--cell',cell);
   modifyColor('--border1',border1);
   modifyColor('--border2',border2);
   modifyColor('--cell-selected',cellSelected);
   modifyColor('--numbers',nrs);
}

function applyTheme(theme){
    if(theme === 'pink'){
        changeColors('#f5bde6','#da37ae','#7b1c63','#ea76cb','#663659')
    }else if(theme === 'blue'){
        changeColors('#81c8be','#209fb5','#135a67','#1e66f5','#113784')
    }else if(theme=='black'){
        changeColors('#949cbb','#414559','#292c3c','#737994','#232634')
    }else{
        changeColors('#b7bdf8','#8839ef','#7287fd','#8839ef','#8839ef')
    }
}


applyTheme(localStorage.getItem('theme') ?? 'purple'); 
document.addEventListener('themechange', (e) => applyTheme(e.detail)); 