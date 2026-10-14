/* ============================================================
   Sylphie — 交互脚本
   搜索 · 移动端菜单
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ========== 移动端菜单 ========== */
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navList = document.querySelector('.main-nav ul');
  if (menuBtn && navList) {
    menuBtn.addEventListener('click', function () {
      navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', navList.classList.contains('open'));
    });
    // 点击链接后关闭菜单
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    // 点击其他地方关闭菜单
    document.addEventListener('click', function (e) {
      if (!menuBtn.contains(e.target) && !navList.contains(e.target)) {
        navList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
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
    let searchFailed = false;
    let focusBeforeSearch = null;
    // 加载搜索索引
    fetch(searchOverlay.dataset.indexUrl)
      .then(function (res) { return res.json(); })
      .then(function (data) {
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
        renderSearchResults();
      })
      .catch(function () {
        searchFailed = true;
        renderSearchResults();
      });

    // 打开搜索
    function openSearch() {
      if (searchOverlay.classList.contains('active')) {
        searchInput.focus();
        return;
      }
      focusBeforeSearch = document.activeElement;
      searchOverlay.classList.add('active');
      searchResults.innerHTML = '';
      searchInput.focus();
    }

    // 关闭搜索
    function closeSearch() {
      if (!searchOverlay.classList.contains('active')) return;
      searchOverlay.classList.remove('active');
      searchInput.value = '';
      searchResults.innerHTML = '';
      if (focusBeforeSearch && typeof focusBeforeSearch.focus === 'function') {
        focusBeforeSearch.focus();
      } else if (searchToggle) {
        searchToggle.focus();
      }
      focusBeforeSearch = null;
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

    // 对话框内循环焦点，关闭时恢复到打开前的元素。
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        e.preventDefault();
        closeSearch();
      }
      if (e.key === 'Tab' && searchOverlay.classList.contains('active')) {
        var focusable = Array.from(searchOverlay.querySelectorAll('input, button, a[href]'));
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || !searchOverlay.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !searchOverlay.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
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
      debounceTimer = setTimeout(renderSearchResults, 200);
    });

    function renderSearchResults() {
        var query = searchInput.value.trim();
        if (!query) {
          searchResults.innerHTML = '';
          return;
        }
        if (!fuseInstance) {
          searchResults.innerHTML = '<div class="search-result-none">' + (searchFailed ? '搜索暂时不可用，请稍后重试。' : '搜索索引加载中…') + '</div>';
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
    }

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
