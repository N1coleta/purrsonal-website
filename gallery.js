
export let catPics = []; //  JSON objects with cat images
const catImg=document.getElementById("gallery");
export async function loadCats() {
  const res = await fetch(new URL('./cats.json', import.meta.url));
  const data = await res.json();
  catPics = data.cats;
  //changeCatImage(0);
}

export function getCatImage(idx) {
  //console.log(idx);
  return new URL(catPics[idx].image, import.meta.url).href;
}

export function changeCatImage(idx) {
  catImg.src = getCatImage(idx);
}
