// ===============================
// GET REQUEST ID
// ===============================

const params = new URLSearchParams(window.location.search);

const requestId = parseInt(params.get("requestId"));


// ===============================
// LOAD EXCHANGE
// ===============================

async function loadExchange() {

    const currentUserId =
        parseInt(localStorage.getItem("userId"));

    if (!currentUserId) {

        window.location.href = "login.html";

        return;
    }


    if (!requestId) {

        alert("Exchange request not found.");

        window.location.href = "requests.html";

        return;
    }


    // ===============================
    // GET ALL REQUESTS
    // ===============================

    const requestResponse = await fetch(
        "https://localhost:7022/api/ExchangeRequest/GetAllRequests"
    );

    if (!requestResponse.ok) {

        alert("Unable to load exchange request.");

        return;
    }

    const requests = await requestResponse.json();


    // ===============================
    // FIND THIS REQUEST
    // ===============================


    console.log("URL Request ID:", requestId);
    console.log("All Requests:", requests);


    const request = requests.find(
    request => Number(request.requestId) === Number(requestId)
    );

    console.log("Found Request:", request);

    if (!request) {

        alert("Exchange request not found.");

        window.location.href = "requests.html";

        return;
    }


    // ===============================
    // CHECK ACCEPTED
    // ===============================

    if (request.status.toLowerCase() !== "accepted") {

        alert("This exchange request is not accepted.");

        window.location.href = "requests.html";

        return;
    }


    // ===============================
    // GET CURRENT USER
    // ===============================

    const currentUserResponse = await fetch(
        `https://localhost:7022/api/User/GetUserById/${currentUserId}`
    );

    if (!currentUserResponse.ok) {

        alert("Unable to load your profile.");

        return;
    }

    const currentUser =
        await currentUserResponse.json();


    // ===============================
    // FIND PARTNER
    // ===============================

    const partnerId =
        request.senderId === currentUserId
            ? request.receiverId
            : request.senderId;


    const partnerResponse = await fetch(
        `https://localhost:7022/api/User/GetUserById/${partnerId}`
    );

    if (!partnerResponse.ok) {

        alert("Unable to load exchange partner.");

        return;
    }


    const partner =
        await partnerResponse.json();


    // ===============================
    // DISPLAY USER NAME
    // ===============================

    document.getElementById("exchangeUserName").textContent =
        currentUser.fullName;


    // ===============================
    // DISPLAY PARTNER
    // ===============================

    document.getElementById("partnerName").textContent =
        partner.fullName;


    // ===============================
    // DISPLAY SKILLS
    // ===============================

    if (request.senderId === currentUserId) {

    document.getElementById("offeredSkill").textContent =
        request.offeredSkill;

    document.getElementById("wantedSkill").textContent =
        request.wantedSkill;

    }

    else {

    document.getElementById("offeredSkill").textContent =
        request.wantedSkill;

    document.getElementById("wantedSkill").textContent =
        request.offeredSkill;

    }

}


// ===============================
// START CHAT
// ===============================

function startChat() {

    window.location.href =
        `chat.html?requestId=${requestId}`;

}

// ===============================
// COMPLETE EXCHANGE
// ===============================

async function completeExchange() {

    const confirmComplete =
        confirm("Are you sure you want to mark this exchange as completed?");

    if (!confirmComplete) {
        return;
    }

    const response = await fetch(
        `https://localhost:7022/api/ExchangeRequest/CompleteExchange/${requestId}`,
        {
            method: "PUT"
        }
    );

    if (response.ok) {

        alert("Exchange completed successfully! ✓");

        window.location.href = "requests.html";

    }
    else {

        alert("Failed to complete exchange.");

    }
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
// START
// ===============================

loadExchange();