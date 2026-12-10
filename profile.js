// profile.js - Althea's profile card
const firstName = "Althea";
const city = "Orion";
let ageInEarthYears = 142;
let sessionsDone = 2;
const isExplorer = true;

// Updating let variable
sessionsDone = 3;

// Printing profile card with template literal
console.log(`Greetings, I am ${firstName} from ${city}. I am ${ageInEarthYears} Earth years old, completed ${sessionsDone} sessions, and explorer status is ${isExplorer}.`);

// Checking types of three variables
console.log(typeof firstName);
console.log(typeof ageInEarthYears);
console.log(typeof isExplorer);
