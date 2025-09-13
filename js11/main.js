let box = document.createElement('div')
box.className = 'block'
document.body.append(box)

let h1 = document.createElement('h1')
h1.innerHTML = 'registration'
box.append(h1)





let l = document.createElement('p')
l.innerHTML = 'name'
box.append(l)
let name = document.createElement('input')
name.placeholder = 'enter your name'
box.append(name)

let d = document.createElement('p')
d.innerHTML = ' last name'
box.append(d)
let h = document.createElement('input')
h.placeholder = 'enter your  last name'
box.append(h)

let k = document.createElement('p')
k.innerHTML = 'e-mail'
box.append(k)
let w = document.createElement('input')
w.placeholder = 'e-mail'
box.append(w)



let x = document.createElement('p')
x.innerHTML = 'password'
box.append(x)
let g = document.createElement('input')
g.placeholder = 'passord'
box.append(g)

let btn = document.createElement('button')
btn.innerHTML = 'send'
box.append(btn)