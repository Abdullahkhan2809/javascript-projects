function repeat(time, callback){
    for (let i = 0; i < time; i++) {
        callback();
        
    }

}

function helloWorld() {
    console.log("hey its me abdullah khan");
    
}

repeat(5,helloWorld)


//part B
function makeCounter(){
    let count=0;
    return {
        increament(){
            count++;
        },
        getCount(){
            return count;
        }
    }
}

const counter=makeCounter();

counter.increament();
console.log(counter.getCount());


counter.increament();
console.log(counter.getCount());


//part C
const person= {
    name:"Abdullah",
    method: function(){
        console.log(this.name);
        
    },
    arrowmethod: ()=>{
        console.log(this.name);
        
    }
}

person.arrowmethod();
person.method();


//part D
class session {
    constructor(seats) {
        this.seats=seats;
    }

    checkseats(){
        if(this.seats<0){
            throw new Error("not available...!");
        }
        return "valid seats";
    }
}

const seat=new session(-3);

try {
    console.log(seat.checkseats());
    
} catch (e) {
    console.log("throw:",e.message);
    
}