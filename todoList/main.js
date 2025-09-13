let todosArray=localStorage.getItem('todos')== null
?[]
:[...JSON.parse(localStorage.getItem('todos'))]

addBtn.addEventListener('click',addList)

function createTodo(todo,id){  //бекенд данныйдын итерация болгондогу версткасы
    let items =`
    <li key ="${id}"class="${todo.checked?'taskItem done':'taskItem'}">
    ${todo.text}${todo.date ? todo.date:''}
    <img class="btn" src="./img/True.jpeg" onclick="doneTodo(event) "/>
    <img class="btn" src="./img/Korzinka.jpeg" onclick="deleteTodo(event)"/>
 `
 return items
}

function renderTodo() {  //бекенд данныйдын версткасын браузерге чыгаруу
    ul.innerHTML = ''
    let items = []
    todosArray.length
    ?todosArray.map((todo,id) =>{
        items.unshift(createTodo(todo,id))
        ul.innerHTML =  items.join(' ')
    })
    :ul .append('no tasks')
}
renderTodo()