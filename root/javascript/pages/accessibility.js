document.getElementById("color-settings")
    .addEventListener("submit", event => {
        event.preventDefault();

        const colorSettings = {
            primary: document.getElementById("primary-color").value,
            last: document.getElementById("last-color").value,
            focus: document.getElementById("focus-color").value,
            background: document.getElementById("background-color").value,
            lastBackground: document.getElementById("last-background-color").value
        };

        if (confirm("Save your custom color settings?")) {
            localStorage.setItem(
                "phiarc-colors",
                JSON.stringify(colorSettings)
            );

            location.reload();
        }
    }
);

document.getElementById("reset-colors")
    .addEventListener("click", event => {
        event.preventDefault();

        if (confirm("Delete your custom color settings?")) {
            localStorage.removeItem("phiarc-colors");

            location.reload();
        }
    }
);
