let total = 0;

function addItems(){
    let items = document.getElementById("items");
    let itemName = items.options[items.selectedIndex].text;
    let price = parseInt(items.value);
    let qty = parseInt(document.getElementById("qty").value);

    let itemtotal = price * qty;
    total += itemtotal;

    let tableBody = document.getElementById("tablebill")
                    .getElementsByTagName("tbody")[0];

    let row = document.createElement("tr");
    row.innerHTML = 
    `
    <td>${itemName}</td>
    <td>${qty}</td>
    <td>₹ ${price}</td>
    <td>₹ ${itemtotal}</td>
    `;
    tableBody.appendChild(row);

    document.getElementById("grandtotal").innerHTML = total;
}