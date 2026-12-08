// ==============================
// Elements
// ==============================

const joinRoomForm = document.getElementById("joinRoomForm");

const inviteCodeInput = document.getElementById("inviteCode");

const errorMessage = document.getElementById("errorMessage");

const roomPreview = document.getElementById("roomPreview");

const previewRoomName = document.getElementById("previewRoomName");
const previewDescription = document.getElementById("previewDescription");

const previewVisibility = document.getElementById("previewVisibility");
const previewJoinMethod = document.getElementById("previewJoinMethod");
const previewRetention = document.getElementById("previewRetention");

const previewJoinBtn = document.getElementById("previewJoinBtn");

const roomSearchInput = document.getElementById("roomSearch");
const roomSearchBtn = document.getElementById("roomSearchBtn");

const publicRoomList = document.getElementById("publicRoomList");
const emptyMessage = document.getElementById("emptyMessage");


// ==============================
// Temporary Room Data
// ==============================

function getRooms() {

    return JSON.parse(
        localStorage.getItem("chatapp_rooms") || "[]"
    );

}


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
// Invite Code Search
// ==============================

joinRoomForm.addEventListener("submit", (event) => {

    event.preventDefault();

    hideError();

    roomPreview.style.display = "none";

    const code = inviteCodeInput.value.trim();

    if (!code) {

        showError("招待コードを入力してください。");
        return;

    }

    // 現時点では招待コードのDB連携は未実装
    showError(
        "招待コードによる検索機能は、現在準備中です。"
    );

});


// ==============================
// Public Room Search
// ==============================

function renderPublicRooms(searchText = "") {

    const rooms = getRooms();

    const filteredRooms = rooms.filter((room) => {

        const isPublic = room.visibility === "public";

        const matchesSearch =
            room.name.toLowerCase().includes(
                searchText.toLowerCase()
            );

        return isPublic && matchesSearch;

    });


    publicRoomList.innerHTML = "";

    emptyMessage.style.display =
        filteredRooms.length === 0 ? "block" : "none";


    filteredRooms.forEach((room) => {

        const roomItem = document.createElement("div");
        roomItem.className = "room-item";

        const roomInfo = document.createElement("div");

        const roomName = document.createElement("h3");
        roomName.textContent = room.name;

        const roomDescription = document.createElement("p");
        roomDescription.textContent =
            room.description || "説明はありません。";

        const joinButton = document.createElement("button");
        joinButton.textContent = "参加する";

        joinButton.addEventListener("click", () => {

            selectRoom(room);

        });

        roomInfo.appendChild(roomName);
        roomInfo.appendChild(roomDescription);

        roomItem.appendChild(roomInfo);
        roomItem.appendChild(joinButton);

        publicRoomList.appendChild(roomItem);

    });

}


// ==============================
// Select Room
// ==============================

function selectRoom(room) {

    roomPreview.style.display = "block";

    previewRoomName.textContent = room.name;

    previewDescription.textContent =
        room.description || "説明はありません。";

    previewVisibility.textContent =
        room.visibility === "public" ? "公開ルーム" : "非公開ルーム";

    previewJoinMethod.textContent =
        room.joinMethod === "free" ? "⚡ 自由参加" : "🛡️ 承認制";

    previewRetention.textContent =
        room.retentionPeriod === 0
            ? "保存期間：無期限"
            : `保存期間：${room.retentionPeriod}日`;

    previewJoinBtn.onclick = () => {

        if (room.joinMethod === "approval") {

            alert("参加申請を送信しました。（テスト表示）");

        } else {

            alert("ルームへの参加処理は準備中です。");

        }

    };

    roomPreview.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==============================
// Search Button
// ==============================

roomSearchBtn.addEventListener("click", () => {

    renderPublicRooms(roomSearchInput.value.trim());

});

roomSearchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        event.preventDefault();

        renderPublicRooms(roomSearchInput.value.trim());

    }

});


// ==============================
// Initial Display
// ==============================

renderPublicRooms();