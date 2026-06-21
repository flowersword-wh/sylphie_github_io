/* ============================================================
   Sylphie — 交互脚本
   主题切换 · 搜索 · 移动端菜单
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ========== 暗黑模式切换 ========== */
  const html = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');

  // 读取本地存储的主题偏好
  (function () {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      html.classList.remove('dark');
    } else if (saved === 'dark') {
      html.classList.add('dark');
    }
    // 默认 dark（由 CSS 处理）
  })();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  /* ========== 移动端菜单 ========== */
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navList = document.querySelector('.main-nav ul');
  if (menuBtn && navList) {
    menuBtn.addEventListener('click', function () {
      navList.classList.toggle('open');
    });
    // 点击链接后关闭菜单
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
      });
    });
    // 点击其他地方关闭菜单
    document.addEventListener('click', function (e) {
      if (!menuBtn.contains(e.target) && !navList.contains(e.target)) {
        navList.classList.remove('open');
      }
    });
  }

  /* ========== 搜索功能 (Fuse.js) ========== */
  const searchToggle = document.querySelector('.search-toggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchClose = document.querySelector('.search-close');

  if (searchOverlay && searchInput && searchResults) {

    let fuseInstance = null;
    let postsCache = [];

    // 加载搜索索引
    fetch('/search.json')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        postsCache = data;
        fuseInstance = new Fuse(data, {
          keys: [
            { name: 'title', weight: 0.4 },
            { name: 'summary', weight: 0.3 },
            { name: 'content', weight: 0.2 },
            { name: 'tags', weight: 0.1 }
          ],
          includeScore: true,
          threshold: 0.4,
          ignoreLocation: true,
          minMatchCharLength: 1
        });
      })
      .catch(function () {
        console.log('搜索索引未加载，可能是本地环境');
      });

    // 打开搜索
    function openSearch() {
      searchOverlay.classList.add('active');
      searchResults.innerHTML = '';
      setTimeout(function () { searchInput.focus(); }, 100);
    }

    // 关闭搜索
    function closeSearch() {
      searchOverlay.classList.remove('active');
      searchInput.value = '';
      searchResults.innerHTML = '';
    }

    if (searchToggle) {
      searchToggle.addEventListener('click', openSearch);
    }

    if (searchClose) {
      searchClose.addEventListener('click', closeSearch);
    }

    // 点击遮罩关闭
    searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) closeSearch();
    });

    // ESC 关闭
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        closeSearch();
      }
      // Ctrl/Cmd + K 打开搜索
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
      }
    });

    // 实时搜索
    var debounceTimer;
    searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        var query = searchInput.value.trim();
        if (!query) {
          searchResults.innerHTML = '';
          return;
        }
        if (!fuseInstance) {
          searchResults.innerHTML = '<div class="search-result-none">搜索索引加载中…</div>';
          return;
        }

        var results = fuseInstance.search(query).slice(0, 15);
        if (results.length === 0) {
          searchResults.innerHTML = '<div class="search-result-none">没有找到相关结果</div>';
          return;
        }

        var html = '';
        results.forEach(function (r) {
          var item = r.item;
          html += '<a href="' + item.permalink + '">';
          html += '<div class="search-title">' + highlight(item.title, query) + '</div>';
          html += '<div class="search-summary">' + escapeHtml(item.summary || '').substring(0, 100) + '</div>';
          html += '</a>';
        });
        searchResults.innerHTML = html;
      }, 200);
    });

    function highlight(text, query) {
      if (!text) return '';
      var esc = escapeHtml(text);
      var re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      return esc.replace(re, '<mark>$1</mark>');
    }

    function escapeHtml(str) {
      var d = document.createElement('div');
      d.textContent = str;
      return d.innerHTML;
    }
  }

});
