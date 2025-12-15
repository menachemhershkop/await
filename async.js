//1
// async function waitForHello(){
//     const p1 = new Promise((res)=>setTimeout(()=>{res("Hello")}, 500))
//     await p1
//     console.log(p1);
    
// }
// waitForHello()
//2
// function doubleAsync(n){
//     return new Promise((res)=>setTimeout(()=> {res(n*2)},600))
// }
// async function run(){
    
//     const answer = await doubleAsync(5)
//     console.log("Result is: ", answer);
    
// }
// run()
// console.log(123);
//3
// function fetchUser(){
//     return new Promise((res)=>setTimeout(()=> {res({id:1, name:"Dana"},1000)}))

// }
// const user = await fetchUser()
// console.log("User name: ", user.name);

//4
// function validateAge(age){
//     return new Promise((res,rej)=> {if (age>=18){
//         res(true)
//     }
//     else {
//         rej("Too young")
//     }
// })
// }
// async function checkValid(age) {
//     const check = await validateAge(age)
//     try {
//         console.log(check);
        
//     }
//     catch (error){
//         console.error(error);
        
//     }
// }
// checkValid(16)
//5
// function getNumber(){
//     return new Promise((res)=> {setTimeout(()=> {res(3)},400)})
// }
// function square(n){
//     return new Promise((res)=> {setTimeout(()=> {res(n*n)},400)})
// }
// async function calc(){
//     const number = await getNumber()
//     const res = await square(number)
//     console.log(res);
    
// }
// calc()
//6
// function delay(ms){
//     return new Promise((res)=> {setTimeout(()=> {res("hey")},ms)})
// }
// async function loop() {
//     for (let i=0; i <3; i++){
//         console.log(await delay(500));
        
//     }   
// }
// loop()
//7
// function maybeFail(){
//     return new Promise((res,rej)=>{
        
//             if (Math.random()<0.3){
//                 res("Random error")}
//             else {
//                 rej("All good")
//             }         
//     })
// }
// async function check() {
//     let num = maybeFail()
//     try {
//         console.log(num);
        
//     }
//     catch (error){
// console.log(num);

//     }
// }
// check()
//8
// function p1(){
//     return new Promise ((res)=>{
//         setTimeout(() => {
//         res("A")           
//         },300);
//     })
// }
// function p2(){
//     return new Promise ((res)=>{
//         setTimeout(() => {
//         res("B")           
//         },500);
//     })
// }
// function p3(){
//     return new Promise ((res)=>{
//         setTimeout(() => {
//         res("C")           
//         },200);
//     })
// }
// async function calling(){
//     let call = await Promise.all([p1(), p2(), p3()])
//     console.log(call);
    
// }
// calling()
//9
// async function getGreeting(){
//     const hey = new Promise ((res)=> {setTimeout(()=>{
//         res("Hello!")
//     },700)})
//     return "Greeting: ", await hey; 
// }
// getGreeting().then((msg)=> {console.log(msg);
// })
//10
// function getUser(){
//     return new Promise((res)=> res({id:1, name: "Dana", age:16})
// )}
// function ensureAdult(user){
//     return new Promise ((res,rej)=>{
//                if (user.age<18){
//                    rej("Not an adult")
//                }
//             else {
//                 res(true)
//             }         
//     })
// }
// async function check() {
//     const user = await getUser()
//     const valid = await ensureAdult(user)
//     console.log(valid);
    
// }
// check()