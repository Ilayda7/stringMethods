

let userName = "Ilayda Code";


//console.log(userName.charAt(3));

//console.log(userName.indexOf("o"));  //.lastIndexOf

//console.log(userName.length);

//userName = userName.trim();
//console.log(userName);

//userName = userName.toUpperCase();
//console.log(userName);

//userName = userName.toLowerCase();
//console.log(userName);

//userName = userName.repeat(3);
//console.log(userName);


/*
let result = userName.startsWith(" ");  //.endsWith
console.log(result);

if(result){
    console.log("Your username cant begin with ' '");
}
else{
    console.log(userName);
}
*/


/*
let result = userName.includes(" ");  
console.log(result);

if(result){
    console.log("Your username cant include ' '");
}
else{
    console.log(userName);
}
*/


/*
let phoneNumber = "123-456-7890";

phoneNumber = phoneNumber.replaceAll("-", "");

console.log(phoneNumber);
*/


let phoneNumber = "123-456-7890";

phoneNumber = phoneNumber.padStart(15, "0");  //.padEnd

console.log(phoneNumber);