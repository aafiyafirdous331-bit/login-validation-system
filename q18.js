let user1 = {
  name: "Aafiya",
  age: 20
};

let user2 = {
  city: "Patna"
};

let mergedUser = { ...user1, ...user2 };

console.log(mergedUser);