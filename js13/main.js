// JSON - JavaScript Object Notation
// JSON.stringify
// JSON.parse

// localStorage - чранилище 
// localStorage.setItem - хранилищеге маалымат сактоо 
// localStorage.getItem - хранилищеден маалымат алуу

// fetch, API 

// let user = {
//     name: 'John',
//     age: 30,
//     isAdmin: true,
// }

// let stringUSER = JSON.stringify(user)
// console.log(stringUSER)

// let parseUSER = JSON.parse(stringUSER)
// console.log(parseUSER)

// let cars = ['BMW', 'MERSEDES', 'TOYOTA', 'HONDA','TESLA']
// localStorage.setItem('avto', cars)

// let user = {
//          name: 'John',
//          age: 30,
//          isAdmin: true,
//      }
//      localStorage.setItem('people', JSON.stringify(true))

//      let getPeople = JSON.parse(localStorage.getItem('people'))
//      console.log( JSON.parse( getPeople));

// fetch('https://jsonplaceholder.typicode.com/users')
// .then( res => res.text())
// .then( data => {
//     let h3 = document.createElement('h3')
//     h3.innerText = data
//     h3.style.color = 'teal'
//     document.body.append(h3)
// })

let a = prompt('san jazyngiz')
     fetch('https://jsonplaceholder.typicode.com/users')
     .then ( res => res.json())
        .then ( data => {
          let div = document.createElement('div')
    div.style.width = '400px'
    div.style.height = '400px'
    div.style.backgroundColor = 'aqua'
    let h3 = document.createElement('h3')
    h3.innerText = data
    h3.style.color = 'teal'
    document.body.append(div)
    div.append(h3)


        })
        

