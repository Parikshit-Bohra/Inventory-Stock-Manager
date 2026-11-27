let customers = JSON.parse(localStorage.getItem("customers")) || [];

const saveButton = document.getElementById("saveCustomerBtn");
const customerResult = document.getElementById("customerResult");
const customerTableBody = document.getElementById("customerTableBody");

function displayCustomers() {

    customerTableBody.innerHTML = "";

    customers.forEach(function(customer, index) {

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${customer.name}</td>
                <td>${customer.businessName}</td>
                <td>${customer.phone}</td>
                <td>${customer.email}</td>
                <td>
                <button class="delete-btn" data-index="${index}">Delete</button>
                </td>
            </tr>
        `;

        customerTableBody.innerHTML += row;
    });
}

saveButton.addEventListener("click", function() {

    const customerName = document.getElementById("customerName").value;
    const businessName = document.getElementById("businessName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const gstin = document.getElementById("gstin").value;
    const pinCode = document.getElementById("pinCode").value;
    const address = document.getElementById("address").value;

    const customer = {
        name: customerName,
        businessName: businessName,
        phone: phone,
        email: email,
        gstin: gstin,
        pinCode: pinCode,
        address: address,
    };

    customers.push(customer);

    localStorage.setItem("customers", JSON.stringify(customers));

console.log(customer);
console.log(customers);

displayCustomers();

});

const customerSearch = document.getElementById("customerSearch");
customerSearch.addEventListener("input", function() {
    const searchText = customerSearch.value.toLowerCase();
    customerTableBody.innerHTML = "";
    customers.forEach(function(customer, index) {

        if (
            string(customer.name || "").toLowerCase().includes(searchText) ||
            string(customer.businessName || "").toLowerCase().includes(searchText) ||
            string(customer.phone || "").includes(searchText) ||
            string(customer.email || "").toLowerCase().includes(searchText) ||
            string(customer.gstin || "").toLowerCase().includes(searchText) ||
            string(customer.pinCode || "").includes(searchText) ||
            string(customer.address || "").toLowerCase().includes(searchText)
        ) {

            const row = `
            <tr> 
            <td>${index + 1}</td>
            <td>${customer.name}</td>
            <td>${customer.businessName}</td>
            <td>${customer.phone}</td>
            <td>${customer.email}</td>
            <td>${customer.gstin}</td>
            <td>${customer.pinCode}</td>
            <td>${customer.ADD}</td>
            <td>
            <button class="delete-btn" data-index="${index}">Delete</button>
            </td>
            </tr>
            `;

            customerTableBody.innerHTML += row;

        }
    });
});

document.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const index = event.target.getAttribute("data-index");

        customers.splice(index, 1);

        localStorage.setItem("customers", JSON.stringify(customers));

        displayCustomers();
    }
})