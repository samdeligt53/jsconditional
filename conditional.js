// if weather is sunny go out with umbrella
let weather="Sunny"
if(weather=="Sunny"){
    console.log("go out with umbrella")
}

let moneyAtHand=7000
if(moneyAtHand>=5000){
    console.log("rich")
}
let score=70
if(score>=60){
    console.log("excellence")
}
else{
    console.log("poor")
}

let pocketMoney=1000
let price=1200
if(pocketMoney>price){
    console.log("you have extra")
}
else{
    console.log("you dont have enough")
}

let runner="david"
let position=5
let medal
if(position===1){
    medal="gold"
}
else if(position===2){
    medal="silver"
}
else if(position===3){
    medal="bronze"
}
else{
    medal="pat on the back"
}
console.log(`${runner} received a ${medal} medal`)


let musicians =2
if (musicians <=0) {
    console.log("not a group")
}
else if (musicians === 1) {
   console.log("solo")
}
else if (musicians === 2) {
    console.log("duet")
}
else if (musicians === 3) {
    console.log("trio")
}
else if (musicians === 4) {
    console.log("quartet")
}
else{
 console.log("this is a large group")
}
