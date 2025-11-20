// 切换页面内容
function switchTab(tabName) {
    // 隐藏所有内容
    document.getElementById('movies-content').classList.add('hidden');
    document.getElementById('books-content').classList.add('hidden');
    document.getElementById('games-content').classList.add('hidden'); // 新增游戏内容隐藏
    
    // 移除所有导航的活跃状态
    document.getElementById('movies-tab').classList.remove('active');
    document.getElementById('books-tab').classList.remove('active');
    document.getElementById('games-tab').classList.remove('active'); // 新增游戏导航活跃状态移除
    
    // 显示选中的内容并激活导航
    document.getElementById(`${tabName}-content`).classList.remove('hidden');
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

      

const tiltBoxes = document.querySelectorAll('.vlink'); // 选择所有 .tilt-box 元素
const maxTilt = -45;

tiltBoxes.forEach(tiltBox => {
    tiltBox.addEventListener('mousemove', (e) => {
        const rect = tiltBox.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((x - centerX) / centerX) * maxTilt / 2;
        const tiltY = -((y - centerY) / centerY) * maxTilt / 2;

        tiltBox.style.transform = `perspective(1000px) rotateX(${tiltY}deg) rotateY(${tiltX}deg)`;
    });

    tiltBox.addEventListener('mouseleave', () => {
        tiltBox.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
});