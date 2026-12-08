// ==============================
// Elements
// ==============================

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const errorMessage =
    document.getElementById("errorMessage");


// ==============================
// Password Visibility
// ==============================

togglePassword.addEventListener("click", () => {

    const isPassword =
        passwordInput.type === "password";

    passwordInput.type =
        isPassword ? "text" : "password";

    togglePassword.textContent =
        isPassword ? "非表示" : "表示";

});


// ==============================
// Error
// ==============================

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.style.display = "block";

}

function hideError() {

    errorMessage.textContent = "";
    errorMessage.style.display = "none";

}


// ==============================
// Login
// ==============================

loginForm.addEventListener("submit", (event) => {

    event.preventDefault();

    hideError();

    const email = emailInput.value.trim();
    const password = passwordInput.value;


    // 入力チェック

    if (!email || !password) {

        showError("メールアドレスとパスワードを入力してください。");

        return;

    }


    if (!emailInput.checkValidity()) {

        showError("正しいメールアドレスを入力してください。");

        return;

    }


    if (password.length < 8) {

        showError("パスワードは8文字以上で入力してください。");

        return;

    }


    // 仮ログイン処理

    console.log("ログイン情報を入力しました。");

    alert(
        "ログイン機能は現在準備中です。\nSupabase接続後に利用できるようになります。"
    );

});