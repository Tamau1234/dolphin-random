// --- 設定値 ---
const IMAGE_URLS = [
    // ここに表示したい画像のURLをリストで追加してください。
    // 例:
    "https://qiita-user-contents.imgix.net/https%3A%2F%2Fqiita-image-store.s3.ap-northeast-1.amazonaws.com%2F0%2F969561%2Fbad74c76-b2d6-db1c-23fb-5a66d087715a.png?ixlib=rb-4.0.0&auto=format&gif-q=60&q=75&w=1400&fit=max&s=1edaf483e833b58a75a44c3e84a3a8c5",
    "https://cdn-ak.f.st-hatena.com/images/fotolife/A/AdwaysEngineerBlog/20171213/20171213145134.jpg",
    "https://cdn-ak.f.st-hatena.com/images/fotolife/A/AdwaysEngineerBlog/20171213/20171213145303.gif"
];

// 最小と最大の間隔（ミリ秒）
const MIN_INTERVAL = 1000; // 1秒
const MAX_INTERVAL = 5000; // 5秒

// エフェクト用のクラス（CSSで定義）
const EFFECT_CLASSES = [
    "effect-fade-in", 
    "effect-slide-up", 
    "effect-rotate-scale"
    // 必要に応じてさらに追加できます
];
// ----------------

/**
 * 最小値 (min) から最大値 (max) の間のランダムな整数を生成します。
 */
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 指定された配列からランダムな要素を一つ選択します。
 */
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * ページ上にランダムな画像を作成し、表示します。
 */
function createRandomImage() {
    const imageUrl = getRandomElement(IMAGE_URLS);
    const effectClass = getRandomElement(EFFECT_CLASSES);

    // 画像要素を作成
    const img = document.createElement('img');
    img.src = imageUrl;
    img.style.position = 'fixed';
    img.style.zIndex = '99999'; // 最前面に表示

    // ランダムな位置 (ビューポート内)
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // 画像サイズもランダムにする (例: 50px から 150px)
    const size = getRandomInt(50, 150);
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;

    // ウィンドウサイズと画像サイズを考慮して位置を決定
    img.style.left = `${getRandomInt(0, windowWidth - size)}px`;
    img.style.top = `${getRandomInt(0, windowHeight - size)}px`;

    // エフェクトクラスを追加
    img.classList.add('random-image-spawner', effectClass);

    // クリックで消去するイベントリスナー
    img.addEventListener('click', function() {
        img.remove();
    });

    // ドキュメントに追加
    document.body.appendChild(img);

    // 一定時間後に自動でフェードアウトして消えるようにしても良い (例: 10秒後)
    /*
    setTimeout(() => {
        img.style.opacity = '0';
        setTimeout(() => img.remove(), 1000); // 1秒後にDOMから削除
    }, 10000); // 10秒
    */
}

/**
 * ランダムな間隔でcreateRandomImageを繰り返し実行します。
 */
function scheduleNextImage() {
    const randomInterval = getRandomInt(MIN_INTERVAL, MAX_INTERVAL);
    
    setTimeout(() => {
        createRandomImage();
        scheduleNextImage(); // 次の生成をスケジュール
    }, randomInterval);
}

// 拡張機能がロードされたらすぐに開始
scheduleNextImage();

// --- CSS スタイルをページに注入する ---
// これにより、画像のエフェクト（アニメーション）が適用されます。
const style = document.createElement('style');
style.textContent = `
    .random-image-spawner {
        cursor: pointer;
        transition: all 0.5s ease-out; /* エフェクトの滑らかさを定義 */
        opacity: 1;
        transform: none;
    }

    /* エフェクト 1: フェードイン */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    .effect-fade-in {
        animation: fadeIn 0.5s ease-out;
    }

    /* エフェクト 2: スライドアップ */
    @keyframes slideUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    .effect-slide-up {
        animation: slideUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* 少し弾むような動き */
    }

    /* エフェクト 3: 回転と拡大 */
    @keyframes rotateScale {
        0% { transform: rotate(0deg) scale(0.5); opacity: 0; }
        100% { transform: rotate(360deg) scale(1); opacity: 1; }
    }
    .effect-rotate-scale {
        animation: rotateScale 0.8s ease-out;
    }
`;
document.head.appendChild(style);