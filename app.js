
const container=document.getElementById("products-container");


function getProduct(list){
    container.innerHTML="";
list.forEach((item) => {

    container.innerHTML += `
        <div class="product-card">

            <img src="${item.image}" 
                 alt="${item.name}">

            <div class="product-info">

                <h2>${item.name}</h2>

                 <div class="price">
                    Rs. ${item.price}
                </div>

                <div class="rating">
                    ⭐ ${item.rating}  / 5
                </div>

            </div>

        </div>
    `;
})
}
getProduct(products)

function showProducts(brandName) {
  var filtered = products.filter((item) => {
    return item.name.toLowerCase() === brandName.toLowerCase();
  });
  getProduct(filtered)
  }
  const search = document.getElementById("search")

  search.addEventListener("input",() => {
    var value=search.value.toLowerCase()
   if(value==="") {
    getProduct(products)
    return
   }
    var filtered=products.find((item) => {
     return item.name.toLowerCase().includes(value)
   });
   if(filtered) {
    getProduct([filtered])
   } 
   else 
    {
    container.innerHTML="<h2>Product not find</h2>"
     }

});

