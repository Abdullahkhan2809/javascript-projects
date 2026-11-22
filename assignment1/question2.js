const sessions = [
  { title: "HTML Forms", track: "Frontend", seats: 8 },
  { title: "JavaScript Events", track: "Frontend", seats: 3 },
  { title: "Python for Data", track: "AI", seats: 10 }
];

// part A
let filterSessions = sessions.filter((session)=> session.track==="Frontend");
console.log(filterSessions);

let mapsession=sessions.map((session)=>session.title);
console.log(mapsession);


//part B
let totalSeats= sessions.reduce((total,session)=>total+session.seats,0 );
console.log(totalSeats);

//part C
const {title, track}=sessions[0]

console.log(title);
console.log(track);

const updatedsession=[
    ...sessions,
    {
           title: "React Basics", track: "Frontend", seats: 6 
    }
];

console.log(updatedsession);
console.log(sessions);


//part D
console.log(`${sessions[0].title} has ${sessions[0].seats} seats`);


