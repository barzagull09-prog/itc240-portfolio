// FR1: Dark mode — click — switch the page colors and button label.
const modeButton = document.getElementById("mode");
modeButton.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    modeButton.textContent = dark ? "Light mode" : "Dark mode";
});

// FR2: Projects — none — create cards from an array of objects.
const projects = [
    {title: "Campus Events Board", description: "A web page for exploring campus events and filtering event cards.", category: "Web", image: "images/web.svg", skills: ["HTML", "CSS", "JavaScript"]},
    {title: "Calorie Tracking Application", description: "A Bash application for recording and recalling calorie information.", category: "Backend", image: "images/bash.svg", skills: ["Bash", "Linux", "File handling"]},
    {title: "AWS Networking Lab", description: "A cloud networking lab exploring virtual servers and traffic mirroring.", category: "Backend", image: "images/cloud.svg", skills: ["AWS", "EC2", "VPC"]},
    {title: "Relational Database", description: "Database exercises using queries and relational design.", category: "Data", image: "images/data.svg", skills: ["SQL", "Joins", "Normalization"]}
];
const projectList = document.getElementById("project-list");
function renderProjects(list) {
    projectList.textContent = "";
    list.forEach((project) => {
        const card = document.createElement("article");
        card.classList.add("project-card");
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = "Illustrated emblem for " + project.title;
        image.width = 480;
        image.height = 180;
        const title = document.createElement("h3");
        title.textContent = project.title;
        const tag = document.createElement("p");
        tag.classList.add("tag");
        tag.textContent = project.category;
        const description = document.createElement("p");
        description.classList.add("project-description");
        description.textContent = project.description;
        const button = document.createElement("button");
        button.textContent = "Technical Skills";
        // FR5: Technical Skills — click — swap each card's text independently.
        let showingSkills = false;
        button.addEventListener("click", () => {
            if (showingSkills) {
                description.textContent = project.description;
                button.textContent = "Technical Skills";
            } else {
                description.textContent = "Technical Skills: " + project.skills.join(", ");
                button.textContent = "Description";
            }
            showingSkills = !showingSkills;
        });
        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(tag);
        card.appendChild(description);
        card.appendChild(button);
        projectList.appendChild(card);
    });
}
renderProjects(projects);
document.getElementById("year").textContent = new Date().getFullYear();

// FR3: Category filters — click — show matching projects.
const filters = document.querySelectorAll(".filters button");
filters.forEach((button) => {
    button.addEventListener("click", (event) => {
        const category = event.target.dataset.category;
        const matching = category === "all" ? projects : projects.filter((project) => project.category === category);
        renderProjects(matching);
        filters.forEach((item) => item.classList.remove("active"));
        event.target.classList.add("active");
    });
});

// FR4: Contact form — submit and input — validate fields and count characters.
const form = document.getElementById("contact-form");
const messageBox = document.getElementById("message");
messageBox.addEventListener("input", () => {
    document.getElementById("counter").textContent = `${messageBox.value.length}/200`;
});
function validateForm(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = messageBox.value.trim();
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    let valid = true;
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        valid = false;
    }
    const at = email.indexOf("@");
    if (at <= 0 || email.indexOf(".", at + 1) <= at + 1 || email.endsWith(".")) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    }
    if (message.length < 20) {
        messageError.textContent = "Please enter at least 20 characters.";
        valid = false;
    }
    if (valid) {
        form.classList.add("hidden");
        document.getElementById("thanks").textContent = `Thanks, ${name}! Your message passed validation.`;
    }
}
form.addEventListener("submit", validateForm);

