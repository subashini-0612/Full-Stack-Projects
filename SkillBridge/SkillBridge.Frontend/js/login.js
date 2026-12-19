// ===============================
// LOGIN FORM
// ===============================

const loginForm =
    document.getElementById("loginForm");


loginForm.addEventListener(
    "submit",
    async function (e) {

        e.preventDefault();


        // ===============================
        // GET LOGIN VALUES
        // ===============================

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;


        // ===============================
        // CHECK EMPTY FIELDS
        // ===============================

        if (!email || !password) {

            alert("Please enter email and password.");

            return;
        }


        // ===============================
        // LOGIN OBJECT
        // ===============================

        const user = {

            email: email,

            password: password

        };


        try {

            // ===============================
            // SEND LOGIN REQUEST
            // ===============================

            const response = await fetch(
                "https://localhost:7022/api/Auth/Login",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(user)

                }
            );


            console.log(
                "Login response status:",
                response.status
            );


            // ===============================
            // LOGIN SUCCESS
            // ===============================

            if (response.ok) {

                const data =
                    await response.json();


                console.log(
                    "Login data:",
                    data
                );


                localStorage.setItem(
                    "userId",
                    data.userId
                );


                alert(
                    "Login Successful!"
                );


                window.location.href =
                    "dashboard.html";

            }


            // ===============================
            // LOGIN FAILED
            // ===============================

            else {

                const errorText =
                    await response.text();


                console.log(
                    "Login error:",
                    errorText
                );


                alert(
                    "Invalid Email or Password!"
                );

            }

        }


        catch (error) {

            console.error(
                "Login fetch error:",
                error
            );


            alert(
                "Unable to connect to the server.\n\n" +
                "Please make sure the backend is running."
            );

        }

    }
);


// ===============================
// SHOW / HIDE PASSWORD
// ===============================

function togglePassword(inputId, button) {

    const input =
        document.getElementById(inputId);

    const icon =
        button.querySelector("i");


    if (input.type === "password") {

        // Show password

        input.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    }

    else {

        // Hide password

        input.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }

}