
const price = 110;

const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const form = document.getElementById("orderForm");

// Automatic price calculation
quantity.addEventListener("input", function () {
    let plates = Number(quantity.value);

    if (plates < 1 || !Number.isInteger(plates)) {
        total.innerText = 0;
        return;
    }

    total.innerText = plates * price;
});

// WhatsApp order
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const plates = Number(quantity.value);

    if (!name || !phone || !address || plates < 1 ||
        !Number.isInteger(plates)) {
        alert("Please fill all details correctly!");
        return;
    }

    const amount = plates * price;

    const message =
`Namaste Khatu Shyam Tiffin Service!

New Order Received

Customer Name: ${name}
Mobile Number: ${phone}
Delivery Address: ${address}

Tiffin Details:
2 Sabji, 4 Roti, Chawal, Aachar, Salad

Number of Plates: ${plates}
Price Per Plate: Rs. 110
Total Amount: Rs. ${amount}

Please confirm my order.`;

    const whatsappNumber = "918851146563";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});
