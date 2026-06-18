const title = document.getElementById("title");


const firstParagraph = document.querySelector(".text");


const allParagraphs = document.querySelectorAll(".text");

console.log(title);
console.log(firstParagraph);
console.log(allParagraphs);



document.getElementById("changeBtn").addEventListener("click", () => {

    // Text Content
    title.textContent = "newnewnewew";

    // HTML Content
    firstParagraph.innerHTML = "<b>Updated Paragraph</b>";

    // CSS Style
    title.style.color = "green";
    title.style.fontSize = "30px";
});



document.getElementById("addBtn").addEventListener("click", () => {

    const newDiv = document.createElement("div");

    newDiv.textContent = "New Element ";
    newDiv.classList.add("box");

    document.getElementById("container").appendChild(newDiv);
});



document.getElementById("removeBtn").addEventListener("click", () => {

    const element = document.querySelector(".box");

    if (element) {
        element.remove();
    }
});


document.getElementById("changeBtn").addEventListener("click", () => {
    console.log("Button Clicked");
});


document.getElementById("nameInput").addEventListener("input", (e) => {
    document.getElementById("output").textContent =
        "You typed: " + e.target.value;
});


document.getElementById("myForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
});