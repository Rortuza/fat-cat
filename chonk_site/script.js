const catImages = [
    "images/cat1.jpg",
    "images/cat2.jpg",
    "images/cat3.jpg",
    "images/cat4.jpg"
];

document.getElementById("chonkButton").addEventListener("click", () => {
    const catContainer = document.getElementById("catContainer");
    const meow = document.getElementById("meowSound");

    const randomCat = catImages[Math.floor(Math.random() * catImages.length)];
    catContainer.innerHTML = `<img src="${randomCat}" alt="chonker">`;

    meow.currentTime = 0;
    meow.play();
});
