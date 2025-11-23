//1
// a- Find all images in page by two ways (document default collection and document methods)
var img_1 = document.getElementsByTagName("img");
console.log(img_1);
var img_2 = document.querySelectorAll("img");
console.log(img_2);
// b- Find all options for City drop down list  
var option_1 = document.getElementsByName("City")[0].options;
console.log(option_1);

var option_2 = document.querySelectorAll('select[name="City"] option');
console.log(option_2)

//c- Find all rows for second table in page  
var secondTRow_1 = document.querySelectorAll("table.bPink tr")
console.log(secondTRow_1)

// d- Find all elements that contain class name fontBlue

var fontBlue = document.getElementsByClassName("fontBlue");

//2 
// a) Get first anchor inside the second table, change href & text
var firstAnchor = document.getElementsByTagName("table")[1].getElementsByTagName("a")[0];
firstAnchor.href = "https://www.facebook.com";
firstAnchor.textContent = "Facebook";


// b) Find last image and change its borders to solid pink 2px

var images = document.getElementsByTagName("img");
var lastImage = images[images.length - 1];
lastImage.style.border = "2px solid pink";

// c) Create function to find all checked checkboxes in UserData form
function showChecked() {
    var form = document.getElementById("UserData");
    var checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
    var values = [];
    for (var i = 0; i < checkboxes.length; i++) {
        values.push(checkboxes[i].value);
    }
    alert("Checked values: " + values.join(", "));
}
showChecked();

// d) Find element with id "example" and change background to pink
document.getElementById("example").style.backgroundColor = "pink";
