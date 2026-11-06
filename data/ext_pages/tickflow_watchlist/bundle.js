const Co = window.__TSP_EXT__, Vn = `
#wl-root,#wl-root *{margin:0;padding:0;box-sizing:border-box}
#wl-root{
  --bg:#0a0a0b;--card:#18181b;--border:#353539;--border-soft:#26262a;
  --text:#fafafa;--muted:#8e8e96;--up:#f04438;--down:#12b76a;--gold:#eab308;--brand:#f04438;--hover:var(--chip);
  --chip:var(--chip);--chip2:var(--chip2);--chip3:var(--chip3);--onchip:#ffffff;--navbg:rgba(10,10,11,.86);
}
#wl-root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:var(--bg);color:var(--text);min-height:100vh;overflow:hidden}   /* 页面整体不滚动: 头部常驻, 仅tableWrap内部滚动(zoom下viewport-sticky不可靠) */
#wl-root .navbar{position:relative;z-index:20;height:52px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;background:var(--navbg);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
#wl-root .brand{display:flex;align-items:center;gap:10px}
#wl-root .logo{font-size:1.02em;font-weight:700;color:var(--onchip);letter-spacing:.01em}
#wl-root .refresh-time{font-size:.72em;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
#wl-root .brand .divider{width:1px;height:16px;background:var(--chip3);margin:0 12px;flex:none}
#wl-root .nav-back{display:inline-flex;align-items:center;gap:4px;text-decoration:none;color:var(--muted);font-size:.78em;transition:color .15s;flex:none}
#wl-root .nav-back:hover{color:var(--text)}

#wl-root #localStatusBadge{font-size:.68em;padding:2px 7px;border-radius:10px;background:var(--chip);color:var(--muted);border:1px solid var(--border);user-select:none;transition:all .2s;white-space:nowrap}
#wl-root #localStatusBadge.online{background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.35);color:#12b76a}
#wl-root #ashareBtn{font-size:.68em;padding:3px 10px;border-radius:10px;background:var(--chip);color:var(--muted);border:1px solid var(--border);cursor:pointer;white-space:nowrap;transition:all .2s}
#wl-root #ashareBtn.up{background:rgba(239,68,68,.15);border-color:rgba(239,68,68,.45);color:#f04438}
#wl-root #ashareBtn.down{background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.35);color:#12b76a}
#wl-root #specialBtn{font-size:.68em;padding:3px 10px;border-radius:10px;background:var(--chip);color:var(--muted);border:1px solid var(--border);cursor:pointer;white-space:nowrap;transition:all .2s;margin-left:6px}
#wl-root #specialBtn:hover{color:var(--onchip);border-color:rgba(245,184,61,.5)}
#wl-root #alertBtn{font-size:.68em;padding:3px 10px;border-radius:10px;background:var(--chip);color:var(--muted);border:1px solid var(--border);cursor:pointer;white-space:nowrap;transition:all .2s;margin-left:6px}
#wl-root #alertBtn:hover{color:var(--onchip);border-color:rgba(56,189,248,.5)}
#wl-root #alertBtn.on{background:rgba(56,189,248,.12);border-color:rgba(56,189,248,.45);color:#38bdf8}
#wl-root #alertBanner{display:none;position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(234,179,8,.96);color:#141925;border-radius:10px;padding:10px 16px;font-size:.8em;font-weight:700;box-shadow:0 10px 40px rgba(0,0,0,.5);cursor:pointer;max-width:90vw}
#wl-root #themeBtn{font-size:.8em;padding:3px 8px;border-radius:10px;background:var(--chip);color:var(--muted);border:1px solid var(--border);cursor:pointer;transition:all .2s;margin-left:6px;line-height:1.2}
#wl-root #themeBtn:hover{color:var(--onchip);border-color:rgba(168,85,247,.5)}

/* ====== 白天主题: 整页反色(色相保持), 画布反向抵消保持图表原色, 涨跌文字提对比 ====== */
#wl-root.theme-light{ background:var(--bg);--bg:#fafafa;--card:#ffffff;--border:#e4e4e7;--border-soft:#ebebef;--text:#18181b;--muted:#a1a1aa;--up:#f04438;--down:#12b76a;--gold:#ca8a04;--brand:#f04438;--hover:rgba(24,24,27,.045);--chip:rgba(24,24,27,.05);--chip2:rgba(24,24,27,.08);--chip3:rgba(24,24,27,.22);--onchip:#18181b;--navbg:rgba(255,255,255,.86); }

#wl-root.theme-light canvas{ filter: invert(1) hue-rotate(180deg); }   /* 画布按深色设计绘制, 亮色下反相抵消 */


#wl-root #aiFab{position:fixed;right:16px;bottom:16px;z-index:95;background:linear-gradient(135deg,#7c3aed,#f04438);color:var(--onchip);border-radius:20px;padding:9px 16px;font-size:.8em;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(124,58,237,.4);user-select:none;transition:transform .15s;white-space:nowrap}
#wl-root #aiFab:hover{transform:translateY(-2px)}

#wl-root .index-bubbles{display:flex;align-items:center;gap:8px;margin:0 16px;overflow-x:auto;-webkit-overflow-scrolling:touch}
#wl-root .index-bubbles::-webkit-scrollbar{display:none}
#wl-root .index-bubble{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;background:var(--chip);border:1px solid var(--border);border-radius:14px;font-size:.73em;cursor:pointer;user-select:none;transition:all .15s;white-space:nowrap}
#wl-root .index-bubble:hover{background:var(--chip2);border-color:var(--chip3);transform:translateY(-1px)}
#wl-root .index-bubble .ib-name{color:var(--muted);font-weight:500}
#wl-root .index-bubble:hover .ib-name{color:var(--onchip)}
#wl-root .index-bubble .ib-val{font-weight:700;font-variant-numeric:tabular-nums}
#wl-root .index-bubble .ib-pct{font-weight:600;font-variant-numeric:tabular-nums}
#wl-root .index-bubble.up .ib-val, .index-bubble.up .ib-pct{color:var(--up)}
#wl-root .index-bubble.down .ib-val, .index-bubble.down .ib-pct{color:var(--down)}
#wl-root .index-bubble.flat .ib-val, .index-bubble.flat .ib-pct{color:var(--text)}

#wl-root .toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 16px;background:var(--bg);border-bottom:1px solid var(--border-soft)}
#wl-root .toolbar .label{font-size:.74em;color:var(--muted)}
#wl-root #sortDirBtn{background:transparent;color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 10px;font-size:.74em;cursor:pointer;transition:border-color .15s,color .15s}
#wl-root #sortDirBtn:hover{border-color:rgba(239,68,68,.55);color:var(--onchip)}
#wl-root .col-toggles{display:flex;flex-wrap:wrap;gap:4px}
#wl-root .col-dd-wrap{position:relative;display:inline-block}
#wl-root .col-dd-btn{padding:3px 10px;border-radius:6px;font-size:.7em;cursor:pointer;user-select:none;background:transparent;color:var(--muted);border:1px solid var(--border);transition:.15s}
#wl-root .col-dd-btn:hover,.col-dd-btn.on{color:var(--text);border-color:var(--chip3)}
#wl-root .col-dd-panel{display:none;position:absolute;top:calc(100% + 6px);left:0;z-index:160;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:8px 10px;box-shadow:0 12px 40px rgba(0,0,0,.5);grid-template-columns:repeat(3,minmax(92px,1fr));gap:1px 10px;max-height:62vh;overflow-y:auto;overscroll-behavior:contain}
#wl-root .col-dd-panel.open{display:grid}
#wl-root .col-dd-item{display:flex;align-items:center;gap:6px;padding:4px 2px;font-size:.72em;color:var(--muted);cursor:pointer;white-space:nowrap;border-radius:5px}
#wl-root .col-dd-item:hover{color:var(--text);background:var(--chip)}
#wl-root .col-dd-item input{accent-color:#f04438;cursor:pointer}
#wl-root .col-dd-item.on{color:var(--onchip)}
#wl-root .col-toggle{padding:3px 8px;border-radius:6px;font-size:.7em;cursor:pointer;user-select:none;background:transparent;color:var(--muted);border:1px solid var(--border);transition:.15s}
#wl-root .col-toggle:hover{color:var(--text);border-color:var(--chip3)}
#wl-root .col-toggle.on{background:rgba(239,68,68,.14);color:var(--onchip);border-color:rgba(239,68,68,.45)}
#wl-root .add-box{display:flex;align-items:center;gap:6px}
#wl-root #addStockInput{background:var(--card);border:1px solid var(--border);color:var(--onchip);padding:5px 10px;border-radius:6px;font-size:.74em;width:150px;outline:none;transition:border-color .15s}
#wl-root #addStockInput:focus{border-color:rgba(239,68,68,.6);color:var(--onchip)}
#wl-root .group-bar{display:flex;align-items:center;gap:8px;padding:8px 16px 4px;flex-wrap:wrap;background:var(--bg)}
#wl-root .group-chip{background:var(--card);border:1px solid var(--border);color:var(--muted);border-radius:14px;padding:3px 12px;font-size:.74em;cursor:pointer;transition:.15s;white-space:nowrap;user-select:none}
#wl-root .group-chip:hover{color:var(--onchip);border-color:rgba(239,68,68,.5)}
#wl-root .group-chip.on{background:rgba(239,68,68,.15);color:#ff6b74;border-color:rgba(239,68,68,.5)}
#wl-root .group-chip .gops{margin-left:4px;opacity:.75}
#wl-root .group-chip .gops:hover{opacity:1;color:var(--onchip)}
#wl-root .gmenu-item:hover{background:rgba(239,68,68,.15)}
#wl-root #specialModal > div, #specialModal [id^="sp"]{overscroll-behavior:contain}   /* 弹窗内滚轮不穿透到首页 */
#wl-root #addBtn{background:var(--brand);color:var(--onchip);border:none;padding:5px 12px;border-radius:6px;font-size:.74em;font-weight:600;cursor:pointer;transition:opacity .15s}
#wl-root #addBtn:hover{opacity:.85}
#wl-root #stockCount{font-size:.7em;color:var(--muted);font-variant-numeric:tabular-nums}
#wl-root .grid-table{width:100%;min-width:1200px;overflow:auto}   /* 表格自带滚动条: 头部三行在文档流内天然固定 */
#wl-root .grid-row{display:grid;align-items:center;gap:6px 8px;padding:0 12px;border-bottom:1px solid var(--border-soft);transition:background .12s}
#wl-root .grid-row:hover{background:var(--hover)}
#wl-root .grid-row.stock-row{padding:8px 12px;cursor:default}
#wl-root .grid-row.header-row{padding:8px 12px 6px;position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--border)}
#wl-root .grid-row.stock-row:last-child{border-bottom:none}
#wl-root .col-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;cursor:pointer}
#wl-root .col-name:hover .sname{color:#38bdf8}
#wl-root .col-name .sname{font-size:.84em;font-weight:600;color:var(--onchip);transition:color .15s}
#wl-root .col-name .scode{font-size:.7em;color:var(--muted);font-variant-numeric:tabular-nums}
#wl-root .col-spark{width:120px;min-width:120px;cursor:pointer}
#wl-root .col-spark canvas{display:block;margin:0 auto}
#wl-root .col-cell{text-align:center;font-size:.78em;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--text)}
#wl-root .col-cell.up{color:var(--up);font-weight:600}
#wl-root .col-cell.down{color:var(--down);font-weight:600}
#wl-root .col-cell.price{font-weight:700;font-size:.84em}
#wl-root .col-cell.change{font-weight:600}
#wl-root .col-cell.header-cell{font-size:.68em;color:var(--onchip);font-weight:600;text-align:center;cursor:pointer;user-select:none;padding-bottom:4px;border-bottom:1px solid var(--border)}
#wl-root .col-cell.header-cell:hover{color:var(--text)}
#wl-root .col-cell.header-cell .smark{font-size:.7em;margin-left:2px;color:var(--brand)}
#wl-root .col-cell.col-5d-btn{cursor:pointer;text-decoration:underline;text-underline-offset:3px;transition:all .15s}
#wl-root .col-cell.col-5d-btn:hover{filter:brightness(1.3);text-decoration-color:#eab308}
#wl-root .loading-text{text-align:center;padding:48px;color:var(--muted);font-size:.88em}
#wl-root .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}
#wl-root .kline-btn:hover, .kline-btn.active{background:#f04438;color:var(--onchip);border-color:#f04438}
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,.14);border-radius:4px}
::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.22)}
::-webkit-scrollbar-track{background:transparent}

#wl-root{font-variant-numeric:tabular-nums}   /* TSP 数字等宽对齐 */
`, Po = `

<div id="appWrap">
<div class="navbar">
  <div class="brand">
    <span class="logo">自选股实时行情</span>
    <span class="refresh-time" id="refreshTime" style="font-size:10px;line-height:1.35;color:var(--text)">数据日 --<br>更新 --:--:-- <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"><span style="width:7px;height:7px;border-radius:999px;background:#8b93a3;display:inline-block"></span><span style="color:var(--muted)">--</span></span></span>
    <button id="alertBtn" onclick="openAlertModal()" title="到价提醒">🔔<span id="alertCnt" style="margin-left:2px"></span></button>
    <button id="themeBtn" onclick="cycleTheme()" title="主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)" style="background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer;flex:none;white-space:nowrap">🖥 跟随面板</button>
    <span class="divider"></span>
    <div class="add-box">
      <input type="text" id="addStockInput" placeholder="输入代码如 601991 或 00700" onkeyup="if(event.key==='Enter')addStock()">
      <button id="addBtn" onclick="addStock()">添加</button>
      <span id="stockCount">0只</span>
    </div>
  </div>

  <div class="index-bubbles" id="indexBubbles"></div>
  <span id="settingsGear" onclick="openSettingsModal()" title="设置" style="cursor:pointer;font-size:1.3em;color:var(--muted);margin-left:12px;line-height:1" onmouseover="this.style.color='#fff'" onmouseout="this.style.color=''">⚙&#xFE0E;</span>
</div>

<div class="toolbar" id="mainToolbar">
  <label id="sortDirBtn" onclick="toggleDir()">↓ 降序</label>
  <div class="col-dd-wrap">
    <button class="col-dd-btn" id="colDDBtn" onclick="toggleColDD(event)">显示列 ▾</button>
    <div class="col-dd-panel" id="colToggles" onclick="event.stopPropagation()"></div>
  </div>
</div>

<div class="group-bar" id="groupBar"></div>
</div>
<!-- fixed弹窗/悬浮件保持在appWrap之外: 白天主题下各自独立反色, 避免filter改变fixed定位基准 -->

<div id="settingsModal" style="display:none;position:fixed;inset:0;z-index:320;background:rgba(0,0,0,.65);align-items:center;justify-content:center">
  <div style="background:#1a2029;border:1px solid rgba(255,255,255,.15);border-radius:12px;width:400px;max-width:92vw;box-shadow:0 20px 60px rgba(0,0,0,.5)">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #262d3a">
      <span style="font-weight:700;color:#fff;font-size:14px">设置</span>
      <button onclick="closeSettingsModal()" style="background:none;border:none;color:#8b93a5;font-size:1.4em;cursor:pointer">&times;</button>
    </div>
    <div style="padding:16px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <span style="font-size:12px;color:#e6eaf1;font-weight:600">按屏幕自动缩放界面</span>
        <input type="checkbox" id="autoScaleChk" onchange="toggleAutoScale(this.checked)" style="accent-color:#f04438;cursor:pointer;transform:scale(1.2)">
      </div>
      <div style="font-size:11px;color:#697186;margin-bottom:12px;line-height:1.6">按窗口宽度相对1920设计宽整体等比缩放(0.5~1.25倍)，排版不变；改窗口大小自动重算并重绘画布。</div>
      <div style="border-top:1px solid #262d3a;margin-top:14px;padding-top:12px">
        <div style="font-size:12px;color:#e6eaf1;font-weight:600;margin-bottom:6px">数据代理 (EM 透传兜底)</div>
        <div style="display:flex;gap:8px;margin-bottom:6px">
          <input id="proxyBaseInput" placeholder="默认 面板主机:8911, 可填 http://IP:8911" style="flex:1;box-sizing:border-box;background:var(--card);border:1px solid var(--border);color:var(--text);padding:7px;border-radius:6px;font-size:12px;outline:none">
          <button onclick="saveProxyBase()" style="background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:7px 12px;cursor:pointer;font-size:12px">保存</button>
        </div>
        <div id="proxyStatus" style="font-size:11px;color:#22c55e;min-height:14px"></div>
        <div style="font-size:11px;color:#697186;margin-bottom:12px;line-height:1.6">东财 K线/资金流直连失败时的末级兜底地址；与代理分属不同主机时填代理机 IP。</div>
      </div>

      </div>
      <div style="border-top:1px solid #262d3a;margin-top:14px;padding-top:12px">
        <div style="font-size:12px;color:#e6eaf1;font-weight:600;margin-bottom:6px">fuyao API Key (个股资讯·A股)</div>
        <div style="display:flex;gap:8px;margin-bottom:6px">
          <input id="fuyaoKeyInput" placeholder="sk-fuyao-…" style="flex:1;box-sizing:border-box;background:var(--card);border:1px solid var(--border);color:var(--text);padding:7px;border-radius:6px;font-size:12px;outline:none">
          <button onclick="saveFuyaoKey()" style="background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:7px 12px;cursor:pointer;font-size:12px">保存</button>
        </div>
        <div style="font-size:11px;color:#697186;margin-bottom:12px;line-height:1.6">配置后A股「新闻·公告」改用 fuyao 分时新闻(新闻/研报/公告三分类)；未配置时 A股回落数据代理、港美股始终走代理。Key 在 fuyao.aicubes.cn 申请。</div>
        <div id="fuyaoKeyStatus" style="font-size:11px;color:#22c55e"></div>
      </div>
      <div style="border-top:1px solid #262d3a;margin-top:14px;padding-top:12px">
        <div style="font-size:12px;color:#e6eaf1;font-weight:600;margin-bottom:6px">数据备份</div>
        <div style="font-size:11px;color:#697186;margin-bottom:8px;line-height:1.6">自选股与分组数据自动取自 TSP 面板「自选」部分, 无需本地服务; 置顶/到价提醒保存在本浏览器。跨电脑迁移可导出 JSON 文件。</div>
        <div style="display:flex;gap:8px">
          <button onclick="exportWatchlist()" style="flex:1;background:var(--card);color:var(--muted);border:1px solid var(--border);border-radius:6px;padding:7px;cursor:pointer;font-size:12px">导出JSON</button>
          <label style="flex:1;background:var(--card);color:var(--muted);border:1px solid var(--border);border-radius:6px;padding:7px;cursor:pointer;font-size:12px;text-align:center">导入JSON<input type="file" accept=".json,application/json" onchange="importWatchlistFile(this)" style="display:none"></label>
        </div>
        <div id="backupStatus" style="font-size:11px;color:#8b93a5;margin-top:6px"></div>
      </div>
    </div>
  </div>
</div>

<div class="grid-table" id="tableWrap">
  <div class="loading-text">加载中...</div>
</div>

`;
var Hn = "https://qt.gtimg.cn/q=", Yn = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", zo = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", hn = "b2884a393a59ad64002292a3e90d46a5", Or = {}, _ = {}, zt = localStorage.getItem("show5dVolume") !== "false", ir = "priceAlerts";
function Kt() {
  try {
    var e = JSON.parse(localStorage.getItem(ir) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function lr(e) {
  if (localStorage.setItem(ir, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  jn();
}
function Do() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: ut(),
    groups: it,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Kt()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), a = document.createElement("a");
  a.href = URL.createObjectURL(t), a.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", a.click(), setTimeout(function() {
    URL.revokeObjectURL(a.href);
  }, 1e3);
  var n = document.getElementById("backupStatus");
  n && (n.textContent = "已导出 " + e.list.length + " 只自选股", n.style.color = "#12b76a");
}
function Ao(e) {
  var t = e.files && e.files[0];
  if (t) {
    var a = new FileReader();
    a.onload = function() {
      var n = document.getElementById("backupStatus");
      try {
        var o = JSON.parse(a.result);
        if (!Array.isArray(o.list) || !o.list.length) throw new Error("文件中无自选股");
        ln = o.list.slice(), Array.isArray(o.groups) && (it = o.groups), Array.isArray(o.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(o.pins)), o.alerts && typeof o.alerts == "object" && localStorage.setItem(ir, JSON.stringify(o.alerts)), Y = null, localStorage.removeItem("wlCurrentGroup");
        var i = Rt(["watchlistSet"]);
        i && Promise.resolve(i.call(he.api, {
          symbols: ln.map(function(r) {
            return { symbol: r };
          }),
          groups: it.map(function(r, s) {
            return { id: Qt(r.name) || "imp" + s, name: r.name };
          })
        })).then(function() {
          return Ot();
        }), xn(), n && (n.textContent = "已导入 " + o.list.length + " 只自选股" + (i ? "" : "(宿主未开放写入, 仅本次会话生效)"), n.style.color = "#12b76a");
      } catch (r) {
        n && (n.textContent = "导入失败: " + (r.message || r), n.style.color = "#f04438");
      }
      e.value = "";
    }, a.readAsText(t);
  }
}
function sr() {
  var e = /* @__PURE__ */ new Date(), t = e.getDay(), a = e.getHours() * 60 + e.getMinutes();
  if (t === 0 || t === 6 || a < 555)
    do
      e.setDate(e.getDate() - 1);
    while (e.getDay() === 0 || e.getDay() === 6);
  var n = function(o) {
    return ("0" + o).slice(-2);
  };
  return e.getFullYear() + "-" + n(e.getMonth() + 1) + "-" + n(e.getDate());
}
function vn() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = Be();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function Be(e) {
  var t = /* @__PURE__ */ new Date(), a = t.getDay();
  if (a === 0 || a === 6) return !1;
  var n = t.getHours() * 60 + t.getMinutes();
  if (/\.US$/.test(e || "")) {
    var o = t.getFullYear(), i = new Date(o, 2, 1), r = new Date(o, 10, 1), s = new Date(o, 2, 1 + (7 - i.getDay()) % 7 + 7), d = new Date(o, 10, 1 + (7 - r.getDay()) % 7);
    return t >= s && t < d ? n >= 1290 || n <= 240 : n >= 1350 || n <= 300;
  }
  if (e === "N225")
    return n >= 480 && n <= 630 || n >= 690 && n <= 870;
  if (e === "KS11")
    return n >= 480 && n <= 870;
  var l = e ? e.indexOf(".HK") >= 0 || e.toLowerCase().startsWith("hk") : !1;
  return l ? n >= 540 && n <= 720 || n >= 780 && n <= 970 : e ? n >= 555 && n <= 690 || n >= 780 && n <= 900 : n >= 480 && n <= 975;
}
var Lo = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Nt(e) {
  return e ? Lo.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function St(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Nt(e) : !0;
}
function dr(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Kn(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function kt(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Nn(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var a = JSON.parse(t);
    return a ? a.data : null;
  } catch {
    return null;
  }
}
var an = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function Tt(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, a = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return a || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function pt(e) {
  var t = e.getBoundingClientRect(), a = window.devicePixelRatio || 1, n = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, o = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(n * a), e.height = Math.round(o * a);
  var i = e.getContext("2d");
  return i.resetTransform && i.resetTransform(), i.scale(a, a), { ctx: i, w: n, h: o, dpr: a };
}
var Ho = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], ln = Ho.slice(), qt = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function ut() {
  return ln;
}
function Ko(e) {
  ln = e.slice();
}
function Vt(e) {
  if (e = String(e || "").trim().toUpperCase(), e.indexOf(".HK") >= 0 || e.startsWith("HK") || e.length <= 5 && /^\d+$/.test(e)) {
    var t = e.replace(/[^\d]/g, "");
    if (t.length > 0 && t.length <= 5)
      return ("00000" + t).slice(-5) + ".HK";
  }
  var a = e.match(/(\d{6})(?:\.(SH|SZ|BJ))?$/);
  if (a) {
    var n = a[1], o = a[2];
    if (!o) {
      var i = n.charAt(0);
      o = i === "6" || i === "9" || i === "5" ? "SH" : i === "8" || i === "4" ? "BJ" : "SZ";
    }
    return n + "." + o;
  }
  var r = e.match(/^([A-Z]{1,5})(?:\.(?:OQ|N|A|US))?$/);
  return r ? r[1] + ".US" : "";
}
function cr(e, t) {
  var a = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function $t(e, t) {
  var a = String(e).split("."), n = a[0], o = a[1] || "";
  return o === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + n : "hk" + n : o === "US" ? "us" + n : o === "BJ" ? "bj" + n : o === "SH" ? "sh" + n : o === "SZ" ? "sz" + n : e;
}
function Rn(e) {
  for (var t = [], a = /v_(\w+)="([^"]*)"/g, n; (n = a.exec(e)) !== null; ) {
    var o = n[1], i = n[2].split("~");
    if (!(i.length < 35 || !i[1])) {
      var r = i[2] || "";
      if (r) {
        var s = o.startsWith("us"), d = o.startsWith("hk") || o.startsWith("r_hk") || !s && r.length === 5, l = s ? r.split(".")[0] + ".US" : r + (d ? ".HK" : o.startsWith("sh") ? ".SH" : o.startsWith("bj") ? ".BJ" : ".SZ");
        s && (Or[l] = r);
        var u = +i[3] || 0, c = +i[4] || 0, p = u > 0 && c > 0 ? +(u - c).toFixed(3) : +i[31] || 0, f = u > 0 && c > 0 ? +((u - c) / c * 100).toFixed(2) : +i[32] || 0, g = parseFloat(i[45]) || 0, h = parseFloat(i[44]) || 0;
        g === 0 && (g = h);
        var v = +i[37] || 0, y = d || s ? v / 1e4 : v, b = +i[38] || 0, k = h || g;
        b === 0 && y > 0 && k > 0 && (b = +(y / (k * 100)).toFixed(2)), t.push({
          _fc: l,
          symbol: r,
          name: i[1],
          price: u,
          last_close: c,
          open: +i[5] || 0,
          change_amt: p,
          change_pct: f,
          high: +i[33] || 0,
          low: +i[34] || 0,
          volume: +i[36] || 0,
          amount_wan: y,
          turnover_pct: b,
          pe_ttm: +i[39] || 0,
          amplitude_pct: +i[43] || 0,
          mcap_yi: g,
          float_mcap_yi: h,
          float_ratio: g > 0 ? +(h / g * 100).toFixed(2) : 0,
          pb: s ? +i[41] || 0 : +i[46] || 0,
          vol_ratio: d || s ? null : +i[49] || 0,
          pe_static: +i[52] || 0,
          pe_dynamic: +i[53] || 0,
          ytd_change: d || s ? null : +i[62] || 0,
          change_5d: d || s ? null : +i[63] || 0,
          change_20d: d || s ? null : +i[70] || 0,
          change_60d: d || s ? null : +i[71] || 0,
          change_120d: d || s ? null : 0,
          dividend_yield: s ? +i[47] || 0 : +i[64] || 0,
          ddx: +i[65] || 0,
          ddy: +i[66] || 0,
          etf_discount: +i[77] || 0,
          etf_iopv: +i[78] || 0
        });
      }
    }
  }
  return t;
}
function Wr(e) {
  for (var t = [], a = 0; a < e.length; a += 50)
    t.push(e.slice(a, a + 50).map(function(n) {
      return $t(n, !0);
    }).join(","));
  return Promise.all(t.map(function(n) {
    return fetch(Hn + n + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
      return o.arrayBuffer();
    }).then(function(o) {
      try {
        return new TextDecoder("gbk").decode(o);
      } catch {
        return new TextDecoder("utf-8").decode(o);
      }
    }).then(Rn);
  })).then(function(n) {
    return [].concat.apply([], n);
  });
}
function jr() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Hn + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
    return t.arrayBuffer();
  }).then(function(t) {
    try {
      return new TextDecoder("gbk").decode(t);
    } catch {
      return new TextDecoder("utf-8").decode(t);
    }
  }).then(function(t) {
    for (var a = {}, n = /v_(\w+)="([^"]*)"/g, o; (o = n.exec(t)) !== null; )
      a[o[1]] = o[2];
    an.forEach(function(i) {
      if (i.type === "cn") {
        var r = a[i.id] || (i.altId ? a[i.altId] : "");
        if (r) {
          var s = r.split("~");
          if (s.length >= 33) {
            var d = +s[3] || 0, l = +s[4] || 0;
            i.price = d, i.last_close = l, i.change_pct = d > 0 && l > 0 ? +((d - l) / l * 100).toFixed(2) : +s[32] || 0;
          }
        }
      } else if (i.id === "gzN225") {
        var r = a.gzN225;
        if (r) {
          var s = r.split("~");
          if (s.length >= 6) {
            i.price = +s[3] || 0, i.change_pct = +s[5] || 0;
            var u = +s[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - u).toFixed(2) : 0;
          }
        }
      } else if (i.id === "gzKS11") {
        var r = a.gzKS11 || a.gzKOSPI;
        if (r) {
          var s = r.split("~");
          if (s.length >= 6) {
            i.price = +s[3] || 0, i.change_pct = +s[5] || 0;
            var u = +s[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - u).toFixed(2) : 0;
          }
        }
      }
    }), Xn();
  }).catch(function() {
    Xn();
  });
}
function Xn() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    an.forEach(function(a) {
      var n = a.change_pct > 0 ? "up" : a.change_pct < 0 ? "down" : "flat", o = a.change_pct > 0 ? "+" : "", i = a.code === "000001.SH" && a.price ? a.price.toFixed(2) : "", r = a.change_pct != null && !isNaN(a.change_pct) ? o + a.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + n + `" onclick="openIndexModal('` + a.code + `')" title="` + a.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + a.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + a.code + "', '" + a.name + `')" style="cursor:pointer">` + a.shortName + '</span><span class="ib-val">' + i + '</span><span class="ib-pct" title="' + a.name + ' · 点击查看分时图">' + r + "</span></div>";
    }), e.innerHTML = t;
  }
}
function No(e) {
  for (var t = null, a = 0; a < an.length; a++)
    if (an[a].code === e) {
      t = an[a];
      break;
    }
  t && yr(t.code, t.name, t.last_close || 0);
}
function ht() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var _r = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function gn(e, t, a, n) {
  var o = 0;
  function i() {
    if (o >= _r.length) {
      n(null);
      return;
    }
    var r = _r[o++], s = !1, d = null, l = document.createElement("script");
    l.id = t, l.referrerPolicy = "no-referrer";
    function u() {
      if (s) return !0;
      s = !0, clearTimeout(d);
      var c = document.getElementById(t);
      return c && c.remove(), delete window[t], !1;
    }
    d = setTimeout(function() {
      u() || i();
    }, a || 4e3), window[t] = function(c) {
      u() || n(c);
    }, l.onerror = function() {
      u() || i();
    }, l.src = r + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(l);
  }
  i();
}
function Jn(e, t) {
  if (!e || e.code !== 0) return null;
  for (var a = (e.data || {})[t] || {}, n = (a.data || {}).data || [], o = [], i = [], r = [], s = [], d = 0, l = 0; l < n.length; l++) {
    var u = n[l].split(" ");
    if (!(u.length < 4)) {
      s.push(u[0]), o.push(+u[1]);
      var c = +u[2] || 0, p = +u[3] || 0;
      r.push(c), i.push(Math.max(0, p - d)), d = p;
    }
  }
  var f = (a.qt || {})[t] || [];
  return {
    prices: o,
    amounts: i,
    cumVols: r,
    rawTimes: s,
    last_close: f.length > 4 && +f[4] || 0,
    turnover_pct: f.length > 38 && +f[38] || 0
  };
}
function fr(e, t) {
  var a = _[e];
  if (a && a.prices && a.prices.length > 0 && a.priceTs && (!Be(e) || Date.now() - a.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(a);
  if (e === "N225" || e === "KS11") {
    let d = function(c) {
      if (!c || !c.data || !c.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var p = c.data.trends, f = [], g = [], h = [], v = [], y = +c.data.preClose || 0, b = 0; b < p.length; b++) {
        var k = p[b].split(","), m = (k[0].split(" ")[1] || "").replace(":", "");
        v.push(m), f.push(parseFloat(k[2]) || 0), g.push(parseFloat(k[6]) || 0), h.push(parseFloat(k[5]) || 0);
      }
      var T = { prices: f, amounts: g, cumVols: h, rawTimes: v, last_close: y, turnover_pct: 0 };
      return _[e] = Object.assign({}, T, { priceTs: Date.now() }), T;
    }, l = function() {
      var c = "/api/qt/stock/trends2/get?secid=" + n + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + hn;
      return new Promise(function(p) {
        gn(c, "cb_idx_trends_" + Date.now(), 4e3, function(f) {
          p(d(f));
        });
      });
    }, u = function() {
      var c = ht();
      return fetch(c + "/em/trends?secid=" + n + "&ndays=1", { cache: "no-cache" }).then(function(p) {
        return p.json();
      }).then(function(p) {
        return p && p.data && p.data.trends && p.data.trends.length ? d({ data: p.data }) : Ro(n).then(function(f) {
          if (f && f.rows && f.rows.length >= 2) {
            var g = [], h = [];
            return f.rows.forEach(function(v) {
              var y = ("0" + new Date(v.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(v.t * 1e3).getUTCMinutes()).slice(-2);
              h.push(y), g.push(v.price);
            }), { prices: g, amounts: [], cumVols: [], rawTimes: h, last_close: f.preClose, turnover_pct: 0 };
          }
          return l();
        });
      }).catch(function() {
        return l();
      });
    };
    var n = e === "N225" ? "100.N225" : "100.KS11", o = "gz" + e;
    return fetch(Yn + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var p = c && c.code === 0 && c.data ? c.data[o] || {} : {}, f = (p.data || {}).data || [], g = [], h = [], v = [], y = [], b = 0, k = 0; k < f.length; k++) {
        var m = f[k].split(" ");
        if (!(m.length < 4)) {
          y.push(m[0]), g.push(+m[1]);
          var T = +m[2] || 0, x = +m[3] || 0;
          v.push(T), h.push(Math.max(0, x - b)), b = x;
        }
      }
      if (g.length) {
        var I = (p.qt || {})[o] || [], D = { prices: g, amounts: h, cumVols: v, rawTimes: y, last_close: I.length > 4 && +I[4] || 0, turnover_pct: 0 };
        return _[e] = Object.assign({}, D, { priceTs: Date.now() }), D;
      }
      return u();
    }).catch(function() {
      return u();
    });
  }
  var i = $t(e, !1);
  function r() {
    return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function s(d) {
    return _[e] || (_[e] = {}), Object.assign(_[e], d, { priceTs: Date.now() }), d;
  }
  return fetch(Yn + i + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
    return d.json();
  }).then(function(d) {
    var l = Jn(d, i);
    return l && l.prices.length ? s(l) : i === "sh000680" ? fetch(Yn + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(u) {
      return u.json();
    }).then(function(u) {
      var c = Jn(u, "sh000688");
      return c && c.prices.length ? (c.turnover_pct = 0, s(c)) : r();
    }) : r();
  });
}
function Ur(e, t) {
  if (!Be(e) && _[e] && _[e].day5Trends) {
    t(_[e].day5Trends);
    return;
  }
  var a = e.indexOf(".HK") >= 0, n = /\.US$/.test(e), o = $t(e, !1);
  fetch(zo + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(i) {
    return i.json();
  }).then(function(i) {
    if (!i || i.code !== 0 || !i.data || !i.data[o])
      throw new Error("tx empty");
    var r = i.data[o], s = r.data, d = [];
    if (Array.isArray(s) ? s.forEach(function(c) {
      if (c) {
        var p = (c.date || "").replace(/[^\d]/g, "");
        d.push({ dateKey: p, itemObj: c });
      }
    }) : s && typeof s == "object" && Object.keys(s).forEach(function(c) {
      var p = s[c] || {}, f = (p.date || c || "").replace(/[^\d]/g, "");
      d.push({ dateKey: f, itemObj: p });
    }), !d.length) throw new Error("no dayList");
    d.sort(function(c, p) {
      return c.dateKey.localeCompare(p.dateKey);
    });
    var l = [];
    if (d.forEach(function(c) {
      for (var p = c.itemObj || {}, f = p.data || [], g = c.dateKey, h = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, v = 0, y = 0, b = 0; b < f.length; b++) {
        var k = f[b].split(" ");
        if (!(k.length < 2)) {
          var m = k[0].replace(/[^\d]/g, "");
          if (m.length < 4 && (m = ("0000" + m).slice(-4)), !(!a && !n && m > "1500") && !(n && m > "1600") && !(m < "0930")) {
            var T = h + " " + m.substring(0, 2) + ":" + m.substring(2, 4), x = parseFloat(k[1]) || 0, I = parseFloat(k[2]) || 0, D = b === 0 ? I : Math.max(0, I - v);
            v = I;
            var A = 0;
            if (k.length >= 4 && parseFloat(k[3]) > 0) {
              var F = parseFloat(k[3]);
              A = b === 0 ? F : Math.max(0, F - y), y = F;
            } else
              A = D * (a ? 1 : 100) * x;
            l.push(T + "," + x + "," + x + "," + x + "," + x + "," + D + "," + A + "," + x);
          }
        }
      }
    }), !l.length) throw new Error("trends empty");
    var u = { trends: l };
    _[e] || (_[e] = {}), _[e].day5Trends = u, kt("trends5d_" + e, u), t(u);
  }).catch(function() {
    if (n) {
      t(_[e] && _[e].day5Trends || null);
      return;
    }
    Gr(e, t);
  });
}
function Gr(e, t) {
  var a = Nn("trends5d_" + e), n = e.indexOf(".HK") >= 0, o = e.split("."), i = o[0], r = o[1] || "", s = n ? "116." + ("00000" + i.replace(/[^\d]/g, "")).slice(-5) : (r === "SH" || i.charAt(0) === "6" || i.charAt(0) === "9" ? "1." : "0.") + i, d = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), l = ht(), u = "/api/qt/stock/trends2/get?secid=" + s + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + hn;
  fetch(l + "/em/trends?secid=" + s + "&ndays=5", { cache: "no-cache" }).then(function(c) {
    return c.json();
  }).then(function(c) {
    if (!c || !c.data || !c.data.trends) throw new Error("proxy empty");
    _[e] || (_[e] = {}), _[e].day5Trends = c.data, kt("trends5d_" + e, c.data), t(c.data);
  }).catch(function() {
    gn(u, d, 9e3, function(c) {
      if (!c || !c.data || !c.data.trends) {
        t(a || null);
        return;
      }
      _[e] || (_[e] = {}), _[e].day5Trends = c.data, kt("trends5d_" + e, c.data), t(c.data);
    });
  });
}
var we = "";
function pr(e, t) {
  if (St(e)) {
    t([]);
    return;
  }
  var a = Date.now();
  if (!Be(e) && _[e] && _[e].fundFlow && _[e].fundFlow.length > 0) {
    we = "", t(_[e].fundFlow);
    return;
  }
  if (_[e] && _[e].fundFlow && _[e].flowTs && a - _[e].flowTs < 1e4) {
    t(_[e].fundFlow);
    return;
  }
  Vr(e, t);
}
function Vr(e, t) {
  var a = Nn("fflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", s = r + o, d = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), l = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + s + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + hn, u = ht();
  fetch(u + "/em/fflow?secid=" + s + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(p) {
      return { ok: c.ok, d: p };
    });
  }).then(function(c) {
    var p = c.d && c.d.rows || [];
    if (!p.length) {
      we = we || "东财数据不可用", t(a && a.length > 0 ? a : []);
      return;
    }
    for (var f = [], g = 0; g < p.length; g++) {
      var h = String(p[g].date || ""), v = h.split(" ")[1] || h;
      f.push({
        time: v.replace(":", ""),
        timeFull: v,
        mIdx: zn(v, "cn"),
        main: parseFloat(p[g].main) || 0,
        small: parseFloat(p[g].small) || 0,
        mid: parseFloat(p[g].medium) || 0,
        large: parseFloat(p[g].large) || 0,
        sup: parseFloat(p[g].super) || 0
      });
    }
    we = "", _[e] || (_[e] = {}), _[e].fundFlow = f, _[e].flowTs = Date.now(), kt("fflow_" + e, f), t(f);
  }).catch(function() {
    gn(l, d, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        we = we || "东财数据不可用", t(a && a.length > 0 ? a : []);
        return;
      }
      we = "";
      for (var p = [], f = c.data.klines, g = 0; g < f.length; g++) {
        var h = f[g].split(",");
        if (!(h.length < 6)) {
          var v = h[0].split(" ")[1] || h[0];
          p.push({
            time: v.replace(":", ""),
            timeFull: v,
            mIdx: zn(v, "cn"),
            main: parseFloat(h[1]) || 0,
            small: parseFloat(h[2]) || 0,
            mid: parseFloat(h[3]) || 0,
            large: parseFloat(h[4]) || 0,
            super: parseFloat(h[5]) || 0
          });
        }
      }
      _[e] || (_[e] = {}), _[e].fundFlow = p, _[e].flowTs = Date.now(), kt("fflow_" + e, p), t(p);
    });
  });
}
function Yr(e, t) {
  if (St(e)) {
    t(null);
    return;
  }
  Xr(e, t);
}
function Xr(e, t) {
  var a = Nn("dfflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", s = r + o, d = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), l = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + s + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + hn, u = ht();
  fetch(u + "/em/fflow?secid=" + s + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(p) {
      return { ok: c.ok, d: p };
    });
  }).then(function(c) {
    var p = c.d && c.d.rows || [];
    if (!p.length) {
      t(a || null);
      return;
    }
    for (var f = {}, g = 0; g < p.length; g++) {
      var h = String(p[g].date || "").trim();
      if (h) {
        var v = {
          main: parseFloat(p[g].main) || 0,
          small: parseFloat(p[g].small) || 0,
          mid: parseFloat(p[g].medium) || 0,
          large: parseFloat(p[g].large) || 0,
          super: parseFloat(p[g].super) || 0
        };
        f[h] = v, f[h.replace(/-/g, "")] = v;
      }
    }
    kt("dfflow_" + e, f), t(f);
  }).catch(function() {
    gn(l, d, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        t(a || null);
        return;
      }
      for (var p = {}, f = 0; f < c.data.klines.length; f++) {
        var g = c.data.klines[f].split(",");
        if (!(g.length < 6)) {
          var h = g[0].trim(), v = {
            main: parseFloat(g[1]) || 0,
            small: parseFloat(g[2]) || 0,
            mid: parseFloat(g[3]) || 0,
            large: parseFloat(g[4]) || 0,
            super: parseFloat(g[5]) || 0
          };
          p[h] = v, p[h.replace(/-/g, "")] = v;
        }
      }
      kt("dfflow_" + e, p), t(p);
    });
  });
}
function Jr(e, t, a) {
  return ur(e, t, a || "1");
}
function ur(e, t, a) {
  t = t || "101", a = a || "1";
  var n = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function o(s) {
    for (var d = s && s.data && s.data.klines || [], l = [], u = 0; u < d.length; u++) {
      var c = d[u].split(",");
      if (!(c.length < 7)) {
        var p = +c[1], f = +c[2], g = +c[3], h = +c[4];
        !(p > 0) || !(f > 0) || !(g > 0) || !(h > 0) || g < h || l.push({ date: c[0].trim(), open: p, close: f, high: g, low: h, vol: +c[5] || 0, amt: +c[6] || 0 });
      }
    }
    return l;
  }
  function i(s) {
    if (s.length < 60) return !1;
    var d = (new Date(s[s.length - 1].date) - new Date(s[0].date)) / 864e5;
    return s.length >= d * 0.55;
  }
  var r = ht();
  return fetch(r + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + a + "&lmt=500", { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var d = s && s.rows || [];
    if (d.length && i(d)) return d;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(s) {
      var d = 0, l = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], u = null;
      function c() {
        if (d >= l.length) {
          u ? s(u) : viaProxy();
          return;
        }
        var p = l[d++], f = !1, g = null, h = document.createElement("script");
        h.id = n, h.referrerPolicy = "no-referrer";
        function v() {
          if (f) return !0;
          f = !0, clearTimeout(g);
          var y = document.getElementById(n);
          return y && y.remove(), delete window[n], !1;
        }
        g = setTimeout(function() {
          v() || c();
        }, 5e3), window[n] = function(y) {
          if (!v()) {
            var b = o(y);
            i(b) ? (s(b), v()) : (b.length && (!u || b.length > u.length) && (u = b), c());
          }
        }, h.onerror = function() {
          v() || c();
        }, h.src = p + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + a + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + hn + "&cb=" + n + "&_=" + Date.now(), It(h);
      }
      c();
    });
  });
}
function Ro(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var a = ht();
  return fetch(a + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows && n.rows.length >= 2 ? { rows: n.rows, preClose: n.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function Zr(e) {
  var t = ht();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    for (var n = a && a.rows || [], o = [], i = 0; i < n.length; i++) {
      var r = n[i].split(",");
      if (!(r.length < 7)) {
        var s = +r[1], d = +r[2], l = +r[3], u = +r[4];
        !(s > 0) || !(d > 0) || !(l > 0) || !(u > 0) || l < u || o.push({ date: r[0].trim(), open: s, close: d, high: l, low: u, vol: +r[5] || 0, amt: +r[6] || 0 });
      }
    }
    return o;
  }).catch(function() {
    return [];
  });
}
function mn(e, t) {
  t = t || "day";
  var a = $t(e, !1), n = e.indexOf(".HK") >= 0, o = /\.US$/.test(e), i = Nt(e);
  if (i && (e === "N225" || e === "KS11") && (a = "gz" + e), o) {
    var r = Or[e];
    return r ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + r + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      if (!p || p.code !== 0) return [];
      var f = (p.data || {})["us" + r] || {}, g = f[t] || f["qfq" + t] || [];
      return g.map(function(h) {
        var v = +h[1], y = +h[2], b = +h[3], k = +h[4], m = +h[5] || 0, T = (v + y + b + k) / 4, x = +h[6], I = x && !isNaN(x) && x > 0 ? x : m * T;
        return { date: h[0], open: v, close: y, high: b, low: k, vol: m, amt: I };
      });
    }).catch(function() {
      return [];
    }) : fetch(Hn + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.text();
    }).then(function(p) {
      return Rn(p), mn(e, t);
    }).catch(function() {
      return [];
    });
  }
  function s() {
    var p = e === "N225" || e === "KS11", f = p ? "100." + e : isHkC ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = i ? Jr(f, "101").then(function(h) {
      return h && h.length ? h : Zr(f);
    }) : ur(f, "101", "1");
    return p ? g.then(function(h) {
      var v = ht();
      return fetch(v + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(y) {
        return y.json();
      }).then(function(y) {
        var b = y && y.rows || [];
        return b.length > (h || []).length ? b : h || [];
      }).catch(function() {
        return h || [];
      });
    }) : g;
  }
  function d(p) {
    if (!p || p.code !== 0) return [];
    var f = (p.data || {})[a] || {}, g = f["qfq" + t] || f["hk" + t] || f[t] || [];
    return g.map(function(h) {
      var v = +h[1], y = +h[2], b = +h[3], k = +h[4], m = +h[5] || 0, T = (v + y + b + k) / 4, x = +h[6], I = x && !isNaN(x) && x > 0 ? x : m * (n ? 1 : 100) * T;
      return { date: h[0], open: v, close: y, high: b, low: k, vol: m, amt: I };
    });
  }
  var l = n ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], u = 0;
  function c() {
    if (u >= l.length) return s();
    var p = l[u++] + a + "," + t + ",,,500,qfq&_=" + Date.now(), f = typeof AbortController < "u" ? new AbortController() : null, g = f ? setTimeout(function() {
      try {
        f.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(p, { cache: "no-cache", signal: f ? f.signal : void 0 }).then(function(h) {
      return h.json();
    }).then(function(h) {
      g && clearTimeout(g);
      var v = d(h);
      return v.length >= 250 ? v : v.length ? s().then(function(y) {
        return y && y.length > v.length ? y : v;
      }) : c();
    }).catch(function() {
      return g && clearTimeout(g), c();
    });
  }
  return c();
}
var Fr = {};
function qr(e) {
  return Promise.all(e.map(function(t) {
    var a = t._fc.indexOf(".HK") >= 0, n = qn[t._fc];
    if (!a && !(n && n.bars && n.bars.length >= 2)) return Promise.resolve();
    var o;
    if (a) {
      var i = Fr[t._fc];
      o = i && Date.now() - i.ts < 6e5 ? Promise.resolve(i.data) : mn(t._fc).then(function(r) {
        return r && r.length && (Fr[t._fc] = { ts: Date.now(), data: r }), r;
      });
    } else
      o = Promise.resolve(n.bars);
    return o.then(function(r) {
      if (!(!r || r.length < 2)) {
        var s = r.length, d = t.price > 0 ? t.price : r[s - 1].close;
        if (s >= 6) {
          var l = r[s - 6].close;
          l > 0 && (t.change_5d = +((d - l) / l * 100).toFixed(2));
        } else if (s >= 2) {
          var u = r[0].close;
          u > 0 && (t.change_5d = +((d - u) / u * 100).toFixed(2));
        }
        if (s >= 21) {
          var c = r[s - 21].close;
          c > 0 && (t.change_20d = +((d - c) / c * 100).toFixed(2));
        } else if (s >= 2) {
          var u = r[0].close;
          u > 0 && (t.change_20d = +((d - u) / u * 100).toFixed(2));
        }
        if (s >= 61) {
          var p = r[s - 61].close;
          p > 0 && (t.change_60d = +((d - p) / p * 100).toFixed(2));
        } else if (s >= 2) {
          var u = r[0].close;
          u > 0 && (t.change_60d = +((d - u) / u * 100).toFixed(2));
        }
        if (s >= 121) {
          var f = r[s - 121].close;
          f > 0 && (t.change_120d = +((d - f) / f * 100).toFixed(2));
        } else if (s >= 2) {
          var u = r[0].close;
          u > 0 && (t.change_120d = +((d - u) / u * 100).toFixed(2));
        }
        for (var g = (/* @__PURE__ */ new Date()).getFullYear().toString(), h = null, v = s - 1; v >= 0; v--)
          if (r[v].date && !r[v].date.startsWith(g)) {
            h = r[v];
            break;
          }
        h && h.close > 0 && (t.ytd_change = +((d - h.close) / h.close * 100).toFixed(2));
      }
    }).catch(function() {
    });
  }));
}
var R = [], sn = "change_pct", rt = !0, Dt = [
  { k: "kthumb", l: "日K图", c: "", f: "", w: "110px" },
  { k: "price", l: "最新价", c: "price", f: "price", w: "75px" },
  { k: "change_pct", l: "涨跌幅", c: "change", f: "pct", w: "70px" },
  { k: "change_amt", l: "涨跌额", c: "change", f: "amt", w: "70px" },
  { k: "vol_ratio", l: "量比", c: "", f: "f2", w: "55px" },
  { k: "amount_wan", l: "成交额", c: "", f: "amt2", w: "80px" },
  { k: "turnover_pct", l: "换手率", c: "", f: "pct2", w: "65px" },
  { k: "amplitude_pct", l: "振幅", c: "", f: "pct2", w: "60px" },
  { k: "pe_ttm", l: "PE(TTM)", c: "", f: "f2", w: "70px" },
  { k: "pb", l: "PB", c: "", f: "f2", w: "50px" },
  { k: "pe_static", l: "PE(静)", c: "", f: "f2", w: "60px" },
  { k: "pe_dynamic", l: "PE(动)", c: "", f: "f2", w: "60px" },
  { k: "dividend_yield", l: "股息率", c: "", f: "pct2", w: "60px" },
  { k: "mcap_yi", l: "总市值", c: "", f: "mcap", w: "80px" },
  { k: "float_mcap_yi", l: "流通市值", c: "", f: "mcap", w: "80px" },
  { k: "float_ratio", l: "流通比", c: "", f: "pct2", w: "55px" },
  { k: "change_5d", l: "5日", c: "", f: "pct", w: "55px" },
  { k: "change_20d", l: "20日", c: "", f: "pct", w: "60px" },
  { k: "change_60d", l: "60日", c: "", f: "pct", w: "60px" },
  { k: "change_120d", l: "120日", c: "", f: "pct", w: "70px" },
  { k: "ytd_change", l: "年初至今", c: "", f: "pct", w: "75px" },
  { k: "ddx", l: "DDX", c: "", f: "f3", w: "55px" },
  { k: "ddy", l: "DDY", c: "", f: "f3", w: "55px" },
  { k: "etf_discount", l: "ETF折价", c: "", f: "pct2", w: "70px" },
  { k: "etf_iopv", l: "IOPV", c: "", f: "f3", w: "60px" }
], ft = {};
Dt.forEach(function(e) {
  ft[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  ft[e] = !1;
});
function Oo() {
  rt = !rt, document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge();
}
function hr() {
  var e = "";
  Dt.forEach(function(n) {
    var o = !!ft[n.k];
    e += '<label class="col-dd-item' + (o ? " on" : "") + '"><input type="checkbox"' + (o ? " checked" : "") + ` onchange="toggleCol('` + n.k + `')">` + n.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var a = Dt.filter(function(n) {
      return !!ft[n.k];
    }).length;
    t.innerHTML = "显示列(" + a + "/" + Dt.length + ") ▾";
  }
}
function Wo(e) {
  ft[e] = !ft[e], hr(), Ge();
}
function jo(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var a = t.classList.toggle("open"), n = document.getElementById("colDDBtn");
    n && n.classList.toggle("on", a), a ? setTimeout(function() {
      document.addEventListener("click", Cn);
    }, 0) : document.removeEventListener("click", Cn);
  }
}
function Cn() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", Cn);
}
function $r(e, t) {
  if (e == null || e === 0) return "-";
  switch (t) {
    case "price":
      return e.toFixed(2);
    case "pct":
      return (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
    case "pct2":
      return e.toFixed(2) + "%";
    case "amt":
      return (e >= 0 ? "+" : "") + e.toFixed(2);
    case "amt2":
      return e >= 1e4 ? (e / 1e4).toFixed(1) + "亿" : e.toFixed(0) + "万";
    case "f2":
      return e.toFixed(2);
    case "f3":
      return e.toFixed(3);
    case "mcap":
      return e < 1e4 ? e.toFixed(1) + "亿" : (e / 1e4).toFixed(2) + "万亿";
  }
  return String(e);
}
function Qr(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function eo() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return R.slice().sort(function(t, a) {
    var n = t._fc, o = a._fc, i = e.indexOf(n) >= 0, r = e.indexOf(o) >= 0;
    if (i !== r) return i ? -1 : 1;
    var s = t[sn] || 0, d = a[sn] || 0;
    return rt ? d - s : s - d;
  });
}
function to() {
  var e = ["140px", "120px"];
  return Dt.forEach(function(t) {
    ft[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function Ge() {
  yn();
  var e = to(), t = eo(), a = Y ? Mt(Y) : null;
  a && (t = t.filter(function(r) {
    return a.codes.indexOf(r._fc) >= 0;
  }));
  var n = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  n += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Dt.forEach(function(r) {
    if (ft[r.k]) {
      if (r.k === "kthumb") {
        n += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var s = r.k === sn ? '<span class="smark">' + (rt ? "▼" : "▲") + "</span>" : "";
      n += `<div class="col-cell header-cell" onclick="doSort('` + r.k + `')"` + (r.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + r.l + s + "</div>";
    }
  }), n += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var o = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), i = !1;
  t.forEach(function(r) {
    var s = r._fc, d = o.indexOf(s) >= 0;
    !i && !d && t.filter(function(l) {
      return o.indexOf(l._fc) >= 0;
    }).length > 0 && (n += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', i = !0), n += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', n += `<div class="col-name" onclick="openKlineModal('` + s + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (r.name || r.symbol) + cr(s, ".52em") + '</div><div class="scode">' + s + "</div></div>", n += `<div class="col-spark" onclick="openSparkModal('` + s + "','" + (r.name || r.symbol) + "'," + (r.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + r.symbol + '"></canvas></div>', Dt.forEach(function(l) {
      if (ft[l.k]) {
        if (l.k === "kthumb") {
          n += `<div class="col-cell" onclick="openKlineModal('` + s + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + r.symbol + '"></canvas></div>';
          return;
        }
        var u = r[l.k], c = l.k === "change_5d", p = "col-cell " + (l.c || "") + " " + Qr(l.k, u) + (c ? " col-5d-btn" : "");
        n += '<div class="' + p + '"' + (c ? ` onclick="open5DayModal('` + s + "','" + (r.name || r.symbol) + `')"` : "") + ">" + $r(u, l.f) + "</div>";
      }
    }), n += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + s + `',event)" style="cursor:pointer;color:` + (d ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + s + "','" + lt(r.name || r.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, n += "</div>";
  }), a && (n += '<div style="grid-column:1/-1;padding:10px;text-align:center">', n += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = n || '<div class="loading-text">暂无数据</div>', t.forEach(function(r) {
    var s = document.getElementById("sp_" + r.symbol);
    s && oo(r._fc, s);
  }), t.forEach(function(r) {
    var s = document.getElementById("kt_" + r.symbol);
    s && gr(r._fc, s);
  });
}
function Uo(e) {
  e !== "kthumb" && (sn === e ? rt = !rt : (sn = e, rt = !0), document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge());
}
var it = [], Zn = {}, Y = localStorage.getItem("wlCurrentGroup") || null;
Mt(Y) || (Y = null);
function Go() {
  return it;
}
function Vo() {
}
function vr() {
  var e = he && he.api || {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Qt(e) {
  return Zn[e] || null;
}
function Ee(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function lt(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Mt(e) {
  if (e == null) return null;
  for (var t = 0; t < it.length; t++)
    if (it[t].name === e) return it[t];
  return null;
}
function yn() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = ut(), a = function(o) {
      var i = 0;
      return o.codes.forEach(function(r) {
        t.indexOf(r) >= 0 && i++;
      }), i;
    }, n = '<span class="group-chip' + (Y === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    it.forEach(function(o) {
      n += '<span class="group-chip' + (Y === o.name ? " on" : "") + `" onclick="selectGroup('` + lt(o.name) + `')">` + Ee(o.name) + " (" + a(o) + ")" + (Y === o.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), n += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = n, st();
  }
}
function st() {
  var e = document.getElementById("tableWrap");
  if (e && W && !bn()) {
    var t = W.getBoundingClientRect(), a = window.innerHeight;
    try {
      for (var n = W.parentElement; n && n !== document.documentElement; ) {
        var o = getComputedStyle(n).overflowY;
        if ((o === "hidden" || o === "scroll" || o === "auto") && n.getBoundingClientRect().height < window.innerHeight + 40) {
          var i = n.getBoundingClientRect().bottom;
          i > 0 && i < a && (a = i);
          break;
        }
        n = n.parentElement;
      }
    } catch {
    }
    var r = t.width && W.clientWidth ? t.width / W.clientWidth : 1;
    (!isFinite(r) || r <= 0) && (r = 1);
    var s = (a - t.top) / r - 2;
    s > 0 && Math.abs(W.clientHeight - s) > 2 && (W.style.minHeight = Math.ceil(s) + "px");
    var d = Math.max(200, Math.ceil((a - e.getBoundingClientRect().top) / r) - 2), l = parseFloat(e.style.height) || 0;
    Math.abs(l - d) > 1 && (e.style.height = d + "px");
  }
}
function no(e) {
  Y = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), yn(), Ge();
}
function Yo() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Mt(e)) {
      alert("分组「" + e + "」已存在"), no(e);
      return;
    }
    var t = Rt(["watchlistGroupCreate"]);
    if (!t) {
      alert(qt);
      return;
    }
    Promise.resolve(t.call(he.api, e)).then(function() {
      return Ot();
    }).catch(function(a) {
      alert("创建失败: " + (a && a.message || a));
    });
  }
}
function Xo() {
  if (!vr()) {
    alert(qt);
    return;
  }
  if (Y) {
    var e = Y, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Mt(t)) {
        alert("已存在同名分组");
        return;
      }
      var a = Rt(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(a.call(he.api, Qt(e), t)).then(function() {
        return Y = t, localStorage.setItem("wlCurrentGroup", t), Ot();
      }).catch(function(n) {
        alert("重命名失败: " + (n && n.message || n));
      });
    }
  }
}
function Jo() {
  if (!vr()) {
    alert(qt);
    return;
  }
  if (Y && confirm("删除分组「" + Y + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Rt(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(he.api, Qt(Y))).then(function() {
      return Y = null, localStorage.removeItem("wlCurrentGroup"), Ot();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function Zo() {
  var e = Mt(Y);
  if (e) {
    var t = ut(), a = {};
    R.forEach(function(r) {
      a[r._fc] = r.name || r.symbol;
    });
    var n = t.filter(function(r) {
      return e.codes.indexOf(r) < 0;
    }), o = document.createElement("div");
    o.id = "batchAddOverlay", o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var i = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    i += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Ee(Y) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', n.length ? (i += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', i += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', n.forEach(function(r) {
      var s = a[r] || r;
      i += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + r + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Ee(s) + ' <span style="color:#8b93a5;font-size:10px">' + r + "</span></span></label>";
    }), i += "</div>", i += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : i += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', i += "</div>", o.innerHTML = i, It(o), o.onclick = function(r) {
      r.target === o && Pn();
    };
  }
}
function Pn() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function qo(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), ro();
}
function ro() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function $o() {
  var e = Mt(Y);
  if (!e) {
    Pn();
    return;
  }
  var t = Rt(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(qt);
    return;
  }
  var a = Qt(Y), n = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(o) {
    e.codes.indexOf(o.value) < 0 && n.indexOf(o.value) < 0 && n.push(o.value);
  }), Pn(), n.length && Promise.all(n.map(function(o) {
    return Promise.resolve(a ? t.call(he.api, a, o) : t.call(he.api, o)).catch(function() {
      return null;
    });
  })).then(function() {
    return Ot();
  });
}
yn();
function oo(e, t) {
  fr(e).then(function(a) {
    document.body.contains(t) && a.prices && a.prices.length > 1 && ao(t, a.prices, a.last_close);
  }).catch(function() {
  });
}
function ao(e, t, a) {
  for (var n = pt(e), o = n.ctx, i = n.w, r = n.h, s = 1 / 0, d = -1 / 0, l = 0; l < t.length; l++)
    t[l] < s && (s = t[l]), t[l] > d && (d = t[l]);
  s === d && (s -= 0.01, d += 0.01);
  var u = t[t.length - 1], c = a > 0 ? a : t[0], p = u >= c ? "#f04438" : "#12b76a";
  o.beginPath(), o.strokeStyle = p, o.lineWidth = 1;
  for (var f = 2, g = (i - f * 2) / (t.length - 1), l = 0; l < t.length; l++) {
    var h = f + l * g, v = r - f - (t[l] - s) / (d - s) * (r - f * 2);
    l === 0 ? o.moveTo(h, v) : o.lineTo(h, v);
  }
  o.stroke();
  var y = f + (t.length - 1) * g, b = r - f - (u - s) / (d - s) * (r - f * 2);
  o.fillStyle = p, o.beginPath(), o.arc(y, b, 2, 0, Math.PI * 2), o.fill();
}
var qn = {}, se = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, kn = {};
function Qo(e) {
  se.list.push(e), $n();
}
function $n() {
  for (; se.active < se.max && se.list.length; ) {
    var e = Date.now();
    if (e < se.pauseUntil) {
      setTimeout($n, se.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, se.last + se.gap - e), a = se.list.shift();
    se.active++, se.last = e + t, setTimeout(function() {
      a(function(n) {
        se.active--, n === !1 ? se.fails++ : se.fails = 0, se.fails >= 3 && (se.pauseUntil = Date.now() + 45e3, se.fails = 0), $n();
      });
    }, t);
  }
}
function gr(e, t, a) {
  var n = qn[e];
  if (n && Date.now() - n.ts < 216e5) {
    Qn(t, n.bars);
    return;
  }
  kn[e] || (kn[e] = 1, Qo(function(o) {
    mn(e).then(function(i) {
      var r = !!(i && i.length);
      o(r), delete kn[e];
      var s = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(s) || !r)) {
        var d = i.slice(-60);
        qn[e] = { ts: Date.now(), bars: d }, Qn(s, d);
      }
    }).catch(function() {
      o(!1), delete kn[e];
      var i = a || 0;
      i < 3 && t && setTimeout(function() {
        gr(e, t, i + 1);
      }, [6e3, 18e3, 45e3][i]);
    });
  }));
}
function Qn(e, t) {
  for (var a = pt(e), n = a.ctx, o = a.w, i = a.h, r = 1 / 0, s = -1 / 0, d = 0; d < t.length; d++)
    t[d].low < r && (r = t[d].low), t[d].high > s && (s = t[d].high);
  r === s && (r -= 0.01, s += 0.01);
  for (var l = o / t.length, u = Math.max(1, l * 0.55), d = 0; d < t.length; d++) {
    var c = t[d], p = c.close >= c.open, f = l * d + l / 2, g = i - 1 - (c.high - r) / (s - r) * (i - 2), h = i - 1 - (c.low - r) / (s - r) * (i - 2), v = i - 1 - (c.open - r) / (s - r) * (i - 2), y = i - 1 - (c.close - r) / (s - r) * (i - 2), b = p ? "#f04438" : "#12b76a";
    n.strokeStyle = b, n.lineWidth = 1, n.beginPath(), n.moveTo(f, g), n.lineTo(f, h), n.stroke(), n.fillStyle = b, n.fillRect(f - u / 2, Math.min(v, y), u, Math.max(1, Math.abs(y - v)));
  }
}
var Le = [], He = [], ue = [], mr = [], L = [], At = 0, xt = 0, Z = "", ke = null, re = -1, z = [], xe = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function dt(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), a = e >= 0 ? "+" : "-";
  return t >= 1e8 ? a + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? a + (t / 1e4).toFixed(1) + "万" : a + t.toFixed(0) + "元";
}
function ea(e) {
  xe[e] = !xe[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = xe[e] ? "1" : "0.35", t.style.textDecoration = xe[e] ? "none" : "line-through"), Qe(Le, He, re);
}
function Jt(e) {
  if (!z || !z.length) return;
  var t = null;
  if (e >= 0 && L[e]) {
    for (var a = L[e].mIdx, n = 0; n < z.length; n++)
      if (z[n].mIdx === a) {
        t = z[n];
        break;
      }
    if (!t)
      for (var o = 1 / 0, n = 0; n < z.length; n++) {
        var i = Math.abs(z[n].mIdx - a);
        i < o && (o = i, t = z[n]);
      }
  }
  if (t || (t = z[z.length - 1]), !t) return;
  function r(s, d) {
    var l = document.getElementById(s);
    l && (l.textContent = dt(d), l.style.color = d >= 0 ? "#f04438" : "#12b76a");
  }
  r("val_main", t.main), r("val_super", t.super), r("val_large", t.large), r("val_mid", t.mid), r("val_small", t.small);
}
function zn(e, t) {
  if (!e) return -1;
  var a = e.replace(":", "");
  if (a.length < 4) return -1;
  var n = parseInt(a.substring(0, 2), 10) * 60 + parseInt(a.substring(2, 4), 10);
  return t === "hk" ? n <= 720 ? Math.max(0, Math.min(150, n - 570)) : Math.max(150, Math.min(330, 150 + (n - 780))) : t === "us" ? Math.max(0, Math.min(390, n - 570)) : t === "global" ? Math.max(0, Math.min(390, n - 480)) : n <= 690 ? Math.max(0, Math.min(120, n - 570)) : Math.max(120, Math.min(240, 120 + (n - 780)));
}
function Dn(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    ke && (clearInterval(ke), ke = null);
    return;
  }
  if (!bn()) {
    if (!e && !Be(Z)) {
      ke && (clearInterval(ke), ke = null);
      var a = document.getElementById("sparkModalUpdateTime");
      a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
      return;
    }
    for (var n = null, o = 0; o < R.length; o++)
      if (R[o]._fc === Z) {
        n = R[o];
        break;
      }
    fr(Z, 0).then(function(i) {
      if (i.prices && i.prices.length > 0) {
        Le = i.prices, He = i.amounts || [], ue = i.cumVols || [], mr = i.rawTimes || [], xt = i.turnover_pct > 0 ? i.turnover_pct : n ? n.turnover_pct : 0, i.last_close > 0 && (At = i.last_close), Qe(i.prices, He, re);
        var r = document.getElementById("sparkModalUpdateTime");
        r && (r.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(Z) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    }), St(Z) || pr(Z, function(i) {
      i && i.length > 0 ? (z = i, Jt(re)) : we = we || "东财数据不可用", Qe(Le, He, re);
    });
  }
}
function ta() {
  we = "", z = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), Qe(Le, He, re), _[Z] && (_[Z].fundFlow = null, _[Z].flowTs = 0), St(Z) || pr(Z, function(t) {
    t && t.length > 0 && (z = t, Jt(re)), Qe(Le, He, re);
  });
}
var er = 400;
function Et(e) {
  e && (e.style.zIndex = ++er, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++er;
  })));
}
function yr(e, t, a) {
  var n = document.getElementById("etfHoldPop") ? { code: cn, name: vo, lastClose: At } : null;
  Z = e, At = a || 0, re = -1, Le = [], He = [], ue = [], mr = [], L = [], z = [], n && go(n), Wn();
  var o = St(e), i = document.getElementById("sparkModal");
  if (!i) {
    i = document.createElement("div"), i.id = "sparkModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, It(i), i.onclick = function(p) {
      p.target === i && io();
    };
    var r = document.getElementById("sparkModalCanvas");
    r.addEventListener("mousemove", function(p) {
      lo(p, r);
    }), r.addEventListener("mouseleave", function() {
      re = -1, document.getElementById("sparkTooltip").style.display = "none", Jt(-1), Qe(Le, He, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var s = document.getElementById("sparkModalName");
  dr(e) ? (s.style.cursor = "pointer", s.title = "点击查看成分股") : (s.style.cursor = "", s.title = "");
  var d = document.getElementById("sparkFlowLegends");
  d && (d.style.display = o ? "none" : "flex");
  var l = document.getElementById("sparkModalTurnoverBox");
  l && (l.style.display = Nt(e) ? "none" : "inline"), i.style.display = "flex", Et(i);
  var u = document.getElementById("sparkModalCanvas"), c = pt(u);
  c.ctx.fillStyle = Tt(u), c.ctx.fillRect(0, 0, c.w, c.h), Dn(!0), ke && (clearInterval(ke), ke = null), Be(Z) && (ke = setInterval(function() {
    Dn(!1);
  }, 3e3));
}
function io() {
  ke && (clearInterval(ke), ke = null), re = -1, Wn();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    kr();
    var a = Ln;
    Ln = null, a && (yr(a.code, a.name, a.lastClose), Sr(a.code, a.name));
  }
}
function lo(e, t) {
  var a = document.getElementById("sparkTooltip");
  if (!L.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, s = 65;
  if (o < r || o > n.width - s) {
    re !== -1 && (re = -1, a.style.display = "none", Jt(-1), Qe(Le, He, -1));
    return;
  }
  for (var d = 0, l = 1 / 0, u = 0; u < L.length; u++) {
    var c = Math.abs(L[u].x - o);
    c < l && (l = c, d = u);
  }
  var p = re;
  re = d;
  var f = L[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 220 && (g = f.x - 220);
  var h = i - 80;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.rawTime ? f.rawTime.length >= 4 ? f.rawTime.substring(0, 2) + ":" + f.rawTime.substring(2, 4) : f.rawTime : "", y = f.v, b = At > 0 ? At : Le[0], k = b > 0 ? (y - b) / b * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = v, document.getElementById("sparkTooltipPrice").textContent = y.toFixed(2);
  var m = document.getElementById("sparkTooltipPct");
  m.textContent = (k >= 0 ? "+" : "") + k.toFixed(2) + "%", m.style.color = k >= 0 ? "#f04438" : "#12b76a";
  var T = document.getElementById("sparkTooltipExtraRow"), x = document.getElementById("sparkTooltipTurnover"), I = document.getElementById("sparkTooltipAmt"), D = x ? x.parentElement : null, A = I ? I.parentElement : null;
  function F(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var B = Nt(Z), H = "";
  if (!B)
    D && (D.style.display = "block"), x && (x.textContent = f.toPct ? f.toPct.toFixed(2) + "%" : "0.00%"), f.amt && (H = "成交额: " + F(f.amt));
  else if (D && (D.style.display = "none"), f.amt)
    H = "成交额: " + F(f.amt);
  else if (re >= 0 && ue.length > re) {
    var w = ue[re] - (re ? ue[re - 1] : 0);
    w > 0 && (H = "成交量: " + (w >= 1e8 ? (w / 1e8).toFixed(2) + "亿" : w >= 1e4 ? (w / 1e4).toFixed(1) + "万" : String(w)));
  }
  T && (T.style.display = !B || H ? "block" : "none"), A && (A.style.display = H ? "block" : "none", I && (I.textContent = H));
  var ve = document.getElementById("sparkTooltipFlowBox");
  if (!St(Z) && z && z.length > 0) {
    ve && (ve.style.display = "block");
    for (var K = null, S = 0; S < z.length; S++)
      if (z[S].mIdx === f.mIdx) {
        K = z[S];
        break;
      }
    if (!K)
      for (var ee = 1 / 0, S = 0; S < z.length; S++) {
        var de = Math.abs(z[S].mIdx - f.mIdx);
        de < ee && (ee = de, K = z[S]);
      }
    if (K) {
      let M = function(_e, j) {
        var U = document.getElementById(_e);
        U && (U.textContent = dt(j), U.style.color = j >= 0 ? "#f04438" : "#12b76a");
      };
      M("sparkTipMain", K.main), M("sparkTipSuper", K.super), M("sparkTipLarge", K.large), M("sparkTipMid", K.mid), M("sparkTipSmall", K.small);
    }
  } else
    ve && (ve.style.display = "none");
  d !== p && (Jt(d), Qe(Le, He, d));
}
function Qe(e, t, a) {
  Le = e, He = t || [];
  var n = document.getElementById("sparkModalCanvas");
  if (!n) return;
  var o = document.getElementById("sparkFlowRetry");
  o && (o.style.display = "none");
  var i = pt(n), r = i.ctx, s = i.w, d = i.h;
  if (r.fillStyle = Tt(n), r.fillRect(0, 0, s, d), !e || e.length < 1) return;
  var l = At > 0 ? At : e[0], u = 58, c = 65, p = 25, f = 35, g = s - u - c, h = d - p - f, v = St(Z), y = Z.indexOf(".HK") >= 0, b = /\.US$/.test(Z), k = Z === "N225" || Z === "KS11", m = k || b ? 390 : y ? 330 : 240;
  k && (v = !0);
  var T = (!ue.length || !ue.some(function(J) {
    return J > 0;
  })) && (!t.length || !t.some(function(J) {
    return J > 0;
  })), x, I, D, A, F;
  v && T ? (I = 0, A = 0, D = 0, F = 0, x = h) : T ? (I = h * 0.78, D = 0, F = 0, x = h - I - 8, A = p + x + 8) : v ? (I = 0, A = 0, x = h * 0.72, D = h * 0.28, F = p + x + 4) : (x = h * 0.54, I = h * 0.24, A = p + x + 8, D = h * 0.22 - 14, F = A + I + 6);
  for (var B = 0, H = 0, w = 0; w < e.length; w++) {
    var ve = e[w] - l;
    ve > B && (B = ve), ve < H && (H = ve);
  }
  var K = Math.max(B, -H) * 1.15;
  K < 1e-3 && (K = l * 5e-3 || 0.01);
  var S = l - K, ee = l + K, de = p + x - (l - S) / (ee - S) * x, M = ue.length > 0 ? ue[ue.length - 1] : 0, _e = xt > 0 ? xt : 0.01, j = document.getElementById("sparkModalTurnoverVal");
  j && (j.textContent = xt ? xt.toFixed(2) + "%" : "0.00%");
  var U = document.getElementById("sparkModalPriceInfo");
  if (U && e.length > 0) {
    var ge = e[e.length - 1], ie = ge - l, ce = l > 0 ? ie / l * 100 : 0;
    U.innerHTML = '<span style="color:' + (ie >= 0 ? "#f04438" : "#12b76a") + '">' + ge.toFixed(2) + " (" + (ie >= 0 ? "+" : "") + ce.toFixed(2) + "%)</span>";
  }
  L = [];
  for (var vt = b ? "us" : k ? "global" : y ? "hk" : "cn", w = 0; w < e.length; w++) {
    var G = mr[w], q = zn(G, vt);
    q < 0 && (q = e.length > 1 ? Math.round(w / (e.length - 1) * m) : w);
    var Ke = M > 0 && xt > 0 ? ue[w] / M * xt : 0, Ne = u + q / m * g, oe = p + x - (e[w] - S) / (ee - S) * x, V = p + x - Ke / _e * x * 0.85;
    L.push({ x: Ne, y: oe, yTo: V, v: e[w], toPct: Ke, amt: t[w], rawTime: G, mIdx: q });
  }
  r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
  for (var P = 0; P < 5; P++) {
    var N = p + P * x / 4;
    r.beginPath(), r.moveTo(u, N), r.lineTo(s - c, N), r.stroke();
  }
  if (L.length > 0) {
    var Ce = p + x, Bt = e[e.length - 1], _t = Bt > l ? "rgba(239,68,68,0.12)" : Bt < l ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    r.beginPath(), r.moveTo(L[0].x, L[0].y);
    for (var fe = 1; fe < L.length; fe++)
      r.lineTo(L[fe].x, L[fe].y);
    r.lineTo(L[L.length - 1].x, Ce), r.lineTo(L[0].x, Ce), r.closePath(), r.fillStyle = _t, r.fill();
  }
  r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(u, de), r.lineTo(s - c, de), r.stroke(), r.setLineDash([]);
  var O = de;
  if (O > p + x - 10 && (O = p + x - 10), O < p + 12 && (O = p + 12), L.length > 1 && xt > 0 && !Nt(Z)) {
    r.strokeStyle = "#a855f7", r.lineWidth = 1.2, r.beginPath(), r.moveTo(L[0].x, L[0].yTo);
    for (var w = 1; w < L.length; w++)
      r.lineTo(L[w].x, L[w].yTo);
    r.stroke();
  }
  for (var w = 0; w < L.length - 1; w++) {
    var Ve = L[w].v >= l || L[w + 1].v >= l ? "#f04438" : "#12b76a";
    r.beginPath(), r.strokeStyle = Ve, r.lineWidth = 1.5, r.moveTo(L[w].x, L[w].y), r.lineTo(L[w + 1].x, L[w + 1].y), r.stroke();
  }
  var Re = A + I / 2, Fe = 1e4;
  function Wt(J) {
    return Re - J / Fe * (I / 2);
  }
  if (!v && I > 0)
    if (r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1, r.strokeRect(u, A, g, I), r.strokeStyle = "rgba(255,255,255,.28)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(u, Re), r.lineTo(s - c, Re), r.stroke(), r.setLineDash([]), z && z.length > 0) {
      let J = function(Me, wn, _o, Fo) {
        r.strokeStyle = wn, r.lineWidth = _o, Fo ? r.setLineDash([5, 3]) : r.setLineDash([]), r.beginPath();
        for (var Er = !1, Un = 0; Un < z.length; Un++) {
          var Gn = z[Un];
          if (!(Gn.mIdx < 0)) {
            var Ir = u + Gn.mIdx / m * g, Br = Wt(Gn[Me]);
            Er ? r.lineTo(Ir, Br) : (r.moveTo(Ir, Br), Er = !0);
          }
        }
        r.stroke(), r.setLineDash([]);
      };
      for (var le = 0, fe = 0; fe < z.length; fe++) {
        var ae = z[fe];
        xe.main && Math.abs(ae.main) > le && (le = Math.abs(ae.main)), xe.super && Math.abs(ae.super) > le && (le = Math.abs(ae.super)), xe.large && Math.abs(ae.large) > le && (le = Math.abs(ae.large)), xe.mid && Math.abs(ae.mid) > le && (le = Math.abs(ae.mid)), xe.small && Math.abs(ae.small) > le && (le = Math.abs(ae.small));
      }
      le < 1e4 && (le = 1e4), Fe = le * 1.15, xe.small && J("small", "#12b76a", 1.2, !1), xe.mid && J("mid", "#38bdf8", 1.2, !1), xe.large && J("large", "#f97316", 1.6, !1), xe.super && J("super", "#f04438", 1.8, !1), xe.main && J("main", "#facc15", 2.8, !0), r.textAlign = "right", r.font = "10px sans-serif", r.fillStyle = "#f04438", r.fillText("+" + dt(Fe).replace("+", ""), u - 2, A + 10), r.fillStyle = "#ffffff", r.fillText("0轴", u - 2, Re + 3), r.fillStyle = "#12b76a", r.fillText("-" + dt(Fe).replace("+", ""), u - 2, A + I - 2), r.textAlign = "left", r.fillStyle = "#f04438", r.fillText("净流入", s - c + 4, A + 10), r.fillStyle = "#8b93a3", r.fillText("0.00", s - c + 4, Re + 3), r.fillStyle = "#12b76a", r.fillText("净流出", s - c + 4, A + I - 2);
    } else {
      var o = document.getElementById("sparkFlowRetry");
      o && (o.style.display = we ? "block" : "none");
      var gt = document.getElementById("sparkFlowErrText");
      gt && we && (gt.textContent = "资金流拉取失败: " + we), r.fillStyle = we ? "#f04438" : "#8b93a3", r.font = "11px sans-serif", r.textAlign = "center", r.fillText(we ? "资金流拉取失败" : "正在拉取主力资金流向数据...", u + g / 2, A + I / 2 + 4);
    }
  if (D > 0) {
    for (var me = 0, Pe = null, w = 0; w < t.length; w++)
      t[w] > me && (me = t[w]);
    if (!(me > 0) && ue.length) {
      Pe = new Array(ue.length);
      for (var w = 0; w < ue.length; w++)
        Pe[w] = ue[w] - (w ? ue[w - 1] : 0), Pe[w] > me && (me = Pe[w]);
    }
    if (me > 0) {
      let J = function(Me) {
        return Me >= 1e8 ? (Me / 1e8).toFixed(1) + "亿" : Me >= 1e4 ? (Me / 1e4).toFixed(0) + "万" : String(Math.round(Me));
      };
      for (var Q = Math.max(1, g / m * 0.75), w = 0; w < L.length; w++) {
        var Ft = L[w], Ye = Pe ? Pe[w] : Ft.amt, ye = Ye / me * D * 0.88, Xe = w === 0 ? l : e[w - 1];
        r.fillStyle = Ft.v >= Xe ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", r.fillRect(Ft.x - Q / 2, F + D - ye, Q, ye);
      }
      r.strokeStyle = "rgba(255,255,255,.15)", r.lineWidth = 1, r.beginPath(), r.moveTo(u, F - 3), r.lineTo(s - c, F - 3), r.stroke(), r.fillStyle = "#8b93a3", r.font = "9px sans-serif", r.textAlign = "right";
      for (var $ = [[1, J(me)], [0.5, J(me / 2)], [0, "0"]], Oe = 0; Oe < $.length; Oe++) {
        var mt = F + D - $[Oe][0] * D * 0.88;
        r.fillText($[Oe][1], u - 2, mt + 3);
      }
      r.textAlign = "left";
    }
  }
  r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
  for (var P = 0; P < 5; P++) {
    var C = ee - P * (ee - S) / 4, N = p + P * x / 4;
    Math.abs(N - O) < 16 || r.fillText(C.toFixed(2), u - 2, N + 4);
  }
  r.textAlign = "left";
  for (var X = l > 0 ? (ee - l) / l * 100 : 0, Te = l > 0 ? (S - l) / l * 100 : 0, P = 0; P < 5; P++) {
    var ze = X - P * (X - Te) / 4, N = p + P * x / 4;
    Math.abs(N - O) < 18 || (r.fillStyle = ze >= 0 ? "#f04438" : "#12b76a", r.fillText((ze >= 0 ? "+" : "") + ze.toFixed(2) + "%", s - c + 4, N + 4));
  }
  r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("昨收", u - 2, O - 8), r.fillText(l.toFixed(2), u - 2, O + 4), r.textAlign = "left", r.fillText("0.00%", s - c + 4, O + 3);
  var et = D > 0 ? F + D : I > 0 ? A + I : p + x;
  r.fillStyle = "#d1d5db", r.font = "10px sans-serif", r.textAlign = "center";
  var tn = b ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : k ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : y ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (tn.forEach(function(J) {
    var Me = u + J.m / m * g;
    r.strokeStyle = "rgba(255,255,255,.15)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(Me, p), r.lineTo(Me, et), r.stroke(), r.setLineDash([]), r.fillText(J.l, Me, d - f + 14);
  }), a !== void 0 && a >= 0 && a < L.length) {
    var pe = L[a];
    if (r.strokeStyle = "rgba(255,255,255,0.7)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(pe.x, p), r.lineTo(pe.x, et), r.stroke(), r.beginPath(), r.moveTo(u, pe.y), r.lineTo(s - c, pe.y), r.stroke(), r.setLineDash([]), r.fillStyle = pe.v >= l ? "#f04438" : "#12b76a", r.beginPath(), r.arc(pe.x, pe.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(pe.x, pe.y, 4, 0, Math.PI * 2), r.stroke(), !v && I > 0 && z && z.length > 0) {
      for (var Je = null, We = 0; We < z.length; We++)
        if (z[We].mIdx === pe.mIdx) {
          Je = z[We];
          break;
        }
      if (!Je)
        for (var De = 1 / 0, We = 0; We < z.length; We++) {
          var jt = Math.abs(z[We].mIdx - pe.mIdx);
          jt < De && (De = jt, Je = z[We]);
        }
      if (Je && xe.main) {
        var nn = Wt(Je.main);
        r.fillStyle = "#facc15", r.beginPath(), r.arc(pe.x, nn, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(pe.x, nn, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var je = "", dn = null, ne = [], ot = -1, Se = null, Ze = 0, bt = 0, rn = !1, Cr = 0, Pr = 0, te = [];
function na() {
  zt = !zt, localStorage.setItem("show5dVolume", zt ? "true" : "false"), xr(), $e(ot);
}
function xr() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = zt ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = zt ? "#eab308" : "#8b93a3", e.style.borderColor = zt ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function tr(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Se && (clearInterval(Se), Se = null);
    return;
  }
  if (!e && !Be(je)) {
    Se && (clearInterval(Se), Se = null);
    var a = document.getElementById("modal5dUpdateTime");
    a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
    return;
  }
  Ur(je, function(n) {
    var o = document.getElementById("modal5dCanvas"), i = pt(o);
    if (!n || !n.trends || !n.trends.length) {
      dn || (i.ctx.fillStyle = Tt(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
      return;
    }
    dn = n, so(n), $e(-1);
    var r = document.getElementById("modal5dUpdateTime");
    r && (r.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(je) ? "" : "（已停止刷新）"));
  });
}
function ra(e, t) {
  je = e, ot = -1, dn = null, ne = [], bt = 0;
  var a = document.getElementById("modal5d");
  if (!a) {
    a = document.createElement("div"), a.id = "modal5d", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, It(a), a.onclick = function(r) {
      r.target === a && co();
    };
    var n = document.getElementById("modal5dCanvas");
    n.addEventListener("mousemove", function(r) {
      En(r, n);
    }), n.addEventListener("mouseleave", function() {
      ot = -1, document.getElementById("modal5dTooltip").style.display = "none", dn && $e(-1);
    }), n.addEventListener("wheel", function(r) {
      if (r.preventDefault(), !(!ne || !ne.length)) {
        var s = n.getBoundingClientRect(), d = r.clientX - s.left, l = 58, u = 65, c = s.width - l - u, p = Math.max(0, Math.min(1, (d - l) / c)), f = ne.length, g = f - bt, h = Math.max(0, g - Ze), v = h + p * Math.max(0, g - h - 1), y = r.deltaY > 0 ? 1 : -1, b = Math.ceil(Ze * 0.15) || 20, k = Math.max(40, Math.min(f, Ze + y * b)), m = v - p * Math.max(0, k - 1), T = m + k;
        m < 0 && (m = 0, T = k), T > f && (T = f, m = Math.max(0, f - k)), Ze = k, bt = Math.max(0, Math.round(f - T)), $e(-1), En(r, n);
      }
    }, { passive: !1 }), n.addEventListener("dblclick", function(r) {
      r.preventDefault(), !(!ne || !ne.length) && (rn = !1, Ze = ne.length, bt = 0, ot = -1, document.getElementById("modal5dTooltip").style.display = "none", $e(-1), En(r, n));
    }), n.addEventListener("mousedown", function(r) {
      r.button === 0 && (rn = !0, n.style.cursor = "grabbing", Cr = r.clientX, Pr = bt);
    }), window.addEventListener("mousemove", function(r) {
      if (!(!rn || !ne || !ne.length)) {
        var s = n.getBoundingClientRect(), d = s.width - 58 - 65, l = d / Ze, u = Math.round((r.clientX - Cr) / l);
        bt = Math.max(0, Math.min(ne.length - Ze, Pr + u)), $e(-1);
      }
    }), window.addEventListener("mouseup", function() {
      rn && (rn = !1, n.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, xr(), a.style.display = "flex", Et(a);
  var o = document.getElementById("modal5dCanvas"), i = pt(o);
  i.ctx.fillStyle = Tt(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#8b93a3", i.ctx.font = "14px sans-serif", i.ctx.textAlign = "center", i.ctx.fillText("正在拉取 5 日分时数据...", i.w / 2, i.h / 2), tr(!0), Se && (clearInterval(Se), Se = null), Be(je) && (Se = setInterval(function() {
    tr(!1);
  }, 15e3));
}
function so(e) {
  var t = e.trends || [];
  if (t.length) {
    var a = {}, n = [];
    t.forEach(function(h) {
      var v = h.split(",")[0], y = v.split(" ")[0];
      a[y] || (a[y] = [], n.push(y)), a[y].push(h);
    });
    for (var o = t[t.length - 1].split(","), i = parseFloat(o[2]), r = t[0].split(","), s = parseFloat(r[1]) || parseFloat(r[2]), d = null, l = 0; l < R.length; l++)
      if (R[l]._fc === je) {
        d = R[l];
        break;
      }
    var u = s;
    d && typeof d.change_5d == "number" && d.change_5d !== 0 && (u = +(i / (1 + d.change_5d / 100)).toFixed(2));
    for (var c = {}, p = 0; p < n.length; p++) {
      var f = n[p];
      if (p === 0)
        c[f] = u > 0 ? u : s;
      else {
        var g = a[n[p - 1]];
        c[f] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    ne = [], t.forEach(function(h) {
      var v = h.split(","), y = v[0].trim(), b = y.split(" "), k = b[0], m = b[1] || "", T = parseFloat(v[1]) || parseFloat(v[2]), x = parseFloat(v[2]), I = parseFloat(v[7]), D = parseFloat(v[5]), A = parseFloat(v[6]) || 0, F = c[k] || x, B = F > 0 ? (x - F) / F * 100 : 0, H = Kn(A);
      ne.push({
        dt: y,
        datePart: k,
        timePart: m,
        open: T,
        price: x,
        avg: isNaN(I) ? x : I,
        vol: D,
        amt: A,
        amtStr: H,
        dayPct: B
      });
    }), Ze = ne.length, bt = 0;
  }
}
function co() {
  Se && (clearInterval(Se), Se = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), ot = -1;
}
function En(e, t) {
  var a = document.getElementById("modal5dTooltip");
  if (!te.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, s = 65;
  if (o < r || o > n.width - s) {
    ot !== -1 && (ot = -1, a.style.display = "none", $e(-1));
    return;
  }
  for (var d = 0, l = 1 / 0, u = 0; u < te.length; u++) {
    var c = Math.abs(te[u].x - o);
    c < l && (l = c, d = u);
  }
  var p = ot;
  ot = d;
  var f = te[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 210 && (g = f.x - 210);
  var h = i - 65;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.datePart ? f.datePart.substring(5) : "", y = (v ? v + " " : "") + f.timePart;
  document.getElementById("modal5dTipTime").textContent = y, document.getElementById("modal5dTipPrice").textContent = f.price.toFixed(2);
  var b = document.getElementById("modal5dTipDayPct");
  b.textContent = (f.dayPct >= 0 ? "+" : "") + f.dayPct.toFixed(2) + "%", b.style.color = f.dayPct >= 0 ? "#f04438" : "#12b76a", d !== p && (document.getElementById("modal5dTipAvg").textContent = f.avg > 0 ? f.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = f.amtStr, $e(d));
}
function $e(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !ne || !ne.length)) {
    var a = pt(t), n = a.ctx, o = a.w, i = a.h;
    n.fillStyle = Tt(t), n.fillRect(0, 0, o, i);
    var r = ne.length, s = r - bt, d = Math.max(0, s - Ze), l = ne.slice(d, s);
    if (l.length) {
      for (var u = ne[r - 1].price, c = null, p = 0; p < R.length; p++)
        if (R[p]._fc === je) {
          c = R[p];
          break;
        }
      var f = ne[0], g = f && f.open ? f.open : f ? f.price : 0, h = 0, v = g;
      c && typeof c.change_5d == "number" && c.change_5d !== 0 ? (h = c.change_5d, v = +(u / (1 + h / 100)).toFixed(2)) : g > 0 && (h = +((u - g) / g * 100).toFixed(2), v = g);
      var y = h >= 0 ? "#f04438" : "#12b76a", b = document.getElementById("modal5dPriceInfo");
      b && (b.innerHTML = '最新价：<b style="color:' + y + ';font-size:1.05em">' + u.toFixed(2) + "</b>");
      var k = document.getElementById("modal5dChange5d");
      k && (k.style.background = h >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", k.style.border = "1px solid " + (h >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), k.style.color = y, k.textContent = "5日涨跌幅：" + (h >= 0 ? "+" : "") + h.toFixed(2) + "%");
      var m = 58, T = 65, x = 30, I = 35, D = o - m - T, A = i - x - I, F = zt, B, H, w;
      F ? (B = A * 0.72, H = A * 0.28, w = x + B + 4) : (B = A, H = 0, w = x + B);
      for (var ve = 0, K = 0, S = 0; S < l.length; S++) {
        var ee = l[S].price - v;
        ee > ve && (ve = ee), ee < K && (K = ee);
      }
      var de = Math.max(ve, -K) * 1.12;
      de < 1e-3 && (de = v * 0.01);
      var M = v - de, _e = v + de, j = x + B - (v - M) / (_e - M) * B;
      te = [];
      for (var U = l.length, S = 0; S < U; S++) {
        var ge = m + S / Math.max(1, U - 1) * D, ie = x + B - (l[S].price - M) / (_e - M) * B, ce = x + B - (l[S].avg - M) / (_e - M) * B, vt = Object.assign({}, l[S]);
        vt.x = ge, vt.y = ie, vt.yAvg = ce, te.push(vt);
      }
      n.strokeStyle = "rgba(255,255,255,.08)", n.lineWidth = 1;
      for (var G = 0; G < 5; G++) {
        var q = x + G * B / 4;
        n.beginPath(), n.moveTo(m, q), n.lineTo(o - T, q), n.stroke();
      }
      for (var Ke = [], Ne = [], oe = "", S = 0; S < te.length; S++) {
        var V = te[S];
        oe && V.datePart !== oe && (Ne.length && Ke.push(Ne), Ne = []), Ne.push(V), oe = V.datePart;
      }
      if (Ne.length && Ke.push(Ne), te.length > 0) {
        var P = x + B;
        n.fillStyle = h >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Ke.forEach(function(C) {
          if (C.length) {
            n.beginPath(), n.moveTo(C[0].x, P), n.lineTo(C[0].x, C[0].y);
            for (var X = 1; X < C.length; X++)
              n.lineTo(C[X].x, C[X].y);
            n.lineTo(C[C.length - 1].x, P), n.closePath(), n.fill();
          }
        });
      }
      for (var N = [], Ce = { dateStr: l[0].datePart, startX: te[0].x, endX: te[0].x }, S = 1; S < U; S++) {
        var Bt = l[S - 1].datePart, _t = l[S].datePart;
        if (_t !== Bt) {
          Ce.endX = te[S - 1].x, N.push(Ce);
          var fe = te[S].x;
          n.strokeStyle = "rgba(234,179,8,0.45)", n.lineWidth = 1, n.setLineDash([4, 4]), n.beginPath(), n.moveTo(fe, x), n.lineTo(fe, x + B + H), n.stroke(), n.setLineDash([]), Ce = { dateStr: _t, startX: fe, endX: fe };
        } else
          Ce.endX = te[S].x;
      }
      N.push(Ce), n.font = "11px sans-serif", n.textAlign = "center", n.fillStyle = "#eab308", N.forEach(function(C) {
        var X = (C.startX + C.endX) / 2, Te = C.dateStr ? C.dateStr.substring(5) : "";
        n.fillText(Te, X, x - 8);
      }), n.strokeStyle = "rgba(255,255,255,.35)", n.setLineDash([4, 4]), n.beginPath(), n.moveTo(m, j), n.lineTo(o - T, j), n.stroke(), n.setLineDash([]);
      var O = j;
      if (O > x + B - 10 && (O = x + B - 10), O < x + 12 && (O = x + 12), n.strokeStyle = "#eab308", n.lineWidth = 1.2, Ke.forEach(function(C) {
        if (C.length) {
          n.beginPath(), n.moveTo(C[0].x, C[0].yAvg);
          for (var X = 1; X < C.length; X++)
            n.lineTo(C[X].x, C[X].yAvg);
          n.stroke();
        }
      }), n.strokeStyle = "#38bdf8", n.lineWidth = 1.5, Ke.forEach(function(C) {
        if (C.length) {
          n.beginPath(), n.moveTo(C[0].x, C[0].y);
          for (var X = 1; X < C.length; X++)
            n.lineTo(C[X].x, C[X].y);
          n.stroke();
        }
      }), F && H > 0) {
        for (var Ve = 0, S = 0; S < U; S++)
          l[S].amt > Ve && (Ve = l[S].amt);
        if (Ve > 0)
          for (var Re = Math.max(1, D / U * 0.9), S = 0; S < U; S++) {
            var V = te[S], Fe = V.amt / Ve * H * 0.88, Wt = S === 0 ? v : l[S - 1].price;
            n.fillStyle = V.price >= Wt ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", n.fillRect(V.x - Re / 2, w + H - Fe, Re, Fe);
          }
      }
      n.textAlign = "right", n.fillStyle = "#d1d5db", n.font = "11px sans-serif";
      for (var G = 0; G < 5; G++) {
        var le = _e - G * (_e - M) / 4, q = x + G * B / 4;
        Math.abs(q - O) < 14 || n.fillText(le.toFixed(2), m - 4, q + 4);
      }
      n.textAlign = "left";
      for (var ae = v > 0 ? (_e - v) / v * 100 : 0, gt = v > 0 ? (M - v) / v * 100 : 0, G = 0; G < 5; G++) {
        var me = ae - G * (ae - gt) / 4, q = x + G * B / 4;
        Math.abs(q - O) < 14 || (n.fillStyle = me >= 0 ? "#f04438" : "#12b76a", n.fillText((me >= 0 ? "+" : "") + me.toFixed(2) + "%", o - T + 4, q + 4));
      }
      n.fillStyle = "#ffffff", n.font = "10px sans-serif", n.textAlign = "right", n.fillText("5日基准", m - 4, O - 2), n.fillText(v.toFixed(2), m - 4, O + 10), n.textAlign = "left", n.fillText("0.00%", o - T + 4, O + 3);
      var Pe = je.indexOf(".HK") >= 0, Q = x + B + H;
      n.fillStyle = "#8b93a3", n.font = "10px sans-serif";
      var Ft = Ze < ne.length * 0.75;
      if (!Ft)
        N.forEach(function(C) {
          var X = C.endX - C.startX;
          if (!(X < 35)) {
            var Te = "09:30", ze = Pe ? "12:00/13:00" : "11:30/13:00", et = Pe ? "16:00" : "15:00";
            je === "N225" ? (Te = "08:00", ze = "10:30/11:30", et = "14:30") : je === "KS11" ? (Te = "08:00", ze = "11:15", et = "14:30") : /\.US$/.test(je) && (Te = "09:30", ze = "12:30", et = "16:00"), n.textAlign = "left", n.fillText(Te, C.startX + 2, Q + 16), n.textAlign = "center", n.fillText(ze, (C.startX + C.endX) / 2, Q + 16), n.textAlign = "right", n.fillText(et, C.endX - 2, Q + 16);
          }
        });
      else
        for (var Ye = 5, ye = 0; ye < Ye; ye++) {
          var Xe = Math.round(ye / (Ye - 1) * (te.length - 1)), $ = te[Xe];
          if ($) {
            var Oe = $.timePart || "";
            (ye === 0 || ye === Ye - 1 || Xe > 0 && $.datePart !== te[Xe - 1].datePart) && (Oe = ($.datePart ? $.datePart.substring(5) + " " : "") + Oe), n.textAlign = ye === 0 ? "left" : ye === Ye - 1 ? "right" : "center";
            var mt = ye === 0 ? $.x + 2 : ye === Ye - 1 ? $.x - 2 : $.x;
            n.fillText(Oe, mt, Q + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < te.length) {
        var V = te[e];
        n.strokeStyle = "rgba(255,255,255,0.6)", n.lineWidth = 1, n.setLineDash([3, 3]), n.beginPath(), n.moveTo(V.x, x), n.lineTo(V.x, Q), n.stroke(), n.beginPath(), n.moveTo(m, V.y), n.lineTo(o - T, V.y), n.stroke(), n.setLineDash([]), n.fillStyle = "#8b93a3", n.beginPath(), n.arc(V.x, V.y, 4, 0, Math.PI * 2), n.fill(), n.strokeStyle = "#fff", n.lineWidth = 1.5, n.beginPath(), n.arc(V.x, V.y, 4, 0, Math.PI * 2), n.stroke();
      }
    }
  }
}
var E = [], An = "", be = 999, tt = 0, at = 0, wt = 0, yt = !1, zr = 0, Dr = 0, Ae = !1, Ie = -1;
function In(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(a) {
    var n = a.textContent.trim();
    e === 30 && n === "30天" || e === 60 && n === "60天" || e === 120 && n === "120天" || e >= 999 && n === "全部" ? a.classList.add("active") : a.classList.remove("active");
  });
}
function oa(e, t, a, n) {
  if (An = e, be = 999, tt = 0, yt = !1, Ae = !1, Ie = -1, Ea(e), at = a || 0, wt = n || 0, !at || !wt) {
    for (var o = 0; o < R.length; o++)
      if (R[o]._fc === e) {
        at || (at = R[o].float_mcap_yi || 0), wt || (wt = R[o].mcap_yi || 0);
        break;
      }
  }
  var i = document.getElementById("klineModal");
  if (!i) {
    i = document.createElement("div"), i.id = "klineModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, It(i), i.onclick = function(l) {
      l.target === i && fo();
    };
    var r = document.getElementById("klineConcepts");
    r.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var s = document.getElementById("klineModalCanvas");
    s.addEventListener("mousemove", function(l) {
      yt || rr(l, s);
    }), s.addEventListener("mouseleave", function() {
      yt || (Ie = -1, document.getElementById("klineTooltip").style.display = "none", Ue(E, -1));
    }), s.addEventListener("wheel", function(l) {
      if (l.preventDefault(), !(!E || !E.length)) {
        var u = be, c = Ie, p = c >= 0 && c < u ? (c + 0.5) / u : 1, f = Math.ceil(u * 0.12) || 3;
        if (be = Math.max(15, Math.min(E.length, u + (l.deltaY > 0 ? 1 : -1) * f)), be !== u) {
          if (p < 1) {
            var g = E.length - tt - u + c;
            tt = Math.round(Math.max(0, Math.min(E.length - be, E.length - g - (1 - p) * be - 0.5)));
          }
          In(be), yt ? Ue(E, -1) : (Ie = -1, rr(l, s));
        }
      }
    }, { passive: !1 }), s.addEventListener("dblclick", function(l) {
      l.preventDefault(), !(!E || !E.length) && (tt = 0, be = 999, Ie = -1, In(999), Ue(E, -1));
    }), s.addEventListener("mousedown", function(l) {
      l.button !== 0 || !E || !E.length || (l.preventDefault(), yt = !0, s.style.cursor = "grabbing", Ie = -1, zr = l.clientX, Dr = tt, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(l) {
      if (!(!yt || !E || !E.length)) {
        var u = s.getBoundingClientRect(), c = Tr(u.width), p = c / be, f = Math.round((l.clientX - zr) / p);
        tt = Math.max(0, Math.min(E.length - be, Dr + f)), Ue(E, -1);
      }
    }), window.addEventListener("mouseup", function() {
      yt && (yt = !1, s.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var d = document.getElementById("klineFlowHeader");
  d && (d.style.display = "none"), i.style.display = "flex", Et(i), In(999), po(), br(e);
}
function br(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var a = t.getContext("2d");
    a.clearRect(0, 0, t.width, t.height), a.fillStyle = Tt(t), a.fillRect(0, 0, t.width, t.height);
  }
  E = [], mn(e).then(function(n) {
    if (!n || !n.length) {
      E = [];
      var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
      if (o && i && o.style.display === "flex") {
        var r = i.getContext("2d");
        r.clearRect(0, 0, i.width, i.height), r.fillStyle = "#1a2029", r.fillRect(0, 0, i.width, i.height), r.fillStyle = "#8b93a5", r.font = "13px sans-serif", r.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
      return;
    }
    E = n, Ie = -1, be >= 999 && (be = E.length), xo(e, at), Ue(E, -1), Yr(e, function(s) {
      if (s && Object.keys(s).length > 0) {
        var d = !1;
        E.forEach(function(l) {
          var u = l.date.trim(), c = s[u] || s[u.replace(/-/g, "")];
          c ? (l.mainFlow = c.main, l.superFlow = c.super, l.largeFlow = c.large, d = !0) : l.mainFlow = null;
        }), Ae = d, Ue(E, Ie >= 0 ? Ie : -1);
      }
    });
  });
}
function fo() {
  document.getElementById("klineModal").style.display = "none", Bo();
}
function po(e) {
  var t = document.getElementById("klineIndustry"), a = document.getElementById("klineConcepts");
  t && (t.textContent = ""), a && (a.textContent = "");
}
function aa(e) {
}
function ia() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Et(e);
    var t = document.getElementById("autoScaleChk");
    t && (t.checked = localStorage.getItem("autoScale") !== "false");
    var a = document.getElementById("proxyBaseInput");
    if (a)
      try {
        a.value = localStorage.getItem("wl.proxyBase") || "";
      } catch {
      }
    var n = document.getElementById("fuyaoKeyInput");
    if (n)
      try {
        n.value = localStorage.getItem("wl.fuyaoKey") || "";
      } catch {
      }
  }
}
function la() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function sa() {
  var e = document.getElementById("proxyBaseInput");
  if (e) {
    var t = (e.value || "").trim().replace(/\/+$/, "");
    try {
      t ? localStorage.setItem("wl.proxyBase", t) : localStorage.removeItem("wl.proxyBase");
    } catch {
    }
    var a = document.getElementById("proxyStatus");
    a && (a.textContent = "已保存 ✓", setTimeout(function() {
      a.textContent = "";
    }, 2e3));
  }
}
function da() {
  var e = document.getElementById("fuyaoKeyInput");
  if (e) {
    var t = (e.value || "").trim();
    try {
      t ? localStorage.setItem("wl.fuyaoKey", t) : localStorage.removeItem("wl.fuyaoKey");
    } catch {
    }
    var a = document.getElementById("fuyaoKeyStatus");
    a && (a.textContent = "已保存 ✓", setTimeout(function() {
      a.textContent = "";
    }, 2e3));
  }
}
function Lt() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return W.style.zoom ? (W.style.zoom = "", !0) : !1;
    var e = W && W.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, a = String(t);
    return W.style.zoom !== a ? (W.style.zoom = a, !0) : !1;
  } catch {
    return !1;
  }
}
function ca(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Lt() && Ge();
}
var uo = "themeMode";
function en() {
  return localStorage.getItem(uo) || "dark";
}
function wr() {
  var e = en();
  if (e !== "auto") return e;
  try {
    var t = document.documentElement;
    if (t.classList.contains("dark")) return "dark";
    var a = "";
    try {
      a = getComputedStyle(t).colorScheme || "";
    } catch {
    }
    return /dark/i.test(a) ? "dark" : "light";
  } catch {
    return "dark";
  }
}
function Zt() {
  W && W.classList.toggle("theme-light", wr() === "light"), Ma();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[en()]);
}
function ho(e) {
  localStorage.setItem(uo, e), Zt();
}
function fa() {
  var e = ["dark", "light", "auto"];
  ho(e[(e.indexOf(en()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      en() === "auto" && Zt();
    });
  } catch {
  }
function On() {
  st(), Ge();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && Qe(Le, He, re);
  } catch {
  }
  try {
    dn && $e(-1);
  } catch {
  }
  try {
    E.length && Ue(E, Ie >= 0 ? Ie : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  st(), Lt() && On();
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    try {
      if (W && W.getBoundingClientRect().width < 2) return;
    } catch {
    }
    nt && clearTimeout(nt), xn();
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && Dn(!1);
  }
});
setInterval(function() {
  bn() || (Lt() && On(), vn(), st());
}, 1e3);
function pa(e, t) {
  var a = ut().indexOf(e) < 0, n = Rt(a ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!n) {
    alert(qt);
    return;
  }
  Promise.resolve(n.call(he.api, e)).then(function() {
    return Ot();
  }).catch(function(o) {
    alert((a ? "关注失败: " : "取消关注失败: ") + (o && o.message || o));
  });
}
var cn = "", ct = null, Sn = "", vo = "", qe = { key: "wpct", dir: -1 }, ua = {}, Ar = {}, Ln = null;
function kr() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function go(e) {
  kr(), Ln = null;
  var t = document.getElementById("sparkModal"), a = t ? t.querySelector(":scope > div") : null;
  if (!(!a || t.style.display === "none")) {
    var n = a.cloneNode(!0);
    Array.prototype.forEach.call(n.querySelectorAll("[onclick],[onmouseover],[onmouseout]"), function(d) {
      d.removeAttribute("onclick"), d.removeAttribute("onmouseover"), d.removeAttribute("onmouseout");
    });
    for (var o = a.querySelectorAll("canvas"), i = n.querySelectorAll("canvas"), r = 0; r < o.length && r < i.length; r++)
      try {
        i[r].width = o[r].width, i[r].height = o[r].height, i[r].getContext("2d").drawImage(o[r], 0, 0);
      } catch {
      }
    var s = document.createElement("div");
    s.id = "sparkUnderlay", s.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (er || 400), s.appendChild(n), It(s), Ln = e;
  }
}
function Wn() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), cn = "", ct = null;
}
function ha() {
  dr(Z) && Sr(Z, document.getElementById("sparkModalName").textContent);
}
function va(e) {
  qe.key === e ? qe.dir = -qe.dir : (qe.key = e, qe.dir = e === "name" ? 1 : -1), Yt();
}
function Ut(e) {
  return qe.key !== e ? "" : qe.dir < 0 ? "▼" : "▲";
}
function mo() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + Ut("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + Ut("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + Ut("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + Ut("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + Ut("mcap") + "</span>";
}
function Yt() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = mo()), ct === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!ct.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var a = qe.key, n = qe.dir, o = ct.slice().sort(function(v, y) {
      if (a === "name") return n * (v.name || "").localeCompare(y.name || "", "zh");
      var b = v[a] == null ? -1 / 0 : v[a], k = y[a] == null ? -1 / 0 : y[a];
      return n * (b - k);
    }), i = "", r = ut(), s = 0; s < o.length; s++) {
      var d = o[s], l = Vt(d.code), u = l && r.indexOf(l) >= 0, c = d.pct == null ? "--" : (d.pct > 0 ? "+" : "") + d.pct.toFixed(2) + "%", p = d.price == null ? "--" : (+d.price).toFixed(3).replace(/\.?0+$/, ""), f = d.wpct == null ? "--" : (+d.wpct).toFixed(2) + "%", g = d.mcap == null ? "--" : (d.mcap / 1e8).toFixed(0) + "亿", h = d.pct == null ? "#8b93a5" : d.pct > 0 ? "#f04438" : d.pct < 0 ? "#12b76a" : "#8b93a5";
      i += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + d.code + "','" + lt(d.name) + "'," + (d.fmcap == null ? 0 : d.fmcap / 1e8) + "," + (d.mcap == null ? 0 : d.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Ee(d.name) + cr(d.code) + ' <span style="color:#8b93a5;font-size:10px">' + d.code + "</span></span>" + (l ? `<span onclick="event.stopPropagation();toggleWatch('` + l + "','" + lt(d.name) + `')" title="` + (u ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (u ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + p + '</span><span style="width:54px;text-align:right;color:' + h + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + l + "','" + lt(d.name) + "'," + (d.lastClose || 0) + ')" title="点击查看分时图">' + c + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + f + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = i;
  }
}
function yo(e) {
  var t = cn === e ? ct : null;
  if (!(!t || !t.length)) {
    var a = t.map(function(n) {
      return Vt(n.code) ? $t(Vt(n.code), !0) : "";
    }).filter(Boolean).join(",");
    a && fetch(Hn + a + "&_=" + Date.now()).then(function(n) {
      return n.text();
    }).then(function(n) {
      if (cn === e) {
        var o = {};
        Rn(n).forEach(function(i) {
          o[i._fc] = i;
        }), ct.forEach(function(i) {
          var r = Vt(i.code), s = o[r];
          s && (i.code = r, i.price = s.price || null, i.pct = s.change_pct, i.lastClose = s.last_close || 0, i.mcap = s.mcap_yi ? s.mcap_yi * 1e8 : i.mcap, i.fmcap = s.float_mcap_yi ? s.float_mcap_yi * 1e8 : null);
        }), Yt();
      }
    }).catch(function() {
    });
  }
}
function Sr(e, t) {
  Wn();
  var a = document.querySelector("#sparkModal > div");
  if (!a) return;
  var n = document.createElement("div");
  n.id = "etfHoldPop", n.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", n.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', a.appendChild(n), Et(n), n.style.width = "470px";
  var o = a.getBoundingClientRect(), i = o.width / a.offsetWidth || 1, r = o.right + 12, s = window.innerWidth - 470 - 8;
  r > s && (r = Math.max(s, o.left + o.width * 0.45)), n.style.left = (r - o.left) / i + "px", n.style.top = "0", n.style.bottom = "0", cn = e, vo = t, ct = null, Sn = "", qe = { key: "wpct", dir: -1 }, Yt();
  var d = ua[e];
  if (d && Date.now() - d.ts < 3e5) {
    ct = d.list, Sn = d.asof || "", Sn && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + Sn), Yt(), yo(e);
    return;
  }
  if (Ar[e]) return;
  delete Ar[e], ct = [], l("持仓数据需本地加速服务, 插件模式下不可用"), Yt();
  function l(u) {
    var c = document.getElementById("ehRows");
    c && (c.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + u + "</div>");
  }
}
function ga(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(a) {
    a.classList.remove("active");
  }), t.classList.add("active")), !(!E || !E.length) && (be = e >= 999 ? E.length : Math.min(e, E.length), tt = 0, Ue(E, -1));
}
function Bn(e, t) {
  for (var a = [], n = 0; n < t.length; n++) {
    if (n < e - 1) {
      a.push(null);
      continue;
    }
    for (var o = 0, i = 0; i < e; i++) o += t[n - i].close;
    a.push(+(o / e).toFixed(2));
  }
  return a;
}
var fn = !1, pn = 0, nr = 100, Ht = null, Gt = { endIdx: -1, result: null };
function Tr(e) {
  var t = fn && pn > 0 && !!Ht;
  return e - 58 - (t ? 130 : 20);
}
function xo(e, t) {
  if (fn = !1, pn = 0, Ht = null, nr = 100, Gt.endIdx = -1, Gt.result = null, !(Nt(e) || e === "N225" || e === "KS11")) {
    var a = null;
    if (!(t > 0)) {
      for (var n = 0; n < R.length; n++)
        if (R[n]._fc === e) {
          a = R[n];
          break;
        }
    }
    var o = t > 0 ? t : a && a.float_mcap_yi || 0;
    if (!(o <= 0 || !E.length)) {
      var i = a && a.price > 0 ? a.price : E[E.length - 1].close;
      if (!(i <= 0)) {
        pn = o * 1e8 / i, nr = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var r = 1 / 0, s = -1 / 0, n = 0; n < E.length; n++)
          E[n].low < r && (r = E[n].low), E[n].high > s && (s = E[n].high);
        s <= r || (Ht = { pMin: r * 0.998, pMax: s * 1.002, bins: 220 }, fn = !0);
      }
    }
  }
}
function bo(e) {
  if (!fn || !Ht || e < 0 || e >= E.length) return null;
  if (Gt.endIdx === e) return Gt.result;
  for (var t = Ht, a = t.bins, n = (t.pMax - t.pMin) / a, o = new Float32Array(a), i = 0; i <= e; i++) {
    var r = E[i], s = (r.vol || 0) * nr;
    if (!(s <= 0 || r.high <= 0)) {
      var d = Math.min(1, s / pn);
      if (!(d <= 0)) {
        for (var l = 0; l < a; l++) o[l] *= 1 - d;
        var u, c, p, f;
        r.high <= r.low ? (p = r.close, f = 0, u = c = Math.max(0, Math.min(a - 1, Math.round((p - t.pMin) / n)))) : (p = r.amt > 0 ? r.amt / s : (r.open + r.close + r.high + r.low) / 4, p < r.low ? p = r.low : p > r.high && (p = r.high), f = r.high - r.low, u = Math.max(0, Math.floor((r.low - t.pMin) / n)), c = Math.min(a - 1, Math.ceil((r.high - t.pMin) / n)));
        for (var g = 0, l = u; l <= c; l++) {
          var h = t.pMin + (l + 0.5) * n, v = f === 0 ? 1 : 1 - Math.abs(h - p) / f;
          v > 0 && (g += v);
        }
        if (g > 0)
          for (var y = d / g, l = u; l <= c; l++) {
            var b = t.pMin + (l + 0.5) * n, k = f === 0 ? 1 : 1 - Math.abs(b - p) / f;
            k > 0 && (o[l] += k * y);
          }
      }
    }
  }
  for (var m = 0, T = 0, x = 0, I = E[e].close, l = 0; l < a; l++)
    if (!(o[l] <= 0)) {
      m += o[l];
      var h = t.pMin + (l + 0.5) * n;
      T += o[l] * h, h <= I && (x += o[l]);
    }
  if (m <= 0) return null;
  for (var D = 0, A = 0, F = 0, l = 0; l < a; l++)
    if (D += o[l], A === 0 && D >= m * 0.05 && (A = t.pMin + (l + 0.5) * n), D >= m * 0.95) {
      F = t.pMin + (l + 0.5) * n;
      break;
    }
  var B = { dist: o, profit: x / m, avgCost: T / m, p05: A, p95: F, binW: n };
  return Gt.endIdx = e, Gt.result = B, B;
}
function rr(e, t) {
  var a = document.getElementById("klineTooltip");
  if (!E || !E.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = 58, i = Tr(n.width), r = e.clientX - n.left, s = Ie;
  if (r < o || r > o + i) {
    Ie = -1, a.style.display = "none", s !== -1 && Ue(E, -1);
    return;
  }
  var d = E.length - tt, l = Math.max(0, d - be), u = E.slice(l, d);
  if (u.length) {
    var c = i / u.length, p = Math.floor((r - o) / c);
    p = Math.max(0, Math.min(u.length - 1, p)), Ie = p, a.style.display = "block";
    var f = r - 215;
    f < 5 && (f = r + 15);
    var g = e.clientY - n.top - 80;
    if (g < 10 && (g = 10), a.style.left = f + "px", a.style.top = g + "px", p !== s) {
      var h = u[p], v = l + p, y = v > 0 ? E[v - 1].close : h.open, b = h.close - y, k = y > 0 ? (b / y * 100).toFixed(2) : "0.00", m = h.amt || 0, T = Kn(m), x = "";
      if (Ae && h.mainFlow != null) {
        var I = h.mainFlow >= 0 ? "#f04438" : "#12b76a";
        x = '<div>主力净流入: <span style="color:' + I + ';font-weight:700">' + dt(h.mainFlow) + "</span></div>";
      }
      a.innerHTML = "<div>日期: " + h.date + "</div><div>开盘: " + h.open.toFixed(2) + " 收盘: " + h.close.toFixed(2) + "</div><div>最高: " + h.high.toFixed(2) + " 最低: " + h.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (b >= 0 ? "#f04438" : "#12b76a") + '">' + (b >= 0 ? "+" : "") + k + "%</span></div><div>成交额: " + T + "</div>" + x, Ue(E, p);
    }
  }
}
function Ue(e, t) {
  var a = document.getElementById("klineModalCanvas");
  if (!a) return;
  var n = pt(a), o = n.ctx, i = n.w, r = n.h;
  if (o.fillStyle = Tt(a), o.fillRect(0, 0, i, r), !e || !e.length) return;
  var s = e.length - tt, d = Math.max(0, s - be), l = e.slice(d, s), u = Bn(5, e).slice(d, s), c = Bn(10, e).slice(d, s), p = Bn(20, e).slice(d, s), f = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < l.length) {
    var h = l[t].close;
    if (f > 0 && h > 0) {
      var v = (f - h) / h * 100;
      g && (g.style.color = v >= 0 ? "#f04438" : "#12b76a", g.textContent = (v >= 0 ? "+" : "") + v.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var y = document.getElementById("klineFlowHeader"), b = document.getElementById("klineMainFlowVal");
  if (y && (y.style.display = Ae ? "inline" : "none"), Ae && b) {
    var k = t >= 0 && t < l.length ? l[t].mainFlow : l.length ? l[l.length - 1].mainFlow : null;
    k != null ? (b.textContent = dt(k), b.style.color = k >= 0 ? "#f04438" : "#12b76a") : (b.textContent = "-", b.style.color = "#8b93a3");
  }
  var m = 58, T = 25, x = 35, I = fn && pn > 0 && !!Ht, D = I ? 12 : 20, A = 118, F = 0, B = 0;
  I && (F = i - D - A + 6, B = A - 12);
  var H = i - m - D - (I ? A : 0), w = r - T - x, ve = An === "N225" || An === "KS11";
  ve && (Ae = !1);
  for (var K = 1 / 0, S = -1 / 0, ee = 0, de = 0, M = 0; M < l.length; M++)
    if (l[M].low < K && (K = l[M].low), l[M].high > S && (S = l[M].high), l[M].amt > ee && (ee = l[M].amt), Ae && l[M].mainFlow != null) {
      var _e = Math.abs(l[M].mainFlow);
      _e > de && (de = _e);
    }
  K === S && (K -= 1, S += 1);
  var j, U, ge, ie, ce;
  Ae ? (j = w * 0.54, U = w * 0.22, ie = T + j + 6, ge = w * 0.24 - 10, ce = ie + U + 4) : ee > 0 ? (j = w * 0.72, U = 0, ie = 0, ge = w * 0.28, ce = T + j + 4) : (j = w, U = 0, ie = 0, ge = 0, ce = 0);
  var vt = ge > 0 ? ce + ge : T + j;
  function G(De) {
    return T + j - (De - K) / (S - K) * j;
  }
  o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1;
  for (var q = 0; q < 5; q++) {
    var Ke = T + q * j / 4;
    o.beginPath(), o.moveTo(m, Ke), o.lineTo(m + H, Ke), o.stroke();
  }
  o.strokeStyle = "rgba(255,255,255,.16)";
  var Ne = Ae ? ie - 3 : ce - 2;
  o.beginPath(), o.moveTo(0, Ne), o.lineTo(m + H, Ne), o.stroke(), Ae && (o.beginPath(), o.moveTo(0, ce - 2), o.lineTo(m + H, ce - 2), o.stroke());
  for (var oe = H / l.length, V = Math.max(1, oe * 0.72), M = 0; M < l.length; M++) {
    var P = l[M], N = m + M * oe + oe / 2, Ce = P.close >= P.open, Bt = Ce ? "#f04438" : "#12b76a";
    o.strokeStyle = Bt, o.lineWidth = 1.2, o.beginPath(), o.moveTo(N, G(P.high)), o.lineTo(N, G(P.low)), o.stroke();
    var _t = G(P.open), fe = G(P.close);
    o.fillStyle = Bt, o.fillRect(N - V / 2, Math.min(_t, fe), V, Math.max(1, Math.abs(_t - fe)));
  }
  var O = ie + U / 2, Ve = (de > 0 ? de : 1e4) * 1.15;
  function Re(De) {
    return O - De / Ve * (U / 2 * 0.9);
  }
  if (Ae && U > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(m, ie, H, U), o.strokeStyle = "rgba(255,255,255,.28)", o.setLineDash([4, 4]), o.beginPath(), o.moveTo(m, O), o.lineTo(m + H, O), o.stroke(), o.setLineDash([]);
    for (var M = 0; M < l.length; M++) {
      var P = l[M], N = m + M * oe + oe / 2;
      if (P.mainFlow != null) {
        var Fe = Re(P.mainFlow), Wt = P.mainFlow >= 0 ? Fe : O, le = Math.max(1, Math.abs(O - Fe));
        o.fillStyle = P.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - V / 2, Wt, V, le);
      }
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#f04438", o.fillText("+" + dt(Ve).replace("+", ""), m - 4, ie + 10), o.fillStyle = "#ffffff", o.fillText("主力", m - 4, O + 3), o.fillStyle = "#12b76a", o.fillText("-" + dt(Ve).replace("+", ""), m - 4, ie + U - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("净流入", m - 4, ie + 21), o.fillText("净流出", m - 4, ie + U - 14), o.textAlign = "left", o.fillText("0", m + 4, O + 3);
  }
  if (ee > 0 && ge > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(m, ce, H, ge);
    for (var M = 0; M < l.length; M++) {
      var P = l[M], N = m + M * oe + oe / 2, Ce = P.close >= P.open, ae = P.amt / ee * ge * 0.88;
      o.fillStyle = Ce ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - V / 2, ce + ge - ae, V, ae);
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText(Kn(ee), m - 4, ce + 10), o.fillText("0", m - 4, ce + ge - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("成交额", m - 4, ce + 21);
  }
  function gt(De, jt) {
    o.strokeStyle = jt, o.lineWidth = 1.5, o.beginPath();
    for (var nn = !1, J = 0; J < De.length; J++)
      if (De[J] != null) {
        var Me = m + J * oe + oe / 2, wn = G(De[J]);
        nn ? o.lineTo(Me, wn) : (o.moveTo(Me, wn), nn = !0);
      }
    o.stroke();
  }
  gt(u, "#eab308"), gt(c, "#38bdf8"), gt(p, "#a855f7"), o.textAlign = "right", o.fillStyle = "#d1d5db", o.font = "11px sans-serif";
  for (var q = 0; q < 5; q++)
    o.fillText((S - q * (S - K) / 4).toFixed(2), m - 4, T + q * j / 4 + 4);
  o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#d1d5db";
  for (var me = Math.max(1, Math.floor(l.length / 4)), M = 0; M < l.length; M += me)
    o.fillText(l[M].date, m + M * oe + oe / 2, r - x + 14);
  if (I) {
    var Pe = d + (t >= 0 && t < l.length ? t : l.length - 1), Q = bo(Pe);
    if (Q) {
      var Ft = e[Pe].close, Ye = Ht, ye = Ye.bins;
      o.fillStyle = "rgba(255,255,255,.035)", o.fillRect(F, T, B, j);
      for (var Xe = 0, $ = 0; $ < ye; $++)
        Q.dist[$] > Xe && (Xe = Q.dist[$]);
      if (Xe > 0)
        for (var ae = Math.max(1, j * Q.binW / (S - K)), $ = 0; $ < ye; $++) {
          var Oe = Q.dist[$];
          if (!(Oe <= 0)) {
            var mt = Ye.pMin + ($ + 0.5) * Q.binW;
            if (!(mt < K || mt > S)) {
              var C = G(mt), X = Oe / Xe * (B - 4);
              o.fillStyle = mt <= Ft ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", o.fillRect(F + 2, C - ae / 2, X, Math.max(1, ae - 0.5));
            }
          }
        }
      o.strokeStyle = "rgba(250,204,21,.75)", o.lineWidth = 1, o.setLineDash([3, 3]);
      var Te = G(Q.avgCost);
      Te >= T && Te <= T + j && (o.beginPath(), o.moveTo(F, Te), o.lineTo(F + B, Te), o.stroke(), o.textAlign = "right", o.font = "9px sans-serif", o.fillStyle = "#facc15", o.fillText("成本 " + Q.avgCost.toFixed(2), F + B - 2, Te - 3)), o.setLineDash([]), o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText("筹码分布", F + B / 2, T + 13);
      var ze = T + j;
      o.fillStyle = "#d1d5db", o.fillText("获利 " + (Q.profit * 100).toFixed(1) + "%", F + B / 2, ze + 15), o.fillText("成本 " + Q.avgCost.toFixed(2), F + B / 2, ze + 30), o.font = "9px sans-serif", o.fillText("90%[" + Q.p05.toFixed(2) + "~" + Q.p95.toFixed(2) + "]", F + B / 2, ze + 44);
    }
  }
  var et = (I ? F + B : i - 10) - 59, tn = T + j + 58;
  o.textAlign = "center", o.font = "9px sans-serif";
  function pe(De, jt) {
    tn <= r - 6 && (o.fillStyle = jt, o.fillText(De, et, tn)), tn += 13;
  }
  if (wt > 0 && pe("总市值 " + (wt < 1e4 ? wt.toFixed(0) + "亿" : (wt / 1e4).toFixed(2) + "万亿"), "#ffffff"), at > 0 && pe("流通市值 " + (at < 1e4 ? at.toFixed(0) + "亿" : (at / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < l.length) {
    var P = l[t], N = m + t * oe + oe / 2, Je = G(P.close);
    o.strokeStyle = "rgba(255,255,255,0.75)", o.lineWidth = 1, o.setLineDash([4, 4]), o.beginPath(), o.moveTo(N, T), o.lineTo(N, vt), o.stroke(), o.beginPath(), o.moveTo(m, Je), o.lineTo(I ? F + B : i - D, Je), o.stroke(), o.setLineDash([]);
    var We = P.close >= P.open ? "#f04438" : "#12b76a";
    if (o.fillStyle = We, o.beginPath(), o.arc(N, Je, 4.5, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 2, o.beginPath(), o.arc(N, Je, 4.5, 0, Math.PI * 2), o.stroke(), Ae && U > 0 && P.mainFlow != null) {
      var Fe = Re(P.mainFlow);
      o.fillStyle = "#facc15", o.beginPath(), o.arc(N, Fe, 4, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 1.5, o.beginPath(), o.arc(N, Fe, 4, 0, Math.PI * 2), o.stroke();
    }
  }
}
function ma(e, t) {
  t && t.stopPropagation();
  var a = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), n = a.indexOf(e);
  n >= 0 ? a.splice(n, 1) : a.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(a)), Ge();
}
function ya() {
  var e = document.getElementById("addStockInput").value, t = Vt(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (ut().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var a = Rt(["watchlistAdd", "watchlistAddStock"]);
  if (!a) {
    alert(qt);
    return;
  }
  Promise.resolve(a.call(he.api, t, void 0, Y ? Qt(Y) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Ot();
  }).catch(function(n) {
    alert("添加失败: " + (n && n.message || n));
  });
}
var Tn = !1;
function or() {
  R.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + sr() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', vn()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function xn() {
  if (!Tn) {
    Tn = !0;
    var e = ut();
    jr(), Wr(e).then(function(t) {
      if (Tn = !1, un(), !t.length) {
        or();
        return;
      }
      var a = {};
      t.forEach(function(n) {
        a[n._fc] = n;
      }), R = [], e.forEach(function(n) {
        var o = a[n];
        o && R.push(o);
      }), hr(), Ge(), Mo(), document.getElementById("stockCount").textContent = R.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + sr() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', vn(), qr(R).then(function() {
        Ge();
      });
    }).catch(function() {
      Tn = !1, un(), or();
    });
  }
}
var on = "", Pt = null, _n = !1, ar = !1, Fn = "";
function xa() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Lr(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Hr() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Fn === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function ba(e, t) {
  var a = document.getElementById("newsModal");
  a || (a = document.createElement("div"), a.id = "newsModal", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, It(a), a.onclick = function(i) {
    i.target === a && wo();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", on = e, Pt = null, _n = !1, ar = !1, Fn = "", a.style.display = "flex", Et(a), Ct();
  var n = xa();
  if (Lr(e) && n)
    Fn = "fuyao", Hr(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": n } }).then(function(i) {
      return i.json();
    }).then(function(i) {
      if (on !== e) return;
      var r = i && i.code === 0 && i.data || null, s = r && r.items || [];
      function d(l) {
        return ("0" + l).slice(-2);
      }
      Pt = s.map(function(l) {
        var u = l.publish_time_ms ? new Date(l.publish_time_ms) : null, c = u ? u.getFullYear() + "-" + d(u.getMonth() + 1) + "-" + d(u.getDate()) + " " + d(u.getHours()) + ":" + d(u.getMinutes()) : "";
        return {
          title: l.title || "",
          url: l.jump_url || "",
          date: c,
          source: l.source || "",
          type: l.type === 100 ? "公告" : l.type === 2 ? "研报" : "新闻"
        };
      }), Ct();
    }).catch(function() {
      on === e && (Pt = [], _n = !0, Ct());
    });
  else if (Lr(e))
    ar = !0, Ct();
  else {
    Fn = "em", Hr();
    var o = ht();
    fetch(o + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(i) {
      return i.json();
    }).then(function(i) {
      on === e && (Pt = i && i.items || [], Ct());
    }).catch(function() {
      on === e && (Pt = [], _n = !0, Ct());
    });
  }
}
function Ct() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", ar) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Pt === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (_n) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Pt;
  if (!t.length) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">暂无相关资讯</div>';
    return;
  }
  var a = [], n = {};
  t.forEach(function(h) {
    var v = (h.date || "").split(" ")[0] || "--";
    n[v] || (n[v] = [], a.push(v)), n[v].push(h);
  });
  var o = ["日", "一", "二", "三", "四", "五", "六"];
  function i(h, v) {
    var y = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + h + " 12:00:00"), b = isNaN(y) ? "" : " 周" + o[y.getDay()];
    return Ee(h) + b + ' <span style="color:var(--muted);font-weight:400">' + v + "条</span>";
  }
  function r(h) {
    var v = h.type === "公告", y = h.type === "研报", b = v ? "background:rgba(56,189,248,.15);color:#38bdf8" : y ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", k = (h.date || "").split(" ")[1] || "", m = h.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Ee(h.source) + "</span>" : "", T = h.url ? '<a href="' + Ee(h.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Ee(h.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Ee(h.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + b + '">' + (v ? "公告" : y ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Ee(k) + "</span>" + m + "</div>" + T + "</div>";
  }
  var s = document.getElementById("newsModal"), d = s.firstElementChild;
  d.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var l = Math.ceil(t.length / 2) || 1, u = [];
  a.forEach(function(h) {
    for (var v = n[h], y = Math.max(1, Math.min(v.length, l)), b = 0; b < v.length; b += y) {
      var k = v.slice(b, b + y);
      u.push({ day: h, items: k, cnt: k.length });
    }
  });
  var c = [[], []], p = 0;
  u.forEach(function(h) {
    var v = p >= l ? 1 : 0;
    c[v].push(h), p += h.cnt;
  });
  function f(h) {
    return h.map(function(v) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + i(v.day, v.cnt) + "</div>" + v.items.map(r).join("");
    }).join("");
  }
  function g(h, v) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (v ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + h + "</div>";
  }
  e.innerHTML = g(f(c[0]), !1) + g(f(c[1]), !0);
}
function wo() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function ko() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function So() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function jn() {
  var e = Object.keys(Kt()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var a = document.getElementById("alertBtn");
  a && a.classList.toggle("on", e > 0);
}
function wa(e, t, a) {
  var n = Kt(), o = parseFloat(a);
  n[e] || (n[e] = {}), isNaN(o) || o <= 0 ? delete n[e][t] : n[e][t] = o, !n[e].hi && !n[e].lo && delete n[e], lr(n), So();
}
function ka(e) {
  var t = Kt();
  delete t[e], lr(t), Mr();
}
function Sa() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', It(e), e.onclick = function(t) {
    t.target === e && To();
  }), Mr(), e.style.display = "flex", Et(e);
}
function To() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Mr() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Kt(), a = ut(), n = {};
    R.forEach(function(r) {
      n[r._fc] = r.name || r.symbol;
    });
    var o = a.slice();
    if (Object.keys(t).forEach(function(r) {
      o.indexOf(r) < 0 && o.push(r);
    }), !o.length) {
      e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">先添加自选股</div>';
      return;
    }
    var i = '<div style="display:flex;align-items:center;gap:6px;padding:4px 2px;border-bottom:1px solid var(--border-soft);color:var(--muted);font-size:11px"><span style="flex:1;min-width:0">股票 / 现价</span><span style="width:86px">上限价</span><span style="width:86px">下限价</span><span style="width:24px"></span></div>';
    o.forEach(function(r) {
      for (var s = t[r] || {}, d = null, l = 0; l < R.length; l++)
        if (R[l]._fc === r) {
          d = R[l];
          break;
        }
      var u = d && d.price ? d.price.toFixed(2) : "--", c = Ee(n[r] || r);
      i += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c + ' <span style="color:var(--muted);font-size:10px">' + Ee(r) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + u + '</b></span><input type="number" step="any" value="' + (s.hi || "") + `" placeholder="上限" onchange="setAlert('` + lt(r) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (s.hi && d && d.price >= s.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (s.lo || "") + `" placeholder="下限" onchange="setAlert('` + lt(r) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (s.lo && d && d.price <= s.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + lt(r) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = i;
  }
}
function Mo() {
  var e = Kt();
  if (Object.keys(e).length) {
    var t = ko(), a = [];
    R.forEach(function(n) {
      var o = e[n._fc];
      !o || !n.price || (o.hi && n.price >= o.hi ? t[n._fc] !== "hi" && (t[n._fc] = "hi", a.push(n._fc + " 触及上限 " + o.hi + "（现价 " + n.price + "）")) : t[n._fc] === "hi" && n.price < o.hi && delete t[n._fc], o.lo && n.price <= o.lo ? t[n._fc] !== "lo" && (t[n._fc] = "lo", a.push(n._fc + " 跌破下限 " + o.lo + "（现价 " + n.price + "）")) : t[n._fc] === "lo" && n.price > o.lo && delete t[n._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), a.length && Eo(a);
  }
}
var Kr = null;
function Eo(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(a) {
    return Ee(a);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(Kr), Kr = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(a) {
    try {
      new Notification("到价提醒", { body: a });
    } catch {
    }
  });
}
jn();
Zt();
var nt = null;
function un() {
  if (nt && clearTimeout(nt), bn()) {
    nt = setTimeout(un, 2e3);
    return;
  }
  if (!Be()) {
    nt = setTimeout(un, 6e4);
    return;
  }
  nt = setTimeout(function() {
    xn();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var he = null, W = null;
function It(e) {
  (W || document.body).appendChild(e);
}
function Rt(e) {
  for (var t = he && he.api || {}, a = 0; a < e.length; a++)
    if (typeof t[e[a]] == "function") return t[e[a]];
  return null;
}
function Io() {
  var e = he && he.api || {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), a = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, a]).then(function(n) {
    var o = n[0] && n[0].groups || [], i = n[1] || {}, r = i.symbols || i.list || [];
    Zn = {};
    var s = [], d = {};
    o.forEach(function(f) {
      !f || !f.name || (Zn[f.name] = f.id, d[f.name] = { name: f.name, codes: [] }, s.push(d[f.name]));
    });
    function l(f) {
      return String(typeof f == "string" ? f : f && (f.symbol || f.code) || "").toUpperCase();
    }
    function u(f) {
      if (f && typeof f == "object") {
        if (Array.isArray(f.group_ids)) return f.group_ids.map(function(g) {
          return String(g);
        });
        if (f.group_id != null) return [String(f.group_id)];
        if (f.groupId != null) return [String(f.groupId)];
        if (f.group != null) return [String(f.group)];
      }
      return [];
    }
    var c = {};
    o.forEach(function(f) {
      f && f.id != null && (c[String(f.id)] = d[f.name]);
    });
    var p = [];
    r.forEach(function(f) {
      var g = l(f);
      !g || p.indexOf(g) >= 0 || (p.push(g), u(f).forEach(function(h) {
        var v = c[h];
        v && v.codes.indexOf(g) < 0 && v.codes.push(g);
      }));
    }), p.length && (ln = p), it = s, Y && !Mt(Y) && (Y = null);
  });
}
function Ot() {
  return Io().then(function() {
    yn(), Ge();
  });
}
function Nr() {
  st(), Lt() && On();
}
var Mn = null;
function Ta() {
  if (Mn) return Mn;
  var e = {}, t = {}, a = !1;
  try {
    for (var n = 0; n < document.styleSheets.length; n++) {
      var o = null;
      try {
        o = document.styleSheets[n].cssRules;
      } catch {
        continue;
      }
      if (o)
        for (var i = 0; i < o.length; i++) {
          var r = o[i];
          if (!(!r.selectorText || !r.style)) {
            var s = r.selectorText, d = s === "html.dark" || s === ".dark" || s === "html.dark:root", l = s === ":root" || s === "html" || s === ":root:root" || s === "html:root";
            if (!(!d && !l))
              for (var u = 0; u < r.style.length; u++) {
                var c = r.style[u];
                c.charCodeAt(0) !== 45 || c.charCodeAt(1) !== 45 || (d ? (t[c] = r.style.getPropertyValue(c).trim(), a = !0) : e[c] = r.style.getPropertyValue(c).trim());
              }
          }
        }
    }
  } catch {
  }
  return a && (Mn = { light: e, dark: t }), Mn;
}
function Ma() {
  if (W) {
    var e = Ta(), t = e ? wr() === "light" ? e.light : e.dark : null, a = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var n = 0; n < a.length; n++) {
        var o = t[a[n][0]];
        o && W.style.setProperty(a[n][1], "hsl(" + o + ")");
      }
      t["--fg-primary"] && W.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && W.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var i = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], r = 0; r < i.length; r++) W.style.removeProperty(i[r]);
  }
}
var Xt = null;
function Ea(e) {
  Bo();
  var t = function() {
    Xt = null;
    var a = document.getElementById("klineModal");
    !a || a.style.display !== "flex" || bn() || e !== An || (br(e), Xt = setTimeout(t, Be() ? 6e5 : 36e5));
  };
  Xt = setTimeout(t, Be() ? 6e5 : 36e5);
}
function Bo() {
  Xt && (clearTimeout(Xt), Xt = null);
}
function bn() {
  if (!W) return !0;
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    return W.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
function Ia(e, t) {
  W = e, he = t || null;
  var a = e.id;
  e.id = "wl-root", e.innerHTML = Po;
  try {
    var n = getComputedStyle(document.body).fontFamily;
    n && (e.style.fontFamily = n);
  } catch {
  }
  try {
    if (!document.getElementById("wl-page-style"))
      if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype && document.adoptedStyleSheets) {
        var o = new CSSStyleSheet();
        o.__wlSheet = !0, o.replaceSync(Vn), document.adoptedStyleSheets = document.adoptedStyleSheets.concat([o]), document.head.appendChild(Object.assign(document.createElement("style"), { id: "wl-page-style", textContent: "" }));
      } else {
        var i = document.createElement("style");
        i.id = "wl-page-style", i.textContent = Vn, document.head.appendChild(i);
      }
  } catch {
    var r = document.createElement("style");
    r.id = "wl-page-style", r.textContent = Vn, document.head.appendChild(r);
  }
  window.addEventListener("resize", Nr);
  var s = null, d = null;
  try {
    window.MutationObserver && (d = new MutationObserver(function() {
      en() === "auto" && Zt();
    }), d.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }));
  } catch {
  }
  try {
    window.ResizeObserver && e.parentElement && (s = new ResizeObserver(function() {
      st();
    }), s.observe(e.parentElement));
  } catch {
  }
  return Rr.forEach(function(l) {
    window[l[0]] = l[1];
  }), Zt(), vn(), Lt(), st(), Io().then(function() {
    Lt(), st(), xn(), jn();
  }), function() {
    if (window.removeEventListener("resize", Nr), s)
      try {
        s.disconnect();
      } catch {
      }
    if (d)
      try {
        d.disconnect();
      } catch {
      }
    nt && clearTimeout(nt), ke && clearInterval(ke), Se && clearInterval(Se), ["sparkModal", "modal5d", "klineModal", "alertModal"].forEach(function(c) {
      var p = document.getElementById(c);
      p && p.remove();
    }), Rr.forEach(function(c) {
      try {
        delete window[c[0]];
      } catch {
        window[c[0]] = void 0;
      }
    });
    var u = document.getElementById("wl-page-style");
    u && u.remove();
    try {
      document.adoptedStyleSheets && (document.adoptedStyleSheets = document.adoptedStyleSheets.filter(function(c) {
        return c.__wlSheet !== !0;
      }));
    } catch {
    }
    a ? e.id = a : e.removeAttribute("id"), e.innerHTML = "", W = null, he = null;
  };
}
var Rr = [
  ["getPriceAlerts", Kt],
  ["saveAlerts", lr],
  ["exportWatchlist", Do],
  ["importWatchlistFile", Ao],
  ["dataDateStr", sr],
  ["updTradeStatus", vn],
  ["isTradingTime", Be],
  ["isIndexCode", Nt],
  ["isNoFlow", St],
  ["isEtfCode", dr],
  ["formatMoneyUnit", Kn],
  ["saveSessionItem", kt],
  ["getSessionItem", Nn],
  ["themeCardBg", Tt],
  ["setupHdCanvas", pt],
  ["getList", ut],
  ["saveList", Ko],
  ["normalizeCode", Vt],
  ["boardTagHtml", cr],
  ["toTQ", $t],
  ["parseQuoteText", Rn],
  ["fetchQuotes", Wr],
  ["fetchMarketIndices", jr],
  ["renderIndexBubbles", Xn],
  ["openIndexModal", No],
  ["emJsonp", gn],
  ["parseTxMinuteResp", Jn],
  ["fetchIntraday", fr],
  ["fetch5DayTrends", Ur],
  ["fetchEastmoney5DayTrends", Gr],
  ["fetchIntradayFundFlow", pr],
  ["fetchRemoteIntradayFundFlow", Vr],
  ["fetchDailyFundFlow", Yr],
  ["fetchRemoteDailyFundFlow", Xr],
  ["fetchEMIndexKline", Jr],
  ["fetchEMStockKline", ur],
  ["fetchKlineProxy", Zr],
  ["fetchKline", mn],
  ["enrichMultiDayData", qr],
  ["toggleDir", Oo],
  ["renderToggles", hr],
  ["toggleCol", Wo],
  ["toggleColDD", jo],
  ["closeColDD", Cn],
  ["fmt", $r],
  ["getDir", Qr],
  ["sortedData", eo],
  ["buildGridCSS", to],
  ["render", Ge],
  ["doSort", Uo],
  ["loadGroups", Go],
  ["saveGroups", Vo],
  ["tspGroupWrites", vr],
  ["tspGroupId", Qt],
  ["escHtml", Ee],
  ["escJs", lt],
  ["groupByName", Mt],
  ["renderGroupBar", yn],
  ["updateTableH", st],
  ["selectGroup", no],
  ["createGroup", Yo],
  ["renameGroup", Xo],
  ["deleteGroup", Jo],
  ["openBatchAddDialog", Zo],
  ["closeBatchAdd", Pn],
  ["batchToggleAll", qo],
  ["batchUpdateCount", ro],
  ["batchAddConfirm", $o],
  ["loadSpark", oo],
  ["drawSpark", ao],
  ["loadKlineThumb", gr],
  ["drawKlineThumb", Qn],
  ["formatFlowMoney", dt],
  ["toggleFlowLine", ea],
  ["updateHeaderFlowValues", Jt],
  ["getMinuteIndex", zn],
  ["refreshSparkData", Dn],
  ["retrySparkFlow", ta],
  ["bringModalFront", Et],
  ["openSparkModal", yr],
  ["closeSparkModal", io],
  ["onSparkHover", lo],
  ["drawBigSpark", Qe],
  ["toggle5dVolume", na],
  ["update5dVolBtn", xr],
  ["refresh5DayData", tr],
  ["open5DayModal", ra],
  ["parseAndPrepare5DayData", so],
  ["close5DayModal", co],
  ["on5DayHover", En],
  ["draw5DayChart", $e],
  ["syncKlineBtnState", In],
  ["openKlineModal", oa],
  ["loadKlineData", br],
  ["closeKlineModal", fo],
  ["loadKlineBoards", po],
  ["loadKlineEvents", aa],
  ["openSettingsModal", ia],
  ["closeSettingsModal", la],
  ["saveProxyBase", sa],
  ["saveFuyaoKey", da],
  ["applyAutoScale", Lt],
  ["toggleAutoScale", ca],
  ["getThemeMode", en],
  ["resolvedTheme", wr],
  ["applyTheme", Zt],
  ["setThemeMode", ho],
  ["cycleTheme", fa],
  ["redrawForScaleChange", On],
  ["toggleWatch", pa],
  ["removeSparkUnderlay", kr],
  ["sparkFreezeUnderlay", go],
  ["closeEtfHoldPop", Wn],
  ["sparkNameClick", ha],
  ["ehSortBy", va],
  ["ehArrow", Ut],
  ["ehHeaderHtml", mo],
  ["renderEtfHoldRows", Yt],
  ["applyEtfQuotes", yo],
  ["openEtfHoldPop", Sr],
  ["setKlineZoom", ga],
  ["calcMA", Bn],
  ["klineCandleAreaW", Tr],
  ["initChipDist", xo],
  ["computeChipDist", bo],
  ["onKlineHover", rr],
  ["drawKlineChart", Ue],
  ["togglePin", ma],
  ["addStock", ya],
  ["showFetchError", or],
  ["loadData", xn],
  ["openNewsModal", ba],
  ["renderNewsBody", Ct],
  ["closeNewsModal", wo],
  ["getAlertFired", ko],
  ["requestNotifyPermission", So],
  ["updateAlertBadge", jn],
  ["setAlert", wa],
  ["removeAlert", ka],
  ["openAlertModal", Sa],
  ["closeAlertModal", To],
  ["renderAlertRows", Mr],
  ["checkPriceAlerts", Mo],
  ["fireAlertBanner", Eo],
  ["scheduleNextRefresh", un]
];
const Ba = {
  id: "tickflow.watchlist",
  apiVersion: 1,
  routes: [
    {
      id: "watchlist",
      path: "/watchlist-quotes",
      mount: (e) => Ia(e, Co)
    }
  ],
  navigation: [
    { id: "watchlist", routeId: "watchlist", label: "自选股行情", icon: "Star" }
  ]
};
export {
  Ba as default
};
