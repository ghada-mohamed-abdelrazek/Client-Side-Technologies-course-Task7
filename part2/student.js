var students = [
    { name: "Ali", age: 20, Crs: "CS" },
    { name: "Sara", age: 22, Crs: "Math" },
    { name: "Omar", age: 19, Crs: "Physics" },
    { name: "Laila", age: 21, Crs: "CS" },
    { name: "Hassan", age: 23, Crs: "Engineering" },
    { name: "Mona", age: 20, Crs: "Biology" },
    { name: "Kareem", age: 24, Crs: "Math" },
    { name: "Noor", age: 18, Crs: "CS" }
];
// 1- list Students in table with header of name , age , course 
function displayStudents(list) {
    var table = document.getElementById("studentList");
    table.innerHTML = "<tr><th>Name</th><th>Age</th><th>Course</th></tr>";

    for (var i = 0; i < list.length; i++) {
    var row = "<tr><td>" + list[i].name + "</td><td>" + list[i].age + "</td><td>" + list[i].Crs + "</td></tr>";
    table.innerHTML += row;
    }
}

// 2- enable text form for user to search for user by  name or course 
function searchStudents() {
    var text = document.getElementById("search").value.toLowerCase();
    var filtered = students.filter(function(stu) {
    return stu.name.toLowerCase().includes(text) || stu.Crs.toLowerCase().includes(text);
    });
    displayStudents(filtered);
}

// 3- add dropdown list to sort students by age and by name and reflect result on table   
function sortStudents() {
    var sortBy = document.getElementById("sortSelect").value;
    var sorted = students.slice();
    if (sortBy === "name") {
        sorted.sort(function(a, b) {
        return a.name.localeCompare(b.name);
    });} else if (sortBy === "age") {
        sorted.sort(function(a, b) {
        return a.age - b.age;
    });}
    displayStudents(sorted);
}

displayStudents(students);