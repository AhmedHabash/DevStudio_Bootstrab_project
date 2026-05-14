let para = new window.URLSearchParams(location.search);
let para2= new window.URLSearchParams(location.search)
let header = document.querySelector('h1');
header.textContent = `Hello ${para.get('user').toUpperCase()}`

let msg = document.querySelector('P')

msg.textContent =`How are you today ,${para2.get('aria')}`


let btn = document.querySelector('button')
btn.addEventListener('click',function(){
    location.href = './index.html'
})