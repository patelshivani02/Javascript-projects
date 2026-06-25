let form = document.querySelector("form");
let username = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");
let cardsContainer = document.querySelector("#users-list");

const userManager = {
  users: [],

  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },

  submitForm: function (e) {
    e.preventDefault();
    this.addUser();
  },

  addUser: function () {
    if (
      username.value.trim() === "" ||
      role.value.trim() === "" ||
      bio.value.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    this.users.push({
      id: Date.now(),
      username: username.value,
      role: role.value,
      bio: bio.value,
      photo: photo.value,
    });

    form.reset();
    this.renderUi();
  },

  renderUi: function () {
    cardsContainer.innerHTML = "";

    if (this.users.length === 0) {
      cardsContainer.innerHTML = `
        <p class="text-center text-gray-400 col-span-full">
          No users added yet
        </p>
      `;
      return;
    }

    this.users.forEach((user) => {
      const card = document.createElement("div");
      card.className =
        "bg-gray-800 rounded-2xl p-6 text-center shadow-lg border border-gray-700";

      const img = document.createElement("img");
      img.src = user.photo || "https://via.placeholder.com/150";
      img.className =
        "w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gray-600";

      img.onerror = function () {
        this.src = "https://via.placeholder.com/150";
      };

      const h2 = document.createElement("h2");
      h2.textContent = user.username;
      h2.className = "text-2xl font-bold";

      const roleP = document.createElement("p");
      roleP.textContent = user.role;
      roleP.className = "text-gray-300 font-semibold";

      const bioP = document.createElement("p");
      bioP.textContent = user.bio;
      bioP.className = "text-gray-400 mt-3";

      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.className =
        "mt-4 px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700";

      btn.addEventListener("click", () => {
        this.removeUser(user.id);
      });

      card.appendChild(img);
      card.appendChild(h2);
      card.appendChild(roleP);
      card.appendChild(bioP);
      card.appendChild(btn);

      cardsContainer.appendChild(card);
    });
  },

  removeUser: function (id) {
    this.users = this.users.filter((user) => user.id !== id);
    this.renderUi();
  },
};

userManager.init();
