/* ===========================
   Array containing all images
=========================== */

const images = [

    "images/nature1.jpg",
    "images/nature2.jpg",
    "images/animal1.jpg",
    "images/animal2.jpg",
    "images/city1.jpg",
    "images/city2.jpg"

];

/* Stores the current image index */

let current = 0;

/* ===========================
   Open Lightbox
=========================== */

function openLightbox(index){

    // Store clicked image index
    current = index;

    // Show Lightbox
    document.getElementById("lightbox").style.display = "flex";

    // Display selected image
    document.getElementById("lightbox-img").src = images[current];

}

/* ===========================
   Close Lightbox
=========================== */

function closeLightbox(){

    document.getElementById("lightbox").style.display = "none";

}

/* ===========================
   Previous / Next Button
=========================== */

function changeImage(step){

    // Increase or decrease image number
    current += step;

    // If previous from first image
    if(current < 0){

        current = images.length - 1;

    }

    // If next from last image
    if(current >= images.length){

        current = 0;

    }

    // Display image
    document.getElementById("lightbox-img").src = images[current];

}

/* ===========================
   Image Category Filter
=========================== */

function filterSelection(category){

    // Get all gallery images
    let items = document.getElementsByClassName("gallery-item");

    for(let i=0;i<items.length;i++){

        // Show all images
        if(category=="all"){

            items[i].classList.remove("hide");

        }

        else{

            // Show matching category
            if(items[i].classList.contains(category)){

                items[i].classList.remove("hide");

            }

            // Hide other images
            else{

                items[i].classList.add("hide");

            }

        }

    }

}

/* ===========================
   Keyboard Controls
=========================== */

document.addEventListener("keydown",function(event){

    // Execute only when Lightbox is open
    if(document.getElementById("lightbox").style.display=="flex"){

        // Right Arrow → Next Image
        if(event.key==="ArrowRight"){

            changeImage(1);

        }

        // Left Arrow → Previous Image
        if(event.key==="ArrowLeft"){

            changeImage(-1);

        }

        // Escape Key → Close Lightbox
        if(event.key==="Escape"){

            closeLightbox();

        }

    }

});