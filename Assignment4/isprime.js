function primenumber(num){
    if(num<=1){
        return false;
    }
    for(let i=2; i<=Math.sqrt(num); i++){
        if(num%i===0){
            return false;
        }
}

return true;
}
let number = 17;
if(primenumber(number)){
    console.log(number + " is a prime number.");
}else{
    console.log(number + " is not a prime number.");
}

