const roleSelect = document.getElementById("roleSelect");
const addBtn = document.getElementById("addBtn");

if(roleSelect){

roleSelect.addEventListener("change",function(){

localStorage.setItem("role",this.value);

checkRole();

});

}

function checkRole(){

let role = localStorage.getItem("role") || "Viewer";

if(roleSelect){
roleSelect.value = role;
}

if(addBtn){

if(role === "Viewer"){
addBtn.style.display="none";
}
else{
addBtn.style.display="inline-block";
}

}

}

checkRole();

/* SEARCH FILTER */

const search = document.getElementById("search");
const tableBody = document.getElementById("tableBody");

if(search){

search.addEventListener("keyup",function(){

let filter = search.value.toLowerCase();
let rows = tableBody.getElementsByTagName("tr");

for(let i=0;i<rows.length;i++){

let category = rows[i].cells[1].innerText.toLowerCase();

if(category.includes(filter)){
rows[i].style.display="";
}else{
rows[i].style.display="none";
}

}

});

}