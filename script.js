// Welcome message
console.log("Welcome to My Photo Gallery! ❤️");

// Select all gallery images
const photos = document.querySelectorAll(".gallery img");

// Open photo in full screen when clicked
photos.forEach(function(photo) {
    photo.addEventListener("click", function() {

        const viewer = document.createElement("div");

        viewer.style.position = "fixed";
        viewer.style.top = "0";
        viewer.style.left = "0";
        viewer.style.width = "100%";
        viewer.style.height = "100%";
        viewer.style.background = "rgba(0,0,0,0.9)";
        viewer.style.display = "flex";
        viewer.style.justifyContent = "center";
        viewer.style.alignItems = "center";
        viewer.style.zIndex = "1000";
        viewer.style.cursor = "pointer";

        const largePhoto = document.createElement("img");
        largePhoto.src = photo.src;
        largePhoto.style.maxWidth = "90%";
        largePhoto.style.maxHeight = "90%";
        largePhoto.style.objectFit = "contain";

        viewer.appendChild(largePhoto);
        document.body.appendChild(viewer);

        viewer.addEventListener("click", function() {
            viewer.remove();
        });
    });
});

console.log("Photo Gallery is Ready!");
