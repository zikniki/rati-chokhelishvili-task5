// 1. დაწერე ფუნქცია , რომელიც არგუმენტად იღებს sec-ს და ითვლის უკუსვლით იქმადე სანამ 0-მდე არ მივა

function countdown(sec) {
  if (sec <= 0) {
    console.log("0");
    return;
  }
  
  console.log(sec);
  setTimeout(() => {
    countdown(sec - 1);
  }, 1000);
}

// countdown(5);






// 2. დაწერე ფუქნცია ფუქნციას გადააწოდე რიცხვი  და ასევე ლოგე რენდომული რიცხვი იქამდე სანამ ეს გადაცემული და რენდომ რიცხვი არ. დაემთხვევა ერთმამენთს

function guessRandomNumber(targetNumber) {
  function generateNext() {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    console.log(`Generated ${randomNum}`);
    
    if (randomNum === targetNumber) {
      console.log(`Success! Found ${targetNumber}`);
      return;
    }
    
    setTimeout(generateNext, 200);
  }
  
  generateNext();
}

// guessRandomNumber(7);





// 3.და წერე ფუქნცია რომელიც მიიღებს n და callback-ს როცა n > 27-ზე გაუშვი ეს callback-ი რომელიც დააკონსოლებს რომ ეს ნამდვილად მეტია 27-ზე სხვა შემთხვევაში დააკონსოლე რომ n ნაკლებია
function checkNumberAndCallback(n, callback) {
  if (n > 27) {
    callback();
  } else {
    console.log("n ნაკლებია 27-ზე");
  }
}

function greaterThan27Callback() {
  console.log("მეტია 27-ზე");
}

checkNumberAndCallback(30, greaterThan27Callback);





// 4.დაწერე ფუქნცია რომელიც პარამეტრად მიიღებს API და დააბრუნებს ამ API-ში მყოფ  4 - users. https://jsonplaceholder.typicode.com/users დაწერე ორივენაირად than/catch & async/await

// Using then/catch approach
function getFirst4UsersPromise(apiUrl) {
  return fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(users => {
      return users.slice(0, 4);
    })
    .catch(error => {
      console.error('Error fetching users:', error);
      throw error;
    });
}

// Using async/await approach
async function getFirst4UsersAsync(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    return users.slice(0, 4);
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}




// 5) დააწყვილე reduce-თი ცალკე ვისი ასაკიც მეტია 10 ზე და ვისი ასაკიც ნაკლებია 20
let people = [
  { name: "Giorgi", age: 25 },
  { name: "Nika", age: 15 },
  { name: "Mariam", age: 30 },
  { name: "Luka", age: 18 }
];

let sortByage = people.reduce((acc, person) => {
  if (person.age > 10 && person.age < 20) {
    if (!acc.between10and20) acc.between10and20 = [];
    acc.between10and20.push(person);
  } else{
    if (!acc.over20andless10) acc.over20andless10 = [];
    acc.over20andless10.push(person);
  }
  return acc;
}, {});

console.log(sortByage);





// 6. დაწერე ფუნქცია რომელიც მიიღებს ორ რიცხვს და callback-ს. თუ პირველი მეტია მეორეზე გაუშვი callback და დაუბეჭდე "მეტია", სხვა შემთხვევაში "ნაკლები ან ტოლია".
function compareNumbers(num1, num2, callback) {
  if (num1 > num2) {
    callback("მეტია");
  } else {
    console.log("ნაკლები ან ტოლია");
  }
}

function printResult(message) {
  console.log(message);
}


compareNumbers(10, 5, printResult); 





// 7.დაწერე reduce, რომელიც დააჯგუფებს - ცალკე 20-ზე მეტ ფასიან რიცხვებს და 
// ცალკე 20-ზე ნაკლები ან ტოლი ფასიანი ნივთები
let products = [
  { name: "Mouse", price: 15 },
  { name: "Keyboard", price: 45 },
  { name: "USB Cable", price: 7 },
  { name: "Headphones", price: 29.9 },
  { name: "Webcam", price: 52 }
];

let groupedProduct = products.reduce((acc, product) =>{
    if(product.price > 20){
      if(!acc.moreThan20) acc.moreThan20 = []
        acc.moreThan20.push(product)
      }
    else{
      if(!acc.lessThan20) acc.lessThan20 = []
        acc.lessThan20.push(product)
      }
    return acc
},{})

console.log(groupedProduct)