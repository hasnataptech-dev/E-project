function openBook(number) {

    if (number == 0) {
        document.getElementById("library-title").innerText = "The Beginning";
        document.getElementById("library-text").innerText = "Born in Warsaw in 1867, Marie Curie grew up with a deep love of learning. Despite the barriers women faced in education, she continued pursuing her dreams and eventually moved to Paris to study science.";
    }

    else if (number == 1) {
        document.getElementById("library-title").innerText = "Her Discoveries";
        document.getElementById("library-text").innerText = "Marie Curie and Pierre Curie discovered polonium and radium through their groundbreaking research into radioactivity. Their discoveries changed the course of modern science.";
    }

    else if (number == 2) {
        document.getElementById("library-title").innerText = "Beyond Science";
        document.getElementById("library-text").innerText = "Behind the famous scientist was a woman devoted to her family, her work and the pursuit of knowledge. Her determination carried her through extraordinary personal and professional challenges.";
    }

    else if (number == 3) {
        document.getElementById("library-title").innerText = "Forever Remembered";
        document.getElementById("library-text").innerText = "Marie Curie became the first woman to win a Nobel Prize and the first person to win Nobel Prizes in two scientific fields. Her achievements continue to inspire scientists around the world.";
    }

    document.getElementById("library-popup").classList.add("active");
}


function nextBook() {
    alert("You have reached the end of this chapter! Close this book and choose another one.");
}


function closeBook() {
    document.getElementById("library-popup").classList.remove("active");
}


function changeSecret() {

    if (document.getElementById("library-secret").innerText == "The archives are waiting for you.") {
        document.getElementById("library-secret").innerText = "Marie Curie's notebooks remain radioactive today.";
    }

    else if (document.getElementById("library-secret").innerText == "Marie Curie's notebooks remain radioactive today.") {
        document.getElementById("library-secret").innerText = "She named polonium after her homeland, Poland.";
    }

    else if (document.getElementById("library-secret").innerText == "She named polonium after her homeland, Poland.") {
        document.getElementById("library-secret").innerText = "She won Nobel Prizes in Physics and Chemistry.";
    }

    else if (document.getElementById("library-secret").innerText == "She won Nobel Prizes in Physics and Chemistry.") {
        document.getElementById("library-secret").innerText = "She helped develop mobile X-ray units during World War I.";
    }

    else {
        document.getElementById("library-secret").innerText = "The archives are waiting for you.";
    }
}
