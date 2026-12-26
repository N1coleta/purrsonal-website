
var r = document.querySelector(':root');
function rootUrl(relativePath) {
  return new URL(relativePath, import.meta.url).href;
}
 function setTheme(name){
  localStorage.setItem('theme', name);
  document.dispatchEvent(new CustomEvent('themechange', { detail: name }));
}
function modifyColor(color,newVal){
  r.style.setProperty(color, newVal);
  localStorage.setItem(color, newVal);
}
function changeAllColors(bgColor,titleColor ,titleHover,btnTextHover,btnHover,btn,btnText){
  modifyColor('--main-bg-color',bgColor);
  modifyColor('--title--color',titleColor);
  modifyColor('--title--hover-color',titleHover);

  modifyColor('--button-text-hover',btnTextHover);
  modifyColor('--button-hover-color',btnHover);
  modifyColor('--button-color',btn);
  modifyColor('--button-text-color',btnText);

}

function changeColors(){
  const pinkButton = document.querySelector("#Pink");
  pinkButton?.addEventListener("click", () => {
    changeAllColors('#8f3b7b','#ea76cb','#e63eb9','#e63eb9','#e63eb9','#f5bde6','#5b6078');
    setTheme('pink');
  });

  const purpleButton = document.querySelector("#Purple");
  purpleButton?.addEventListener("click", () => {
    changeAllColors('#21222d','#7b6fb4','#8839ef','#7731d4','#5444a1','#392f69','#b7bdf8')
    setTheme('purple');
  });

  const blueButton = document.querySelector("#Blue");
  blueButton?.addEventListener("click", () => {
    changeAllColors('#4A597E','#209fb5','#8caaee','#85c1dc','#7dc4e4','#91d7e3','#494d64');
    setTheme('blue');
  });

  const blackButton = document.querySelector("#Black");
  blackButton?.addEventListener("click", () => {
    changeAllColors('#303446','#181926','#11111b','#51576d','#585b70','#51576d','#11111b');
    setTheme('black');
  });
}
const savedVars = ['--main-bg-color', '--title--color', '--title--hover-color','--button-text-hover','--button-hover-color','--button-color','--button-text-color'];

function loadColors(){
  for (const name of savedVars) {
    const saved = localStorage.getItem(name);
    if (saved) {
      r.style.setProperty(name, saved);
    }
  }
}
function wireNavigation() {
  const aboutButton = document.querySelector("#about");
  aboutButton?.addEventListener("click", () => {
    window.location.href = rootUrl("./about/index.html");
  });

  const hiPage = document.querySelector("#hi");
  hiPage?.addEventListener("click", () => {
    console.log("Navigating to Cat pics");
    window.location.href = rootUrl("./hi/index.html");
  });

  const now = document.querySelector("#nowPage");
  now?.addEventListener("click", () => {
    window.location.href = rootUrl("./now/index.html");
  });
  const sudoku = document.querySelector("#sudoku");
  sudoku?.addEventListener("click", () => {
    window.location.href = rootUrl("./sudoku/index.html");
  });
}

function wireWebringButtons() {
  const leftButton = document.querySelector(".option-left");
  const rightButton = document.querySelector(".option-right");

  leftButton?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.location.href = "https://nerds.monster/niki/prev";
  });

  rightButton?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.location.href = "https://nerds.monster/niki/next";
  });
}

async function loadNav() {
  const navTarget = document.getElementById("site-nav");
  if (!navTarget) return;

  const response = await fetch(rootUrl("./nav.html"));
  if (!response.ok) {
    console.error("Failed to load nav.html:", response.status);
    return;
  }
  const content = document.getElementById("page-content");

  navTarget.innerHTML = await response.text();
  const slot = navTarget.querySelector("#page-content");
  if (content && slot) {
    slot.replaceWith(content);
  }
  wireNavigation();
  wireWebringButtons();
  changeColors();
}

function onVisibilityChange() {
  if (document.visibilityState !== 'visible') {
    document.title = "Come back :<";
  } else {
    document.title = "I like cats";
  }
}

document.addEventListener('visibilitychange', onVisibilityChange);

loadColors();
wireWebringButtons();
loadNav();
