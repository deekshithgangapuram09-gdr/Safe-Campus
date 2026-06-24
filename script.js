function registerUser(){


let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

localStorage.setItem("name", name);
localStorage.setItem("email", email);
localStorage.setItem("password", password);

alert("Registration Successful");

window.location.href = "login.html";
```

}


function searchTopic(){

    let topic =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    if(topic === "flood"){
        alert("Flood Safety Module Found");
    }
    else if(topic === "earthquake"){
        alert("Earthquake Safety Module Found");
    }
    else if(topic === "fire"){
        alert("Fire Safety Module Found");
    }
    else{
        alert("Topic not found");
    }

}
