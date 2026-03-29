
let board = document.getElementById("board")
let tiles = []

function createBoard(){
board.innerHTML=""
tiles=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,""]
tiles.forEach((num,i)=>{
let tile=document.createElement("div")
tile.className="tile"
tile.innerText=num
tile.onclick=()=>move(i)
board.appendChild(tile)
})
}

function shuffle(){
tiles.sort(()=>Math.random()-0.5)
draw()
}

function draw(){
board.innerHTML=""
tiles.forEach((num,i)=>{
let tile=document.createElement("div")
tile.className="tile"
tile.innerText=num
tile.onclick=()=>move(i)
board.appendChild(tile)
})
}

function move(index){
let empty=tiles.indexOf("")
let valid=[index-1,index+1,index-4,index+4]

if(valid.includes(empty)){
[tiles[index],tiles[empty]]=[tiles[empty],tiles[index]]
draw()
}
}

createBoard()
