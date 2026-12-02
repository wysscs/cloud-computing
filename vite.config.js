import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // GitHub Pagesは https://ユーザ名.github.io/リポジトリ名/ で公開されるため、
  // リポジトリ名に合わせて変更してください（例: "/cloud-computing/"）
  base: "./",
  build: {
    rollupOptions: {
      // 複数ページ（サインイン・TODO）をビルド対象にする
      input: {
        main: resolve(__dirname, "index.html"),
        todo: resolve(__dirname, "todo.html"),
      },
    },
  },
});
