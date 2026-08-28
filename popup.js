const brightnessSlider =
    document.getElementById("brightnessSlider");

const brightnessValue =
    document.getElementById("brightnessValue");

const enableSwitch =
    document.getElementById("enableSwitch");

const statusText =
    document.getElementById("statusText");

const resetButton =
    document.getElementById("resetButton");

const quickButtons =
    document.querySelectorAll(".quick-btn");


/* =========================
   UPDATE UI
========================= */

function updateUI(brightness, enabled) {

    brightnessSlider.value = brightness;

    brightnessValue.textContent =
        `${brightness}%`;

    enableSwitch.checked = enabled;

    if (enabled) {

        statusText.textContent = "Active";

        statusText.style.color =
            "#4dd7a8";

    } else {

        statusText.textContent = "Disabled";

        statusText.style.color =
            "#8f9bb3";
    }


    /* Highlight quick button */

    quickButtons.forEach(button => {

        const value =
            Number(button.dataset.value);

        if (value === Number(brightness)) {

            button.classList.add("active");

        } else {

            button.classList.remove("active");

        }

    });
}


/* =========================
   SEND TO WEBSITE
========================= */

function sendToCurrentTab(
    brightness,
    enabled
) {

    chrome.tabs.query(
        {
            active: true,
            currentWindow: true
        },
        (tabs) => {

            if (!tabs || !tabs[0]) {
                return;
            }

            chrome.tabs.sendMessage(
                tabs[0].id,
                {
                    type: "SET_DIMMER",

                    brightness:
                        Number(brightness),

                    enabled:
                        enabled
                }
            ).catch(() => {

                /*
                 Some Chrome pages do not
                 allow content scripts.
                */

            });

        }
    );
}


/* =========================
   LOAD SETTINGS
========================= */

chrome.storage.local.get(
    {
        brightness: 50,
        enabled: true
    },
    (settings) => {

        updateUI(
            settings.brightness,
            settings.enabled
        );

    }
);


/* =========================
   BRIGHTNESS SLIDER
========================= */

brightnessSlider.addEventListener(
    "input",
    () => {

        const brightness =
            Number(
                brightnessSlider.value
            );

        const enabled =
            enableSwitch.checked;


        brightnessValue.textContent =
            `${brightness}%`;


        chrome.storage.local.set({
            brightness: brightness
        });


        updateUI(
            brightness,
            enabled
        );


        sendToCurrentTab(
            brightness,
            enabled
        );

    }
);


/* =========================
   ENABLE / DISABLE
========================= */

enableSwitch.addEventListener(
    "change",
    () => {

        const enabled =
            enableSwitch.checked;

        const brightness =
            Number(
                brightnessSlider.value
            );


        chrome.storage.local.set({
            enabled: enabled
        });


        updateUI(
            brightness,
            enabled
        );


        sendToCurrentTab(
            brightness,
            enabled
        );

    }
);


/* =========================
   QUICK BUTTONS
========================= */

quickButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const brightness =
                Number(
                    button.dataset.value
                );

            const enabled = true;


            brightnessSlider.value =
                brightness;


            chrome.storage.local.set({

                brightness:
                    brightness,

                enabled:
                    true

            });


            updateUI(
                brightness,
                enabled
            );


            sendToCurrentTab(
                brightness,
                enabled
            );

        }
    );

});


/* =========================
   RESET
========================= */

resetButton.addEventListener(
    "click",
    () => {

        const brightness = 50;

        const enabled = true;


        chrome.storage.local.set({

            brightness:
                brightness,

            enabled:
                enabled

        });


        updateUI(
            brightness,
            enabled
        );


        sendToCurrentTab(
            brightness,
            enabled
        );

    }
);