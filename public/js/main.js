// ==============================
// ChatApp Main JavaScript
// ==============================

console.log("ChatApp JavaScript loaded!");


// ==============================
// Page Navigation
// ==============================

// ルーム作成ページへ移動
function openCreateRoom() {
    location.href = "/html/create-room.html";
}

// ルーム参加ページへ移動
function openJoinRoom() {
    location.href = "/html/join-room.html";
}


// ==============================
// Button Events
// ==============================

// ルーム作成ボタン
const createRoomBtn = document.getElementById("createRoomBtn");

if (createRoomBtn) {
    createRoomBtn.addEventListener("click", openCreateRoom);
}


// ルーム参加ボタン
const joinRoomBtn = document.getElementById("joinRoomBtn");

if (joinRoomBtn) {
    joinRoomBtn.addEventListener("click", openJoinRoom);
}


// クイックアクション：ルーム作成
const createRoomCard = document.getElementById("createRoomCard");

if (createRoomCard) {
    createRoomCard.addEventListener("click", openCreateRoom);
}


// クイックアクション：ルーム参加
const joinRoomCard = document.getElementById("joinRoomCard");

if (joinRoomCard) {
    joinRoomCard.addEventListener("click", openJoinRoom);
}