const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros)

const all_new_hero = marvel_heros.concat(dc_heros)
console.log(all_new_hero);


const all_new_heros = [...marvel_heros, ...dc_heros]
// console.log(all_new_heros)


// want to plan array
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const plan_another_array = another_array.flat(Infinity);
// console.log(plan_another_array)


// convert the string in to Array
console.log(Array.isArray("Radhe"))   //check in array and return true or false
console.log(Array.from("RadheKrishna"))
console.log(Array.from({name: "Radhe"}))   // this type return the empty list []


// suppose i have mulitple variable want to convert in to array

const score1 = 100;
const score2 = 200;
const score3 = 300;

console.log(Array.of(score1, score2,score3))