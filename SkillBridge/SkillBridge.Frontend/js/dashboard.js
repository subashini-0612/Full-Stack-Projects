// ===============================
// LOAD LOGGED-IN USER
// ===============================

async function loadDashboardUser() {

    const userId = parseInt(localStorage.getItem("userId"));

    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    const response = await fetch(
        `https://localhost:7022/api/User/GetUserById/${userId}`
    );

    if (!response.ok) {
        return;
    }

    const user = await response.json();

    document.getElementById("dashboardUserName").textContent =
        user.fullName;
}

loadDashboardUser();


// ===============================
// LOAD RECENT REQUESTS
// ===============================

async function loadRecentRequests() {

    const response = await fetch(
        "https://localhost:7022/api/ExchangeRequest/GetAllRequests"
    );

    if (!response.ok) {
        console.log("Requests API failed:", response.status);
        return;
    }

    const requests = await response.json();

    console.log("All Requests:", requests);

    const userResponse = await fetch(
        "https://localhost:7022/api/User/GetAllUsers"
    );

    if (!userResponse.ok) {
        console.log("Users API failed:", userResponse.status);
        return;
    }

    const users = await userResponse.json();

    console.log("All Users:", users);

    const currentUserId = parseInt(
        localStorage.getItem("userId")
    );

    console.log("Current User ID:", currentUserId);

    const container = document.getElementById("recentRequests");

    container.innerHTML = "";

    const myRequests = requests
        .filter(request =>
            Number(request.senderId) === currentUserId ||
            Number(request.receiverId) === currentUserId
        )
        .slice(-3)
        .reverse();

    console.log("My Requests:", myRequests);

    if (myRequests.length === 0) {

        container.innerHTML = `
            <p>No recent requests.</p>
        `;

        return;
    }

    myRequests.forEach(request => {

        const sender = users.find(user =>
            Number(user.userId) === Number(request.senderId)
        );

        const receiver = users.find(user =>
            Number(user.userId) === Number(request.receiverId)
        );

        container.innerHTML += `

            <div class="request-box">

                <span>
                    ${sender ? sender.fullName : "Unknown"}
                    ↔
                    ${receiver ? receiver.fullName : "Unknown"}
                </span>

                <span class="${request.status.toLowerCase()}">
                    ${request.status}
                </span>

            </div>

        `;

    });
}

loadRecentRequests();

// ===============================
// LOAD AVAILABLE SKILLS
// ===============================

async function loadAvailableSkills() {

    const response = await fetch(
        "https://localhost:7022/api/User/GetAllUsers"
    );

    if (!response.ok) {
        console.log("Users API failed:", response.status);
        return;
    }

    const users = await response.json();

    console.log("Users for skills:", users);

    const container = document.getElementById("skillsContainer");

    if (!container) {
        console.log("skillsContainer not found");
        return;
    }

    container.innerHTML = "";

    const skills = [];

    users.forEach(user => {

        if (user.skillsOffered) {

            const userSkills = user.skillsOffered
                .split(",")
                .map(skill => skill.trim())
                .filter(skill => skill !== "");

            userSkills.forEach(skill => {

                if (!skills.includes(skill)) {
                    skills.push(skill);
                }

            });
        }

    });

    console.log("Available Skills:", skills);

    // Show only the first 6 skills on Dashboard
    const displayedSkills = skills.slice(0, 6);

    if (displayedSkills.length === 0) {

        container.innerHTML = `
            <p>No skills available.</p>
        `;

        return;
    }

    displayedSkills.forEach(skill => {

        container.innerHTML += `
            <div class="card">

                <h3>${skill}</h3>

                <p>Skill Exchange</p>

                <button onclick="viewSkill('${skill}')">
                    View
                </button>

            </div>
        `;

    });
}

loadAvailableSkills();

// ===============================
// DASHBOARD SEARCH
// ===============================

const dashboardSearch =
    document.getElementById("dashboardSearch");


if (dashboardSearch) {

    dashboardSearch.addEventListener(
        "keypress",
        function (event) {

            if (event.key === "Enter") {

                const skill =
                    this.value.trim();


                if (skill !== "") {

                    window.location.href =
                        `browseskills.html?skill=${encodeURIComponent(skill)}`;

                }

            }

        }
    );

}


// ===============================
// LOGOUT
// ===============================

function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        localStorage.removeItem("userId");

        window.location.href = "login.html";

    }

}

// ===============================
// VIEW SKILL
// ===============================

function viewSkill(skill) {

    window.location.href =
        `browseskills.html?skill=${encodeURIComponent(skill)}`;

}