/**
 * 微信小程序教学网站 - 全局共享脚本
 * 功能：导航、暗色模式、滚动动画、代码复制、手风琴、生命周期图交互
 */

// ============================================
// 工具函数
// ============================================

function qs(sel, ctx = document) { return ctx.querySelector(sel) }
function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)] }

// ============================================
// 导航栏 - 移动端菜单
// ============================================

function initMobileMenu() {
  const btn = qs('.mobile-menu-btn');
  const links = qs('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    links.classList.toggle('open');
    btn.classList.toggle('active');
  });

  // 点击链接后关闭菜单
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      btn.classList.remove('active');
    }
  });
}

// ============================================
// 暗色模式
// ============================================

function initTheme() {
  const toggle = qs('.theme-toggle');
  if (!toggle) return;

  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored === 'dark' || (!stored && prefersDark);

  if (isDark) document.documentElement.classList.add('dark');
  updateThemeIcon(toggle);

  toggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isNowDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isNowDark ? 'dark' : 'light');
    updateThemeIcon(toggle);
  });
}

function updateThemeIcon(btn) {
  const isDark = document.documentElement.classList.contains('dark');
  btn.innerHTML = isDark ? '☀️' : '🌙';
}

// ============================================
// 滚动进度条
// ============================================

function initScrollProgress() {
  const bar = qs('.scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

// ============================================
// 返回顶部按钮
// ============================================

function initBackToTop() {
  const btn = qs('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// 滚动淡入动画
// ============================================

function initScrollAnimations() {
  const elements = qsa('.fade-in, .fade-in-left, .fade-in-right, .scale-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ============================================
// 代码块 - 复制功能
// ============================================

function initCodeCopy() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.code-copy');
    if (!btn) return;

    const codeBlock = btn.closest('.code-block');
    const code = codeBlock.querySelector('code');
    if (!code) return;

    const text = code.textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = '已复制 ✓';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = '复制';
        btn.classList.remove('copied');
      }, 2000);
    });
  });
}

// ============================================
// 代码标签页切换
// ============================================

function initCodeTabs() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.code-tab-btn');
    if (!btn) return;

    const container = btn.closest('.code-tabs');
    const index = btn.dataset.index;

    // 切换按钮
    container.querySelectorAll('.code-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // 切换内容
    container.querySelectorAll('.code-tab-content').forEach(c => c.classList.remove('active'));
    container.querySelectorAll('.code-tab-content')[index].classList.add('active');
  });
}

// ============================================
// 手风琴折叠
// ============================================

function initAccordion() {
  document.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const item = header.parentElement;
    const body = item.querySelector('.accordion-body');
    const isOpen = item.classList.contains('open');

    // 关闭同组其他项（可选）
    // const accordion = item.closest('.accordion');
    // accordion.querySelectorAll('.accordion-item').forEach(i => {
    //   i.classList.remove('open');
    //   i.querySelector('.accordion-body').style.maxHeight = '0';
    // });

    if (isOpen) {
      item.classList.remove('open');
      body.style.maxHeight = '0';
    } else {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
}

// ============================================
// 文件树交互
// ============================================

function initFileTree() {
  const trees = qsa('.file-tree');
  trees.forEach(tree => {
    const files = tree.querySelectorAll('.file[data-info]');
    const infoPanel = tree.parentElement.querySelector('.file-info-panel');

    files.forEach(file => {
      file.addEventListener('click', () => {
        // 高亮选中
        tree.querySelectorAll('.file').forEach(f => f.classList.remove('active'));
        file.classList.add('active');

        // 更新信息面板
        if (infoPanel) {
          const info = file.dataset.info;
          infoPanel.innerHTML = info;
          infoPanel.classList.add('visible');
        }
      });
    });
  });
}

// ============================================
// 生命周期图交互
// ============================================

function initLifecycle() {
  document.addEventListener('click', (e) => {
    const node = e.target.closest('.lifecycle-node');
    if (!node) return;

    const diagram = node.closest('.lifecycle-diagram');
    const desc = diagram.querySelector('.lifecycle-desc');

    // 高亮节点
    diagram.querySelectorAll('.lifecycle-node').forEach(n => n.classList.remove('active'));
    node.classList.add('active');

    // 更新描述
    const text = node.dataset.desc;
    if (text && desc) {
      desc.textContent = text;
    }
  });
}

// ============================================
// Checklist 持久化
// ============================================

function initChecklist() {
  const lists = qsa('.checklist[data-key]');
  lists.forEach(list => {
    const key = list.dataset.key;
    const saved = JSON.parse(localStorage.getItem(key) || '{}');

    // 恢复状态
    list.querySelectorAll('input[type="checkbox"]').forEach((cb, i) => {
      if (saved[i]) {
        cb.checked = true;
        cb.closest('li').classList.add('checked');
      }
    });

    // 保存状态
    list.addEventListener('change', (e) => {
      if (e.target.type !== 'checkbox') return;
      const state = {};
      list.querySelectorAll('input[type="checkbox"]').forEach((cb, i) => {
        if (cb.checked) state[i] = true;
        cb.closest('li').classList.toggle('checked', cb.checked);
      });
      localStorage.setItem(key, JSON.stringify(state));
    });
  });
}

// ============================================
// 路由栈动画
// ============================================

function initRouteStack() {
  const containers = qsa('.route-stack[data-pages]');
  containers.forEach(container => {
    const pages = JSON.parse(container.dataset.pages);
    const actions = JSON.parse(container.dataset.actions || '[]');
    let currentStack = [pages[0]];
    let actionIndex = 0;

    function render() {
      container.innerHTML = '';
      pages.forEach((name, i) => {
        const isInStack = currentStack.includes(name);
        const isTop = currentStack[currentStack.length - 1] === name;
        const el = document.createElement('div');
        el.className = 'route-page' + (isInStack ? '' : ' hidden') + (isTop ? ' current' : '');
        el.innerHTML = `<div style="font-size:1.5rem;margin-bottom:4px">📄</div><div>${name}</div>`;
        el.style.animationDelay = (i * 0.05) + 's';
        container.appendChild(el);
      });
    }

    // 控制按钮
    const controls = container.parentElement.querySelector('.route-controls');
    if (controls && actions.length) {
      const btn = document.createElement('button');
      btn.className = 'btn btn-primary btn-sm';
      btn.textContent = '下一步';
      controls.appendChild(btn);

      const label = document.createElement('span');
      label.style.cssText = 'color:var(--text-light);font-size:0.88rem;margin-left:12px;';
      controls.appendChild(label);

      btn.addEventListener('click', () => {
        if (actionIndex >= actions.length) {
          actionIndex = 0;
          currentStack = [pages[0]];
        } else {
          const action = actions[actionIndex];
          if (action.type === 'push') {
            currentStack.push(action.page);
          } else if (action.type === 'pop') {
            currentStack.pop();
          } else if (action.type === 'redirect') {
            currentStack[currentStack.length - 1] = action.page;
          }
          label.textContent = action.desc || '';
          actionIndex++;
        }
        render();
      });
    }

    render();
  });
}

// ============================================
// Terminal 打字动画
// ============================================

function initTerminal() {
  const terminals = qsa('.terminal[data-lines]');
  terminals.forEach(terminal => {
    const lines = JSON.parse(terminal.dataset.lines);
    const body = terminal.querySelector('.terminal-body');
    const autoPlay = terminal.dataset.autoplay === 'true';
    let lineIndex = 0;

    function addLine() {
      if (lineIndex >= lines.length) return;
      const line = lines[lineIndex];
      const el = document.createElement('span');
      el.className = 'terminal-line';
      el.style.animationDelay = '0s';
      el.innerHTML = line;
      body.appendChild(el);
      body.appendChild(document.createTextNode('\n'));
      lineIndex++;
      body.scrollTop = body.scrollHeight;
    }

    if (autoPlay) {
      const delay = parseInt(terminal.dataset.delay) || 600;
      let started = false;

      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          observer.disconnect();
          let i = 0;
          const interval = setInterval(() => {
            addLine();
            i++;
            if (i >= lines.length) clearInterval(interval);
          }, delay);
        }
      }, { threshold: 0.3 });

      observer.observe(terminal);
    } else {
      // 手动播放按钮
      const btn = terminal.querySelector('.terminal-play');
      if (btn) {
        btn.addEventListener('click', () => {
          body.innerHTML = '';
          lineIndex = 0;
          const delay = parseInt(terminal.dataset.delay) || 400;
          let i = 0;
          const interval = setInterval(() => {
            addLine();
            i++;
            if (i >= lines.length) clearInterval(interval);
          }, delay);
        });
      } else {
        // 直接全部显示
        lines.forEach(line => {
          const el = document.createElement('span');
          el.className = 'terminal-line';
          el.style.opacity = '1';
          el.innerHTML = line;
          body.appendChild(el);
          body.appendChild(document.createTextNode('\n'));
        });
      }
    }
  });
}

// ============================================
// 导航高亮当前页
// ============================================

function initNavHighlight() {
  const links = qsa('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });
}

// ============================================
// WXML 实时预览器
// ============================================

function initWxmlPreview() {
  const editors = qsa('[data-wxml-editor]');
  editors.forEach(container => {
    const textarea = container.querySelector('textarea');
    const preview = container.querySelector('.phone-body');
    if (!textarea || !preview) return;

    function render() {
      const code = textarea.value;
      preview.innerHTML = wxmlToHtml(code);
    }

    textarea.addEventListener('input', render);
    render();
  });
}

/**
 * 简化的 WXML → HTML 转换器（用于教学演示）
 */
function wxmlToHtml(wxml) {
  let html = wxml;

  // 替换 view → div
  html = html.replace(/<view/g, '<div').replace(/<\/view>/g, '</div>');

  // 替换 text → span
  html = html.replace(/<text/g, '<span').replace(/<\/text>/g, '</span>');

  // 替换 image → img
  html = html.replace(/<image\s+src="([^"]*)"[^>]*\/?>/g,
    '<div style="background:#e8ecf1;border-radius:8px;padding:20px;text-align:center;color:#999;font-size:12px;">🖼️ 图片占位</div>');

  // 替换 button
  html = html.replace(/<button([^>]*)>(.*?)<\/button>/g,
    '<button style="background:#07C160;color:#fff;border:none;padding:10px 24px;border-radius:8px;font-size:14px;cursor:pointer;margin:4px;">$2</button>');

  // 替换 input
  html = html.replace(/<input([^>]*)\/?>/g,
    '<input style="border:1px solid #ddd;border-radius:6px;padding:8px 12px;font-size:14px;width:100%;box-sizing:border-box;" placeholder="请输入..." />');

  // 替换 {{xxx}} 数据绑定 → 显示变量名
  html = html.replace(/\{\{(\w+(\.\w+)?)\}\}/g, '<span style="color:#07C160;font-weight:600;">[$1]</span>');

  // 替换 wx:if → 注释提示
  html = html.replace(/wx:if="\{\{.*?\}\}"/g, '');

  // 替换 wx:for → 注释提示
  html = html.replace(/wx:for="\{\{.*?\}\}"/g, '');
  html = html.replace(/wx:key="[^"]*"/g, '');

  // 替换 bindtap 等事件
  html = html.replace(/bindtap="[^"]*"/g, '');
  html = html.replace(/catchtap="[^"]*"/g, '');
  html = html.replace(/model:value="\{\{.*?\}\}"/g, 'value=""');

  // 替换 class 中的 rpx → px（简化）
  html = html.replace(/(\d+)rpx/g, (_, num) => Math.round(parseInt(num) / 2) + 'px');

  // 替换 navigator → a
  html = html.replace(/<navigator/g, '<a').replace(/<\/navigator>/g, '</a>');

  // 替换 scroll-view → div with overflow
  html = html.replace(/<scroll-view/g, '<div style="overflow:auto;"').replace(/<\/scroll-view>/g, '</div>');

  // 替换 block → template tag (invisible)
  html = html.replace(/<block>/g, '');
  html = html.replace(/<\/block>/g, '');

  // 基本样式包装
  html = '<div style="padding:12px;font-size:14px;line-height:1.6;">' + html + '</div>';

  return html;
}

// ============================================
// JSON 配置预览器
// ============================================

function initJsonPreview() {
  const editors = qsa('[data-json-editor]');
  editors.forEach(container => {
    const textarea = container.querySelector('textarea');
    const phone = container.querySelector('.phone-screen');
    if (!textarea || !phone) return;

    function render() {
      try {
        const config = JSON.parse(textarea.value);
        applyConfig(config, phone);
      } catch (e) {
        // JSON 语法错误时不更新
      }
    }

    textarea.addEventListener('input', render);
    render();
  });
}

function applyConfig(config, phone) {
  const navBar = phone.querySelector('.phone-nav-bar');
  const screen = phone.querySelector('.phone-body');

  if (navBar && config.navigationBarTitleText) {
    navBar.textContent = config.navigationBarTitleText;
  }

  if (navBar && config.navigationBarBackgroundColor) {
    navBar.style.background = config.navigationBarBackgroundColor;
  }

  if (navBar && config.navigationBarTextStyle) {
    navBar.style.color = config.navigationBarTextStyle === 'white' ? '#fff' : '#000';
  }

  if (screen && config.backgroundColor) {
    screen.style.background = config.backgroundColor;
  }
}

// ============================================
// 初始化
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initTheme();
  initScrollProgress();
  initBackToTop();
  initScrollAnimations();
  initCodeCopy();
  initCodeTabs();
  initAccordion();
  initFileTree();
  initLifecycle();
  initChecklist();
  initRouteStack();
  initTerminal();
  initNavHighlight();
  initWxmlPreview();
  initJsonPreview();
});
