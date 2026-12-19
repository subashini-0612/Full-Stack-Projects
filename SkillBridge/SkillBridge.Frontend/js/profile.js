// ===============================
// LOGGED-IN USER
// ===============================

const loggedInUserId =
    localStorage.getItem("userId");


// ===============================
// CHECK PROFILE USER
// ===============================

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const profileUserId =
    urlParams.get("userId") ||
    loggedInUserId;


// ===============================
// CHECK WHETHER OWN PROFILE
// ===============================

const isOwnProfile =
    String(profileUserId) ===
    String(loggedInUserId);



// ===============================
// LOAD PROFILE
// ===============================

async function loadProfile() {

    console.log(
        "Profile User ID:",
        profileUserId
    );

    console.log(
        "Own Profile:",
        isOwnProfile
    );


    if (!loggedInUserId) {

        alert("Please login first!");

        window.location.href =
            "login.html";

        return;
    }


    try {

        const response =
            await fetch(
                `https://localhost:7022/api/User/GetUserById/${profileUserId}`
            );


        if (!response.ok) {

            alert(
                "Unable to load profile. Status: " +
                response.status
            );

            return;
        }


        const user =
            await response.json();


        console.log(
            "Profile User:",
            user
        );


        // ===============================
        // TOP NAME
        // ===============================

        document.getElementById(
            "topName"
        ).innerText =
            user.fullName || "";


        // ===============================
        // PROFILE HEADER
        // ===============================

        document.getElementById(
            "fullName"
        ).innerText =
            user.fullName || "";


        document.getElementById(
            "bio"
        ).innerText =
            user.bio ||
            "No bio added yet.";


        // ===============================
        // DETAILS
        // ===============================

        document.getElementById(
            "name"
        ).innerText =
            user.fullName || "";


        document.getElementById(
            "email"
        ).innerText =
            user.email || "";


        document.getElementById(
            "college"
        ).innerText =
            user.college || "";


        document.getElementById(
            "department"
        ).innerText =
            user.department || "";


        document.getElementById(
            "location"
        ).innerText =
            user.location || "";


        document.getElementById(
            "phone"
        ).innerText =
            user.phone || "";


        document.getElementById(
            "skillsOffered"
        ).innerText =
            user.skillsOffered ||
            "No skills added";


        document.getElementById(
            "skillsWanted"
        ).innerText =
            user.skillsWanted ||
            "No skills added";


        // ===============================
        // EXPERIENCE
        // ===============================

        document.getElementById(
            "experience"
        ).innerText =
            user.experience ||
            "Not specified";


        // ===============================
        // TEACHING LEVEL
        // ===============================

        document.getElementById(
            "teachingLevel"
        ).innerText =
            user.teachingLevel ||
            "Not specified";


        // ===============================
        // PROFILE TYPE
        // ===============================

        if (isOwnProfile) {

            showOwnProfile();

        }
        else {

            showStudentProfile(user);

        }

    }

    catch (error) {

        console.error(
            "Error loading profile:",
            error
        );


        alert(
            "Unable to connect to the server.\n\n" +
            "Please make sure the backend is running."
        );
    }

}



// ===============================
// OWN PROFILE
// ===============================

function showOwnProfile() {

    const heading =
        document.querySelector(
            ".heading h1"
        );

    const description =
        document.querySelector(
            ".heading p"
        );


    if (heading) {

        heading.innerText =
            "My Profile";

    }


    if (description) {

        description.innerText =
            "Manage your profile information.";

    }


    const editButton =
        document.querySelector(
            ".edit-profile-button"
        );


    if (editButton) {

        editButton.style.display =
            "block";

    }


    removeRequestButton();

}



// ===============================
// STUDENT PROFILE
// ===============================

function showStudentProfile(user) {

    const heading =
        document.querySelector(
            ".heading h1"
        );

    const description =
        document.querySelector(
            ".heading p"
        );


    if (heading) {

        heading.innerText =
            "Student Profile";

    }


    if (description) {

        description.innerText =
            "View student information before sending an exchange request.";

    }


    // Hide Edit Profile button

    const editButton =
        document.querySelector(
            ".edit-profile-button"
        );


    if (editButton) {

        editButton.style.display =
            "none";

    }


    // Add Request Exchange button

    addRequestButton(user);

}



// ===============================
// ADD REQUEST BUTTON
// ===============================

function addRequestButton(user) {

    removeRequestButton();


    const profileCard =
        document.querySelector(
            ".profile-card"
        );


    if (!profileCard) {
        return;
    }


    const requestContainer =
        document.createElement("div");


    requestContainer.className =
        "profile-request-button";


    requestContainer.innerHTML = `

        <button
            onclick="requestExchange(${user.userId})">

            <i class="fa-solid fa-right-left"></i>

            Request Exchange

        </button>

    `;


    profileCard.appendChild(
        requestContainer
    );

}



// ===============================
// REMOVE REQUEST BUTTON
// ===============================

function removeRequestButton() {

    const existing =
        document.querySelector(
            ".profile-request-button"
        );


    if (existing) {

        existing.remove();

    }

}



// ===============================
// REQUEST EXCHANGE
// ===============================

function requestExchange(receiverId) {

    window.location.href =
        `browseskills.html?receiverId=${receiverId}`;

}



// ===============================
// LOAD PROFILE
// ===============================

loadProfile();



// ===============================
// OPEN EDIT PROFILE
// ===============================

function openEditProfile() {

    if (!isOwnProfile) {

        return;
    }


    const userId =
        localStorage.getItem("userId");


    if (!userId) {

        alert("Please login first!");

        return;
    }


    fetch(
        `https://localhost:7022/api/User/GetUserById/${userId}`
    )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Unable to load profile."
                );
            }

            return response.json();

        })

        .then(user => {

            document.getElementById(
                "editFullName"
            ).value =
                user.fullName || "";

            document.getElementById(
               "editBio"
            ).value =
                user.bio || "";


            document.getElementById(
                "editDepartment"
            ).value =
                user.department || "";


            document.getElementById(
                "editCollege"
            ).value =
                user.college || "";


            document.getElementById(
                "editPhone"
            ).value =
                user.phone || "";


            document.getElementById(
                "editLocation"
            ).value =
                user.location || "";


            document.getElementById(
                "editSkillsOffered"
            ).value =
                user.skillsOffered || "";


            document.getElementById(
                "editSkillsWanted"
            ).value =
                user.skillsWanted || "";


            document.getElementById(
                "editExperience"
            ).value =
                user.experience || "";


            document.getElementById(
                "editTeachingLevel"
            ).value =
                user.teachingLevel || "";


            document.getElementById(
                "editProfileModal"
            ).style.display =
                "flex";

        })

        .catch(error => {

            console.error(
                "Error loading profile:",
                error
            );


            alert(
                "Unable to load profile information."
            );

        });

}



// ===============================
// CLOSE EDIT PROFILE
// ===============================

function closeEditProfile() {

    document.getElementById(
        "editProfileModal"
    ).style.display =
        "none";

}



// ===============================
// SAVE PROFILE
// ===============================

async function saveProfile() {

    const userId =
        parseInt(
            localStorage.getItem("userId")
        );


    if (!userId) {

        alert("Please login first!");

        return;
    }


    try {

        // ===============================
        // GET EXISTING USER
        // ===============================

        const response =
            await fetch(
                `https://localhost:7022/api/User/GetUserById/${userId}`
            );


        if (!response.ok) {

            alert(
                "Unable to load user information."
            );

            return;
        }


        const user =
            await response.json();


        // ===============================
        // UPDATE FIELDS
        // ===============================

        user.fullName =
            document.getElementById(
                "editFullName"
            ).value.trim();

        user.bio =
            document.getElementById(
                "editBio"
            ).value.trim();


        user.department =
            document.getElementById(
                "editDepartment"
            ).value.trim();


        user.college =
            document.getElementById(
                "editCollege"
            ).value.trim();


        user.phone =
            document.getElementById(
                "editPhone"
            ).value.trim();


        user.location =
            document.getElementById(
                "editLocation"
            ).value.trim();


        user.skillsOffered =
            document.getElementById(
                "editSkillsOffered"
            ).value.trim();


        user.skillsWanted =
            document.getElementById(
                "editSkillsWanted"
            ).value.trim();


        // ===============================
        // NEW FIELDS
        // ===============================

        user.experience =
            document.getElementById(
                "editExperience"
            ).value.trim();


        user.teachingLevel =
            document.getElementById(
                "editTeachingLevel"
            ).value.trim();


        // ===============================
        // UPDATE USER
        // ===============================

        const updateResponse =
            await fetch(
                "https://localhost:7022/api/User/UpdateUser",
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(user)
                }
            );


        if (updateResponse.ok) {

            alert(
                "Profile Updated Successfully!"
            );


            closeEditProfile();


            location.reload();

        }

        else {

            const errorText =
                await updateResponse.text();


            console.error(
                "Update error:",
                errorText
            );


            alert(
                "Failed to update profile."
            );

        }

    }

    catch (error) {

        console.error(
            "Error updating profile:",
            error
        );


        alert(
            "Unable to connect to the server.\n\n" +
            "Please make sure the backend is running."
        );

    }

}



// ===============================
// LOGOUT
// ===============================

function logout() {

    const confirmLogout =
        confirm(
            "Are you sure you want to logout?"
        );


    if (confirmLogout) {

        localStorage.removeItem(
            "userId"
        );


        window.location.href =
            "login.html";

    }

}