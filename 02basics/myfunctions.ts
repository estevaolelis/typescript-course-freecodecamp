function addTwo(num: number): number {
  return num + 2;
}

function getUpper(val: string): string {
  return val.toUpperCase();
}

function signUpUser(name: string, email: string, isPaid: boolean) {}

let loginUser = (name: string, email: string, isPaid: boolean = false) => {};

addTwo(2);
getUpper("Estêvão");

signUpUser("Estêvão", "estevao@email.com", false);
loginUser("e", "e@e.com");

// function getValue(myValue: number) {
//   if (myValue > 5) {
//     return true;
//   }
//   return "200 OK";
// }

const getHello = (s: string):string => { return "" } 

const heroes = ["thor", "spider-man", "iron-man"]

let eachHero = heroes.map(hero => {
    return `hero is ${hero}`
})