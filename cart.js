// function cart(){
//     console.log(localStorage.length);
    
//     str = ``
//     for(i=0;i<localStorage.length;i++){
//         const key = localStorage.key(i)
//         console.log(i);
//         const value = JSON.parse(localStorage.getItem(key))
//         console.log(value);
//         str += `
//         <div>${value.title}</div>
//          <img src="${value.thumbnail}" alt="">
//         <div>${value.price}</div>
//         <div>${value.category}</div>
//         <div>${value.description}</div>
//         <button>Remove</button>
//         `

//         document.getElementById('box').innerHTML=str  
        
        

//     }
// function removeItem(key) {
//     console.log('removing item with key:',key);
    
//     localStorage.removeItem(key);
//     console.log('item removed.re-rendering cart...');
    
//     cart();
// }


    
// }cart()

// // 
async function loadCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = [...new Set(cart)];
    let container = document.getElementById("cartContainer");
    let totalElement = document.getElementById("totalPrice");

    if (cart.length === 0) {
        container.innerHTML = "<h2>No items in cart</h2>";
        totalElement.innerHTML = "Total: ₹0";
        return;
    }

    let str = "";
    let total = 0;

    for (let id of cart) {
        let res = await fetch(`https://dummyjson.com/products/${id}`);
        let data = await res.json();

        total += data.price;

        str += `
            <div class="card">
                <h2>${data.title}</h2>
                <img src="${data.thumbnail}" width="150">
                <h3>Price: ₹${data.price}</h3>
                <p>${data.description}</p>
<div class="category">${data.category} </div>
                <button onclick="removeItem(${id})">Remove</button>
            </div>
            <hr>
        `;
    }

    container.innerHTML = str;
    totalElement.innerHTML = `Total: ₹${total}`;
}

function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function placeOrder() {
    localStorage.removeItem("cart");
    window.location.href = "success.html";
}

loadCart();