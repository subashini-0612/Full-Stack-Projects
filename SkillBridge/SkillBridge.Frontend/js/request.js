async function sendRequest(receiverId) {

    const senderId = parseInt(localStorage.getItem("userId"));

    if (!senderId) {
        alert("Please login first!");
        return;
    }

    // Get all users
    const response = await fetch(
        "https://localhost:7022/api/User/GetAllUsers"
    );

    if (!response.ok) {
        alert("Unable to get user information.");
        return;
    }

    const users = await response.json();

    // Find logged-in user
    const currentUser = users.find(user =>
        user.userId === senderId
    );

    if (!currentUser) {
        alert("User not found.");
        return;
    }


    // Get existing requests
    const requestResponse = await fetch(
        "https://localhost:7022/api/ExchangeRequest/GetAllRequests"
    );

    if (!requestResponse.ok) {
        alert("Unable to check existing requests.");
        return;
    }

    const requests = await requestResponse.json();


    // Check if a request already exists
    const existingRequest = requests.find(request =>
        request.senderId == senderId &&
        request.receiverId == receiverId &&
        request.status === "Pending"
    );

    if (existingRequest) {

        alert("You already have a pending request with this user.");
        return;

    }


    // Create new request
    const request = {

        senderId: senderId,

        receiverId: receiverId,

        offeredSkill: currentUser.skillsOffered,

        wantedSkill: currentUser.skillsWanted
    };

    console.log("Sending request:", request);


    // Send request
    const sendResponse = await fetch(
        "https://localhost:7022/api/ExchangeRequest/SendRequest",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(request)
        }
    );


    if (sendResponse.ok) {

        alert("Request Sent Successfully!");

    }
    else {

        alert("Failed to send request!");

    }
}