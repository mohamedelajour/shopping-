let ProductsInCart = localStorage.getItem("productsInCart")
let allProducts = document.querySelector(".list1")

if(ProductsInCart){
    let item = JSON.parse(ProductsInCart) ;
    drawCartProducts(item);
}

function drawCartProducts(list1)
{
    let y = list1.map((item) => {
         return `
        <div class="divp1" price="1000" >
        <div class="remov">
          <div style="width: 50%;height:  70%; padding: 0% ; margin:auto; margin-top: 10%;" >
           <img src="${item.imageUrl}"alt="jj" width="100%" height="100%"> </div>
  
  </div>
  <div class="remov"> 
    <div style="font-size: 17px;font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;  ">  
         <h5></h5>

     <h5>Product :${item.title}</h5>
        <h5>Price :${item.price}</h5>
        <h5>Category :${item.category}</h5>
      </div>
      <div style="    display: flex;
      flex-direction:row;
      flex-wrap: wrap;
      justify-content:space-between; font-size: 18px;font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;">
      <h5 style="margin-top: 10px;">      <p style="display: inline;font-size: 25px;">${item.numbrx}</p>

          
      </div>
    </div>
          </div> 
       `

    })
    allProducts.innerHTML =y;

    
}
 drawCartProducts(allProducts);
