let allUsers = [];

let selectedReceiver = null;

// Prevent multiple requests from being sent by double-clicking
let isSendingRequest = false;


// ===============================
// LOAD USERS
// ===============================

async function loadUsers() {

    console.log("Loading users...");

    try {

        const response = await fetch(
            "https://localhost:7022/api/User/GetAllUsers"
        );

        if (!response.ok) {

            console.log("Unable to load users.");

            return;
        }

        allUsers = await response.json();

        console.log("ALL USERS:", allUsers);

        console.log(
            "CURRENT USER ID:",
            localStorage.getItem("userId")
        );


        // ===============================
        // CURRENT USER
        // ===============================

        const currentUserId =
            localStorage.getItem("userId");

        const currentUser = allUsers.find(
            user => user.userId == currentUserId
        );


        if (currentUser) {

            const currentUserName =
                document.getElementById("currentUserName");

            if (currentUserName) {

                currentUserName.textContent =
                    currentUser.fullName;
            }
        }


        // ===============================
        // DISPLAY USERS
        // ===============================

        displayUsers(allUsers);

    }
    catch (error) {

        console.error(
            "Error loading users:",
            error
        );

        alert(
            "Unable to connect to the server.\n\n" +
            "Please make sure the backend is running."
        );
    }
}



// ===============================
// DISPLAY USERS
// ===============================

function displayUsers(users) {

    const container =
        document.getElementById("usersContainer");


    if (!container) {
        return;
    }


    container.innerHTML = "";


    const currentUserId =
        localStorage.getItem("userId");


    // ===============================
    // DON'T SHOW LOGGED-IN USER
    // ===============================

    const filteredUsers = users.filter(
        user => user.userId != currentUserId
    );


    // ===============================
    // NO USERS
    // ===============================

    if (filteredUsers.length === 0) {

        container.innerHTML = `

            <div class="no-users">

                <i class="fa-solid fa-users"></i>

                <h3>No students found</h3>

                <p>
                    Try another skill or category.
                </p>

            </div>

        `;

        return;
    }


    // ===============================
    // DISPLAY USER CARDS
    // ===============================

    filteredUsers.forEach(user => {

        container.innerHTML += `

            <div class="skill-card">

                <!-- CARD HEADER -->

                <div class="card-header">

                    <i class="fa-solid fa-circle-user profile-icon"></i>

                    <div>

                        <h2>
                            ${user.fullName}
                        </h2>

                        <p>
                            ${user.department || "Student"}
                        </p>

                    </div>

                </div>


                <!-- LOCATION -->

                <p class="location">

                    <i class="fa-solid fa-location-dot"></i>

                    ${user.location || "Location not provided"}

                </p>


                <!-- SKILLS OFFERED -->

                <div class="skills">

                    <h4>
                        Skills Offered
                    </h4>

                    <div class="tags">

                        <span>
                            ${user.skillsOffered || "None"}
                        </span>

                    </div>

                </div>


                <!-- WANTS TO LEARN -->

                <div class="learn">

                    <h4>
                        Wants to Learn
                    </h4>

                    <div class="tags">

                        <span>
                            ${user.skillsWanted || "None"}
                        </span>

                    </div>

                </div>


                <!-- EXPERIENCE -->

                <div class="student-info">

                    <h4>
                        Experience
                    </h4>

                    <p>
                        ${user.experience || "Not specified"}
                    </p>

                </div>


                <!-- TEACHING LEVEL -->

                <div class="student-info">

                    <h4>
                        Teaching Level
                    </h4>

                    <p>
                        ${user.teachingLevel || "Not specified"}
                    </p>

                </div>


                <!-- VIEW PROFILE -->

                <button
                    class="view-profile-btn"
                    onclick="viewProfile(${user.userId})">

                    <i class="fa-solid fa-user"></i>

                    View Profile

                </button>

            </div>

        `;

    });

}



// ===============================
// VIEW PROFILE
// ===============================

function viewProfile(userId) {

    window.location.href =
        `profile.html?userId=${userId}`;

}



// ===============================
// SEARCH SKILLS
// ===============================

function searchSkills() {

    const searchText =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();


    // ===============================
    // EMPTY SEARCH
    // ===============================

    if (searchText === "") {

        displayUsers(allUsers);

        return;
    }


    // ===============================
    // SEARCH ONLY SKILLS OFFERED
    // ===============================

    const filteredUsers =
        allUsers.filter(user => {

            const offered =
                user.skillsOffered
                    ? user.skillsOffered.toLowerCase()
                    : "";


            return offered.includes(searchText);

        });


    displayUsers(filteredUsers);

}



// ===============================
// FILTER BY CATEGORY
// ===============================

function filterByCategory() {

    const category =
        document
            .getElementById("categoryFilter")
            .value
            .toLowerCase();


    // ===============================
    // ALL CATEGORIES
    // ===============================

    if (category === "all") {

        displayUsers(allUsers);

        return;
    }


    const filteredUsers =
        allUsers.filter(user => {

            const offered =
                user.skillsOffered
                    ? user.skillsOffered.toLowerCase()
                    : "";


            // ===============================
            // PROGRAMMING & IT
            // ===============================

            if (category === "programming") {

                return offered.includes("python") ||
                       offered.includes("java") ||
                       offered.includes("c#") ||
                       offered.includes("javascript") ||
                       offered.includes("html") ||
                       offered.includes("css") ||
                       offered.includes("sql") ||
                       offered.includes("mongodb") ||
                       offered.includes("node") ||
                       offered.includes("asp.net");

            }


            // ===============================
            // LANGUAGES
            // ===============================

            if (category === "languages") {

                return offered.includes("english") ||
                       offered.includes("tamil") ||
                       offered.includes("hindi") ||
                       offered.includes("french") ||
                       offered.includes("german") ||
                       offered.includes("spanish");

            }


            // ===============================
            // DESIGN & CREATIVE
            // ===============================

            if (category === "design") {

                return offered.includes("figma") ||
                       offered.includes("ui/ux") ||
                       offered.includes("ui ux") ||
                       offered.includes("photoshop") ||
                       offered.includes("illustration") ||
                       offered.includes("drawing") ||
                       offered.includes("canva") ||
                       offered.includes("video editing");

            }


            // ===============================
            // ACADEMICS
            // ===============================

            if (category === "academics") {

                return offered.includes("mathematics") ||
                       offered.includes("maths") ||
                       offered.includes("physics") ||
                       offered.includes("chemistry") ||
                       offered.includes("statistics") ||
                       offered.includes("biology") ||
                       offered.includes("dbms") ||
                       offered.includes("data structures") ||
                       offered.includes("dsa") ||
                       offered.includes("operating systems") ||
                       offered.includes("computer networks") ||
                       offered.includes("machine learning") ||
                       offered.includes("artificial intelligence");

            }


            // ===============================
            // CAREER & COMMUNICATION
            // ===============================

            if (category === "career") {

                return offered.includes("communication") ||
                       offered.includes("public speaking") ||
                       offered.includes("resume") ||
                       offered.includes("interview") ||
                       offered.includes("leadership") ||
                       offered.includes("marketing");

            }


            // ===============================
            // ARTS & LIFESTYLE
            // ===============================

            if (category === "arts") {

                return offered.includes("guitar") ||
                       offered.includes("piano") ||
                       offered.includes("singing") ||
                       offered.includes("music") ||
                       offered.includes("photography") ||
                       offered.includes("cooking") ||
                       offered.includes("fitness") ||
                       offered.includes("yoga");

            }


            return false;

        });


    displayUsers(filteredUsers);

}



// ===============================
// SEARCH EVENT
// ===============================

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        searchSkills
    );



// ===============================
// CATEGORY EVENT
// ===============================

document
    .getElementById("categoryFilter")
    .addEventListener(
        "change",
        filterByCategory
    );



// ===============================
// LOAD USERS
// ===============================

loadUsers().then(() => {

    const params =
        new URLSearchParams(
            window.location.search
        );


    // ===============================
    // SELECTED SKILL
    // ===============================

    const selectedSkill =
        params.get("skill");


    if (selectedSkill) {

        document
            .getElementById("searchInput")
            .value = selectedSkill;


        searchSkills();

    }


    // ===============================
    // OPEN REQUEST FOR SELECTED USER
    // ===============================

    const receiverId =
        params.get("receiverId");


    if (receiverId) {

        sendRequest(
            parseInt(receiverId)
        );

    }

});



// ===============================
// LOGOUT
// ===============================

function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );


    if (confirmLogout) {

        localStorage.removeItem("userId");

        window.location.href =
            "login.html";

    }

}



// ===============================
// OPEN REQUEST MODAL
// ===============================

async function sendRequest(receiverId) {

    const senderId =
        parseInt(
            localStorage.getItem("userId")
        );


    if (!senderId) {

        alert("Please login first!");

        return;
    }


    // ===============================
    // GET CURRENT USER
    // ===============================

    try {

        const currentUserResponse =
            await fetch(
                `https://localhost:7022/api/User/GetUserById/${senderId}`
            );


        if (!currentUserResponse.ok) {

            alert(
                "Unable to load your profile."
            );

            return;
        }


        const currentUser =
            await currentUserResponse.json();


        // ===============================
        // GET SELECTED USER
        // ===============================

        const receiverResponse =
            await fetch(
                `https://localhost:7022/api/User/GetUserById/${receiverId}`
            );


        if (!receiverResponse.ok) {

            alert(
                "Unable to load student profile."
            );

            return;
        }


        const receiver =
            await receiverResponse.json();


        // ===============================
        // CHECK SKILLS
        // ===============================

        if (
            !currentUser.skillsOffered ||
            !receiver.skillsOffered
        ) {

            alert(
                "Skill information is missing."
            );

            return;
        }


        selectedReceiver =
            receiver;


        // ===============================
        // SHOW RECEIVER NAME
        // ===============================

        document
            .getElementById("selectedUserName")
            .textContent =
            `Requesting exchange with ${receiver.fullName}`;


        // ===============================
        // GET DROPDOWNS
        // ===============================

        const offeredSelect =
            document.getElementById(
                "offeredSkillSelect"
            );


        const wantedSelect =
            document.getElementById(
                "wantedSkillSelect"
            );


        offeredSelect.innerHTML = "";

        wantedSelect.innerHTML = "";


        // ===============================
        // CURRENT USER'S SKILLS
        // ===============================

        const offeredSkills =
            currentUser.skillsOffered
                .split(",")
                .map(skill => skill.trim())
                .filter(
                    skill => skill !== ""
                );


        // ===============================
        // RECEIVER'S SKILLS
        // ===============================

        const wantedSkills =
            receiver.skillsOffered
                .split(",")
                .map(skill => skill.trim())
                .filter(
                    skill => skill !== ""
                );


        // ===============================
        // ADD OFFERED SKILLS
        // ===============================

        offeredSkills.forEach(skill => {

            offeredSelect.innerHTML += `

                <option value="${skill}">
                    ${skill}
                </option>

            `;

        });


        // ===============================
        // ADD WANTED SKILLS
        // ===============================

        wantedSkills.forEach(skill => {

            wantedSelect.innerHTML += `

                <option value="${skill}">
                    ${skill}
                </option>

            `;

        });


        // ===============================
        // RESET SEND STATE
        // ===============================

        isSendingRequest = false;


        // ===============================
        // SHOW MODAL
        // ===============================

        document
            .getElementById("requestModal")
            .style.display = "flex";

    }

    catch (error) {

        console.error(
            "Error opening request:",
            error
        );

        alert(
            "Unable to open exchange request."
        );

    }

}



// ===============================
// CLOSE REQUEST MODAL
// ===============================

function closeRequestModal() {

    document
        .getElementById("requestModal")
        .style.display = "none";


    selectedReceiver = null;

    isSendingRequest = false;

}



// ===============================
// CONFIRM SEND REQUEST
// ===============================

async function confirmSendRequest() {

    // ===============================
    // PREVENT DOUBLE CLICK
    // ===============================

    if (isSendingRequest) {

        return;
    }


    const senderId =
        parseInt(
            localStorage.getItem("userId")
        );


    if (
        !senderId ||
        !selectedReceiver
    ) {

        alert(
            "Unable to send request."
        );

        return;
    }


    // ===============================
    // GET SELECTED SKILLS
    // ===============================

    const offeredSkill =
        document
            .getElementById("offeredSkillSelect")
            .value;


    const wantedSkill =
        document
            .getElementById("wantedSkillSelect")
            .value;


    if (
        !offeredSkill ||
        !wantedSkill
    ) {

        alert(
            "Please select both skills."
        );

        return;
    }


    // ===============================
    // LOCK REQUEST
    // ===============================

    isSendingRequest = true;


    // ===============================
    // FIND SEND BUTTON
    // ===============================

    const confirmButton =
        document.querySelector(
            "#requestModal button[onclick='confirmSendRequest()']"
        );


    // ===============================
    // DISABLE BUTTON
    // ===============================

    if (confirmButton) {

        confirmButton.disabled = true;

        confirmButton.textContent =
            "Sending...";

    }


    // ===============================
    // REQUEST DATA
    // ===============================

    const requestData = {

        senderId: senderId,

        receiverId:
            selectedReceiver.userId,

        offeredSkill:
            offeredSkill,

        wantedSkill:
            wantedSkill

    };


    console.log(
        "Sending Request:",
        requestData
    );


    try {

        // ===============================
        // SEND REQUEST TO BACKEND
        // ===============================

        const response =
            await fetch(
                "https://localhost:7022/api/ExchangeRequest/SendRequest",
                {
                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            requestData
                        )

                }
            );


        // ===============================
        // SUCCESS
        // ===============================

        if (response.ok) {

            alert(
                "Exchange Request Sent Successfully!"
            );


            closeRequestModal();


            window.location.href =
                "requests.html";


            return;

        }


        // ===============================
        // ERROR
        // ===============================

        let errorMessage =
            "Failed to send exchange request.";


        try {

            const error =
                await response.json();


            console.log(
                "Request Error:",
                error
            );


            if (error.message) {

                errorMessage =
                    error.message;

            }

        }

        catch {

            console.log(
                "Unable to read error response."
            );

        }


        alert(errorMessage);

    }

    catch (error) {

        console.error(
            "Request fetch error:",
            error
        );


        alert(
            "Unable to connect to the server.\n\n" +
            "Please make sure the backend is running."
        );

    }


    // ===============================
    // ENABLE BUTTON AGAIN
    // ===============================

    isSendingRequest = false;


    if (confirmButton) {

        confirmButton.disabled = false;

        confirmButton.textContent =
            "Send Request";

    }

}