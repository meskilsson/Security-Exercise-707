// OBS: detta är MEDVETET osäkert startexempel för övningen.

const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginStatus = document.querySelector("#loginStatus");
const welcomeText = document.querySelector("#welcomeText");

const deleteAccountBtn = document.querySelector('#deleteAccountBtn');

const commentInput = document.querySelector("#commentInput");
const commentOutput = document.querySelector("#commentOutput");

// Hämtar ev. namn från URL: ?name=<NAME>
const params = new URLSearchParams(location.search);
const nameParam = params.get("name");
if (nameParam) {
	welcomeText.textContent = "Välkommen " + nameParam + "!";
}

// Fake-inloggning
loginForm.addEventListener("submit", async (event) => {
	event.preventDefault();

	const username = usernameInput.value;
	const password = passwordInput.value;


	localStorage.setItem("lastLoginUser", username);


	//Borde vara cookies
	// document.cookie = "session=abc123; Secure; HttpOnly; SameSite=Strict";

	// localStorage.setItem("lastLoginPassword", password);

	// Fake "API-anrop"
	await new Promise((resolve) => setTimeout(resolve, 500));

	if (password === "password123") {
		const fakeToken = "FAE_JWT_TOKEN_123";


		// Använd sessionStorage som rensar lösenordet varje gång fliken stängs.
		// sessionStorage.setItem("jwt", fakeToken);


		// Säkerhetsrisk.
		// console.log("Inloggad med token:", fakeToken, "för användare:", username);

		loginStatus.textContent = "Inloggning lyckades!";
		loginStatus.style.color = 'green';

		welcomeText.textContent = `Välkommen ${username}!`;

	} else if (password.length < 6) {
		loginStatus.textContent =
			"Lösenordet måste ha fler än 6 tecken."
		loginStatus.style.color = 'red';
	} else {

		loginStatus.textContent =
			"Fel: lösenordet eller användarnamnet stämmer inte.";
		loginStatus.style.color = 'red';
	}
});

document.querySelector("#saveCommentBtn").addEventListener("click", () => {
	const text = commentInput.value;
	commentOutput.textContent = text;
});

function deleteAccount() {
	alert("Ditt konto har tagits bort permanent!");
}


deleteAccountBtn.addEventListener('click', () => {
	confirm('Vill du verkligen ta bort kontot?') + deleteAccount();
});