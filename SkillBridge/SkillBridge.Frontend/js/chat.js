// ===============================
// GET REQUEST ID
// ===============================

const params = new URLSearchParams(window.location.search);

const requestId = parseInt(params.get("requestId"));


// ===============================
// CURRENT USER
// ===============================

const currentUserId =
    parseInt(localStorage.getItem("userId"));


// ===============================
// LOAD CHAT
// ===============================

async function loadChat() {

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


    const request = requests.find(
        request => Number(request.requestId) === Number(requestId)
    );


    if (!request) {

        alert("Exchange request not found.");

        window.location.href = "requests.html";

        return;
    }


    // ===============================
    // CHECK ACCEPTED
    // ===============================

    if (request.status.toLowerCase() !== "accepted") {

        alert("This exchange is not accepted.");

        window.location.href = "requests.html";

        return;
    }


    // ===============================
    // FIND PARTNER
    // ===============================

    const partnerId =
        request.senderId === currentUserId
            ? request.receiverId
            : request.senderId;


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
    // GET PARTNER
    // ===============================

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
    // DISPLAY NAMES
    // ===============================

    document.getElementById("chatUserName").textContent =
        currentUser.fullName;

    document.getElementById("partnerName").textContent =
        partner.fullName;


    // ===============================
    // LOAD SAVED MESSAGES
    // ===============================

    await loadMessages();

}


// ===============================
// LOAD MESSAGES
// ===============================

async function loadMessages() {

    const response = await fetch(
        `https://localhost:7022/api/Chat/GetMessages/${requestId}`
    );

    if (!response.ok) {

        alert("Unable to load messages.");

        return;
    }

    const messages = await response.json();

    const container =
        document.getElementById("messagesContainer");

    container.innerHTML = "";


    // ===============================
    // NO MESSAGES
    // ===============================

    if (messages.length === 0) {

        container.innerHTML = `
            <div class="no-messages">
                <p>No messages yet.</p>
            </div>
        `;

        return;
    }


    // ===============================
    // DISPLAY MESSAGES
    // ===============================

    messages.forEach(message => {

    const isMyMessage =
        message.senderId === currentUserId;

    const messageClass =
        isMyMessage
            ? "my-message"
            : "partner-message";


    container.innerHTML += `

    <div class="message ${messageClass}"
         ${isMyMessage
            ? `oncontextmenu="showMessageMenu(event, ${message.chatMessageId})"`
            : ""
         }>

        <div class="message-content">

            <p>${message.message}</p>

        </div>

    </div>

`;

});


    // Scroll to bottom

    container.scrollTop =
        container.scrollHeight;

}


// ===============================
// SEND MESSAGE
// ===============================

async function sendMessage() {

    const input =
        document.getElementById("messageInput");

    const message =
        input.value.trim();


    if (message === "") {

        return;
    }


    // ===============================
    // GET PARTNER
    // ===============================

    const requestResponse = await fetch(
        "https://localhost:7022/api/ExchangeRequest/GetAllRequests"
    );

    if (!requestResponse.ok) {

        alert("Unable to find exchange request.");

        return;
    }

    const requests = await requestResponse.json();

    const request = requests.find(
        request => Number(request.requestId) === Number(requestId)
    );


    if (!request) {

        alert("Exchange request not found.");

        return;
    }


    const receiverId =
        request.senderId === currentUserId
            ? request.receiverId
            : request.senderId;


    // ===============================
    // MESSAGE OBJECT
    // ===============================

    const chatMessage = {

        requestId: requestId,

        senderId: currentUserId,

        receiverId: receiverId,

        message: message

    };


    // ===============================
    // SEND TO BACKEND
    // ===============================

    const response = await fetch(
        "https://localhost:7022/api/Chat/SendMessage",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(chatMessage)
        }
    );


    if (!response.ok) {

        alert("Failed to send message.");

        return;
    }


    // Clear input

    input.value = "";


    // Reload messages from database

    await loadMessages();

}


// ===============================
// ENTER KEY
// ===============================

document
    .getElementById("messageInput")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    });



// ===============================
// DELETE MESSAGE
// ===============================

async function deleteMessage(messageId) {

    const confirmDelete =
        confirm("Are you sure you want to delete this message?");

    if (!confirmDelete) {
        return;
    }


    const response = await fetch(
        `https://localhost:7022/api/Chat/DeleteMessage/${messageId}`,
        {
            method: "DELETE",

            headers: {
                "UserId": currentUserId.toString()
            }
        }
    );


    if (!response.ok) {

        alert("Failed to delete message.");

        return;
    }


    // Reload messages after deleting

    await loadMessages();


}
// ===============================
// RIGHT CLICK MESSAGE MENU
// ===============================

let selectedMessageId = null;


function showMessageMenu(event, messageId) {

    event.preventDefault();

    selectedMessageId = messageId;

    const menu =
        document.getElementById("messageContextMenu");

    menu.style.display = "block";

    menu.style.left = event.pageX + "px";

    menu.style.top = event.pageY + "px";
}


// ===============================
// DELETE SELECTED MESSAGE
// ===============================

async function deleteSelectedMessage() {

    if (!selectedMessageId) {
        return;
    }

    const confirmDelete =
        confirm("Are you sure you want to delete this message?");

    if (!confirmDelete) {

        document.getElementById(
            "messageContextMenu"
        ).style.display = "none";

        return;
    }


    await deleteMessage(selectedMessageId);


    selectedMessageId = null;

    document.getElementById(
        "messageContextMenu"
    ).style.display = "none";
}


// ===============================
// CLOSE MENU
// ===============================

document.addEventListener("click", function() {

    document.getElementById(
        "messageContextMenu"
    ).style.display = "none";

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

        window.location.href = "login.html";

    }

}


async function markMessagesAsRead() {

    if (!currentUserId || !requestId) {
        return;
    }

    const response = await fetch(
        `https://localhost:7022/api/Chat/MarkMessagesAsRead/${requestId}/${currentUserId}`,
        {
            method: "PUT"
        }
    );

    if (!response.ok) {
        console.log("Unable to mark messages as read.");
    }
}

async function loadUnreadCount() {

    const userId = parseInt(
        localStorage.getItem("userId")
    );

    if (!userId) {
        return;
    }

    const response = await fetch(
        `https://localhost:7022/api/Chat/GetUnreadCount/${userId}`
    );

    if (!response.ok) {
        return;
    }

    const count = await response.json();

    const badge =
        document.getElementById("unreadCount");

    if (!badge) {
        return;
    }

    if (count > 0) {
        badge.textContent = count;
        badge.style.display = "inline-flex";
    }
    else {
        badge.textContent = "";
        badge.style.display = "none";
    }
}

// ===============================
// START
// ===============================

async function startChat() {

    await loadChat();

    await markMessagesAsRead();

}

startChat();
