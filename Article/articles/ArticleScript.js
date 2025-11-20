//=======================随机推荐框=======================

// 加载并显示随机文章
document.addEventListener('DOMContentLoaded', function() {
    // 获取随机文章列表容器
    const randomArticleList = document.getElementById('RandomArticleList');
    if (!randomArticleList) return;
    
    // 加载文章数据
    fetch('../ArticleData.json')
        .then(response => response.json())
        .then(articles => {
            // 获取当前页面URL并提取文章ID
            const currentUrl = window.location.href;
            // 从URL中提取文章ID（假设URL格式如"./articles/a2.html"，其中数字部分为ID）
            const idMatch = currentUrl.match(/a(\d+)\.html/);
            if (!idMatch) {
                console.error('无法从URL中提取文章ID');
                return;
            }
            
            // 转换为数字类型的ID
            const currentArticleId = parseInt(idMatch[1], 10);
            
            // 过滤掉当前文章（使用Id）
            const filteredArticles = articles.filter(article => article.Id !== currentArticleId);
            
            // 随机排序并取前10篇
            const randomArticles = [...filteredArticles]
                .sort(() => 0.5 - Math.random())
                .slice(0, 10);
            
            // 生成列表HTML
            let html = '';
            randomArticles.forEach(article => {
                html += `
                    <div class="random-article-item">
                        <a href="../${article.Url}">
                            <h4>${article.Title}</h4>
                            <div class="random-article-meta">
                                <span><i class="fa fa-user-o"></i> ${article.Author}</span>
                                <span><i class="fa fa-calendar-o"></i> ${article.Date}</span>
                            </div>
                        </a>
                    </div>
                `;
            });
            
            randomArticleList.innerHTML = html;
        })
        .catch(error => {
            console.error('加载随机文章失败:', error);
            randomArticleList.innerHTML = '<p>加载失败，请刷新重试。</p>';
        });
});

//=======================侧边栏粘性=======================

let sidebar = document.getElementsByClassName("right")[0];
let sidebar_content = document.getElementsByClassName("content")[0];

// 封装滚动处理逻辑
function handleScroll() {
    // 仅当窗口宽度大于1000px时执行逻辑
    if (window.innerWidth > 1000) {
        let scrollTop = window.scrollY;
        let viewportHeight = window.innerHeight;
        let contentHeight = sidebar_content.getBoundingClientRect().height;
        let sidebarTop = sidebar.getBoundingClientRect().top + window.pageYOffset;//===迟早改为135px===
        
        if (scrollTop >= contentHeight - viewportHeight + sidebarTop) {
            sidebar_content.style.transform = `translateY(-${contentHeight - viewportHeight + sidebarTop}px)`;
            sidebar_content.style.position = "fixed";
        } else {
            sidebar_content.style.transform = "";
            sidebar_content.style.position = "";
        }
    } else {
        // 窗口宽度小于等于1000px时，还原样式（避免残留固定效果）
        sidebar_content.style.transform = "";
        sidebar_content.style.position = "";
    }
}

// 监听滚动事件
window.onscroll = handleScroll;

// 监听窗口尺寸变化（当窗口宽度从<=1000px变为>1000px时，重新触发校验）
window.addEventListener('resize', handleScroll);

// 初始加载时执行一次（确保页面加载时的状态正确）
handleScroll();

//=======================固定侧边栏宽度=======================

// 获取元素
const source = document.querySelector('.right');
const target = document.querySelector('.content');

// 定义更新宽度的函数
function updateWidth() {
  // 获取源元素当前宽度（offsetWidth 包含边框，clientWidth 不含边框，按需选择）
  const sourceWidth = source.offsetWidth;
  // 计算目标元素宽度（源元素的20%）
  const targetWidth = sourceWidth;
  // 设置目标元素宽度
  target.style.width = `${targetWidth}px`;
}

// 初始化时执行一次
updateWidth();

// 监听窗口缩放（源元素宽度可能随窗口变化）
window.addEventListener('resize', updateWidth);

// 监听源元素自身尺寸变化（如内容增减导致的宽度变化）
// 现代浏览器支持 ResizeObserver API（更精准）
const resizeObserver = new ResizeObserver(entries => {
  // 当源元素尺寸变化时触发
  updateWidth();
});
// 监听源元素
resizeObserver.observe(source);