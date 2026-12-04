/* 英语图文课 · 前端逻辑（骨架来自 gaoshu-learn，已去掉数学/KaTeX 部分） */
(function () {
  'use strict';

  var KEY = 'english-learn-v1';
  var THEME_KEY = 'english-theme';
  /* 阿蒙森式每日固定量：每天 1 课，学完就停。以后铺满一季也不改这个数。 */
  var DAILY_GOAL = 1;
  var app = document.getElementById('app');
  var lessons = (window.LESSONS || []).slice().sort(function (a, b) { return a.id - b.id; });
  var QUIZZES = window.QUIZZES || {};
  var byId = new Map();
  lessons.forEach(function (l) { byId.set(l.id, l); });

  var WORDS = (window.WORDS || []).slice().sort(function (a, b) { return a.tier - b.tier; });
  var wordById = new Map();
  WORDS.forEach(function (w) { wordById.set(w.w, w); });

  /* 档内乱序：先按频次分三档，每档内部洗牌 */
  function shuffleIds(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = list[i];
      list[i] = list[j];
      list[j] = t;
    }
    return list;
  }
  function shuffledWordIds() {
    var out = [];
    [1, 2, 3].forEach(function (t) {
      var group = [];
      WORDS.forEach(function (w) { if (w.tier === t) group.push(w.w); });
      out = out.concat(shuffleIds(group));
    });
    return out;
  }
  function ensureWordOrder(st) {
    var seen = {};
    var order = (Array.isArray(st.wordOrder) ? st.wordOrder : []).filter(function (id) {
      if (!wordById.has(id) || seen[id]) return false;
      seen[id] = 1;
      return true;
    });
    if (order.length !== WORDS.length) order = shuffledWordIds();
    st.wordOrder = order;
  }
  function wordOrderIndex() {
    var idx = {};
    (state.wordOrder || []).forEach(function (id, i) { idx[id] = i; });
    return idx;
  }

  var WORD_TIERS = {
    1: { name: '高频必考', sub: '最常考，先刷这一档', css: '--t1' },
    2: { name: '中频常考', sub: '阅读里反复出现', css: '--t2' },
    3: { name: '低频偶考', sub: '认得就行，不硬背', css: '--t3' }
  };
  var wordFilter = 'all';
  var swipeCurrent = null;
  var swipeBasePos = -1;
  var swipeDeck = null;
  var swipeBusy = false;

  var TIERS = {
    1: { name: '第一梯队', stars: '★★★★★', sub: '必学骨架', note: '先把句子拆明白', css: '--t1' },
    2: { name: '第二梯队', stars: '★★★★', sub: '语法最小集', note: '够看懂题目和短句', css: '--t2' },
    3: { name: '第三梯队', stars: '★★★', sub: '写作与翻译', note: '作文和翻译的套路', css: '--t3' },
    4: { name: '第四梯队', stars: '★★', sub: '拓展选学', note: '时间够再看', css: '--t4' }
  };
  var TIER_ORDER = [1, 2, 3, 4];

  var state = loadState();
  saveState(state);
  var homeFilter = 'all';
  var homeScroll = 0;
  var lastView = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadState() {
    var out = { done: {}, last: null, quiz: {}, daily: { date: '', ids: [] }, wordsKnown: {}, wordsWrong: {}, wordOrder: [] };
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          if (p.done && typeof p.done === 'object') out.done = p.done;
          if (p.last != null) out.last = Number(p.last) || null;
          if (p.quiz && typeof p.quiz === 'object') out.quiz = p.quiz;
          if (p.daily && typeof p.daily === 'object' && Array.isArray(p.daily.ids)) out.daily = p.daily;
          if (p.wordsKnown && typeof p.wordsKnown === 'object') out.wordsKnown = p.wordsKnown;
          if (p.wordsWrong && typeof p.wordsWrong === 'object') out.wordsWrong = p.wordsWrong;
          if (Array.isArray(p.wordOrder)) out.wordOrder = p.wordOrder;
        }
      }
    } catch (e) {}
    var clean = {};
    Object.keys(out.done).forEach(function (k) {
      if (byId.has(Number(k))) clean[k] = 1;
    });
    out.done = clean;
    var qclean = {};
    Object.keys(out.quiz).forEach(function (k) {
      if (/^\d+-\d+$/.test(k)) qclean[k] = 1;
    });
    out.quiz = qclean;
    var kclean = {};
    Object.keys(out.wordsKnown).forEach(function (k) {
      if (wordById.has(k)) kclean[k] = 1;
    });
    out.wordsKnown = kclean;
    var wclean = {};
    Object.keys(out.wordsWrong).forEach(function (k) {
      if (wordById.has(k)) wclean[k] = 1;
    });
    out.wordsWrong = wclean;
    ensureWordOrder(out);
    if (out.last != null && !byId.has(out.last)) out.last = null;
    ensureToday(out);
    return out;
  }

  function dayKey(d) {
    var t = d || new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }

  /* 跨天就把当天的进度清零，不累积 */
  function ensureToday(s) {
    var st = s || state;
    var today = dayKey();
    if (!st.daily || st.daily.date !== today) {
      st.daily = { date: today, ids: [] };
      return true;
    }
    return false;
  }

  function todayCount() {
    ensureToday();
    return state.daily.ids.length;
  }

  function markToday(id) {
    ensureToday();
    if (state.daily.ids.indexOf(id) < 0) state.daily.ids.push(id);
  }

  /* 今天这一课学完，是否正好达到每日额度 */
  function quotaMetAfter(l) {
    if (state.daily.ids.indexOf(l.id) >= 0) return todayCount() >= DAILY_GOAL;
    return todayCount() + 1 >= DAILY_GOAL;
  }

  function saveState(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s || state)); } catch (e) {}
  }

  function doneCount() {
    return lessons.reduce(function (n, l) { return n + (state.done[l.id] ? 1 : 0); }, 0);
  }

  function continueLesson() {
    if (state.last != null && !state.done[state.last]) return byId.get(state.last) || null;
    var idx = state.last != null ? lessons.findIndex(function (l) { return l.id === state.last; }) : -1;
    var i;
    for (i = idx + 1; i < lessons.length; i++) if (!state.done[lessons[i].id]) return lessons[i];
    for (i = 0; i < lessons.length; i++) if (!state.done[lessons[i].id]) return lessons[i];
    return null;
  }

  function randomLesson() {
    var pool = lessons.filter(function (l) { return !state.done[l.id]; });
    if (!pool.length) pool = lessons;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function tierOf(l) { return TIERS[l.tier] || TIERS[3]; }

  /* ------------------------------ 首页 ------------------------------ */
  function renderHome() {
    document.title = '英语 · 图文速学';
    var total = lessons.length;
    var done = doneCount();
    var pct = total ? Math.round((done / total) * 100) : 0;
    var C = 270.2;
    var offset = C * (1 - pct / 100);
    var next = continueLesson();
    var allDone = done === total;
    var lastL = state.last != null ? byId.get(state.last) : null;

    var tiersHtml = TIER_ORDER.map(function (t) {
      var meta = TIERS[t];
      var items = lessons.filter(function (l) { return l.tier === t; });
      if (!items.length) return '';
      var d = items.filter(function (l) { return state.done[l.id]; }).length;
      var cards = items.map(function (l) {
        var isDone = !!state.done[l.id];
        var rel = relatedWords(l);
        var relHtml = rel.length
          ? '<span class="card-words">' + rel.map(function (w) {
              return '<span class="cw"><b>' + esc(w.w) + '</b>' + esc(shortMean(w)) + '</span>';
            }).join('') + '</span>'
          : '';
        return '' +
          '<button class="card' + (isDone ? ' is-done' : '') + '" data-id="' + l.id + '" style="--tc: var(' + meta.css + ')" type="button">' +
            '<span class="card-num">' + String(l.id).padStart(2, '0') + '</span>' +
            '<span class="card-body">' +
              '<span class="card-title">' + esc(l.title) + '</span>' +
              '<span class="card-hook">' + esc(l.hook) + '</span>' +
              relHtml +
            '</span>' +
            '<span class="card-side">' +
              '<span class="card-time">' + l.minutes + ' 分钟</span>' +
              '<span class="card-check" aria-hidden="true">✓</span>' +
            '</span>' +
          '</button>';
      }).join('');

      return '' +
        '<section class="tier-block" data-tier="' + t + '" style="--tc: var(' + meta.css + ')">' +
          '<div class="tier-head">' +
            '<span class="tier-dot" aria-hidden="true"></span>' +
            '<span class="tier-name">' + meta.name + '</span>' +
            '<span class="tier-sub">' + meta.sub + ' · ' + items.length + ' 块</span>' +
            '<span class="tier-count">' + d + '/' + items.length + (d === items.length && items.length ? ' ✓' : '') + '</span>' +
          '</div>' +
          '<div class="cards">' + cards + '</div>' +
        '</section>';
    }).join('');

    var contLabel = next ? ('第 ' + next.id + ' 课 · ' + String(next.title).split('：')[0]) : '全部学完 · 随机复习';
    var doneToday = todayCount();
    var quotaMet = doneToday >= DAILY_GOAL;
    if (quotaMet) contLabel = '今日 30 公里已走完';
    var ghostLabel = quotaMet ? '加练一节（不推荐）' : '随手学一个';
    var note = quotaMet
      ? '今天已经走够了，剩下的明天再走。'
      : (lastL ? ('上次看到 <b>第 ' + lastL.id + ' 课 · ' + esc(lastL.title) + '</b>') : '从第一梯队开始，先把句子拆明白');

    app.innerHTML = '' +
      '<div class="home wrap view-enter">' +
        '<section class="hero">' +
          '<p class="eyebrow">大学英语四级 · 图文速学</p>' +
          '<h1>一天一课，<br>把英语<em>看懂</em>。</h1>' +
          '<p class="hero-sub">' + total + ' 张图文卡片 · ' + WORDS.length + ' 个四级核心词 · 每天一课，再加几张词卡，不用追长视频。</p>' +
          '<div class="hero-row">' +
            '<div class="ring" role="img" aria-label="已学 ' + done + ' / ' + total + '">' +
              '<svg viewBox="0 0 100 100">' +
                '<circle class="ring-track" cx="50" cy="50" r="43"></circle>' +
                '<circle class="ring-fg" cx="50" cy="50" r="43" stroke-dasharray="' + C + '" stroke-dashoffset="' + offset + '"></circle>' +
              '</svg>' +
              '<div class="ring-num">' + done + '<span>已学 / ' + total + '</span></div>' +
            '</div>' +
            '<div class="hero-actions">' +
              '<button class="btn primary wide" id="continueBtn"' + (quotaMet ? ' data-locked="1"' : '') + ' type="button">' + esc(contLabel) + '</button>' +
              '<button class="btn ghost wide" id="randomBtn" type="button">' + esc(ghostLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="quick-note">' + note + '</p>' +
        '</section>' +

        '<div class="daily-strip' + (quotaMet ? ' is-met' : '') + '">' +
          '<span class="daily-mark" aria-hidden="true">🧭</span>' +
          '<div class="daily-text">' +
            '<b>今日 30 公里 · ' + doneToday + ' / ' + DAILY_GOAL + ' 课</b>' +
            '<span>' + (quotaMet ? '走够了就停。明天同一时间再来，不抢跑。' : '每天固定一小步，学完就停，好天气也不多走。') + '</span>' +
          '</div>' +
        '</div>' +

        modeTabs('home') +

        (allDone ? '<div class="finish-banner"><span>✓</span><span>这几课都过完了。接下来：拿一套四级真题，把阅读里不认识的句子拆一遍。</span></div>' : '') +

        '<div class="section-head">' +
          '<h2>课程地图</h2>' +
          '<div class="filters" role="group" aria-label="筛选课程">' +
            '<button class="chip' + (homeFilter === 'all' ? ' is-on' : '') + '" data-filter="all" type="button">全部</button>' +
            '<button class="chip' + (homeFilter === 'undone' ? ' is-on' : '') + '" data-filter="undone" type="button">未学</button>' +
            '<button class="chip' + (homeFilter === 'done' ? ' is-on' : '') + '" data-filter="done" type="button">已学</button>' +
          '</div>' +
        '</div>' +
        '<div class="tiers">' + tiersHtml + '</div>' +

        '<div class="home-foot">' +
          '<p>按大学英语四级（CET-4）常考内容组织：骨架 4 课、语法 4 课、写作翻译 4 课。每天固定 1 课，学完就停——阿蒙森的队伍好天气也不多走。</p>' +
          '<p>进度存在本机浏览器里。换浏览器或清了数据会重新开始；想从别处继续，用同一台设备同一个浏览器打开就行。</p>' +
        '</div>' +
      '</div>';

    applyFilter();
  }

  function applyFilter() {
    var blocks = app.querySelectorAll('.tier-block');
    Array.prototype.forEach.call(blocks, function (block) {
      var visible = 0;
      var cards = block.querySelectorAll('.card');
      Array.prototype.forEach.call(cards, function (card) {
        var isDone = card.classList.contains('is-done');
        var show = homeFilter === 'all' ||
          (homeFilter === 'undone' && !isDone) ||
          (homeFilter === 'done' && isDone);
        card.hidden = !show;
        if (show) visible++;
      });
      block.hidden = visible === 0;
    });
    Array.prototype.forEach.call(app.querySelectorAll('.chip'), function (chip) {
      chip.classList.toggle('is-on', chip.getAttribute('data-filter') === homeFilter);
    });
  }

  /* ------------------------------ 单词 ------------------------------ */
  function relatedWords(l) {
    return WORDS.filter(function (w) {
      return w.lessons && w.lessons.indexOf(l.id) >= 0;
    }).slice(0, 3);
  }

  function shortMean(w) {
    return String(w.mean).split(/[；;，,]/)[0];
  }

  function wordCounts() {
    return {
      known: Object.keys(state.wordsKnown).length,
      wrong: Object.keys(state.wordsWrong).length
    };
  }

  function modeTabs(active) {
    function cls(name) { return 'mode-tab' + (active === name ? ' is-on' : ''); }
    return '' +
      '<div class="mode-tabs" role="group" aria-label="学习模式">' +
        '<button class="' + cls('home') + '" data-mode="home" type="button">课程</button>' +
        '<button class="' + cls('words') + '" data-mode="words" type="button">记单词 <span class="mt-count">' + WORDS.length + '</span></button>' +
        '<button class="' + cls('swipe') + '" data-mode="swipe" type="button">刷词</button>' +
      '</div>';
  }

  function wordRow(w) {
    var isKnown = !!state.wordsKnown[w.w];
    var isWrong = !!state.wordsWrong[w.w];
    var mark = isWrong ? '错题' : (isKnown ? '✓' : '');
    return '' +
      '<div class="wrow' + (isKnown ? ' is-known' : '') + (isWrong ? ' is-wrong' : '') + '" data-w="' + esc(w.w) + '" data-tier="' + w.tier + '">' +
        '<button class="wrow-main" data-word-open type="button">' +
          '<span class="wword">' + esc(w.w) + '</span>' +
          '<span class="wipa">' + esc(w.ipa) + ' · ' + esc(w.pos) + '</span>' +
          '<span class="wmean">' + esc(w.mean) + '</span>' +
          '<span class="wmark">' + mark + '</span>' +
        '</button>' +
        '<div class="wrow-more" hidden>' +
          '<p class="wex">' + esc(w.ex) + '<span>' + esc(w.exZh) + '</span></p>' +
          '<div class="wacts">' +
            '<button class="wbtn' + (isKnown ? ' is-on' : '') + '" data-word-known type="button">' + (isKnown ? '✓ 已认识' : '✓ 认识') + '</button>' +
            '<button class="wbtn' + (isWrong ? ' is-on' : '') + '" data-word-wrong type="button">' + (isWrong ? '移出错题本' : '⚑ 加入错题本') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function wordRowRefresh(row, id) {
    var known = !!state.wordsKnown[id];
    var wrong = !!state.wordsWrong[id];
    row.classList.toggle('is-known', known);
    row.classList.toggle('is-wrong', wrong);
    var mark = row.querySelector('.wmark');
    if (mark) mark.textContent = wrong ? '错题' : (known ? '✓' : '');
    var kb = row.querySelector('[data-word-known]');
    if (kb) {
      kb.classList.toggle('is-on', known);
      kb.textContent = known ? '✓ 已认识' : '✓ 认识';
    }
    var wb = row.querySelector('[data-word-wrong]');
    if (wb) {
      wb.classList.toggle('is-on', wrong);
      wb.textContent = wrong ? '移出错题本' : '⚑ 加入错题本';
    }
    wordStatsRefresh();
  }

  function wordStatsRefresh() {
    var c = wordCounts();
    var stat = app.querySelector('.words-stat');
    if (stat) stat.innerHTML = '已认 <b>' + c.known + '</b> / ' + WORDS.length + ' · 错题 ' + c.wrong;
    var chip = app.querySelector('[data-wfilter="wrong"]');
    if (chip) chip.textContent = '错题本 ' + c.wrong;
  }

  function openWordRow(row, scrollTo) {
    row.classList.add('is-open');
    var more = row.querySelector('.wrow-more');
    if (more) more.hidden = false;
    if (scrollTo) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function renderWords(focus) {
    document.title = '记单词 · 英语图文课';
    var counts = wordCounts();
    var filters = [
      ['all', '全部'], ['t1', '高频'], ['t2', '中频'], ['t3', '低频'], ['wrong', '错题本 ' + counts.wrong]
    ];
    var filterHtml = filters.map(function (f) {
      var on = wordFilter === f[0] ? ' is-on' : '';
      return '<button class="chip' + on + '" data-wfilter="' + f[0] + '" type="button">' + f[1] + '</button>';
    }).join('');

    var orderPos = wordOrderIndex();
    var groups = [1, 2, 3].map(function (t) {
      var meta = WORD_TIERS[t];
      var list = WORDS.filter(function (w) {
        if (w.tier !== t) return false;
        if (wordFilter === 'wrong') return !!state.wordsWrong[w.w];
        if (/^t\d$/.test(wordFilter)) return wordFilter === 't' + t;
        return true;
      }).sort(function (a, b) {
        var pa = orderPos[a.w] == null ? 1e9 : orderPos[a.w];
        var pb = orderPos[b.w] == null ? 1e9 : orderPos[b.w];
        return pa - pb;
      });
      if (!list.length) return '';
      return '' +
        '<section class="word-tier" data-word-tier="' + t + '" style="--tc: var(' + meta.css + ')">' +
          '<div class="word-tier-head">' +
            '<span class="wt-dot" aria-hidden="true"></span>' +
            '<span>' + meta.name + '</span>' +
            '<span class="wt-sub">' + meta.sub + '</span>' +
            '<span class="wt-count">' + list.length + ' 词</span>' +
          '</div>' +
          '<div class="wrows">' + list.map(wordRow).join('') + '</div>' +
        '</section>';
    }).join('');

    app.innerHTML = '' +
      '<div class="words wrap view-enter">' +
        modeTabs('words') +
        '<div class="words-head"><h1>记单词</h1><span class="words-stat">已认 <b>' + counts.known + '</b> / ' + WORDS.length + ' · 错题 ' + counts.wrong + '</span></div>' +
        '<p class="words-note">按《四级词汇闪过》的思路：<b>高频 → 中频 → 低频</b>，每档内部乱序，避免按字母死记。先认词义，拿不准就点开例句；记不住的丢进错题本，刷词时会更常出现。</p>' +
        '<div class="words-filters">' + filterHtml + '<button class="chip" data-word-shuffle type="button" title="重新洗牌">⇄ 打乱</button></div>' +
        (groups || '<p class="words-note">这个筛选下还没有词。去「刷词」随便划几张，或者把筛选切回「全部」。</p>') +
      '</div>';

    if (focus && wordById.has(focus)) {
      var rows = app.querySelectorAll('.wrow');
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].getAttribute('data-w') === focus) {
          openWordRow(rows[i], true);
          break;
        }
      }
    }
  }

  /* ------------------------------ 刷词 ------------------------------ */
  function pickNextSwipe(exclude) {
    var wrongIds = Object.keys(state.wordsWrong).filter(function (id) {
      return wordById.has(id) && id !== exclude;
    });
    if (wrongIds.length && Math.random() < 0.34) {
      return wordById.get(wrongIds[Math.floor(Math.random() * wrongIds.length)]);
    }
    if (!WORDS.length) return null;
    if (!swipeDeck || !swipeDeck.length || swipeBasePos + 1 >= swipeDeck.length) {
      swipeDeck = shuffledWordIds();
      swipeBasePos = -1;
    }
    swipeBasePos++;
    var w = wordById.get(swipeDeck[swipeBasePos]);
    if (w && w.w === exclude && swipeDeck.length > 1) {
      if (swipeBasePos + 1 >= swipeDeck.length) {
        swipeDeck = shuffledWordIds();
        swipeBasePos = -1;
      }
      swipeBasePos++;
      w = wordById.get(swipeDeck[swipeBasePos]);
    }
    return w;
  }

  function swipeStatsRefresh() {
    var c = wordCounts();
    var stat = app.querySelector('.words-stat');
    if (stat) stat.innerHTML = '已认 <b>' + c.known + '</b> / ' + WORDS.length + ' · 错题 ' + c.wrong;
    var prog = app.querySelector('.swipe-progress');
    if (prog) prog.textContent = '错题本 ' + c.wrong + ' 词 · 高频优先，错题会插队复现';
  }

  function showSwipe(w) {
    swipeCurrent = w;
    var card = document.getElementById('swipeCard');
    if (!card || !w) return;
    var meta = WORD_TIERS[w.tier] || WORD_TIERS[3];
    var isWrong = !!state.wordsWrong[w.w];
    card.classList.remove('is-revealed', 'is-out-up', 'is-in');
    delete card.dataset.swiped;
    card.innerHTML = '' +
      '<span class="swipe-tier"><b>' + meta.name + '</b> · ' + esc(w.pos) + '</span>' +
      (isWrong ? '<span class="swipe-badge-wrong">错题本</span>' : '') +
      '<p class="swipe-word">' + esc(w.w) + '</p>' +
      '<p class="swipe-ipa">' + esc(w.ipa) + '</p>' +
      '<div class="swipe-reveal">' +
        '<p class="swipe-mean">' + esc(w.mean) + '</p>' +
        '<p class="swipe-ex">' + esc(w.ex) + '<span>' + esc(w.exZh) + '</span></p>' +
      '</div>' +
      '<span class="swipe-tap-hint">点一下看意思 · 上滑下一张</span>';
    void card.offsetWidth;
    card.classList.add('is-in');
    swipeStatsRefresh();
  }

  function renderSwipe() {
    document.title = '刷词 · 英语图文课';
    app.innerHTML = '' +
      '<div class="swipe wrap view-enter">' +
        modeTabs('swipe') +
        '<div class="words-head"><h1>刷词</h1><span class="words-stat"></span></div>' +
        '<div class="swipe-stage"><div class="swipe-card" id="swipeCard" role="button" tabindex="0" aria-label="点一下看意思，上滑下一张"></div></div>' +
        '<div class="swipe-actions">' +
          '<button class="btn ghost" data-swipe-wrong type="button">还不认识</button>' +
          '<button class="btn primary" data-swipe-known type="button">认识了</button>' +
        '</div>' +
        '<p class="swipe-progress"></p>' +
      '</div>';
    if (!swipeCurrent || !wordById.has(swipeCurrent.w)) swipeCurrent = pickNextSwipe(null);
    showSwipe(swipeCurrent);
    bindSwipeGestures();
  }

  function swipeAdvance() {
    if (swipeBusy) return;
    var card = document.getElementById('swipeCard');
    var prevId = swipeCurrent ? swipeCurrent.w : null;
    if (!card) return;
    swipeBusy = true;
    card.classList.add('is-out-up');
    setTimeout(function () {
      swipeBusy = false;
      showSwipe(pickNextSwipe(prevId));
    }, 160);
  }

  function swipeMark(kind) {
    if (!swipeCurrent) return;
    var id = swipeCurrent.w;
    if (kind === 'known') {
      state.wordsKnown[id] = 1;
      delete state.wordsWrong[id];
    } else {
      state.wordsWrong[id] = 1;
      delete state.wordsKnown[id];
    }
    saveState();
    swipeAdvance();
  }

  function bindSwipeGestures() {
    var card = document.getElementById('swipeCard');
    if (!card) return;
    var startY = 0, dy = 0, dragging = false;
    card.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      startY = e.touches[0].clientY;
      dy = 0;
      dragging = true;
      card.style.transition = 'none';
    }, { passive: true });
    card.addEventListener('touchmove', function (e) {
      if (!dragging) return;
      dy = e.touches[0].clientY - startY;
      if (dy < 0) card.style.transform = 'translateY(' + Math.round(dy * 0.55) + 'px)';
    }, { passive: true });
    card.addEventListener('touchend', function () {
      if (!dragging) return;
      dragging = false;
      card.style.transition = '';
      card.style.transform = '';
      if (dy < -70) {
        card.dataset.swiped = '1';
        swipeAdvance();
      }
      dy = 0;
    });
    card.addEventListener('click', function () {
      if (card.dataset.swiped === '1') { delete card.dataset.swiped; return; }
      card.classList.toggle('is-revealed');
    });
  }

  /* ------------------------------ 课程页 ------------------------------ */
  function renderLesson(id) {
    var l = byId.get(Number(id));
    if (!l) { location.hash = '#/'; return; }
    if (state.last !== l.id) {
      state.last = l.id;
      saveState();
    }
    document.title = l.title + ' · 英语图文课';
    var meta = tierOf(l);
    var idx = lessons.findIndex(function (x) { return x.id === l.id; });
    var prev = lessons[idx - 1] || null;
    var next = lessons[idx + 1] || null;
    var isDone = !!state.done[l.id];

    var doneLabel;
    if (!isDone && quotaMetAfter(l)) doneLabel = '学会了 · 今日收工';
    else if (!isDone && next) doneLabel = '学会了 · 下一课 →';
    else if (!isDone && !next) doneLabel = '学会了 · 回目录';
    else if (isDone && next) doneLabel = '下一课 →';
    else doneLabel = '回目录';

    var tags = (l.tags || []).map(function (t) {
      return '<span class="meta-pill">' + esc(t) + '</span>';
    }).join('');

    app.innerHTML = '' +
      '<div class="lesson wrap view-enter" style="--tc: var(' + meta.css + ')">' +
        '<div class="lesson-head">' +
          '<div class="kicker">' + meta.name + ' · ' + meta.sub + '</div>' +
          '<h1 class="lesson-title">' + esc(l.title) + '</h1>' +
          '<p class="lesson-hook">' + esc(l.hook) + '</p>' +
          '<div class="lesson-meta">' +
            '<span class="meta-pill">约 ' + l.minutes + ' 分钟</span>' +
            '<span class="meta-pill">' + esc(l.chapter) + '</span>' +
            tags +
          '</div>' +
          '<div class="lesson-rule"></div>' +
        '</div>' +
        '<article class="lesson-body" id="lessonBody">' + l.body + '</article>' +
        quizSection(l) +
        '<div class="lesson-end">' +
          '<p class="end-note">看完不等于会用。先合上这一页，把下面的例句遮住中文，自己说一遍意思，再点「学会了」。</p>' +
          '<div class="pager">' +
            '<button class="btn ghost" data-go="prev"' + (prev ? '' : ' disabled') + ' type="button">' + (prev ? '← ' + esc(prev.title) : '← 已是第一课') + '</button>' +
            '<button class="btn ghost" data-go="next"' + (next ? '' : ' disabled') + ' type="button">' + (next ? esc(next.title) + ' →' : '已是最后一课 →') + '</button>' +
          '</div>' +
          (isDone ? '<button class="undo-link" data-undo type="button">取消「已学会」标记</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="bottom-bar"><div class="bb-inner">' +
        '<button class="btn ghost bb-back" data-home type="button" aria-label="返回目录">‹</button>' +
        '<span class="bb-progress">' + (idx + 1) + ' / ' + lessons.length + '</span>' +
        '<button class="btn primary" data-done type="button">' + doneLabel + '</button>' +
      '</div></div>';


    var body = document.getElementById('lessonBody');
    if (body) body.setAttribute('data-lesson-id', String(l.id));
  }

  /* ------------------------------ 随堂闯关 ------------------------------ */
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function quizDots(doneCount, total) {
    var out = '';
    for (var i = 0; i < total; i++) {
      out += '<i' + (i < doneCount ? ' class="is-done"' : '') + '></i>';
    }
    return out;
  }

  function quizSection(l) {
    var ladders = QUIZZES[l.id];
    if (!ladders || !ladders.length) return '';

    var cards = ladders.map(function (lad, qi) {
      var key = l.id + '-' + qi;
      var passed = !!state.quiz[key];
      var rendered = lad.steps.map(function (st, si) {
        var opts = shuffle(st.options.slice()).map(function (o, oi) {
          var letter = 'ABC'.charAt(oi);
          var why = o.why ? '<span class="qopt-why" hidden>' + o.why + '</span>' : '';
          var tip = o.tip ? '<span class="qopt-tip" hidden>' + o.tip + '</span>' : '';
          return {
            html: '' +
              '<button class="qopt" type="button" data-ok="' + (o.ok ? '1' : '0') + '">' +
                '<span class="qkey" aria-hidden="true">' + letter + '</span>' +
                '<span class="qopt-body">' +
                  '<span class="qopt-text">' + o.t + '</span>' +
                  why + tip +
                '</span>' +
              '</button>',
            ok: !!o.ok,
            letter: letter,
            t: o.t,
            tip: o.tip || ''
          };
        });
        return { st: st, si: si, opts: opts, correct: opts.filter(function (o) { return o.ok; })[0] };
      });

      var stepsHtml = rendered.map(function (r) {
        return '' +
          '<div class="qstep" data-step="' + r.si + '"' + (r.si ? ' hidden' : '') + '>' +
            '<p class="qstep-label">第 ' + (r.si + 1) + ' 步 · 共 ' + lad.steps.length + ' 步</p>' +
            '<p class="qtext">' + r.st.q + '</p>' +
            '<div class="qopts">' + r.opts.map(function (o) { return o.html; }).join('') + '</div>' +
          '</div>';
      }).join('');

      var recapHtml = '' +
        '<details class="qrecap" open>' +
          '<summary>本关解析 · ' + lad.steps.length + ' 题</summary>' +
          '<ol class="qr-list">' +
            rendered.map(function (r) {
              return '' +
                '<li class="qr-item">' +
                  '<p class="qr-q"><span class="qr-num" aria-hidden="true">' + (r.si + 1) + '</span><span>' + r.st.q + '</span></p>' +
                  '<p class="qr-a">✓ 正确答案 ' + r.correct.letter + '：' + r.correct.t + '</p>' +
                  (r.correct.tip ? '<p class="qr-why">' + r.correct.tip + '</p>' : '') +
                '</li>';
            }).join('') +
          '</ol>' +
        '</details>';

      var nextBtn = qi + 1 < ladders.length
        ? '<button class="btn ghost qnext" type="button" data-next-ladder="' + (qi + 1) + '">下一关 →</button>'
        : '<button class="btn ghost qnext" type="button" data-quiz-end>回到页尾</button>';

      return '' +
        '<div class="quiz-card" data-ladder="' + key + '">' +
          '<div class="qc-head">' +
            '<span class="qc-num">' + (qi + 1 < 10 ? '0' + (qi + 1) : (qi + 1)) + '</span>' +
            '<span class="qc-name">' + lad.name + '</span>' +
            (passed ? '<span class="qc-badge">✓ 已通关</span>' : '') +
            '<span class="qc-dots" aria-hidden="true">' + quizDots(0, lad.steps.length) + '</span>' +
          '</div>' +
          '<div class="qc-body">' +
            stepsHtml +
            '<div class="qfinish" hidden>' +
              '<span class="qconfetti" aria-hidden="true"></span>' +
              '<p class="qfinish-emoji" aria-hidden="true">🎉</p>' +
              '<p class="qfinish-title">' + (qi + 1 < ladders.length ? '第 ' + (qi + 1) + ' 关，通过！' : '全部通关！') + '</p>' +
              '<p class="qfinish-text">' + (lad.done || '') + '</p>' +
              recapHtml +
              nextBtn +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');

    return '' +
      '<section class="quiz" aria-labelledby="quizHeading">' +
        '<div class="quiz-intro">' +
          '<p class="quiz-kicker">随堂闯关</p>' +
          '<h2 id="quizHeading">别急着翻页，先过 ' + ladders.length + ' 关</h2>' +
          '<p class="quiz-lead">每关 3 步，选错会告诉你错在哪；全部选对才算过。</p>' +
        '</div>' +
        cards +
      '</section>';
  }

  function pickQuizOption(btn) {
    var step = btn.closest('.qstep');
    if (!step || step.hasAttribute('data-solved')) return;
    var card = btn.closest('.quiz-card');
    if (!card) return;

    if (btn.getAttribute('data-ok') === '1') {
      step.setAttribute('data-solved', '1');
      btn.classList.add('is-right');
      Array.prototype.forEach.call(step.querySelectorAll('.qopt'), function (b) {
        b.disabled = true;
      });
      var tip = btn.querySelector('.qopt-tip');
      if (tip) tip.hidden = false;
      var dots = card.querySelectorAll('.qc-dots i');
      var si = Number(step.getAttribute('data-step'));
      if (dots[si]) dots[si].classList.add('is-done');
      setTimeout(function () { advanceQuizStep(step); }, tip ? 2200 : 850);
    } else {
      btn.disabled = true;
      btn.classList.add('is-wrong');
      var why = btn.querySelector('.qopt-why');
      if (why) why.hidden = false;
      btn.classList.remove('qshake');
      void btn.offsetWidth;
      btn.classList.add('qshake');
    }
  }

  function advanceQuizStep(step) {
    var card = step.closest('.quiz-card');
    if (!card) return;
    var steps = card.querySelectorAll('.qstep');
    var si = Number(step.getAttribute('data-step'));
    step.hidden = true;

    if (si + 1 < steps.length) {
      var nextStep = steps[si + 1];
      nextStep.hidden = false;
      var r = nextStep.getBoundingClientRect();
      if (r.top < 60 || r.bottom > window.innerHeight - 80) {
        nextStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    var key = card.getAttribute('data-ladder');
    if (key && !state.quiz[key]) {
      state.quiz[key] = 1;
      saveState();
    }
    if (!card.querySelector('.qc-badge')) {
      var head = card.querySelector('.qc-head');
      var badge = document.createElement('span');
      badge.className = 'qc-badge';
      badge.textContent = '✓ 已通关';
      var dotsEl = head.querySelector('.qc-dots');
      head.insertBefore(badge, dotsEl);
    }
    var fin = card.querySelector('.qfinish');
    fin.hidden = false;
    quizBurst(card.querySelector('.qconfetti'));
    fin.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function quizBurst(host) {
    if (!host) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    host.innerHTML = '';
    var colors = ['var(--accent)', 'var(--gold)', 'var(--teal)', 'var(--slate)'];
    for (var i = 0; i < 16; i++) {
      var bit = document.createElement('i');
      var ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.35;
      var dist = 42 + Math.random() * 58;
      bit.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      bit.style.setProperty('--dy', Math.round(Math.sin(ang) * dist - 26) + 'px');
      bit.style.setProperty('--rot', Math.round(Math.random() * 520 - 260) + 'deg');
      bit.style.setProperty('--c', colors[i % colors.length]);
      host.appendChild(bit);
    }
  }

  /* ------------------------------ 路由 ------------------------------ */
  function route() {
    if (lastView === 'home') homeScroll = window.scrollY;
    var m = location.hash.match(/^#\/lesson\/(\d+)$/);
    if (m) {
      renderLesson(Number(m[1]));
      window.scrollTo(0, 0);
      lastView = 'lesson';
      return;
    }
    var mw = location.hash.match(/^#\/words(?:\/([^\/]*))?$/);
    if (mw) {
      var focus = mw[1] ? decodeURIComponent(mw[1]) : null;
      renderWords(focus);
      window.scrollTo(0, 0);
      lastView = 'words';
      return;
    }
    if (/^#\/swipe$/.test(location.hash)) {
      renderSwipe();
      window.scrollTo(0, 0);
      lastView = 'swipe';
      return;
    }
    renderHome();
    if (lastView && lastView !== 'home') {
      var y = homeScroll;
      requestAnimationFrame(function () { window.scrollTo(0, y || 0); });
    } else {
      window.scrollTo(0, 0);
    }
    lastView = 'home';
  }

  function go(id) { location.hash = '#/lesson/' + id; }

  function markDoneAndNext(id) {
    var l = byId.get(Number(id));
    if (!l) return;
    var wasDone = !!state.done[l.id];
    if (!wasDone) state.done[l.id] = 1;
    markToday(l.id);
    saveState();
    /* 达到今日额度：不再往下一课跳，直接回目录休息 */
    if (todayCount() >= DAILY_GOAL) {
      location.hash = '#/';
      return;
    }
    var idx = lessons.findIndex(function (x) { return x.id === l.id; });
    var next = lessons[idx + 1];
    if (next) go(next.id);
    else location.hash = '#/';
  }

  /* ------------------------------ 事件 ------------------------------ */
  document.addEventListener('click', function (e) {
    var t = e.target;

    var modeBtn = t.closest('[data-mode]');
    if (modeBtn) {
      var mode = modeBtn.getAttribute('data-mode');
      location.hash = mode === 'home' ? '#/' : '#/' + mode;
      return;
    }

    var wfilter = t.closest('[data-wfilter]');
    if (wfilter) {
      wordFilter = wfilter.getAttribute('data-wfilter');
      renderWords(null);
      return;
    }
    var wshuffle = t.closest('[data-word-shuffle]');
    if (wshuffle) {
      state.wordOrder = shuffledWordIds();
      saveState();
      swipeDeck = null;
      swipeBasePos = -1;
      renderWords(null);
      return;
    }
    var wopen = t.closest('[data-word-open]');
    if (wopen) {
      var wrow = wopen.closest('.wrow');
      if (wrow) {
        var more = wrow.querySelector('.wrow-more');
        var open = wrow.classList.toggle('is-open');
        if (more) more.hidden = !open;
      }
      return;
    }
    var wk = t.closest('[data-word-known]');
    if (wk) {
      var wr = wk.closest('.wrow');
      var wid = wr ? wr.getAttribute('data-w') : null;
      if (wid) {
        if (state.wordsKnown[wid]) delete state.wordsKnown[wid];
        else {
          state.wordsKnown[wid] = 1;
          delete state.wordsWrong[wid];
        }
        saveState();
        wordRowRefresh(wr, wid);
      }
      return;
    }
    var ww = t.closest('[data-word-wrong]');
    if (ww) {
      var wr2 = ww.closest('.wrow');
      var wid2 = wr2 ? wr2.getAttribute('data-w') : null;
      if (wid2) {
        if (state.wordsWrong[wid2]) delete state.wordsWrong[wid2];
        else {
          state.wordsWrong[wid2] = 1;
          delete state.wordsKnown[wid2];
        }
        saveState();
        wordRowRefresh(wr2, wid2);
        if (wordFilter === 'wrong' && !state.wordsWrong[wid2]) wr2.hidden = true;
      }
      return;
    }
    if (t.closest('[data-swipe-known]')) { swipeMark('known'); return; }
    if (t.closest('[data-swipe-wrong]')) { swipeMark('wrong'); return; }

    var quizOpt = t.closest('.qopt');
    if (quizOpt) {
      if (!quizOpt.disabled) pickQuizOption(quizOpt);
      return;
    }
    var nextLadder = t.closest('[data-next-ladder]');
    if (nextLadder) {
      var qcards = document.querySelectorAll('.quiz-card');
      var qtarget = qcards[Number(nextLadder.getAttribute('data-next-ladder'))];
      if (qtarget) qtarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (t.closest('[data-quiz-end]')) {
      var endEl = document.querySelector('.lesson-end');
      if (endEl) endEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    var card = t.closest('.card[data-id]');
    if (card) { go(card.getAttribute('data-id')); return; }

    if (t.closest('#continueBtn')) {
      if (todayCount() >= DAILY_GOAL) {
        var strip = document.querySelector('.daily-strip');
        if (strip) {
          strip.scrollIntoView({ behavior: 'smooth', block: 'center' });
          strip.classList.add('pulse');
          setTimeout(function () { strip.classList.remove('pulse'); }, 1000);
        }
        return;
      }
      var next = continueLesson();
      if (next) go(next.id);
      else { var r = randomLesson(); if (r) go(r.id); }
      return;
    }
    if (t.closest('#randomBtn')) {
      var r2 = randomLesson();
      if (r2) go(r2.id);
      return;
    }
    if (t.closest('#themeBtn')) {
      toggleTheme();
      return;
    }

    var chip = t.closest('.chip[data-filter]');
    if (chip) {
      homeFilter = chip.getAttribute('data-filter');
      applyFilter();
      return;
    }

    if (t.closest('[data-home]')) { location.hash = '#/'; return; }

    if (t.closest('[data-done]')) {
      var bodyEl = document.getElementById('lessonBody');
      var lid = bodyEl ? Number(bodyEl.getAttribute('data-lesson-id')) : null;
      if (lid != null) markDoneAndNext(lid);
      return;
    }

    if (t.closest('[data-undo]')) {
      var b = document.getElementById('lessonBody');
      var uid = b ? Number(b.getAttribute('data-lesson-id')) : null;
      if (uid != null) {
        delete state.done[uid];
        saveState();
        renderLesson(uid);
      }
      return;
    }

    var goBtn = t.closest('[data-go]');
    if (goBtn && !goBtn.disabled) {
      var bb = document.getElementById('lessonBody');
      var cid = bb ? Number(bb.getAttribute('data-lesson-id')) : null;
      if (cid == null) return;
      var i = lessons.findIndex(function (x) { return x.id === cid; });
      var target = goBtn.getAttribute('data-go') === 'prev' ? lessons[i - 1] : lessons[i + 1];
      if (target) go(target.id);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (lastView === 'swipe') {
      if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        swipeAdvance();
        return;
      }
      if (e.key === 'Enter') {
        var sc = document.getElementById('swipeCard');
        if (sc) sc.classList.toggle('is-revealed');
        return;
      }
    }
    if (lastView !== 'lesson') return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var bodyEl = document.getElementById('lessonBody');
    if (!bodyEl) return;
    var id = Number(bodyEl.getAttribute('data-lesson-id'));
    var i = lessons.findIndex(function (x) { return x.id === id; });
    if (e.key === 'ArrowRight' && lessons[i + 1]) { go(lessons[i + 1].id); }
    if (e.key === 'ArrowLeft' && lessons[i - 1]) { go(lessons[i - 1].id); }
  });

  /* ------------------------------ 主题 ------------------------------ */
  function resolvedDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function updateThemeBtn() {
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    btn.textContent = resolvedDark() ? '☀' : '◐';
    btn.title = resolvedDark() ? '切换到浅色' : '切换到深色';
  }
  function toggleTheme() {
    var next = resolvedDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    updateThemeBtn();
  }

  /* ------------------------------ 启动 ------------------------------ */
  if (!lessons.length) {
    app.innerHTML = '<div class="wrap" style="padding:40px 0"><p>课程数据没有加载出来。请确认 lessons.js 和本页在同一目录，并通过本地服务打开。</p></div>';
    return;
  }
  updateThemeBtn();
  window.addEventListener('hashchange', route);
  route();
})();
