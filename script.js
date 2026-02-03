// 获取元素
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const bgMusic = document.getElementById('bgMusic');

// 功能1：点击“愿意” → 播放烟花 + 播放音乐 + 弹出成功提示
yesBtn.addEventListener('click', () => {
  // 播放背景音乐（兼容手机）

  // 播放烟花
  confetti({
    particleCount: 200,
    spread: 180,
    origin: { y: 0.6 }
  });

  // 显示成功信息（覆盖全屏）
  setTimeout(() => {
    document.body.innerHTML = `
      <div style="
        position: fixed; top:0; left:0; width:100%; height:100%;
        background: linear-gradient(135deg, #ff9a9e, #fad0c4);
        display: flex; flex-direction: column; justify-content: center;
        align-items: center; text-align: center; color: white; padding: 20px;
        font-family: 'Microsoft YaHei', sans-serif; z-index: 9999;
      ">
        <h1 style="font-size: 32px; margin-bottom: 20px;">💖 我们在一起吧！💖</h1>
        <p style="font-size: 20px; max-width: 80%;">从今以后，我的世界因你而完整。</p>
        <p style="margin-top: 30px; font-size: 16px; opacity: 0.9;">—— 爱你的我</p>
      </div>
    `;
  }, 800);
});

// 功能6：让“不愿意”按钮逃跑（趣味互动）
noBtn.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = '100';
});