// ===============================
// LOAD REQUESTS
// ===============================

async function loadRequests() {

    const response = await fetch(
        "https://localhost:7022/api/ExchangeRequest/GetAllRequests"
    );

    if (!response.ok) {
        alert("Unable to load requests.");
        return;
    }

    const requests = await response.json();


    // ===============================
    // GET ALL USERS
    // ===============================

    const userResponse = await fetch(
        "https://localhost:7022/api/User/GetAllUsers"
    );

    if (!userResponse.ok) {
        alert("Unable to load users.");
        return;
    }

    const users = await userResponse.json();


    // ===============================
    // CURRENT USER
    // ===============================

    const currentUserId =
        parseInt(localStorage.getItem("userId"));


    // ===============================
    // GET CONTAINERS
    // ===============================

    const receivedContainer =
        document.getElementById("receivedRequests");

    const sentContainer =
        document.getElementById("sentRequests");

    const acceptedContainer =
        document.getElementById("acceptedRequests");


    // Clear old data

    receivedContainer.innerHTML = "";
    sentContainer.innerHTML = "";
    acceptedContainer.innerHTML = "";


    // ===============================
    // SEPARATE REQUESTS
    // ===============================

    const receivedRequests = requests.filter(request =>
        request.receiverId === currentUserId
    );

    const sentRequests = requests.filter(request =>
        request.senderId === currentUserId
    );

    const acceptedRequests = requests.filter(request =>
        (request.senderId === currentUserId ||
        request.receiverId === currentUserId) &&
        (
            request.status.toLowerCase() === "accepted" ||
            request.status.toLowerCase() === "completed"
        )
    );


    // ===============================
    // REMOVE DUPLICATE ACCEPTED EXCHANGES
    // ===============================

    const uniqueAcceptedRequests = [];

    acceptedRequests.forEach(request => {

        const user1 =
            Math.min(request.senderId, request.receiverId);

        const user2 =
            Math.max(request.senderId, request.receiverId);

        const skill1 =
            [request.offeredSkill, request.wantedSkill]
                .sort()
                .join("|");

        const key =
            `${user1}-${user2}-${skill1}`;


        const existing =
            uniqueAcceptedRequests.find(item => {

                const existingUser1 =
                    Math.min(item.senderId, item.receiverId);

                const existingUser2 =
                    Math.max(item.senderId, item.receiverId);

                const existingSkill =
                    [item.offeredSkill, item.wantedSkill]
                        .sort()
                        .join("|");

                return `${existingUser1}-${existingUser2}-${existingSkill}` === key;

            });


        if (!existing) {

            uniqueAcceptedRequests.push(request);

        }
        else if (
            request.status.toLowerCase() === "completed" &&
            existing.status.toLowerCase() === "accepted"
        ) {

            const index =
                uniqueAcceptedRequests.indexOf(existing);

            uniqueAcceptedRequests[index] = request;

        }

    });


    // ===============================
    // RECEIVED REQUESTS
    // ===============================

    if (receivedRequests.length === 0) {

        receivedContainer.innerHTML = `
            <div class="no-requests">
                <p>No received requests.</p>
            </div>
        `;

    }
    else {

        receivedRequests.forEach(request => {

            const sender = users.find(user =>
                user.userId === request.senderId
            );

            const receiver = users.find(user =>
                user.userId === request.receiverId
            );


            receivedContainer.innerHTML += `

                <div class="request-card">

                    <div class="request-header">

                        <h2>Exchange Request</h2>

                        <span class="status ${request.status.toLowerCase()}">
                            ${request.status}
                        </span>

                    </div>


                    <p>
                        <strong>From:</strong>
                        ${sender ? sender.fullName : "Unknown"}
                    </p>


                    <p>
                        <strong>To:</strong>
                        ${receiver ? receiver.fullName : "Unknown"}
                    </p>


                    <p>
                        <strong>Offered Skill:</strong>
                        ${request.offeredSkill}
                    </p>


                    <p>
                        <strong>Wanted Skill:</strong>
                        ${request.wantedSkill}
                    </p>


                    <p>
                        <strong>Requested:</strong>
                        ${formatRequestedDate(request.requestedDate)}
                    </p>


                    ${
                        request.status.toLowerCase() === "pending"
                        ?

                        `
                        <div class="request-buttons">

                            <button
                                class="accept-btn"
                                onclick="acceptRequest(${request.requestId})">
                                Accept
                            </button>

                            <button
                                class="reject-btn"
                                onclick="rejectRequest(${request.requestId})">
                                Reject
                            </button>

                        </div>
                        `

                        :

                        ""
                    }

                </div>

            `;

        });

    }


    // ===============================
    // SENT REQUESTS
    // ===============================

    if (sentRequests.length === 0) {

        sentContainer.innerHTML = `
            <div class="no-requests">
                <p>No sent requests.</p>
            </div>
        `;

    }
    else {

        sentRequests.forEach(request => {

            const sender = users.find(user =>
                user.userId === request.senderId
            );

            const receiver = users.find(user =>
                user.userId === request.receiverId
            );


            sentContainer.innerHTML += `

                <div class="request-card">

                    <div class="request-header">

                        <h2>Exchange Request</h2>

                        <span class="status ${request.status.toLowerCase()}">
                            ${request.status}
                        </span>

                    </div>


                    <p>
                        <strong>From:</strong>
                        ${sender ? sender.fullName : "Unknown"}
                    </p>


                    <p>
                        <strong>To:</strong>
                        ${receiver ? receiver.fullName : "Unknown"}
                    </p>


                    <p>
                        <strong>Offered Skill:</strong>
                        ${request.offeredSkill}
                    </p>


                    <p>
                        <strong>Wanted Skill:</strong>
                        ${request.wantedSkill}
                    </p>


                    <p>
                        <strong>Requested:</strong>
                        ${formatRequestedDate(request.requestedDate)}
                    </p>

                </div>

            `;

        });

    }


    // ===============================
    // ACCEPTED EXCHANGES
    // ===============================

    if (uniqueAcceptedRequests.length === 0) {

        acceptedContainer.innerHTML = `
            <div class="no-requests">
                <p>No accepted exchanges yet.</p>
            </div>
        `;

    }
    else {

        uniqueAcceptedRequests.forEach(request => {

            const otherUserId =
                request.senderId === currentUserId
                    ? request.receiverId
                    : request.senderId;


            const otherUser = users.find(user =>
                user.userId === otherUserId
            );


            acceptedContainer.innerHTML += `

                <div class="request-card">

                    <div class="request-header">

                        <h2>Skill Exchange</h2>

                        <span class="status ${request.status.toLowerCase()}">
                            ${request.status}
                        </span>

                    </div>


                    <p>
                        <strong>Exchange Partner:</strong>
                        ${otherUser ? otherUser.fullName : "Unknown"}
                    </p>


                    <p>
                        <strong>Offered Skill:</strong>
                        ${request.offeredSkill}
                    </p>


                    <p>
                        <strong>Wanted Skill:</strong>
                        ${request.wantedSkill}
                    </p>


                    <p>
                        <strong>Requested:</strong>
                        ${formatRequestedDate(request.requestedDate)}
                    </p>


                    <button
                        class="start-exchange-btn"
                        onclick="startExchange(${request.requestId})">
                        Start Exchange
                    </button>

                </div>

            `;

        });

    }

}


// ===============================
// ACCEPT REQUEST
// ===============================

async function acceptRequest(id) {

    const response = await fetch(
        `https://localhost:7022/api/ExchangeRequest/AcceptRequest/${id}`,
        {
            method: "PUT"
        }
    );


    if (response.ok) {

        alert("Request Accepted!");

        await loadRequests();

    }
    else {

        alert("Failed to accept request.");

    }

}


// ===============================
// REJECT REQUEST
// ===============================

async function rejectRequest(id) {

    const response = await fetch(
        `https://localhost:7022/api/ExchangeRequest/RejectRequest/${id}`,
        {
            method: "PUT"
        }
    );


    if (response.ok) {

        alert("Request Rejected!");

        await loadRequests();

    }
    else {

        alert("Failed to reject request.");

    }

}


// ===============================
// LOAD LOGGED-IN USER
// ===============================

async function loadRequestUser() {

    const userId =
        parseInt(localStorage.getItem("userId"));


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


    document.getElementById("requestUserName").textContent =
        user.fullName;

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
// START EXCHANGE
// ===============================

function startExchange(requestId) {

    window.location.href =
        `exchange.html?requestId=${requestId}`;

}


// ===============================
// FORMAT DATE & TIME
// ===============================

function formatRequestedDate(date) {

    if (!date) {
        return "";
    }


    const d = new Date(date);


    return d.toLocaleString("en-IN", {

        day: "2-digit",
        month: "short",
        year: "numeric",

        hour: "2-digit",
        minute: "2-digit"

    });

}


// ===============================
// START
// ===============================

loadRequestUser();

loadRequests();