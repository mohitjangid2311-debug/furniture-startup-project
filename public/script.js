function showVendors(){

const vendors = [
"Delhi Furniture House ⭐4.5",
"Royal Wood Works ⭐4.4",
"Modern Glass Studio ⭐4.3"
];

let output="Recommended Vendors:<br>";

vendors.forEach(v=>{
 output+=v+"<br>";
});

document.getElementById("result").innerHTML=output;

}

async function uploadImage(){

const fileInput=document.getElementById("image");

const formData=new FormData();
formData.append("image",fileInput.files[0]);

const response=await fetch("/upload",{
 method:"POST",
 body:formData
});

const data=await response.json();

let output="Suggested Vendors:<br>";

data.vendors.forEach(v=>{
 output+=v.name+" ⭐"+v.rating+"<br>";
});

document.getElementById("result").innerHTML=output;

}