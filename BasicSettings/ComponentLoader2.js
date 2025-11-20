// ComponentLoader.js

// 组件配置
const COMPONENTS = {
    MOBILE_ALERT: 'mobileAlert',
    LOADER: 'loader',
    NAVIGATION: 'navigation',
    EPILOGUE: 'epilogue'
};

// 组件位置配置
const COMPONENT_POSITIONS = {
    [COMPONENTS.MOBILE_ALERT]: 'afterbegin', // 插入到body开始处
    [COMPONENTS.LOADER]: 'afterbegin',       // 插入到body开始处
    [COMPONENTS.NAVIGATION]: 'afterbegin',   // 插入到body开始处
    [COMPONENTS.EPILOGUE]: 'beforeend'       // 插入到body结束处
};

// 加载并注入组件
async function loadComponent(componentName) {
    try {
        const response = await fetch('../../BasicSettings/CommonComponents2.html');
        const text = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');
        const component = doc.getElementById(componentName);
        
        if (component) {
            const position = COMPONENT_POSITIONS[componentName];
            document.body.insertAdjacentElement(position, component.cloneNode(true));
        }
    } catch (error) {
        console.error(`加载组件 ${componentName} 失败:`, error);
    }
}

// 加载所有组件
async function loadAllComponents() {
    await loadComponent(COMPONENTS.MOBILE_ALERT);
    await loadComponent(COMPONENTS.LOADER);
    await loadComponent(COMPONENTS.NAVIGATION);
    await loadComponent(COMPONENTS.EPILOGUE);
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    loadAllComponents().then(() => {
        if (typeof initLoader === 'function') {
            initLoader();
        }
        if (typeof initLoadingText === 'function') {
            initLoadingText();
        }
    });
});