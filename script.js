document.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic) {
    bgMusic.volume = 0.8;
}

let musicStarted = false;

function startMusic() {

    if (!bgMusic || musicStarted) return;

    bgMusic.play()
        .then(() => {
            musicStarted = true;
            console.log("Music started ❤️");
        })
        .catch((error) => {
            console.log("Music waiting for user interaction...");
        });
}

document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

    // ================================
    // ELEMENTS
    // ================================

    const startBtn = document.getElementById("startBtn");
    const home = document.getElementById("home");

    const mission1 = document.getElementById("mission1");
    const mission2 = document.getElementById("mission2");
    const mission3 = document.getElementById("mission3");

    const apology = document.getElementById("apology");
    const finalBtn = document.getElementById("finalBtn");

    const learnedScreen = document.getElementById("learnedScreen");
    const learnedNext = document.getElementById("learnedNext");

    const finalScreen = document.getElementById("finalScreen");

    const revealBtn = document.getElementById("revealBtn");
    const surpriseContent = document.getElementById("surpriseContent");
    const loadingMessage = document.getElementById("loadingMessage");

    const choices1 = document.querySelectorAll(".choice");
    const choices2 = document.querySelectorAll(".choice2");
    const choices3 = document.querySelectorAll(".choice3");

    const response1 = document.getElementById("response");
    const response2 = document.getElementById("response2");
    const response3 = document.getElementById("response3");


    // ================================
    // SAFETY CHECK
    // ================================

    if (!startBtn || !home || !mission1) {

        console.log(
            "script.js loaded. Open index.html to run the website."
        );

        return;
    }


    let answered1 = false;
    let answered2 = false;
    let answered3 = false;


    // ================================
    // START
    // ================================

    startBtn.addEventListener("click", () => {

    if (loadingMessage) {
        loadingMessage.classList.remove("hidden");
    }

    startBtn.disabled = true;

    setTimeout(() => {

        home.style.display = "none";

        if (loadingMessage) {
            loadingMessage.classList.add("hidden");
        }

        mission1.classList.remove("hidden");

        window.scrollTo(0, 0);

    }, 700);

});


    // ================================
    // MISSION 1
    // ================================

    choices1.forEach((choice) => {

        choice.addEventListener("click", () => {

            if (answered1) return;

            answered1 = true;

            lockChoices(choices1, choice);

            let note;

            if (choice.textContent.includes("Thodi si")) {

                note = `
                    🌸 Thodi si narazgi bhi valid hai.
                    Main bas chahta hoon ki aap jo feel kar rahi hain,
                    use bina kisi pressure ke feel kar sakein. ❤️
                `;

            } else if (choice.textContent.includes("Kaafi")) {

                note = `
                    💌 Samajh gaya, Madam Ji.
                    Agar aap genuinely hurt hain,
                    toh main aapki feeling ko chhota nahi banaunga.
                    Aapki feelings important hain. ❤️
                `;

            } else {

                note = `
                    🕊️ Agar aap bahut hurt hain,
                    toh main aapse turant normal hone ki
                    expectation nahi rakhunga.
                    Aapko jitna time chahiye, le sakti hain. ❤️
                `;

            }

            showNote(
                response1,
                note,
                mission1,
                () => {

                    mission1.classList.add("hidden");
                    mission2.classList.remove("hidden");

                    window.scrollTo(0, 0);

                }
            );

        });

    });


    // ================================
    // MISSION 2
    // ================================

    choices2.forEach((choice) => {

        choice.addEventListener("click", () => {

            if (answered2) return;

            answered2 = true;

            lockChoices(choices2, choice);

            let note;

            if (choice.textContent.includes("sweet message")) {

                note = `
                    🌸 Then a sweet message it is.
                    Kabhi-kabhi ek chhoti si genuine baat bhi
                    dil ko thoda halka kar deti hai.
                    Ye message sirf aapke liye hai. ❤️
                `;

            } else if (choice.textContent.includes("little space")) {

                note = `
                    🕊️ Okay Madam Ji.
                    Agar aapko thoda space chahiye,
                    main uski respect karunga.
                    Aapko apni feelings samajhne ka time milna chahiye.
                    Jab aap ready hongi, main sunne ke liye yahin rahunga. ❤️
                `;

            } else if (choice.textContent.includes("Someone to listen")) {

                note = `
                    💬 Then I'll listen.
                    Abhi mujhe apni baat prove karne se zyada
                    aapki baat samajhna important hai.
                    Aap jo feel karti hain, woh matter karta hai. ❤️
                `;

            } else {

                note = `
                    ✨ A small surprise it is.
                    Toh ye journey abhi khatam nahi hui, Madam Ji.
                    Aage ek chhota sa surprise aapka wait kar raha hai. 🌷
                `;

            }

            showNote(
                response2,
                note,
                mission2,
                () => {

                    mission2.classList.add("hidden");
                    mission3.classList.remove("hidden");

                    window.scrollTo(0, 0);

                }
            );

        });

    });


    // ================================
    // MISSION 3
    // ================================

    choices3.forEach((choice) => {

        choice.addEventListener("click", () => {

            if (answered3) return;

            answered3 = true;

            lockChoices(choices3, choice);

            let note;

            if (choice.textContent.includes("Pehle meri baat suno")) {

                note = `
                    👂 Samajh gaya.
                    Kabhi-kabhi solution dene se pehle
                    bas kisi ka properly sunna zaroori hota hai.
                    Main is baat ko yaad rakhunga. ❤️
                `;

            } else if (choice.textContent.includes("thoda time")) {

                note = `
                    🕊️ Aapko time chahiye toh time milega.
                    Aapki feelings ko rush karna sahi nahi hoga.
                    Take your time, Madam Ji. 🌸
                `;

            } else if (choice.textContent.includes("Honestly")) {

                note = `
                    💬 Honestly baat karna hi sabse important hai.
                    Main bhi chahta hoon ki hum bina assumptions ke
                    ek-doosre ko samajhne ki koshish karein. ❤️
                `;

            } else {

                note = `
                    🌸 Patiently saath rehna...
                    Ye simple hai, lekin meaningful hai.
                    Main samajh raha hoon. ❤️
                `;

            }

            showNote(
                response3,
                note,
                mission3,
                () => {

                    mission3.classList.add("hidden");
                    apology.classList.remove("hidden");

                    window.scrollTo(0, 0);

                }
            );

        });

    });


    // ================================
    // APOLOGY → LEARNED SCREEN
    // ================================

    if (finalBtn && learnedScreen) {

        finalBtn.addEventListener("click", () => {

            apology.classList.add("hidden");

            learnedScreen.classList.remove("hidden");

            window.scrollTo(0, 0);

        });

    }


    // ================================
    // LEARNED → FINAL SCREEN
    // ================================

    if (learnedNext && finalScreen) {

        learnedNext.addEventListener("click", () => {

            learnedScreen.classList.add("hidden");

            finalScreen.classList.remove("hidden");

            window.scrollTo(0, 0);

        });

    }


    // =====================================
// FINAL SURPRISE REVEAL
// =====================================

if (revealBtn && surpriseContent) {

    revealBtn.addEventListener("click", () => {

        revealBtn.style.display = "none";

        surpriseContent.classList.remove("hidden");

        surpriseContent.classList.add("surprise-show");

        setTimeout(() => {

            surpriseContent.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 150);

    });

}


    // ================================
    // LOCK CHOICES
    // ================================

    function lockChoices(buttons, selected) {

        buttons.forEach((button) => {

            button.disabled = true;

            button.style.opacity = "0.55";

            button.style.cursor = "not-allowed";

        });

        selected.style.opacity = "1";

        selected.style.transform = "scale(1.03)";

    }


    // ================================
    // SHOW PERSONALIZED NOTE
    // ================================

    function showNote(element, note, section, nextAction) {

        element.innerHTML = `
            <div class="personal-note">
                ${note}
            </div>
        `;

        const nextBtn = document.createElement("button");

        nextBtn.textContent = "Continue →";

        nextBtn.className = "continue-btn";

        section.querySelector(".card").appendChild(nextBtn);

        nextBtn.addEventListener("click", () => {

            nextBtn.remove();

            nextAction();

        });

    }

});

