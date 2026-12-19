
// HENT ELEMENTER FRA HTML

const genderScreen = document.getElementById("gender-screen");
const errorScreen = document.getElementById("error-screen");
const intro = document.getElementById("intro");
const orderScreen = document.getElementById("order-screen");

const maleButton = document.getElementById("male-button");
const femaleButton = document.getElementById("female-button");


// HVIS MAN VÆLGER MALE

maleButton.addEventListener("click", () => {

    // Fjern kønsvalget

    genderScreen.hidden = true;

    // Vis den falske fejlside

    errorScreen.hidden = false;

});


// HVIS MAN VÆLGER FEMALE

femaleButton.addEventListener("click", () => {

    // Fjern kønsvalget

    genderScreen.hidden = true;

    // Vis congratulations

    intro.hidden = false;


    // Vis intro i 2,5 sekund

    setTimeout(() => {

        // Start fade-out

        intro.classList.add("fade-out");


        // Vent 0,25 sekund

        setTimeout(() => {

            // Fjern intro

            intro.hidden = true;


            // Vis menukort

            orderScreen.hidden = false;

            window.scrollTo(0, 0);

        }, 250);

    }, 2500);

});
