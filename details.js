let url = window.location.href
let urlparams = new URLSearchParams(url.split('?')[1])
console.log(urlparams);
const id = urlparams.get('id')
console.log(id);



async function details() {
    let res = await fetch(`https://dummyjson.com/products/${id}`)
    data = await res.json()
    console.log(data);
     
      str=``
      
      str+=`

        
        <div class="card">
         <h1>${data.title}</h1>


        <img src=${data.thumbnail} alt="">

        <h4>${data.price}</h4>

<p>${data.description}</p>


        <div class="category">${data.category} </div>
         </div>
        
        
         <button class="buy-btn"  onclick="Addtocart(${data.id})">Buy Now</button>

         
         `   

         document.getElementById('con').innerHTML=str




        

    
}
details()


// function AddtoCart(){
//    console.log(data);
//    localStorage.setItem(data.id,JSON.stringify(data))
//    window.location.href='./cart.html'
   
// 
function Addtocart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "cart.html";
}