const aquariums = {
  1: {
    images: [
        "images-aquarium/すさみ水族館（建物）.jpeg",
        "images-aquarium/すさみ水族館（建物の中）.jpeg",
        "images-aquarium/すさみ水族館（バス）.jpg"
    ],
    name: "すさみ町立エビとカニの水族館",
    location: "和歌山県すさみ町",
    description: "エビやカニなどの甲殻類を専門に展示する、ユニークな小規模水族館。普段あまり注目されない甲殻類の多様な姿や生態を観察できる。",
    url: "https://ebikani-aquarium.com/"
  },

  2: {
    images: [
        "images-aquarium/赤目滝水族館（建物）.jpg",
        "images-aquarium/赤目滝水族館（建物の中）.webp",
        "images-aquarium/赤目滝水族館（建物の中１）.webp"
    ],
    name: "赤目滝水族館",
    location: "三重県名張市",
    description: "赤目四十八滝の自然に囲まれた水族館。地域の川に生息する淡水魚や両生類を中心に展示しており、特にオオサンショウウオが見どころ。オオサンショウウオなどを紹介する水族館。",
    url: "https://akame-aquarium.com/"
  },
// 3. ピラルクー
3: {
    images: [
      "images-aquarium/みなとやま水族館（建物）.webp",
        "images-aquarium/みなとやま水族館（建物の中）.jpg",
        "images-aquarium/みなとやま水族館（外.webp"
    ],
    name: "みなとやま水族館",
    location: "兵庫県神戸市",
    description: "廃校になった小学校をリノベーションした施設「NATURE STUDIO」内にある水族館。学校の雰囲気を残した空間で、さまざまな水辺の生き物を観察できる。",
    url: "https://minatoyama.jp/"
},

// 4. ランチュウ
4: {
    images: [
        "images-aquarium/金魚のふるさと　郡山金魚資料館(建物).webp",
        "images-aquarium/金魚のふるさと　郡山金魚資料館(中）.jpg",
        "images-aquarium/金魚のふるさと　郡山金魚資料館（外）.webp"
    ],
    name: "金魚のふる里 郡山金魚資料館",
    location: "奈良県大和郡山市",
    description: "金魚の町として知られる大和郡山市にある金魚専門の資料館。さまざまな品種の金魚を展示し、金魚の歴史や養殖文化についても学べる。",
    url: "https://www.kingyoen.com/"
},

// 5. ビワコオオナマズ
5: {
    images: [
        "images-aquarium/小さな水族館 びわこベース(建物）.jpg",
        "images-aquarium/小さな水族館 びわこベース(中).jpg",
        "images-aquarium/小さな水族館 びわこベース（バス）.avif"
    ],
    name: "小さな水族館 びわこベース",
    location: "滋賀県大津市",
    description: "琵琶湖や周辺の水辺に暮らす淡水生物を紹介する小さな水族館。地域の自然環境や生き物について、展示を通して学ぶことができる。",
    url: "https://www.biwako-base.com/"
},

// 6. チョウザメ
6: {
    images: [
        "images-aquarium/世界一ちっちゃな水族館（建物）.jpg",
        "images-aquarium/世界一ちっちゃな水族館（中）.jpg",
        "images-aquarium/世界一ちっちゃな水族館（UFOキャッチャー）.jpeg"
    ],
    name: "世界一ちっちゃな水族館",
    location: "千葉県銚子市",
    description: "銚子海洋研究所に併設された小規模な展示施設。銚子周辺の海に暮らす生き物を紹介しており、コンパクトながら個性的な展示が特徴。",
    url: "https://choshi-aquarium.jimdofree.com/"
},

// 7. ミヤコタナゴ
7: {
    images: [
        "images-aquarium/井の頭自然文化園 .webp",
        "images-aquarium/井の頭自然文化園 (水生物館).jpeg",
        "images-aquarium/井の頭自然文化園 (水生物館)(中）.jpg"
    ],
    name: "井の頭自然文化園 水生物園",
    location: "東京都武蔵野市",
    description: "井の頭自然文化園の一部にある水生生物の展示施設。日本の川や池に暮らす淡水魚、両生類、水生昆虫などを中心に紹介している。",
    url: "https://www.tokyo-zoo.net/inokashira/exhibits/aquatic-life-house/index.html"
},

// 8. アユ
8: {
    images: [
        "images-aquarium/ぎょぎょランド – 豊川市赤塚山公園(建物）.jpg",
        "images-aquarium/ぎょぎょランド – 豊川市赤塚山公園（公園）.jpg",
        "images-aquarium/ぎょぎょランド – 豊川市赤塚山公園(中).jpg"
    ],
    name: "赤塚山公園 ぎょぎょランド",
    location: "愛知県豊川市",
    description: "東三河地域の淡水魚を中心に展示する施設。豊川など地域の水辺に生息する生き物を観察し、身近な自然環境について学ぶことができる。",
    url: "https://www.akatsukayama.jp/facility/gyogyo-land/"
},

// 9. ウミガメ
9: {
    images: [
        "images-aquarium/奄美市大浜海浜公園 | 奄美海洋展示館（建物）.jpeg",
        "images-aquarium/奄美市大浜海浜公園 | 奄美海洋展示館(.jpg",
        "images-aquarium/奄美市大浜海浜公園 | 奄美海洋展示館（中）.jpeg"
    ],
    name: "奄美海洋展示館",
    location: "鹿児島県奄美市",
    description: "奄美大島の海や自然、人々の暮らしについて紹介する展示施設。ウミガメや熱帯魚などを通して、南国の海の豊かな生態系を知ることができる。",
    url: "https://ohama.marutani-amami.com/ocean-exhibition-hall"
},

// 10. オオグソクムシ
10: {
    images: [
        "images-aquarium/竹島水族館(建物).jpg",
        "images-aquarium/竹島水族館（中）.jpg",
        "images-aquarium/ホーム | 竹島水族館(.jpg"
    ],
    name: "竹島水族館",
    location: "愛知県蒲郡市",
    description: "三河湾の生き物や深海生物などを展示する小規模水族館。飼育員によるユニークな手書き解説が人気で、生き物の特徴を楽しく学べる。",
    url: "https://www.takesuideepsea.com/"
}
};

const params = new URLSearchParams(window.location.search);
const fishId = params.get("fish");

const aquarium = aquariums[fishId];

if (aquarium) {
  // 水族館の写真を3枚表示する

document.getElementById("aquariumImage1").src =
    aquarium.images[0];

document.getElementById("aquariumImage2").src =
    aquarium.images[1];

document.getElementById("aquariumImage3").src =
    aquarium.images[2];
    
  document.getElementById("aquariumName").textContent =
    aquarium.name;

  document.getElementById("aquariumLocation").textContent =
    aquarium.location;

  document.getElementById("aquariumDescription").textContent =
    aquarium.description;
}
const officialSite = document.getElementById("officialSite");

if (aquarium && aquarium.url) {
    officialSite.href = aquarium.url;
    officialSite.style.pointerEvents = "auto";
} else {
    officialSite.removeAttribute("href");
    officialSite.style.pointerEvents = "none";
}

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;

    slides.forEach(slide => {
        slide.style.transform = `translateX(-${currentSlide * 100}%)`;
    });
}, 5000);
