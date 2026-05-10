// ###########> solution - 1 ###########
const numbers: number[] = [1, 2, 3, 4, 5, 6];

const filterEvenNumbers = (arr: number[]) => {
  const evenNumbers: number[] = [];

  arr.forEach((num) => {
    if (num % 2 === 0) evenNumbers.push(num);
  });

  return evenNumbers;
};

filterEvenNumbers(numbers);

// ###########> solution - 2 ###########

const reverseString = (input: string) => {
  return input.split("").reverse().join("");
};

reverseString("typescript");

// ###########> solution - 3 ###########

type StringOrNumber = string | number;

const checkType = (input: StringOrNumber) => {
  if (typeof input === "number") {
    return "Number";
  } else if (typeof input === "string") {
    return "String";
  }
};

checkType(22);

// ###########> solution - 4 ###########

type User = {
  id: number;
  name: string;
  age: number;
};

const user: User = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T>(obj: T, key: keyof T) => {
  return obj[key];
};

getProperty(user, "name");

// ###########> solution - 5 ###########

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const myBook: Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

const toggleReadStatus = (book: Book) => {
  return { ...book, isRead: true };
};
toggleReadStatus(myBook);

// ###########> solution - 6 ###########
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

// ###########> solution - 7 ###########

const arr1: number[] = [1, 2, 3, 4, 5];
const arr2: number[] = [3, 4, 5, 6, 7];

const getIntersection = (input1: number[], input2: number[]) => {
  const newArray: number[] = [];

  input1.forEach((element) => {
    if (input2.includes(element)) {
      newArray.push(element);
    }
  });

  return newArray;
};

getIntersection(arr1, arr2);



