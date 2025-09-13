let course = document.querySelectorAll('img')
course.forEach((el) => {
     el.addEventListener('click', (item) => {
        item.target.remove()
     })
    })