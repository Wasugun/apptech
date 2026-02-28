document.addEventListener('DOMContentLoaded', () => {
    // ข้อมูลหุ้นจาก JSON ของคุณ
    const stockData = [
        { "name": "Amazon", "desc": "แพลตฟอร์ม Cloud Computing ระดับโลก", "img": "./img/amzn_0.png", "url": "https://www.tradingview.com/symbols/NASDAQ-AMZN/forecast/" },
        { "name": "Microsoft", "desc": "ผู้นำด้านซอฟต์แวร์ ระบบปฏิบัติการ และ Cloud Azure", "img": "./img/msft_0.png", "url": "https://www.tradingview.com/symbols/NASDAQ-MSFT/forecast/" },
        { "name": "Google", "desc": "ยักษ์ใหญ่ด้านเสิร์ชเอนจินและบริการออนไลน์ของโลก", "img": "./img/gg_0.png", "url": "https://www.tradingview.com/symbols/NASDAQ-GOOGL/forecast/" },
        { "name": "Meta", "desc": "บริษัทแม่ของ Facebook, Instagram และ WhatsApp มุ่งสู่โลก Metaverse", "img": "./img/fb_0.png", "url": "https://www.tradingview.com/symbols/NASDAQ-META/forecast/" }
    ];

    const container = document.getElementById('stock-container');
    const overlay = document.getElementById('overlay');

    // วนลูปสร้าง Card
    stockData.forEach(stock => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${stock.img}" alt="${stock.name}">
            <h2>${stock.name}</h2>
            <p>${stock.desc}</p>
            <button class="btn-open">รายละเอียด</button>
        `;

        // สั่งเปิด Overlay และส่งข้อมูลเข้าไป
        card.querySelector('.btn-open').addEventListener('click', () => {
            document.getElementById('overlay-img').src = stock.img;
            document.getElementById('overlay-name').innerText = `หุ้น ${stock.name}`;
            document.getElementById('overlay-desc').innerText = stock.desc;
            document.getElementById('overlay-url').href = stock.url;
            
            overlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        container.appendChild(card);
    });

    // ปิด Overlay
    document.getElementById('butClose').addEventListener('click', () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    });
});