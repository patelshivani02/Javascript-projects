function getUsers(){
 document.querySelector("#userContainer").innerHTML = "";
  fetch("https://randomuser.me/api/?results=3")
.then(raw => raw.json())
.then((data)=>{
  data.results.forEach(function(user){
    const card = document.createElement("div");
card.className =
  "w-80 bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4 shadow-2xl hover:scale-105 hover:border-cyan-500 transition-all duration-300";

// Image
const img = document.createElement("img");
img.src = user.picture.large;
img.alt = "User";
img.className =
  "w-16 h-16 rounded-full border-2 border-gray-700";

// Content Container
const content = document.createElement("div");

// Name
const name = document.createElement("h2");
name.className = "text-white text-xl font-bold";
name.textContent = user.name.first + " "+user.name.last;

// Email
const email = document.createElement("p");
email.className = "text-gray-400 text-sm";
email.textContent = user.email;

// Status
const status = document.createElement("span");
status.className =
  "inline-block mt-3 px-4 py-1 text-xs font-semibold text-green-400 bg-green-500/20 rounded-full";
status.textContent = "Active";

// Append Elements
content.appendChild(name);
content.appendChild(email);
content.appendChild(status);

card.appendChild(img);
card.appendChild(content);

// Add card to body (or any container)
document.querySelector("#userContainer").appendChild(card);

  })
})

}

getUsers();

document.querySelector("#refreshBtn")
.addEventListener("click",function(){
  getUsers();

})