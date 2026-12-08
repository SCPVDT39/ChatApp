// ==============================
// Supabase接続設定
// ==============================

const { createClient } = require("@supabase/supabase-js");

// 環境変数を取得
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

// 設定確認
if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabaseの接続情報が設定されていません。");
}

// Supabaseクライアント作成
const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

console.log("Supabaseクライアントを初期化しました。");

// 他のファイルから利用できるようにする
module.exports = supabase;