
const form = document.getElementById("expense-form");
const amount = document.getElementById("amount");
const description = document.getElementById("description");
const category = document.getElementById("category");
const expenseList = document.getElementById("expense-list");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const expense = {
        amount: amount.value,
        description: description.value,
        category: category.value
    };

    localStorage.setItem(
        expense.description,
        JSON.stringify(expense)
    );

    showExpenseOnScreen(expense);

    form.reset();
});

function showExpenseOnScreen(expense) {
    const li = document.createElement("li");

    li.className =
        "list-group-item d-flex justify-content-between align-items-center";

    li.textContent =
        `${expense.amount} - ${expense.description} - ${expense.category}`;

    const buttonDiv = document.createElement("div");

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-sm me-2";
    deleteBtn.textContent = "Delete";

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-warning btn-sm";
    editBtn.textContent = "Edit";

    buttonDiv.appendChild(deleteBtn);
    buttonDiv.appendChild(editBtn);

    li.appendChild(buttonDiv);

    expenseList.appendChild(li);

    deleteBtn.addEventListener("click", function () {
        localStorage.removeItem(expense.description);
        expenseList.removeChild(li);
    });

    editBtn.addEventListener("click", function () {
        amount.value = expense.amount;
        description.value = expense.description;
        category.value = expense.category;

        localStorage.removeItem(expense.description);
        expenseList.removeChild(li);
    });
}