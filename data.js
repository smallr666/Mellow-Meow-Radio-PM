/* =========================================================
   Mellow Meow 專案資料檔（內容）
   之後 Claude 給你新版時，只要替換這個檔案即可。
   你在網站上勾選的進度與筆記存在瀏覽器裡，不會被覆蓋
   （對應方式是每個項目的 id，請不要隨意更改 id）。
   ========================================================= */
window.MM_DATA = {
  version: "2026.11.25-1",
  updated: "2026-11-25",

  rules: [
    "11/25 起轉型：主力格式改成每隔週五 21:00 一集「下班歌單」（約 1 小時），單曲收進歌單裡，不再單獨發歌詞影片。",
    "歌單基調：輕鬆、帶一點興奮和雀躍，像下班路上腳步突然變輕（參考 imase〈NIGHT DANCER〉的律動感）。",
    "每集：YT 1 支歌單長片＋每週 2 支 Short；IG 每週 2 支 Reel（和 Short 同一支）。IG 歌詞輪播先暫停，IG 粉絲到 300 人再恢復。",
    "人味：說明欄、置頂留言、曲目表都用「慢喵電台 DJ」的口吻寫，每集放一句你自己當天下班的真實小事。",
    "互動先從低門檻開始（IG 限動投票）；「一句話」留言照收，挑到的會寫進歌單裡的新歌，並在說明欄標註。",
    "語氣像在超市後門一起放空的同事：不勵志、不雞湯、有點累但會笑。不講創作過程。"
  ],

  phases: [
    {
      id: "done",
      title: "已經搞定的",
      sub: "11/10 完成的頻道門面",
      tasks: [
        { id: "x1", title: "YT Handle 改成 @MellowMeow-Radio", done: true },
        { id: "x2", title: "YT、IG 頭像換成戴耳機的療癒黑貓", done: true },
        { id: "x3", title: "YT 橫幅（窗邊黑貓・安全區版）", done: true },
        { id: "x4", title: "YT 頻道關鍵字換成 lo-fi／下班相關", done: true },
        { id: "x5", title: "YT 浮水印（影片結尾顯示）", done: true },
        { id: "x6", title: "YT 連結名稱改成 Instagram", done: true },
        { id: "x7", title: "YT 上傳預設值：類別音樂", done: true },
        { id: "x8", title: "IG 名稱、帳號 mellowmeow.radio、簡介、YT 連結", done: true }
      ]
    },
    {
      id: "A",
      title: "頻道設定收尾",
      sub: "這週內，大約 15 分鐘",
      tasks: [
        {
          id: "a1",
          title: "YT 頻道名稱改成「Mellow Meow｜下班後的小陪伴」",
          tag: "11/11 以後",
          detail: "後台說要等 24 小時才能再改。改完 14 天內最好都不要再動。",
          steps: ["YouTube 工作室 → 自訂 → 基本資訊", "名稱欄位改成：Mellow Meow｜下班後的小陪伴", "右上角按「發布」"]
        },
        {
          id: "a2",
          title: "YT 頻道說明換成新語氣版（可選）",
          tag: "YT",
          detail: "現在線上那版也可以繼續用。新版語氣比較像上班族，也保留了「一句話變成下一首歌」，在「品牌」分頁的「頻道設定紀錄」裡。",
          steps: ["到「品牌」分頁複製「YT 頻道說明（新語氣版）」", "YouTube 工作室 → 自訂 → 基本資訊 → 說明，整段取代", "按「發布」"]
        },
        {
          id: "a3",
          title: "IG 簡介換成新語氣版（可選）",
          tag: "IG",
          detail: "現在的簡介可以繼續用。新版語氣更口語，也保留了「一句話變成下一首歌」，在「品牌」分頁。"
        },
        {
          id: "a4",
          title: "上傳預設值：標題和說明的語言改成中文（台灣）",
          tag: "YT",
          detail: "影片語言維持英文（歌詞是英文），但標題和說明是中文，這欄會影響 YouTube 把影片推給誰。",
          steps: ["YouTube 工作室 → 設定 → 上傳預設值 → 進階設定", "「影片標題和說明的語言」改成 中文（台灣）", "儲存"]
        }
      ]
    },
    {
      id: "P",
      title: "轉型成「下班歌單」",
      sub: "11/30（一）前，大約 20 分鐘",
      tasks: [
        { id: "p1", title: "確認 Suno 方案的下載額度（Pro 每月 20 首、Premier 60 首）", tag: "11/27（五）前・Suno", detail: "一集歌單約 18 首，Pro 方案一個月的額度幾乎用完。建議這個月升級 Premier，或先在 Suno 線上試聽挑好，只下載確定要用的。" },
        { id: "p2", title: "在 YT 建立公開播放清單「Mellow Meow 下班歌單」", tag: "YT", detail: "之後每集歌單、La La、Still On 都加進去，讓觀眾一次播完。" },
        { id: "p3", title: "YT 頻道說明加一句「每隔週五 21:00，一小時下班歌單」", tag: "YT", detail: "到「品牌」分頁可以複製新版頻道說明。" }
      ]
    },
    {
      id: "E",
      ongoing: true,
      title: "長期節奏",
      sub: "照這個節奏走",
      tasks: [
        { id: "e1", title: "每隔週五 21:00 一集「下班歌單」（約 1 小時），照「發布公式」走", tag: "固定", detail: "每集約 18 首，可以包含 1–2 首有歌詞的新歌當主打。" },
        { id: "e2", title: "每週 2 支 Short／Reel（同一支短片，YT 和 IG 都發）", tag: "固定", detail: "Shorts 是目前唯一有自然流量的地方。每支 15 秒，一句上班族台詞＋一段律動，結尾導到完整歌單。" },
        { id: "e3", title: "La La 上架 Spotify / Apple Music", tag: "串流", detail: "建議用 DistroKid，上傳時勾選 AI Credits，不要開 YouTube Content ID。之後可以把整集歌單做成專輯上架。" },
        { id: "e4", title: "12/31（四）看 4 週實驗結果：歌單平均觀看時長、Shorts 觀看數、新增訂閱", tag: "數據", detail: "有起色就繼續；沒起色，回頭調標題和情境。" }
      ]
    }
  ],

  songs: [
    {
      id: "lala",
      title: "La La",
      subtitle: "sunny day, stay with me",
      date: "2026-11-13T21:00:00+08:00",
      schedule: [
        {
          day: "第 1 波",
          date: "11/13（五）21:00",
          items: [
            { platform: "YT", what: "歌詞影片首播＋置頂留言", task: "c1" },
            { platform: "IG", what: "Reel（順手分享到 Threads）", task: "c2" }
          ]
        },
        {
          day: "第 2 波",
          date: "11/16（一）21:00",
          items: [
            { platform: "YT", what: "Short（同一支短片）", task: "d1" },
            { platform: "IG", what: "歌詞填空輪播（7 張）", task: "d2" }
          ]
        }
      ],
      copy: [
        {
          label: "定案：方案 A｜下班那一刻",
          platform: "YT",
          text: `標題：La La｜打卡下班的那一刻 ☁️ Original Lo-fi
縮圖：下班了，這段時間是你的`
        },
        {
          label: "影片說明欄",
          platform: "YT",
          text: `下班後，給自己一首歌的時間，
誰的訊息都先不用回。

💬 留言用一句話形容你今天，可能會被寫進下一首歌。
🎧 新歌每隔週五上線｜https://www.youtube.com/@MellowMeow-Radio
📷 IG｜https://www.instagram.com/mellowmeow.radio/

音樂：Mellow Meow（AI 輔助創作）

#lofi #下班音樂 #原創歌曲`
        },
        {
          label: "縮圖 GPT Prompt（先上傳 La_La_YT-Cover.jpg）",
          platform: "YT",
          text: `Edit the attached YouTube thumbnail. Keep EVERYTHING exactly as it is: the record sleeve, the vinyl, the blurred sky background, the film grain, the colors, the "LO-FI SINGLE" label, the large script "La La", the line "sunny day, stay with me", the audio wave bars and "LYRIC VIDEO". Same positions, sizes and fonts.

Only add ONE line of Traditional Chinese text: 「下班了，這段時間是你的」
- Position: right side, between "sunny day, stay with me" and the audio wave bars, aligned with the other text on the right.
- Style: elegant Traditional Chinese serif (like Noto Serif TC), medium weight, cream white (#F4EEE3), matching the existing text color, with a very soft subtle shadow.
- Size: a bit larger than "sunny day, stay with me" so it is readable on a phone, but clearly smaller than "La La".
- If needed, move the audio wave bars and "LYRIC VIDEO" slightly down to keep balanced spacing.

Do not add any other text, emoji, stickers or decorations. Do not change any existing text. Keep 16:9.`
        },
        {
          label: "標籤（填在「標籤」欄位，不會顯示在說明欄）",
          platform: "YT",
          text: `La La, Mellow Meow, lofi, lo-fi music, chill lofi, 原創歌曲, 下班音樂, 上班族, 療癒音樂, 放鬆音樂, 珍奶, sunny day music, walking music, lyric video, 華語lofi, cozy music`
        },
        {
          label: "置頂留言",
          platform: "YT",
          text: `以前來看貓咪搞笑片的朋友，我還在，只是改成陪你下班了 🐈‍⬛

用一句話形容你今天 ☁️
我會挑幾則寫進下一首歌，被選到的會標在說明欄。`
        },
        {
          label: "Short 標題＋說明",
          platform: "YT",
          text: `標題：下班後，給自己一首歌的時間 ☁️
說明：完整版〈La La〉在頻道首頁。今天也辛苦了。`
        },
        {
          label: "Reel 文案（11/13（五））",
          platform: "IG",
          text: `週五下班後的晚上，終於可以不用回訊息了 ☁️

Mellow Meow 第一首歌〈La La〉
完整版在 YouTube（主頁連結）`
        },
        {
          label: "歌詞填空輪播：7 張的內容（Figma 已完成）",
          platform: "IG",
          text: `01｜封面：La la, no more ＿＿／副歌缺一個字，換你來填。（黑貓：往右滑 →）
02｜原歌詞：La la, no more worries／La la，煩惱都先別管了 → 但週一晚上，這句好像不太夠用。
03｜上班族版本 1：no more 臨時會議／17:55，行事曆突然多了一個「快速對一下」。
04｜上班族版本 2：no more 下班後的群組訊息／手機一亮，就知道今晚又不是自己的了。
05｜上班族版本 3：no more 週一／這個應該不用解釋。
06｜換你填空：La la, no more ＿＿＿／換你了：你最想 no more 的是？（黑貓：我先：no more 臨時會議）
07｜頻道介紹：Mellow Meow／下班後，給自己一首歌的時間／每隔週五 21:00 新歌／收藏起來，週一晚上再聽一次`
        },
        {
          label: "歌詞填空輪播文案（11/16（一））",
          platform: "IG",
          text: `〈La La〉原歌詞是 La la, no more worries

但週一晚上，你最想 no more 的應該是……
留言幫我填空，中文英文都可以 👇
我先：no more 臨時會議

我會挑幾則寫進下一首歌 ☁️

#週一 #下班 #工作日常 #上班族 #lofi #mellowmeow`
        }
      ],
      phases: [
    {
      id: "B",
      title: "La La 上線準備",
      sub: "11/13（五）之前",
      tasks: [
        {
          id: "b1",
          title: "標題已定案（方案 A：下班那一刻）",
          tag: "YT",
          detail: "標題：La La｜打卡下班的那一刻 ☁️ Original Lo-fi。在「發布」分頁複製，勾起來就好。"
        },
        {
          id: "b2",
          title: "用 GPT 在現有縮圖上加一行中文",
          tag: "YT",
          detail: "上傳原本的 La_La_YT-Cover.jpg 給 GPT，貼上「發布」分頁的「縮圖 GPT Prompt」（已經換成方案 A 的「下班了，這段時間是你的」）。中文出錯的話，改到 Canva 用思源宋體自己加。",
          steps: ["在 GPT 上傳 La_La_YT-Cover.jpg", "貼上「縮圖 GPT Prompt」", "檢查中文有沒有錯字、其他文字有沒有被改動", "沒問題就存成 1280×720 以上，上傳時當縮圖"]
        },
        {
          id: "b3",
          title: "檢查 Claude 做好的直式短片（Short 和 Reel 共用）",
          tag: "9:16",
          detail: "Claude 已經做好 LaLa_Short.mp4：21 秒、1080×1920，用最後一段副歌，結尾停在「Sunny day, stay with me」。字卡依序是「下班後」→「給自己一首歌的時間」→「好好放鬆」（不提珍奶，封面當意象就好）。",
          steps: ["用手機戴耳機看一次，確認聲音和歌詞對得上", "確認字卡沒有被 YT／IG 的按鈕擋住", "想換字卡文字就告訴 Claude，重新輸出很快"]
        },
        {
          id: "b4",
          title: "確認 Claude 在 Figma 做好的歌詞填空輪播（7 張），匯出 PNG",
          tag: "IG 4:5",
          detail: "已放在 Figma「Setting」頁的區塊「IG｜La La 歌詞填空輪播（7 張）」：https://www.figma.com/design/6ay6Esf1FewmSOFAs9QgiE/MellowMeow.radio?node-id=6022-36 。7 張共用同一個背景元件「MM/IG Sky BG」，改一次就全部更新。",
          steps: ["打開上面的 Figma 連結", "按住 Shift 依序點選 01～07 七個畫框", "右側 Export → PNG、1x → 匯出", "IG 發文時照 01→07 的順序選圖"]
        },
        {
          id: "b5",
          title: "上傳 La La，排定首播 11/13（五）21:00",
          tag: "YT",
          detail: "標題、說明欄、標籤都在「發布」分頁複製。",
          steps: ["YouTube 工作室 → 建立 → 上傳影片", "貼上標題、說明欄；上傳縮圖", "顯示更多 → 變造或合成內容：選「是」", "貼上標籤", "瀏覽權限 → 排定時間 → 勾「設為首播」→ 11/13 21:00"]
        },
        {
          id: "b6",
          title: "確認 IG 發文頁有沒有「分享到 Threads」",
          tag: "Threads",
          detail: "有的話，之後發 IG 時打開就好，Threads 等於零成本更新；沒有就直接跳過 Threads，不用另外寫。"
        }
      ]
    },
    {
      id: "C",
      title: "上線當天",
      sub: "11/13（五）晚上",
      tasks: [
        {
          id: "c1",
          title: "11/13（五）21:00 首播開始後，發置頂留言",
          tag: "YT",
          detail: "留言內容在「發布」分頁。發完後點留言旁的「⋮」→「置頂」。"
        },
        {
          id: "c2",
          title: "IG 發 Reel（打開分享到 Threads）",
          tag: "IG",
          detail: "用 b3 剪好的那支短片，文案在「發布」分頁。"
        },
        {
          id: "c3",
          title: "La La 設為頻道預告片和精選影片",
          tag: "YT",
          steps: ["YouTube 工作室 → 自訂 → 版面配置", "「為尚未訂閱的觀眾提供頻道預告片」→ 選 La La", "「為回訪訂閱者推薦的影片」→ 選 La La"]
        },
        {
          id: "c4",
          title: "舊貓咪影片設為私人",
          tag: "YT",
          detail: "設私人可以隨時恢復，數據也會保留，不要刪除。播放特別高的 1–3 支可以先留著。",
          steps: ["YouTube 工作室 → 內容 → Shorts 分頁", "勾選要隱藏的影片", "編輯 → 瀏覽權限 → 私人 → 更新"]
        }
      ]
    },
    {
      id: "D",
      title: "上線後",
      sub: "11/16（一）起",
      tasks: [
        {
          id: "d1",
          title: "11/16（一）21:00 發 YT Short",
          tag: "YT",
          detail: "同一支短片，標題和說明在「發布」分頁。"
        },
        {
          id: "d2",
          title: "11/16（一）21:00 發 IG 歌詞填空輪播",
          tag: "IG",
          detail: "週一晚上最多人想 no more 點什麼。文案在「發布」分頁，記得打開分享到 Threads。"
        },
        {
          id: "d3",
          title: "改到 11/27（五）和 Still On 一起看數據，記在筆記",
          tag: "數據",
          detail: "11/20 是 Still On 首播日，這次沒看沒關係，11/27 兩首一起看、一起比較。只看三個數字就好：YT 平均觀看時長、Short 觀看數、IG 輪播收藏數。寫進「筆記」，下次跟 Claude 討論時貼給它。"
        },
        {
          id: "d4",
          title: "收集「一句話」留言，12/1（二）前挑 3–5 則記進筆記（給第 3 首用）",
          tag: "互動",
          detail: "〈Still On〉的歌詞已經定了，所以 La La 和 Still On 的留言一起留給第 3 首。YT 留言和 IG 留言都看。挑的時候留下帳號名稱，下一首歌的說明欄要標註「歌詞靈感來自 @某某」。這是讓觀眾願意再留言的關鍵。"
        }
      ]
    }
      ]
    },
    {
      id: "song2",
      title: "Still On",
      subtitle: "the light's still on",
      date: "2026-11-20T21:00:00+08:00",
      schedule: [
        { day: "第 1 波", date: "11/20（五）21:00", items: [ { platform: "YT", what: "歌詞影片首播＋置頂留言", task: "song2-c1" }, { platform: "IG", what: "Reel（順手分享到 Threads）", task: "song2-c2" } ] },
        { day: "第 2 波", date: "11/23（一）21:00", items: [ { platform: "YT", what: "Short（同一支短片）", task: "song2-d1" }, { platform: "IG", what: "歌詞互動輪播（7 張）", task: "song2-d2" } ] }
      ],
      phases: [
        {
          id: "song2-B",
          title: "準備",
          sub: "11/20（五）之前，時間很趕，照順序做",
          tasks: [
            { id: "song2-b1", title: "從上一首的留言挑 1 句「一句話」（這首沒有留言可用，勾掉跳過）", tag: "互動", detail: "La La 目前還沒有「一句話」留言，這首先跳過。留言會留給第 3 首。", done: true },
            { id: "song2-b2", title: "歌曲完成，歌名定案〈Still On〉", tag: "11/18（三）前・音樂", done: true },
            { id: "song2-b9", title: "專輯封面（1:1）已完成", tag: "11/18（三）・1:1", detail: "封面已經傳給 Claude，歌詞影片使用中。", done: true },
            { id: "song2-b4", title: "YT 文案已定案（標題、縮圖字、說明欄）", tag: "11/18（三）・文案", detail: "定案內容在「發布」分頁。IG 輪播的文案等敘事方向討論完再寫。", done: true },
            { id: "song2-b5", title: "縮圖全部完成：YT 縮圖、YT Shorts 封面（9:16）、IG Reels 封面（4:5）", tag: "11/19（四）・縮圖", detail: "Shorts 和 Reels 封面由 Claude 用歌詞影片的素材產出：Still_On_YT-Shorts封面_1080x1920.jpg、Still_On_IG-Reels封面_1080x1350.jpg。", done: true },
            { id: "song2-b3", title: "檢查 Claude 修正後的歌詞影片（v2，戴耳機看對時）", tag: "11/19（四）前・YT", detail: "v2 修正：0:15 Thought by thought 提早；後半段整體重新對時（2:02 Another 延後約 1.5 秒、2:05 Nothing lost 延後、2:10 The rest of the night 多停 1.5 秒、2:13 Another 延後）；每句唱完會預告下一句（跨段落也會顯示）。", steps: ["戴耳機從頭看一次", "重點：0:15、0:28、2:02、2:05、2:10、2:13", "有不對的時間點記下秒數告訴 Claude"], done: true },
            { id: "song2-b6", title: "檢查 Claude 做好的直式短片（Short 和 Reel 共用）", tag: "11/19（四）前・9:16", detail: "Still_On_Short.mp4（18.8 秒、1080×1920）。段落：Then I look up, it's dark outside → 第一段副歌 → But there's a light on down the street。字卡：走出公司 → 天已經黑了 → 還好，燈還亮著。", done: true },
            { id: "song2-b8", title: "上傳並排定首播 11/20（五）21:00", tag: "11/19（四）晚上・YT", detail: "首播前一天排好，觀眾才有時間按「通知我」。", steps: ["YouTube 工作室 → 建立 → 上傳影片", "貼上標題、說明欄、標籤；上傳縮圖", "變造或合成內容：選「是」", "排定時間 → 設為首播 → 11/20（五）21:00"], done: true },
            { id: "song2-b7", title: "IG 歌詞互動輪播（下班存檔點・GTA6）7 張 PNG 已匯出", tag: "11/22（日）前・IG 4:5", detail: "使用新版 Figma「Still On_IG下班存檔點輪播（7 張・GTA6）」：https://www.figma.com/design/6ay6Esf1FewmSOFAs9QgiE/MellowMeow.radio?node-id=6093-569 。03–05 是便利商店、玄關、電視三盞燈的照片。舊的方向 C（便利商店固定款）保留在 6086-190 當備用，不用匯出。", done: true },
          ]
        },
        {
          id: "song2-C",
          title: "上線當天",
          sub: "11/20（五）晚上",
          tasks: [
            { id: "song2-c1", done: true, title: "11/20（五）21:00 首播開始後，發置頂留言", tag: "YT" },
            { id: "song2-c2", done: true, title: "11/20（五）21:00 IG 發 Reel（打開分享到 Threads）", tag: "IG" },
            { id: "song2-c3", done: true, title: "首播結束後，設為頻道的精選影片", tag: "YT" }
          ]
        },
        {
          id: "song2-D",
          title: "上線後",
          sub: "11/23（一）起",
          tasks: [
            { id: "song2-d1", title: "11/23（一）21:00 發 YT Short", tag: "YT", detail: "用 Still_On_Short.mp4，封面用 Still_On_YT-Shorts封面_1080x1920.jpg；記得連結到〈Still On〉完整版（「相關影片」選它）。" },
            { id: "song2-d2", title: "11/23（一）21:00 發 IG 歌詞互動輪播", tag: "IG", detail: "照順序放 01–07 張 PNG，貼上「發布」分頁的定稿文案，記得打開分享到 Threads。發文後 30 分鐘內回前幾則留言。" },
            { id: "song2-d3", title: "11/27（五）看一次數據，記在筆記", tag: "數據", detail: "只看三個數字：YT 平均觀看時長、Short 觀看數、IG 輪播收藏數。和 La La 比較看看。" },
            { id: "song2-d4", title: "收集「一句話」留言，12/1（二）前挑 3–5 則記進筆記（給第 3 首用）", tag: "互動" }
          ]
        }
      ],
      copy: [
        {
          label: "定案：標題＋縮圖字",
          platform: "YT",
          text: `標題：Still On｜那盞燈還亮著 🌙 Original City Pop
縮圖：天空比我先下班了`
        },
        {
          label: "影片說明欄（定案，照固定格式）",
          platform: "YT",
          text: `走出公司，天已經黑了
但，還好街角那盞燈，還亮著。

💬 留言用一句話形容下班後的心情，可能會被寫進下一首歌
🎧 新歌每隔週五上線｜https://www.youtube.com/@MellowMeow-Radio
📷 IG｜https://www.instagram.com/mellowmeow.radio/

#citypop #下班音樂 #mellowmeow


Music by Mellow Meow Radio. Created with Suno AI and visualized through Claude. All tracks are original compositions.

Copyright Notice
ⓒ 2026 Mellow Meow Radio. All rights reserved.`
        },
        {
          label: "專輯封面 GPT Prompt（1:1，先上傳 La La 封面當版型參考）",
          platform: "YT",
          text: `Using the attached La La album cover as the layout and style reference, create a NEW square album cover for the single "Still On". Keep the same vintage record-sleeve look: cream paper border, film grain, slight scratches, soft faded colors, same typography style and the same text positions.

SCENE: a quiet city street just after dark, deep dusty-blue evening sky with a few soft clouds still visible, a small corner convenience store glowing warm yellow-white at the end of the street, one hand holding a phone or a warm drink at the bottom edge (no face), wet asphalt with soft reflections. Calm, a little tired, comforting. Realistic photo feel, 35mm film, muted colors with one warm light.

TEXT (render exactly):
- top left small: "lo-fi / single"
- under it: "01. Still On" and "02. Still On (Instrumental)"
- large handwritten script on the right: "Still On"
- small handwritten line under it: "the light's still on"
- bottom right, spaced capitals: "STILL ON" / "YOU'RE NOT ALONE"
- small barcode bottom left

No other text, no logos. Square 1:1.`
        },
        {
          label: "縮圖 GPT Prompt（做好封面後，上傳 La_La_YT-Cover.jpg 和新封面）",
          platform: "YT",
          text: `Use the first attached image (La La YouTube thumbnail) as the exact layout reference, and the second attached image (the new "Still On" album cover) as the record sleeve. Recreate the same thumbnail layout: record sleeve with a vinyl on the left, blurred background, film grain, and on the right: "LO-FI SINGLE", a large script title "Still On", the line "the light's still on", audio wave bars and "LYRIC VIDEO".

Change the blurred background to a deep dusty-blue evening sky with soft warm city lights.
Add ONE line of Traditional Chinese text: 「天空比我先下班了」 — elegant Traditional Chinese serif, cream white (#F4EEE3), between "the light's still on" and the audio wave bars, slightly larger than the English line.

Keep 16:9. Do not add any other text.`
        },
        {
          label: "標籤（填在「標籤」欄位）",
          platform: "YT",
          text: `Still On, Mellow Meow, city pop, funky city pop, chill city pop, R&B pop, 原創歌曲, 下班音樂, 上班族, 加班, 夜晚城市, 通勤音樂, 便利商店, night city music, after work music, lyric video, 華語 city pop`
        },
        {
          label: "置頂留言",
          platform: "YT",
          text: `今天走出公司的時候，天還亮著嗎？🌙

用一句話形容你今天，我會挑幾則寫進下一首歌。
我先：電梯門還沒關，腦袋就已經下班了。`
        },
        {
          label: "直式短片字卡（Short / Reel 共用）",
          platform: "9:16",
          text: `段落：副歌「Another ordinary day is done … But there's a light on down the street」
字卡 1：走出公司
字卡 2：天已經黑了
字卡 3：還好，燈還亮著`
        },
        {
          label: "Short 標題＋說明",
          platform: "YT",
          text: `標題：天空比我先下班了 🌙
說明：完整版〈Still On〉在頻道首頁。今天也辛苦了。`
        },
        {
          label: "Reel 文案（11/20（五））",
          platform: "IG",
          text: `週五晚上走出公司，天早就黑了 🌙

Mellow Meow 第二首歌〈Still On〉
完整版在 YouTube（主頁連結）`
        },
        {
          label: "歌詞互動輪播：「下班存檔點」7 張內容（Figma 定稿）",
          platform: "IG",
          text: `01｜封面：Still On｜下班存檔點／— MISSION PASSED —／Still On／任務完成：下班，接下來，你希望哪盞燈還亮著？（黑貓：往右滑 →）
02｜The sky clocked out ahead of me, / There's a light on down the street／天空比我先下班，但街角還有一盞燈 → 上班亮著的是任務，下班亮著的是存檔點。
03｜01 HP 剩一格的時候… save point: 便利商店的燈｜吃個茶葉蛋，補個血，再回家。
04｜02 走到家門口的時候… save point: 玄關的燈｜鑰匙一轉，自動存檔，剩餘的體力條，保住了。
05｜03 洗完澡之後… save point: 電視的燈｜支線任務：今晚只玩一小時。（系統提示：玩家說謊）
06｜There's a light／下班後，我希望亮著的是 ＿＿＿＿（黑貓：我先：電視的燈，GTA6 終於上市了）／下班後，最期待哪盞燈亮著？留言告訴我，一盞就好
07｜下班後，給自己一首歌的時間／每隔週五 21:00 新歌，完整版〈Still On〉在 YouTube 主頁／收藏起來，下班路上再聽一次`
        },
        {
          label: "歌詞互動輪播文案（11/23（一）21:00，定稿）",
          platform: "IG",
          text: `GTA6 上市了，
但我的主線任務，還是：下班。

上班亮著的是任務，
下班亮著的是存檔點。

下班後，你最期待哪盞燈亮著？
留言告訴我，一盞就好 👇

💬 你的一句話，可能會被寫進下一首歌
🎧 完整版〈Still On〉在主頁的 YouTube 連結

#GTA6 #下班 #工作日常 #上班族 #mellowmeow`
        }
      ]
    },
    {
      id: "pl1",
      kind: "playlist",
      title: "下班歌單 Vol.1｜CLOCK OUT GROOVE",
      subtitle: "下班路上，腳步突然變輕了",
      date: "2026-12-04T21:00:00+08:00",
      schedule: [
        { day: "首播", date: "12/4（五）21:00", items: [ { platform: "YT", what: "歌單長片首播＋DJ 置頂留言", task: "pl1-c1" }, { platform: "IG", what: "Reel #1（順手分享到 Threads）", task: "pl1-c2" } ] },
        { day: "第 2 支短片", date: "12/7（一）21:00", items: [ { platform: "YT", what: "Short #2", task: "pl1-d1" }, { platform: "IG", what: "Reel #2", task: "pl1-d1" } ] },
        { day: "第 3 支短片", date: "12/10（四）21:00", items: [ { platform: "YT", what: "Short #3", task: "pl1-d2" }, { platform: "IG", what: "Reel #3", task: "pl1-d2" } ] }
      ],
      phases: [
        {
          id: "pl1-B",
          title: "準備",
          sub: "12/4（五）之前，照順序做",
          tasks: [
            { id: "pl1-b1", title: "Suno 生成並挑出 18 首（含 1–2 首有歌詞的主打）", tag: "11/29（日）前・音樂", detail: "風格 Prompt 和 18 首的曲目清單在「發布」分頁。每首先在 Suno 線上試聽，確定要用再下載（WAV），省下載額度。La La 放最後一首當收尾，Still On 放中段。", steps: ["到「發布」分頁複製共用風格 Prompt", "照曲目清單一首一首生成，每首挑一個版本", "確定 18 首後再下載 WAV", "檔名照順序改成 01_曲名.wav"] },
            { id: "pl1-b2", title: "歌單主視覺（16:9）：GPT 生成，黑貓在夜晚的街上", tag: "11/29（日）前・視覺", detail: "長片畫面和 YT 縮圖都用這張。GPT Prompt 在「發布」分頁。" },
            { id: "pl1-b3", title: "把 18 首音檔和主視覺傳給 Claude", tag: "11/30（一）前・交件", detail: "在 Meow and Motion 專案的對話直接傳檔案。" },
            { id: "pl1-b4", title: "Claude 製作：1 小時歌單影片、縮圖、說明欄（含曲目時間軸）、3 支 Short", tag: "12/2（三）前・Claude", detail: "Claude 會把 18 首接起來（交叉淡入淡出、音量一致），畫面沿用唱片＋黑膠的版型，加上目前播放的曲名。" },
            { id: "pl1-b5", title: "檢查成品，填上置頂留言裡的「今天的下班小事」", tag: "12/3（四）前・檢查", detail: "置頂留言要放一句你自己當天真實的下班小事，這是頻道的人味來源。" },
            { id: "pl1-b6", title: "上傳並排定首播 12/4（五）21:00", tag: "12/3（四）晚上・YT", steps: ["YouTube 工作室 → 建立 → 上傳影片", "貼上標題、說明欄（含曲目時間軸）、標籤；上傳縮圖", "變造或合成內容：選「是」", "加入播放清單「Mellow Meow 下班歌單」", "排定時間 → 設為首播 → 12/4（五）21:00"] }
          ]
        },
        {
          id: "pl1-C",
          title: "首播當天",
          sub: "12/4（五）晚上",
          tasks: [
            { id: "pl1-c1", title: "12/4（五）21:00 首播開始後，發 DJ 置頂留言", tag: "YT" },
            { id: "pl1-c2", title: "12/4（五）21:00 IG 發 Reel #1（打開分享到 Threads）", tag: "IG" },
            { id: "pl1-c3", title: "設為頻道的精選影片和預告片", tag: "YT", detail: "長片比單曲更適合當首頁門面。" }
          ]
        },
        {
          id: "pl1-D",
          title: "首播後",
          sub: "12/5（六）起",
          tasks: [
            { id: "pl1-d0", title: "12/5（六）IG 限時動態發投票：「下班後你是哪一種？」", tag: "IG 限動", detail: "A 一到家就癱在沙發／B 還在回訊息。附上歌單連結貼紙。" },
            { id: "pl1-d1", title: "12/7（一）21:00 發 Short #2＋Reel #2（同一支）", tag: "YT・IG" },
            { id: "pl1-d2", title: "12/10（四）21:00 發 Short #3＋Reel #3（同一支）", tag: "YT・IG" },
            { id: "pl1-d3", title: "12/11（五）看一次數據，記在筆記", tag: "數據", detail: "只看三個數字：歌單平均觀看時長、Shorts 觀看數、新增訂閱。和 La La、Still On 比較。" }
          ]
        }
      ],
      copy: [
        {
          label: "這集的情境（Vol.1）",
          platform: "共用",
          text: `下班路上，腳步突然變輕了。
不是因為事情做完了，是因為今天終於結束了。

基調：輕鬆、帶一點興奮和雀躍，夜晚的城市、街燈、便利商店的光。
參考：imase〈NIGHT DANCER〉的律動感（只參考氛圍，不模仿歌手）。
長度：約 18 首、55–60 分鐘。前段慢慢熱起來，中段最輕快，最後 3 首放慢收尾。`
        },
        {
          label: "Suno 共用風格 Prompt（Styles，每首都貼）",
          platform: "Suno",
          text: `neo city pop, chill funk groove, 100-106 BPM, bouncy bassline, clean funky guitar cutting, warm Rhodes, soft synth pads, crisp drums with light handclaps, night city lights, playful and upbeat but relaxed, feel-good, smooth airy vocals

Exclude Styles：
heavy rock, distorted guitar, EDM drop, trap hi-hats, sad ballad, orchestral, screaming

小提醒：
・純音樂的曲子打開 Instrumental
・有歌詞的主打用 Custom 模式，貼上歌詞
・Suno 不能寫歌手名字，只寫風格`
        },
        {
          label: "曲目清單（18 首，照順序生成）",
          platform: "Suno",
          text: `01 Clock Out｜純音樂｜102 BPM，開場：吉他刷弦慢慢進來
02 Elevator Down｜純音樂｜104 BPM，電梯往下的輕快感，加一點口哨 synth
03 Green Light｜純音樂｜106 BPM，過馬路的綠燈，鼓組更跳
04 Still On｜原曲｜（已完成）
05 Convenience Glow｜純音樂｜100 BPM，便利商店的光，Rhodes 主旋律
06 Read Later｜有歌詞・新主打｜104 BPM，主題：訊息先已讀，明天再回
07 Neon Steps｜純音樂｜108 BPM，霓虹燈下的腳步，貝斯更突出
08 Bus No.21｜純音樂｜102 BPM，公車窗外的夜景，柔和 pad
09 Lucky Snack｜純音樂｜106 BPM，買到最後一個布丁的小確幸，拍手聲
10 Off Duty｜有歌詞・新主打｜105 BPM，主題：手機調成勿擾的那一秒
11 Rooftop Breeze｜純音樂｜100 BPM，頂樓吹風，薩克斯風點綴
12 Midnight Errands｜純音樂｜104 BPM，深夜去買衛生紙也很開心
13 Weekend Loading｜純音樂｜108 BPM，週五晚上，整張最雀躍的一首
14 Half Price Sushi｜純音樂｜102 BPM，超市半價壽司，俏皮的鍵盤
15 Window Seat｜純音樂｜98 BPM，開始放慢
16 Shower Thoughts｜純音樂｜95 BPM，洗完澡，Lo-fi 一點
17 Couch Mode｜純音樂｜92 BPM，攤在沙發，柔和的吉他
18 La La｜原曲｜（已完成，收尾）`
        },
        {
          label: "歌單主視覺 GPT Prompt（16:9）",
          platform: "GPT",
          text: `請生成一張 16:9 的插畫，和附上的 Mellow Meow 頭像同一隻黑貓、同樣的畫風（扁平、柔和、帶顆粒感）。

畫面：夜晚的城市街道，黑貓戴著白色耳機，背著小包，腳步輕快地走在人行道上，像在跟著音樂搖擺。旁邊是亮著暖光的便利商店和街燈，遠處有霓虹招牌（沒有可讀的文字）。
色調：深藍夜空、暖黃燈光、一點點粉紫霓虹。氣氛輕鬆、雀躍。
構圖：黑貓在畫面右側三分之一，左側留出乾淨的空間放標題文字。
不要任何文字、商標、浮水印。`
        },
        {
          label: "標題（三選一，推薦 A）",
          platform: "YT",
          text: `A｜下班路上，腳步突然變輕了 🌃｜輕快 City Pop 歌單｜Mellow Meow 下班歌單 Vol.1
B｜打卡之後的 1 小時 🎧｜帶點雀躍的下班 BGM｜Chill City Pop Playlist
C｜今天終於結束了 ✨｜下班路上聽的輕快歌單｜1 Hour Playlist

縮圖字（配 A）：腳步變輕的 1 小時`
        },
        {
          label: "影片說明欄（曲目時間軸由 Claude 剪完後填入）",
          platform: "YT",
          text: `走出公司的那一秒，腳步突然變輕了。
但，不是事情做完了，是今天終於結束了。

📻 Tracklist
00:00 Clock Out
（其餘時間軸剪輯完成後填入）

💬 留言用一句話形容下班後的心情，可能會被寫進下一首歌
🎧 下班歌單每隔週五 21:00 上線｜https://www.youtube.com/@MellowMeow-Radio
📷 IG｜https://www.instagram.com/mellowmeow.radio/

#citypop #下班音樂 #mellowmeow


Music by Mellow Meow Radio. Created with Suno AI and visualized through Claude. All tracks are original compositions.

Copyright Notice
ⓒ 2026 Mellow Meow Radio. All rights reserved.`
        },
        {
          label: "DJ 置頂留言（［］裡填你當天真實的小事）",
          platform: "YT",
          text: `📻 慢喵電台，Vol.1 開播。
今天的下班時間是 ［例如：19:42］，［例如：比昨天晚了 12 分鐘，但便利商店還有布丁］。

這一個小時，誰的訊息都先不用回。
你今天幾點下班？留言報到一下 👇`
        },
        {
          label: "Short／Reel 字卡（3 支，每支 15 秒）",
          platform: "共用",
          text: `#1（12/4）打卡的那一秒 → BGM 自動切換成這首 🎧
#2（12/7）已讀不回，是我下班後最後的尊嚴 → 那就讓歌先回你
#3（12/10）週四晚上 → 離週末只剩一個睡眠的距離 ✨

每支結尾：完整 1 小時歌單在主頁 ↑
Short 標題格式：字卡那句＋ #下班音樂 #citypop #mellowmeow`
        }
      ]
    },
    {
      id: "pl2",
      kind: "playlist",
      title: "下班歌單 Vol.2（情境待定）",
      subtitle: "會用上留言裡的「一句話」",
      date: "2026-12-18T21:00:00+08:00"
    }
  ],

  songTemplate: {
    phases: [
      {
        id: "B",
        title: "準備",
        sub: "{friShort} 之前",
        tasks: [
          { id: "b1", title: "和 Claude 決定這集的情境和歌單名稱", tag: "{fri-10} 前・企劃", detail: "到「發布」分頁按「複製請求給 Claude」。情境要具體，例如「週五晚上的捷運」「洗完澡不想滑手機」。有挑到的「一句話」留言也一起貼。" },
          { id: "b2", title: "Suno 生成並挑出約 18 首（含 1–2 首有歌詞的主打）", tag: "{fri-5} 前・音樂", detail: "照 Claude 給的風格 Prompt 和曲目清單生成。先線上試聽，確定再下載 WAV，省額度。" },
          { id: "b3", title: "歌單主視覺（16:9）", tag: "{fri-5} 前・視覺", detail: "長片畫面和縮圖都用這張。" },
          { id: "b4", title: "把音檔和主視覺傳給 Claude", tag: "{fri-4} 前・交件" },
          { id: "b5", title: "Claude 製作：1 小時歌單影片、縮圖、說明欄（含時間軸）、3 支 Short", tag: "{fri-2} 前・Claude" },
          { id: "b6", title: "檢查成品、填上置頂留言的真實小事，上傳並排定首播 {fri}", tag: "{fri-1} 前・YT", steps: ["YouTube 工作室 → 建立 → 上傳影片", "貼上標題、說明欄（含時間軸）、標籤；上傳縮圖", "變造或合成內容：選「是」", "加入播放清單「Mellow Meow 下班歌單」", "排定時間 → 設為首播 → {fri}"] }
        ]
      },
      {
        id: "C",
        title: "首播當天",
        sub: "{friShort} 晚上",
        tasks: [
          { id: "c1", title: "{fri} 首播開始後，發 DJ 置頂留言", tag: "YT" },
          { id: "c2", title: "{fri} IG 發 Reel #1（打開分享到 Threads）", tag: "IG" },
          { id: "c3", title: "設為頻道的精選影片", tag: "YT" }
        ]
      },
      {
        id: "D",
        title: "首播後",
        sub: "{mon} 起",
        tasks: [
          { id: "d0", title: "{fri+1} IG 限時動態發一個投票，附歌單連結", tag: "IG 限動" },
          { id: "d1", title: "{mon} 發 Short #2＋Reel #2（同一支）", tag: "YT・IG" },
          { id: "d2", title: "{fri+6} 發 Short #3＋Reel #3（同一支）", tag: "YT・IG" },
          { id: "d3", title: "{check} 看一次數據，記在筆記", tag: "數據", detail: "只看三個數字：歌單平均觀看時長、Shorts 觀看數、新增訂閱。" }
        ]
      }
    ],
    schedule: [
      { day: "首播", date: "{fri}", items: [ { platform: "YT", what: "歌單長片首播＋DJ 置頂留言", task: "c1" }, { platform: "IG", what: "Reel #1（順手分享到 Threads）", task: "c2" } ] },
      { day: "第 2 支短片", date: "{mon}", items: [ { platform: "YT", what: "Short #2", task: "d1" }, { platform: "IG", what: "Reel #2", task: "d1" } ] },
      { day: "第 3 支短片", date: "{fri+6}", items: [ { platform: "YT", what: "Short #3", task: "d2" }, { platform: "IG", what: "Reel #3", task: "d2" } ] }
    ]
  },

  formula: [
    "選一個具體的下班情境當這集主題（週五的捷運、洗完澡、深夜便利商店…），和 Claude 定歌單名稱",
    "Suno 用共用風格 Prompt 生成約 18 首，基調輕鬆帶點雀躍；1–2 首有歌詞的新歌當主打",
    "先試聽再下載 WAV（省額度），同時用 GPT 做 16:9 歌單主視覺",
    "音檔＋主視覺交給 Claude：接成 1 小時長片、縮圖、說明欄（含曲目時間軸）、3 支 15 秒短片",
    "置頂留言用慢喵電台 DJ 口吻，填一句你當天真實的下班小事",
    "首播前一天上傳、加入播放清單「Mellow Meow 下班歌單」、排定首播",
    "首播日 21:00：YT 歌單長片＋IG Reel #1",
    "首播後週一、週四 21:00：Short＋Reel（同一支）",
    "首播一週後看數據；「一句話」留言挑幾則，寫進下一集的主打歌並在說明欄標註"
  ],


  brand: {
    voice: {
      summary: "像在超市後門一起放空的同事：不勵志、不雞湯、有點累，但還會笑。",
      do: [
        "用具體的上班小事：打卡、週一、會議、第幾杯咖啡、等主管先走",
        "自嘲，但不厭世",
        "短句，像傳訊息給同事",
        "互動以「用一句話形容你今天」為主，簡單、三秒就能回答"
      ],
      dont: [
        "「療癒你的心靈」「擁抱每一天」這類雞湯",
        "過度美好的承諾和畫面",
        "講創作過程、靈感、藝術家口吻",
        "長篇大論"
      ],
      examples: [
        "下班後，給自己一首歌的時間。",
        "週五晚上 8 點，終於可以不用回訊息了。",
        "La la～ 明天的事明天再說。",
        "週一，撐住。"
      ]
    },
    questions: [
      "用一句話形容你今天（會挑幾則寫進下一首歌）",
      "今天想離職幾次？",
      "今天第幾杯咖啡了？",
      "你今天幾點下班？誠實回答",
      "下班第一件事做什麼？",
      "你們公司也要等主管先走嗎？",
      "週一最想請假的理由是？",
      "今天最想按掉的一則訊息是誰傳的？（不用說名字）"
    ],
    colors: [
      { name: "晴空藍", hex: "#6A94C4" },
      { name: "傍晚藍", hex: "#34507A" },
      { name: "奶油白", hex: "#F4EEE3" },
      { name: "黑貓黑", hex: "#1E1E24" },
      { name: "窗燈黃", hex: "#F2C84B" }
    ],
    fonts: [
      { use: "Logo「Mellow Meow」", name: "Great Vibes" },
      { use: "中文標題／字卡", name: "思源宋體 Noto Serif TC、霞鶩文楷" },
      { use: "英文副標", name: "Cormorant Garamond Italic" }
    ],
    specs: [
      { item: "YT 橫幅", size: "2560×1440，6MB 內；所有裝置可見區 1546×423（正中央）" },
      { item: "YT 頭像", size: "正方形，至少 98×98，4MB 內" },
      { item: "YT 影片縮圖", size: "1280×720 以上（16:9）" },
      { item: "Short / Reel", size: "1080×1920（9:16）" },
      { item: "IG 輪播", size: "1080×1350（4:5）" }
    ],
    prompts: [
      {
        label: "輪播情境照片（寫實，4:5）",
        text: `Realistic candid photograph, [情境：例如 late afternoon in a modern Taipei office / night inside a Taipei MRT train / rainy Monday morning near an MRT station]. Faces not visible (over-the-shoulder, from behind, or hands only). Soft natural light, cool blue tones with small warm highlights, shallow depth of field, soft film grain, slightly desaturated muted colors, quiet tired after-work mood, 35mm film photography look. No readable text, no logos, no visible faces. Portrait 4:5.`
      },
      {
        label: "角色頭像（扁平簡約）",
        text: `Minimalist flat illustration of a black cat wearing cream headphones, eyes gently closed, head tilted slightly upward as if enjoying music. Simple rounded shapes, cat drawn as a soft solid black silhouette with almost no fur detail, only a few simple lines for the face. Muted dusty sky-blue background, desaturated pastel palette, low contrast, lots of empty space. Mid-century children's book style, gouache texture, slightly uneven hand-drawn edges, subtle risograph grain. Calm, quiet, cozy. No text. Square 1:1.
avoid: detailed fur strands, sharp whiskers, glossy highlights, oil painting filter, hyperrealistic, high saturation, 3D render`
      },
      {
        label: "場景圖（窗邊背影，可用在影片或縮圖）",
        text: `A small black cat seen from behind, sitting on a cream windowsill, wearing cream headphones, quietly looking out at a soft late-afternoon sky with gentle clouds and a distant city skyline with a few warm lit windows. Simple flat shapes, solid black silhouette with minimal detail. Muted dusty sky-blue (#6A94C4) and warm cream (#F4EEE3) palette, low contrast, gouache and paper texture, subtle film grain. Calm after-work mood. No text.
avoid: detailed fur strands, sharp whiskers, glossy highlights, oil painting filter, 3D render, high saturation`
      }
    ],
    settings: [
      { label: "YT 頻道名稱", text: "Mellow Meow｜下班後的小陪伴" },
      { label: "YT Handle", text: "@MellowMeow-Radio" },
      { label: "IG 帳號", text: "mellowmeow.radio" },
      {
        label: "YT 頻道說明（11/15 精簡版）",
        text: `下班了嗎？今天也辛苦了。

這裡不勵志、不雞湯，只是一個陪你喘口氣的地方。
Mellow 是放鬆，Meow 是一隻戴著耳機的黑貓，
陪你走過通勤、加班，還有不想睡的夜晚。

🎧 新歌每隔週五 21:00 上線
💬 留言用一句話形容你今天，可能會被寫進下一首歌。

音樂與畫面使用 AI 工具製作，
主題、歌詞方向、畫面與留言選句，由我親手整理完成。
請勿重新上傳或轉載。

───────────
Off work? Same. A black cat, some lo-fi,
and a few minutes to breathe.
New songs every other Friday, 9 PM (Taiwan time). 🐈‍⬛`
      },
      {
        label: "IG 簡介（新語氣版）",
        text: `下班了嗎？今天也辛苦了 ☁️
不勵志不雞湯，只陪你喘口氣
💬 留一句今天的心情，可能變成下一首歌
🎧 新歌在這裡 ↓`
      },
      {
        label: "YT 影片說明欄｜固定格式（每集歌單照這個寫）",
        text: `［兩行開頭：這集的情境，第二行以「但，…」轉折］

📻 Tracklist
00:00 ［曲名］
（每首一行，Claude 剪完後填入）

💬 留言用一句話形容下班後的心情，可能會被寫進下一首歌
🎧 下班歌單每隔週五 21:00 上線｜https://www.youtube.com/@MellowMeow-Radio
📷 IG｜https://www.instagram.com/mellowmeow.radio/

#［曲風］ #下班音樂 #mellowmeow


Music by Mellow Meow Radio. Created with Suno AI and visualized through Claude. All tracks are original compositions.

Copyright Notice
ⓒ 2026 Mellow Meow Radio. All rights reserved.`
      },
      {
        label: "歌單標題公式",
        text: `［具體的下班情境］ ＋ emoji｜［感受］＋［曲風］歌單｜Mellow Meow 下班歌單 Vol.N

例：下班路上，腳步突然變輕了 🌃｜輕快 City Pop 歌單｜Mellow Meow 下班歌單 Vol.1
觀眾搜尋的是情境和用途（下班、放鬆、BGM、1 小時），不是歌名。`
      },
      {
        label: "YT 頻道說明加一句（轉型歌單版）",
        text: `每隔週五 21:00，一小時的下班歌單。`
      },
      {
        label: "YT 頻道關鍵字",
        text: "Mellow Meow, lofi, lo-fi music, chill music, 下班音樂, 療癒音樂, 放鬆音樂, 陪伴, 讀書音樂, 睡前音樂, 通勤音樂, 華語lofi, 原創歌曲, study music, relaxing music, lofi playlist, cozy music, healing music"
      }
    ]
  }
};
