// 全局变量
let ArticleData = [];
const PageConfig = {
    ItemsPerPage: 10,
    CurrentPage: 1,
    TotalItems: 0,
    TotalPages: 0
};

// DOM元素
const ArticleContainer = document.getElementById('ArticleContainer');
const PageNumbers = document.getElementById('PageNumbers');
const PrevPageBtn = document.getElementById('PrevPage');
const NextPageBtn = document.getElementById('NextPage');
const FirstPageBtn = document.getElementById('FirstPage');
const LastPageBtn = document.getElementById('LastPage');
const CurrentRangeText = document.getElementById('CurrentRange');
const TotalCountText = document.getElementById('TotalCount');
const TotalArticlesText = document.getElementById('TotalArticles');

// 初始化页面
async function InitPage() {
    try {
        // 加载文章数据
        const response = await fetch('ArticleData.json');
        ArticleData = await response.json();
        
        // 更新分页配置
        PageConfig.TotalItems = ArticleData.length;
        PageConfig.TotalPages = Math.ceil(ArticleData.length / PageConfig.ItemsPerPage);
        
        // 设置总文章数
        TotalCountText.textContent = PageConfig.TotalItems;
        TotalArticlesText.textContent = PageConfig.TotalItems;
        
        // 渲染文章列表
        RenderArticles();
        
        // 渲染分页按钮
        RenderPageNumbers();
        
        // 更新分页状态
        UpdatePaginationState();
        
        // 绑定分页事件
        BindPaginationEvents();
    } catch (error) {
        console.error('加载文章数据失败:', error);
        ArticleContainer.innerHTML = '<p class="error">无法加载文章列表，请稍后再试。</p>';
    }
}

//=======================================文章排序=======================================
// 排序方式变量：'date' 按时间排序，'id' 按ID排序，默认按时间
let currentSortType = 'id';

// 根据当前排序类型，对文章进行排序
function getSortedArticles() {
    // 复制原始数据，避免修改原数组
    const articlesCopy = [...ArticleData];
    
    // 根据当前排序类型执行不同排序
    if (currentSortType === 'date') {
      // 按时间降序（最新在前）
      return articlesCopy.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    } else if (currentSortType === 'id') {
      // 按ID升序（从小到大）
      return articlesCopy.sort((a, b) => b.Id - a.Id);
    }
    
    // 默认返回原数组（一般不会触发）
    return articlesCopy;
}

// 获取按钮元素
const sortToggleBtn = document.getElementById('sortToggleBtn');
// 按钮点击事件：切换排序类型并重新渲染
sortToggleBtn.addEventListener('click', () => {
  // 切换排序类型（时间 ↔ ID）
  currentSortType = currentSortType === 'id' ? 'date' : 'id';

  // 重置当前页码为第一页（关键：切换排序后返回第一页）
  PageConfig.CurrentPage = 1;
  
  // 更新按钮文本，提示当前排序方式
  sortToggleBtn.textContent = `${currentSortType === 'id' ? '最新发布' : '最新写成'}`;
  
  // 重新渲染文章列表（使用新排序和第1页数据）
  RenderArticles();
  
  // 重新渲染分页按钮（因为排序后总页数可能不变，但页码状态需要重置）
  RenderPageNumbers();
  
  // 更新分页按钮状态（确保首页/上一页禁用，当前页高亮正确）
  UpdatePaginationState();
});
//======================================文章排序========================================


// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', InitPage);

// 渲染文章列表
function RenderArticles() {
    // 清空容器
    ArticleContainer.innerHTML = '';

    // 调用封装的排序函数，根据当前类型获取排序后的文章
    const SortedArticles = getSortedArticles();
    
    // 计算当前页文章的起始和结束索引
    const StartIndex = (PageConfig.CurrentPage - 1) * PageConfig.ItemsPerPage;
    const EndIndex = Math.min(StartIndex + PageConfig.ItemsPerPage, PageConfig.TotalItems);
    const CurrentArticles = SortedArticles.slice(StartIndex, EndIndex);
    
    // 更新当前显示范围
    CurrentRangeText.textContent = `${StartIndex + 1}-${EndIndex}`;
    
    // 生成文章列表HTML
    CurrentArticles.forEach(article => {
        const ArticleItem = document.createElement('div');
        ArticleItem.className = 'ArticleItem';
        
        ArticleItem.innerHTML = `
            <a href="${article.Url}" target="_blank">
                <h3>${article.Title}</h3>
                <div class="ArticleMeta">
                    <span><i class="fa fa-calendar-o mr-1"></i> ${FormatDate(article.Date)}</span>
                    <span><i class="fa fa-user-o mr-1"></i> ${article.Author}</span>
                </div>
                <div class="ArticleImgContainer">
                    <img src="${article.ImgUrl}" alt="${article.Title}" class="ArticleImg">
                </div>
            </a>
        `;
        ArticleContainer.appendChild(ArticleItem);
    });
}

// 格式化日期显示
function FormatDate(DateString) {
    const DateObj = new Date(DateString);
    return DateObj.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
}

// 渲染分页数字按钮
function RenderPageNumbers() {
    // 清空分页数字容器
    PageNumbers.innerHTML = '';
    
    // 如果只有一页，不显示页码
    if (PageConfig.TotalPages <= 1) {
        return;
    }
    
    // 总是显示第一页
    AddPageButton(1);
    
    // 如果当前页离第一页很远，显示省略号
    if (PageConfig.CurrentPage > 4) {
        AddEllipsis();
    }
    
    // 显示当前页附近的页码（当前页前2页到后2页）
    const StartPage = Math.max(2, PageConfig.CurrentPage - 2);
    const EndPage = Math.min(PageConfig.TotalPages - 1, PageConfig.CurrentPage + 2);
    
    for (let i = StartPage; i <= EndPage; i++) {
        AddPageButton(i);
    }
    
    // 如果当前页离最后一页很远，显示省略号
    if (PageConfig.CurrentPage < PageConfig.TotalPages - 3) {
        AddEllipsis();
    }
    
    // 总是显示最后一页（如果总页数大于1）
    if (PageConfig.TotalPages > 1) {
        AddPageButton(PageConfig.TotalPages);
    }
}

// 添加页码按钮
function AddPageButton(PageNum) {
    const PageBtn = document.createElement('button');
    PageBtn.className = `PageNumber ${PageNum === PageConfig.CurrentPage ? 'Active' : ''}`;
    PageBtn.textContent = PageNum;
    PageBtn.dataset.page = PageNum;
    PageNumbers.appendChild(PageBtn);
}

// 添加省略号
function AddEllipsis() {
    const Ellipsis = document.createElement('span');
    Ellipsis.className = 'Ellipsis';
    Ellipsis.textContent = '...';
    PageNumbers.appendChild(Ellipsis);
}

// 更新分页状态（按钮禁用/启用、高亮等）
function UpdatePaginationState() {
    // 更新首页和上一页按钮状态
    const IsFirstPage = PageConfig.CurrentPage === 1;
    FirstPageBtn.disabled = IsFirstPage;
    PrevPageBtn.disabled = IsFirstPage;
    
    // 更新末页和下一页按钮状态
    const IsLastPage = PageConfig.CurrentPage === PageConfig.TotalPages;
    LastPageBtn.disabled = IsLastPage;
    NextPageBtn.disabled = IsLastPage;
    
    // 更新分页数字按钮高亮状态
    document.querySelectorAll('.PageNumber').forEach(btn => {
        const Page = parseInt(btn.dataset.page);
        if (Page === PageConfig.CurrentPage) {
            btn.classList.add('Active');
        } else {
            btn.classList.remove('Active');
        }
    });
}

// 绑定分页事件
function BindPaginationEvents() {
    // 首页按钮事件
    FirstPageBtn.addEventListener('click', () => {
        if (PageConfig.CurrentPage !== 1) {
            PageConfig.CurrentPage = 1;
            RenderArticles();
            RenderPageNumbers();
            UpdatePaginationState();
            ScrollToTop();
        }
    });
    
    // 上一页按钮事件
    PrevPageBtn.addEventListener('click', () => {
        if (PageConfig.CurrentPage > 1) {
            PageConfig.CurrentPage--;
            RenderArticles();
            RenderPageNumbers();
            UpdatePaginationState();
            ScrollToTop();
        }
    });

    // 下一页按钮事件
    NextPageBtn.addEventListener('click', () => {
        if (PageConfig.CurrentPage < PageConfig.TotalPages) {
            PageConfig.CurrentPage++;
            RenderArticles();
            RenderPageNumbers();
            UpdatePaginationState();
            ScrollToTop();
        }
    });
    
    // 末页按钮事件
    LastPageBtn.addEventListener('click', () => {
        if (PageConfig.CurrentPage !== PageConfig.TotalPages) {
            PageConfig.CurrentPage = PageConfig.TotalPages;
            RenderArticles();
            RenderPageNumbers();
            UpdatePaginationState();
            ScrollToTop();
        }
    });

    // 分页数字按钮事件（使用事件委托）
    PageNumbers.addEventListener('click', (e) => {
        if (e.target.classList.contains('PageNumber')) {
            const TargetPage = parseInt(e.target.dataset.page);
            if (TargetPage !== PageConfig.CurrentPage) {
                PageConfig.CurrentPage = TargetPage;
                RenderArticles();
                RenderPageNumbers();
                UpdatePaginationState();
                ScrollToTop();
            }
        }
    });
}

// 滚动到页面顶部
function ScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', InitPage);
