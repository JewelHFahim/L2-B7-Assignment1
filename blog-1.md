# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

=>
any labeled a "type safety hole, because its totaly disabled 'TypeScript' type safety mechanism. IT say's to TypeScript trus us, but dont handle or check anythings. Then code acts like JavaScript. It dont warn any error while still remain errors in code. We can call any method or any variables that dont exits, but it wont give use any warning. If we use 'any' for type safety, in runtime we may get errors. Like in code in a string value, we used .toFixed(),  It will show error in runtime but not in code beacuse of any type. For using 'any' type we wont get any auto suggetions, beacuse 'any type' dont about values. In large project and multiple member code base it will generate more issue and real bugs findout will be more difficult.

'unknown' the safer choice for handling unpredictable data because it offers to use any type but force type narrowing. Like - typeof or instanceof. initial time if we dont know type of data we can assign 'unknown'. we cant call any methods, properties or funtions without verifying it.

Type narrowing is the process where Typescript refines a broad type into more specific based on type conditions. There are so many techniq for narrowing.
Some of them typeof (string, number, boolean, undefine) etc.

# Example:
const typeChecker = (value: unknown) => {
  if (typeof value === "number") {
    console.log(`It's a Number`);
  }
  if (typeof value === "string") {
    console.log(`It's String`);
  } else {
    console.log("Wrong input");
  }
};

typeChecker('Apple);
typeChecker(100);
typeChecker(null)
