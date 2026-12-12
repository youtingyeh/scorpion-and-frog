/* External works: explicitly separate from exhibition, public-domain images only. */
const externalWorks = [
  {
    "artist": "Jacopo Tintoretto",
    "id": 41,
    "title": "男子肖像",
    "en": "Portrait of a Man",
    "year": "1550年代",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/437822",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/437822/1832140/main-image",
    "note": "兩幅畫都以坐姿、深背景和手部建立人物的存在感。展外男子的黑衣幾乎融入背景，視線與手部成為重心；本展樞機主教的服飾則具有更明確的宗教身分。比較兩者可區分丁托列托的肖像技法與委託人身分所要求的圖像符號。"
  },
  {
    "artist": "Artemisia Gentileschi",
    "id": 31,
    "title": "以斯帖拜見亞哈隨魯",
    "en": "Esther before Ahasuerus",
    "year": "1620年代",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/436453",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/436453/2016369/main-image",
    "note": "以斯帖向後傾倒，侍女扶住她，國王則由右側座椅前傾；中央空地把兩方權力關係具體化。相較本展馬利亞的單人沉思，這幅畫把情緒外化為多人姿勢及舞台式空間。相同的明暗技法可服務於內在沉思或外在戲劇。"
  },
  {
    "artist": "Egon Schiele",
    "id": 9,
    "title": "穿襯衣的坐姿女子",
    "en": "Seated Woman in Chemise",
    "year": "1914",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/483456",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/483456/1676538/main-image",
    "note": "屈膝的兩腿形成近似三角的外輪廓，頭部低垂；單色鉛筆足以組織姿勢。本展1912年作品以局部色彩加強頭部與身體的關係，這張素描則可用來辨認席勒如何在沒有色彩時，以線的密度和轉折支撐人體。"
  },
  {
    "artist": "Egon Schiele",
    "id": 8,
    "title": "穿束腹與靴子的坐姿女子",
    "en": "Seated Woman in Corset and Boots",
    "year": "1918",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/483442",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/483442/1016553/main-image",
    "note": "晚期黑色蠟筆畫以連續弧線勾勒背部與腿，手部線條更加密集，人物仍以大片空白隔離。與1913年藍袍背面站像相比，衣料不再靠大色面提供重量；姿態及外輪廓成為主要組織方式。"
  },
  {
    "artist": "Piet Mondrian",
    "id": 10,
    "title": "百老匯爵士樂",
    "en": "Broadway Boogie Woogie",
    "year": "1942–43",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/78682",
    "img": "",
    "note": "本展1930年構圖以黑色正交線界定各色區域，紐約晚期作品則移除黑線，將線拆成多色小段。兩者並非從秩序轉向混亂，而是從面積與邊界的平衡轉向節奏及局部間隔。"
  },
  {
    "artist": "Barnett Newman",
    "id": 3,
    "title": "合一之一",
    "en": "Onement I",
    "year": "1948",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79601/",
    "img": "",
    "note": "1948年作品以單一中央橙紅直帶置於深紅底，確立後來稱為 zip 的構造。本展白焰之一則使用不同寬度的色帶。觀察色帶相對於畫幅的位置和比例，而不是將它理解成一條裝飾線。"
  },
  {
    "artist": "Mark Rothko",
    "id": 5,
    "title": "第10號",
    "en": "No. 10",
    "year": "1950",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/78594",
    "img": "",
    "note": "1950年作品使用相互融合的黃、藍、白與灰色；本展1951年第7號的暖色配置形成不同的明度和色相張力。對照可看見成熟色域不是固定配色公式，而是由邊界、面積、冷暖與觀看距離共同建立。"
  },
  {
    "artist": "Andy Warhol",
    "id": 23,
    "title": "金色瑪麗蓮・夢露",
    "en": "Gold Marilyn Monroe",
    "year": "1962",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79737",
    "img": "",
    "note": "1962年作品將電影宣傳照印在大面積金底上，既借用宗教聖像格式，也顯示明星形象的媒體建構。1986年本展自畫像改以沃荷自己的面孔作為可重複圖像。兩者比較可看出他如何從再製他人的名人形象轉向經營自己的公眾形象。"
  },
  {
    "artist": "Pablo Picasso",
    "id": 35,
    "title": "亞維農少女",
    "en": "Les Demoiselles d’Avignon",
    "year": "1907",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79766",
    "img": "",
    "note": "1907年作品以斷裂平面及壓縮空間挑戰透視；1938年本展女子半身像則將類似的多視角策略用於個人肖像。後者不能稱為1907年的同一風格階段：重點是早期形式突破如何成為日後持續變形的工具。"
  }
];
const deepComparisons = [
  {
    "ids": [
      40,
      41
    ],
    "title": "同一把座椅如何建構與破壞權威？",
    "sections": [
      [
        "共同格式",
        "兩件作品均沿用坐姿權威肖像的格式。丁托列托透過衣袍、雙手及座椅的穩定構造，使人物的地位可辨認；培根保留座椅的幾何框架，卻讓形體變形與空間限制互相拉扯。"
      ],
      [
        "技法的差異",
        "丁托列托將光集中於人物可見部分，深色背景讓身體浮現。培根的扭曲並非描繪生理缺陷，而是使繪畫筆觸和臉部辨識發生衝突。館方指出這幅教宗未呈現雙手。"
      ],
      [
        "歷史關係",
        "培根的教宗系列引用的是委拉斯奎茲的《教宗英諾森十世》，並非直接臨摹這幅丁托列托。館方並置的價值在於讓兩種權威肖像格式跨時代對話。"
      ]
    ]
  },
  {
    "ids": [
      10,
      5,
      3
    ],
    "title": "抽象畫如何讓色彩和線條本身成為主題？",
    "sections": [
      [
        "構圖",
        "蒙德里安用不等面積矩形形成非對稱平衡。紐曼減少交叉線，令直立色帶與整體色域相互依存。羅斯科則採近似水平分區、柔化邊界的方式。"
      ],
      [
        "觀看方式",
        "蒙德里安適合追蹤比例與分割；紐曼讓身體感受到直帶及畫幅的尺度；羅斯科讓視線停在色面之間的過渡。並非三者皆在追求同一種幾何秩序。"
      ],
      [
        "現場驗證",
        "先退後比較大面積比例，再接近觀察邊緣和顏料表面。照片中的飽和度和畫幅比例可以輔助比較，卻不能代替原作尺寸與光照。"
      ]
    ]
  },
  {
    "ids": [
      8,
      9,
      6
    ],
    "title": "線條如何在不依賴完整明暗時描繪人體？",
    "sections": [
      [
        "輪廓",
        "席勒的輪廓常以關節和姿勢的急轉作為結構提示。常玉更偏向連續曲線及節制的線條，讓身體和背景共同構成畫面。"
      ],
      [
        "衣服與留白",
        "1913年藍袍形成大色面，1912年藍頭帶只保留局部色彩。常玉的背景色則將裸身輪廓統合為平面節奏。留白不是未完成，而是安排線條顯著性的方式。"
      ],
      [
        "解讀限制",
        "不能單靠線條尖銳與否推斷作者的心理狀態。比較應先落在形式：轉折密度、線條連續性、色面的分配及人物所占畫幅。"
      ]
    ]
  },
  {
    "ids": [
      23,
      25,
      34
    ],
    "title": "影像如何在複製之後改變意義？",
    "sections": [
      [
        "不同的來源",
        "沃荷的網版自畫像將攝影面孔轉為重複印刷圖像；杉本拍攝依壁畫重製的蠟像；施特魯斯把博物館的畫與觀看者納入同一照片。"
      ],
      [
        "再現層次",
        "沃荷操控色彩版本，杉本讓觀者誤以為看見原事件，施特魯斯直接展示觀者與藝術品的觀看關係。三者都削弱影像作為透明視窗的直覺。"
      ],
      [
        "比較結論",
        "攝影並不必然等於直接見證，繪畫也不必然等於主觀虛構。應追問素材來自何處、如何加工、由誰展示，以及觀眾看見的是哪一層影像。"
      ]
    ]
  },
  {
    "ids": [
      27,
      44,
      28
    ],
    "title": "家庭記憶如何經由材料與影像被重新組織？",
    "sections": [
      [
        "雕塑的空間",
        "蜘蛛以硬質骨架與負空間容納觀者；編織的孩子則以柔軟布料、網袋及包覆關係呈現身體。兩者都讓保護與限制共存。"
      ],
      [
        "照片繪畫",
        "里希特的瑪麗安姨媽保留相簿影像的家庭姿態，但以模糊處理削弱細節的確定性。家庭照片不能單獨交代其所涉及的歷史暴力。"
      ],
      [
        "比較結論",
        "布爾喬亞讓記憶轉化為身體可經驗的材料空間；里希特讓觀者思考影像與歷史之間的距離。兩者並不以同一種敘事方式交代過去。"
      ]
    ]
  },
  {
    "ids": [
      42,
      43
    ],
    "title": "霍克尼的兩幅雙人肖像如何描繪關係？",
    "sections": [
      [
        "空間的安排",
        "1968年作品將兩人安置於室內不同座位，桌面和物件形成間隔；1972年泳池作品以池沿與水面建立兩人之間的界面。"
      ],
      [
        "視線與姿勢",
        "室內人物的坐姿、面向及家具共同組織關係；泳池場景以站立人物的視線與游泳者的方向建立斜向聯繫。不能僅由人物間距離判定其情感。"
      ],
      [
        "攝影與構圖",
        "兩件作品均不是直接複製一張照片。霍克尼利用攝影資料重新安排人物和場景，將空間轉為描述親密與分離的形式。"
      ]
    ]
  },
  {
    "ids": [
      49,
      47,
      45
    ],
    "title": "短暫之物如何經藝術媒材獲得不同的時間性？",
    "sections": [
      [
        "三種材料",
        "庫爾特以油畫再現易腐草莓；昆斯以硬質金屬重新製造短暫的氣球玩具；德曼以紙模型重建櫻花，再用照片保存。"
      ],
      [
        "時間的差異",
        "靜物畫保留成熟果實的光色，雕塑使柔軟形態變成持久物質，攝影則保存原本可能不再存在的模型。三者處理的是再現、材質替換及記錄的差別。"
      ],
      [
        "觀看重點",
        "比較表皮的光澤、材料的質感及物件在畫面或空間中的位置。作品耐久不表示主題永恆，材料與時間的矛盾才是值得觀察的問題。"
      ]
    ]
  }
];

const baconPrototype={
  "artist": "Francis Bacon",
  "id": 40,
  "title": "教宗英諾森十世肖像",
  "en": "Portrait of Pope Innocent X",
  "creator": "迪亞哥・委拉斯奎茲（Diego Velázquez）",
  "year": "約1649–1650",
  "museum": "Galleria Doria Pamphilj，羅馬",
  "url": "https://www.doriapamphilj.it/en/portfolio/velazquez/",
  "img": "https://upload.wikimedia.org/wikipedia/commons/1/16/Diego_Vel%C3%A1zquez_-_Portrait_of_Innocent_X_-_WGA24443.jpg",
  "imageSource": "https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez_-_Portrait_of_Innocent_X_-_WGA24443.jpg",
  "role": "藝術史原型・非本展展品",
  "note": "委拉斯奎茲以紅色衣袍、白色法衣、金飾座椅與手中文書建立教宗的制度身分；直視觀者的眼神卻使人物不只是權力象徵。培根1961年的《教宗習畫之六》保留坐姿及座椅的形式線索，轉而以變形的頭部及不穩定的空間處理權威形象。梵蒂岡博物館指出，培根透過攝影複製品研究委拉斯奎茲的原作。丁托列托的樞機主教肖像是本展策展並置，並非培根此系列直接引用的畫作。"
};
externalWorks.push(baconPrototype);
deepComparisons[0].title="從委拉斯奎茲到培根：教宗肖像的改寫與丁托列托的策展對照";
deepComparisons[0].sections=[
["一、先辨認三幅作品的關係","委拉斯奎茲約1649–1650年的《教宗英諾森十世肖像》是培根教宗系列的藝術史原型；培根《教宗習畫之六》為1961年國巨基金會藏品。丁托列托約1562–1563年的樞機主教肖像是本展另選的比較對象。它早於委拉斯奎茲，但不能據此推論培根直接引用它。"],
["二、原型的技法：紅色、材質與凝視","委拉斯奎茲以不同明度的紅色連結背景、帽子及絲質衣袍，再以白衣和手中的文書建立視覺對比。金色座椅、雙手與文書指示身分；銳利的眼神讓正式肖像保留個人的警覺。衣服和身體既是繪畫形體，也承載教宗制度權威。"],
["三、培根如何改寫原型","培根並不重新寫生英諾森十世，而是從原畫的攝影複製品出發，保留端坐人物與座椅的框架，減弱可識別的服飾細節，讓頭部與筆觸產生衝突。與原作相比，1961年的作品不再以完整雙手及文書確立身分。不能用其他著名的尖叫教宗版本代替本展第六號習畫。"],
["四、為什麼館方選擇丁托列托並置？","樞機主教的正面或近正面姿勢、衣袍與可見雙手，提供文藝復興權威肖像的另一例。它能與培根比較穩定輪廓和扭曲形體、宗教身分的可見性與模糊化；但比較是策展閱讀，不是已證實的直接創作來源。"],
["五、比較結論","委拉斯奎茲與培根的關係是原型與反覆改寫；丁托列托與培根的關係是展場中的跨時代並置。前者回答培根從何處取得形式，後者回答相近肖像格式如何因藝術史語境改變而產生不同意義。"]
];
deepComparisons[0].sources=[["培根作品全集：Study for a Pope VI","https://www.francis-bacon.com/artworks/paintings/study-pope-vi"],["梵蒂岡博物館：同系列第二號及其原型","https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/collezione-d_arte-contemporanea/sala-30--gran-bretagna/francis-bacon--study-for-velazquez-pope-ii.html"],["委拉斯奎茲原作館藏","https://www.doriapamphilj.it/en/portfolio/velazquez/"],["圖像來源・Public Domain Mark",baconPrototype.imageSource],["本展官方導覽第12點","https://tgm-go.com.tw/zh-tw/tours/v22upa16vx8tejbdnk1bmdk8/point/jsmhrgppxfinzqgh23rord6l"]];

const additionalReferences=[
  {
    "artist": "Adriaen Coorte",
    "id": 49,
    "title": "蘆筍與紅醋栗靜物",
    "en": "Still Life with Asparagus and Red Currants",
    "year": "1696",
    "museum": "National Gallery of Art",
    "url": "https://www.nga.gov/artworks/125313-still-life-asparagus-and-red-currants",
    "img": "https://api.nga.gov/iiif/5493a8b8-20b6-480e-920d-48126b5f9881/full/!800,800/0/default.jpg",
    "imageSource": "https://www.nga.gov/artworks/125313-still-life-asparagus-and-red-currants",
    "note": "直線石台與蘆筍的長形體、醋栗圓形彼此制約；技術研究指出蘆筍構圖曾調整，薄層罩染形成細緻色差。對比本展草莓瓷碗的圓形容器和密集果實，理解畫家如何用相近的暗底及少數物件安排不同的節奏。"
  },
  {
    "artist": "Hiroshi Sugimoto",
    "id": 25,
    "title": "最後的晚餐",
    "en": "The Last Supper",
    "creator": "李奧納多・達文西",
    "year": "1494–1498",
    "museum": "Museo del Cenacolo Vinciano",
    "url": "https://cenacolovinciano.org/en/museum/the-works/the-last-supper-leonardo-da-vinci-1452-1519/",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg",
    "role": "圖像原型・經蠟像再製",
    "note": "原畫以透視線將視覺中心導向基督，門徒以姿態組織敘事；杉本拍攝的是依原畫重製的真人尺度蠟像。壁畫、三維模型、攝影的轉譯使真實性本身成為主題。"
  },
  {
    "artist": "Thomas Struth",
    "id": 34,
    "title": "穿毛皮衣的自畫像",
    "en": "Self-Portrait with Fur-Trimmed Robe",
    "creator": "阿爾布雷希特・杜勒",
    "year": "1500",
    "museum": "Alte Pinakothek München",
    "url": "https://www.sammlung.pinakothek.de/en/artwork/Qlx2QpQ4Xq/albrecht-duerer/selbstbildnis-im-pelzrock",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Albrecht_D%C3%BCrer_-_1500_self-portrait_(High_resolution_and_detail).jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_1500_self-portrait_(High_resolution_and_detail).jpg",
    "role": "攝影畫面中的原作",
    "note": "杜勒以正面凝視及近似基督聖像的形式凸顯藝術家身分；施特魯斯的背影面對原作，觀者則站在背影後方。兩幅作品因此構成三層觀看關係，而不是單純的同名自畫像。"
  },
  {
    "artist": "Pablo Picasso",
    "id": 35,
    "title": "格特魯德・史坦肖像",
    "en": "Gertrude Stein",
    "year": "1905–1906",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/488221",
    "img": "",
    "note": "臉部的概括造型與身體的立體重量並存，提供1907年形式轉向之前的參照。和1938年本展女子半身像比較，可區分早期探索與後來的變形語言。"
  },
  {
    "artist": "David Hockney",
    "id": 43,
    "title": "巴查迪與伊舍伍德",
    "en": "Don Bachardy; Christopher Isherwood",
    "year": "1976",
    "museum": "National Portrait Gallery",
    "url": "https://www.npg.org.uk/collections/search/portrait/mw07059/Don-Bachardy-Christopher-Isherwood",
    "img": "",
    "note": "同一對人物在1976年另有肖像作品，可和1968年本展大型雙人畫對讀，辨認線條、衣著及室內空間的差別。"
  },
  {
    "artist": "Francis Picabia",
    "id": 36,
    "title": "Aello",
    "en": "Aello",
    "year": "1930",
    "museum": "私人收藏；MoMA 2016年展覽",
    "url": "https://www.moma.org/calendar/exhibitions/1670",
    "img": "",
    "note": "透明疊像階段中多重輪廓共存，與本展西班牙女子的具象語彙對讀，可看出畢卡比亞如何反覆轉換表現方式。"
  },
  {
    "artist": "Barnett Newman",
    "id": 3,
    "title": "合一之四",
    "en": "Onement IV",
    "year": "1949",
    "museum": "Allen Memorial Art Museum",
    "url": "https://allenartcollection.oberlin.edu/objects/8352/onement-iv",
    "img": "",
    "note": "黑底白色直帶與其他色帶作品不同，提供檢驗線條位置、明度及色面整體性的例子。"
  },
  {
    "artist": "Anselm Kiefer",
    "id": 58,
    "title": "名歌手（同題館藏）",
    "en": "Die Meistersinger (The Mastersingers)",
    "year": "1982",
    "museum": "SFMOMA",
    "url": "https://www.sfmoma.org/artwork/FC.596/",
    "img": "",
    "note": "館藏記錄稻草、樹脂等材料及歌劇指涉。本展同題作品與這件館藏的關係未確認，僅作同題研究參照，不直接套用年份或材質。"
  }
];
externalWorks.push(...additionalReferences);

const careerReferences=[
  {
    "artist": "Jacob Cornelisz van Oostsanen",
    "stage": 0,
    "title": "基督卸下十字架與安葬",
    "year": "1514",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/651112",
    "img": "",
    "note": "木刻版畫；與本展受難油畫並讀，區分印刷媒介的線條組織及油彩的敘事層次。館方此筆館藏未提供圖像。"
  },
  {
    "artist": "Jacopo Tintoretto",
    "stage": 1,
    "title": "米開朗基羅《晝》的素描研究",
    "year": "約1550–1555",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/340881",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/340881/771145/main-image",
    "note": "黑白粉筆在藍紙上描繪小型雕塑模型，從非原雕塑可見的角度研究縮短法、亮面及陰影；不是直接師承。"
  },
  {
    "artist": "Auguste Rodin",
    "stage": 1,
    "title": "行走的人",
    "year": "1900年前塑模，1914年前鑄造（此館藏版本）",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/198565",
    "img": "https://collectionapi.metmuseum.org/api/collection/v1/iiif/198565/1711143/main-image",
    "note": "殘缺軀幹與原為其他人物製作的雙腿組合；藝術家將動勢視為足以完成作品的條件。與本展伊麗絲對照片段雕塑。"
  },
  {
    "artist": "Lucian Freud",
    "stage": 0,
    "title": "1952年培根肖像",
    "year": "1952",
    "museum": "Francis Bacon 作品全集研究",
    "url": "https://www.francis-bacon.com/life/family-friends-sitters/lucian-freud",
    "img": "",
    "note": "基金會確認此油畫及多件素描；可由細密輪廓、長時間觀察研究佛洛伊德的早期方法。不是本展兩件素描。"
  },
  {
    "artist": "Cy Twombly",
    "stage": 0,
    "title": "無題",
    "year": "1955",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/37220",
    "img": "",
    "note": "早期素描，對照後來環線的規律、尺度與筆跡密度。"
  },
  {
    "artist": "Cy Twombly",
    "stage": 1,
    "title": "無題（黑板系列）",
    "year": "1967",
    "museum": "MOCA",
    "url": "https://www.moca.org/collection/work/untitled",
    "img": "",
    "note": "白色蠟筆環線在灰色畫布上形成反覆動作，與本展環線作品比較，不直接推定同一系列。"
  },
  {
    "artist": "Georg Baselitz",
    "stage": 1,
    "title": "埃爾克肖像之一",
    "year": "1969",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/844405",
    "img": "",
    "note": "以倒置照片為素材；本展動物及人物倒置作品由此理解題材辨識與表面形式之間的差別。"
  },
  {
    "artist": "Marlene Dumas",
    "stage": 1,
    "title": "畫家",
    "year": "1994",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/101473",
    "img": "",
    "note": "單一人物肖像與本展群像對讀，研究既有照片經色彩、輪廓、筆觸改造後的觀看方式。"
  },
  {
    "artist": "Thomas Schütte",
    "stage": 0,
    "title": "工作室一號（建築模型系列）",
    "year": "1983模型，2006年系列紀錄",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/147917",
    "img": "",
    "note": "建築模型不是單純施工草圖，可作為獨立的空間與尺度實驗。"
  },
  {
    "artist": "Thomas Schütte",
    "stage": 1,
    "title": "鋼製女子一號",
    "year": "1998",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/215028",
    "img": "",
    "note": "由陶瓷小型研究轉為大型鋼雕塑；與本展青銅女子比較材料與尺度，非同一版本。"
  },
  {
    "artist": "Thomas Schütte",
    "stage": 1,
    "title": "聯合的敵人一號",
    "year": "2011",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/174098",
    "img": "",
    "note": "早期人物模型轉為十倍以上尺度的青銅雕塑，展示模型到紀念碑的發展。"
  },
  {
    "artist": "Jeff Koons",
    "stage": 1,
    "title": "氣球狗（黃色）",
    "year": "1994–2000",
    "museum": "Whitney",
    "url": "https://whitney.org/media/1070",
    "img": "",
    "note": "本展紅色版的同系列另一色彩版本，形體保持相近，表面反射則受顏色及空間光照影響。"
  },
  {
    "artist": "Maurizio Cattelan",
    "stage": 1,
    "title": "All（回顧展裝置）",
    "year": "2011",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/exhibition/maurizio-cattelan-all",
    "img": "",
    "note": "非單一雕塑；大量作品懸吊於中庭，讓展覽本身成為作品閱讀的條件。"
  },
  {
    "artist": "Danh Vo",
    "stage": 1,
    "title": "We the People",
    "year": "2011–2016",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/audio/track/we-the-people-detail-by-danh-vo",
    "img": "",
    "note": "原尺寸自由女神像銅質部件不組裝，分散各地，讓文化物件的流通成為作品。"
  },
  {
    "artist": "Thomas Demand",
    "stage": 0,
    "title": "房間",
    "year": "1996",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/57201",
    "img": "",
    "note": "以照片為來源製作紙模型後重新拍攝；與本展紙製櫻花相比，房間是既有媒體場景的重建。"
  },
  {
    "artist": "Thomas Demand",
    "stage": 1,
    "title": "投票",
    "year": "2001",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/88108",
    "img": "",
    "note": "紙與卡紙重建既有影像，刪去人物等資訊，使攝影的真實感與人造性並存。"
  },
  {
    "artist": "Louise Bourgeois",
    "stage": 0,
    "title": "人物",
    "year": "約1948",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/63084",
    "img": "",
    "note": "早期直立人物雕塑可與本展蜘蛛、編織物比較，觀察從獨立形體走向包覆及可環繞空間。"
  },
  {
    "artist": "Louise Bourgeois",
    "stage": 0,
    "title": "形體",
    "year": "1954",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/81982",
    "img": "",
    "note": "人物系列與離開法國的親友記憶有關；狹長形體及物件間距與晚期空間雕塑形成對照。"
  }
];

careerReferences.push(...[
  {
    "artist": "Piet Mondrian",
    "stage": 1,
    "title": "灰色的樹",
    "year": "1911",
    "museum": "Kunstmuseum Den Haag",
    "url": "https://www.kunstmuseum.nl/en/collection/grey-tree",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gray_Tree_1911.jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Gray_Tree_1911.jpg",
    "note": "樹幹及枝條仍可辨認，但弧線與灰階分面共同壓縮深度。與本展1930年構圖比較，可辨認自然輪廓如何讓位給正交線與自主色面。"
  },
  {
    "artist": "Pablo Picasso",
    "stage": 0,
    "title": "盲人的餐食",
    "year": "1903",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/488596",
    "img": "",
    "imageSource": "",
    "note": "冷藍調、拉長身體及手與餐具的關係，使日常飲食具有近似宗教儀式的形式。相較本展1938年肖像，這裡仍以完整人體及物件關係組織空間。"
  },
  {
    "artist": "Pablo Picasso",
    "stage": 1,
    "title": "馬戲藝人一家",
    "year": "1905",
    "museum": "National Gallery of Art",
    "url": "https://www.nga.gov/artworks/46665-family-saltimbanques",
    "img": "",
    "imageSource": "",
    "note": "人物共處荒地，卻以姿態和間距保持分離。玫瑰色調並不意味情緒必然歡快；與藍色時期比較人物關係如何由單人向群像擴展。"
  },
  {
    "artist": "Pablo Picasso",
    "stage": 2,
    "title": "我的美人（Ma Jolie）",
    "year": "1911–1912",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79051",
    "img": "",
    "imageSource": "",
    "note": "相近褐灰色分面、文字及樂器線索，使觀者必須重建題材。這是分析立體主義的例子，和本展1938年仍可辨認的變形肖像並不屬同一階段。"
  },
  {
    "artist": "Pablo Picasso",
    "stage": 4,
    "title": "宮女（瑪麗亞・阿古斯蒂娜與小公主）",
    "year": "1957",
    "museum": "Museu Picasso Barcelona",
    "url": "https://museupicassobcn.cat/en/collection/artwork/las-meninas-maria-agustina-sarmiento-and-infanta-margarita-maria-0",
    "img": "",
    "imageSource": "",
    "note": "以委拉斯奎茲《宮女》局部人物為母題重新安排形體。比較古典畫的後期改寫與培根教宗系列，可辨認兩種不同的藝術史引用。"
  },
  {
    "artist": "Mark Rothko",
    "stage": 0,
    "title": "地鐵入口",
    "year": "1938",
    "museum": "Kate Rothko Prizel 收藏（出版資料）",
    "url": "https://aaeportal.com/?id=56327",
    "img": "",
    "imageSource": "",
    "note": "狹長柱體與人物共同界定城市空間；相較成熟色域，仍保有具象人物，但垂直結構和色面關係已可獨立觀察。"
  },
  {
    "artist": "Mark Rothko",
    "stage": 1,
    "title": "海邊緩慢的漩渦",
    "year": "1944",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79691",
    "img": "",
    "imageSource": "",
    "note": "有機輪廓與線條仍占據畫面，介於神話意象與抽象之間。與1951年本展作品對讀，觀察可辨認形態如何讓位給大面積色域。"
  },
  {
    "artist": "Mark Rothko",
    "stage": 3,
    "title": "無題（黑與灰系列）",
    "year": "1969–1970",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79611",
    "img": "",
    "imageSource": "",
    "note": "近黑與灰的色域形成不同於早期暖色作品的邊界和比例；不以暗色推定作者心理狀態。"
  },
  {
    "artist": "Louise Bourgeois",
    "stage": 1,
    "title": "小女孩（Fillette）",
    "year": "1968",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/81418",
    "img": "",
    "imageSource": "",
    "note": "以乳膠及石膏塑造懸吊的有機形態，將柔軟肉身聯想與雕塑材料結合；和晚期蜘蛛、織物研究材料與身體關係的變化。"
  },
  {
    "artist": "Andy Warhol",
    "stage": 0,
    "title": "追憶逝去的鞋",
    "year": "約1955",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/17459",
    "img": "",
    "imageSource": "",
    "note": "商業插畫中的墨線轉印使手繪線條可被複製；後來網版印刷放大了同一影像的重複與色彩變體。兩種印刷方法不可混稱。"
  },
  {
    "artist": "David Hockney",
    "stage": 0,
    "title": "更大的水花",
    "year": "1967",
    "museum": "Tate（霍克尼基金會年表）",
    "url": "https://www.thedavidhockneyfoundation.org/chronology/1967",
    "img": "",
    "imageSource": "",
    "note": "以靜止的大色面對照短暫水花，研究水的透明、反射與動態。此件應放在1960年代加州階段（原分期標題過窄，已修正）。"
  },
  {
    "artist": "Egon Schiele",
    "stage": 0,
    "title": "裝飾性背景前的花卉",
    "year": "1908",
    "museum": "Leopold Museum",
    "url": "https://onlinecollection.leopoldmuseum.org/en/object/548/",
    "img": "",
    "imageSource": "",
    "note": "方形畫幅與裝飾背景體現分離派環境，與本展1912–1913年人體輪廓及大量留白對比，觀察風格如何走向獨立。"
  },
  {
    "artist": "Gustav Klimt",
    "stage": 2,
    "title": "持扇女子",
    "year": "1917–1918",
    "museum": "私人收藏；Belvedere 展覽研究",
    "url": "https://www.belvedere.at/en/lady-fan",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gustav_Klimt_-_Dame_mit_F%C3%A4cher.jpeg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Gustav_Klimt_-_Dame_mit_F%C3%A4cher.jpeg",
    "note": "背景花鳥及裝飾圖樣融合東亞圖像興趣；和本展1897–1898年肖像比較，觀察具象人物與平面背景的關係。"
  },
  {
    "artist": "Jacopo Tintoretto",
    "stage": 0,
    "title": "聖馬可解救奴隸的奇蹟",
    "year": "1548",
    "museum": "Gallerie dell’Accademia",
    "url": "https://www.gallerieaccademia.it/opera/san-marco-libera-uno-schiavo/",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tintoretto_-_Miracle_of_the_Slave.jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Tintoretto_-_Miracle_of_the_Slave.jpg",
    "note": "俯衝的聖徒與地面人物的不同縮短方向，使敘事依賴空間動勢。相較本展樞機主教肖像，公共敘事與個人權威使用不同構圖。"
  },
  {
    "artist": "Artemisia Gentileschi",
    "stage": 0,
    "title": "蘇珊娜與長老",
    "year": "1610",
    "museum": "Schloss Weißenstein；Smarthistory 研究",
    "url": "https://smarthistory.org/artemisia-gentileschi-susanna-elders/",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Susanna_and_the_Elders_(1610)%2C_Artemisia_Gentileschi.jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Susanna_and_the_Elders_(1610)%2C_Artemisia_Gentileschi.jpg",
    "note": "身體轉向及上方人物的逼近構成敘事張力，和本展沉思人物比較肢體姿態如何傳達不同處境。"
  },
  {
    "artist": "Artemisia Gentileschi",
    "stage": 1,
    "title": "猶滴斬殺荷羅浮尼",
    "year": "約1620",
    "museum": "Uffizi",
    "url": "https://www.uffizi.it/en/artworks/judith-beheading-holofernes",
    "img": "",
    "imageSource": "",
    "note": "光線、交疊手臂及身體重量把聖經故事轉為具體行動；比較本展抹大拉馬利亞的單人構圖，不以暴力場景概括整個生涯。"
  },
  {
    "artist": "Artemisia Gentileschi",
    "stage": 2,
    "title": "蘇珊娜與長老（王室收藏版本）",
    "year": "1630年代末",
    "museum": "Royal Collection Trust",
    "url": "https://www.rct.uk/about/news-and-features/lost-artemisia-gentileschi-painting-rediscovered-in-the-royal-collection",
    "img": "",
    "imageSource": "",
    "note": "王室收藏重新歸屬的晚期作品，與1610年同題畫相隔近三十年，適合研究同一題材如何因委託及創作經驗重新安排。"
  },
  {
    "artist": "Adriaen Coorte",
    "stage": 1,
    "title": "蘆筍靜物",
    "year": "1697",
    "museum": "Rijksmuseum",
    "url": "https://www.rijksmuseum.nl/en/stories/one-hundred-masterpieces/story/still-life-asparagus",
    "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Adriaen_Coorte_-_Still-Life_with_Asparagus_-_WGA05212.jpg?width=800",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Adriaen_Coorte_-_Still-Life_with_Asparagus_-_WGA05212.jpg",
    "note": "少數物件、石台及暗背景形成簡潔構圖；蘆筍的長軸與本展瓷碗和草莓的圓形節奏形成不同方向性。"
  },
  {
    "artist": "Hiroshi Sugimoto",
    "stage": 0,
    "title": "印第安納州戈申",
    "year": "1980",
    "museum": "東京都現代美術館",
    "url": "https://mot-collection-search.jp/en/shiryo/4307/",
    "img": "",
    "imageSource": "",
    "note": "整場電影的曝光累積成明亮銀幕，將時間轉成單幅照片；與本展蠟像攝影比較，攝影真實感可源於不同製作條件。"
  },
  {
    "artist": "Hiroshi Sugimoto",
    "stage": 1,
    "title": "海景系列",
    "year": "1980年起",
    "museum": "森美術館研究展",
    "url": "https://www.mori.art.museum/en/exhibitions/stars/07/index.html",
    "img": "",
    "imageSource": "",
    "note": "海天分界置於畫面中部，節制具體地理線索，讓不同時間與地點的觀看可以互相比較。此為系列參照，非單件作品。"
  }
]);

// Additional verified museum records; link only where image permission is not established.
careerReferences.push(...[
  {
    "artist": "Piet Mondrian",
    "stage": 0,
    "title": "赫因河畔布魯克賽德風車（局部景觀，風車葉朝西）",
    "year": "約1902–1903年或更早",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/79256",
    "img": "",
    "note": "風車和低地景觀仍屬具象題材；比較1911年灰色的樹，觀察自然景觀的方向與結構如何逐漸成為獨立構圖語言。"
  },
  {
    "artist": "Francis Bacon",
    "stage": 0,
    "title": "受難像基部人物三習作",
    "year": "1944",
    "museum": "Francis Bacon 作品全集",
    "url": "https://www.francis-bacon.com/artworks/paintings/three-studies-figures-base-crucifixion",
    "img": "",
    "note": "三幅橙色背景的變形形體已顯示培根以分隔畫面、孤立形體與扭曲輪廓處理人體。1945年首次展出；與本展後期三聯畫比較，不把早期神話性形體當成特定人物肖像。"
  },
  {
    "artist": "Gerhard Richter",
    "stage": 2,
    "title": "無題（4/1/91）",
    "year": "1991",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/267361",
    "img": "",
    "note": "館方研究指出他在1980年代開始把抽象顏料擠壓於已畫有照相式圖像的畫面，令再現與抽象成為可交換的繪畫語言。這件作品可與本展蠟燭或家庭肖像對照，認識具象與抽象並行。"
  },
  {
    "artist": "David Hockney",
    "stage": 2,
    "title": "梨花公路，1986年4月11–18日，第2號",
    "year": "1986",
    "museum": "Getty Museum",
    "url": "https://www.getty.edu/art/exhibitions/hockney_birthday/index.html",
    "img": "",
    "note": "由近800張照片拼接成景觀，不依賴單一相機視點。各部分拍攝距離和視角不同，使觀看像逐步移動的過程；對照本展泳池肖像中相對固定的視角與人物間距。"
  },
  {
    "artist": "Gustav Klimt",
    "stage": 0,
    "title": "音樂寓意畫草圖（風琴演奏者）",
    "year": "1884",
    "museum": "Belvedere",
    "url": "https://www.belvedere.at/en/stories/who-was-gustav-klimt",
    "img": "",
    "note": "早期寓意人物及公共裝飾委託反映學院訓練；與1897–98年本展肖像比較，能檢視人物造型如何逐步與平面裝飾結合。"
  },
  {
    "artist": "Thomas Ruff",
    "stage": 0,
    "title": "肖像（A. Siekmann）",
    "year": "1980年代末",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/282757",
    "img": "",
    "note": "以杜塞道夫同學為拍攝對象，把貝歇的類型學與極簡藝術的系列秩序結合。對照本展裸體系列，從規格化直接拍攝發展至網路影像的放大及數位模糊。"
  },
  {
    "artist": "Adriaen Coorte",
    "stage": 0,
    "title": "懸掛葡萄、兩顆歐楂與蝴蝶的靜物",
    "year": "1687",
    "museum": "National Gallery of Art",
    "url": "https://www.nga.gov/artworks/222287-still-life-hanging-bunch-grapes-two-medlars-and-butterfly",
    "img": "",
    "note": "懸掛的葡萄與蝴蝶使物件在暗色背景中浮現；與1690年代石台上的蘆筍或本展瓷碗草莓比較，辨認不同承托方式與視覺重心。"
  },
  {
    "artist": "Francis Picabia",
    "stage": 1,
    "title": "我在記憶中再次看見親愛的烏德妮",
    "year": "1914",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/78348",
    "img": "",
    "note": "題名借用維吉爾文學典故並替換為自創名稱；抽象形式不必逐一對應物件。與本展西班牙女子比較，具象並非其創作的唯一方向。"
  },
  {
    "artist": "Sanyu",
    "stage": 0,
    "title": "巴黎人體素描研究（系列）",
    "year": "1920年代",
    "museum": "常玉作品全集生平研究",
    "url": "https://www.sanyu.org/biography.php?lang=tw",
    "img": "",
    "note": "在大茅屋畫室的裸體寫生與咖啡館紙上速寫中發展輪廓語言。此為系列研究而非已核實年代的單幅畫作。觀察線條的粗細與連續性如何與後來油畫的平面構成相接。"
  },
  {
    "artist": "Sanyu",
    "stage": 1,
    "title": "白色屈膝裸女",
    "year": "1930",
    "museum": "Christie’s 作品及展覽紀錄",
    "url": "https://www.christies.com/en/lot/lot-6497816",
    "img": "",
    "note": "作品有1930年題款，曾收錄於2001年國立歷史博物館展覽圖錄。可從屈膝姿勢及輪廓研究人體形體如何被簡化，並與本展裸女背像比較。"
  },
  {
    "artist": "Sanyu",
    "stage": 2,
    "title": "國立歷史博物館收藏作品（系列）",
    "year": "1950年代末–1960年代初",
    "museum": "常玉作品全集",
    "url": "https://www.sanyu.org/themes.php?id=1&lang=en",
    "img": "",
    "note": "1964年寄往臺灣的49件作品為重要晚期研究群。對照早期羅歇收藏，可從花卉、動物與人物的色面、尺度及留白追蹤變化；不為未具紀年作品指定精確年份。"
  },
  {
    "artist": "Georg Baselitz",
    "stage": 0,
    "title": "工人",
    "year": "1967",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/830723",
    "img": "",
    "note": "倒置語言建立前的人物畫，提供觀察戰後具象人物及表面筆觸的基準；與1969年倒置肖像和本展倒置人物比較，不把倒置視為唯一風格。"
  },
  {
    "artist": "Georg Baselitz",
    "stage": 2,
    "title": "窗中的鷹",
    "year": "1980年代",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/495270",
    "img": "",
    "note": "藝術家持續以倒置作畫而非僅改變掛畫方向。館方將此種對表面及形式結構的研究置於德國新表現主義脈絡；可和本展倒置動物比較。"
  },
  {
    "artist": "Anselm Kiefer",
    "stage": 0,
    "title": "佔領（Occupations）系列",
    "year": "1969",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/exhibitions/listings/2017/anselm-kiefer",
    "img": "",
    "note": "以攝影表演反省戰後德國對歷史的迴避。館方研究指出其具有挑戰集體失憶的語境；與本展歌劇及稻草題材比較，區分攝影中的歷史姿態與後期繪畫中的材料、文化指涉。"
  },
  {
    "artist": "Hiroshi Sugimoto",
    "stage": 2,
    "title": "安妮・博林",
    "year": "1999",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/artwork/10924",
    "img": "",
    "note": "將蠟像從博物館場景中取出，以暗背景及近似古典肖像的照明拍攝。與本展最後的晚餐同樣涉及蠟像重製，但單人肖像和群像敘事採取不同構圖。"
  },
  {
    "artist": "Thomas Struth",
    "stage": 0,
    "title": "紐約蘇荷區克羅斯比街",
    "year": "1978",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/284775",
    "img": "",
    "note": "以街道透視、建築立面及日常空間建立攝影秩序；與本展博物館攝影比較，觀看場域如何由城市轉向藝術機構。"
  },
  {
    "artist": "Thomas Struth",
    "stage": 2,
    "title": "紐約時代廣場",
    "year": "2000",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/285440",
    "img": "",
    "note": "彩色城市景觀呈現公共空間的歷史變化，與1978年黑白街景形成跨年代對照。此作位於後期研究的起點，不應當成科技設備攝影系列。"
  },
  {
    "artist": "Jeff Koons",
    "stage": 0,
    "title": "The New（新商品系列）",
    "year": "1980–1981",
    "museum": "The Met 展覽研究",
    "url": "https://www.metmuseum.org/ja/press-releases/sculptures-by-renowned-american-artist-jeff-koons-on-view-at-metropolitan-museum-april-22-2008-exhibitions",
    "img": "",
    "note": "將吸塵器置於透明展示櫃，透過陳列方式改變日常商品的身分。與本展氣球狗比較，早期直接陳列商品與後期以工業材料重製形體是兩種不同策略。"
  },
  {
    "artist": "Jeff Koons",
    "stage": 2,
    "title": "Easyfun-Ethereal 系列",
    "year": "2000–2002",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/exhibition/jeff-koons-easyfun-ethereal",
    "img": "",
    "note": "把大眾文化圖像與抽象表現、超現實的形式資源組合成複雜繪畫；提醒讀者昆斯並非只製作鏡面雕塑。"
  },
  {
    "artist": "Maurizio Cattelan",
    "stage": 0,
    "title": "無題",
    "year": "1997",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/teaching-materials/maurizio-cattelan-all/the-aesthetics-of-failure",
    "img": "",
    "note": "以古根漢的早期作品研究為起點，考察藝術家的不安全感、失敗與制度反諷如何透過物件及展示呈現，而不是把作品理解成單純玩笑。"
  },
  {
    "artist": "Danh Vo",
    "stage": 0,
    "title": "2.2.1861",
    "year": "2009年至今（持續作品）",
    "museum": "Guggenheim",
    "url": "https://www.guggenheim.org/artwork/28837",
    "img": "",
    "note": "由父親反覆手抄法國傳教士臨終前的書信並寄予收藏者；作者身分、翻寫及物件流通共同構成作品。與本展宗教雕塑片段比較，歷史可透過文本或材料重新進入當代藝術。"
  },
  {
    "artist": "Charles Ray",
    "stage": 0,
    "title": "木板作品一與二",
    "year": "1973",
    "museum": "MoMA",
    "url": "https://www.moma.org/collection/works/46150",
    "img": "",
    "note": "將自身身體與木板形成支撐和受力關係，透過攝影記錄短暫雕塑狀態。與後期本展金屬具象作品比較，區分身體作為材料及身體作為再現題材。"
  },
  {
    "artist": "Auguste Rodin",
    "stage": 0,
    "title": "青銅時代",
    "year": "1877年首次展出",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/189265",
    "img": "",
    "note": "完整人體的自然姿勢與體積處理提供羅丹早期的造型基準；再與本展伊麗絲及行走的人比較，理解其後如何把片段轉成自主雕塑。"
  },
  {
    "artist": "Lucian Freud",
    "stage": 1,
    "title": "裸男背面",
    "year": "1991–1992",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/zh/art/collection/search/486316",
    "img": "",
    "note": "厚重油彩、背部肉身及非典型姿勢使皮膚成為觀看重點；與本展培根素描比較，可以理解從線條觀察到長時間寫生的物質性。"
  },
  {
    "artist": "Master of the Magdalene Legend",
    "stage": 0,
    "title": "瑪麗亞・瑪德蓮（奧地利的瑪格麗特形象）",
    "year": "約1510–1520",
    "museum": "Alte Pinakothek；The Met 研究文章",
    "url": "https://www.metmuseum.org/essays/intentional-alterations-of-early-netherlandish-painting",
    "img": "",
    "note": "王室人物以聖徒形象被描繪，提供宗教圖像與宮廷肖像互相重疊的例子。與本展作品是否為同一物件未核實，僅作同歸名研究參照。"
  }
]);
for(const [artist,stage,title] of [["Piet Mondrian",3,"百老匯爵士樂"],["Egon Schiele",2,"穿襯衣的坐姿女子"],["Egon Schiele",2,"穿束腹與靴子的坐姿女子"],["Barnett Newman",0,"合一之一"],["Francis Picabia",2,"Aello"],["Anselm Kiefer",1,"名歌手（同題館藏）"]]){const x=externalWorks.find(y=>y.artist===artist&&y.title===title);if(x&&!careerReferences.some(y=>y.artist===artist&&y.stage===stage&&y.title===title))careerReferences.push({...x,stage});}

careerReferences.push(...[
  {
    "artist": "Jacopo Tintoretto",
    "stage": 2,
    "title": "最後的晚餐（聖喬治馬焦雷教堂）",
    "year": "1592–1594",
    "museum": "義大利文化資產目錄",
    "url": "https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0500123375",
    "img": "",
    "note": "桌面呈斜向延伸，光源、天使與侍從形成多層空間。與達文西正面、對稱的構圖相比，丁托列托以偏心透視和戲劇光線安排敘事。這是同題材比較，並非杉本博司所拍蠟像的直接原型。"
  },
  {
    "artist": "Francis Picabia",
    "stage": 0,
    "title": "松樹：聖奧諾拉島的日光效果（坎城）",
    "year": "1906",
    "museum": "MoMA 展覽導覽",
    "url": "https://www.moma.org/audio/playlist/37/594",
    "img": "",
    "note": "早期以印象派風景取得市場成功，著重日光、色彩與自然景觀。對照1914年的烏德妮，觀察藝術家如何轉向非具象構成；不能將後期所有畫作理解成逐步抽象化的單線過程。"
  },
  {
    "artist": "Cy Twombly",
    "stage": 2,
    "title": "無題（玫瑰）",
    "year": "2008",
    "museum": "Museum Brandhorst",
    "url": "https://www.museum-brandhorst.de/en/collection/untitled-roses-646/",
    "img": "",
    "note": "晚期以大型玫瑰形象及流動色彩重組筆勢，與早期環線的節奏性並讀。圖像、書寫與色彩在晚期仍彼此交織，而非放棄抽象後回歸傳統植物畫。"
  },
  {
    "artist": "Anselm Kiefer",
    "stage": 2,
    "title": "讓千花盛開",
    "year": "2000",
    "museum": "The Met",
    "url": "https://www.metmuseum.org/art/collection/search/492318",
    "img": "",
    "note": "以毛澤東雕像與磚牆影像重疊形成大型攝影拼貼。可與本展里希特的毛澤東肖像比較政治圖像的再製及歷史記憶；兩位藝術家處理材料、媒介和政治歷史的方式並不相同。"
  },
  {
    "artist": "Marlene Dumas",
    "stage": 0,
    "title": "夜行生物的眼睛（展覽）",
    "year": "1985",
    "museum": "藝術家官方檔案",
    "url": "https://www.marlenedumas.nl/the-eyes-of-the-night-creatures/",
    "img": "",
    "note": "以早期大型肖像作品為中心的個展；藝術家生平資料記錄其對電影特寫的興趣。與本展年輕男孩們對讀，觀察臉部尺度、剪裁與顏料如何改變觀看距離。此條目是展覽研究，不是一件同名畫作。"
  }
]);

// Correct dated museum records and distinguish research groups from single works.
for(const x of careerReferences){if(x.artist==="Thomas Ruff"&&x.title==="肖像（A. Siekmann）")x.year="1987";if(x.artist==="Sanyu"&&x.title.includes("系列"))x.kind="系列研究";if(x.title.includes("（展覽）")||x.title.includes("（回顧展裝置）"))x.kind="展覽研究";if(x.title.includes("（系列）")||x.title.includes("系列"))x.kind=x.kind||"系列研究";}

// Exhibition-specific editorial comparison metadata; existing anchors 1–7 preserved.
[["宗教、身分與觀看","三幅權威肖像的原型、改寫及策展並置。",[[40,41,"velazquez"],["velazquez"],[40],[41],[]]],["色彩、線條與形體","蒙德里安、紐曼與羅斯科對抽象形式的不同理解。",[[10,3,5],[],[]]],["色彩、線條與形體","席勒與常玉以不同線條、色彩和留白組織人體。",[[9,6],[8],[]]],["影像與媒材","明星自我形象、蠟像攝影與博物館觀看。",[[23,25,34],["leonardo","durer"],[]]],["身體、材料與空間","布爾喬亞的材料記憶與里希特的家庭影像。",[[27,44],[28],[]]],["宗教、身分與觀看","兩幅雙人肖像中的視線、家具和水面。",[[43,42],[],[]]],["身體、材料與空間","油畫、金屬雕塑及紙模型攝影如何保存短暫形態。",[[49,47,45],[],[]]]].forEach(([category,deck,visuals],i)=>Object.assign(deepComparisons[i],{category,deck,visuals}));
deepComparisons.push(...[
  {
    "ids": [
      7,
      25
    ],
    "category": "宗教、身分與觀看",
    "title": "同一信仰如何變成不同的觀看空間？受難畫與最後的晚餐",
    "deck": "垂直敘事、長桌秩序與攝影的再現層次。",
    "sections": [
      [
        "垂直軸與水平長桌",
        "奧斯特薩寧以十字架將視線提升到基督，再由地面人群展開局部事件；遠景與前景的尺度差形成敘事張力。杉本博司的晚餐長桌則組織橫向的群像，以門徒的分組與手勢指向中央。兩者都是宗教圖像，但畫面空間承擔不同的故事結構。"
      ],
      [
        "從宗教原畫到攝影",
        "杉本並非拍攝達文西壁畫，而是拍攝依壁畫製成的蠟像。壁畫的透視構圖經過立體再製，再由攝影固定為平面影像；相較於奧斯特薩寧以顏料描繪受難場景，杉本讓圖像如何被再製成為觀看問題。"
      ],
      [
        "比較結論",
        "宗教題材並不等同於相同媒材或觀看目的。前者透過敘事空間組織信仰事件，後者使古典宗教圖像的傳播與再現本身受到檢視。"
      ]
    ],
    "visuals": [
      [
        7,
        25
      ],
      [
        "leonardo"
      ],
      []
    ]
  },
  {
    "ids": [
      23,
      24,
      26
    ],
    "category": "影像與媒材",
    "title": "沃荷的三幅自畫像：同一形象如何因色彩而改變？",
    "deck": "固定構圖，對照白、黃、綠色的印刷版本。",
    "sections": [
      [
        "固定形象，改變色彩",
        "將三個版本放在一起，髮型、五官和面孔方向是辨識的共同條件。背景與面部的色差改變輪廓顯著性；因此比較應先固定構圖，再觀察色相與明度，不要將不同色相直接對應特定情緒。"
      ],
      [
        "複製並非完全相同",
        "網版印刷能反覆使用影像，但色彩、顏料覆蓋和實際印刷細節仍有變化。此處的自畫像不是三次獨立寫生，而是將藝術家的面孔變成可重複處理的公共形象。各版本實際工序仍須以作品媒材資料確認。"
      ],
      [
        "比較結論",
        "一個人的身分可以在圖像重複中被強化，同時因人工色彩而與日常膚色分離。沃荷的比較重點是媒體圖像及製作方式，而不是從色彩猜測藝術家的心理。"
      ]
    ],
    "visuals": [
      [
        23,
        24,
        26
      ],
      [],
      []
    ]
  },
  {
    "ids": [
      27,
      47
    ],
    "category": "身體、材料與空間",
    "title": "蜘蛛與氣球狗：雕塑如何把觀眾帶進作品？",
    "deck": "開放骨架與反射表面的兩種空間策略。",
    "sections": [
      [
        "負空間與封閉體量",
        "布爾喬亞蜘蛛以腿的落點包圍空間，腿間的空隙和陰影與實體同樣重要。昆斯的氣球狗則依靠連續、封閉的外殼塑造熟悉形象；鏡面使周遭環境出現在雕塑上。"
      ],
      [
        "從不同角度觀看",
        "繞行蜘蛛時，腿與軀體的重疊會改變；繞行氣球狗時，表面映出的觀者及展場位置也隨之改變。前者由結構和負空間組織觀者位置，後者由曲面反射組織視覺經驗，兩者都不能只從單一照片理解。"
      ],
      [
        "比較結論",
        "雕塑不僅是物件的造型，也建立觀看者與展場的空間關係。蜘蛛的記憶與庇護聯想、氣球狗的商品與短暫形象，仍須放回各自的創作脈絡。"
      ]
    ],
    "visuals": [
      [
        27,
        47
      ],
      [],
      []
    ]
  },
  {
    "ids": [
      7,
      3,
      2
    ],
    "category": "宗教、身分與觀看",
    "title": "崇高的三種形式：受難、抽象色帶與兩支蠟燭",
    "deck": "本展第二導覽點：同一垂直形式如何承擔不同意義。",
    "sections": [
      [
        "受難圖中的事件與世界",
        "十字架形成垂直主軸，人群的哀悼集中於前景；遠處平靜的地景與眼前死亡形成反差。館方將這種落差與人面對超出理解的事物時的震懾相連。"
      ],
      [
        "色帶如何脫離宗教敘事",
        "紐曼的《白焰之一》將畫幅化為大片海藍色及寬窄不同的直立色帶。這些色帶不是人物或十字架的替代圖示，而是在整幅畫的比例和色彩關係中建立尺度。"
      ],
      [
        "日常物件重新帶回時間",
        "里希特的兩支蠟燭保留垂直形式，卻再度讓觀者辨認日常物。柔化邊界以及現實火焰與畫中固定圖像的差別，使短暫與持續成為可討論的題意。"
      ],
      [
        "比較結論",
        "三件作品都能從垂直構造切入，但分別以信仰敘事、抽象形式、日常物的影像再現處理崇高與時間。這是館方建立的比較，不是三位畫家的師承。"
      ]
    ],
    "visuals": [
      [
        7
      ],
      [
        3
      ],
      [
        2
      ],
      []
    ]
  },
  {
    "ids": [
      5,
      4
    ],
    "category": "色彩、線條與形體",
    "title": "羅斯科1951–1955：色域邊界與比例的變化",
    "deck": "同一畫家的兩件本展作品，從色面積、邊緣及明度比較。",
    "sections": [
      [
        "1951年的色域比例",
        "第7號以上下色面及不同面積建立畫面重量。注意中央區域與上下窄區如何相互制約，而不只辨認各塊色彩名稱。"
      ],
      [
        "1955年的色面交界",
        "無題作品的色面交界呈現不同的柔化程度；局部色彩過渡與底色也參與視覺空間。兩幅作品的差異應在相同觀看條件下觀察，不能單憑展場照片精確量測顏料。"
      ],
      [
        "比較結論",
        "這是1951和1955兩件具體作品的對照，不代表羅斯科所有畫作都沿單一方向演變。比較面積比例、明度與邊緣，比賦予顏色固定的情緒意義更有解釋力。"
      ]
    ],
    "visuals": [
      [
        5,
        4
      ],
      [],
      []
    ]
  },
  {
    "ids": [
      10,
      8,
      9
    ],
    "category": "色彩、線條與形體",
    "title": "直角與人體折線：蒙德里安和席勒的比例",
    "deck": "本展第四導覽點：簡化形式不等於相同的抽象方法。",
    "sections": [
      [
        "不對稱矩形與關節折角",
        "蒙德里安讓正交線與不等面積色塊建立平衡；席勒以關節位置、輪廓轉折及姿勢安排人體。兩者都依賴線與比例，前者不以人體辨識為目的，後者則保留身體作為構圖條件。"
      ],
      [
        "衣服與局部色彩的功能",
        "席勒兩件作品中的藍色分別形成包裹身體的大色面及局部視覺提示。蒙德里安的原色區域不再負責指示衣服或其他物件。顏色和輪廓的分工因此有所不同。"
      ],
      [
        "比較結論",
        "幾何結構和具象輪廓可以具有相似的比例問題，卻不代表兩位藝術家存在直接影響。透過本展的並置，能更清楚理解形式在各自創作中的任務。"
      ]
    ],
    "visuals": [
      [
        10,
        8
      ],
      [
        9
      ],
      []
    ]
  },
  {
    "ids": [
      31,
      29,
      30
    ],
    "category": "宗教、身分與觀看",
    "title": "神聖形象的移置：宗教畫、運輸架與殘缺雕像",
    "deck": "本展第九導覽點：信仰圖像的形式、材料與展示條件。",
    "sections": [
      [
        "完整宗教人物的描繪",
        "簡提列斯基透過光影、身體和姿勢安排抹大拉馬利亞的沉思。宗教意義由人物、物件與構圖共同承擔，畫中形體具有連續的敘事與觀看中心。"
      ],
      [
        "支架和殘缺如何改變觀看",
        "卡特蘭使運輸和展示結構成為觀察對象；傅丹則讓宗教雕像的片段在新的材料與展示脈絡中出現。應辨認這是物件與制度的重新安排，而不是把兩位藝術家的方法視為相同。"
      ],
      [
        "比較結論",
        "從完整畫中人物到移置物件，宗教圖像的意義不再只由題材決定。材質、物件歷史、陳列位置及觀者與它的距離同樣值得分析。"
      ]
    ],
    "visuals": [
      [
        31
      ],
      [
        29,
        30
      ],
      []
    ]
  },
  {
    "ids": [
      33,
      34
    ],
    "category": "宗教、身分與觀看",
    "title": "誰在觀看誰？女先知肖像、杜勒與施特魯斯",
    "deck": "本展第十導覽點：低頭讀書、正面凝視與攝影中的觀者。",
    "sections": [
      [
        "沒有回望觀者的貴婦",
        "布魯日畫派的貴婦以古代女先知形象讀書；依館方導覽，書籍是奧古斯丁《上帝之城》。珠寶和服飾建立貴族身分，低垂視線則讓觀者無法與她直接對望。"
      ],
      [
        "杜勒原畫與攝影者的視線",
        "杜勒1500年自畫像採正面姿態，借用宗教聖像的觀看格式。施特魯斯將站在原畫前的自己納入2000年照片；原畫中的視線、畫前的攝影家和觀看照片的讀者因此形成不同位置。"
      ],
      [
        "比較結論",
        "兩件展品的關係來自策展並置，而不是兩位相隔數世紀的作者有師承。它們分別使觀者面對不回望的對象，以及彷彿回望觀者的肖像。"
      ]
    ],
    "visuals": [
      [
        33
      ],
      [
        34,
        "durer"
      ],
      []
    ]
  },
  {
    "ids": [
      57,
      58,
      59
    ],
    "category": "身體、材料與空間",
    "title": "風景的三種形式：倒置、歷史材料與屏風",
    "deck": "本展第十八導覽點：自然如何被方向、材料及平面節奏重新組織。",
    "sections": [
      [
        "巴塞利茲：方向改變辨識",
        "奔跑的獵犬與地景仍有可辨認的姿態，但倒置延後對題材的辨識。應比較天空、地面與動物的位置如何轉化為繪畫的比例和筆勢問題，而不把倒置理解為單純掛畫錯誤。"
      ],
      [
        "基弗：材料引入歷史",
        "深色顏料與突出的金色麥稈營造不確定的風景。《名歌手》的題名指向華格納歌劇及其德國文化歷史；自然形態、實體材料與文化記憶共同參與觀看。"
      ],
      [
        "常玉：屏風上的連續平面",
        "荷塘延伸於六扇屏風，白鶴提供辨認空間的線索，荷葉及背景規律筆觸則強化表面節奏。畫面的連續性來自橫向排列，而不依賴明確的單點透視。"
      ],
      [
        "比較結論",
        "三件作品的關係是策展對照：方向、材料、平面節奏分別重新建構自然。它們並不形成藝術史上由常玉到基弗的單線發展。"
      ]
    ],
    "visuals": [
      [
        57
      ],
      [
        58
      ],
      [
        59
      ],
      []
    ]
  }
]);

for(const [artist,title,file] of [["Adriaen Coorte","懸掛葡萄、兩顆歐楂與蝴蝶的靜物","Adriaen Coorte - Still Life with a Hanging Bunch of Grapes, Two Medlars, and a Butterfly - 2020.16.1 - National Gallery of Art.jpg"],["Artemisia Gentileschi","猶滴斬殺荷羅浮尼","Artemisia Gentileschi - Giuditta decapita Oloferne - Google Art Project.jpg"],["Jacopo Tintoretto","最後的晚餐（聖喬治馬焦雷教堂）","Tintoretto, Jacopo - Ultima cena - San Giorgio Maggiore.jpg"]]){const x=careerReferences.find(y=>y.artist===artist&&y.title===title);if(x){x.img="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(file.replaceAll(" ","_"))+"?width=900";x.imageSource="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"));x.imageLicense="Public Domain";}}
