import { rec, cats, catsNose, modifySize,nrCats } from '../catsData.js';
import {loadCats,changeCatImage} from '../gallery.js'
import { meows ,playMeow,nrMeows} from '../audio.js';

class InsideRec{
    constructor(x1,x2,y1,y2){
        this.coords=new rec(x1,y1,x2-x1+1,y2-y1+1);
        this.images=[];
    }
    matrix() {
        return [];
    }
}

class pair{
    constructor(a, b){
        this.f=a;
        this.s=b;
    }
}

let recta =document.getElementById("rec");
const text1=document.getElementById("text1");
const text2=document.getElementById("text2");
const originalCatsNose = JSON.parse(JSON.stringify(catsNose));

let boopAr = new rec();
boopAr.constructor2(recta.getBoundingClientRect());
let width=boopAr.x2-boopAr.x1+1;
let height=boopAr.y2-boopAr.y1+1;
let sizeCollum;
let sizeRow;

let nrRows=20;
let nrCollums=14;
const myRec = new InsideRec(0, 0, 0, 0);
const grid=myRec.matrix();

let imgActive=1;//the index of the image that is currently being displayed on the screen


function insideRectangle(x,y){
    return (x>=boopAr.x1 && x<=boopAr.x2)&&(y>=boopAr.y1 && y<=boopAr.y2);
}

function getRandomColor() {
  let letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
function resizeGrid( nrRows, nrCols) {
    grid.length = nrRows; 
    for (let r = 0; r < nrRows; r++) {
        if (!grid[r]){ 
            grid[r] = [];
        }
        grid[r].length=nrCols;
        for(let c=0;c<nrCols;++c){
            grid[r][c]=new InsideRec(0,0,0,0);
        }
    }
}
function constructGrid(){
    nrRows=20;//reset, constructGrid runs again on every resize
    nrCollums=14;
    sizeRow=width/nrCollums;
    sizeCollum=height/nrRows;
    nrRows++;//spatiu extra
    nrCollums++;
    resizeGrid(nrRows,nrCollums);   
    for(let i=0;i<nrRows;++i){
        for(let j=0;j<nrCollums;++j){
            grid[i][j].coords.w=sizeRow;
            grid[i][j].coords.h=sizeCollum;
            if(j==0){
                grid[i][j].coords.x1=0;
            }else{
                grid[i][j].coords.x1=grid[i][j-1].coords.x2;
            }
            if(i==0){
                grid[i][j].coords.y1=0;
            }else{
                grid[i][j].coords.y1=grid[i-1][j].coords.y2;
            }
            if(i==nrRows-1){
                grid[i][j].coords.y2=height;
                grid[i][j].coords.h=grid[i][j].coords.y2-grid[i][j].coords.y1+1;
            }else{
                grid[i][j].coords.y2= grid[i][j].coords.y1+sizeCollum;
            }
            if(j==nrCollums-1){
                grid[i][j].coords.x2=width;
                grid[i][j].coords.w=grid[i][j].coords.x2-grid[i][j].coords.x1+1;
            }else{
                grid[i][j].coords.x2= grid[i][j].coords.x1+sizeRow;
            }
        }
    }
}
function resizeRec(){
    for(let i=0;i<nrCats;++i){
        //resize la imagine si trebuie sa dam resize si la dreptunghiuri
        let heightRatio=height/cats[i].h;    
        let lenghtRatio=width/cats[i].w;
        catsNose[i].x1 = originalCatsNose[i].x1 * lenghtRatio;
        catsNose[i].w  = originalCatsNose[i].w * lenghtRatio;
        catsNose[i].x2 = catsNose[i].x1 + catsNose[i].w;

        catsNose[i].y1 = originalCatsNose[i].y1 * heightRatio;
        catsNose[i].h  = originalCatsNose[i].h * heightRatio;
        catsNose[i].y2 = catsNose[i].y1 + catsNose[i].h;
    }
}
function findGridPos(x,y){
    return new pair(Math.round(y / sizeCollum),Math.round(x / sizeRow));
}


function addImg(startRow,endRow,startCol,endCol,idxImg){
    for(let i=startRow;i<=endRow;++i){
        for(let j=startCol;j<=endCol;++j){
            grid[i][j].images.push(idxImg);
        }
    }
}

function setUpImg(){
    for(let i=0;i<nrCats;++i){
        let startSquare=findGridPos(catsNose[i].x1,catsNose[i].y1);
        let endSquare=findGridPos(catsNose[i].x2,catsNose[i].y2);
        addImg(startSquare.f, endSquare.f, startSquare.s, endSquare.s, i);
    }
    for(let i=0;i<nrRows;++i){
        for(let j=0;j<nrCollums;++j){
            if(grid[i][j].images.length<2){
                console.log("not enough pictures");
                console.log(i);
                console.log(j);
            }
        }
    }
}
function getRandomNumber(maxVal){
    return Math.floor(Math.random() * maxVal); 
}
function getOtherImgIdx(clicked){
    let maxImg=grid[clicked.f][clicked.s].images.length;
    if(maxImg==1 || maxImg==0){
        return -1;
    }
    let nr=getRandomNumber(maxImg); 
    while(grid[clicked.f][clicked.s].images[nr]==imgActive){
        console.log("miau");
        nr=getRandomNumber(maxImg); //sper sa nu dea crash lol
    }
    return grid[clicked.f][clicked.s].images[nr];
}

function hideText(){
    text1.style.display="none";
    text2.style.display="none";
}

document.addEventListener('click', function(e){
    let cursorX = e.clientX;
    let cursorY = e.clientY;
    boopAr.constructor2(recta.getBoundingClientRect());//the page may have scrolled
    if(insideRectangle(cursorX,cursorY)){
        hideText();
        playMeow(getRandomNumber(nrMeows-1));
        cursorX-=boopAr.x1;
        cursorY-=boopAr.y1;
        let crt=getRandomColor();
        recta.style.setProperty("--bg-color",crt);
        let poz=findGridPos(cursorX,cursorY);
        let newImg=getOtherImgIdx(poz);
        if(newImg!=-1){
            imgActive=newImg;
            changeCatImage(newImg);
        }
    }
});
async function setUpRectangle(){ 
    resizeRec();
    constructGrid();
    resizeGrid(nrRows,nrCollums);
    setUpImg();
    await loadCats();
}
//runs at the start and every time the rectangle changes size (window resize, nav loading)
new ResizeObserver(() => {
    boopAr.constructor2(recta.getBoundingClientRect());
    width=boopAr.x2-boopAr.x1+1;
    height=boopAr.y2-boopAr.y1+1;
    setUpRectangle();
}).observe(recta);
//for hovering over quote
document.querySelector('.quote').onmousemove = (e) => {

	const x = e.pageX - e.target.offsetLeft
	const y = e.pageY - e.target.offsetTop

	e.target.style.setProperty('--x', `${ x }px`)
	e.target.style.setProperty('--y', `${ y }px`)
	
}
//change color
var r = document.querySelector(':root');

function modifyColor(color,newVal){
  r.style.setProperty(color, newVal);
  localStorage.setItem(color, newVal);
}
function changeQuote(quoteCrt,author){
    document.getElementById("quote").innerHTML=quoteCrt;
    document.getElementById("person").innerHTML=author;
}

const quoteBackgrounds = {
    purple: 'bkgPurple.jpg',
    pink: 'bkgPink.jpg',
    blue: 'bkgBlue.jpg',
    black: 'bkgBlack.jpg'
};
function changeQuoteBackground(theme){
    const file = quoteBackgrounds[theme] ?? quoteBackgrounds.purple;
    const url = new URL(`../symbols/${file}`, import.meta.url).href;
    const quote = document.querySelector('.quote');
    quote.style.backgroundImage = `url("${url}")`;

    if(theme === 'black'){
        quote.style.backgroundSize = 'cover';
        quote.style.backgroundPosition = 'bottom';
    }else{
        quote.style.backgroundSize = 'auto';
        quote.style.backgroundPosition = 'top left';
    }
}

const playlists = {
    purple: 'https://open.spotify.com/embed/album/79dL7FLiJFOO0EoehUHQBv?utm_source=generator&si=abc334938e364abb',
    pink:'https://open.spotify.com/embed/album/0Vcu9I1RkUF1VYSVeYwLhR?utm_source=generator&si=5fb0c287f4414694',
    blue: 'https://open.spotify.com/embed/album/3WZZF72ihlKPZBS4zSsNHl?utm_source=generator&si=500e1fc3b4054021',
    black: 'https://open.spotify.com/embed/album/0vi5ePiEHrGZJF7QhnDW2z?utm_source=generator&theme=0&si=da11e4b0bfd940da' 
};

function changePlaylist(theme){
    const srcCrt = playlists[theme] ?? playlists.purple;
    const song = document.querySelector('.song');
    song.src=srcCrt;
}

function applyTheme(theme){
    changeQuoteBackground(theme);
    changePlaylist(theme);
    if(theme === 'pink'){
        modifyColor('--about-me','#ea76cb');
        modifyColor('--hover-re','#ea76cb');
        modifyColor('--info','#efc6f5');
        changeQuote("Je ne vais pas crash out"," <br> :)");
    }else if(theme === 'blue'){
        modifyColor('--about-me','#209fb5');
        modifyColor('--hover-re','#1e66f5');
        modifyColor('--info','#8cdfee');
        changeQuote("bbbeeeeeeeee11111111111uijkluikouikjui"," <br>-my cat");
    }else if(theme=='black'){
        modifyColor('--about-me','#4c4f69');
        modifyColor('--hover-re','#000000');
        modifyColor('--info','#cad3f5');
        changeQuote("Life is soup ,but I am fork","<br>-me when math");
    }else{
        modifyColor('--about-me','#7b6fb4');
        modifyColor('--hover-re','#8839ef');
        modifyColor('--info','#b4befe');
        changeQuote("I'm not making myself a website. Only posers make personal websites","-me before making this");
    }
}




applyTheme(localStorage.getItem('theme') ?? 'purple'); 
document.addEventListener('themechange', (e) => applyTheme(e.detail)); 

