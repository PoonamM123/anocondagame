

// const body=document.querySelector('body');
// const mainBlock=document.createElement('div');
// mainBlock.classList="poonam";
// let row=Math.floor(window.innerHeight/45);
// let col=Math.floor(window.innerWidth/45);

// console.log(row,col);

// let direction="left"
// const Blocks=[];
// const snake=[
//     {x:1,y:4},
//     {x:1,y:5},
//     {x:1,y:6}
// ]
// const food={
//     x:0,
//     y:0,
// }

// function create(row,col){
//     const ele=document.createElement('div');
//     ele.classList.add('box');
//     ele.style.height="45px";
//     Blocks[`${row}-${col}`]=ele;
//     mainBlock.append(ele);
// }

// for(let i=0; i<row; i++){
//     for(let y=0; y<col; y++){
//         create(i,y);
//     }
// }

// function createPoint(){
//     food.x =Math.floor(Math.random()*row);
//     food.y=Math.floor(Math.random()*col);
//     Blocks[`${food.x}-${food.y}`].classList.add('food');
// }

// createPoint()

// function render(){
//     snake.forEach((segment,index)=>{
//         if(index===0){
//             Blocks[`${segment.x}-${segment.y}`].classList.add('snake-head')
//         }
//         Blocks[`${segment.x}-${segment.y}`].classList.add('snake')
//     })
// }

// let close=setInterval(()=>{
//     let head=null;
    
//     if(direction ==="left"){
//         head={x:snake[0].x, y:snake[0].y-1}
//     }else if(direction ==="right"){
//         head={x:snake[0].x, y:snake[0].y+1}
//     }else if(direction === "down"){
//         head={x:snake[0].x+1, y:snake[0].y}
//     }else if(direction==="up"){
//         head={x:snake[0].x-1, y:snake[0].y}
//     }else{
//         head={x:snake[0].x, y:snake[0].y}
//     }

//     if(head.x<0 || head.x>=row || head.y<0 || head.y>=col){
//         alert("game over");
//         clearInterval(close);
//     }
//     snake.forEach((segment,index)=>{
//         if(index===0){
//             Blocks[`${segment.x}-${segment.y}`].classList.remove('snake-head');
//         }
//         Blocks[`${segment.x}-${segment.y}`].classList.remove('snake');
//     })
//     snake.unshift(head); 
//     snake.pop();
//     if(snake[0].x===food.x && snake[0].y===food.y){
//         Blocks[`${food.x}-${food.y}`].classList.remove('food');
//         createPoint();
//         snake.unshift(head);
//     }
//     render()
// },500)

// addEventListener("keydown",(event)=>{
//     if(event.key==="ArrowUp" && direction !== "down"){
//         direction="up"
//     }else if(event.key==="ArrowDown" && direction !== "up" ){
//         direction="down"
//     }else if(event.key==="ArrowLeft" && direction !== "right"){
//         direction="left"
//     }else if(event.key==="ArrowRight" && direction !== "left"){
//         direction="right"
//     }else{
//          direction=direction;
//     }
// })

// body.appendChild(mainBlock)




function submits(e){
    e.preventDefault();
    console.log("submit");
}


