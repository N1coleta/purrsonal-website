function rootUrl(relativePath) {
  return new URL(relativePath, import.meta.url).href;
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

}


  
wireWebringButtons();
loadNav();