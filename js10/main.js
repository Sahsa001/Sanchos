//DOM - document object model
//querlySelector 
//querlySelectorAll
//innerHTML 
//createElement
//append 

// let header = document.querySelector('h1')
// header.innerHTML += 'Salam'//innerHTML - html озгортуп же кошуп коёт - += - жазуударды кошуп жазат = - бироосун гана жазып коёт
// console.log( header );//бироо болсо querySelector мн алабыз

// let list = document.querySelectorAll('.list')
// console.log( list );//бир нече элемент болсо querySelectorAll мн алабыз

// let btn = document.querySelector('#btn')
// console.log(btn);//id болсо # мн алабыз

// let box = document.createElement('div')
// box.style.width = '200px'
// box.style.height = '200px'
// box.style.background = 'teal'
// document.body.append(box)//document.body.append(box) - bodyнин ичине box кошуп коёт


// let a = document.createElement('h1')
// a.innerHTML = 'Hello'
// box.append(a)//box мн кошуп коёт
// // document.body.append(a)//document.body.append(a) - bodyнин ичине a кошуп коёт

let list = document.querySelectorAll('.list')
list.forEach((item) => {
    item.innerHTML += ' course';
}) 