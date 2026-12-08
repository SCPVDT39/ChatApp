// ==============================
// Supabase接続設定
// ==============================

const { createClient } = require("@supabase/supabase-js");

// 環境変数を取得
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

// 接続情報がない場合はSupabaseを無効化
if (!supabaseUrl || !supabaseKey) {
    console.log("Supabase未接続：ローカルモードで起動します。");
    module.exports = null;
} else {
    // Supabaseクライアント作成
    const supabase = createClient(
        supabaseUrl,
        supabaseKey
    );

    console.log("Supabaseクライアントを初期化しました。");

    module.exports = supabase;
}