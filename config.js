// 把 Supabase 專案的兩個值貼在引號裡（Project Settings → API 可以找到）
// anon public key 本來就是設計給網頁用的公開金鑰，放在這裡沒問題。
// 千萬不要貼 service_role 那把金鑰。
window.LEDGER_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: ""
};
