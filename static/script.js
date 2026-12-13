
const form = document.getElementById("profileForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("message");
    const card = document.getElementById("profileCard");

    message.textContent = "";
    card.hidden = true;

    const profileData = {
        name: document.getElementById("name").value,
        bio: document.getElementById("bio").value,
        image_url: document.getElementById("image_url").value
    };

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        // Display data from backend response safely
        document.getElementById("profileName").textContent = result.name;
        document.getElementById("profileBio").textContent = result.bio;

        const image = document.getElementById("profileImage");
        image.src = result.image_url;

        card.hidden = false;

    } catch (error) {
        message.textContent = error.message;
    }
});
