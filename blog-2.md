# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

Generic types allow to handle multiple data structure, rather then using strictly defined data structure in a method or funtion. It can reuseble for multiple data types. It define type when need to use, recieve type as argument. It keeps code clean, we can get auto suggetion using time, reduce redundent and repeated codes.

# Example:

const userAttendance = <T>(userInfo: T) => {
  return {
    attendace: true,
    ...userInfo,
  };
};

const user1: {id: number, name: string} = {
  id: 1,
  name: "Abul",
};

const res = userAttendance(user1);

console.log(res);