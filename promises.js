//1
// function getMessage(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res("Hello from promise")}, 500)
//     })
// }
// getMessage().then((resulte)=> {console.log(resulte);}
// )
//2
// function getRandomNumber(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res((Math.floor(Math.random()*10)+1))}, 700)
//     })
// }
// getRandomNumber().then((resulte)=> {console.log(resulte);}
// )
//3
// function checkEven(n){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if (n%2==0){
//                 res( "Even number")}
//             else {
//                 rej("Odd number")
//             }
//             }, 700)
//     })
// }
// checkEven(4).then((resulte)=> {console.log(resulte);}).catch((resulte)=> {console.log(resulte);})
//4
// function validateUser(username){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if (username==="admin"){
//                 res( "Valid user")}
//             else {
//                 rej("Unknown user")
//             }
//             }, 1000)
//     })
// }
// validateUser("guest").then((resulte)=> {console.log(resulte);}).catch((resulte)=> {console.log(resulte);})
//5
//  function fetchData(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res({id:1, name:"Dana"})}, 1200)
//     })
// }
// fetchData().then((resulte)=> {console.log(resulte.name);}
// )
//6
// function toUpperAsync(text){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if (text.length != 0){
//                 res(text.toUpperCase())}
//             else {
//                 rej("Empty string")
//             }
//             },600)
//     })
// }
// toUpperAsync("uhoiuh").then((resulte)=> {console.log(resulte);}).catch((resulte)=> {console.log(resulte);})
//7
//  function  getNumbers(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res([10,20,30])}, 800)
//     })
// }
// getNumbers().then((resulte)=> {resulte.forEach(element => {console.log((element));
// });})
//8
// function double(n){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res(n*2)}, 400)
//     })
// }
// function square(n){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res(n*n)}, 400)
//     })
// }
// double(3)
//   .then(result => square(result))
//   .then(finalValue => console.log(finalValue))
//9
// function unstable(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if (Math.random()<0.5){
//                 res("Success")}
//             else {
//                 rej("Failure")
//             }
//             }, 1000)
//     })
// }
// unstable().then((resulte)=> {console.log(resulte);}).catch((resulte)=> {console.log(resulte);})
//10
// function loadConfig(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{res({mode:"dev"})}, 700)
//     })
// }
// loadConfig().then((resulte)=> {console.log(resulte);}
// )