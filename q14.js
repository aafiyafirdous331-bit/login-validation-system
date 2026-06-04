let courses = ["JavaScript", "Python", "Java", "HTML"];

let filteredCourses = courses.filter(course =>
  course.includes("Java")
);

console.log(filteredCourses);