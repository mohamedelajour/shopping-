
let userInfo = document.querySelector ("#user_info")
let userD = document.querySelector ("#user")
let links = document.querySelector ("#links")

if (localStorage.getItem("First")){
    links.remove()
    userInfo.style.display ="block"
    
    userD.innerHTML = localStorage.getItem("First")
}
///////////////

let logOutBtn=document.querySelector("#logout")
logOutBtn.addEventListener("click",function(){
localStorage.clear();
setTimeout(() =>{


window.location="login.html"
},1500)

})
////////////////////////////////////////////////////////////////////////////////
let allProducts = document.querySelector(".list1")
let list1 = [
    {
        id:1,
        title: "FE11",
        category: "black",
        imageUrl : "img/owct0bh8m9941.webp",
        price :"9%",
        numbrx :"1",

    },
    {
        id:2,
        title: "FE12",
        category: "red",
        imageUrl : "img/il_1080xN.6076131955_558v.jpg",
        price :"4$",
        numbrx :"1",

    },
    {
        id:3,
        title: "watch32",
        category: "blue",
        imageUrl : "img/16384239129446724ab82c05d4cbac8d12c3e944c6_thumbnail_405x552.jpg",
        price :"5%",
        numbrx :"1",

    },
    {
        id:4,
        title: "car19",
        category: "grey",
        imageUrl : "img/R.jpg",
        price :"15%",
        numbrx :"1",

    },
    {
        id:5,
        title: "car19",
        category: "grey",
        imageUrl : "img/16384239129446724ab82c05d4cbac8d12c3e944c6_thumbnail_405x552.jpg",
        price :"15%",
        numbrx :"1",

    },   {
        id:6,
        title: "car19",
        category: "grey",
        imageUrl : "img/2ddddaadd1a24a98b8c50180be5a8ed9.webp",
        price :"15%",
        numbrx :"1",

    },   {
        id:7,
        title: "car19",
        category: "grey",
        imageUrl : "img/A3632AX_23SM_NM28_01_01.avif",
        price :"15%",
        numbrx :"1",

    },   {
        id:8,
        title: "car19",
        category: "grey",
        imageUrl : "img/135-151019-fashionable-trousers-wide-leather-2.png",
        price :"15%",
        numbrx :"1",

    },   {
        id:9,
        title: "car19",
        category: "grey",
        imageUrl : "img/c83620e7c3041d70a4efd0b4a6178117.jpg",
        price :"15%",
        numbrx :"1",

    },   {
        id:10,
        title: "car19",
        category: "grey",
        imageUrl : "img/1916717260_zm.jpg",
        price :"15%",
        numbrx :"1",

    },   {
        id:11,
        title: "car19",
        category: "grey",
        imageUrl : "img/nike-precision-5-basketball-shoes.jpg",
        price :"15%",
        numbrx :"1",

    },
    {
        id:12,
        title: "car19",
        category: "grey",
        imageUrl : "img/Swift_Run_Shoes_Black_ID4981_01_standard.avif",
        price :"15%",
        numbrx :"1",

    },
    {
        id:12,
        title: "car19",
        category: "grey",
        imageUrl : "img/Swift_Run_Shoes_Black_ID4981_01_standard.avif",
        price :"15%",
        numbrx :"1",

    },    {
        id:12,
        title: "car19",
        category: "grey",
        imageUrl : "img/Swift_Run_Shoes_Black_ID4981_01_standard.avif",
        price :"15%",
         numbrx :"1",

    },
     {
        id:12,
        title: "carmmm19",
        category: "grey",
        imageUrl : "img/Swift_Run_Shoes_Black_ID4981_01_standard.avif",
        price :"15%",
         numbrx :"1",

    },

]
function drawItems (){
    let y = list1.map((item) => {
        return `
        <div class="divp" price="1000" >
    <div style="width: 100%;height:  70%; padding: 0% 5%;" > <img src="${item.imageUrl}" alt="jj" width="100%" height="100%"></div>
    <div style="margin-left: 15px ; margin-right: 15px ;margin-top: 10px;height: 18%;background-color: rgb(255, 255, 255);" >
        <h5>Product :${item.title}</h5>
        <h5>Price :${item.price}</h5>
        <h5>Category :${item.category}</h5>
       </div>  
       <div style="margin-left: 15px; margin-right: 15px; height: 10%;background-color: rgb(255, 255, 255);" >   

            <div style="float: left;">    <button type="Add to Cart" class="btn btn-primary" onClick="addToCart(${item.id})" style="margin-top: 11px; width: 150px; "> Add to Cart </button></div>
            <div style="float: right; margin-right: 15px; background-color: rgb(255, 255, 255); width: 10%; height: 30px;margin-top: 15px; text-align: center; ">  
                     <a href="#" style="color: #000;;"><i style="font-size: 25px;" class="fa-regular fa-heart"></i></a>  
</a>  
            </div>
    </div></div >`
    
    })
    allProducts.innerHTML = y;
}

drawItems ()
let badge = document.querySelector(".badge p")
let badge1 = document.querySelector(".badge")
let addItem =[];
// let numbrx = 0
    if(localStorage.getItem=("username")){
        function addToCart(id){

            let choosenItem = list1.find((item) => item.id === id );
            cartProductDiv.innerHTML += `<p id="p1" style="display:inline;font-size: 25px;" >${choosenItem.title}
            <p style="
            display:inline;margin-left: 15px;font-size: 25px;">${choosenItem.numbrx}</p>
            </p>`

addItem =[...addItem,choosenItem]
localStorage.setItem("productsInCart",JSON.stringify(addItem) )

            let cartProductlength =document.querySelectorAll(".carts_products div #p1")
            badge1.style.display="block"
            badge.innerHTML =cartProductlength.length

        
        }    }else {
        window.location ="login.html"
    }

let cartProductDiv = document.querySelector(".carts_products div")

//////////////////////////////////////////////////////////////////////////
let shoppingCartIcon = document.querySelector(".shopping_cart")
let cartsProducts = document.querySelector(".carts_products")
shoppingCartIcon.addEventListener("click", opencart)

function opencart(){
     if(cartProductDiv.innerHTML !=""){
         if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"
         }else {
            cartsProducts.style.display="block"
         }
     } 
}

///////////////////////////////////////////////////////////////////////////





