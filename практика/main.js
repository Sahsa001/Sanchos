let all = document.querySelectorAll('.all')

function createCourse( languge ){
    return `
      <div class="parent">
        <img src="${ languge.surot}" alt="">
        <h1> ${ languge.text } </h1>
        </div>
    </div>
`
function renderCourse(element){
    let items = []
    element.map ((el )=>{
        items.push(createCourse(el))
        all.innerHTML = items.join('')

    })
}}
renderCourse(datas)