/**
 * 國立臺北科技大學 健身健美社 (NTUT BBFC)
 * 【2026 校園健身挑戰日 (11/20)】活動回饋問卷 - Google Apps Script 自動建立腳本
 *
 * 使用方法（1 分鐘完成）：
 * 1. 前往 https://script.google.com/ 並登入社團或您的 Google 帳號
 * 2. 點擊左上角「新增專案」
 * 3. 將本檔案所有程式碼複製並覆蓋貼上到編輯器中
 * 4. 點擊上方「儲存 (Ctrl+S)」後，點擊「執行 (Run)」按鈕
 * 5. 首次執行會跳出權限視窗：點選「審查權限」-> 選擇帳號 -> 若出現「未經審查」點左下角「進階」->「前往...（不安全）」->「允許」
 * 6. 執行完成後，查看下方「執行記錄」就會出現【表單填寫網址】與【後台編輯網址】！
 * 7. 將【表單填寫網址】貼進 eval_act_1120.html 的「問卷 QR Code 立牌產生器」即可直接印出來給現場同學掃！
 */

function createChallengeFeedbackForm() {
  // 1. 建立 Google 表單
  var form = FormApp.create('2026 北科校園健身挑戰日｜活動滿意度與回饋問卷（健身健美社）');
  form.setDescription(
    '感謝您參與國立臺北科技大學「健身健美社 × 健身工廠」主辦之【2026 校園健身挑戰日】！\n' +
    '本問卷僅需 30 秒填寫（完全匿名），您的回饋將作為我們未來舉辦更優質校園運動活動的重要參考，填寫完畢即可憑畫面兌換參加禮（乳清蛋白 / 造型鑰匙圈）！'
  );
  form.setConfirmationMessage('感謝您的填寫！請向現場工作人員出示此完成畫面即可兌換參加禮，歡迎追蹤社團 IG：@ntut_bbfc 💪');
  form.setAllowResponseEdits(false);
  form.setCollectEmail(false);

  // 第 1 題：系級與身份（單選 -> 自動生成圓餅圖）
  form.addMultipleChoiceItem()
    .setTitle('1. 請問您的就讀年級／身份別？')
    .setChoiceValues([
      '大學部一年級',
      '大學部二年級',
      '大學部三年級',
      '大學部四年級',
      '碩士班 / 博士班研究生',
      '教職員 / 校外朋友'
    ])
    .setRequired(true);

  // 第 2 題：如何得知活動（單選 -> 自動生成圓餅圖，證明多元宣傳成效）
  form.addMultipleChoiceItem()
    .setTitle('2. 請問您主要是透過哪個管道得知本次「校園健身挑戰日」？')
    .setChoiceValues([
      '社團官方 Instagram (@ntut_bbfc)',
      '現場經過三教旁阿水廣場被吸引參加',
      '朋友 / 同學口碑相傳邀請',
      '社團 LINE 社群 / 校內海報宣傳'
    ])
    .setRequired(true);

  // 第 3 題：整體活動滿意度（單選 -> 評鑑最重要圓餅圖！）
  form.addMultipleChoiceItem()
    .setTitle('3. 您對本次「校園健身挑戰日」的整體滿意度為何？（含賽制公平性、安全示範、動線與贈品）')
    .setChoiceValues([
      '非常滿意（5 分）',
      '滿意（4 分）',
      '普通（3 分）',
      '尚待改善（2 分）',
      '不滿意（1 分）'
    ])
    .setRequired(true);

  // 第 4 題：運動習慣與未來社課興趣（單選 -> 自動生成圓餅圖）
  form.addMultipleChoiceItem()
    .setTitle('4. 參加完本次挑戰後，未來是否願意參加北科健美社的免費重訓體驗社課或類似體能競賽？')
    .setChoiceValues([
      '非常願意，想學正確重訓動作！',
      '願意，視課餘時間參加',
      '目前暫時沒時間，但會追蹤 IG 關注',
      '暫無意願'
    ])
    .setRequired(true);

  // 第 5 題：最希望下次舉辦的挑戰或社課主題（複選 -> 自動生成長條圖）
  form.addCheckboxItem()
    .setTitle('5. 未來最希望社團舉辦哪些活動或教學主題？（可複選）')
    .setChoiceValues([
      '深蹲 / 硬舉 / 臥推 健力三項新手指導',
      '握力器 / 引體向上 / 棒式撐體趣味挑戰賽',
      '增肌減脂飲食與高蛋白營養學講座',
      '健身工廠 / 外部運動品牌聯名試飲與試用',
      '校內新手友誼賽'
    ])
    .setRequired(false);

  // 第 6 題：開放式建議（文字簡答）
  form.addParagraphTextItem()
    .setTitle('6. 給北科健美社的鼓勵或活動改善建議（選填）：')
    .setRequired(false);

  // 2. 在執行記錄輸出網址
  var publishedUrl = form.getPublishedUrl();
  var editUrl = form.getEditUrl();

  Logger.log('====================================================');
  Logger.log('✅ 問卷建立成功！請複製以下網址：');
  Logger.log('📲 【給現場同學掃描的填寫網址】：' + publishedUrl);
  Logger.log('🛠️ 【幹部後台看圓餅圖統計的網址】：' + editUrl);
  Logger.log('====================================================');
}
