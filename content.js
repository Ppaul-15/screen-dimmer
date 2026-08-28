const DIMMER_ID =
    "__screen_dimmer_overlay__";


/* =========================
   CREATE OVERLAY
========================= */

function createDimmer() {

    let overlay =
        document.getElementById(
            DIMMER_ID
        );


    if (!overlay) {

        overlay =
            document.createElement("div");


        overlay.id =
            DIMMER_ID;


        overlay.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;

            width: 100vw !important;
            height: 100vh !important;

            pointer-events: none !important;

            z-index: 2147483647 !important;

            display: none !important;

            background: rgba(0,0,0,0.5) !important;

            transition:
                opacity 0.15s ease !important;
        `;


        document.documentElement
            .appendChild(overlay);

    }


    return overlay;
}


/* =========================
   APPLY DIMMER
========================= */

function setDimmer(
    brightness,
    enabled
) {

    const overlay =
        createDimmer();


    if (!enabled) {

        overlay.style.display =
            "none";

        return;
    }


    brightness =
        Number(brightness);


    /*
        100% brightness
        = 0 darkness

        50% brightness
        = 50% darkness

        20% brightness
        = 80% darkness
    */

    const darkness =
        1 - (brightness / 100);


    overlay.style.background =
        `rgba(0, 0, 0, ${darkness})`;


    overlay.style.display =
        "block";
}


/* =========================
   LOAD SAVED SETTINGS
========================= */

function loadSettings() {

    chrome.storage.local.get(
        {
            brightness: 50,
            enabled: true
        },
        (settings) => {

            setDimmer(
                settings.brightness,
                settings.enabled
            );

        }
    );

}


loadSettings();


/* =========================
   RECEIVE POPUP MESSAGE
========================= */

chrome.runtime.onMessage.addListener(
    (message) => {

        if (
            message.type ===
            "SET_DIMMER"
        ) {

            setDimmer(
                message.brightness,
                message.enabled
            );

        }

    }
);