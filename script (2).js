document.addEventListener("DOMContentLoaded", function () {
    var btnWelcome = document.getElementById("btnWelcome");
    var btnBg = document.getElementById("btnBg");
    var btnToggleSection = document.getElementById("btnToggleSection");
    var welcomeText = document.getElementById("welcomeText");
    var compareSection = document.getElementById("compareSection");

    var altBg = false;

    btnWelcome.addEventListener("click", function () {
        welcomeText.textContent = "أهلاً بك يا دكتور مها زغلول في صفحتي البحثية، يسعدني اطلاعك عليها.";
        alert("أهلاً بك يا دكتور مها في صفحتي البحثية!");
    });

    btnBg.addEventListener("click", function () {
        if (!altBg) {
            document.body.style.backgroundColor = "#e8f1f8";
            altBg = true;
        } else {
            document.body.style.backgroundColor = "#f4f6f9";
            altBg = false;
        }
    });

    btnToggleSection.addEventListener("click", function () {
        if (compareSection.style.display === "none") {
            compareSection.style.display = "block";
        } else {
            compareSection.style.display = "none";
        }
    });
});
