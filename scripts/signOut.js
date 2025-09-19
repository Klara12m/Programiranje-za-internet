//SIGN OUT
//By clicking on the sign out button function dandleSignOut is called
const signOutButton = document.getElementById("sign-out-button");
signOutButton.addEventListener("click", handleSignOut);

function handleSignOut() {
    // Delete the cookie
    document.cookie = `email=; path=/`;

    //A confirm window is opened
    const userAnswer = confirm("Do you want to sign out?");

    //If the user clicks OK, redirect to the main page 
    if(userAnswer)
        window.location.href = "../index.html";
}
