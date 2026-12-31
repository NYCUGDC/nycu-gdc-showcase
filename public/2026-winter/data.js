/* ─────────────────────────────────────────────────────────────
   Winter Showcase 的全部內容都在這個檔案，改這裡就好。

   每件作品只有 name 一定要填，image 強烈建議填；其他欄位沒有就整行刪掉，
   頁面會自動少掉那一塊，不會留下空格或「待補」。

   id        網址用的英文代號，例如 cable → 網址最後會是 #cable（不能重複）
   name      作品名稱
   image     圖片路徑，放在 images/works/ 裡。16:9 主視覺最適合
   poster    海報路徑，放在 images/posters/ 裡。有填才會出現「看海報」按鈕，直式、寬 1360 左右最清楚
   cutout    true = 去背的角色圖（PNG / WebP），角色會站出碎片外
   backdrop  去背角色後面的底色
   focus     裁切時要留住的位置，例如 '50% 30%'（左右 上下）
   group     組別，例如 '第一組'。沒填時碎片的名牌會寫課程名稱
   course    'unity' | 'character' | 'metaverse' | 'team'，對應下面的 courses
   tagline   一句話介紹，15 到 25 個字
   genre     類型，例如 '2D 橫向動作'
   story     故事簡介，要換行就用 \n
   gameplay  核心玩法，一點一句：['...', '...']。角色建模的作品會顯示成「製作流程」
   players   人數和設備。有填 controls 時不會顯示
   shots     遊戲畫面，最多 4 張：['images/works/...', ...]
   authors   [{ name, role }]，role 可以不填
   controls  [[按鍵, 做什麼], ...]
   trailer   預告片網址。YouTube 會在視窗裡播，Google Drive 等其他網址會開新分頁
   demo      另一支影片的網址，按鈕會寫「看 Demo」
   itch      itch.io 網址
   slides    介紹簡報的網址，按鈕會寫「看簡報」，開新分頁
   flower    這件作品的花色，例如 '#ffd24a'。沒填就照順序用內建的六種顏色
   views     瀏覽次數。有真的數字才填，沒填就不顯示
   ───────────────────────────────────────────────────────────── */
window.SHOWCASE = {
  event: {
    term: '2026 Fall',
    date: '12/30（三）',
    place: '工程一館 EA101',
    time: '18:00–21:30',
    schedule: [
      ['18:00', '入場'],
      ['18:40', '作品發表'],
      ['20:00', '自由體驗、賓果活動'],
      ['21:00', '大合照、下學期社課介紹'],
    ],
  },

  // 碎片裡的線框圖案。海報定案後，換掉 motifs/ 裡同名的 SVG 就會全部更新
  courses: {
    unity:     { name: 'Unity 3D 基礎課程', motif: 'motifs/unity.svg' },
    character: { name: '角色建模實務',      motif: 'motifs/character.svg' },
    metaverse: { name: '元宇宙遊戲設計',    motif: 'motifs/metaverse.svg' },
    team:      { name: '學生團隊作品',      motif: 'motifs/team.svg' }, // 不是課程，但一樣用這裡的名稱和圖案
  },

  // 還沒有作品的課程。會多一片點不開的線框碎片，寫「之後加入」；
  // 下面一有那門課的作品，碎片就自動消失。不想要的話把這行刪掉
  upcoming: ['character'],

  exhibits: [
    {
      id: 'starve-to-death',
      name: 'Starve To Death',
      image: 'images/works/starve-to-death.webp',
      poster: 'images/posters/starve-to-death.webp',
      focus: '62% 50%',
      course: 'unity',
      tagline: '餵飽你的客人，否則，今晚的最後一道菜就是你。',
      story: '世界早已淪陷。一種名為「飢餓病毒」的神秘病毒感染席捲全球，感染者必須定期進食，才能抑制病毒、勉強維持理智。一旦餓得太久，他們便會成為真正的殭屍。\n\n而你，是末日中最後一家餐廳的員工！正常的廚房器具早已被搶購一空，你只能拿著各種奇葩工具，努力維持餐廳營運。\n\n當客人餓到失去理智，你只有兩個選擇：戰，或是逃！逃跑不用付出工具的代價，但殭屍可沒有放棄追殺你的打算；反擊雖然能解決殭屍，卻會讓你永遠失去手中的工具。',
      gameplay: ['使用超長筷子、馬桶塞、大聲公、鉤索、扇子、空氣槍等等的非傳統道具，搬運、加工與組合食材', '在感染者成為殭屍之前送出訂單', '扇子可以吹風，空氣槍可以把食物彈起來，鉤索勾到食材會把食材吸到面前', '魔杖按左鍵可以把進入瘋狂模式的殭屍舉起來丟走，按右鍵可以回溯食物的時間', '還沒變殭屍的客人被工具或是錯的食物打到，會直接變殭屍', '變殭屍後被食材或工具打到會死掉，但工具會壞掉，食材會消失'],
      authors: [{ name: '鄭淳憶', role: '程式' }, { name: '李岱穎', role: '美術' }, { name: '馬帝兒', role: '程式' }, { name: '林承楷', role: '程式' }],
      itch: 'https://chevel77.itch.io/starve-to-death',
      trailer: 'https://drive.google.com/file/d/1Uy508oBCJw3DxWTxaVneXXcaTD4ZhWl9/view',
    },
    {
      id: 'frog-rush',
      name: 'FROG RUSH',
      image: 'images/works/frog-rush.webp',
      poster: 'images/posters/frog-rush.webp',
      focus: '60% 45%',
      course: 'unity',
      tagline: '你，是隻青蛙。',
      story: '出門時跟主人走散了，\n你需要利用自己的優勢\n「鉤」過重重難關\n擊敗攔路的敵人\n穿越各種未知\n並回到主人身邊',
      gameplay: ['跑酷：尋找回家的路', '鉤索：活用自身優勢', '打怪：掃清阻礙'],
      authors: [{ name: 'greedjesse', role: '程式、關卡音效' }, { name: '我好棒', role: '音效、Material' }, { name: 'JohnYun', role: '關卡' }],
      shots: ['images/works/frog-rush-1.webp', 'images/works/frog-rush-2.webp', 'images/works/frog-rush-3.webp', 'images/works/frog-rush-4.webp'],
      itch: 'https://jesse9797.itch.io/frog-rush',
      slides: 'https://docs.google.com/presentation/d/16bzUYJ6QxUxZZcPxcJPvkL9J0fU-N8YF2IoFPgLdpgc/edit',
    },
    {
      id: 'origin',
      name: '起源：覆寫協議',
      image: 'images/works/origin.webp',
      poster: 'images/posters/origin.webp',
      focus: '46% 50%',
      course: 'unity',
      tagline: '這張早已寫壞的世界，該被擦淨重寫，還是另有答案？',
      story: '在斷電漆黑的地下設施中，你從沉睡了三百一十七年的冷凍艙醒來。\n\n記憶一片空白，周圍只剩荒廢的儀器、滲入裂縫的發光植物，以及一塊指針停在午夜前的舊懷錶。為了重啟設施並弄清發生過什麼事，你循著研究人員留下的零散筆記，一步步拼湊文明覆滅前最後的「覆寫協議」。\n\n然而，隨著過去的紀錄一一重現，越來越多無法解釋的異常開始浮上檯面。',
      gameplay: ['設施探索與動手組裝：在斷電的地下實驗室摸黑探索，蒐集散落零件與變異生態素材，利用工作桌組裝設備、逐步喚醒各區電力', '線索推理與時間觀測：透過殘留日記推算出關鍵的系統登錄日期，轉動懷錶觀測不同時間點的過去樣貌', '時間晶片與物件覆寫：在有限的「時間晶片」配額下，選擇將過去的完好裝置或關鍵零件「覆寫」至現在'],
      authors: [{ name: '劉定綸', role: '核心玩法設計' }, { name: '歐科利', role: '建模' }, { name: '楊鈞傑', role: '特效、BGM' }],
      itch: 'https://okk1226.itch.io/rewrite-protocal',
      trailer: 'https://drive.google.com/file/d/1T9nKlL_6_Hv_hq9imZsxlC3Fgh0DuYSw/view',
    },
    {
      id: 'uia',
      name: 'UNREAL 時空管理局（UIA）',
      image: 'images/works/uia.webp',
      poster: 'images/posters/uia.webp',
      focus: '56% 48%',
      course: 'metaverse',
      genre: '多人非對稱社交推理派對遊戲',
      story: '在多重宇宙旅行已經普及的時代，每個宇宙的物理和生死規則都不一樣，某個世界的普通家電，到了另一個世界可能毀掉整個文明。為了防止這種「現實污染」，UNREAL 時空管理局成立了。\n\n玩家是管理局基層入境審查單位的職員。第一線海關要審問來自各個遊戲宇宙的旅客、檢查他們的跨宇宙行李，可是他手上的資訊不完整，必須靠後台操作員協助。問題是，後台裡藏著一名想幫通緝犯過關的內鬼。',
      gameplay: ['海關 ×1（VR）：審問旅客、搜查行李，蓋章決定放行或扣留', '後台 ×2（PC，一好一壞）：看 X 光、給海關提示；壞後台是內鬼，要幫通緝犯過關', '旅客 ×1～3（PC）：好旅客要順利出境；通緝犯要冒充別人的身分矇混過關', '好旅客也可能帶「對自己職業合法」的危險品，每個人都得靠嘴解釋', '流程：準備 90 秒、託運 30 秒、審問每人 180 秒，最後結算', '用遊戲內時鐘倒數，沒來得及託運行李就直接算輸'],
      players: '標準 5 人，最少 4 人（VR＋PC）',
      authors: [{ name: '賴育晟', role: '程式開發，玩法發想' }, { name: '胡凱鈞', role: '3D 建模，美術設計，玩法發想' }, { name: '林念慈', role: '文本與世界觀角色設定，玩法發想' }],
      trailer: 'https://www.youtube.com/watch?v=RhlvwtiHLB4',
    },
    {
      id: 'astral-light-ii',
      name: '星光奶蛙II',
      image: 'images/works/astral-light-ii.webp',
      poster: 'images/posters/astral-light-ii.webp',
      focus: '50% 50%',
      course: 'metaverse',
      tagline: '這趟宇宙冒險，最危險的可能是你的隊友！',
      genre: '太空生存派對遊戲',
      story: '你們將擠在同一艘飛船裡，從寧靜太空一路躍遷至危機四伏的小行星帶與神祕的未知星域。有人負責駕駛，有人操控砲台，有人忙著補燃料、修船、滅火；至於剩下的人……可能正在打籃球、亂丟東西，或把情況搞得更糟。\n\n警報響起，隕石迎面而來；船艙突然起火，外星敵人還趁亂登船。你可以穿上裝備出艙搶救，也可以指望隊友終於願意做點正事。\n\n跨越三大星域，活著抵達終點，最後看看誰才是真正的太空英雄。',
      gameplay: ['玩家們扮演太空船上的船員（太空奶蛙）', '即時合作完成各項任務和處理緊急情況', '駕駛太空飛船安全抵達目的地'],
      players: '2 到 4 人（PC 1 到 3 人，VR 1 人）',
      authors: [{ name: '顧泓', role: '美術、程式' }, { name: '陳玄育', role: '美術、程式' }, { name: '曹育誠', role: 'OpenXR、VR 功能' }, { name: '白柏毅', role: '程式' }],
      shots: ['images/works/astral-light-ii-1.webp', 'images/works/astral-light-ii-2.webp', 'images/works/astral-light-ii-3.webp', 'images/works/astral-light-ii-4.webp'],
      trailer: 'https://www.youtube.com/watch?v=1SBRXEKHWB0',
      demo: 'https://www.youtube.com/watch?v=usbB_YXOEDk',
    },
    {
      id: 'entra',
      name: 'ENTRA',
      image: 'images/works/entra.webp',
      poster: 'images/posters/entra.webp',
      focus: '52% 50%',
      course: 'team',
      tagline: '奪取他們的色彩　粉碎他們的信仰',
      genre: '第一人稱高速動作射擊（FPS）',
      story: '神為世界塗上色彩，天使卻將其抹去。\n\n一場名為「大抹除」的災難奪走了世界的顏色，也奪走了人們的情感與意志。墨黑的雨終年不停，赦罪之塔矗立其中，持續收集世上殘存的色彩。\n\n你是 NULL，一個沒有名字、沒有記憶，也沒有顏色的人。你在塔腳下醒來時，距離高塔抹去最後的色彩，只剩二十分鐘。正因為沒有顏色，你能擊回任何色彩的攻擊，也能把敵人的色彩化為自己的武器。',
      gameplay: ['在 20 分鐘內攻入高塔：清空牢房、破除封印、擊敗守衛與魔王沙人，把「天使之淚」帶到塔頂', '顏色就是武器：敵人與武器分成紅、藍、綠三色，用同色武器攻擊同色敵人，傷害 1.5 倍', '空手也能擊回子彈：抓準時機出拳或揮刀，就能把飛來的攻擊打回去', '武器可以轉換成能量，也可以直接丟出去，每種顏色各有不同的離場技能', '高速移動：滑鏟、踢牆跳，或用火箭把自己炸上高處'],
      authors: [{ name: 'BrianGodd', role: '美術設計、視覺回饋、AI 系統' }, { name: 'Jimmy', role: '角色機制、武器機制' }],
      controls: [['WASD', '移動'], ['滑鼠', '轉動視角'], ['Space', '跳躍；貼牆再按可踢牆跳'], ['Ctrl', '蹲下；跑動中為滑鏟'], ['V', '踢擊'], ['左鍵', '攻擊'], ['長按右鍵', '蓄力；狙擊槍為開鏡'], ['F', '撿取能量方塊、取得武器'], ['長按 Q', '將武器轉換為能量'], ['E', '丟出武器，觸發離場技能'], ['Esc', '暫停、操作說明與設定']],
      shots: ['images/works/entra-1.webp', 'images/works/entra-2.webp'],
      itch: 'https://briangodd.itch.io/entra',
      trailer: 'https://drive.google.com/file/d/1E_Q4sjo2QourAUYqHaDcbQhNDK8vHe11/view',
    },
    {
      id: 'character-outfit',
      name: '角色服裝製作',
      image: 'images/works/character-outfit.webp',
      poster: 'images/posters/character-outfit.webp',
      focus: '26% 40%',
      course: 'character',
      genre: '3D 角色服裝',
      tagline: '一套衣服，三個部件',
      story: '外層是高領短外套和無袖洋裝，裡面再穿一件百褶裙。洋裝前面開兩道衩，走動時會露出底下的褶子。\n\n洋裝的顏色從胸口的淺藍往裙襬加深，到了裙襬底色漸漸變透明，只留下花紋，看起來像蕾絲。',
      gameplay: ['打版模擬（Marvelous Designer）：先畫平面版片，縫合後穿到身體上，模擬布料垂墜', '雕刻整理（ZBrush）：外套和洋裝分成不同群組整理，百褶裙單獨做成一件，重新布線時保留折邊', '拓樸（Blender）：整理成四邊面，布線順著領口、開口和褶子走', '材質（Substance 3D Painter）：一個小圖案平鋪成整件花紋，用黑白遮罩決定花紋的位置'],
      authors: [{ name: '洪敏祐' }],
      shots: ['images/works/character-outfit-1.webp', 'images/works/character-outfit-2.webp'],
    },
  ],
};
