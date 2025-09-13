let container = document.createElement('div');
container.classList = 'container';
document.body.append( container )

let h1 = document.createElement('h1');
h1.innerHTML = 'todo-list';
container.append(h1);


let mainBlock = document.createElement('div');
mainBlock.classList = 'mainBlock';
container.append(mainBlock);

let div = document.createElement('div');
mainBlock.append(div);

let textIn = document.createElement('input');
textIn.classList = 'textIn'
textIn.setAttribute ('placeholder','typing...')
div.append(textIn);

let addBtn = document.createElement('button')
addBtn.innerHTML="add"
addBtn.classList='addBtn'
div.append(addBtn)  

let setDate = document.createElement('input')
setDate.setAttribute('type','date')
div.append(setDate)

let ul = document.createElement('ul');
mainBlock.append(ul);