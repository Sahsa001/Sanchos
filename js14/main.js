//циклдар

// for
//for of
// for each
// while
// do while

// let name = "Okurmen"
// console.log(name[0]);
// console.log(name[1]);
// console.log(name[2]);
// console.log(name[3]);
// console.log(name[4]);
// console.log(name[5]);
// console.log(name[6]);

// for (let i = 0; i < 5; i = i +1){
//     console.log(i);
// }

// for (let i = 0; i < name.length; i = i + 1){
//     console.log(name[i]);
// }


// let users = ["maslis", "nurtilek","kanat", "alisher", "sanjar"]
// for(let i=0; i < users.length; i++){
//     console.log(users[i]);
// }

// let name = 12
// name += 3
// name = name + 3
// name ++ 
// console.log(name);

// let name = prompt("atynyz kim")
// for(let i = 0; i < name.length; i++){
//     console.log(name[i]);
// }

// for (let i=0; i < 4; i++){
//     for (let j=0; j < 2; j++){
//         for (let k=0; k<2; k++){

//             console.log("i", i, "j", j,"k", k);
//         }
//     }
// }
let box = document.querySelector(".box")
for (let i = 0; i <5; i++){
    for (let j = 0; j < 7; j++){
        box.innerHTML += `${i} + ${j} = ${i+j}<br/>`
}
    box.innerHTML += "<hr/>"

}