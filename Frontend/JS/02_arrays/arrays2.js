// Arrays some more methods --> isArray , from , of


marvel_heros.push(dc_heros)
/*
[
    "suryansh",                       // Index 0
    "kishore",                        // Index 1
    "jaishree",                       // Index 2
    ["Student", "Job", "Housewife"]   // Index 3 (the entire occupation array)
    ]
    */
   console.log(marvel_heros[3][0]) // not a=correct way to merge 
   
   // const marvel_heros = ["thor", "ironman", "spiderman"]
   // const dc_heros = ["superman", "flash", "batman"]
   const all_heros = marvel_heros.concat(dc_heros)
   console.log(all_heros);
   
   console.log(typeof all_heros);
   
   // Easiet way --> spread 
   
const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

const all_new_heros = [...marvel_heros, ...dc_heros]
console.log(all_new_heros)

// to get array , if although it has array inside array.

const another_array =[1,2,3,[4,5,6,[7,8,9]]]
const real_another_array = another_array.flat(Infinity) // we use infinity to check all the possible arrays inside arrays 
console.log(real_another_array)

//% is.Array --> it is an boolean which tells is it array or not.

console.log(Array.isArray("Suryansh"))

// to make it array use from

console.log(Array.from("Suryansh"))
console.log(Array.from({name:"Suryansh"})) // an interescting case. , use to make arrays from keys and other things.

//%  Array.from() Methods
// write table of 3 from array.from() methoods ( we will be using callback function for this)
console.log(Array.from([1,2,3,4,5,6,7,8,9,10], (x)=>3*x ))

//%  Array.of()
// created an array using Array.of()
let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3 ))

