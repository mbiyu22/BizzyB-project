let product = {
    data: [
        {
            productName:"Air force 1",
            category:"Sneakers",
            price:"2500",
            image:"air force 1.jpg",
        },

        {
            productName:"Air force 2",
            category:"Sneakers",
            price:"2000",
            image:"air-force 2.jpg",
        },
        {
            productName:"Air Jordan",
            category:"Sneakers",
            price:"3000",
            image:"air-jordan.jpg",
        },
        {
            productName:"Cat stars",
            category:"Sandles",
            price:"2500",
            image:"cat-stars.jpg",
        },
        {
            productName:"Air force 1",
            category:"Sandles",
            price:"5000",
            image:"crossbeidge.jpg",
        },
        {
            productName:"Fabrik",
            category:"Kids",
            price:"1000",
            image:"fabrik.jpg",
        },
        {
            productName:"Glitter Boots",
            category:"Kids",
            price:"1500",
            image:"glitter-boots.jpg",
        },
        {
            productName:"Gumboots",
            category:"Boots",
            price:"500",
            image:"gumboots.jpg",
        },
        {
            productName:"Lapals",
            category:"Sandles",
            price:"4000",
            image:"lapals.jpg",
        },
        {
            productName:"leather Wise",
            category:"Sandles",
            price:"3500",
            image:"leather-wise.jpg",
        },
        {
            productName:"Lowcut boots",
            category:"Boots",
            price:"2500",
            image:"lower-cut heels.jpg",
        },
        {
            productName:"mini clogs",
            category:"Sandles",
            price:"1200",
            image:"mini-clogs.jpg",
        },
        {
            productName:"New Balance",
            category:"Sneakers",
            price:"2500",
            image:"newbalance.jpg",
        },
        {
            productName:"Nike superior",
            category:"Sneakers",
            price:"3000",
            image:"nike-superior.jpg",
        },
        {
            productName:"Classis timbers",
            category:"Boots",
            price:"4700",
            image:"old school-timberland.jpg",
        },
        {
            productName:"Oxford Boots",
            category:"Boots",
            price:"3500",
            image:"oxford-boots.jpg",
        },
        {
            productName:"Pink stones",
            category:"Kids",
            price:"1500",
            image:"pink-stones.jpg",
        },
        {
            productName:"SB dunks",
            category:"Sneakers",
            price:"2700",
            image:"sb-dunks.jpg",
        },

        {
            productName:"Stones and Bones",
            category:"Kids",
            price:"2000",
            image:"stones-and-bones.jpg",
        },
        {
            productName:"Zipped-lowcut",
            category:"Boots",
            price:"3550",
            image:"zipped-lowcut.jpg",
        },

    ],
};

for (let i of product.data){

    let card = document.createElement("div");
    
    card.classList.add("card", i.category,"hide");

    let imgContainer = document.createElement("div");

    imgContainer.classList.add("image-container");

    let image= document.createElement("img");

    image.setAttribute("src", i.image);

    imgContainer.appendChild(image);

    card.appendChild(imgContainer);

    let container=document.createElement("div")
    container.classList.add("container");

    let name=document.createElement("h5");
    name.classList.add("product-name");
    name.innerText=i.productName.toUpperCase();

    container.appendChild(name);

    let price =document.createElement("h6");
    price.innerText= i.price + " ksh ";
    container.appendChild(price);

    card.appendChild(container);

    document.getElementById("products").appendChild(card);
   

} 

function filterProduct(value){
    let buttons=document.querySelectorAll(".button_value");
    buttons.forEach((button) => {
        if(value.toUpperCase()==button.innerText.toUpperCase()){
            button.classList.add("active");
        
        }

        else{
            button.classList.remove("active")
        }


    });

    let element = document.querySelectorAll(".card");

    element.forEach((element) => {
        if(value=='all'){
            element.classList.remove("hide");
        }
        else{
            if(element.classList.contains(value)){
                element.classList.remove("hide");
            }
            else{
                element.classList.add("hide");
            }

        }
});
}

document.getElementById("search_btn").addEventListener
("click", () =>{
    let searchInput = document.getElementById
    ("search").value;
    let elements=document.querySelectorAll(".product-name");
    let cards=document.querySelectorAll(".card");
    let found=false;

    elements.forEach((element,index) => {
        if (element.innerText.includes(searchInput.toUpperCase())){
            cards[index].classList.remove("hide");
            found=true;
        }
        else{
            cards[index].classList.add("hide");
        }


    });

    if(!found){
        document.getElementById("no-results").style.display="block";
    } 
    else{
        document.getElementById("no-results").style.display="none";
    }
});



window.onload=() => {
    filterProduct("all");
}

