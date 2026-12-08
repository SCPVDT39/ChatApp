const saveAccountBtn = document.getElementById("saveAccountBtn");
const saveAppSettingsBtn = document.getElementById("saveAppSettingsBtn");
const logoutBtn = document.getElementById("logoutBtn");

// アカウント設定の保存
saveAccountBtn.addEventListener("click", () => {
    const displayName = document.getElementById("displayName").value.trim();

    if (!displayName) {
        alert("ユーザー名を入力してください。");
        return;
    }

    console.log("ユーザー名:", displayName);
    alert("アカウント設定の保存機能は準備中です。");
});

// アプリ設定の保存
saveAppSettingsBtn.addEventListener("click", () => {
    const theme = document.getElementById("themeSelect").value;
    const notification = document.getElementById("notificationToggle").value;

    console.log("アプリ設定:", {
        theme: theme,
        notification: notification
    });

    alert("アプリ設定の保存機能は準備中です。");
});

// ログアウト
logoutBtn.addEventListener("click", () => {
    const confirmed = confirm("ログアウトしますか？");

    if (!confirmed) {
        return;
    }

    alert("ログアウト機能は準備中です。");
});