/* =========================================
   KINETIC ENGINE — INTERACTIVE SYSTEM
========================================= */

const muscleData = {
    chest: {
        title: "CHEST",
        description:
            "Controlled movement. Maximum output. Precision training."
    },

    shoulders: {
        title: "SHOULDERS",
        description:
            "Build stability, strength and controlled overhead movement."
    },

    arms: {
        title: "ARMS",
        description:
            "Focused training designed for power, control and endurance."
    }
};


/* =========================================
   MUSCLE POINTS
========================================= */

const chestPoint = document.querySelector(".chest-point");
const shoulderPoint = document.querySelector(".shoulder-point");
const armPoint = document.querySelector(".arm-point");

const muscleTitle = document.querySelector(".muscle-info h3");
const muscleDescription = document.querySelector(".muscle-info p");


function selectMuscle(type, point) {

    const data = muscleData[type];

    if (!data || !muscleTitle || !muscleDescription) {
        return;
    }

    muscleTitle.style.opacity = "0";
    muscleDescription.style.opacity = "0";

    setTimeout(() => {

        muscleTitle.textContent = data.title;
        muscleDescription.textContent = data.description;

        muscleTitle.style.opacity = "1";
        muscleDescription.style.opacity = "1";

    }, 180);


    document
        .querySelectorAll(".muscle-point")
        .forEach(item => {
            item.classList.remove("active");
        });

    if (point) {
        point.classList.add("active");
    }
}


/* =========================================
   CLICK EVENTS
========================================= */

if (chestPoint) {
    chestPoint.addEventListener("click", () => {
        selectMuscle("chest", chestPoint);
    });
}

if (shoulderPoint) {
    shoulderPoint.addEventListener("click", () => {
        selectMuscle("shoulders", shoulderPoint);
    });
}

if (armPoint) {
    armPoint.addEventListener("click", () => {
        selectMuscle("arms", armPoint);
    });
}


/* =========================================
   HERO BUTTON
========================================= */

const enterButton = document.querySelector(".enter-btn");

if (enterButton) {

    enterButton.addEventListener("click", () => {

        const systemSection =
            document.querySelector("#workouts");

        if (systemSection) {

            systemSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}
/* =========================================
   PROGRESS TIMELINE
========================================= */

const progressData = [
    {
        week: "WEEK 01",
        strength: 20,
        sessions: 3,
        endurance: 25
    },
    {
        week: "WEEK 04",
        strength: 42,
        sessions: 12,
        endurance: 40
    },
    {
        week: "WEEK 08",
        strength: 68,
        sessions: 24,
        endurance: 65
    },
    {
        week: "WEEK 12",
        strength: 86,
        sessions: 36,
        endurance: 82
    }
];

const timelinePoints =
    document.querySelectorAll(".timeline-point");

const phaseTitle =
    document.getElementById("phaseTitle");

const strengthValue =
    document.getElementById("strengthValue");

const sessionValue =
    document.getElementById("sessionValue");

const enduranceValue =
    document.getElementById("enduranceValue");

const strengthBar =
    document.getElementById("strengthBar");

const sessionBar =
    document.getElementById("sessionBar");

const enduranceBar =
    document.getElementById("enduranceBar");


function updateProgress(index) {

    const data = progressData[index];

    if (!data) return;


    /* Phase */

    phaseTitle.textContent = data.week;


    /* Numbers */

    strengthValue.textContent =
        data.strength + "%";

    sessionValue.textContent =
        data.sessions;

    enduranceValue.textContent =
        data.endurance + "%";


    /* Bars */

    strengthBar.style.width =
        data.strength + "%";

    sessionBar.style.width =
        Math.min(data.sessions * 2.5, 100) + "%";

    enduranceBar.style.width =
        data.endurance + "%";


    /* Active point */

    timelinePoints.forEach(point => {
        point.classList.remove("active");
    });

    timelinePoints[index].classList.add("active");
}


/* =========================================
   CLICK EVENTS
========================================= */

timelinePoints.forEach((point, index) => {

    point.addEventListener("click", () => {

        updateProgress(index);

    });

});


/* Initial state */

updateProgress(0);
/* =========================================
   LOGIN MODAL
========================================= */

const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginButton = document.querySelector(".login-btn");

const proButtons = document.querySelectorAll(".pro-btn");


/* OPEN MODAL */

function openLoginModal() {
    if (loginModal) {
        loginModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}


/* CLOSE MODAL */

function closeLoginModal() {
    if (loginModal) {
        loginModal.classList.remove("active");
        document.body.style.overflow = "";
    }
}


/* NAVBAR LOGIN */

if (loginButton) {
    loginButton.addEventListener("click", openLoginModal);
}


/* JOIN PRO */

proButtons.forEach(button => {
    button.addEventListener("click", openLoginModal);
});


/* CLOSE BUTTON */

if (closeLogin) {
    closeLogin.addEventListener("click", closeLoginModal);
}


/* CLICK OUTSIDE */

if (loginModal) {

    loginModal.addEventListener("click", (event) => {

        if (event.target === loginModal) {
            closeLoginModal();
        }

    });

}


/* ESC KEY */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLoginModal();
    }

});
/* =========================================
   INTERACTIVE MUSCLE + ANATOMY SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const muscleData = {

        chest: {
            title: "CHEST",
            parts: "PECTORALIS MAJOR",

            description:
                "The chest is responsible for powerful pushing movements and horizontal movement of the upper arm.",

            function:
                "PRESSING",

            main:
                "PECTORALIS",

            training:
                "POWER",

            exercises: [
                "Bench Press",
                "Incline Press",
                "Chest Fly"
            ]
        },


        shoulders: {
            title: "SHOULDERS",
            parts: "DELTOID COMPLEX",

            description:
                "The shoulder muscles help raise and rotate the arm while providing stability during upper-body movements.",

            function:
                "ARM MOVEMENT",

            main:
                "DELTOID",

            training:
                "STABILITY",

            exercises: [
                "Shoulder Press",
                "Lateral Raise",
                "Rear Delt Fly"
            ]
        },


        arms: {
            title: "ARMS",
            parts: "BICEPS + TRICEPS",

            description:
                "The arm muscles control elbow movement and contribute to pulling, pushing and lifting actions.",

            function:
                "ELBOW MOVEMENT",

            main:
                "BICEPS / TRICEPS",

            training:
                "CONTROL",

            exercises: [
                "Bicep Curl",
                "Hammer Curl",
                "Triceps Extension"
            ]
        },


        legs: {
            title: "LEGS",
            parts: "QUADRICEPS + HAMSTRINGS",

            description:
                "The lower body produces force for squatting, jumping, running and other powerful movements.",

            function:
                "LOWER-BODY POWER",

            main:
                "QUADRICEPS",

            training:
                "POWER",

            exercises: [
                "Squat",
                "Leg Press",
                "Romanian Deadlift"
            ]
        }

    };


    /* =========================================
       MAIN MUSCLE INFORMATION
    ========================================= */

    const musclePoints =
        document.querySelectorAll(".muscle-point");

    const muscleTitle =
        document.getElementById("muscleTitle");

    const muscleDescription =
        document.getElementById("muscleDescription");

    const exerciseCount =
        document.getElementById("exerciseCount");

    const muscleLevel =
        document.getElementById("muscleLevel");

    const muscleFocus =
        document.getElementById("muscleFocus");


    /* =========================================
       ANATOMY PANEL
    ========================================= */

    const anatomyPanel =
        document.getElementById("anatomyPanel");

    const anatomyClose =
        document.getElementById("anatomyClose");

    const anatomyTitle =
        document.getElementById("anatomyTitle");

    const anatomyParts =
        document.getElementById("anatomyParts");

    const anatomyText =
        document.getElementById("anatomyText");

    const anatomyFunction =
        document.getElementById("anatomyFunction");

    const anatomyMain =
        document.getElementById("anatomyMain");

    const anatomyTraining =
        document.getElementById("anatomyTraining");

    const exerciseList =
        document.getElementById("exerciseList");


    /* =========================================
       OPEN ANATOMY
    ========================================= */

    musclePoints.forEach(function (point) {

        point.addEventListener("click", function () {

            const muscleName =
                point.getAttribute("data-muscle");

            const data =
                muscleData[muscleName];

            if (!data) return;


            /* MAIN PANEL */

            muscleTitle.textContent =
                data.title;

            muscleDescription.textContent =
                data.description;

            exerciseCount.textContent =
                String(data.exercises.length).padStart(2, "0");

            muscleLevel.textContent =
                "PRO";

            muscleFocus.textContent =
                data.training;


            /* ANATOMY PANEL */

            anatomyTitle.textContent =
                data.title;

            anatomyParts.textContent =
                data.parts;

            anatomyText.textContent =
                data.description;

            anatomyFunction.textContent =
                data.function;

            anatomyMain.textContent =
                data.main;

            anatomyTraining.textContent =
                data.training;


            /* EXERCISE LIST */

            exerciseList.innerHTML = "";

            data.exercises.forEach(function (exercise) {

                const item =
                    document.createElement("b");

                item.textContent =
                    exercise;

                exerciseList.appendChild(item);

            });


            /* ACTIVE POINT */

            musclePoints.forEach(function (item) {

                item.classList.remove("active");

            });

            point.classList.add("active");


            /* OPEN PANEL */

            anatomyPanel.classList.add("active");

        });

    });


    /* =========================================
       CLOSE
    ========================================= */

    anatomyClose.addEventListener("click", function () {

        anatomyPanel.classList.remove("active");

    });


    /* CLOSE BY CLICKING OUTSIDE */

    anatomyPanel.addEventListener("click", function (event) {

        if (event.target === anatomyPanel) {

            anatomyPanel.classList.remove("active");

        }

    });


    /* ESC KEY */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            anatomyPanel.classList.remove("active");

        }

    });

});