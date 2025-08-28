const book = {
  author: "Arthur Konan Doyle",
  title: "Sherlock Holmes",
  pages: 333,
};

console.log(book.author);
console.log(book.title);
console.log(book.pages);

book.isAvailable = true;

function printObject(obj) {
  for (const [key, value] of Object.entries(obj)) {
    console.log(`${key}: ${value}`);
  }
}

printObject(book);

const user = {
  profile: {
    email: "some@email.com",
  },
};

if (user.role !== undefined) {
  console.log("User has role field");
} else {
  console.log("User does not have role field");
}

function countProperties(obj) {
  return Object.keys(obj).length;
}

console.log(countProperties(book));

const settings = {
  width: 1080,
  height: 1920,
  screenSize: 24,
  model: "LG",
};

const settingsCopy = { ...settings };

settings.origin = "China";

console.log(settings);
console.log(settingsCopy);

function objValues(obj) {
  return Object.values(obj);
}

console.log(objValues(book));
