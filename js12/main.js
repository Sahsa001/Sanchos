// event, события - элементтерге функцияга кошуу
// addEventListener,('click',()=>{})
    // onClick
    // Target
    //   let text = document.querySelector('h1')
    //   text.addEventListener('click', ()=> {
    //     console.log('ойщщ, бастым,ба')
    //   })


    // let text = document.querySelector('h1')
    // function clickMe(){
    //     console.log('ойщщ, бастым,');
    // }
    // text.addEventListener('click', clickMe)


    // let text = document.querySelectorAll('.list')
    // text.forEach((el) => {
    //     el.addEventListener('click', (item)=>{
    //         // console.log('test'):
    //         // console.log(item.target):
    //         // item.target.style.color = 'red'
    //         // item.target.remove()
    //     })
    // })
    let button = document.querySelector('button');
    let input = document.querySelector('input');
    let list = document.querySelector('ul');

    button.addEventListener('click', () => {
      if (p1 !== '') {
        list.innerHTML += `<li> ${p1} </li>`; 
        input.value = '';
      }
    });
    
        