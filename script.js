let inputField = document.getElementById('myInput')
let submitButton = document.getElementById('btn')

document.body.style.display = 'flex'
document.body.style.flexDirection = 'column'
document.body.style.alignItems = 'center'
inputField.style.justifyContent = 'center'


submitButton.addEventListener('click', function() {
    let paragraph = document.createElement('li')
    let inputValue = inputField.value
    
    document.querySelector('div').appendChild(paragraph)

    paragraph.innerText = inputValue
    if (inputValue === '') {
        alert('if you submit without typing anything, the page will reload')
    location.reload();

    }
    inputField.value = ''
     paragraph.classList.add('todo')
     
    paragraph.addEventListener('click', function() {

    if (paragraph.style.textDecoration === 'line-through') {
        paragraph.style.textDecoration = 'none'
    } else{
        paragraph.style.textDecoration = 'line-through'
    }
 
   
})
})
