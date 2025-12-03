let Username = document.querySelector(`#Username`);
let email = document.querySelector(`#email`);
let password = document.querySelector(`#password`);
let passwordAgain = document.querySelector(`#passwordAgain`);
let form = document.querySelector(`#form`);

function showerror(input, message){
    const formContorl = input.parentElement;

    formContorl.className = `formContorl error`;
    const small = formContorl.querySelector(`small`);
    small.innerText = message;

}
function showsuccess(input){
    const formContorl = input.parentElement;
    formContorl.className = `formContorl success`;

}
function checkmail(input){
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if(regex.test(input.value)){
        showsuccess(input);
    } else{
        showerror(input, `Email is not Valied`);
    }
}

function checklength(input,min,max){
    if(input.value.length < min){
        showerror(input, `${getfieldname(input)} You must be at least ${min} Character`);
    }else if(input.value.length > max){
        showerror(input, `${getfieldname(input)} You must be less then ${max} Character`);

    } else{
        showsuccess(input);
    }
}

function getfieldname(input){
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function checkpassword(input1, input2){
    if(input1.value !== input2.value){
        showerror(input2, `Password do not match`);
    } else {
        showsuccess(input2);
    }
}

form.addEventListener(`submit`,(e)=>{
    e.preventDefault()
    checklength(Username,3,20)
    checkmail(email)
    checklength(password,8,25)
    checkpassword(password, passwordAgain)
    
})