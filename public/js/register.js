const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const displayName = document.getElementById("displayName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!displayName || !email || !password || !confirmPassword) {
        alert("すべての項目を入力してください。");
        return;
    }

    if (password.length < 8) {
        alert("パスワードは8文字以上にしてください。");
        return;
    }

    if (password !== confirmPassword) {
        alert("パスワードが一致しません。");
        return;
    }

    console.log("新規登録情報を受け取りました:", {
        displayName: displayName,
        email: email
    });

    alert("新規登録機能は現在準備中です。");
});