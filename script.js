let music = new Audio('music.mp3')
let ting = new Audio('ting.mp3')
let gameover = new Audio('gameover.mp3')
let turn = "X"
const changeturn =()=>{
    return turn ==='X' ? '0' : 'X';
}

const checkwinner = () =>{



}


//game logic
let boxes = document.querySelectorAll('.box')
Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext')
    boxtext.addEventListener('click',()=>{
        if(boxtext.innerText ==='') {
            boxtext.innerText = turn;
            turn = changeturn();
            ting.play();
            checkwinner();
            document.querySelector('.info').innerText = 'Turn for' +turn

        }
    })
})