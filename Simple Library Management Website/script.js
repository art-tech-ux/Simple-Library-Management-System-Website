const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");

bookForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    addBook(title, author);

    bookForm.reset();
});

function addBook(title, author) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${title}</td>
        <td>${author}</td>
        <td>Available</td>
        <td>
            <button onclick="borrowBook(this)">Borrow</button>
            <button onclick="deleteBook(this)">Delete</button>
        </td>
    `;

    bookList.appendChild(row);
}

function borrowBook(button) {
    const row = button.parentElement.parentElement;
    const statusCell = row.children[2];

    if (statusCell.textContent === "Available") {
        statusCell.textContent = "Borrowed";
    } else {
        statusCell.textContent = "Available";
    }
}

function deleteBook(button) {
    const row = button.parentElement.parentElement;
    row.remove();
}
