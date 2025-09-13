function addList() {
    let task =textIn.value
    let date = setDate.value
    if (task!='') {
        todosArray.unshift({
            text:task,
            checked:false,
            date
        })
        renderTodo()
        localStorage.setItem('todos',JSON.stringify(todosArray))
        textIn.value=''
        setDate.value =''
    }   
}

function doneTodo(e){
    let index = e.target.parentNode.getAttribute('key')
    let newTask =[...todosArray]
    let element = newTask[index].checked
    newTask[index].checked =!element

    localStorage.setItem('todos',JSON.stringify(newTask))
    let isDone =e.target.parentNode.classList.contains('done')

    if(isDone){
        e.target.parentNode.classList.remove('done')
    }
    else{
        e.target.parentNode.classList.add('done')
    }
}

function deleteTodo(e) {
    let index =e.target.parentNode.getAttribute('key')
    todosArray.splice(index,1)
    
    localStorage.setItem('todos',JSON.stringify(todosArray))
    renderTodo()
    
} 