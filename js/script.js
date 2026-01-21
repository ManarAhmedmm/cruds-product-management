
let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')

let mood ='create'
let tmp ;
//console.log(title , price , taxes , ads , discount , total , count , category , submit )

//get total     
function getTotal()
{
 if(price.value != ''){
    let result = (+price.value + +taxes.value + +ads.value)- +discount.value
    total.innerHTML = result 
    total.style.background = "green"
 }
 else{
     total.innerHTML = '0'
     total.style.background = "#a00d02"
 }}        

//create product
//save local storage
let product ;
if(localStorage.product !=null){
    product= JSON.parse(localStorage.product)
}
else{
    product =[]
}

submit.onclick = function(){
    let newproduct = {
        title: title.value.toLowerCase(), 
        price: price.value,
        taxes: taxes.value ,
        ads :ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value, 
        category:category.value.toLowerCase(),
    }
    if(title.value != '' && price.value!='' && taxes.value!=''&& ads.value!=''&& discount.value!='' &&newproduct.count<=100){
  if(mood === 'create'){
        if(count.value>1){
        for(let i =0 ; i < count.value ; i++){
     product.push(newproduct)
        }
     }
     else{
          product.push(newproduct)
     }
     }
     else{
        product[tmp]=newproduct
        mood = 'create'
        count.style.display = 'block'
        submit.innerHTML ='create'
        
     }
        ClearData()
    }
    
     localStorage.setItem('product' , JSON.stringify(product))
     ShowData()
}

function ClearData(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
}

//read
function ShowData(){
    getTotal()
    let Table=''
    for(let i=0 ; i < product.length; i++ ){
        Table += `<tr><td>${i+1}</td>
                <td>${product[i].title}</td>
                <td>${product[i].price}</td>
                <td>${product[i].taxes}</td>
                <td>${product[i].ads}</td>
                <td>${product[i].discount}</td>
                <td>${product[i].total}</td>
                <td>${product[i].count}</td>
                 <td>${product[i].category}</td>
                <td><button onclick=updateData(${i})>update</button></td>
                <td><button onclick=deleteData(${i})>delete</button></td><tr>`
    }
    document.getElementById('tbody').innerHTML=Table
    let btnDelete = document.getElementById('deleteAll')
    if(product.length>0){
        btnDelete.innerHTML=`
        <button onclick=DeleteAll() id="deleteall">delete all (${product.length}) </button>
        `
    }
}
//read
function deleteData(i){
  product.splice(i, 1)
  localStorage.product = JSON.stringify(product)
  ShowData()
}
// let x = getElementById("deleteall")

function DeleteAll(){
    localStorage.clear()
    product.splice(0)
    ShowData()
//    x.style.display="none"
}
//count
//update 
function updateData(i){
    title.value = product[i].title
    price.value = product[i].price
    taxes.value = product[i].taxes
    ads.value = product[i].ads
    discount.value = product[i].discount
    getTotal()
    category.value = product[i].category
    count.style.display="none"
    submit.innerHTML='update'
    mood = 'update'
    tmp = i
    scroll({
        top:0,
        behavior:"smooth",
    })
}

let searchMood = 'Title'
function getSearchMood(id){
    let search = document.getElementById("search")
     if(id == "search_title"){
        searchMood='Title'
        search.placeholder="search by title"
     }
     else{
        searchMood='Categoey'
         search.placeholder="search by category"
     }
     search.focus()
     search.value=''
     ShowData()
}

function searchData(value){
    let Table = ''
    if(searchMood == 'Title'){
        for(let i = 0 ; i < product.length ; i++){
            if(product[i].title.includes(value.toLowerCase())){
                console.log(i)
                Table += `<tr>
                    <td>${i}</td>
                    <td>${product[i].title}</td>
                    <td>${product[i].price}</td>
                    <td>${product[i].taxes}</td>
                    <td>${product[i].ads}</td>
                    <td>${product[i].discount}</td>
                    <td>${product[i].total}</td>
                    <td>${product[i].count}</td>
                    <td>${product[i].category}</td>
                    <td><button onclick="updateData(${i})">update</button></td>
                    <td><button onclick="deleteData(${i})">delete</button></td>
                </tr>`
            }
        }
    }
    else{
 for(let i = 0 ; i < product.length ; i++){
            if(product[i].category.includes(value.toLowerCase())){
                console.log(i)
                Table += `<tr>
                    <td>${i}</td>
                    <td>${product[i].title}</td>
                    <td>${product[i].price}</td>
                    <td>${product[i].taxes}</td>
                    <td>${product[i].ads}</td>
                    <td>${product[i].discount}</td>
                    <td>${product[i].total}</td>
                    <td>${product[i].count}</td>
                    <td>${product[i].category}</td>
                    <td><button onclick="updateData(${i})">update</button></td>
                    <td><button onclick="deleteData(${i})">delete</button></td>
                </tr>`
            }
        }
    }
    document.getElementById('tbody').innerHTML = Table
}
