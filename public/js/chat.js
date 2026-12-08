// ==============================
// DOM要素
// ==============================

const messageArea = document.getElementById("messageArea");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

const menuBtn = document.getElementById("menuBtn");
const attachBtn = document.getElementById("attachBtn");

const memberSidebar = document.getElementById("memberSidebar");

// ==============================
// Socket.IO 接続
// ==============================

const socket = io();

socket.on("connect", () => {
    console.log("サーバーに接続しました:", socket.id);
});

socket.on("disconnect", () => {
    console.log("サーバーとの接続が切れました。");
});

// ==============================
// メッセージ送信
// ==============================

function sendMessage() {

    const text = messageInput.value.trim();

    if (!text) {
        return;
    }

    const now = new Date();

    const time = now.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const message = {
        text: text,
        time: time
    };

    addMessage(message);

    console.log("送信メッセージ:", message);

    messageInput.value = "";
    messageInput.focus();
}

// ==============================
// メッセージ表示
// ==============================

function addMessage(message) {

    const messageElement = document.createElement("div");
    messageElement.className = "message sent";

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = message.text;

    const time = document.createElement("div");
    time.className = "message-time";
    time.textContent = message.time;

    messageElement.appendChild(content);
    messageElement.appendChild(time);

    messageArea.appendChild(messageElement);

    messageArea.scrollTop = messageArea.scrollHeight;
}

// ==============================
// 送信ボタン
// ==============================

sendBtn.addEventListener("click", sendMessage);

// Enterキーでも送信
messageInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

// ==============================
// メニューボタン
// ==============================

menuBtn.addEventListener("click", () => {

    memberSidebar.classList.toggle("show");

});

// ==============================
// 添付ボタン
// ==============================

attachBtn.addEventListener("click", () => {

    alert("ファイル添付機能は準備中です。");

});