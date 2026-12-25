export const meows=[new Audio(new URL('./catMeows/meow0.mp3', import.meta.url).href),new Audio(new URL('./catMeows/meow1.mp3', import.meta.url).href),new Audio(new URL('./catMeows/meow2.mp3', import.meta.url).href)
    ,new Audio(new URL('./catMeows/meow3.mp3', import.meta.url).href),new Audio(new URL('./catMeows/meow4.mp3', import.meta.url).href),new Audio(new URL('./catMeows/meow5.mp3', import.meta.url).href)
];
export const nrMeows=7;
export function playMeow(idx){
    let Sound=meows[idx];
    Sound.play().catch(error => {
        Console.error('Audio playback failed:', error);
    });
}