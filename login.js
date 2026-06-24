const API_URL =
"https://script.google.com/macros/s/AKfycbzNYALug8mR1OGfojcZKBubd91uVxxi-QVDJP0IcOUeEu_aWZ6coBpjFpxneL5-3rqv8w/exec";

document
.getElementById("loginForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    const message =
    document.getElementById("loginMessage");

    message.innerHTML = "Memproses login...";

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                action: "login",
                username: username,
                password: password
            })

        });

        const result =
        await response.json();

        if(result.success){

            localStorage.setItem(
                "sikapraUser",
                JSON.stringify(result)
            );

            window.location.href =
            "dashboard.html";

        } else {

            message.innerHTML =
            result.message;

        }

    } catch(error){

        message.innerHTML =
        "Koneksi ke server gagal";

        console.error(error);

    }

});