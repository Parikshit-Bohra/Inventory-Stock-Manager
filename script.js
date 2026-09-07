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
