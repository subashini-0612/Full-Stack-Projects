// ===============================
// REGISTER FORM
// ===============================

const registerForm =
    document.getElementById("registerForm");


registerForm.addEventListener(
    "submit",
    async function (e) {

        e.preventDefault();


        // ===============================
        // GET FORM VALUES
        // ===============================

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        // ===============================
        // CHECK PASSWORD
        // ===============================

        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;
        }


        // ===============================
        // USER OBJECT
        // ===============================

        const user = {

            fullName: fullName,

            email: email,

            password: password,

            college: "",

            department: "",

            location: "",

            phone: "",

            bio: "",

            skillsOffered: "",

            skillsWanted: ""
        };


        // ===============================
        // SEND TO BACKEND
        // ===============================

        try {

            const response = await fetch(
                "https://localhost:7022/api/Auth/Register",
                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify(user)

                }
            );


            // ===============================
            // SUCCESS
            // ===============================

            if (response.ok) {

                alert("Registration Successful!");

                window.location.href =
                    "login.html";

            }


            // ===============================
            // ERROR
            // ===============================

            else {

                const error =
                    await response.text();

                alert(error);

            }

        }

        catch (error) {

            console.error(error);

            alert(
                "Unable to connect to the server."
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


    // ===============================
    // SHOW PASSWORD
    // ===============================

    if (input.type === "password") {

        input.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    }


    // ===============================
    // HIDE PASSWORD
    // ===============================

    else {

        input.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }

}