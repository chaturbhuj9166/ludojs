// let email = 'rohit@fullstacklearning.com.in';
// for(let i = 0; i <= email.length; i++){
//     let result="";
// if(email.length === i){
//         document.writeln("fullstacklearning")
// }
// let i = 50
// else(email.length === i){
//     console.writeln('rohit')
// }

// }

let name = ["prem", "vinit", "bharth", "savya", "khushi", "raju"];

let n = name.map(n => {
    if (n.includes("a")) {
        return n.replace(/a/g, "A");
    } else {
        return n;
    }
});

console.log(n);
;












// let n= name.map(n=>{
//         if(n.length<=4){
//             return n.split("").reverse().join("");
//         }
//         else{
//             return n
//         }
// })

// document.writeln(n)





// let email = '@fullstacklearning.com.in';

// for(let i = 0; i <= email.length; i++) {
//     if(i === email.length) {
//         document.writeln("fullstacklearning");
//     } else {
//         console.writeln('rohit@fullstacklearning.com.in');
//     }
// }

// const email = "rohit@fullstacklearning.com.in";
// let result = "";

// for (let i = 0; i < email.length; i++) {
//   if (email[i] == "@") {
//     for (let j = i + 1; j < email.length; j++) {
//       if (email[j] == ".") {
//         break;
//       } else {
//         result += email[j];
//       }
//     }
//   }
// }
// console.log(result);
 








