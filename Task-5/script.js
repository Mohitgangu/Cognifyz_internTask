async function github() {
    try {
        const response = await fetch("https://api.github.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const parent = document.getElementById("first");
        parent.innerHTML = "";

        for(let user of data) {
            
            const element = document.createElement("div");
            element.classList.add("user");

            const img = document.createElement("img");
            img.src = user.avatar_url;
            img.alt = user.login;

            const username = document.createElement("h2");
            username.textContent = user.login;

            const profile = document.createElement("a");
            profile.href = user.html_url;
            profile.textContent = "Visit Profile";
            profile.target = "_blank";

            element.append(img, username, profile);
            parent.appendChild(element);
        }

    } catch (error) {
        console.error("Error:", error);
        document.getElementById("first").innerHTML =
            "<p>Failed to load data.</p>";
    }
}

github();