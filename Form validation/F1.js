 let nm = document.querySelector("#name");
let form = document.querySelector("form");

form.addEventListener("submit",function(del){
  del.preventDefault();

  if(nm.value.length <=2){
    document.querySelector("#hide").style.display = "block";

  }else{
    document.querySelector("#hide").style.display = "none";
        alert("Form submitted successfully!");

    
  }
});