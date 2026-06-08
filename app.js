
const commands=[
"MASTER YOURSELF.",
"BUILD YOUR FUTURE.",
"STAY ON THE PATH.",
"PROTECT YOUR ENERGY.",
"BECOME THE PERSON YOUR FUTURE REQUIRES.",
"FOCUS ON WHAT MATTERS."
];
function newCommand(){
document.getElementById('quote').innerText=commands[Math.floor(Math.random()*commands.length)];
}
newCommand();
