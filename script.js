let passBox= document.querySelector(".pass")
let input=document.querySelector(".pass input")
let i=document.querySelector(".pass i");
let Openbtn= document.querySelector(".fa-eye");
let Closebtn=document.querySelector(".fa-eye-slash");

i.addEventListener("click",()=>{
    if(i.classList.contains('fa-eye-slash')){
    i.classList.remove("fa-eye-slash");
     i.classList.add("fa-eye");
     input.type='text';
    }else if (i.classList.contains('fa-eye')){
    i.classList.remove("fa-eye");
     i.classList.add("fa-eye-slash");
     input.type='password';

}
else{
    return;
}


})
