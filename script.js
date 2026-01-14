const wishes = [
    { name: '藍牙耳機', icon: '🎧', type: 'troll-vanish' },
    { name: '手機', icon: '📱', type: 'troll-price' },
    { name: '會考30分', icon: '📝', type: 'troll-score' },
    { name: '整鼻', icon: '👃', type: 'troll-filter' },
    { name: '傳說對決', icon: '🎮', type: 'troll-rank' },
    { name: '籃球', icon: '🏀', type: 'troll-basket' },
    { name: '戒指/項鍊', icon: '💍', type: 'troll-ring' },
    { name: '股票', icon: '📈', type: 'troll-stock' },
    { name: '打耳洞', icon: '👂', type: 'troll-filter' },
    { name: '一拳超人', icon: '👊', type: 'troll-ssr' }
];

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // 模擬加載時間
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        calculateDays();
        renderWishes();
        createConfetti();
    }, 1500);

    // Modal 關閉按鈕
    document.getElementById('modal-close').onclick = () => {
        document.getElementById('modal').classList.add('hidden');
    };
}

function calculateDays() {
    const birthDate = new Date('2011-01-14');
    const today = new Date();
    const diffTime = Math.abs(today - birthDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    document.getElementById('days-lived').innerText = diffDays;
}

function renderWishes() {
    const container = document.getElementById('wishlist-container');
    wishes.forEach(wish => {
        const div = document.createElement('div');
        div.className = 'wish-item';
        div.innerHTML = `
            <span class="icon">${wish.icon}</span>
            <span>${wish.name}</span>
        `;
        div.onclick = (e) => handleWishClick(wish, e.currentTarget);
        container.appendChild(div);
    });
}

function handleWishClick(wish, el) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    switch (wish.type) {
        case 'troll-vanish':
            // 藍牙耳機：點擊消失
            el.style.transition = 'all 0.5s ease-out';
            el.style.transform = 'scale(0) rotate(720deg)';
            el.style.opacity = '0';
            setTimeout(() => {
                showModal('🎧 藍牙耳機去哪了？', '點得太快，耳機覺得你不需要它，瞬移去 2027 年了。');
                el.style.transform = 'scale(1) rotate(0)';
                el.style.opacity = '1';
            }, 600);
            break;

        case 'troll-score':
            // 會考 30 分：惡搞跳動
            let score = 0;
            const interval = setInterval(() => {
                score = (Math.random() * 30 + 1).toFixed(1);
                modalBody.innerHTML = `<h2>會考分數計算中...</h2><h1 style="font-size: 4rem; color: #00f3ff;">${score}</h1>`;
            }, 50);
            modal.classList.remove('hidden');
            setTimeout(() => {
                clearInterval(interval);
                modalBody.innerHTML = `<h2>最終會考分數預測</h2><h1 style="font-size: 4rem; color: #ff0055;">29.9</h1><p>差一點點！再送你一個生日驚喜就滿分了！</p>`;
            }, 2000);
            break;

        case 'troll-stock':
            // 股票：雲霄飛車
            showModal('📈 你的投資組合', '<div style="height: 100px; border-bottom: 2px solid #555; position: relative;"><div id="stock-line" style="position: absolute; bottom: 0; width: 0%; height: 2px; background: #00ff00; transition: all 2s linear;"></div></div><p id="stock-text">行情波動中...</p>');
            setTimeout(() => {
                const line = document.getElementById('stock-line');
                const text = document.getElementById('stock-text');
                line.style.width = '100%';
                line.style.height = '80px';
                line.style.background = '#ff0055';
                text.innerText = '哇！生日行情大漲！恭喜發財！';
            }, 500);
            break;

        case 'troll-filter':
            // 整鼻/打耳洞：使用用戶提供的合成圖
            const isNose = wish.name === '整鼻';
            const resultImg = isNose ? 'nose_result.jpg' : 'ear_result.jpg';

            modalBody.innerHTML = `
                <h2>${wish.name} 手術結果</h2>
                <div style="position: relative; width: 280px; height: 350px; margin: 20px auto; border-radius: 15px; overflow: hidden; border: 4px solid var(--neon-blue); background: #000;">
                    <img src="${resultImg}" style="width: 100%; height: 100%; object-fit: contain;">
                </div>
                <p>${isNose ? '這鼻子... 充滿了紅字的藝術感！' : '這對耳環真的太閃了，時尚時尚最時尚！'}</p>
            `;
            modal.classList.remove('hidden');
            break;

        case 'troll-ssr':
            // 一拳超人/手遊：抽卡動畫
            showModal('🔥 召喚開始', '<div class="ssr-eff">金光閃爍中...</div>');
            setTimeout(() => {
                modalBody.innerHTML = `<h1 style="color: gold; text-shadow: 0 0 20px gold;">SSR!!!</h1><p>獲得道具：【長輩認可的藍牙耳機兌換券 (失效中)】</p>`;
            }, 1500);
            break;

        case 'troll-rank':
            // 傳說對決：段位掉落惡搞
            showModal('⚔️ 傳說對決：排位賽', '系統檢測中... 您的段位：<span style="color:gold">璀璨</span>');
            setTimeout(() => {
                modalBody.innerHTML = `<h2>⚔️ 傳說對決：排位賽</h2>
                    <div style="font-size: 0.8rem; color: #888;">隊友選擇了：愛麗絲 (打野)、夸克 (中路)...</div>
                    <div style="margin: 20px; font-weight: bold; color: #ff0055; animation: blink 0.5s infinite;">DEFEAT!</div>
                    <p>因生日運氣守恆定律，排位掉到 <span style="color:#cd7f32">青銅 </span> 了！</p>
                    <p>(開玩笑的，祝你場場 MVP！)</p>`;
            }, 1800);
            break;

        case 'troll-basket':
            // 籃球：球飛走惡搞
            el.style.position = 'relative';
            const ball = el.querySelector('.icon');
            ball.style.transition = 'all 1s cubic-bezier(.47,1.64,.41,.8)';
            ball.style.transform = 'translate(200px, -500px) rotate(360deg)';
            ball.style.opacity = '0';
            setTimeout(() => {
                showModal('🏀 投籃失敗', '球投得太高，直接飛到隔壁班教室撞到校長了！快跑！');
                ball.style.transform = 'translate(0, 0) rotate(0)';
                ball.style.opacity = '1';
            }, 1000);
            break;

        case 'troll-ring':
            // 戒指：求婚惡搞
            showModal('💍 穿搭建議', '正在為你匹配最適合的戒指...');
            setTimeout(() => {
                modalBody.innerHTML = `<h2>💍 穿搭建議</h2>
                    <div style="font-size: 3rem;">👰</div>
                    <p>這隻戒指看起來太閃了，戴上去路人以為你要跟她求婚！</p>
                    <p>為了 15 歲的和平，我們先放回展示櫃吧。</p>`;
            }, 1500);
            break;

        default:
            showModal(wish.name, `這個願望「${wish.name}」已經加入排隊清單，預計 2099 年實現！<br>😂`);
    }
}

function showModal(title, content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `<h2>${title}</h2><p>${content}</p>`;
    modal.classList.remove('hidden');
}

function createConfetti() {
    const container = document.getElementById('fx-container');
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        conf.style.animationDuration = (Math.random() * 3 + 2) + 's';
        conf.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(conf);
    }
}
