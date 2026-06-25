function createToaster(config) {
  return function (str) {
    let div = document.createElement("div");

    div.textContent = str;

    div.className = `inline-block ${
      config.theme === "dark"
        ? "bg-gray-800 text-white"
        : "bg-gray-100 text-black"
    } px-6 py-3 rounded shadow-lg`;

    document.querySelector(".parent").appendChild(div);

    setTimeout(() => {
      div.remove();
    }, config.duration * 1000);
  };
}

let toaster = createToaster({
  positionX: "right",
  positionY: "bottom",
  theme: "dark",
  duration: 3,
});

toaster("Download Done");

setTimeout(() => {
  toaster("Shivani accepted your request");
}, 2000);

setTimeout(() => {
  toaster("Hi this is Shivani");
}, 4000);
