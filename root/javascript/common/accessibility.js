const savedColors = localStorage.getItem("phiarc-colors");

if (savedColors) {
    try {
        const colors = JSON.parse(savedColors);

        const properties = {
            primary: "--primary-color",
            last: "--last-color",
            focus: "--focus-color",
            background: "--background-color",
            lastBackground: "--last-background-color"
        };

        for (const [key, property] of Object.entries(properties)) {
            if (/^#[0-9A-Fa-f]{6}$/.test(colors[key])) {
                document.documentElement.style.setProperty(
                    property,
                    colors[key]
                );
            }
        }
    } catch {
        localStorage.removeItem("phiarc-colors");
    }
}
