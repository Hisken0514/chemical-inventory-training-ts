# 化學品清點訓練（TypeScript 版）

[chemical-inventory-training](https://github.com/Hisken0514/chemical-inventory-training) 的 TypeScript 版本，
由原版 commit `59e7d11` 改寫，遊戲行為與原版相同。

固定畫面的點選式訓練小遊戲，共兩關：

1. 現場清點：先看安全資料表和法規，再清點化學品，判斷屬於第幾類、現有量、有沒有達到管制量
2. 圖面找缺失：補上配置圖缺少的方位、比例尺、逃生路線和危險物品位置

每一關開始前會先跳出任務說明，按「確認，開始」才開始。第 1 關輪到每一種化學品時，也會先說明要找什麼。

每一關只看有沒有過關：第 1 關 12 題答對 9 題以上，第 2 關點錯 2 次以內，過關會跳出通關提示，兩關都過關就回到選關畫面並顯示通關完成。標準可以改 `src/game.ts` 的 `PASS_SCORE` 和 `src/levels.ts` 的 `MAP_MISSES`。過關紀錄和做到一半的進度存在瀏覽器裡，下次開啟可以接著做。

原版線上版：https://hisken0514.github.io/chemical-inventory-training/

場景、貼圖與 SDS 摘要取自 [factory-storage-room](https://github.com/Hisken0514/factory-storage-room)。

## 要改哪裡

- 第 1 關題目：`src/game.ts` 最上面；第 2 關題目和任務說明：`src/levels.ts` 最上面
- 法規節錄：`src/law.ts`
- 3D 場景：`src/scene.ts`；全螢幕按鈕：`src/fullscreen.ts`
- 資料和畫面的型別：`src/types.d.ts`

根目錄的 `game.js`、`levels.js`、`law.js`、`scene.js`、`fullscreen.js` 是由 `src/` 編譯產生的，**不要直接改**。

## 開發

需要 [Node.js](https://nodejs.org)。

```sh
npm install        # 第一次
npm run build      # src/*.ts -> 根目錄的 *.js
npm run watch      # 存檔後自動重新編譯
npm run typecheck  # 只檢查型別
```

在 Windows 本機執行：點兩下 `start.bat`（只是要玩的話不需要 Node.js）。

## 發佈

改完 `src/` 後先 `npm run build`，把 `src/` 和產生的 `.js` 一起 commit。

有改到任何檔案時，把 `index.html` 裡的 `?v=` 全部加 1，手機才不會拿到舊快取。

---

教學示範使用。實際作業請以供應商最新版安全資料表和現行法規為準。
