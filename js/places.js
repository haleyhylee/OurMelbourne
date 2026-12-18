// OurMelbourne: 장소 데이터
// 장소 한 줄 = [id, 종류, 그림, 이름(한국어), 영어 이름, 위도, 경도, 주소, 설명(한국어), 태그]
// 같이 손볼 것: EN_DESC(영어 설명) · PLACE_PHOTOS(썸네일) · MANUAL_HOURS(영업시간) · CUISINE_IDS(음식 종류) · PLACE_NOTICES(빨간 안내) · RETIRED_PLACES(폐업)

// ---- 영어 소개 / 팁 / 태그 ----
const EN_DESC = {
  100002: "A West Melbourne patisserie famous for its financiers, baked fresh in many flavours alongside cakes and good coffee.",
  100003: "A cute little Vietnamese-style coffee spot on Victoria Street. Try the 'Magic', their signature coffee.",
  100004: "A bright, airy roastery in North Melbourne. Known for its Tiger Balm coffee and house-roasted beans.",
  100005: "A Korean-style micro roastery and bakery in Collingwood with a striking, stylish interior.",
  100006: "A Japanese-inspired cafe in West Melbourne serving onigiri with specialty coffee.",
  100007: "A sleek specialty coffee bar near Queen Victoria Market, loved for its latte art.",
  100008: "A Korean dessert cafe near Queen Victoria Market with pretty, Instagram-worthy sweets.",
  100009: "A tiny cafe tucked in a red-brick laneway off Little La Trobe Street, famous for its icy 'dirty' coffee.",
  100010: "A small A'Beckett Street cafe for green tea lovers, with matcha drinks done well.",
  100011: "An American roadhouse-style barbecue joint in Port Melbourne with slow-smoked meats. Expect a queue at lunch.",
  100014: "A Penang-style hawker stall on Hardware Lane. Come for a rich curry laksa or smoky char koay teow.",
  100015: "A tiny Korean fried chicken joint in West Melbourne run by an ex-Vue du Monde chef. Try the Smoky Lemon and Lemon Pepper.",
  100012: "A lively Thai restaurant in QV's Artemis Lane with street-food favourites under fairy lights.",
  1: "Melbourne's landmark library, home to the breathtaking octagonal domed La Trobe Reading Room. The lawn out front is a lovely spot for a coffee break.",
  2: "The bakery the New York Times called home to 'the finest croissant in the world'. Expect crisp, beautifully laminated layers.",
  3: "The Southern Hemisphere's largest open-air market, running for over 140 years. Great for bakeries, local produce and handmade souvenirs.",
  4: "Melbourne's iconic station with its yellow facade and green dome. Famous for 'Meet under the clocks' at the main entrance.",
  5: "A buzzing modern Thai restaurant on Flinders Lane. Punchy Southeast Asian fusion under pink neon.",
  6: "A tiny fresh-pasta spot on Little Bourke Street. Known for handmade pasta made daily and its 'Tipomisu' dessert.",
  7: "The city's central square, made of distinctive angular buildings. Events and performances happen here often.",
  8: "Melbourne's most famous street-art lane, covered wall to wall in graffiti that changes constantly.",
  9: "Melbourne's coffee lane, lined on both sides with café tables.",
  10: "A gorgeous 1890s shopping arcade with mosaic floors and a glass ceiling.",
  11: "Australia's oldest arcade, watched over by the giant clock figures Gog & Magog.",
  12: "A pedestrian shopping street with trams gliding through, full of department stores and buskers.",
  13: "A Gothic cathedral opposite Flinders Street Station with beautiful stained glass inside.",
  14: "A grand Gothic cathedral built from bluestone. Its spires can be seen from afar.",
  15: "Australia's largest gallery, famous for its water-wall entrance and stained-glass ceiling.",
  16: "Botanic gardens next to the city with wide lawns and a lake. Perfect for a picnic.",
  17: "A war memorial with a top balcony that gives you the whole city skyline.",
  18: "A natural history and culture museum with everything from dinosaur fossils to an indoor forest.",
  19: "A UNESCO World Heritage building in the Carlton Gardens. The fountain gardens out front are lovely.",
  20: "Old-world gardens with Captain Cook's Cottage and a conservatory.",
  21: "Parliament with its grand steps. Free tours run on weekdays.",
  22: "One of the oldest Chinatowns in the Western world, lined with red gates and great food.",
  23: "A giant stadium holding 100,000 people. The atmosphere at cricket and AFL games is unreal.",
  24: "The 88th-floor observation deck of Eureka Tower. The glass cube 'The Edge' is a thrill.",
  25: "A riverside walk along the Yarra. At night, fire columns light up outside Crown.",
  26: "A performing arts centre crowned by an Eiffel-like spire. Catch musicals and ballet here.",
  27: "A rolling park on the banks of the Yarra that hosts plenty of festivals.",
  28: "A riverside aquarium where you can see penguins and sharks.",
  29: "The 19th-century gaol where Ned Kelly was held. Spooky night tours available.",
  30: "A lane named after AC/DC, with rock-and-roll street art and bars.",
  31: "A narrow lane joining Degraves St, packed with tiny cafés and graffiti.",
  32: "The town hall with its clock tower, also a venue for the Comedy Festival.",
  33: "A beach you can reach by tram. Sunsets here are the best.",
  34: "A pier where you can spot little penguins at dusk.",
  35: "A 100+ year-old amusement park famous for its giant smiling-face entrance.",
  36: "Rows of colourful little bathing boxes along the beach.",
  37: "Fitzroy's hip strip of vintage shops, bars and cafés.",
  38: "A market loved by locals, known for its scallop dishes and dim sum.",
  39: "A lake with a roughly 5km loop that doubles as the F1 Grand Prix circuit.",
  40: "A campus with charming old stone buildings and gardens.",
  41: "Melbourne's Little Italy, lined with pasta joints and gelato shops.",
  42: "An indoor market full of quality produce and delis.",
  43: "The bridge linking Flinders Street Station and Southbank. A great spot for river and city night views.",
  44: "A quiet park on the city's west side, great for a post-lunch stroll.",
  45: "A zoo opened in 1862. The elephant and gorilla areas are favourites.",
  46: "A museum in the old Customs House telling the story of migration to Australia.",
  47: "A shopping centre with an old shot tower under a glass cone.",
  48: "A former convent turned arts precinct, with markets and exhibitions.",
  49: "A red-brick lane lined with restaurants and outdoor tables.",
  50: "A cosy city library on Flinders Lane, with a café on the ground floor.",
  51: "An eco-friendly timber library overlooking the harbour.",
  52: "The University of Melbourne's main library, which sometimes hosts rare book exhibitions.",
  53: "A bright, tidy neighbourhood library just off Lygon Street.",
  54: "A tiny standing coffee bar with no chairs.",
  55: "A specialty roastery inside Queen Victoria Market.",
  56: "A little café with chairs hanging from the ceiling. There's always a queue.",
  57: "A Degraves Street institution where you can soak up the laneway vibe.",
  58: "A café known for French-inspired brunch. Expect a weekend wait.",
  59: "A spacious roastery café in a converted warehouse.",
  60: "A popular Collingwood brunch spot famous for its ricotta hotcakes.",
  61: "A roastery cafe on the corner of Westgarth Street, with a wide range of coffee options.",
  62: "A café in a high-ceilinged former power station. The space is stunning.",
  63: "A brunch café known for its beautiful plating.",
  64: "A Richmond brunch café famous for its blueberry hotcakes.",
  65: "A North Melbourne café in a converted old auction house.",
  66: "An Italian espresso bar running since 1954. Retro through and through.",
  67: "A classic tea room since 1892, famous for its window display of cakes. It moved from the Block Arcade to a heritage building on Bourke Street.",
  68: "A small roastery on Flinders Lane, perfect for takeaway.",
  69: "A roastery café in a South Melbourne laneway warehouse.",
  70: "A laneway café known for its bagels.",
  71: "A laneway café in a former carpentry workshop.",
  72: "A cosy coffee bar in a little lane next to Pellegrini's.",
  73: "A Brunswick roastery with a striking all-black interior.",
  74: "A rich hot chocolate specialist, for when you want chocolate instead of coffee.",
  75: "A South Yarra laneway bakery. The doughnuts and bread sell out early.",
  76: "A plant-based brunch café hidden down a lane.",
  77: "A popular gelato shop on Degraves Street. The Nutella tap is legendary.",
  78: "A gelato shop with unusual flavours that change every week.",
  79: "A huge café packed with cakes and Italian desserts.",
  80: "A city specialty coffee bar, handy for a break while shopping.",
  81: "A Collingwood coffee spot locals visit every day.",
  82: "A brunch café in an old telephone exchange building.",
  83: "A doughnut van that's been outside the market since 1950. Famous for hot jam doughnuts.",
  84: "Melbourne's finest Cantonese restaurant, known for Peking duck.",
  85: "A Spanish tapas bar at the entrance of Hosier Lane.",
  86: "An Asian fusion restaurant whose signature is the lobster roll.",
  87: "A classic Melbourne Italian institution since 1928, with a Dining Room, Café Florentino and a Cellar Bar.",
  88: "A rich tonkotsu ramen shop. The queue is always long.",
  89: "A 24-hour ramen shop, perfect late at night.",
  90: "A tiny dumpling shop inside an arcade, known for its fish dumplings.",
  91: "A Chinatown dumpling house famous for xiao long bao.",
  92: "An elegant restaurant and bar in a 1920s building.",
  93: "A wine bar loved for wood-fired cooking and natural wine.",
  94: "A stylish all-day dining spot open from breakfast to dinner.",
  95: "A cosy bar serving Portuguese and Spanish-style tapas.",
  96: "A modern Indian restaurant tucked down a laneway.",
  97: "A basement restaurant blending French and Vietnamese cooking.",
  98: "A neon-lit pan-Asian restaurant, great for groups.",
  99: "Mexican street food and great margaritas.",
  100: "A Greek street food spot with plants hanging from the ceiling.",
  101: "A stylish three-level Japanese and sushi restaurant.",
  145: "A souvlaki bar from the Stalactites family, right by Flinders Street Station. Perfect for a late-night wrap on the go.",
  146: "A Korean pub for bossam, jokbal and jjaengban noodles. Open until 2am, perfect after a late finish.",
  147: "A cosy Korean spot near Caulfield Station and Monash. Great for a filling home-style meal.",
  148: "Milky pork gukbap and sundae. Just the thing when you need a hot bowl of soup on a cold day.",
  149: "A casual Korean and Japanese eatery with everything from street snacks to rice bowls.",
  150: "An upstairs Korean pub on La Trobe St. Spicy boneless chicken feet, gamjatang and monkfish with soju.",
  151: "A Korean pub from Sydney, known for brisket jjamppong and seafood pancakes. Open until 1am.",
  152: "A Korean BBQ buffet in Docklands. Grab as much meat and banchan as you like, great for groups.",
  153: "Charcoal Korean BBQ in the heart of Chinatown, grilling from lunch until 10pm.",
  154: "A cosy Korean restaurant in Kew. The charcoal bulgogi bibimbap is the signature.",
  155: "Paik Jong-won's Korean BBQ chain. Thin-sliced beef brisket and doenjang jjigae are the classics.",
  102: "The Thai noodle shop that made its name in a car park, now in the bigger Tivoli Arcade. Boat noodles are the signature.",
  103: "A neighbourhood burger joint running since 1939.",
  104: "A warm, old-school Italian restaurant on Lygon Street.",
  105: "An authentic Neapolitan pizzeria with a mozzarella bar.",
  106: "Neapolitan pizza from a world pizza championship–winning chef.",
  107: "A renowned fine-dining restaurant serving tasting menus of Australian produce.",
  108: "Fine dining with a view on level 55 of the Rialto.",
  109: "A lively modern Japanese izakaya.",
  110: "A grill restaurant known for its dry-aged steaks.",
  111: "A 24-hour souvlaki institution in the Greek precinct.",
  112: "Generous, cheap dumplings and noodles.",
  113: "The rooftop bar on Curtin House. There's a rooftop cinema in summer.",
  114: "A dessert café on La Trobe Street. Great for pretty cakes and a drink.",
  115: "The famous pho house from Hanoi, known for its rich broth topped with stir-fried beef.",
  116: "A second-floor matcha house serving stone-milled matcha. The matcha lattes and desserts are popular.",
  117: "A neighbourhood bakery in North Melbourne. Lovely sourdough and fresh pastries.",
  118: "A Malaysian restaurant where you can watch roti being made through the window. Expect a queue.",
  119: "A big Japanese food hall with several vendors. Half the fun is choosing.",
  120: "A Malaysian kopitiam near Chinatown. Pair a kopi with kaya toast.",
  121: "A pho shop on Lonsdale St in the CBD. Rich, northern-style broth right in the city.",
  122: "A café tucked inside 80 Collins. Waffles, brunch and even daytime cocktails.",
  123: "A world-famous coastal drive along the cliffs. The Twelve Apostles at the far end are the highlight.",
  124: "Wide gardens surrounding the Royal Exhibition Building, with fountains and tree-lined paths.",
  125: "An island famous for the Penguin Parade, where little penguins waddle in from the sea at dusk.",
  126: "A 100+ year-old steam train puffing through the Dandenong forest. Sit on the window ledge, legs out.",
  127: "Natural thermal springs on the Mornington Peninsula, with more than 30 open-air pools.",
  128: "Rock cliffs rising out of emerald water. Popular for cliff jumping and sunsets.",
  129: "A park under the West Gate Bridge. In summer, its salt lake turns pink.",
  130: "A small hilltop lookout in Elwood with the city skyline across the bay.",
  131: "The Australian art gallery at Federation Square, with an outstanding First Nations collection.",
  132: "The museum of screen culture: film, games and TV, with lots of hands-on exhibits.",
  133: "An escape room venue with several themed rooms. Great with a group of friends.",
  141: "A laneway open-air bar with a palm tree and red umbrellas. Great for day drinks or Friday nights.",
  142: "A live music bar under a ceiling full of tiny lights, with jazz and soul nights.",
  143: "The ornate domed hall of a former bank. A huge Christmas tree goes up here every December.",
  144: "A grand 1870s Italianate mansion with sweeping gardens, a little further afield. Lovely at sunset.",
  134: "The big new city library beside Queen Victoria Market, with lots of seats under floor-to-ceiling windows.",
  135: "A cosy neighbourhood library on Errol Street, good for quiet study.",
  136: "A little book-swap shelf inside Melbourne Central. Leave a book, take a book.",
  137: "The lawn in front of the State Library, full of people resting on the steps or reading.",
  138: "A quiet neighbourhood library near Fitzroy Gardens.",
  139: "Melbourne's oldest subscription library, opened in 1839, with a lovely classic feel.",
  140: "A 'third place' that's part café, part co-working space. Order a coffee and open your laptop — no membership needed for the café."
};

const EN_TIP = {
  1: "Head up to the balconies on levels 4–6 for a perfectly symmetrical view of the dome.",
  2: "Try the almond croissant with a flat white.",
  3: "Don't miss the hot jam doughnuts from the American Doughnut Kitchen.",
  4: "The night view from Princes Bridge at sunset is beautiful.",
  5: "At peak times, wait for your table at the GoGo Bar downstairs.",
  6: "Squid ink tagliolini and duck ragu gnocchi are the favourites."
};

// 두 카테고리에 같이 속하는 장소 (기본 카테고리 + 여기 적은 것)
const ALSO_CATS = { 114: ["library"], 140: ["library"], 3: ["shop"], 10: ["shop"], 11: ["shop"], 38: ["shop"], 42: ["shop"], 12: ["attraction"], 47: ["attraction"] };

// 장소마다 그 장소에 맞는 그림
const PLACE_ART = { 97: "codaScallop", 100: "pitaWrap", 145: "pitaWrap", 82: "operator25", 75: "pancakeCream", 58: "croqueMadame", 68: "dukesSign", 70: "rosettaCup", 63: "blackBurger", 77: "pidapipo", 83: "donutVan", 131: "ianPotter", 120: "kayaToast", 117: "sourdough", 100000: "foremostCoffee", 100001: "convoy", 100002: "flourFinancier", 100003: "phinMagic", 100004: "toneTiger", 100005: "secondipity", 100006: "onigiriCoffee", 100007: "latteArt", 100008: "bottariBundle", 100009: "regularsLane", 100010: "okoMatcha", 100011: "bbqTray", 100012: "thaiTown", 100014: "laksaBowl", 100015: "bandakChicken",
  50: "cityLib", 52: "baillieu", 53: "kathleenSyme", 134: "narrmLib", 135: "northMelbLib", 136: "littleLib", 137: "libForecourt", 138: "eastMelbLib", 139: "athenaeum",
  1: "stateLibrary", 2: "lune", 3: "market", 4: "flinders", 5: "padThai", 6: "pasta",
  7: "fedSquare", 8: "hosierLane", 9: "cafeTable", 10: "blockArcade", 11: "royalArcade", 12: "shoppingBag",
  13: "stPauls", 14: "stPatricks", 15: "ngv", 16: "rotunda", 17: "shrine", 18: "dinosaur",
  19: "exhibition", 20: "fitzroyGardens", 21: "parliament", 22: "chinaGate", 23: "stadiumBig", 24: "tower",
  25: "southbankPromenade", 26: "artsSpire", 27: "kite", 28: "fish", 29: "gaol", 30: "guitar",
  31: "centrePlace", 32: "townHall", 33: "beach", 34: "penguin", 35: "lunaFace", 36: "bathingBoxes",
  37: "brunswickSt", 38: "scallop", 39: "swan", 40: "gradCap", 41: "vespa", 42: "veggieBasket",
  43: "yarraBridge", 44: "flagstaff", 45: "elephant", 46: "suitcase", 47: "shotTower", 48: "convent", 49: "hardwareLane",
  51: "bookBoat",
  54: "takeaway", 55: "toteBag", 56: "babaBudan", 57: "espresso", 59: "sevenSeedsBag",
  60: "proudMary", 61: "pourOver", 62: "avoToast", 64: "topPaddock", 65: "auctionRooms",
  66: "espresso", 67: "hopetoun", 69: "stAliBag", 71: "jadeCup",
  72: "espresso", 73: "codeBlack", 74: "hotChoc", 76: "avoToast", 
  78: "gelato", 79: "brunetti", 80: "pourOver", 81: "takeaway", 
  84: "duck", 85: "paella", 86: "lobsterRoll", 87: "pasta", 88: "ramen", 89: "ramen",
  90: "shandongMama", 91: "xlb", 92: "cocktail", 93: "wine", 94: "cumulus", 95: "wine",
  96: "curry", 98: "lucyLiu", 99: "taco", 101: "sushi",
  102: "noodleBowl", 103: "burger", 104: "pasta", 105: "pizza", 106: "gradi", 107: "attica",
  108: "vueDeMonde", 109: "sushi", 110: "steak", 111: "souvlaki", 112: "dumpling", 113: "cocktail", 114: "melonBingsu"
};

// 같은 그림을 쓰는 장소는 색 조합을 따로 줘요 (원래 색 → 새 색)
const PLACE_COLORS = {
  // 커피잔
  65: { "#C98A4B": "#86A894", "#E9C894": "#C9DCC8" },
  73: { "#C98A4B": "#2B2826", "#E9C894": "#55504C", "#F3E0C2": "#3E3A36", "#DCC7A6": "#2B2826", "#6B4A35": "#B98B5C" }, // Code Black
  // 원두 봉투
  // 테이크아웃 컵
  68: { "#4A3B32": "#C9504B", "#5C4A3E": "#B04440", "#C98A4B": "#E2C08A" },
  81: { "#4A3B32": "#C9504B", "#5C4A3E": "#B04440", "#C98A4B": "#F2C94C" },
  // 에스프레소
  66: { "#C9504B": "#4E7C5A" },
  72: { "#C9504B": "#E9B44C" },
  74: { "#6FA39C": "#D98A5F", "#8FC0B8": "#EBB08C", "#5E8F8A": "#B86F48" },
  120: { "#C9504B": "#E9B44C" },
  // 핫케이크 / 와플
  64: { "#5A6FA8": "#C9504B", "#6A7FB8": "#D9655F", "#F7D488": "#F7C9C0" },
  122: { "#E3A04E": "#D9A15E", "#EBB062": "#E3AE6A", "#F7D488": "#7A4B32", "#5A6FA8": "#F2C94C", "#6A7FB8": "#F7DE87" },
  // 국수 그릇
  102: { "#E26D4F": "#9E3B4A", "#C2553B": "#83303D", "#F5E0B8": "#F2C08A" },
  115: { "#E26D4F": "#E0A44A", "#C2553B": "#C48A35", "#F5E0B8": "#F3E3C2" },
  121: { "#E26D4F": "#E9B44C", "#C2553B": "#D49E35" },
  // 만두 찜기
  98: { "#D9B57A": "#3E3A36", "#C49A5E": "#2B2826", "#FBF1DE": "#FBE0E4", "#FFF8EA": "#FDECEF" },
  112: { "#D9B57A": "#C9504B", "#C49A5E": "#A83F3B" },
  // 초밥
  109: { "#B98B5C": "#3E3A36", "#A07548": "#2B2826", "#F08C6A": "#F2C94C" },
  119: { "#B98B5C": "#C9504B", "#A07548": "#A83F3B", "#F7C9C0": "#F08C6A" },
  // 파인다이닝 접시
  107: { "#C9B07A": "#B9C3C6", "#E2CE9F": "#DDE3E5", "#A88E5A": "#8E9AA0", "#B39B66": "#9DA8AD" },
  108: { "#C9B07A": "#3E3A36", "#E2CE9F": "#6A6460", "#A88E5A": "#2B2826", "#B39B66": "#2B2826" },
  // 커리
  5: { "#E39C3E": "#A8C46A", "#EEE4D0": "#F7D0D6" },
  96: { "#E39C3E": "#C9573C", "#C9673A": "#F2C96B" },
  // 파스타
  6: { "#F0BF5C": "#3E3A36", "#F8D88E": "#5A5450" }, // 오징어 먹물
  87: { "#E26D4F": "#C9504B" },
  104: { "#E9DCC0": "#F2C2C8", "#E26D4F": "#9BBF5A" },
  // 건물·공원·거리
  11: { "#B8CEBE": "#C9D6E3", "#EADBC0": "#F2D9C0", "#D9C3A0": "#D9A88A" },
  14: { "#B9A47E": "#7E8A93", "#D9C39A": "#9AA6AE", "#E6D3AE": "#B9C3C9" },
  37: { "#E26D4F": "#C9B2DE", "#7FA6C9": "#F28C7A", "#F2C94C": "#7FA06A" },
  // 그 밖의 음식
  82: { "#3E3A36": "#2F3E4E", "#D9573F": "#E39C3E" },
  80: { "#C9DDE3": "#F2D9C0", "#E2D6BE": "#3E3A36" },
  63: { "#D9A15E": "#5A4A3E", "#F1D7A2": "#8A7462" },
  76: { "#A8C46A": "#C9607A", "#C4D98A": "#E28AA0" },
  114: { "#F4B6B6": "#B7D3A0", "#D9534F": "#F2C94C" },
  117: { "#D59A55": "#B9763F", "#E3A866": "#C98A4B", "#F28C7A": "#F7E3B8", "#9BBF5A": "#E9DCC0" },
  83: { "#EE9AAE": "#F7E3B8" },
  78: { "#B7D3A0": "#E8A0B4", "#F4C2C2": "#F2C94C" },
  89: { "#2F3E4E": "#C9504B", "#24313E": "#A83F3B" },
  113: { "#F2B1A6": "#A9D3C9", "#F7D0C8": "#CBE6DF", "#C9504B": "#7FA06A" },
  95: { "#9E3B4A": "#F2D98A" },
  111: { "#7FA6C9": "#C9504B", "#E26D4F": "#7FA6C9" },
  106: { "#C9504B": "#9BBF5A" },
  128: { "#D9A86A": "#B9764A", "#E3B677": "#C98A5C", "#8FB8C4": "#6FB3A8", "#C48F55": "#9A5E38" }, // The Pillars
  129: { "#A9C4CF": "#F2B8C6", "#D3E2E6": "#FADBE2", "#C98A4B": "#9AA6AE", "#B9643F": "#7E8A93", "#8A6A4A": "#5E6A72" }, // 분홍 호수 + 회색 다리
  131: { "#D9C39A": "#C9D6E3" },
  125: { "#3E4A5A": "#5E7FA8" }, // 필립 아일랜드 펭귄은 파란빛 (리틀 블루 펭귄)
};

const DEFAULT_PLACES = [
  {
    id: 1,
    name: "빅토리아 주립 도서관",
    engName: "State Library Victoria",
    category: "library",
    art: "stateLibrary",
    lat: -37.8098,
    lng: 144.9651,
    address: "328 Swanston St, Melbourne VIC 3000",
    desc: "팔각형 돔 천장이 압도적인 라 트로브 리딩 룸이 있는 멜버른의 랜드마크. 앞 잔디밭에 앉아 커피 마시며 쉬기에도 좋아요.",
    tip: "4~6층 발코니로 올라가면 대칭이 완벽한 돔 전경을 내려다볼 수 있어요.",
    tags: ["돔천장", "공부하기좋음", "무료입장", "인생샷건짐"]
  },
  {
    id: 2,
    name: "룬 크루아상",
    engName: "Lune Croissanterie",
    category: "cafe",
    art: "lune",
    lat: -37.8153,
    lng: 144.9691,
    address: "Shop 16, 161 Collins St (Enter via Russell St), Melbourne VIC 3000",
    desc: "뉴욕타임즈가 '세계 최고의 크루아상'이라 부른 베이커리. 바삭하고 정교한 페이스트리 결을 만날 수 있어요.",
    tip: "아몬드 크루아상 + 플랫 화이트 조합 추천.",
    tags: ["존맛", "아몬드크루아상", "오픈런"]
  },
  {
    id: 3,
    name: "퀸 빅토리아 마켓",
    engName: "Queen Victoria Market",
    category: "attraction",
    art: "market",
    lat: -37.8076,
    lng: 144.9568,
    address: "Queen St, Melbourne VIC 3000",
    desc: "140년 넘은 남반구 최대 규모의 재래시장. 베이커리, 로컬 과일, 수공예 기념품 구경이 쏠쏠해요.",
    tip: "'아메리칸 도넛 키친'의 따뜻한 잼 도넛을 놓치지 마세요.",
    tags: ["도넛", "기념품", "주말추천"]
  },
  {
    id: 4,
    name: "플린더스 스트리트 역",
    engName: "Flinders Street Station",
    category: "attraction",
    art: "flinders",
    lat: -37.8183,
    lng: 144.967,
    address: "Flinders St, Melbourne VIC 3000",
    desc: "노란 외벽과 초록 돔의 멜버른 대표 역. 정문 시계 아래에서 만나는 'Meet under the clocks'로 유명해요.",
    tip: "해 질 녘 프린세스 브리지에서 보는 야경이 예뻐요.",
    tags: ["야경", "랜드마크", "만남의장소"]
  },
  {
    id: 5,
    name: "친친",
    engName: "Chin Chin",
    category: "food",
    art: "noodleBowl",
    lat: -37.8156,
    lng: 144.9704,
    address: "125 Flinders Ln, Melbourne VIC 3000",
    desc: "플린더스 레인의 활기찬 모던 타이 레스토랑. 핑크 네온 아래에서 톡 쏘는 동남아 퓨전 요리를 즐길 수 있어요.",
    tip: "피크 타임은 지하 GoGo Bar에서 웨이팅하면 편해요.",
    tags: ["존맛", "웨이팅있음", "타이"]
  },
  {
    id: 6,
    name: "티포 00",
    engName: "Tipo 00",
    category: "food",
    art: "pasta",
    lat: -37.8136,
    lng: 144.962,
    address: "361 Little Bourke St, Melbourne VIC 3000",
    desc: "리틀 버크 스트리트의 작은 생면 파스타집. 매일 뽑는 수제 파스타와 디저트 '티포미수'가 유명해요.",
    tip: "오징어 먹물 탈리올리니, 오리 라구 뇨끼가 인기 메뉴.",
    tags: ["파스타", "티라미수", "예약추천"]
  }
];

// 추가 장소: [id, 카테고리, 그림, 한글 이름, 영어 이름, 위도, 경도, 주소, 한 줄 소개, 태그]
// 좌표는 대략값이에요. 어긋난 곳은 숫자만 고치면 돼요.
const MORE_PLACES = [
  // ---------- 명소 ----------
  [7, "attraction", "museum", "페더레이션 스퀘어", "Federation Square", -37.8180, 144.9691, "Swanston St & Flinders St, Melbourne VIC 3000", "독특한 각진 건물이 모인 시내 한가운데 광장. 행사와 공연이 자주 열려요.", ["랜드마크", "만남의장소", "무료"]],
  [8, "attraction", "graffiti", "호지어 레인", "Hosier Lane", -37.8166, 144.9692, "Hosier Ln, Melbourne VIC 3000", "벽 전체가 그래피티로 덮인 멜버른 대표 골목. 그림이 수시로 바뀌어요.", ["그래피티", "인생샷건짐", "골목", "미사", "미안하다사랑한다", "드라마"]],
  [9, "attraction", "graffiti", "디그레이브스 스트리트", "Degraves Street", -37.8166, 144.9656, "Degraves St, Melbourne VIC 3000", "좁은 골목 양쪽에 카페 테이블이 줄지어 있는 멜버른 커피 골목.", ["골목", "카페거리", "유럽느낌"]],
  [10, "attraction", "blockArcade", "블록 아케이드", "The Block Arcade", -37.8158, 144.9645, "282 Collins St, Melbourne VIC 3000", "모자이크 바닥과 유리 천장이 예쁜 1890년대 쇼핑 아케이드.", ["건축", "인생샷건짐", "실내"]],
  [11, "attraction", "royalArcade", "로열 아케이드", "Royal Arcade", -37.8143, 144.9640, "335 Bourke St, Melbourne VIC 3000", "호주에서 가장 오래된 아케이드. 거인 시계 인형 Gog & Magog가 지켜봐요.", ["건축", "역사", "실내"]],
  [12, "shop", "tram", "버크 스트리트 몰", "Bourke Street Mall", -37.8138, 144.9650, "Bourke St Mall, Melbourne VIC 3000", "트램이 지나가는 보행자 쇼핑 거리. 백화점과 버스킹이 가득해요.", ["쇼핑", "트램", "버스킹"]],
  [13, "attraction", "church", "세인트 폴 대성당", "St Paul's Cathedral", -37.8170, 144.9676, "Cnr Flinders & Swanston St, Melbourne VIC 3000", "플린더스 역 맞은편의 고딕 성당. 안의 스테인드글라스가 아름다워요.", ["건축", "무료입장", "조용함"]],
  [14, "attraction", "church", "세인트 패트릭 대성당", "St Patrick's Cathedral", -37.8099, 144.9763, "1 Cathedral Pl, East Melbourne VIC 3002", "거대한 푸른 돌로 지은 고딕 대성당. 첨탑이 멀리서도 보여요.", ["건축", "무료입장", "조용함"]],
  [15, "attraction", "museum", "빅토리아 국립 미술관", "NGV International", -37.8226, 144.9689, "180 St Kilda Rd, Melbourne VIC 3006", "물이 흐르는 유리벽 입구와 색유리 천장이 유명한 호주 최대 미술관.", ["미술관", "무료입장", "비오는날"]],
  [16, "attraction", "tree", "로열 보타닉 가든", "Royal Botanic Gardens Victoria", -37.8304, 144.9796, "Birdwood Ave, Melbourne VIC 3004", "넓은 잔디와 호수가 있는 시티 옆 식물원. 피크닉하기 딱 좋아요.", ["피크닉", "산책", "무료"]],
  [17, "attraction", "museum", "슈라인 오브 리멤브런스", "Shrine of Remembrance", -37.8305, 144.9734, "Birdwood Ave, Melbourne VIC 3004", "전쟁 기념관. 꼭대기 발코니에서 시티 스카이라인이 한눈에 보여요.", ["전망", "무료입장", "역사"]],
  [18, "attraction", "museum", "멜버른 박물관", "Melbourne Museum", -37.8033, 144.9717, "11 Nicholson St, Carlton VIC 3053", "공룡 화석부터 실내 숲까지 볼거리가 많은 자연사·문화 박물관.", ["박물관", "비오는날", "아이랑"]],
  [19, "attraction", "museum", "로열 전시관", "Royal Exhibition Building", -37.8047, 144.9717, "9 Nicholson St, Carlton VIC 3053", "칼턴 가든 안의 유네스코 세계유산 건물. 분수 앞 정원이 예뻐요.", ["세계유산", "건축", "산책", "분수", "분수대"]],
  [20, "attraction", "tree", "피츠로이 가든", "Fitzroy Gardens", -37.8130, 144.9800, "Wellington Pde, East Melbourne VIC 3002", "쿡 선장의 오두막과 온실이 있는 고풍스러운 정원.", ["산책", "피크닉", "무료", "분수", "분수대"]],
  [21, "attraction", "museum", "빅토리아 주 의사당", "Parliament House", -37.8110, 144.9737, "Spring St, East Melbourne VIC 3002", "계단이 웅장한 의사당 건물. 평일에는 무료 투어도 있어요.", ["건축", "무료투어", "역사"]],
  [22, "attraction", "dumpling", "차이나타운", "Chinatown Melbourne", -37.8115, 144.9685, "Little Bourke St, Melbourne VIC 3000", "서양에서 가장 오래된 차이나타운 중 하나. 붉은 문과 맛집이 줄지어 있어요.", ["먹자골목", "야식", "만두"]],
  [23, "attraction", "stadiumBig", "멜버른 크리켓 그라운드", "Melbourne Cricket Ground (MCG)", -37.8200, 144.9834, "Brunton Ave, Richmond VIC 3002", "10만 명이 들어가는 거대한 경기장. 크리켓과 AFL 경기 분위기가 대단해요.", ["스포츠", "AFL", "투어"]],
  [24, "attraction", "tower", "유레카 스카이덱", "Melbourne Skydeck", -37.8214, 144.9646, "7 Riverside Quay, Southbank VIC 3006", "유레카 타워 88층 전망대. 유리 박스 'The Edge'가 아찔해요.", ["전망", "야경", "데이트"]],
  [25, "attraction", "southbankPromenade", "사우스뱅크 산책로", "Southbank Promenade", -37.8203, 144.9630, "Southbank Promenade, Southbank VIC 3006", "야라강을 따라 걷는 강변 산책로. 밤이면 크라운 앞 불기둥 쇼가 열려요.", ["야경", "산책", "강변"]],
  [26, "attraction", "tower", "아츠 센터 멜버른", "Arts Centre Melbourne", -37.8211, 144.9688, "100 St Kilda Rd, Southbank VIC 3004", "에펠탑 같은 첨탑이 상징인 공연장. 뮤지컬과 발레를 볼 수 있어요.", ["공연", "뮤지컬", "야경"]],
  [27, "attraction", "tree", "비라룽 마", "Birrarung Marr", -37.8184, 144.9730, "Batman Ave, Melbourne VIC 3000", "야라강변의 언덕진 공원. 축제가 자주 열려요.", ["강변", "피크닉", "축제"]],
  [28, "attraction", "beach", "씨라이프 멜버른 아쿠아리움", "SEA LIFE Melbourne Aquarium", -37.8208, 144.9584, "King St, Melbourne VIC 3000", "펭귄과 상어를 볼 수 있는 강변 아쿠아리움.", ["아이랑", "실내", "비오는날"]],
  [29, "attraction", "museum", "올드 멜버른 감옥", "Old Melbourne Gaol", -37.8078, 144.9653, "377 Russell St, Melbourne VIC 3000", "네드 켈리가 갇혔던 19세기 감옥. 으스스한 야간 투어도 있어요.", ["역사", "이색체험", "실내"]],
  [30, "attraction", "graffiti", "AC/DC 레인", "AC/DC Lane", -37.8162, 144.9713, "AC/DC Ln, Melbourne VIC 3000", "록밴드 AC/DC 이름을 딴 골목. 록 음악 그래피티와 바가 있어요.", ["그래피티", "골목", "음악"]],
  [31, "attraction", "centrePlace", "센터 플레이스", "Centre Place", -37.8159, 144.9655, "Centre Pl, Melbourne VIC 3000", "디그레이브스와 이어지는 좁은 골목. 작은 카페와 그래피티가 빼곡해요.", ["골목", "카페거리", "인생샷건짐"]],
  [32, "attraction", "townHall", "멜버른 타운홀", "Melbourne Town Hall", -37.8150, 144.9666, "90-130 Swanston St, Melbourne VIC 3000", "시계탑이 있는 시청 건물. 코미디 페스티벌 공연장으로도 쓰여요.", ["건축", "역사", "공연"]],
  [33, "attraction", "beach", "세인트킬다 비치", "St Kilda Beach", -37.8676, 144.9740, "Jacka Blvd, St Kilda VIC 3182", "트램 타고 갈 수 있는 해변. 노을 맛집이에요.", ["바다", "노을", "트램여행"]],
  [34, "attraction", "bridge", "세인트킬다 피어", "St Kilda Pier", -37.8641, 144.9685, "Pier Rd, St Kilda VIC 3182", "해 질 녘이면 작은 리틀 펭귄을 볼 수 있는 부두.", ["펭귄", "노을", "바다"]],
  [35, "attraction", "wheel", "루나 파크", "Luna Park Melbourne", -37.8679, 144.9767, "18 Lower Esplanade, St Kilda VIC 3182", "커다란 웃는 얼굴 입구로 유명한 100년 넘은 놀이공원.", ["놀이공원", "레트로", "인생샷건짐"]],
  [36, "attraction", "beach", "브라이턴 배싱 박스", "Brighton Bathing Boxes", -37.9161, 144.9866, "Dendy St Beach, Brighton VIC 3186", "알록달록한 작은 탈의실 박스가 해변을 따라 늘어서 있어요.", ["바다", "인생샷건짐", "알록달록"]],
  [37, "attraction", "brunswickSt", "브런즈윅 스트리트", "Brunswick Street, Fitzroy", -37.7988, 144.9784, "Brunswick St, Fitzroy VIC 3065", "빈티지숍, 바, 카페가 모인 피츠로이의 힙한 거리.", ["힙한거리", "빈티지", "바"]],
  [38, "attraction", "market", "사우스 멜버른 마켓", "South Melbourne Market", -37.8324, 144.9566, "322-326 Coventry St, South Melbourne VIC 3205", "로컬이 사랑하는 시장. 가리비 요리와 딤섬이 유명해요.", ["시장", "주말추천", "먹방"]],
  [39, "attraction", "beach", "앨버트 파크 호수", "Albert Park Lake", -37.8460, 144.9695, "Lakeside Dr, Albert Park VIC 3206", "한 바퀴 5km 남짓한 호수. F1 그랑프리 서킷이기도 해요.", ["산책", "러닝", "호수"]],
  [40, "attraction", "museum", "멜버른 대학교", "University of Melbourne", -37.7982, 144.9610, "Parkville VIC 3010", "고풍스러운 석조 건물과 정원이 예쁜 캠퍼스.", ["캠퍼스", "산책", "건축"]],
  [41, "attraction", "pasta", "라이곤 스트리트", "Lygon Street, Carlton", -37.7985, 144.9670, "Lygon St, Carlton VIC 3053", "멜버른 리틀 이탈리아. 파스타집과 젤라또 가게가 줄지어 있어요.", ["이탈리안", "젤라또", "먹자골목"]],
  [42, "attraction", "market", "프라란 마켓", "Prahran Market", -37.8461, 144.9912, "163 Commercial Rd, South Yarra VIC 3141", "질 좋은 식재료와 델리가 모인 실내 시장.", ["시장", "주말추천", "델리"]],
  [43, "attraction", "bridge", "프린세스 브리지", "Princes Bridge", -37.8190, 144.9678, "Princes Bridge, Melbourne VIC 3000", "플린더스 역과 사우스뱅크를 잇는 다리. 강과 시티 야경 포인트예요.", ["야경", "강변", "인생샷건짐"]],
  [44, "attraction", "flagstaff", "플래그스태프 가든", "Flagstaff Gardens", -37.8104, 144.9545, "309-311 William St, West Melbourne VIC 3003", "시티 서쪽의 조용한 공원. 점심 먹고 산책하기 좋아요.", ["산책", "피크닉", "조용함"]],
  [45, "attraction", "tree", "멜버른 동물원", "Melbourne Zoo", -37.7841, 144.9515, "Elliott Ave, Parkville VIC 3052", "1862년에 문을 연 동물원. 코끼리와 고릴라 구역이 인기예요.", ["동물원", "아이랑", "주말추천"]],
  [46, "attraction", "museum", "이민 박물관", "Immigration Museum", -37.8191, 144.9604, "400 Flinders St, Melbourne VIC 3000", "옛 세관 건물에 있는 박물관. 호주 이민의 역사를 볼 수 있어요.", ["박물관", "역사", "비오는날"]],
  [47, "shop", "arcade", "멜버른 센트럴", "Melbourne Central", -37.8102, 144.9628, "211 La Trobe St, Melbourne VIC 3000", "옛 탄환 공장 탑을 유리 돔으로 덮은 쇼핑몰.", ["쇼핑", "실내", "건축"]],
  [48, "attraction", "museum", "애버츠퍼드 컨벤트", "Abbotsford Convent", -37.8024, 145.0047, "1 St Heliers St, Abbotsford VIC 3067", "옛 수녀원을 예술 공간으로 바꾼 곳. 마켓과 전시가 열려요.", ["예술", "주말추천", "산책"]],
  [49, "attraction", "wine", "하드웨어 레인", "Hardware Lane", -37.8125, 144.9604, "Hardware Ln, Melbourne VIC 3000", "빨간 벽돌 골목에 야외 테이블 식당이 늘어선 거리.", ["골목", "야외석", "저녁"]],

  // ---------- 도서관 ----------
  [50, "library", "books", "시티 라이브러리", "City Library", -37.8166, 144.9662, "253 Flinders Ln, Melbourne VIC 3000", "플린더스 레인의 아담한 시립 도서관. 1층 카페도 있어요.", ["공부하기좋음", "무료와이파이", "조용함"]],
  [51, "library", "books", "라이브러리 앳 더 독", "Library at The Dock", -37.8206, 144.9418, "107 Victoria Harbour Promenade, Docklands VIC 3008", "항구가 보이는 친환경 목조 도서관.", ["뷰맛집", "공부하기좋음", "조용함", "메이커스페이스", "3D프린터"]],
  [52, "library", "books", "베일리우 도서관", "Baillieu Library", -37.7984, 144.9594, "University of Melbourne, Parkville VIC 3010", "멜버른 대학교 중앙 도서관. 희귀본 전시가 열리기도 해요.", ["캠퍼스", "공부하기좋음"]],
  [53, "library", "books", "캐슬린 사임 도서관", "Kathleen Syme Library", -37.7997, 144.9677, "251 Faraday St, Carlton VIC 3053", "라이곤 스트리트 옆의 밝고 깔끔한 동네 도서관.", ["공부하기좋음", "조용함", "무료와이파이", "메이커스페이스", "3D프린터"]],
  [134, "library", "openBook", "남 나르구 도서관", "narrm ngarrgu Library", -37.8078, 144.9585, "141 Therry St, Melbourne VIC 3000", "퀸 빅토리아 마켓 옆에 새로 생긴 큰 시립 도서관. 통창 아래 자리가 넓어요.", ["공부하기좋음", "무료와이파이", "새로생김", "메이커스페이스", "3D프린터"]],
  [135, "library", "books", "노스 멜버른 도서관", "North Melbourne Library", -37.8024, 144.9468, "66 Errol St, North Melbourne VIC 3051", "에롤 스트리트의 아늑한 동네 도서관. 조용히 공부하기 좋아요.", ["공부하기좋음", "조용함", "무료와이파이"]],
  [136, "library", "books", "리틀 라이브러리", "The Little Library (Melbourne Central)", -37.8104, 144.9634, "Melbourne Central, Cnr La Trobe & Swanston St, Melbourne VIC 3000", "멜버른 센트럴 안 작은 책 교환 서가. 책 한 권 놓고 한 권 가져가요.", ["책교환", "무료", "쇼핑하다가"]],
  [137, "attraction", "openBook", "주립 도서관 앞마당", "State Library Forecourt", -37.8102, 144.9649, "328 Swanston St, Melbourne VIC 3000", "도서관 앞 잔디 마당. 계단에 앉아 쉬거나 책 읽는 사람들로 가득해요.", ["잔디", "쉬어가기", "피크닉"]],
  [138, "library", "books", "이스트 멜버른 도서관", "East Melbourne Library", -37.8129, 144.9840, "122 George St, East Melbourne VIC 3002", "피츠로이 가든 근처의 조용한 동네 도서관.", ["조용함", "공부하기좋음", "무료와이파이"]],
  [139, "library", "openBook", "멜버른 아테네움 도서관", "Melbourne Athenaeum Library", -37.8147, 144.9697, "188 Collins St, Melbourne VIC 3000", "1839년에 생긴 멜버른에서 가장 오래된 회원제 도서관. 클래식한 분위기가 멋져요.", ["역사", "클래식", "조용함"]],
  [140, "cafe", "o3Southbank", "O3 사우스뱅크", "O3 Southbank", -37.8238, 144.9591, "87 Queensbridge St, Southbank VIC 3006", "카페와 코워킹 공간이 함께 있는 '제3의 공간'. 커피 한 잔 시켜놓고 노트북 펴기 좋아요. 회원이 아니어도 카페는 이용할 수 있어요.", ["카공", "코워킹", "노트북", "카페"]],

  // ---------- 카페 ----------
  [54, "cafe", "coffee", "패트리샤 커피 브루어스", "Patricia Coffee Brewers", -37.8137, 144.9597, "Cnr Little Bourke & Little William St, Melbourne VIC 3000", "의자 없이 서서 마시는 작은 스탠딩 커피바.", ["스탠딩바", "커피맛집", "오픈런", "3대커피"]],
  [55, "cafe", "toteBag", "마켓 레인 커피", "Market Lane Coffee", -37.8064, 144.9584, "Queen Victoria Market, Melbourne VIC 3000", "퀸 빅토리아 마켓 안의 스페셜티 로스터리.", ["커피맛집", "시장구경"]],
  [56, "cafe", "coffee", "브라더 바바 부단", "Brother Baba Budan", -37.8137, 144.9627, "359 Little Bourke St, Melbourne VIC 3000", "천장에 의자가 매달린 작은 카페. 늘 줄이 있어요.", ["커피맛집", "인테리어", "웨이팅있음", "3대커피"]],
  [57, "cafe", "coffee", "디그레이브스 에스프레소", "Degraves Espresso", -37.8168, 144.9656, "23-25 Degraves St, Melbourne VIC 3000", "디그레이브스 골목의 터줏대감 카페. 골목 분위기를 그대로 즐길 수 있어요.", ["골목", "야외석"]],
  [58, "cafe", "lune", "하드웨어 소시에테", "Hardware Société", -37.8122, 144.9603, "120 Hardware St, Melbourne VIC 3000", "프렌치 감각 브런치로 유명한 카페. 주말 웨이팅은 각오하세요.", ["브런치", "웨이팅있음", "존맛"]],
  [59, "cafe", "coffee", "세븐 시즈", "Seven Seeds", -37.8011, 144.9594, "114 Berkeley St, Carlton VIC 3053", "창고를 개조한 넓은 로스터리 카페.", ["커피맛집", "로스터리", "브런치"]],
  [60, "cafe", "lune", "프라우드 메리", "Proud Mary", -37.8034, 144.9872, "172 Oxford St, Collingwood VIC 3066", "콜링우드의 인기 브런치 카페. 리코타 핫케이크가 유명해요.", ["브런치", "핫케이크", "웨이팅있음"]],
  [61, "cafe", "coffee", "인더스트리 빈스", "Industry Beans", -37.79477, 144.97814, "70-76 Westgarth St, Fitzroy VIC 3065", "웨스트가스 스트리트 모퉁이의 로스터리 카페. 커피 메뉴 구성이 다양해요.", ["로스터리", "브런치", "커피맛집"]],
  [62, "cafe", "lune", "하이어 그라운드", "Higher Ground", -37.8154, 144.9548, "650 Little Bourke St, Melbourne VIC 3000", "층고 높은 옛 발전소 건물 카페. 공간이 정말 멋져요.", ["인테리어", "브런치", "인생샷건짐"]],
  [63, "cafe", "cake", "더 케틀 블랙", "The Kettle Black", -37.8337, 144.9737, "50 Albert Rd, South Melbourne VIC 3205", "예쁜 플레이팅으로 유명한 브런치 카페.", ["브런치", "플레이팅", "인스타맛집"]],
  [64, "cafe", "lune", "탑 패덕", "Top Paddock", -37.8325, 144.9975, "658 Church St, Richmond VIC 3121", "블루베리 핫케이크로 유명한 리치먼드 브런치 카페.", ["브런치", "핫케이크", "주말추천"]],
  [65, "cafe", "coffee", "옥션 룸스", "Auction Rooms", -37.8029, 144.9489, "103-107 Errol St, North Melbourne VIC 3051", "옛 경매장 건물을 개조한 노스 멜버른 카페.", ["커피맛집", "브런치", "인테리어"]],
  [66, "cafe", "coffee", "펠레그리니스 에스프레소 바", "Pellegrini's Espresso Bar", -37.8115, 144.9716, "66 Bourke St, Melbourne VIC 3000", "1954년부터 이어온 이탈리안 에스프레소 바. 레트로 그 자체.", ["레트로", "노포", "에스프레소"]],
  [67, "cafe", "cake", "호프턴 티 룸스", "Hopetoun Tea Rooms", -37.81488, 144.96164, "421 Bourke St, Melbourne VIC 3000", "쇼윈도 케이크로 유명한 1892년부터의 클래식 티룸. 블록 아케이드에서 버크 스트리트의 옛 건물로 옮겼어요.", ["디저트", "케이크", "웨이팅있음"]],
  [68, "cafe", "coffee", "듀크스 커피 로스터스", "Dukes Coffee Roasters", -37.8164, 144.9661, "247 Flinders Ln, Melbourne VIC 3000", "플린더스 레인의 작은 로스터리. 테이크아웃으로 딱.", ["커피맛집", "테이크아웃", "3대커피"]],
  [69, "cafe", "coffee", "세인트 알리", "St. ALi", -37.8316, 144.9592, "12-18 Yarra Pl, South Melbourne VIC 3205", "사우스 멜버른 골목 창고의 로스터리 카페.", ["로스터리", "브런치", "커피맛집"]],
  [70, "cafe", "lune", "맨체스터 프레스", "Manchester Press", -37.8131, 144.9613, "8 Rankins Ln, Melbourne VIC 3000", "베이글로 유명한 골목 카페.", ["베이글", "브런치", "골목"]],
  [71, "cafe", "coffee", "크림퍼", "Krimper", -37.8122, 144.9611, "20 Guildford Ln, Melbourne VIC 3000", "목공소였던 공간을 살린 골목 카페.", ["인테리어", "브런치", "골목"]],
  [72, "cafe", "coffee", "트래블러", "Traveller", -37.8112, 144.9713, "14 Crossley St, Melbourne VIC 3000", "펠레그리니스 옆 작은 골목의 아담한 커피바.", ["커피맛집", "아담함"]],
  [73, "cafe", "coffee", "코드 블랙 커피", "Code Black Coffee", -37.7685, 144.9654, "15-17 Weston St, Brunswick VIC 3056", "까만 인테리어가 멋진 브런즈윅 로스터리.", ["로스터리", "인테리어", "커피맛집"]],
  [74, "cafe", "teapot", "뫼르크 초콜릿", "Mörk Chocolate Brew House", -37.8019, 144.9491, "150 Errol St, North Melbourne VIC 3051", "진한 핫초콜릿 전문점. 커피 대신 초콜릿이 땡길 때.", ["핫초코", "디저트", "겨울추천"]],
  [75, "cafe", "lune", "티볼리 로드 베이커리", "Tivoli Road Bakery", -37.8400, 144.9935, "3 Tivoli Rd, South Yarra VIC 3141", "사우스야라 골목의 베이커리. 도넛과 빵이 일찍 품절돼요.", ["베이커리", "도넛", "오픈런"]],
  [76, "cafe", "cake", "몽크 보디 다르마", "Monk Bodhi Dharma", -37.8694, 144.9936, "Rear 202 Carlisle St, Balaclava VIC 3183", "숨은 골목 안의 채식 브런치 카페.", ["비건", "브런치", "숨은맛집"]],
  [77, "cafe", "gelato", "피다피포", "Pidapipó Gelateria", -37.8167, 144.9655, "8 Degraves St, Melbourne VIC 3000", "디그레이브스 골목의 인기 젤라또 가게. 누텔라 탭이 명물이에요.", ["젤라또", "디저트", "존맛"]],
  [78, "cafe", "gelato", "젤라또 메시나", "Gelato Messina Fitzroy", -37.8019, 144.9837, "237 Smith St, Fitzroy VIC 3065", "독특한 맛이 매주 바뀌는 젤라또 가게.", ["젤라또", "디저트", "야식"]],
  [79, "cafe", "cake", "브루네티", "Brunetti Classico", -37.7983, 144.9671, "380 Lygon St, Carlton VIC 3053", "케이크와 이탈리안 디저트가 가득한 대형 카페.", ["디저트", "케이크", "이탈리안"]],
  [80, "cafe", "coffee", "센서리 랩", "Sensory Lab", -37.8150, 144.9645, "297 Little Collins St, Melbourne VIC 3000", "쇼핑하다 들르기 좋은 시내 스페셜티 커피바.", ["커피맛집", "테이크아웃"]],
  [81, "cafe", "coffee", "에브리데이 커피", "Everyday Coffee", -37.7988, 144.9875, "33 Johnston St, Collingwood VIC 3066", "동네 사람들이 매일 들르는 콜링우드 커피집.", ["커피맛집", "로컬"]],
  [82, "cafe", "lune", "오퍼레이터25", "Operator25", -37.8127, 144.9592, "25 Wills St, Melbourne VIC 3000", "옛 전화교환국 건물의 브런치 카페.", ["브런치", "인테리어"]],
  [83, "cafe", "donut", "아메리칸 도넛 키친", "American Doughnut Kitchen", -37.8073, 144.9574, "Queen Victoria Market, Queen St, Melbourne VIC 3000", "1950년부터 마켓 앞을 지킨 도넛 트럭. 따뜻한 잼 도넛이 명물.", ["도넛", "노포", "시장구경"]],

  // ---------- 맛집 ----------
  [84, "food", "dumpling", "플라워 드럼", "Flower Drum", -37.8113, 144.9693, "17 Market Ln, Melbourne VIC 3000", "멜버른 최고급 광둥 요리 레스토랑. 북경오리가 유명해요.", ["파인다이닝", "중식", "기념일"]],
  [85, "food", "taco", "모비다", "MoVida", -37.8167, 144.9693, "1 Hosier Ln, Melbourne VIC 3000", "호지어 레인 입구의 스페인 타파스 바.", ["타파스", "와인", "데이트"]],
  [86, "food", "noodleBowl", "슈퍼노멀", "Supernormal", -37.8160, 144.9688, "180 Flinders Ln, Melbourne VIC 3000", "아시안 퓨전 레스토랑. 랍스터 롤이 시그니처예요.", ["아시안퓨전", "랍스터롤", "존맛"]],
  [87, "food", "pasta", "플로렌티노", "Florentino", -37.8116, 144.9712, "80 Bourke St, Melbourne VIC 3000", "1928년부터 이어진 멜버른 대표 클래식 이탈리안. 다이닝 룸·카페 플로렌티노·셀러 바로 나뉘어 있어요.", ["이탈리안", "노포", "기념일"]],
  [88, "food", "noodleBowl", "하카타 겐스케", "Hakata Gensuke", -37.8123, 144.9681, "168 Russell St, Melbourne VIC 3000", "진한 돈코츠 라멘집. 늘 줄이 길어요.", ["라멘", "웨이팅있음", "혼밥"]],
  [89, "food", "noodleBowl", "슈진코", "Shujinko", -37.8111, 144.9673, "225 Russell St, Melbourne VIC 3000", "24시간 여는 라멘집. 늦은 밤 해장에 딱.", ["라멘", "24시간", "야식"]],
  [90, "food", "dumpling", "산둥 마마", "ShanDong MaMa", -37.8124, 144.9681, "Shop 7, Mid City Arcade, 200 Bourke St, Melbourne VIC 3000", "아케이드 안의 작은 만두집. 생선 만두가 유명해요.", ["만두", "가성비", "혼밥"]],
  [91, "food", "dumpling", "후통 덤플링 바", "HuTong Dumpling Bar", -37.8114, 144.9694, "14-16 Market Ln, Melbourne VIC 3000", "샤오롱바오로 유명한 차이나타운 만두집.", ["샤오롱바오", "만두", "웨이팅있음"]],
  [92, "food", "wine", "김렛", "Gimlet at Cavendish House", -37.8148, 144.9697, "33 Russell St, Melbourne VIC 3000", "1920년대 건물의 우아한 레스토랑 겸 바.", ["파인다이닝", "칵테일", "기념일"]],
  [93, "food", "wine", "엠블라", "Embla", -37.8132, 144.9688, "122 Russell St, Melbourne VIC 3000", "장작불 요리와 내추럴 와인으로 사랑받는 와인바.", ["와인바", "내추럴와인", "데이트"]],
  [94, "food", "cloche", "큐뮬러스 잉크", "Cumulus Inc.", -37.8149, 144.9718, "45 Flinders Ln, Melbourne VIC 3000", "아침부터 저녁까지 여는 세련된 올데이 다이닝.", ["올데이다이닝", "브런치", "와인"]],
  [95, "food", "wine", "바 루리냐", "Bar Lourinhã", -37.8133, 144.9721, "37 Little Collins St, Melbourne VIC 3000", "포르투갈·스페인풍 타파스를 파는 아담한 바.", ["타파스", "와인바", "데이트"]],
  [96, "food", "noodleBowl", "통카", "Tonka", -37.8163, 144.9699, "20 Duckboard Pl, Melbourne VIC 3000", "골목 안 모던 인도 레스토랑.", ["인도요리", "데이트", "골목"]],
  [97, "food", "dumpling", "코다", "Coda", -37.8157, 144.9698, "141 Flinders Ln, Melbourne VIC 3000", "프렌치와 베트남 요리를 섞은 지하 레스토랑.", ["아시안퓨전", "데이트"]],
  [98, "food", "dumpling", "루시 리우", "Lucy Liu", -37.8164, 144.9684, "23 Oliver Ln, Melbourne VIC 3000", "네온 분위기의 팬아시안 레스토랑. 단체로 가기 좋아요.", ["아시안퓨전", "칵테일", "단체"]],
  [99, "food", "taco", "마마시타", "Mamasita", -37.8143, 144.9727, "1/11 Collins St, Melbourne VIC 3000", "멕시칸 길거리 음식과 마르가리타 맛집.", ["멕시칸", "타코", "칵테일"]],
  [100, "food", "taco", "가지", "Gazi", -37.8159, 144.9711, "2 Exhibition St, Melbourne VIC 3000", "천장에 화분이 매달린 그리스 길거리 음식점.", ["그리스요리", "수블라키", "인테리어"]],
  [101, "food", "noodleBowl", "키수메", "Kisume", -37.8161, 144.9685, "175 Flinders Ln, Melbourne VIC 3000", "3층 규모의 세련된 일식·스시 레스토랑.", ["일식", "스시", "기념일"]],
  [102, "food", "noodleBowl", "소이 38", "Soi 38", -37.8137, 144.9669, "38 Royal Ln (Tivoli Arcade), Melbourne VIC 3000", "주차장 시절부터 유명한 태국 국수집. 티볼리 아케이드로 옮겨 더 넓어졌고, 보트 누들이 시그니처예요.", ["태국음식", "숨은맛집", "가성비"]],
  [103, "food", "burger", "앤드루스 햄버거스", "Andrew's Hamburgers", -37.8432, 144.9549, "144 Bridport St, Albert Park VIC 3206", "1939년부터 이어온 동네 수제버거집.", ["버거", "노포", "로컬"]],
  [104, "food", "pizza", "티아모", "Tiamo", -37.7996, 144.9669, "303 Lygon St, Carlton VIC 3053", "라이곤 스트리트의 정겨운 오래된 이탈리안 식당.", ["이탈리안", "노포", "가성비"]],
  [105, "food", "pizza", "D.O.C 피자 칼턴", "D.O.C Pizza & Mozzarella Bar", -37.7996, 144.9683, "295 Drummond St, Carlton VIC 3053", "모차렐라 바가 있는 정통 나폴리 피자집.", ["피자", "이탈리안", "존맛"]],
  [106, "food", "pizza", "400 그라디", "400 Gradi", -37.7730, 144.9715, "99 Lygon St, Brunswick East VIC 3057", "세계 피자 대회 우승 셰프의 나폴리 피자.", ["피자", "존맛", "이탈리안"]],
  [107, "food", "cloche", "아티카", "Attica", -37.8770, 145.0001, "74 Glen Eira Rd, Ripponlea VIC 3185", "호주 식재료로 코스 요리를 내는 유명 파인다이닝.", ["파인다이닝", "기념일", "예약필수"]],
  [108, "food", "cloche", "뷔 드 몽드", "Vue de monde", -37.8189, 144.9578, "Level 55, Rialto, 525 Collins St, Melbourne VIC 3000", "리알토 55층의 전망 파인다이닝.", ["파인다이닝", "뷰맛집", "기념일"]],
  [109, "food", "noodleBowl", "미스터 미야기", "Mr Miyagi", -37.8565, 144.9926, "99 Chapel St, Windsor VIC 3181", "활기찬 분위기의 모던 일식 이자카야.", ["일식", "이자카야", "단체"]],
  [110, "food", "cloche", "록풀 바 앤 그릴", "Rockpool Bar & Grill", -37.8238, 144.9579, "Crown Riverside, 8 Whiteman St, Southbank VIC 3006", "드라이에이징 스테이크로 유명한 그릴 레스토랑.", ["스테이크", "기념일", "파인다이닝"]],
  [111, "food", "taco", "스탈락티츠", "Stalactites", -37.8117, 144.9669, "177-183 Lonsdale St, Melbourne VIC 3000", "그리스 동네의 24시간 수블라키 노포.", ["그리스요리", "24시간", "야식", "종유석"]],
  [112, "food", "dumpling", "상하이 스트리트", "Shanghai Street Dumpling", -37.8127, 144.9634, "342 Little Bourke St, Melbourne VIC 3000", "푸짐하고 저렴한 만두와 국수.", ["만두", "가성비", "혼밥"]],
  [113, "food", "wine", "루프탑 바", "Rooftop Bar", -37.8113, 144.9656, "Level 7, Curtin House, 252 Swanston St, Melbourne VIC 3000", "커틴 하우스 옥상 바. 여름엔 루프탑 영화관도 열려요.", ["루프탑", "뷰맛집", "칵테일"]],
  [114, "cafe", "cake", "우스", "WOOSS", -37.8095, 144.9648, "230 La Trobe St, Melbourne VIC 3000", "라트로브 거리의 디저트 카페. 예쁜 케이크랑 음료 한 잔 하기 좋아요.", ["디저트", "케이크", "카페", "카공", "야간", "늦게까지"]],
  [115, "food", "noodleBowl", "퍼 틴", "Pho Thin", -37.8124, 144.9596, "Shop C, 389 Lonsdale St, Melbourne VIC 3000 (Hardware Lane 쪽 입구)", "하노이에서 온 유명 쌀국수집. 볶은 소고기를 올린 진한 국물이 특징이에요.", ["쌀국수", "하노이", "해장"]],
  [116, "cafe", "matcha", "말차 코보", "MATCHA KOBO", -37.8113, 144.9630, "Level 2, 258 Lonsdale St, Melbourne VIC 3000", "맷돌로 간 말차를 내주는 2층 말차 하우스. 말차 라떼랑 디저트가 인기예요.", ["말차", "말차라떼", "디저트"]],
  [117, "cafe", "bagel", "브레드 클럽", "Bread Club", -37.8031, 144.9447, "558 Queensberry St, North Melbourne VIC 3051", "노스 멜버른 동네 빵집. 사워도우랑 갓 구운 페이스트리가 맛있어요.", ["빵집", "사워도우", "페이스트리"]],
  [118, "food", "curry", "마막", "Mamak", -37.8120, 144.9609, "366 Lonsdale St, Melbourne VIC 3000", "로티 굽는 모습을 창밖에서 볼 수 있는 말레이시안 식당. 줄 서는 곳이에요.", ["로티", "말레이시안", "웨이팅"]],
  [119, "food", "sushi", "오미 380", "OMI 380", -37.8122, 144.9604, "380 Lonsdale St, Melbourne VIC 3000", "여러 가게가 모인 넓은 일본 음식 푸드홀. 고르는 재미가 있어요.", ["일식", "푸드홀", "단체"]],
  [120, "food", "espresso", "좀 코너", "Jom Corner", -37.8126, 144.9670, "Shop 5, 222 Bourke St, Melbourne VIC 3000", "차이나타운 근처 말레이시안 코피티암. 코피 한 잔에 카야 토스트 조합.", ["말레이시안", "카야토스트", "코피"]],
  [121, "food", "noodleBowl", "퍼 삭", "Pho Sac", -37.8121, 144.9611, "Shop 4/399 Lonsdale St, Melbourne VIC 3000", "시티 론스데일 스트리트의 쌀국수집. 진한 국물의 북부식 퍼를 시티에서 먹을 수 있어요.", ["쌀국수", "베트남", "로컬맛집"]],
  [122, "cafe", "pancakes", "매버릭", "Maverick", -37.8143, 144.9714, "95 Little Collins St, Melbourne VIC 3000", "80 콜린스 안쪽 카페. 와플이랑 브런치, 낮술 칵테일까지 돼요.", ["와플", "브런치", "칵테일"]],
  [123, "attraction", "apostles", "그레이트 오션 로드", "Great Ocean Road", -38.4612, 144.0324, "Memorial Arch, Great Ocean Rd, Eastern View VIC 3231", "해안 절벽을 따라 달리는 세계적인 드라이브 길. 끝자락의 12사도 바위가 하이라이트예요.", ["드라이브", "당일치기", "투어", "뷰맛집"]],
  [124, "attraction", "carltonGardens", "칼턴 가든", "Carlton Gardens", -37.8062, 144.9712, "Carlton St & Nicholson St, Carlton VIC 3053", "왕립 전시관을 둘러싼 넓은 정원. 분수와 가로수길이 예뻐요.", ["공원", "산책", "피크닉", "런닝맨", "분수", "분수대"]],
  [125, "attraction", "penguin", "필립 아일랜드", "Phillip Island", -38.5097, 145.1497, "Summerland Beach, Phillip Island VIC 3922 (Penguin Parade)", "해 질 녘 작은 펭귄들이 바다에서 줄지어 올라오는 펭귄 퍼레이드로 유명한 섬.", ["펭귄", "당일치기", "노을"]],
  [126, "attraction", "puffingBilly", "퍼핑 빌리 증기기관차", "Puffing Billy Railway", -37.9102, 145.3554, "1 Old Monbulk Rd, Belgrave VIC 3160", "단데농 숲속을 달리는 100년 넘은 증기기관차. 창틀에 걸터앉아 타는 게 국룰.", ["기차", "당일치기", "아이랑"]],
  [127, "attraction", "hotSpring", "알바 온천", "Alba Thermal Springs and Spa", -38.4101, 144.8659, "282 Browns Rd, Fingal VIC 3939", "모닝턴 반도의 천연 온천 스파. 크고 작은 노천탕이 30개 넘게 있어요.", ["온천", "힐링", "당일치기"]],
  [128, "attraction", "apostles", "더 필러스", "The Pillars", -38.2585, 145.0118, "The Esplanade, Mount Martha VIC 3934", "에메랄드빛 바다 위로 솟은 바위 절벽. 다이빙과 노을 포인트로 인기예요.", ["바다", "노을", "인생샷건짐"]],
  [129, "attraction", "bridge", "웨스트게이트 공원", "Westgate Park", -37.8306, 144.9093, "Todd Rd, Port Melbourne VIC 3207", "웨스트게이트 다리 아래 공원. 여름엔 호수가 분홍빛으로 물들어요.", ["핑크호수", "산책", "인생샷건짐"]],
  [130, "attraction", "lookout", "포인트 오몬드 전망대", "Point Ormond Lookout", -37.8827, 144.9797, "Point Ormond Reserve, Elwood VIC 3184", "엘우드의 작은 언덕 전망대. 바다 너머 시티 스카이라인이 보여요.", ["전망", "노을", "바다"]],
  [131, "attraction", "ianPotter", "이안 포터 센터: NGV 오스트레일리아", "The Ian Potter Centre: NGV Australia", -37.8166, 144.9690, "Federation Square, Melbourne VIC 3000", "페더레이션 스퀘어 안의 호주 미술 전문 갤러리. 원주민 미술 컬렉션이 훌륭해요.", ["미술관", "무료입장", "비오는날"]],
  [132, "attraction", "filmReel", "ACMI", "ACMI", -37.8174, 144.9693, "Federation Square, Melbourne VIC 3000", "영화·게임·TV를 다루는 영상 박물관. 직접 해보는 전시가 많아요.", ["박물관", "무료입장", "비오는날"]],
  [133, "attraction", "padlock", "더 그레이트 이스케이프 칼턴", "The Great Escape Carlton", -37.8001, 144.9632, "199 Grattan St, Carlton VIC 3053", "여러 테마 방이 있는 방탈출 카페. 친구들이랑 가기 좋아요.", ["방탈출", "단체", "실내"]],
  [141, "food", "whitehart", "화이트하트 바", "Whitehart Bar", -37.8122, 144.9580, "22 Whitehart Ln, Melbourne VIC 3000", "야자수와 빨간 파라솔이 있는 골목 속 야외 바. 낮술·불금 둘 다 좋아요.", ["술집", "야외석", "골목", "불금"]],
  [142, "food", "musicRoom", "뮤직 룸", "Music Room", -37.8117, 144.9636, "Level 1/270 Lonsdale St, Melbourne VIC 3000", "천장 가득 작은 조명이 반짝이는 라이브 음악 바. 재즈·소울 공연이 열려요.", ["술집", "라이브음악", "재즈", "데이트"]],
  [143, "attraction", "collins333", "333 콜린스 스트리트", "333 Collins Street", -37.8163, 144.9627, "333 Collins St, Melbourne VIC 3000", "옛 은행 건물의 화려한 돔 홀. 연말엔 커다란 크리스마스 트리가 세워져요.", ["크리스마스", "트리", "돔천장", "건축", "인생샷건짐", "무료입장"]],
  [144, "attraction", "werribeePark", "웨리비 파크 맨션", "Werribee Park Mansion", -37.9306, 144.6726, "K Rd, Werribee South VIC 3030", "1870년대 이탈리아풍 대저택과 넓은 정원. 해 질 녘 노을 맛집이에요.", ["건축", "정원", "노을", "근교여행"]],
  [145, "food", "pitaWrap", "헬라 굿", "Hella Good", -37.8175, 144.9648, "7 Elizabeth St, Melbourne VIC 3000", "스탈락티츠가 낸 수블라키 전문점. 플린더스 역 바로 앞이라 늦은 밤 한 손에 들고 먹기 좋아요.", ["그리스요리", "수블라키", "야식", "혼밥"]],
  [146, "food", "bossam", "도시락", "Dosirock", -37.8142, 144.9548, "1/280 King St, Melbourne VIC 3000", "보쌈·족발에 쟁반국수까지 있는 한식 술집. 새벽 2시까지 열어서 늦게 끝난 날 들르기 좋아요.", ["한식", "보쌈", "족발", "야식"]],
  [147, "food", "kimchiBab", "김치앤밥", "Kimchi And Bab", -37.8743, 145.0424, "7 Derby Rd, Caulfield East VIC 3145", "콜필드 역·모나시 대학 근처의 아담한 한식당. 든든한 집밥 한 끼 먹기 좋아요.", ["한식", "덮밥", "혼밥"]],
  [148, "food", "gukbap", "이선생 국밥", "Mr Lee's Gukbap", -37.813, 144.9567, "1/535 Little Lonsdale St, Melbourne VIC 3000", "뽀얀 돼지국밥과 순대를 파는 국밥집. 추운 날 뜨끈한 국물 한 그릇이 생각날 때 딱이에요.", ["한식", "국밥", "순대", "혼밥"]],
  [149, "food", "tteokbokki", "야미야미", "Yami Yami", -37.8124, 144.9595, "Shop 3/398 Lonsdale St, Melbourne VIC 3000", "한식과 일식을 함께 파는 캐주얼 식당. 분식부터 덮밥까지 메뉴가 다양해요.", ["한식", "분식", "혼밥"]],
  [150, "food", "gamjatang", "업스테어스 360", "Upstairs360", -37.8098, 144.9605, "Level 1/360 La Trobe St, Melbourne VIC 3000", "라 트로브 거리 2층의 한식 술집. 매운 무뼈닭발·감자탕·아귀찜에 소주 한잔하기 좋아요.", ["한식", "감자탕", "닭발", "술집"]],
  [151, "food", "jjamppong", "박봉숙 시티", "ParkBongSook City", -37.8137, 144.9559, "552 Lonsdale St, Melbourne VIC 3000", "시드니에서 온 한식 주점. 차돌짬뽕과 해물파전이 유명하고 새벽 1시까지 열어요.", ["한식", "짬뽕", "파전", "술집"]],
  [152, "food", "kbbq", "서울가든", "Seoul Garden", -37.8141, 144.9387, "440 Docklands Dr, Docklands VIC 3008", "도클랜즈의 한국식 BBQ 뷔페. 고기와 반찬을 마음껏 가져다 구워 먹을 수 있어 여럿이 가기 좋아요.", ["한식", "고기", "뷔페", "단체"]],
  [153, "food", "charcoalGrill", "BBQ 코드", "BBQ Code", -37.8117, 144.9705, "105 Little Bourke St, Melbourne VIC 3000", "차이나타운 한가운데 있는 숯불 한국식 BBQ. 점심부터 밤 10시까지 숯불 고기를 즐길 수 있어요.", ["한식", "고기", "숯불"]],
  [154, "food", "dolsotBulgogi", "굴작 랩소디", "Guljak Rhapsody", -37.8073, 145.03, "158 High St, Kew VIC 3101", "큐의 아담한 한식당. 숯불 향 가득한 불고기 비빔밥이 대표 메뉴예요.", ["한식", "불고기", "비빔밥"]],
  [155, "food", "wooSamgyup", "본가", "Bornga", -37.8119, 144.967, "Level 1/178 Little Bourke St, Melbourne VIC 3000", "백종원의 한식 BBQ 브랜드. 얇게 썬 우삼겹과 된장찌개가 대표 메뉴예요.", ["한식", "고기", "우삼겹"]],
].map(([id, category, art, name, engName, lat, lng, address, desc, tags]) => ({ id, category, art, name, engName, lat, lng, address, desc, tags }));

const DEFAULT_COMMENTS = {
  1: [{ author: "멜버른산책자", text: "비 오는 날 돔 아래 앉아 책 읽으면 시간 가는 줄 몰라요", date: "2026.11.12" }],
  2: [{ author: "크루아상러버", text: "아침 8시 30분쯤 가니까 갓 나온 아몬드 크루아상 바로 겟!", date: "2026.11.20" }],
  4: [{ author: "트램여행", text: "35번 무료 시티 서클 트램 타고 지나가며 사진 찍기 좋아요", date: "2026.11.25" }]
};

// 처음 보여줄 순서: 유명한 곳부터 (앞쪽일수록 앞 페이지)
const POPULAR_ORDER = [
  4, 1, 3, 8, 2, 15, 16, 7, 23, 125, 123, 9, 22, 24, 33, 10, 17, 19, 18, 5, 34, 26,
  25, 12, 35, 45, 29, 36, 37, 41, 28, 83, 21, 13, 14, 30, 31, 66, 84, 85, 86, 79,
  77, 78, 6, 32, 43, 27, 20, 38, 39, 40, 47, 99, 88, 91, 115, 118, 107, 108, 92, 109,
  110, 58, 60, 64, 56, 69, 59, 55, 54, 67, 57, 113, 103, 111, 105, 106, 90, 112, 98, 94,
  87, 62, 75, 73, 74, 48, 46, 42, 49, 44, 11, 100, 101, 96, 95, 93, 97, 102, 89, 104,
  116, 114, 119, 120, 122, 117, 65, 61, 63, 68, 70, 71, 72, 76, 80, 81, 82, 50, 52, 51,
  53, 121
];

// 문 닫은 곳: 지도에서는 빼되 데이터·그림·사진은 그대로 남겨 둬요 (다시 열면 여기서 지우면 돼요)
// 값은 이 날부터 숨겨요
const RETIRED_PLACES = {
  100: "2022-08-01", // 가지 (Gazi) 폐업
  96: "2027-01-01",  // 통카 (Tonka) 2026-12-31 마지막 영업
  120: "2026-12-05", // 좀 코너 (Jom Corner) 영구 폐업
  100013: "2026-12-08" // Albert Park: 39번 앨버트 파크 호수와 중복으로 추가됨
};

// 맛집 종류 (한식·일식·중식…): 원래 있던 곳은 직접 정해 두고, 새로 추가된 곳은 태그·설명으로 짐작해요
const CUISINE_IDS = {
  jp: [88, 109, 101, 89, 119], cn: [84, 91, 90, 112],
  asia: [5, 86, 115, 118, 98, 96, 97, 102, 120, 121, 100012, 100014], it: [6, 105, 106, 87, 104],
  west: [99, 107, 108, 92, 110, 103, 111, 94, 100, 85, 145, 100011], bar: [142, 113, 141, 93, 95],
  kr: [146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 100008, 100015]
};

// 사람들이 추가한 장소 중 위치·주소가 틀린 것 바로잡기
const PLACE_FIX = {
  100007: { lat: -37.80615, lng: 144.95690, address: "155 Victoria St, Melbourne VIC 3000" }, // Passages Coffee
  100010: { address: "131 A'Beckett St, Melbourne VIC 3000" } // Oko Cafe
};

const FAMOUS_IDS = [1, 3, 4, 7, 8, 10, 13, 15, 16, 17, 19, 21, 23, 24, 33, 35, 36, 123, 125, 126];

// 위키 사진 대신 직접 고른 사진을 쓰는 장소
const PLACE_PHOTOS = {
  39: { url: "photos/albert-park.jpg", source: "Visit Melbourne", link: "https://www.visitmelbourne.com/regions/melbourne/see-and-do/nature-and-wildlife/national-parks-and-reserves/albert-park" },
  150: { url: "photos/upstairs360.jpg", source: "Corner", link: "https://www.corner.inc/place/pQWwz3xcoyDK" },
  100009: { url: "photos/regulars.jpg", source: "Visit Victoria", link: "https://www.visitvictoria.com/regions/melbourne/eat-and-drink/cafes-and-bakeries/vv-regulars" },
  100010: { url: "photos/oko-cafe.jpg", source: "Laura Angelia", link: "https://laurangelia.com/oko-cafe-melbourne/" },
  100005: { url: "photos/secondipity.jpg", source: "Brew Atlas", link: "https://brewatlas.co/melbourne/cafes/secondipity-roasters" },
  147: { url: "photos/kimchi-and-bab.jpg", source: "Yelp", link: "https://m.yelp.com/biz/kimchi-and-bab-caulfield-east" },
  149: { url: "photos/yami-yami.jpg", source: "Yelp", link: "https://m.yelp.com/biz/yami-yami-melbourne-3" },
  154: { url: "photos/guljak-rhapsody.jpg", source: "OpenTable", link: "https://www.opentable.com/r/guljak-rhapsody-kew" },
  100011: { url: "photos/big-earles.jpg", source: "Mamma Knows South", link: "https://mammaknowssouth.com.au/eats-1/big-earles-roadhouse-bbq-port-melbourne" },
  100002: { url: "photos/the-flour.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/the-flour-melbourne" },
  100003: { url: "photos/phined-coffee.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/phined-coffee" },
  100004: { url: "photos/tone-coffee.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/tone-coffee-roasters" },
  100006: { url: "photos/cafe-279.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/279" },
  100007: { url: "photos/passages-coffee.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/passages-coffee" },
  100008: { url: "photos/bottari.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/bottari" },
  100014: { url: "photos/lulus.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/lulus-char-koay-teow" },
  100015: { url: "photos/bandak-chicken.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/bandak-chicken" },
  100012: { url: "photos/thai-town.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/thai-town-melbourne" },
  125: { url: "photos/phillip-island.jpg", source: "Tourism Australia", link: "https://www.australia.com/en/places/melbourne-and-surrounds/guide-to-phillip-island.html" },
  1: { url: "photos/state-library.jpg", source: "State Library Victoria", link: "https://www.slv.vic.gov.au/visit/history-our-building" },
  51: { url: "photos/library-at-the-dock.jpg", source: "Hayball", link: "https://www.hayball.com.au/projects/docklands-library/" },
  126: { url: "photos/puffing-billy.jpg", source: "Puffing Billy Railway", link: "https://puffingbillyrailway.org.au/experiences/" },
  2: { url: "photos/lune.jpg", source: "Explore Fish Lane", link: "https://explorefishlane.com.au/the-latest/lune-croissanterie/" },
  100001: { url: "photos/convoy.jpg", source: "Mamma Knows West", link: "https://www.mammaknowswest.com.au/mammasyummies-content/convoycafe" },
  24: { url: "photos/skydeck.jpg", source: "Visit Melbourne", link: "https://kr.visitmelbourne.com/regions/melbourne/see-and-do/art-and-culture/architecture-and-design/melbourne-skydeck" },
  50: { url: "photos/city-library.jpg", source: "Seniors in Melbourne", link: "https://seniorsinmelbourne.com.au/city-library/" },
  84: { url: "photos/commons-84.jpg", author: "Orangesclub", license: "CC BY-SA 4.0", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Flower_Drum_Melbourne.jpg" },
  25: { url: "photos/southbank-promenade.jpg", source: "Left Bank Melbourne", link: "https://www.leftbankmelbourne.com.au/a-delicious-detour-through-southbank/" },
  144: { url: "photos/werribee-park.jpg", source: "Tripadvisor", link: "https://www.tripadvisor.co.kr/Attraction_Review-g504339-d13088991-Reviews-Werribee_Park-Werribee_Greater_Melbourne_Victoria.html" },
  123: { url: "photos/great-ocean-road.jpg", source: "Audley Travel", link: "https://www.audleytravel.com/australia/places-to-go/victoria/the-great-ocean-road" },
  130: { url: "photos/point-ormond.jpg", source: "Concrete Playground", link: "https://concreteplayground.com/melbourne/things-to-do/point-ormond-lookout" },
  85: { url: "photos/commons-85.jpg", author: "Rexness", license: "CC BY-SA 2.0", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Movida_(4508426794).jpg" },
  47: { url: "photos/melbourne-central.jpg", source: "Shopping Centre News", link: "https://shoppingcentrenews.com.au/feature-stories/melbourne-central-continues-to-expand-with-over-40-new-stores-in-2022/" },
  79: { url: "photos/commons-79.jpg", license: "Public domain", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Brunetti_-_An_Italian_Style_Cafe_in_Carlton.jpg" },
  18: { url: "photos/melbourne-museum.jpg", source: "whichmuseum", link: "https://whichmuseum.com/museum/melbourne-museum-17534" },
  38: { url: "photos/south-melbourne-market.jpg", source: "Mamma Knows South", link: "https://mammaknowssouth.com.au/markets/night-market-south-melbourne-market" },
  26: { url: "photos/arts-centre.jpg", source: "Victoria Hotel", link: "https://www.victoriahotel.com.au/things-to-do/arts-centre-melbourne/" },
  12: { url: "photos/bourke-street-mall.jpg", source: "Expedia", link: "https://www.expedia.com.au/Bourke-Street-Mall-Melbourne-Central-Business-District.d6150213.Attraction" },
  30: { url: "photos/acdc-lane.jpg", source: "Visit Victoria", link: "https://www.visitvictoria.com/regions/melbourne/destinations/streets/vv-acdc-lane" },
  129: { url: "photos/westgate-park.jpg", source: "Essendon Camera Club", link: "https://essendoncameraclub.org.au/event/mornington-peninsula-saturday-11-october-2025-2/" },
  11: { url: "photos/royal-arcade.jpg", source: "Royal Arcade", link: "https://royalarcade.com.au/pages/leasing" },
  8: { url: "photos/hosier-lane.jpg", source: "mlp Photography", link: "https://maltpadaderson.com/2015/11/25/hosier-lane-street-art-november-updates/" },
  27: { url: "photos/birrarung-marr.jpg", source: "Time Out", link: "https://www.timeout.com/melbourne/things-to-do/birrarung-marr" },
  128: { url: "photos/the-pillars.jpg", source: "MP News", link: "https://www.mpnews.com.au/2017/01/30/fencing-off-the-pillars/" },
  133: { url: "photos/great-escape.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/things-to-do/the-great-escape" },
  124: { url: "photos/carlton-gardens.jpg", source: "Visit Melbourne", link: "https://www.visitmelbourne.com/regions/melbourne/see-and-do/nature-and-wildlife/parks-and-gardens/vv-carlton-gardens" },
  143: { url: "photos/333-collins.jpg", source: "Collins Street", link: "https://www.collinsstreet.com.au/trader/333-collins-st/" },
  114: { url: "photos/wooss.jpg", source: "Polyflor", link: "https://www.polyflor.com.au/commercial/wooss-cafe" },
  53: { url: "photos/kathleen-syme.jpg", source: "Harris HMC", link: "https://www.harrishmc.com.au/projects/kathleen-syme-library-and-community-centre/" },
  135: { url: "photos/north-melbourne-library.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/things-to-do/north-melbourne-library" },
  136: { url: "photos/little-library.jpg", source: "Street Library Australia", link: "https://streetlibrary.org.au/melbourne-central-little-library-literary-gem-in-cbd/" },
  138: { url: "photos/east-melbourne-library.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/things-to-do/east-melbourne-library" },
  134: { url: "photos/narrm-ngarrgu.jpg", source: "Six Degrees Architects", link: "https://www.sixdegrees.com.au/projects/queen-victoria-market-munro-site/" },
  5: { url: "photos/flickr-5.jpg", author: "Bex.Walton", license: "CC BY 2.0", source: "Flickr", link: "https://www.flickr.com/photos/7831824@N04/26743202049" },
  88: { url: "photos/flickr-88.jpg", author: "avlxyz", license: "CC BY-NC-SA 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/14596243200" },
  55: { url: "photos/flickr-55.jpg", author: "Bex.Walton", license: "CC BY 2.0", source: "Flickr", link: "https://www.flickr.com/photos/7831824@N04/26743245799" },
  103: { url: "photos/flickr-103.jpg", author: "dave.see", license: "CC BY 2.0", source: "Flickr", link: "https://www.flickr.com/photos/9639178@N08/15999683111" },
  106: { url: "photos/flickr-106.jpg", author: "insatiablemunch", license: "CC BY 2.0", source: "Flickr", link: "https://www.flickr.com/photos/48041244@N05/14935131712" },
  62: { url: "photos/flickr-62.jpg", author: "inju", license: "CC BY-NC-SA 2.0", source: "Flickr", link: "https://www.flickr.com/photos/35468141938@N01/32761017012" },
  73: { url: "photos/flickr-73.jpg", author: "avlxyz", license: "CC BY-NC 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/51964360084" },
  100: { url: "photos/flickr-100.jpg", author: "avlxyz", license: "CC BY-NC 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/18174346073" },
  120: { url: "photos/flickr-120.jpg", author: "avlxyz", license: "CC BY-NC 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/54168086174" },
  61: { url: "photos/flickr-61.jpg", author: "duncan", license: "CC BY-NC 2.0", source: "Flickr", link: "https://www.flickr.com/photos/34427470616@N01/31471736987" },
  72: { url: "photos/flickr-72.jpg", author: "avlxyz", license: "CC BY-NC-SA 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/14449413495" },
  75: { url: "photos/flickr-75.jpg", author: "avlxyz", license: "CC BY-NC 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/48616587313" },
  80: { url: "photos/flickr-80.jpg", author: "avlxyz", license: "CC BY-SA 2.0", source: "Flickr", link: "https://www.flickr.com/photos/10559879@N00/4249630975" },
  83: { url: "photos/american-doughnut-kitchen.jpg", source: "Concrete Playground", link: "https://concreteplayground.com/melbourne/event/american-doughnut-kitchen-70th-birthday" },
  107: { url: "photos/attica.jpg", source: "Condé Nast Traveler", link: "https://www.cntraveler.com/restaurants/ripponlea/attica" },
  34: { url: "photos/st-kilda-pier.jpg", source: "Visit Victoria", link: "https://www.visitvictoria.com/regions/melbourne/see-and-do/art-and-culture/history-and-heritage/st-kilda-pier-and-breakwater" },
  86: { url: "photos/supernormal.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/supernormal" },
  108: { url: "photos/vue-de-monde.jpg", source: "ArchitectureAU", link: "https://architectureau.com/articles/vue-de-monde-melbourne/" },
  110: { url: "photos/rockpool.jpg", source: "Condé Nast Traveler", link: "https://www.cntraveler.com/restaurants/melbourne/rockpool-bar-and-grill" },
  113: { url: "photos/rooftop-bar.jpg", source: "Hidden City Secrets", link: "https://www.hiddencitysecrets.com.au/melbourne/rooftop-bar-melbourne/" },
  87: { url: "photos/grossi-florentino.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/florentino" },
  94: { url: "photos/cumulus.jpg", source: "Cumulus Inc.", link: "https://www.cumulusinc.com.au/" },
  96: { url: "photos/tonka.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/tonka" },
  98: { url: "photos/lucy-liu.jpg", source: "Concrete Playground", link: "https://concreteplayground.com/melbourne/bars/lucy-liu-kitchen-bar" },
  95: { url: "photos/bar-lourinha.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/bars/bar-lourinha" },
  97: { url: "photos/coda.jpg", source: "Visit Victoria", link: "https://www.visitvictoria.com/regions/melbourne/eat-and-drink/restaurants/coda-melbourne" },
  119: { url: "photos/omi-380.jpg", source: "OMI", link: "https://www.omiwagyu.com.au/" },
  142: { url: "photos/music-room.jpg", source: "The Local Project", link: "https://thelocalproject.com.au/articles/music-room-by-dion-hall-issue-13-feature-the-local-project/" },
  141: { url: "photos/whitehart.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/whitehart-bar" },
  121: { url: "photos/pho-sac.jpg", source: "EatClub", link: "https://eatclub.com.au/venue/pho-sac-cbd" },
  59: { url: "photos/seven-seeds.jpg", source: "Seven Seeds", link: "https://sevenseeds.com.au/pages/seven-seeds-carlton" },
  78: { url: "photos/gelato-messina.jpg", source: "Gelato Messina", link: "https://gelatomessina.com/pages/stores/fitzroy" },
  58: { url: "photos/hardware-societe.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/food-and-drink/article/hardware-societe-moves-spacious-new-home" },
  60: { url: "photos/proud-mary.jpg", source: "Alt Dairy Co", link: "https://altdairyco.com/au/community/the-local-pour-proud-mary" },
  64: { url: "photos/top-paddock.jpg", source: "Darling Group", link: "https://darlinggroup.com.au/top-paddock/" },
  56: { url: "photos/brother-baba-budan.jpg", source: "The Cravings Never Stop", link: "https://thecravingsneverstop.wordpress.com/2015/05/10/brother-baba-budan/" },
  69: { url: "photos/st-ali.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/south-melbourne/cafes/st-ali" },
  57: { url: "photos/degraves-espresso.jpg", source: "Visit Melbourne", link: "https://www.visitmelbourne.com/regions/melbourne/eat-and-drink/cafes-and-bakeries/vv-degraves-espresso" },
  74: { url: "photos/mork.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/north-melbourne/cafes/mork-chocolate-brew-house" },
  122: { url: "photos/maverick.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/maverick" },
  65: { url: "photos/auction-rooms.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/food-and-drink/article/auction-rooms-sold-st-ali" },
  116: { url: "photos/matcha-kobo.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/matcha-kobo" },
  54: { url: "photos/patricia.jpg", source: "Concrete Playground", link: "https://concreteplayground.com/melbourne/restaurants/patricia-coffee-brewers" },
  81: { url: "photos/everyday-coffee.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/collingwood/cafes/everyday-coffee" },
  68: { url: "photos/dukes.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/cafes/dukes-coffee-roasters-ross-house" },
  71: { url: "photos/krimper.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/cafes/krimper" },
  82: { url: "photos/operator25.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/operator-25" },
  109: { url: "photos/mr-miyagi.jpg", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/mr-miyagi" },
  127: { url: "photos/alba.jpg", source: "Alba Thermal Springs", link: "https://albathermalsprings.com.au/alba-experiences/hot-springs/" },
  70: { url: "photos/manchester-press.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/food-and-drink/article/manchester-press-opens-rankins-lane" },
  100000: { url: "photos/foremost-coffee.jpg", source: "Corner", link: "https://www.corner.inc/place/p7XvNK9QBtAr" },
  76: { url: "photos/monk-bodhi-dharma.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/balaclava/cafes/monk-bodhi-dharma" },
  6: { url: "photos/tipo-00.jpg", source: "Tipo 00", link: "https://www.tipo00.com.au/" },
  99: { url: "photos/mamasita.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/mamasita" },
  92: { url: "photos/gimlet.jpg", source: "Visit Victoria", link: "https://www.visitvictoria.com/regions/melbourne/eat-and-drink/restaurants/gimlet" },
  91: { url: "photos/hutong.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/hu-tong" },
  105: { url: "photos/doc-pizza.jpg", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/doc-pizza-and-mozzarella-bar" },
  90: { url: "photos/shandong-mama.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/shandong-mama" },
  112: { url: "photos/shanghai-street.jpg", source: "Tripadvisor", link: "https://www.tripadvisor.com.au/LocationPhotoDirectLink-g255100-d3511799-i118527249-Shanghai_Street-Melbourne_Victoria.html" },
  101: { url: "photos/kisume.jpg", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/kisume" },
  104: { url: "photos/tiamo.jpg", source: "Concrete Playground", link: "https://concreteplayground.com/melbourne/restaurants/tiamo" },
  77: { url: "photos/pidapipo.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/shops/pidapipo-cbd" },
  66: { url: "photos/pellegrinis.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/cafes/pellegrinis" },
  115: { url: "photos/pho-thin.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/pho-thin" },
  93: { url: "photos/embla.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/embla" },
  118: { url: "photos/mamak.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/mamak" },
  111: { url: "photos/stalactites.jpg", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/stalactites-restaurant" },
  102: { url: "photos/soi-38.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/restaurants/soi-38" },
  145: { url: "photos/hella-good.jpg", author: "Graham Denholm", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/hella-good" },
  146: { url: "photos/dosirock.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/dosirock" },
  148: { url: "photos/mr-lees-gukbap.jpg", author: "Stephanie Imlach", source: "Time Out", link: "https://www.timeout.com/melbourne/restaurants/mr-lees-foods" },
  151: { url: "photos/parkbongsook.jpg", source: "ParkBongSook", link: "https://parkbongsook.com.au/branches/melbourne-cbd/" },
  152: { url: "photos/seoul-garden.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/seoul-garden-korean-bbq-buffet" },
  153: { url: "photos/bbq-code.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/bbq-code" },
  155: { url: "photos/bornga.jpg", source: "What's On Melbourne", link: "https://whatson.melbourne.vic.gov.au/eat-and-drink/bornga" },
  63: { url: "photos/kettle-black.jpg", source: "The Kettle Black", link: "https://thekettleblack.com.au/" },
  117: { url: "photos/breadclub.jpg", source: "Broadsheet", link: "https://www.broadsheet.com.au/melbourne/food-and-drink/article/bread-club-crosses-river-open-second-mint-green-bakery-albert-park" },
  140: { url: "photos/o3-southbank.jpg", source: "Mamma Knows Melbourne", link: "https://mammaknowsmelbourne.com.au/eats/o3-queensbridge-street-southbank" },
  67: { url: "photos/commons-67.jpg", author: "Rob Deutscher", license: "CC BY 2.0", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Hopetoun_Tea_Rooms.jpg" },   
  89: { url: "photos/commons-89.jpg", author: "ウィ貴公子", license: "CC BY-SA 4.0", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Shujinko_Elizabeth_Melbourne_CBD_May_2,_2025_202505021120_IMG_5026.jpg" },
  40: { url: "photos/commons-40.jpg", author: "Gracchus250", license: "CC BY-SA 4.0", source: "Wikimedia Commons", link: "https://commons.wikimedia.org/wiki/File:Melbourne_School_of_Design_facade,_University_of_Melbourne,_2018.jpg" }
};

// 영업시간: 각 장소 공식 사이트·구글 지도 등에서 찾아 직접 적어 둬요 (2026년 12월 기준)
const MANUAL_HOURS = {
  114: "Mo-Th,Su 10:00-22:00; Fr,Sa 10:00-23:00", // 우스
  2: "Mo-Fr 07:30-15:00; Sa,Su 08:00-15:00", // 룬 크루아상
  54: "Mo-Fr 07:00-16:00", // 패트리샤 커피 브루어스
  55: "Mo 07:00-15:00; Tu-Sa 07:00-16:00; Su 08:00-16:00", // 마켓 레인 커피
  56: "Mo-We 07:00-17:00; Th,Fr 07:00-18:00; Sa,Su 08:00-18:00", // 브라더 바바 부단
  57: "Mo-Su 08:00-17:00", // 디그레이브스 에스프레소
  58: "Mo-Fr 07:30-15:00; Sa,Su 08:00-15:00", // 하드웨어 소시에테
  59: "Mo-Fr 07:00-17:00; Sa,Su 08:00-17:00", // 세븐 시즈
  60: "Mo-Fr 07:00-16:00; Sa,Su 08:00-16:00", // 프라우드 메리
  61: "Mo-Fr 07:00-15:30; Sa,Su 08:00-15:30", // 인더스트리 빈스
  145: "Su-Th 11:00-00:00; Fr,Sa 11:00-05:00", // 헬라 굿 (Time Out 기준)
  146: "Mo-Su 17:00-02:00", // 도시락 (What's On 기준)
  147: "Mo-Fr 12:00-21:00", // 김치앤밥 (AGFG 기준, 주말 휴무)
  148: "Mo-Su 11:00-15:00,17:00-22:00", // 이선생 국밥 시티점
  149: "Mo-We,Fr-Su 12:00-22:00; Th 12:00-21:00", // 야미야미 (Yelp 기준)
  150: "Mo-Th 17:30-23:30; Fr,Sa 17:30-02:00", // 업스테어스360 (일 휴무)
  151: "Mo-Th 11:00-15:00,16:00-01:00; Fr-Su 11:00-01:00", // 박봉숙 시티 (공식 사이트)
  152: "Mo-Th 12:00-15:00,17:00-21:00; Fr 12:00-15:00,17:00-21:30; Sa 11:30-21:30; Su 11:30-21:00", // 서울가든
  153: "Mo-Su 12:00-22:00", // BBQ 코드
  154: "Mo-Sa 11:30-14:30,17:00-23:00", // 굴작 랩소디 (공식 사이트)
  155: "Mo-Th 17:00-23:00; Fr,Sa 11:30-15:00,16:30-23:00; Su 11:30-15:00,16:30-22:30", // 본가
  62: "Mo-Fr 07:00-17:00; Sa,Su 07:30-17:00", // 하이어 그라운드
  63: "Mo-Fr 07:00-16:00; Sa,Su 08:00-16:00", // 더 케틀 블랙
  64: "Mo-Fr 07:00-16:00; Sa,Su 08:00-16:00", // 탑 패덕
  65: "Mo-Fr 07:00-17:00; Sa,Su 07:30-17:00", // 옥션 룸스
  66: "Mo-Th 08:00-21:00; Fr,Sa 08:00-22:00", // 펠레그리니스 에스프레소 바
  68: "Mo-Fr 08:00-15:00; Sa 09:00-16:00", // 듀크스 커피 로스터스
  69: "Mo-Su 07:00-17:00", // 세인트 알리
  70: "Mo-Fr 07:00-17:00; Sa,Su 09:00-17:00", // 맨체스터 프레스
  71: "Mo-Fr 07:00-17:00; Sa,Su 08:00-16:00", // 크림퍼
  72: "Mo-Fr 08:00-14:00", // 트래블러
  73: "Mo-Su 07:00-17:00", // 코드 블랙 커피
  74: "Tu-Sa 08:00-17:00; Su 09:00-17:00", // 뫼르크 초콜릿
  75: "Mo-Su 07:30-15:00", // 티볼리 로드 베이커리
  76: "Mo-Fr 07:00-17:00; Sa,Su 08:00-17:00", // 몽크 보디 다르마
  77: "Mo-Su 12:00-23:00", // 피다피포
  78: "Mo,Tu,Su 12:00-22:30; We,Th 12:00-23:00; Fr,Sa 12:00-23:30", // 젤라또 메시나
  79: "Mo-Th,Su 06:00-23:00; Fr,Sa 06:00-24:00", // 브루네티
  80: "Mo-We 07:30-19:00; Th,Fr 07:30-21:00; Sa 08:30-19:00; Su 09:30-19:00", // 센서리 랩
  81: "Mo-Sa 07:00-16:00; Su 08:00-16:00", // 에브리데이 커피
  82: "Mo-Fr 07:00-16:00; Sa,Su 08:00-16:00", // 오퍼레이터25
  83: "Tu,Th,Fr 07:00-15:00; Sa 06:00-16:00; Su 07:00-16:00", // 아메리칸 도넛 키친
  116: "Mo-Su 11:00-21:00", // 말차 코보
  117: "Mo-Fr 07:00-15:00; Sa 08:00-15:00; Su 08:00-14:00", // 브레드 클럽
  122: "Mo-Fr 07:00-15:30; Sa,Su 07:00-15:00", // 매버릭
  100000: "Mo-Fr 07:00-15:00; Sa,Su 07:30-15:00", // Foremost coffee St Kilda Rd
  100001: "Mo-Fr 07:00-16:00; Sa,Su 08:00-16:00", // Convoy Moonee Ponds
  100002: "Th,Fr 10:00-16:00; Sa,Su 10:00-17:00", // The Flour
  100003: "Mo-Fr 07:00-15:00; Sa,Su 08:00-16:00", // Phined Coffee
  100004: "Mo-Fr 07:30-15:30; Sa,Su 08:30-16:30", // Tone Coffee Roasters
  100006: "Mo-Fr 07:00-15:00; Sa,Su 08:00-15:00", // 279
  100007: "Tu,Th-Su 08:00-16:30; We 08:00-15:30", // Passages Coffee
  100008: "Tu-Su 10:00-18:00", // Bottari
  100009: "Mo-Su 09:00-16:00", // Regulars (Broadsheet)
  100010: "Mo-Fr 07:30-17:00; Sa,Su 08:00-17:00", // Oko Cafe (Laura Angelia)
  100005: "Mo-Fr 07:00-16:00; Sa,Su 09:00-16:00", // Secondipity (Google)
  121: "Mo-Su 10:00-21:00", // 퍼 삭 CBD (Google)
  67: "Mo-Fr 09:00-17:30; Sa 10:00-17:00", // 호프턴 베이크숍 임시 운영, 일 휴무 (Google)
  100011: "We,Th 10:00-14:00; Fr,Sa 10:00-20:00; Su 11:00-15:00", // Big Earle's (Mamma Knows South)
  12: "24/7", // 버크 스트리트 몰 (거리)
  87: "Mo-Th 17:30-21:30; Fr-Su 12:00-14:30,17:30-21:30", // 플로렌티노 (Broadsheet)
  96: "Tu 18:00-22:30; We-Sa 12:00-15:00,18:00-22:30", // 통카 (Broadsheet)
  102: "Mo-Su 11:00-15:00,17:00-22:00", // 소이 38 (Broadsheet)
  100014: "Mo-Th 11:00-20:00; Fr,Sa 11:00-20:30; Su 10:30-15:30", // Lulu's (What's On)
  100015: "Mo,We-Su 16:00-21:00; Tu off", // Bandak Chicken (What's On)
  100012: "Mo-Th 12:00-21:00; Fr,Sa 12:00-24:00; Su 12:00-21:00", // Thai Town
  5: "Mo-Th,Su 11:00-23:00; Fr,Sa 11:00-23:30", // 친친
  6: "Mo-Sa 11:30-22:00", // 티포 00
  84: "Mo-Sa 12:00-15:00,18:00-23:00; Su 18:00-22:30", // 플라워 드럼
  140: "Mo-Su 10:00-21:00", // O3 사우스뱅크
  85: "Mo-Th,Su 12:00-15:00,17:00-22:00; Fr,Sa 12:00-15:00,17:00-22:30", // 모비다
  86: "Mo-Th,Su 12:00-23:00; Fr,Sa 12:00-24:00", // 슈퍼노멀
  88: "Mo-Su 11:30-22:00", // 하카타 겐스케
  89: "Mo,Tu,Th,Su 11:00-22:30; We 17:00-22:30; Fr,Sa 11:00-00:30", // 슈진코
  90: "Mo-Su 11:00-21:30", // 산둥 마마
  91: "Mo-Sa 11:30-15:00,17:30-23:00; Su 11:30-15:00,17:30-22:30", // 후통 덤플링 바
  92: "Mo-Th,Su 12:00-24:00; Fr,Sa 12:00-01:00", // 김렛
  93: "Mo,Tu 15:00-24:00; We-Sa 12:00-24:00", // 엠블라
  94: "Mo-Fr 07:00-23:00; Sa,Su 08:00-23:00", // 큐뮬러스 잉크
  95: "Mo,Su 12:00-21:00; Tu-Th 12:00-23:00; Fr,Sa 12:00-24:00", // 바 루리냐
  97: "Mo-Su 12:00-15:00,18:00-22:30", // 코다
  98: "Mo-Su 11:30-23:00", // 루시 리우
  99: "Tu-Th 17:00-23:00; Fr,Sa 11:30-15:00,17:30-23:00; Su 17:30-23:00", // 마마시타
  101: "Mo 17:00-23:00; Tu-Su 12:00-15:00,17:00-23:00", // 키수메
  103: "Mo-Sa 11:00-21:00", // 앤드루스 햄버거스
  104: "Mo-Su 12:00-21:30", // 티아모
  105: "Mo-Su 12:00-21:00", // D.O.C 피자 칼턴
  106: "Mo-Su 12:00-23:00", // 400 그라디
  107: "Tu-Sa 18:00-22:00", // 아티카
  108: "We,Th 18:00-24:00; Fr,Sa 12:00-24:00", // 뷔 드 몽드
  109: "We-Su 12:00-23:00", // 미스터 미야기
  110: "Mo-We 12:00-14:30,18:00-21:00; Th 12:00-14:30,18:00-21:30; Fr,Sa 12:00-14:30,18:00-22:00; Su 12:00-14:30,17:30-21:00", // 록풀 바 앤 그릴
  111: "Mo-Th,Su 11:00-24:00; Fr,Sa 11:00-02:00", // 스탈락티츠
  112: "Mo-Su 11:30-20:30", // 상하이 스트리트
  113: "Mo-Th,Su 12:00-01:00; Fr,Sa 12:00-03:00", // 루프탑 바
  115: "Mo-Su 10:30-20:30", // 퍼 틴
  118: "Mo-Su 11:30-14:30,17:30-21:30", // 마막
  119: "Mo-Th,Su 10:00-21:00; Fr,Sa 10:00-23:00", // 오미 380
  141: "Mo-We,Su 12:00-23:00; Th 12:00-24:00; Fr,Sa 12:00-01:00", // 화이트하트 바
  142: "Mo-Fr 16:00-03:00; Sa,Su 14:00-03:00", // 뮤직 룸
  1: "Mo-Su 10:00-18:00", // 빅토리아 주립 도서관
  51: "Mo-Th 10:00-19:00; Fr 13:00-18:00; Sa 10:00-16:00; Su 12:00-16:00", // 라이브러리 앳 더 독
  139: "Mo,Tu,Th 10:00-18:00; We 10:00-20:00; Fr 10:00-16:00; Sa 10:00-14:00", // 멜버른 아테네움 도서관
  47: "Mo-We,Sa,Su 10:00-19:00; Th,Fr 10:00-21:00", // 멜버른 센트럴
  136: "Mo-We,Sa,Su 10:00-19:00; Th,Fr 10:00-21:00", // 리틀 라이브러리
  3: "Tu,Th,Fr 06:00-15:00; Sa 06:00-16:00; Su 09:00-16:00", // 퀸 빅토리아 마켓
  10: "Mo-Th 08:00-18:00; Fr 08:00-20:00; Sa 08:00-17:00; Su 09:00-17:00", // 블록 아케이드
  11: "Mo-Fr 07:00-20:30; Sa 08:00-19:00; Su 09:00-19:00", // 로열 아케이드
  134: "Mo-Fr 10:00-18:00; Sa 10:00-16:00; Su 12:00-16:00", // 남 응가르구 도서관
  138: "Mo,We,Th 10:00-18:00; Tu 13:00-20:00; Fr 13:00-18:00; Sa 10:00-16:00; Su 14:00-17:00", // 이스트 멜버른 도서관
  13: "Mo-Fr 10:00-17:00; Sa 10:00-16:00", // 세인트 폴 대성당
  14: "Mo-Fr 06:30-17:30; Sa,Su 07:30-19:30", // 세인트 패트릭 대성당
  15: "Mo-Su 10:00-17:00", // 빅토리아 국립 미술관
  16: "Mo-Su 07:30-19:30", // 로열 보타닉 가든
  28: "Mo-Su 09:30-18:00", // 씨라이프 멜버른 아쿠아리움
  17: "Mo-Su 10:00-17:00", // 슈라인 오브 리멤브런스
  18: "Mo-Su 10:00-17:00", // 멜버른 박물관
  21: "Mo-Fr 08:30-17:30", // 빅토리아 주 의사당
  24: "Mo-Su 12:00-22:00", // 유레카 스카이덱
  29: "Mo-Su 10:00-17:00", // 올드 멜버른 감옥
  38: "We,Sa,Su 08:00-16:00; Fr 08:00-17:00", // 사우스 멜버른 마켓
  42: "Tu,Th-Sa 07:00-17:00; Su 08:00-15:00", // 프라란 마켓
  45: "Mo-Su 09:00-17:00", // 멜버른 동물원
  46: "Mo-Su 10:00-17:00", // 이민 박물관
  48: "Mo-Su 07:30-22:00", // 애버츠퍼드 컨벤트
  127: "Mo-Su 07:00-22:00", // 알바 온천
  131: "Mo-Su 10:00-17:00", // 이안 포터 센터: NGV 오스트레일리아
  132: "Mo-Su 10:00-17:00", // ACMI
  144: "Mo-Su 10:00-17:00" // 웨리비 파크 맨션
};

// 문 닫거나 옮긴 곳 (2026년 12월 확인)
const PLACE_NOTICES = {
  50: { ko: "리노베이션으로 휴관 중이에요. 예약 도서 수령·반납만 돼요.", en: "Closed for renovation. Holds pickup and returns only." },
  67: { ko: "본관(421 Bourke St) 공사 중이라 바로 옆 골목 20-22 McKillop St 베이크숍에서 운영해요. 일요일 휴무.", en: "While the Bourke St tea rooms are renovated, it runs from the Bake Shop next door at 20-22 McKillop St. Closed Sundays." },
  96: { ko: "2026년 12월 31일(목)이 마지막 영업일이에요.", en: "Final service is Thursday 31 December 2026." },
};
