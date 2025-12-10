const nameInp = document.querySelector('.input');
const passwordInp = document.querySelector('#pass');
const joinBtn = document.querySelector('.btn');
const form = document.querySelector('.form');
const mirBtn = document.querySelector('#mir1');
const mir = document.querySelector('#mir2');
const mirlop = document.querySelector('#mir3');
const mirfie = document.querySelector('#mir4');

const userData = {
name:'Mikhail Ortlieb',
password:'1234',
isAuthorizated:false

}

const auth = () =>{
    console.log('привет')
if(userData.name == nameInp.value && userData.password == passwordInp.value){
userData.isAuthorizated = true;
sessionStorage.setItem('status',userData.isAuthorizated)
form.classList.add('hidden')
window.location.href = '../index.html'
alert('успешная авторизация')
}else{
    alert('неверный логин или пароль')
}
}


function init(){

if(JSON.parse(sessionStorage.getItem('status')) == true){
userData.isAuthorizated = JSON.parse (sessionStorage.getItem('status'));
console.log(userData)

}

if(userData.isAuthorizated == false){
 form.classList.remove('hidden');
console.log('зарегистрируетесь')
}else if(userData.isAuthorizated == true){
 form.classList.add('hidden');


}
}

init()

joinBtn.addEventListener('click',auth)







