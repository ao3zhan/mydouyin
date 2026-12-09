/* MyDouyin · mydouyin.com.cn — 极简交互 */
(function () {
  'use strict';

  /* 标记 JS 可用：滚动进场只在 JS 环境下生效 */
  document.documentElement.classList.add('js');

  /* ---------- 移动端抽屉菜单 ---------- */
  var drawer = document.querySelector('[data-drawer]');
  var menuBtn = document.querySelector('[data-menu-btn]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  var mask = document.querySelector('[data-drawer-mask]');

  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (mask) mask.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!drawer || drawer.hidden) return;
    if (e.key === 'Escape') {
      closeDrawer();
      return;
    }
    if (e.key !== 'Tab') return;
    /* 键盘焦点在抽屉内循环 */
    var focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* 视口变宽时自动收起抽屉 */
  var mq = window.matchMedia('(min-width: 881px)');
  var onWidth = function (e) {
    if (e.matches && drawer && !drawer.hidden) closeDrawer();
  };
  if (mq.addEventListener) mq.addEventListener('change', onWidth);
  else if (mq.addListener) mq.addListener(onWidth);

  /* ---------- 回到顶部 ---------- */
  var toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    var onScroll = function () {
      if (window.scrollY > 640) toTop.classList.add('show');
      else toTop.classList.remove('show');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 滚动进场（可用时降级为直接显示） ---------- */
  var items = document.querySelectorAll('.reveal');
  if (items.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 页脚年份 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 详情展开时滚动到可见处 ---------- */
  document.querySelectorAll('details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      var rect = d.getBoundingClientRect();
      if (rect.top < 70) {
        window.scrollTo({ top: window.scrollY + rect.top - 80, behavior: 'smooth' });
      }
    });
  });
})();
