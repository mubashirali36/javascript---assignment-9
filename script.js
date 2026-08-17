// const user1 = []
// const user={
//     firstname: "Mubashir",
//     Lastname: "Ali",
//     Fullname: "Mybashir Ali",
//     age: 16,
    
// }
// user1.push(user)
// console.log(user)
// console.log(user1)

// const aler = (msg)=>{
//     Toastify({
// text: msg,
// duration: 3000        function is tarha banta ha
// }).showToast();
// }
// aler("please enter name");


const handelsumbit = ()=>{
    event.preventDefault()
    let firstname= document.getElementById ("firstname").value
    let lasttname= document.getElementById ("lastname").value
    let email= document.getElementById ("email").value
    let dob= document.getElementById ("dob").value

    const user={
        firstname: firstname,
        lasttname: lasttname,
        email: email,
        dob: dob
    }
    console.log(user)

 document.getElementById ("firstname" ) .value=""
document.getElementById ("lastname") .value=""
document.getElementById ("email") .value=""
document.getElementById ("dob") .value =""


}

 