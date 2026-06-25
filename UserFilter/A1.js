const users = [
{
  name:"amisha rathore",
  pic: "https://i.pinimg.com/736x/ac/fc/ff/acfcff8363dfb3d9f010bea9c67e5769.jpg",
  bio:"silent chaos in a aloud world | not for everyone",

},
{
  name:"kiara mehta",
  pic:"https://i.pinimg.com/736x/51/3c/6f/513c6f763778d92b4ee88ac08879b6c7.jpg",
  bio:"main character energy | coffee > everything ",
  
},
{
  name:"ojin oklawa",
  pic: "https://i.pinimg.com/736x/1b/81/d7/1b81d7a29b6e870bffffec84579cd2de.jpg",
  bio: "too glam to give a damn | filter free soul",

},

{
  name:"isha oberoi",
  pic:"https://i.pinimg.com/1200x/31/18/df/3118df844a9a9f7c558238254d463310.jpg",
  bio:"walking through dreams in doc martens | late night thinker",
},

{
  name:"asha oberoi",
  pic:"https://i.pinimg.com/1200x/a4/d5/26/a4d52624fa0916380037c14a6d8f33dc.jpg",
  bio:"walking through dreams in doc martens | late night thinker",
},

{
  name:"nisha dabi",
  pic:"https://i.pinimg.com/1200x/11/20/ab/1120ab5b4a307c05e86f6285fafd75f1.jpg",
  bio:"walking through dreams in doc martens | late night thinker",
}
];
const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".inp");

function showUsers(arr) {

  cardsContainer.innerHTML = "";

  arr.forEach((user) => {

    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.alt = user.name;
    img.className = "bg-img";

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    content.append(heading, para);
    card.append(img, blurredLayer, content);

    cardsContainer.appendChild(card);
  });
}

showUsers(users);

inp.addEventListener("input", () => {

  const searchText = inp.value.toLowerCase();

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchText)
  );

  showUsers(filteredUsers);
});