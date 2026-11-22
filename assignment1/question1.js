//const is used becasue it cannot be reassigned
const sessionTitle="JavaScript Basics";

//it can be reassigned because number of seats may change during the registeration
let availableSeats=4;


//part 2
function checkSeats(seats){
    if(seats === 0){
        return "All Full";
    }
    else if(seats >=1 && seats<=5) {
        return "Almost FULL";
    }
    else{
        return"Available";
    }
}


console.log(checkSeats(availableSeats));
console.log(checkSeats(availableSeats+3));

//part 3
console.log(availableSeats===4);
console.log(availableSeats==='4');

