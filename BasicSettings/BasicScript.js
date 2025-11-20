// BasicScript.js

// ============================加载动画============================
function initLoader() {
    const images = document.querySelectorAll('img');
    const loaderContainer = document.querySelector('.loader-container');
    const totalImages = images.length;
    let loadedImages = 0;

    if (totalImages === 0) {
        loaderContainer.classList.add('hidden');
        return;
    }

    images.forEach((image) => {
        const img = new Image();
        img.src = image.src;
        img.onload = () => {
            loadedImages++;
            if (loadedImages / totalImages >= 0.5) {
                loaderContainer.classList.add('hidden');
            }
        };
        img.onerror = () => {
            loadedImages++;
            if (loadedImages / totalImages >= 0.5) {
                loaderContainer.classList.add('hidden');
            }
        };
    });
}

// 加载文字变化效果
function initLoadingText() {
    const loadingTexts = [
        "前有网页",
        "敬请见证"
    ];
    const loadingTextElement = document.getElementById('loadingText');
    let textIndex = 0;
    
    // 检查元素是否存在，避免错误
    if (!loadingTextElement) {
        console.warn('未找到id为loadingText的元素');
        return;
    }
    
    // 每隔一段时间切换加载文字
    const textInterval = setInterval(() => {
        textIndex = (textIndex + 1) % loadingTexts.length;
        loadingTextElement.textContent = loadingTexts[textIndex];
        
        // 添加脉冲效果
        loadingTextElement.style.animation = 'none';
        loadingTextElement.offsetHeight; // 触发重绘
        loadingTextElement.style.animation = 'pulse 1s ease';
    }, 1500);
}
    

// 导出函数供ComponentLoader调用
window.initLoader = initLoader;
window.initLoadingText = initLoadingText;