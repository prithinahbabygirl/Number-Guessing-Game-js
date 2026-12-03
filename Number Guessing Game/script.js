const secret=
Math.floor(Math.random()* 100)+1;
let tries=0;

go.onclick=() =>{
    const n =+g.value;
    tries++;
    msg.textContent =
    n=== secret
    ?`Correct in $ {triest} triest!`
    : n < secret ? "Too low": "Too hight";
};