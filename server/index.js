const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
require("dotenv").config();

const supabase = require("./supabase");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// JSON形式のデータを受け取る
app.use(express.json());

// publicフォルダをWeb公開する
app.use(express.static("public"));

// 動作確認用
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/html/index.html"));
});

// Socket.IO 接続処理
io.on("connection", (socket) => {
    console.log("ユーザーが接続しました:", socket.id);

    socket.on("disconnect", () => {
        console.log("ユーザーが切断しました:", socket.id);
    });
});

// サーバー起動
const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`ChatApp Server started: http://localhost:${PORT}`);
});