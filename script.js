/* =========================
   DANCE STYLE INFORMATION
========================= */

function showDanceInfo(style) {

    let message = "";

    if (style === "Hip-Hop") {

        message =
            "Hip-Hop is an energetic dance style that focuses on rhythm, creativity, body movement, and individual expression.";

    }

    else if (style === "Ballet") {

        message =
            "Ballet focuses on posture, balance, flexibility, technique, and graceful movements.";

    }

    else if (style === "Contemporary") {

        message =
            "Contemporary dance combines different movements and techniques to express emotions and ideas.";

    }

    else if (style === "K-Pop Dance") {

        message =
            "K-Pop dance teaches choreography inspired by Korean pop music and combines energetic movements with performance.";

    }

    else if (style === "Traditional Dance") {

        message =
            "Traditional dance allows dancers to explore cultural movements, music, history, and traditions.";

    }

    else if (style === "Jazz") {

        message =
            "Jazz dance is a lively style that combines rhythm, expressive movements, energy, and performance.";

    }

    alert(style + "\n\n" + message);
}


/* =========================
   REGISTRATION FORM
========================= */

const form = document.getElementById("registrationForm");


if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();


        let name =
            document.getElementById("name").value.trim();

        let email =
            document.getElementById("email").value.trim();

        let age =
            document.getElementById("age").value;

        let danceStyle =
            document.getElementById("danceStyle").value;

        let time =
            document.getElementById("time").value;


        let experience =
            document.querySelector(
                'input[name="experience"]:checked'
            );


        /* Check required fields */

        if (
            name === "" ||
            email === "" ||
            age === "" ||
            danceStyle === "" ||
            time === "" ||
            experience === null
        ) {

            alert(
                "⚠️ Please complete all required fields."
            );

            return;
        }


        /* Successful registration */

        alert(
            "🎉 Registration Successful!\n\n" +

            "Welcome, " + name + "!\n\n" +

            "Dance Style: " + danceStyle + "\n" +

            "Experience: " + experience.value + "\n" +

            "Preferred Time: " + time
        );


        /* Clear the form */

        form.reset();

    });

}





/*BOOK NOW PAGE*/


/* ==================================================
   RHYTHMRISE BOOKING JAVASCRIPT
================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ================================================
       ELEMENTS
    ================================================ */

    const bookingForm = document.getElementById("bookingForm");

    const classes = document.getElementById("classes");

    const classCount = document.getElementById("classCount");

    const totalPrice = document.getElementById("totalPrice");

    const cardDetails = document.getElementById("cardDetails");

    const mobileDetails = document.getElementById("mobileDetails");

    const paymentMethods =
        document.querySelectorAll(
            'input[name="payment"]'
        );

    const popup =
        document.getElementById("successPopup");

    const closePopup =
        document.getElementById("closePopup");

    const popupDetails =
        document.getElementById("popupDetails");

    const danceStyle =
        document.getElementById("danceStyle");


    /* ================================================
       PRICE
    ================================================ */

    const pricePerClass = 15;


    function calculatePrice() {

        const numberOfClasses =
            parseInt(classes.value) || 0;

        classCount.textContent =
            numberOfClasses;

        const total =
            numberOfClasses * pricePerClass;

        totalPrice.textContent =
            "$" + total;
    }


    classes.addEventListener(
        "change",
        calculatePrice
    );


    /* ================================================
       PAYMENT METHOD
    ================================================ */

    paymentMethods.forEach(function (method) {

        method.addEventListener(
            "change",
            function () {

                if (this.value === "card") {

                    cardDetails.style.display =
                        "block";

                    mobileDetails.style.display =
                        "none";

                }


                else if (this.value === "mobile") {

                    cardDetails.style.display =
                        "none";

                    mobileDetails.style.display =
                        "block";

                }


                else if (this.value === "cash") {

                    cardDetails.style.display =
                        "none";

                    mobileDetails.style.display =
                        "none";

                }

            }
        );

    });


    /* ================================================
       GET DANCE STYLE FROM URL
       
       Example:
       booking.html?style=Hip-Hop
    ================================================ */

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    const selectedStyle =
        urlParams.get("style");


    if (selectedStyle) {

        danceStyle.textContent =
            selectedStyle;

    }


    /* ================================================
       BOOKING FORM
    ================================================ */

    bookingForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* Get user information */

            const name =
                document.getElementById("name").value;

            const selectedClasses =
                classes.value;


            const payment =
                document.querySelector(
                    'input[name="payment"]:checked'
                ).value;


            /* Check classes */

            if (selectedClasses === "") {

                alert(
                    "Please select the number of classes."
                );

                return;
            }


            /* Get total */

            const total =
                parseInt(selectedClasses) *
                pricePerClass;


            /* Payment text */

            let paymentText = "";


            if (payment === "card") {

                paymentText =
                    "Payment: Card";

            }

            else if (payment === "mobile") {

                paymentText =
                    "Payment: Mobile Banking";

            }

            else {

                paymentText =
                    "Payment: Pay at Academy";

            }


            /* ==========================================
               POPUP
            ========================================== */

            popupDetails.innerHTML =

                "Thank you, <strong>" +
                name +
                "</strong>!<br>" +

                "Dance Style: " +
                (selectedStyle || "Dance Class") +
                "<br>" +

                "Classes: " +
                selectedClasses +
                "<br>" +

                "Total: $" +
                total +
                "<br>" +

                paymentText;


            popup.classList.add("show");

        }
    );


    /* ================================================
       CLOSE POPUP
    ================================================ */

    closePopup.addEventListener(
        "click",
        function () {

            popup.classList.remove("show");

        }
    );


    /* ================================================
       CLOSE POPUP WHEN CLICKING OUTSIDE
    ================================================ */

    popup.addEventListener(
        "click",
        function (event) {

            if (event.target === popup) {

                popup.classList.remove("show");

            }

        }
    );


});


/*hjjhjhgdjhhdhkgxlifzdhgkhe,tkgxkjghktjehxougheotughuethgiuehzitghwbghwigfouwhiufgh


document.addEventListener("DOMContentLoaded", function () {


    /* =========================
       GET ELEMENTS
    ========================== */

    const bookingForm =
        document.getElementById("bookingForm");

    const classes =
        document.getElementById("classes");

    const classCount =
        document.getElementById("classCount");

    const totalPrice =
        document.getElementById("totalPrice");

    const danceStyle =
        document.getElementById("danceStyle");

    const styleDescription =
        document.getElementById("styleDescription");

    const selectedStyle =
        document.getElementById("selectedStyle");

    const cardDetails =
        document.getElementById("cardDetails");

    const mobileDetails =
        document.getElementById("mobileDetails");


    /* =========================
       PRICE
    ========================== */

    const pricePerClass = 15;


    /* =========================
       DANCE STYLE INFORMATION
    ========================== */

    const styleDescriptions = {

        "Hip-Hop":
            "Energetic and expressive movements inspired by hip-hop culture.",

        "Ballet":
            "A graceful classical style focusing on technique, balance and movement.",

        "Contemporary":
            "A creative dance style combining movement, emotion and self-expression.",

        "K-Pop Dance":
            "Fun and energetic choreography inspired by popular Korean music.",

        "Traditional Dance":
            "Celebrate culture and heritage through traditional dance movements.",

        "Classic":
            "A graceful dance style focused on elegant movements, rhythm and tradition."

    };


    /* =========================
       GET STYLE FROM URL
    ========================== */

    const urlParams =
        new URLSearchParams(window.location.search);

    const style =
        urlParams.get("style");


    if (style) {

        const decodedStyle =
            decodeURIComponent(style);

        danceStyle.textContent =
            decodedStyle;

        selectedStyle.value =
            decodedStyle;


        if (styleDescriptions[decodedStyle]) {

            styleDescription.textContent =
                styleDescriptions[decodedStyle];

        }

    } else {

        danceStyle.textContent =
            "Dance Class";

        selectedStyle.value =
            "Dance Class";

    }


    /* =========================
       UPDATE PRICE
    ========================== */

    function updatePrice() {

        const numberOfClasses =
            parseInt(classes.value) || 0;


        classCount.textContent =
            numberOfClasses;


        const total =
            numberOfClasses * pricePerClass;


        totalPrice.textContent =
            "$" + total;

    }


    classes.addEventListener(
        "change",
        updatePrice
    );


    updatePrice();


    /* =========================
       PAYMENT METHOD
    ========================== */

    const paymentOptions =
        document.querySelectorAll(
            'input[name="payment"]'
        );


    paymentOptions.forEach(function (option) {

        option.addEventListener(
            "change",
            function () {

                if (this.value === "card") {

                    cardDetails.style.display =
                        "block";

                    mobileDetails.style.display =
                        "none";

                }


                else if (this.value === "mobile") {

                    cardDetails.style.display =
                        "none";

                    mobileDetails.style.display =
                        "block";

                }


                else {

                    cardDetails.style.display =
                        "none";

                    mobileDetails.style.display =
                        "none";

                }

            }
        );

    });


    /* =========================
       CARD NUMBER FORMAT
    ========================== */

    const cardNumber =
        document.getElementById("cardNumber");


    cardNumber.addEventListener(
        "input",
        function () {

            let value =
                this.value.replace(/\D/g, "");


            value =
                value.substring(0, 16);


            let formatted = "";


            for (
                let i = 0;
                i < value.length;
                i++
            ) {

                if (
                    i > 0 &&
                    i % 4 === 0
                ) {

                    formatted += " ";

                }

                formatted += value[i];

            }


            this.value =
                formatted;

        }
    );


    /* =========================
       EXPIRY DATE FORMAT
    ========================== */

    const expiry =
        document.getElementById("expiry");


    expiry.addEventListener(
        "input",
        function () {

            let value =
                this.value.replace(/\D/g, "");


            value =
                value.substring(0, 4);


            if (value.length >= 3) {

                value =
                    value.substring(0, 2)
                    + "/"
                    + value.substring(2);

            }


            this.value =
                value;

        }
    );


    /* =========================
       CVV ONLY NUMBERS
    ========================== */

    const cvv =
        document.getElementById("cvv");


    cvv.addEventListener(
        "input",
        function () {

            this.value =
                this.value
                .replace(/\D/g, "")
                .substring(0, 3);

        }
    );


    /* =========================
       DATE - NO PAST DATES
    ========================== */

    const dateInput =
        document.getElementById("date");


    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    dateInput.min =
        `${year}-${month}-${day}`;


    /* =========================
       BOOKING SUBMIT
    ========================== */

    bookingForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value;


            const date =
                document.getElementById("date").value;


            const time =
                document.getElementById("time").value;


            const numberOfClasses =
                parseInt(classes.value) || 0;


            const total =
                numberOfClasses * pricePerClass;


            const selectedPayment =
                document.querySelector(
                    'input[name="payment"]:checked'
                ).value;


            const selectedDanceStyle =
                selectedStyle.value;


            if (numberOfClasses === 0) {

                alert(
                    "Please select the number of classes."
                );

                return;

            }


            /* =========================
               PAYMENT MESSAGE
            ========================== */

            let paymentText;


            if (selectedPayment === "card") {

                paymentText =
                    "Card Payment";

            }

            else if (selectedPayment === "mobile") {

                paymentText =
                    "Mobile Banking";

            }

            else {

                paymentText =
                    "Pay at Academy";

            }


            /* =========================
               SUCCESS POPUP
            ========================== */

            alert(

                "💗 BOOKING SUCCESSFUL! 💗\n\n" +

                "Thank you, " +
                name +
                "!\n\n" +

                "Dance Style: " +
                selectedDanceStyle +
                "\n" +

                "Date: " +
                date +
                "\n" +

                "Time: " +
                time +
                "\n" +

                "Classes: " +
                numberOfClasses +
                "\n" +

                "Total Price: $" +
                total +
                "\n" +

                "Payment: " +
                paymentText +
                "\n\n" +

                "Your class has been reserved at RhythmRise Dance Academy!"

            );


            /* =========================
               RESET FORM
            ========================== */

            bookingForm.reset();


            classCount.textContent =
                "0";


            totalPrice.textContent =
                "$0";


            cardDetails.style.display =
                "block";


            mobileDetails.style.display =
                "none";


            selectedStyle.value =
                selectedDanceStyle;

        }
    );


});