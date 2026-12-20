// 10種類の魚の名前
const fishNames = [
    "ヤシガニ",
    "オオサンショウウオ",
    "ピラルクー",
    "ランチュウ",
    "ビワコオオナマズ",
    "チョウザメ",
    "ミヤコタナゴ",
    "アユ",
    "ウミガメ",
    "オオグソクムシ"
];

// 10種類の魚の画像
const fishImages = [
    "yashigani.PNG",
    "ousansyouuo.PNG",
    "pirakuruu.PNG",
    "rantyuu.PNG",
    "biwakoonamazu.PNG",
    "tyouzame.PNG",
    "miyakotanago.PNG",
    "ayu.PNG",
    "umigame.PNG",
    "ougusokumushi.PNG"
];

// 選択した魚の番号
let selectedFish = null;


// 魚をクリックしたとき
function showPopup(id) {

    if (id < 1 || id > fishNames.length) {
        return;
    }

    selectedFish = id;

    // 魚の名前を表示
    document.getElementById("fishName").textContent =
        fishNames[id - 1];

    // カラー画像を表示
    const popupImage =
        document.getElementById("popupFishImage");

    popupImage.src = fishImages[id - 1];
    popupImage.alt = fishNames[id - 1];

    // ポップアップを開く
    const popup = document.getElementById("popup");

    if (!popup.open) {
        popup.showModal();
    }
}


// 水族館の紹介ページへ移動
function goAquarium() {

    if (selectedFish !== null) {

        window.location.href =
            "aquarium.html?fish=" + selectedFish;

    }
}


// ポップアップを閉じる
function closePopup() {

    const popup = document.getElementById("popup");

    if (popup.open) {
        popup.close();
    }
}
// カラー画像を表示
const popupImage =
    document.getElementById("popupFishImage");

popupImage.onload = function() {
    console.log("画像読み込み成功！");
};

popupImage.onerror = function() {
    console.log("画像読み込み失敗！");
    console.log("読み込み先：", popupImage.src);
};

popupImage.src = new URL(
    fishImages[id - 1],
    document.baseURI
).href;

popupImage.alt = fishNames[id - 1];
