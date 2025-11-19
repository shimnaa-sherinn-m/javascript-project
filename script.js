async function fetchdata(){
    try {
        const res = await fetch('https://dummyjson.com/products')
        console.log(res);
        const products = await res.json()
        console.log(products);
        str =``
        products.products.map((pro)=>{

         str+=`

        <a href="./details.html?id=${pro.id}">
        
        <div class="card">
         <h1>${pro.title}</h1>


        <img src=${pro.thumbnail} alt="">

        <h4>${pro.price}</h4>

        <p>${pro.description}</p>


        <div class="category">${pro.category} </div>
         </div>
        
        </a>
        

         
         `   





        })

        document.getElementById('container').innerHTML=str




    } catch (error) {
        console.log(error);
        
        
    }
}
fetchdata()