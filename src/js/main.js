import { createIcons, Mail, MapPin } from "lucide";

console.log("Lucide loaded successfully");

async function loadHeader() {
    const response = await fetch("/components/header.html");

    if (!response.ok) {
        throw new Error("Header loading failed");
    }

    const headerHTML = await response.text();

    document.querySelector("#header").innerHTML = headerHTML;

    createIcons({
        icons: {
            Mail,
            MapPin,
        },
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadHeader();
    } catch (error) {
        console.error(error);
    }
});
