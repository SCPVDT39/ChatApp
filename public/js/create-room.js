// ==============================
// Elements
// ==============================

const createRoomForm = document.getElementById("createRoomForm");

const roomNameInput = document.getElementById("roomName");
const roomDescriptionInput = document.getElementById("roomDescription");

const roomNameCount = document.getElementById("roomNameCount");
const descriptionCount = document.getElementById("descriptionCount");

const errorMessage = document.getElementById("errorMessage");

const createButton = document.getElementById("roomCreateConfirmBtn");


// ==============================
// Character Count
// ==============================

roomNameInput.addEventListener("input", () => {

    roomNameCount.textContent =
        `${roomNameInput.value.length} / 40`;

});

roomDescriptionInput.addEventListener("input", () => {

    descriptionCount.textContent =
        `${roomDescriptionInput.value.length} / 200`;

});


// ==============================
// Error Message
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
// Create Room
// ==============================

createRoomForm.addEventListener("submit", (event) => {

    event.preventDefault();

    hideError();

    const roomName = roomNameInput.value.trim();

    const roomDescription =
        roomDescriptionInput.value.trim();

    const roomVisibility =
        document.querySelector(
            'input[name="roomVisibility"]:checked'
        ).value;

    const joinMethod =
        document.querySelector(
            'input[name="joinMethod"]:checked'
        ).value;

    const retentionPeriod =
        Number(document.getElementById("retentionPeriod").value);


    // 入力チェック

    if (!roomName) {

        showError("ルーム名を入力してください。");
        roomNameInput.focus();

        return;

    }


    if (roomName.length > 40) {

        showError("ルーム名は40文字以内で入力してください。");

        return;

    }


    // ルーム情報

    const roomData = {

        id: crypto.randomUUID(),

        name: roomName,

        description: roomDescription,

        visibility: roomVisibility,

        joinMethod: joinMethod,

        retentionPeriod: retentionPeriod,

        createdAt: new Date().toISOString()

    };


    // 仮保存

    const rooms = JSON.parse(
        localStorage.getItem("chatapp_rooms") || "[]"
    );

    rooms.push(roomData);

    localStorage.setItem(
        "chatapp_rooms",
        JSON.stringify(rooms)
    );


    // 作成完了

    console.log("ルームを作成しました:", roomData);

    alert(
        `「${roomName}」を作成しました！\n\n※現在はテスト用の仮保存です。`
    );

});