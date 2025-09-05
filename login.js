let inputs = document.getElementsByClassName("p");
let login = document.getElementById("btn");

if (login) {   // run only on login page
    let obj = {
        myname: "",
        pass: "",
    };

    login.addEventListener("click", () => {
        obj.myname = inputs[0].value; // username
        obj.pass = inputs[1].value;   // password

        if (obj.myname === "isha" && obj.pass === "1234") {
            localStorage.setItem("username", obj.myname);
            window.location.href = "index.html"; // go to weather page
        } else {
            alert("Invalid login");
        }
    });
}

