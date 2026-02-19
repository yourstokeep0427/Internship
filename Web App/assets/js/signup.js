function sign_up(){
    //Fetching the DOM elememnts and input value
    let f_name = document.getElementById("first_name").value
    let l_name = document.getElementById("last_name").value
    let email = document.getElementById("first_name").value
    let password = document.getElementById("first_name").value

    let data = {
        "email": email,
        "password": password,
        "first_name": first_name,
        "last_name": last_name
    }
    fetch("https://devplat.heraldcollege.edu.np/herald-auth/auth/signup", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
        .then((response) => response.json())
        .then((json) => console.log(json));
}