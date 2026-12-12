const qo = window.__TSP_EXT__, ar = `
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
body>#alertBanner{display:none;position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(234,179,8,.96);color:#141925;border-radius:10px;padding:10px 16px;font-size:.8em;font-weight:700;box-shadow:0 10px 40px rgba(0,0,0,.5);cursor:pointer;max-width:90vw}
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
`, Yo = `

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
var Xn = "https://qt.gtimg.cn/q=", ir = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Jo = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Zo = "b2884a393a59ad64002292a3e90d46a5", sr = {}, F = {}, Lt = localStorage.getItem("show5dVolume") !== "false", xr = "priceAlerts";
function qn() {
  try {
    var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
    return Array.isArray(e) ? e : [];
  } catch {
    return [];
  }
}
function jt() {
  try {
    var e = JSON.parse(localStorage.getItem(xr) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function br(e) {
  if (localStorage.setItem(xr, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  nr();
}
function $o() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: wt(),
    groups: vt,
    pins: qn(),
    alerts: jt()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), o = document.createElement("a");
  o.href = URL.createObjectURL(t), o.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", o.click(), setTimeout(function() {
    URL.revokeObjectURL(o.href);
  }, 1e3);
  var n = document.getElementById("backupStatus");
  n && (n.textContent = "已导出 " + e.list.length + " 只自选股", n.style.color = "#12b76a");
}
function Qo(e) {
  var t = e.files && e.files[0];
  if (t) {
    var o = new FileReader();
    o.onload = function() {
      var n = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(o.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        mn = l.list.slice(), Array.isArray(l.groups) && (vt = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(xr, JSON.stringify(l.alerts)), q = null, localStorage.removeItem("wlCurrentGroup");
        var i = qt(["watchlistSet"]);
        i && Promise.resolve(i.call(xe.api, {
          symbols: mn.map(function(r) {
            return { symbol: r };
          }),
          groups: vt.map(function(r, d) {
            return { id: cn(r.name) || "imp" + d, name: r.name };
          })
        })).then(function() {
          return Yt();
        }), In(), n && (n.textContent = "已导入 " + l.list.length + " 只自选股" + (i ? "" : "(宿主未开放写入, 仅本次会话生效)"), n.style.color = "#12b76a");
      } catch (r) {
        n && (n.textContent = "导入失败: " + (r.message || r), n.style.color = "#f04438");
      }
      e.value = "";
    }, o.readAsText(t);
  }
}
function Yn() {
  var e = /* @__PURE__ */ new Date(), t = e.getDay(), o = e.getHours() * 60 + e.getMinutes();
  if (t === 0 || t === 6 || o < 555)
    do
      e.setDate(e.getDate() - 1);
    while (e.getDay() === 0 || e.getDay() === 6);
  var n = function(l) {
    return ("0" + l).slice(-2);
  };
  return e.getFullYear() + "-" + n(e.getMonth() + 1) + "-" + n(e.getDate());
}
function Tn() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = ye();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function ye(e) {
  var t = /* @__PURE__ */ new Date(), o = t.getDay();
  if (o === 0 || o === 6) return !1;
  var n = t.getHours() * 60 + t.getMinutes();
  if (/\.US$/.test(e || "")) {
    var l = t.getFullYear(), i = new Date(l, 2, 1), r = new Date(l, 10, 1), d = new Date(l, 2, 1 + (7 - i.getDay()) % 7 + 7), a = new Date(l, 10, 1 + (7 - r.getDay()) % 7);
    return t >= d && t < a ? n >= 1290 || n <= 240 : n >= 1350 || n <= 300;
  }
  if (e === "N225")
    return n >= 480 && n <= 630 || n >= 690 && n <= 870;
  if (e === "KS11")
    return n >= 480 && n <= 870;
  var c = e ? e.indexOf(".HK") >= 0 || e.toLowerCase().startsWith("hk") : !1;
  return c ? n >= 540 && n <= 720 || n >= 780 && n <= 970 : e ? n >= 555 && n <= 690 || n >= 780 && n <= 900 : n >= 480 && n <= 975;
}
var ea = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Gt(e) {
  return e ? ea.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function Ft(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Gt(e) : !0;
}
function wr(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Jn(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function Nt(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Zn(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var o = JSON.parse(t);
    return o ? o.data : null;
  } catch {
    return null;
  }
}
var gn = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function pt(e, t, o) {
  try {
    var n = o && o.closest && o.closest("#wl-root") || document.getElementById("wl-root") || W, l = n ? getComputedStyle(n).getPropertyValue(e).trim() : "";
    return l || t;
  } catch {
    return t;
  }
}
function at(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, o = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return o || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function bt(e) {
  var t = e.getBoundingClientRect(), o = window.devicePixelRatio || 1, n = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(n * o), e.height = Math.round(l * o);
  var i = e.getContext("2d");
  return i.resetTransform && i.resetTransform(), i.scale(o, o), { ctx: i, w: n, h: l, dpr: o };
}
var ta = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], mn = ta.slice(), sn = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function wt() {
  return mn;
}
function na(e) {
  mn = e.slice();
}
function nn(e) {
  if (e = String(e || "").trim().toUpperCase(), e.indexOf(".HK") >= 0 || e.startsWith("HK") || e.length <= 5 && /^\d+$/.test(e)) {
    var t = e.replace(/[^\d]/g, "");
    if (t.length > 0 && t.length <= 5)
      return ("00000" + t).slice(-5) + ".HK";
  }
  var o = e.match(/(\d{6})(?:\.(SH|SZ|BJ))?$/);
  if (o) {
    var n = o[1], l = o[2];
    if (!l) {
      var i = n.charAt(0);
      l = i === "6" || i === "9" || i === "5" ? "SH" : i === "8" || i === "4" ? "BJ" : "SZ";
    }
    return n + "." + l;
  }
  var r = e.match(/^([A-Z]{1,5})(?:\.(?:OQ|N|A|US))?$/);
  return r ? r[1] + ".US" : "";
}
function kr(e, t) {
  var o = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(o) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(o) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function dn(e, t) {
  var o = String(e).split("."), n = o[0], l = o[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + n : "hk" + n : l === "US" ? "us" + n : l === "BJ" ? "bj" + n : l === "SH" ? "sh" + n : l === "SZ" ? "sz" + n : e;
}
function $n(e) {
  for (var t = [], o = /v_(\w+)="([^"]*)"/g, n; (n = o.exec(e)) !== null; ) {
    var l = n[1], i = n[2].split("~");
    if (!(i.length < 35 || !i[1])) {
      var r = i[2] || "";
      if (r) {
        var d = l.startsWith("us"), a = l.startsWith("hk") || l.startsWith("r_hk") || !d && r.length === 5, c = d ? r.split(".")[0] + ".US" : r + (a ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        d && (sr[c] = r);
        var s = +i[3] || 0, u = +i[4] || 0, p = s > 0 && u > 0 ? +(s - u).toFixed(3) : +i[31] || 0, f = s > 0 && u > 0 ? +((s - u) / u * 100).toFixed(2) : +i[32] || 0, g = parseFloat(i[45]) || 0, v = parseFloat(i[44]) || 0;
        g === 0 && (g = v);
        var h = +i[37] || 0, y = a || d ? h / 1e4 : h, m = +i[38] || 0, x = v || g;
        m === 0 && y > 0 && x > 0 && (m = +(y / (x * 100)).toFixed(2)), t.push({
          _fc: c,
          symbol: r,
          name: i[1],
          price: s,
          last_close: u,
          open: +i[5] || 0,
          change_amt: p,
          change_pct: f,
          high: +i[33] || 0,
          low: +i[34] || 0,
          volume: +i[36] || 0,
          amount_wan: y,
          turnover_pct: m,
          pe_ttm: +i[39] || 0,
          amplitude_pct: +i[43] || 0,
          mcap_yi: g,
          float_mcap_yi: v,
          float_ratio: g > 0 ? +(v / g * 100).toFixed(2) : 0,
          pb: d ? +i[41] || 0 : +i[46] || 0,
          vol_ratio: a || d ? null : +i[49] || 0,
          pe_static: +i[52] || 0,
          pe_dynamic: +i[53] || 0,
          ytd_change: a || d ? null : +i[62] || 0,
          change_5d: a || d ? null : +i[63] || 0,
          change_20d: a || d ? null : +i[70] || 0,
          change_60d: a || d ? null : +i[71] || 0,
          change_120d: null,
          dividend_yield: d ? +i[47] || 0 : +i[64] || 0,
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
function oo(e) {
  for (var t = [], o = 0; o < e.length; o += 50)
    t.push(e.slice(o, o + 50).map(function(n) {
      return dn(n, !0);
    }).join(","));
  return Promise.all(t.map(function(n) {
    var l = typeof AbortController < "u" ? new AbortController() : null, i = l ? setTimeout(function() {
      try {
        l.abort();
      } catch {
      }
    }, 8e3) : null;
    return fetch(Xn + n + "&_=" + Date.now(), { cache: "no-cache", signal: l ? l.signal : void 0 }).then(function(r) {
      return i && clearTimeout(i), r.arrayBuffer();
    }, function(r) {
      throw i && clearTimeout(i), r;
    }).then(function(r) {
      try {
        return new TextDecoder("gbk").decode(r);
      } catch {
        return new TextDecoder("utf-8").decode(r);
      }
    }).then($n);
  })).then(function(n) {
    return [].concat.apply([], n);
  });
}
function ao() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Xn + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
    return t.arrayBuffer();
  }).then(function(t) {
    try {
      return new TextDecoder("gbk").decode(t);
    } catch {
      return new TextDecoder("utf-8").decode(t);
    }
  }).then(function(t) {
    for (var o = {}, n = /v_(\w+)="([^"]*)"/g, l; (l = n.exec(t)) !== null; )
      o[l[1]] = l[2];
    gn.forEach(function(i) {
      if (i.type === "cn") {
        var r = o[i.id] || (i.altId ? o[i.altId] : "");
        if (r) {
          var d = r.split("~");
          if (d.length >= 33) {
            var a = +d[3] || 0, c = +d[4] || 0;
            i.price = a, i.last_close = c, i.change_pct = a > 0 && c > 0 ? +((a - c) / c * 100).toFixed(2) : +d[32] || 0;
          }
        }
      } else if (i.id === "gzN225") {
        var r = o.gzN225;
        if (r) {
          var d = r.split("~");
          if (d.length >= 6) {
            i.price = +d[3] || 0, i.change_pct = +d[5] || 0;
            var s = +d[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - s).toFixed(2) : 0;
          }
        }
      } else if (i.id === "gzKS11") {
        var r = o.gzKS11 || o.gzKOSPI;
        if (r) {
          var d = r.split("~");
          if (d.length >= 6) {
            i.price = +d[3] || 0, i.change_pct = +d[5] || 0;
            var s = +d[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - s).toFixed(2) : 0;
          }
        }
      }
    }), dr();
  }).catch(function() {
    dr();
  });
}
function dr() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    gn.forEach(function(o) {
      var n = o.change_pct > 0 ? "up" : o.change_pct < 0 ? "down" : "flat", l = o.change_pct > 0 ? "+" : "", i = o.code === "000001.SH" && o.price ? o.price.toFixed(2) : "", r = o.change_pct != null && !isNaN(o.change_pct) ? l + o.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + n + `" onclick="openIndexModal('` + o.code + `')" title="` + o.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + o.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + o.code + "', '" + o.name + `')" style="cursor:pointer">` + o.shortName + '</span><span class="ib-val">' + i + '</span><span class="ib-pct" title="' + o.name + ' · 点击查看分时图">' + r + "</span></div>";
    }), e.innerHTML = t;
  }
}
function ra(e) {
  for (var t = null, o = 0; o < gn.length; o++)
    if (gn[o].code === e) {
      t = gn[o];
      break;
    }
  t && Dr(t.code, t.name, t.last_close || 0);
}
function Vt() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("wl.proxyBase") || localStorage.getItem("moneyflow.api");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Ur = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function io(e, t, o, n) {
  var l = 0;
  function i() {
    if (l >= Ur.length) {
      n(null);
      return;
    }
    var r = Ur[l++], d = !1, a = null, c = document.createElement("script");
    c.id = t, c.referrerPolicy = "no-referrer";
    function s() {
      if (d) return !0;
      d = !0, clearTimeout(a);
      var u = document.getElementById(t);
      return u && u.remove(), delete window[t], !1;
    }
    a = setTimeout(function() {
      s() || i();
    }, o || 4e3), window[t] = function(u) {
      s() || n(u);
    }, c.onerror = function() {
      s() || i();
    }, c.src = r + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(c);
  }
  i();
}
function cr(e, t) {
  if (!e || e.code !== 0) return null;
  for (var o = (e.data || {})[t] || {}, n = (o.data || {}).data || [], l = [], i = [], r = [], d = [], a = 0, c = 0; c < n.length; c++) {
    var s = n[c].split(" ");
    if (!(s.length < 4)) {
      d.push(s[0]), l.push(+s[1]);
      var u = +s[2] || 0, p = +s[3] || 0;
      r.push(u), i.push(Math.max(0, p - a)), a = p;
    }
  }
  var f = (o.qt || {})[t] || [];
  return {
    prices: l,
    amounts: i,
    cumVols: r,
    rawTimes: d,
    last_close: f.length > 4 && +f[4] || 0,
    turnover_pct: f.length > 38 && +f[38] || 0
  };
}
function jr(e) {
  return fetch(Vt() + "/minute?code=" + encodeURIComponent(e) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
    return t.ok ? t.json() : null;
  }).then(function(t) {
    for (var o = t && t.rows || [], n = [], l = 0; l < o.length; l++) {
      var i = String(o[l]).split(/\s+/).filter(function(u) {
        return u;
      });
      i.length < 2 || n.push({ t: i[0], price: +i[1] || 0, v: i.length > 2 && +i[2] || 0, a: i.length > 3 && +i[3] || 0 });
    }
    if (n.length < 2) return null;
    function r(u) {
      var p = u.length;
      if (p < 8) return !1;
      for (var f = 0, g = 0, v = 1; v < p; v++)
        u[v] >= u[v - 1] && f++;
      for (v = 0; v < p; v++)
        u[v] > 0 && g++;
      return g >= p * 0.6 && f >= (p - 1) * 0.9 && u[p - 1] > u[0] * 3;
    }
    var d = r(n.map(function(u) {
      return u.v;
    })), a = r(n.map(function(u) {
      return u.a;
    }));
    if (d) for (var c = n.length - 1; c > 0; c--) n[c].v = Math.max(0, n[c].v - n[c - 1].v);
    if (a) for (c = n.length - 1; c > 0; c--) n[c].a = Math.max(0, n[c].a - n[c - 1].a);
    var s = { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: t && t.lastClose || 0, turnover_pct: 0 };
    for (l = 0; l < n.length; l++)
      s.rawTimes.push(n[l].t), s.prices.push(n[l].price), s.cumVols.push(n[l].v), s.amounts.push(n[l].a);
    return s;
  }).catch(function() {
    return null;
  });
}
function Sr(e, t) {
  if ($t[e] && Date.now() < $t[e]) return Promise.resolve({ prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 });
  var o = F[e];
  if (o && o.prices && o.prices.length > 0 && o.priceTs && (!ye(e) || Date.now() - o.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(o);
  if (e === "N225" || e === "KS11") {
    let a = function() {
      return jr(n).then(function(c) {
        return c && c.prices.length && (F[e] = Object.assign({}, c, { priceTs: Date.now() })), c;
      });
    };
    var n = "gz" + e;
    return fetch(ir + n + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var s = c && c.code === 0 && c.data ? c.data[n] || {} : {}, u = (s.data || {}).data || [], p = [], f = [], g = [], v = [], h = 0, y = 0; y < u.length; y++) {
        var m = u[y].split(" ");
        if (!(m.length < 4)) {
          v.push(m[0]), p.push(+m[1]);
          var x = +m[2] || 0, S = +m[3] || 0;
          g.push(x), f.push(Math.max(0, S - h)), h = S;
        }
      }
      if (p.length) {
        var A = (s.qt || {})[n] || [], E = { prices: p, amounts: f, cumVols: g, rawTimes: v, last_close: A.length > 4 && +A[4] || 0, turnover_pct: 0 };
        return F[e] = Object.assign({}, E, { priceTs: Date.now() }), E;
      }
      return a();
    }).catch(function() {
      return a();
    });
  }
  var l = dn(e, !1);
  if ($t[e] && Date.now() < $t[e]) return Promise.resolve({ prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 });
  function i() {
    return $t[e] = Date.now() + 6e4, { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function r(a) {
    return F[e] || (F[e] = {}), Object.assign(F[e], a, { priceTs: Date.now() }), a;
  }
  function d() {
    return jr(l).then(function(a) {
      return a && a.prices.length ? r(a) : i();
    }, function() {
      return i();
    });
  }
  return fetch(ir + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    var c = cr(a, l);
    return c && c.prices.length ? r(c) : l === "sh000680" ? fetch(ir + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
      return s.json();
    }).then(function(s) {
      var u = cr(s, "sh000688");
      return u && u.prices.length ? (u.turnover_pct = 0, r(u)) : d();
    }) : d();
  }).catch(function() {
    return d();
  });
}
function lo(e, t) {
  if (!ye(e) && F[e] && F[e].day5Trends) {
    t(F[e].day5Trends);
    return;
  }
  var o = e.indexOf(".HK") >= 0, n = /\.US$/.test(e), l = dn(e, !1);
  fetch(Jo + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(i) {
    return i.json();
  }).then(function(i) {
    if (!i || i.code !== 0 || !i.data || !i.data[l])
      throw new Error("tx empty");
    var r = i.data[l], d = r.data, a = [];
    if (Array.isArray(d) ? d.forEach(function(u) {
      if (u) {
        var p = (u.date || "").replace(/[^\d]/g, "");
        a.push({ dateKey: p, itemObj: u });
      }
    }) : d && typeof d == "object" && Object.keys(d).forEach(function(u) {
      var p = d[u] || {}, f = (p.date || u || "").replace(/[^\d]/g, "");
      a.push({ dateKey: f, itemObj: p });
    }), !a.length) throw new Error("no dayList");
    a.sort(function(u, p) {
      return u.dateKey.localeCompare(p.dateKey);
    });
    var c = [];
    if (a.forEach(function(u) {
      for (var p = u.itemObj || {}, f = p.data || [], g = u.dateKey, v = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, h = 0, y = 0, m = 0; m < f.length; m++) {
        var x = f[m].split(" ");
        if (!(x.length < 2)) {
          var S = x[0].replace(/[^\d]/g, "");
          if (S.length < 4 && (S = ("0000" + S).slice(-4)), !(!o && !n && S > "1500") && !(n && S > "1600") && !(S < "0930")) {
            var A = v + " " + S.substring(0, 2) + ":" + S.substring(2, 4), E = parseFloat(x[1]) || 0, P = parseFloat(x[2]) || 0, w = m === 0 ? P : Math.max(0, P - h);
            h = P;
            var k = 0;
            if (x.length >= 4 && parseFloat(x[3]) > 0) {
              var D = parseFloat(x[3]);
              k = m === 0 ? D : Math.max(0, D - y), y = D;
            } else
              k = w * (o ? 1 : 100) * E;
            c.push(A + "," + E + "," + E + "," + E + "," + E + "," + w + "," + k + "," + E);
          }
        }
      }
    }), !c.length) throw new Error("trends empty");
    var s = { trends: c };
    F[e] || (F[e] = {}), F[e].day5Trends = s, Nt("trends5d_" + e, s), t(s);
  }).catch(function() {
    if (n) {
      t(F[e] && F[e].day5Trends || null);
      return;
    }
    so(e, t);
  });
}
function so(e, t) {
  var o = Zn("trends5d_" + e), n = e.indexOf(".HK") >= 0, l = e.split("."), i = l[0], r = l[1] || "", d = n ? "116." + ("00000" + i.replace(/[^\d]/g, "")).slice(-5) : (r === "SH" || i.charAt(0) === "6" || i.charAt(0) === "9" ? "1." : "0.") + i, a = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), c = Vt(), s = "/api/qt/stock/trends2/get?secid=" + d + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Zo;
  fetch(c + "/em/trends?secid=" + d + "&ndays=5", { cache: "no-cache" }).then(function(u) {
    return u.json();
  }).then(function(u) {
    if (!u || !u.data || !u.data.trends) throw new Error("proxy empty");
    F[e] || (F[e] = {}), F[e].day5Trends = u.data, Nt("trends5d_" + e, u.data), t(u.data);
  }).catch(function() {
    io(s, a, 9e3, function(u) {
      if (!u || !u.data || !u.data.trends) {
        t(o || null);
        return;
      }
      F[e] || (F[e] = {}), F[e].day5Trends = u.data, Nt("trends5d_" + e, u.data), t(u.data);
    });
  });
}
var Pe = "", Tr = "", ft = { px: 0 }, Mr = "";
function Er(e, t) {
  if (Ft(e)) {
    t([]);
    return;
  }
  var o = Date.now();
  if (F[e] && F[e].fundFlow && F[e].fundFlow.length > 0) {
    var n = F[e].fundFlow;
    if (n[0] && n[0].super === void 0 && n[0].sup !== void 0) {
      for (var l = 0; l < n.length; l++)
        n[l].super = n[l].sup, delete n[l].sup;
      try {
        Nt("fflow_" + e, n);
      } catch {
      }
    }
  }
  if (!ye(e) && F[e] && F[e].fundFlow && F[e].fundFlow.length > 0) {
    Pe = "", t(F[e].fundFlow);
    return;
  }
  if (F[e] && F[e].fundFlow && F[e].flowTs && o - F[e].flowTs < 1e4) {
    t(F[e].fundFlow);
    return;
  }
  co(e, t);
}
function co(e, t) {
  var o = Zn("fflow_" + e), n = e.split("."), l = n[0], i = n[1] || "", r = i === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", d = r + l, a = Vt(), c = function() {
    Pe = Pe || "资金流数据不可用", t(o && o.length > 0 ? o : []);
  };
  if (ft.px > Date.now()) {
    c();
    return;
  }
  fetch(a + "/fflow/intraday?secid=" + d, { cache: "no-cache" }).then(function(s) {
    return s.ok ? s.json() : null;
  }).then(function(s) {
    var u = s && s.rows || [], p = !!(s && /tdx/.test(s.src || "")), f = s && s.data_date || "";
    if (u.length < 2 || p && f !== Yn()) {
      ft.px = Date.now() + 18e4, c();
      return;
    }
    ft.px = 0, Tr = s && s.src || "proxy", p && (Mr = f);
    for (var g = [], v = 0; v < u.length; v++) {
      var h = String(u[v].date || ""), y = h.split(" ")[1] || h;
      g.push({
        time: y.replace(":", ""),
        timeFull: y,
        mIdx: Fr(y, "cn"),
        main: parseFloat(u[v].main) || 0,
        small: parseFloat(u[v].small) || 0,
        mid: parseFloat(u[v].medium) || 0,
        large: parseFloat(u[v].large) || 0,
        super: parseFloat(u[v].super) || 0,
        approx: !!(s && s.approx)
      });
    }
    Pe = "", F[e] || (F[e] = {}), F[e].fundFlow = g, F[e].flowTs = Date.now(), Nt("fflow_" + e, g), t(g);
  }).catch(function() {
    ft.px = Date.now() + 18e4, c();
  });
}
function fo(e, t) {
  if (Ft(e)) {
    t(null);
    return;
  }
  uo(e, t);
}
function uo(e, t) {
  var o = Zn("dfflow_" + e), n = e.split("."), l = n[0], i = n[1] || "", r = i === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", d = r + l, a = Vt(), c = function() {
    t(o || null);
  };
  if (ft.px > Date.now()) {
    c();
    return;
  }
  fetch(a + "/fflow/daily?secid=" + d + "&days=300", { cache: "no-cache" }).then(function(s) {
    return s.ok ? s.json() : null;
  }).then(function(s) {
    var u = s && s.rows || [];
    if (!u.length) {
      ft.px = Date.now() + 18e4, c();
      return;
    }
    ft.px = 0;
    for (var p = {}, f = 0; f < u.length; f++) {
      var g = String(u[f].date || "").trim();
      if (g) {
        var v = {
          main: parseFloat(u[f].main) || 0,
          small: parseFloat(u[f].small) || 0,
          mid: parseFloat(u[f].medium) || 0,
          large: parseFloat(u[f].large) || 0,
          super: parseFloat(u[f].super) || 0,
          approx: !!(s && s.approx)
        };
        p[g] = v, p[g.replace(/-/g, "")] = v;
      }
    }
    Nt("dfflow_" + e, p), t(p);
  }).catch(function() {
    ft.px = Date.now() + 18e4, c();
  });
}
var Gr = { tx: 0 };
function Mn(e, t) {
  t = t || "day";
  var o = dn(e, !1), n = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), i = Gt(e);
  if (i && (e === "N225" || e === "KS11") && (o = "gz" + e), Gr.tx > Date.now()) return d([]);
  if (l) {
    var r = sr[e];
    return r ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + r + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      if (!p || p.code !== 0) return [];
      var f = (p.data || {})["us" + r] || {}, g = f[t] || f["qfq" + t] || [];
      return g.map(function(v) {
        var h = +v[1], y = +v[2], m = +v[3], x = +v[4], S = +v[5] || 0, A = (h + y + m + x) / 4, E = +v[6], P = E && !isNaN(E) && E > 0 ? E : S * A;
        return { date: v[0], open: h, close: y, high: m, low: x, vol: S, amt: P };
      });
    }).then(function(p) {
      return p && p.length >= 250 ? p : d(p || []);
    }).catch(function() {
      return d([]);
    }) : fetch(Xn + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.text();
    }).then(function(p) {
      return $n(p), sr[e] ? Mn(e, t) : d([]);
    }).catch(function() {
      return d([]);
    });
  }
  function d(p) {
    return fetch(Vt() + "/kline?code=" + encodeURIComponent(e) + "&period=" + t + "&count=1300&adjust=qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.ok ? f.json() : null;
    }).then(function(f) {
      var g = f && f.rows || [];
      return g.length > (p || []).length ? g : p || [];
    }).catch(function() {
      return p || [];
    });
  }
  function a(p) {
    if (!p || p.code !== 0) return [];
    var f = (p.data || {})[o] || {}, g = f["qfq" + t] || f["hk" + t] || f[t] || [];
    return g.map(function(v) {
      var h = +v[1], y = +v[2], m = +v[3], x = +v[4], S = +v[5] || 0, A = (h + y + m + x) / 4, E = +v[6], P = E && !isNaN(E) && E > 0 ? E : S * (n ? 1 : 100) * A;
      return { date: v[0], open: h, close: y, high: m, low: x, vol: S, amt: P };
    });
  }
  var c = n ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], s = 0;
  function u() {
    if (s >= c.length)
      return Gr.tx = Date.now() + 18e4, d([]);
    var p = c[s++] + o + "," + t + ",,,500,qfq&_=" + Date.now(), f = typeof AbortController < "u" ? new AbortController() : null, g = f ? setTimeout(function() {
      try {
        f.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(p, { cache: "no-cache", signal: f ? f.signal : void 0 }).then(function(v) {
      return v.json();
    }).then(function(v) {
      g && clearTimeout(g);
      var h = a(v);
      return h.length >= 250 ? h : h.length ? d(h) : u();
    }).catch(function() {
      return g && clearTimeout(g), u();
    });
  }
  return u();
}
var Vr = {};
function po(e) {
  return Promise.all(e.map(function(t) {
    var o = t._fc.indexOf(".HK") >= 0, n = /\.US$/.test(t._fc), l = on[t._fc];
    if (!o && !n && !(l && l.bars && l.bars.length >= 2)) return Promise.resolve();
    var i;
    if (o || n) {
      var r = Vr[t._fc];
      i = r && Date.now() - r.ts < 6e5 ? Promise.resolve(r.data) : Mn(t._fc).then(function(d) {
        return d && d.length && (Vr[t._fc] = { ts: Date.now(), data: d }), d;
      });
    } else
      i = Promise.resolve(l.bars);
    return i.then(function(d) {
      if (!(!d || d.length < 2)) {
        var a = d.length, c = t.price > 0 ? t.price : d[a - 1].close;
        if (o || n) {
          if (a >= 6) {
            var s = d[a - 6].close;
            s > 0 && (t.change_5d = +((c - s) / s * 100).toFixed(2));
          } else if (a >= 2) {
            var u = d[0].close;
            u > 0 && (t.change_5d = +((c - u) / u * 100).toFixed(2));
          }
          if (a >= 21) {
            var p = d[a - 21].close;
            p > 0 && (t.change_20d = +((c - p) / p * 100).toFixed(2));
          } else if (a >= 2) {
            var u = d[0].close;
            u > 0 && (t.change_20d = +((c - u) / u * 100).toFixed(2));
          }
          if (a >= 61) {
            var f = d[a - 61].close;
            f > 0 && (t.change_60d = +((c - f) / f * 100).toFixed(2));
          } else if (a >= 2) {
            var u = d[0].close;
            u > 0 && (t.change_60d = +((c - u) / u * 100).toFixed(2));
          }
          if (a >= 121) {
            var g = d[a - 121].close;
            g > 0 && (t.change_120d = +((c - g) / g * 100).toFixed(2));
          }
          for (var v = (/* @__PURE__ */ new Date()).getFullYear().toString(), h = null, y = a - 1; y >= 0; y--)
            if (d[y].date && !d[y].date.startsWith(v)) {
              h = d[y];
              break;
            }
          h && h.close > 0 && (t.ytd_change = +((c - h.close) / h.close * 100).toFixed(2));
        } else if (a >= 121) {
          var g = d[a - 121].close;
          g > 0 && (t.change_120d = +((c - g) / g * 100).toFixed(2));
        }
      }
    }).catch(function() {
    });
  }));
}
var U = [], yn = "change_pct", rt = !0, Rt = [
  { k: "kthumb", l: "日K图", c: "", f: "", w: "110px" },
  { k: "price", l: "最新价", c: "price", f: "price", w: "75px" },
  { k: "change_pct", l: "涨跌幅", c: "change", f: "pct", w: "70px" },
  { k: "change_amt", l: "涨跌额", c: "change", f: "amt", w: "70px" },
  { k: "vol_ratio", l: "量比", c: "", f: "f2", w: "55px" },
  { k: "amount_wan", l: "成交额", c: "", f: "amt2", w: "80px" },
  { k: "tdx_main", l: "今日主力", c: "tdx_main", f: "yuan2", w: "80px" },
  { k: "tdx_main5", l: "5日主力", c: "tdx_main5", f: "yuan2", w: "80px" },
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
], xt = {};
Rt.forEach(function(e) {
  xt[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  xt[e] = !1;
});
function oa() {
  rt = !rt, document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge();
}
function Ir() {
  var e = "";
  Rt.forEach(function(n) {
    var l = !!xt[n.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + n.k + `')">` + n.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var o = Rt.filter(function(n) {
      return !!xt[n.k];
    }).length;
    t.innerHTML = "显示列(" + o + "/" + Rt.length + ") ▾";
  }
}
function aa(e) {
  xt[e] = !xt[e], Ir(), Ge();
}
function ia(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var o = t.classList.toggle("open"), n = document.getElementById("colDDBtn");
    n && n.classList.toggle("on", o), o ? setTimeout(function() {
      document.addEventListener("click", On);
    }, 0) : document.removeEventListener("click", On);
  }
}
function On() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", On);
}
function vo(e, t) {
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
    case "yuan2":
      var o = Math.abs(e);
      return o >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : o >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0);
  }
  return String(e);
}
function ho(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "tdx_main" || e === "tdx_main5" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
var Qn = {}, Cn = !1;
function Br(e) {
  var t = /^(\d{6})\.(SH|SZ|BJ)$/i.exec(e || "");
  return t ? (t[2].toUpperCase() === "SH" ? "1." : t[2].toUpperCase() === "SZ" ? "0." : "2.") + t[1] : null;
}
function Xr(e, t) {
  if (t === "tdx_main" || t === "tdx_main5") {
    var o = Br(e._fc), n = o ? Qn[o] : null;
    return n ? n[t] || 0 : rt ? -2147483647 : 2147483647;
  }
  return e[t] || 0;
}
function go(e) {
  if (!Cn) {
    var t = [];
    if ((e || []).forEach(function(d) {
      var a = Br(d);
      a && t.push(a);
    }), !!t.length) {
      Cn = !0;
      for (var o = Vt(), n = [], l = 0; l < t.length; l += 40) n.push(t.slice(l, l + 40));
      var i = Promise.resolve(), r = [];
      n.forEach(function(d) {
        i = i.then(function() {
          return fetch(o + "/tdx/capital_flow?list=" + encodeURIComponent(d.join(",")), { cache: "no-cache" }).then(function(a) {
            return a.ok ? a.json() : null;
          }).then(function(a) {
            r = r.concat(a && a.rows || []);
          }, function() {
            return [];
          });
        });
      }), i.then(function() {
        r.forEach(function(d) {
          var a = d.data || {};
          a.今日主力净流入 != null && (Qn[String(d.secid).toLowerCase()] = { tdx_main: a.今日主力净流入 || 0, tdx_main5: a["5日主力净流入"] || 0 });
        }), Cn = !1, Ge();
      }).catch(function() {
        Cn = !1;
      });
    }
  }
}
function mo() {
  var e = qn();
  return U.slice().sort(function(t, o) {
    var n = t._fc, l = o._fc, i = e.indexOf(n) >= 0, r = e.indexOf(l) >= 0;
    if (i !== r) return i ? -1 : 1;
    var d = Xr(t, yn), a = Xr(o, yn);
    return rt ? a - d : d - a;
  });
}
function yo() {
  var e = ["140px", "120px"];
  return Rt.forEach(function(t) {
    xt[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function Ge() {
  En();
  var e = yo(), t = mo(), o = q ? Dt(q) : null;
  o && (t = t.filter(function(r) {
    return o.codes.indexOf(r._fc) >= 0;
  }));
  var n = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  n += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Rt.forEach(function(r) {
    if (xt[r.k]) {
      if (r.k === "kthumb") {
        n += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var d = r.k === yn ? '<span class="smark">' + (rt ? "▼" : "▲") + "</span>" : "";
      n += `<div class="col-cell header-cell" onclick="doSort('` + r.k + `')"` + (r.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + r.l + d + "</div>";
    }
  }), n += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = qn(), i = !1;
  t.forEach(function(r) {
    var d = r._fc, a = l.indexOf(d) >= 0;
    !i && !a && t.filter(function(c) {
      return l.indexOf(c._fc) >= 0;
    }).length > 0 && (n += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', i = !0), n += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', n += `<div class="col-name" onclick="openKlineModal('` + d + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (r.name || r.symbol) + kr(d, ".52em") + '</div><div class="scode">' + d + "</div></div>", n += `<div class="col-spark" onclick="openSparkModal('` + d + "','" + (r.name || r.symbol) + "'," + (r.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + r.symbol + '"></canvas></div>', Rt.forEach(function(c) {
      if (xt[c.k]) {
        if (c.k === "kthumb") {
          n += `<div class="col-cell" onclick="openKlineModal('` + d + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + r.symbol + '"></canvas></div>';
          return;
        }
        var s = r[c.k], u = c.k === "change_5d";
        if (c.k === "tdx_main" || c.k === "tdx_main5") {
          var p = Qn[Br(d)] || null;
          s = p ? p[c.k] : null;
        }
        var f = "col-cell " + (c.c || "") + " " + ho(c.k, s) + (u ? " col-5d-btn" : "");
        n += '<div class="' + f + '"' + (u ? ` onclick="open5DayModal('` + d + "','" + (r.name || r.symbol) + `')"` : "") + ">" + vo(s, c.f) + "</div>";
      }
    }), n += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + d + `',event)" style="cursor:pointer;color:` + (a ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + d + "','" + ht(r.name || r.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, n += "</div>";
  }), o && (n += '<div style="grid-column:1/-1;padding:10px;text-align:center">', n += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = n || '<div class="loading-text">暂无数据</div>', t.forEach(function(r) {
    var d = document.getElementById("sp_" + r.symbol);
    d && wo(r._fc, d);
  }), t.forEach(function(r) {
    var d = document.getElementById("kt_" + r.symbol);
    d && Un(r._fc, d);
  });
}
function la(e) {
  e !== "kthumb" && (yn === e ? rt = !rt : (yn = e, rt = !0), document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge());
}
var vt = [], fr = {}, q = localStorage.getItem("wlCurrentGroup") || null;
Dt(q) || (q = null);
function sa() {
  return vt;
}
function da() {
}
function _r() {
  var e = xe && xe.api || {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function cn(e) {
  return fr[e] || null;
}
function Fe(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ht(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Dt(e) {
  if (e == null) return null;
  for (var t = 0; t < vt.length; t++)
    if (vt[t].name === e) return vt[t];
  return null;
}
function En() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = wt(), o = function(l) {
      var i = 0;
      return l.codes.forEach(function(r) {
        t.indexOf(r) >= 0 && i++;
      }), i;
    }, n = '<span class="group-chip' + (q === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    vt.forEach(function(l) {
      n += '<span class="group-chip' + (q === l.name ? " on" : "") + `" onclick="selectGroup('` + ht(l.name) + `')">` + Fe(l.name) + " (" + o(l) + ")" + (q === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), n += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = n, gt();
  }
}
function gt() {
  var e = document.getElementById("tableWrap");
  if (e && W && !zt()) {
    var t = W.getBoundingClientRect(), o = window.innerHeight;
    try {
      for (var n = W.parentElement; n && n !== document.documentElement; ) {
        var l = getComputedStyle(n).overflowY;
        if ((l === "hidden" || l === "scroll" || l === "auto") && n.getBoundingClientRect().height < window.innerHeight + 40) {
          var i = n.getBoundingClientRect().bottom;
          i > 0 && i < o && (o = i);
          break;
        }
        n = n.parentElement;
      }
    } catch {
    }
    var r = t.width && W.clientWidth ? t.width / W.clientWidth : 1;
    (!isFinite(r) || r <= 0) && (r = 1);
    var d = (o - t.top) / r - 2;
    d > 0 && Math.abs(W.clientHeight - d) > 2 && (W.style.minHeight = Math.ceil(d) + "px");
    var a = Math.max(200, Math.ceil((o - e.getBoundingClientRect().top) / r) - 2), c = parseFloat(e.style.height) || 0;
    Math.abs(c - a) > 1 && (e.style.height = a + "px");
  }
}
function xo(e) {
  q = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), En(), Ge();
}
function ca() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Dt(e)) {
      alert("分组「" + e + "」已存在"), xo(e);
      return;
    }
    var t = qt(["watchlistGroupCreate"]);
    if (!t) {
      alert(sn);
      return;
    }
    Promise.resolve(t.call(xe.api, e)).then(function() {
      return Yt();
    }).catch(function(o) {
      alert("创建失败: " + (o && o.message || o));
    });
  }
}
function fa() {
  if (!_r()) {
    alert(sn);
    return;
  }
  if (q) {
    var e = q, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Dt(t)) {
        alert("已存在同名分组");
        return;
      }
      var o = qt(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(o.call(xe.api, cn(e), t)).then(function() {
        return q = t, localStorage.setItem("wlCurrentGroup", t), Yt();
      }).catch(function(n) {
        alert("重命名失败: " + (n && n.message || n));
      });
    }
  }
}
function ua() {
  if (!_r()) {
    alert(sn);
    return;
  }
  if (q && confirm("删除分组「" + q + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = qt(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(xe.api, cn(q))).then(function() {
      return q = null, localStorage.removeItem("wlCurrentGroup"), Yt();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function pa() {
  var e = Dt(q);
  if (e) {
    var t = wt(), o = {};
    U.forEach(function(r) {
      o[r._fc] = r.name || r.symbol;
    });
    var n = t.filter(function(r) {
      return e.codes.indexOf(r) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var i = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    i += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Fe(q) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', n.length ? (i += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', i += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', n.forEach(function(r) {
      var d = o[r] || r;
      i += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + r + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Fe(d) + ' <span style="color:#8b93a5;font-size:10px">' + r + "</span></span></label>";
    }), i += "</div>", i += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : i += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', i += "</div>", l.innerHTML = i, Xt(l), l.onclick = function(r) {
      r.target === l && Wn();
    };
  }
}
function Wn() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function va(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), bo();
}
function bo() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function ha() {
  var e = Dt(q);
  if (!e) {
    Wn();
    return;
  }
  var t = qt(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(sn);
    return;
  }
  var o = cn(q), n = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && n.indexOf(l.value) < 0 && n.push(l.value);
  }), Wn(), n.length && Promise.all(n.map(function(l) {
    return Promise.resolve(o ? t.call(xe.api, o, l) : t.call(xe.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Yt();
  });
}
En();
var $t = {};
function wo(e, t) {
  Sr(e).then(function(o) {
    document.body.contains(t) && o.prices && o.prices.length > 1 && ko(t, o.prices, o.last_close);
  }).catch(function() {
    $t[e] = Date.now() + 6e4;
  });
}
function ko(e, t, o) {
  for (var n = bt(e), l = n.ctx, i = n.w, r = n.h, d = 1 / 0, a = -1 / 0, c = 0; c < t.length; c++)
    t[c] < d && (d = t[c]), t[c] > a && (a = t[c]);
  d === a && (d -= 0.01, a += 0.01);
  var s = t[t.length - 1], u = o > 0 ? o : t[0], p = s >= u ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = p, l.lineWidth = 1;
  for (var f = 2, g = (i - f * 2) / (t.length - 1), c = 0; c < t.length; c++) {
    var v = f + c * g, h = r - f - (t[c] - d) / (a - d) * (r - f * 2);
    c === 0 ? l.moveTo(v, h) : l.lineTo(v, h);
  }
  l.stroke();
  var y = f + (t.length - 1) * g, m = r - f - (s - d) / (a - d) * (r - f * 2);
  l.fillStyle = p, l.beginPath(), l.arc(y, m, 2, 0, Math.PI * 2), l.fill();
}
var on = {}, So = "wl.kthumb.v1", ga = 216e5, lr = null;
(function() {
  try {
    var t = JSON.parse(sessionStorage.getItem(So) || "null");
    if (!t) return;
    var o = Date.now();
    Object.keys(t).forEach(function(n) {
      var l = t[n];
      !l || !l.ts || o - l.ts > ga || !l.ab || !l.ab.length || (on[n] = { ts: l.ts, bars: l.ab.map(function(i) {
        return { date: i[0], open: i[1], close: i[2], high: i[3], low: i[4], vol: i[5], amt: i[6] };
      }) });
    });
  } catch {
  }
})();
function ma() {
  lr || (lr = setTimeout(function() {
    lr = null;
    try {
      var e = {};
      Object.keys(on).forEach(function(t) {
        var o = on[t];
        !o || !o.bars || !o.bars.length || (e[t] = { ts: o.ts, ab: o.bars.map(function(n) {
          return [n.date, n.open, n.close, n.high, n.low, n.vol, n.amt];
        }) });
      }), sessionStorage.setItem(So, JSON.stringify(e));
    } catch {
    }
  }, 800));
}
var ve = { list: [], active: 0, max: 6, gap: 60, last: 0, fails: 0, pauseUntil: 0 }, Fn = {};
function ya(e) {
  ve.list.push(e), An();
}
function An() {
  for (; ve.active < ve.max && ve.list.length; ) {
    var e = Date.now();
    if (e < ve.pauseUntil) {
      setTimeout(An, ve.pauseUntil - e + 50);
      return;
    }
    if (zt()) {
      setTimeout(An, 3e3);
      return;
    }
    var t = Math.max(0, ve.last + ve.gap - e), o = ve.list.shift();
    ve.active++, ve.last = e + t, setTimeout(function() {
      o(function(n) {
        ve.active--, n === !1 ? ve.fails++ : ve.fails = 0, ve.fails >= 3 && (ve.pauseUntil = Date.now() + 45e3, ve.fails = 0), An();
      });
    }, t);
  }
}
function Un(e, t, o) {
  var n = on[e];
  if (n && Date.now() - n.ts < 216e5) {
    ur(t, n.bars.slice(-60));
    return;
  }
  Fn[e] || (Fn[e] = 1, ya(function(l) {
    Mn(e).then(function(i) {
      var r = !!(i && i.length);
      l(r), delete Fn[e];
      var d = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(d) || !r)) {
        var a = i.slice(-320);
        on[e] = { ts: Date.now(), bars: a }, ma(), ur(d, a.slice(-60));
      }
    }).catch(function() {
      l(!1), delete Fn[e];
      var i = o || 0;
      i < 3 && t && setTimeout(function() {
        if (zt()) {
          Un(e, t, 0);
          return;
        }
        Un(e, t, i + 1);
      }, [6e3, 18e3, 45e3][i]);
    });
  }));
}
function ur(e, t) {
  for (var o = bt(e), n = o.ctx, l = o.w, i = o.h, r = 1 / 0, d = -1 / 0, a = 0; a < t.length; a++)
    t[a].low < r && (r = t[a].low), t[a].high > d && (d = t[a].high);
  r === d && (r -= 0.01, d += 0.01);
  for (var c = l / t.length, s = Math.max(1, c * 0.55), a = 0; a < t.length; a++) {
    var u = t[a], p = u.close >= u.open, f = c * a + c / 2, g = i - 1 - (u.high - r) / (d - r) * (i - 2), v = i - 1 - (u.low - r) / (d - r) * (i - 2), h = i - 1 - (u.open - r) / (d - r) * (i - 2), y = i - 1 - (u.close - r) / (d - r) * (i - 2), m = p ? "#f04438" : "#12b76a";
    n.strokeStyle = m, n.lineWidth = 1, n.beginPath(), n.moveTo(f, g), n.lineTo(f, v), n.stroke(), n.fillStyle = m, n.fillRect(f - s / 2, Math.min(h, y), s, Math.max(1, Math.abs(y - h)));
  }
}
var Ae = [], He = [], me = [], Cr = [], H = [], Ot = 0, Bt = 0, G = "", Me = null, ee = -1, z = [], Se = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function mt(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), o = e >= 0 ? "+" : "-";
  return t >= 1e8 ? o + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? o + (t / 1e4).toFixed(1) + "万" : o + t.toFixed(0) + "元";
}
function xa(e) {
  Se[e] = !Se[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = Se[e] ? "1" : "0.35", t.style.textDecoration = Se[e] ? "none" : "line-through"), $e(Ae, He, ee);
}
function an(e) {
  if (!z || !z.length) return;
  var t = null;
  if (e >= 0 && H[e]) {
    for (var o = H[e].mIdx, n = 0; n < z.length; n++)
      if (z[n].mIdx === o) {
        t = z[n];
        break;
      }
    if (!t)
      for (var l = 1 / 0, n = 0; n < z.length; n++) {
        var i = Math.abs(z[n].mIdx - o);
        i < l && (l = i, t = z[n]);
      }
  }
  if (t || (t = z[z.length - 1]), !t) return;
  function r(d, a) {
    var c = document.getElementById(d);
    c && (c.textContent = mt(a), c.style.color = a >= 0 ? "#f04438" : "#12b76a");
  }
  r("val_main", t.main), r("val_super", t.super), r("val_large", t.large), r("val_mid", t.mid), r("val_small", t.small);
}
function Fr(e, t) {
  if (!e) return -1;
  var o = e.replace(":", "");
  if (o.length < 4) return -1;
  var n = parseInt(o.substring(0, 2), 10) * 60 + parseInt(o.substring(2, 4), 10);
  return t === "hk" ? n <= 720 ? Math.max(0, Math.min(150, n - 570)) : Math.max(150, Math.min(330, 150 + (n - 780))) : t === "us" ? Math.max(0, Math.min(390, n - 570)) : t === "global" ? Math.max(0, Math.min(390, n - 480)) : n <= 690 ? Math.max(0, Math.min(120, n - 570)) : Math.max(120, Math.min(240, 120 + (n - 780)));
}
function jn(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.dataset.owner !== "wl" || t.style.display === "none") {
    Me && (clearInterval(Me), Me = null);
    return;
  }
  if (!zt()) {
    if (!e && !ye(G)) {
      Me && (clearInterval(Me), Me = null);
      var o = document.getElementById("sparkModalUpdateTime");
      o && o.textContent.indexOf("已停止刷新") < 0 && (o.textContent += "（已停止刷新）");
      return;
    }
    for (var n = G, l = null, i = 0; i < U.length; i++)
      if (U[i]._fc === G) {
        l = U[i];
        break;
      }
    Sr(G, 0).then(function(d) {
      if (n === G && d.prices && d.prices.length > 0) {
        Ae = d.prices, He = d.amounts || [], me = d.cumVols || [], Cr = d.rawTimes || [], Bt = d.turnover_pct > 0 ? d.turnover_pct : l ? l.turnover_pct : 0, d.last_close > 0 && (Ot = d.last_close), $e(d.prices, He, ee);
        var a = document.getElementById("sparkModalUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (ye(G) ? "" : "（已停止刷新）") + (/tdx/.test(Tr) ? " · 资金流:通达信近似(" + Mr + ")" : ""));
      }
    }).catch(function() {
    });
    var r = G;
    Ft(G) || Er(G, function(d) {
      r === G && (d && d.length > 0 ? (z = d, an(ee)) : Pe = Pe || "东财数据不可用", $e(Ae, He, ee));
    });
  }
}
function ba() {
  Pe = "", z = [], ft.px = 0;
  var e = document.getElementById("sparkFlowRetry"), t = e ? e.querySelector("button") : null;
  if (t && (t.textContent = "🔄 重拉中…", t.style.opacity = "0.65", t.style.pointerEvents = "none"), e && (e.style.display = "none"), $e(Ae, He, ee), F[G] && (F[G].fundFlow = null, F[G].flowTs = 0), Ft(G))
    t && (t.textContent = "🔄 重新拉取资金流", t.style.opacity = "", t.style.pointerEvents = "");
  else {
    var o = Date.now(), n = function() {
      var l = document.getElementById("sparkFlowRetry"), i = l ? l.querySelector("button") : null;
      i && (i.textContent = "🔄 重新拉取资金流", i.style.opacity = "", i.style.pointerEvents = "");
    };
    setTimeout(n, 15e3), Er(G, function(l) {
      l && l.length > 0 && (z = l, an(ee)), $e(Ae, He, ee), setTimeout(n, Math.max(0, 600 - (Date.now() - o)));
    });
  }
}
var pr = 400;
function Pt(e) {
  e && (e.style.zIndex = ++pr, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++pr;
  })));
}
function Dr(e, t, o) {
  document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(p) {
    p.dataset.owner !== "wl" && p.remove();
  });
  var n = document.getElementById("etfHoldPop") ? { code: bn, name: Do, lastClose: Ot } : null;
  G = e, Ot = o || 0, ee = -1, Ae = [], He = [], me = [], Cr = [], H = [], z = [], n && Po(n), tr();
  var l = Ft(e), i = document.getElementById("sparkModal");
  if (!i) {
    i = document.createElement("div"), i.dataset.owner = "wl", i.id = "sparkModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:var(--text);font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Xt(i), i.onclick = function(p) {
      p.target === i && To();
    };
    var r = document.getElementById("sparkModalCanvas");
    r.addEventListener("mousemove", function(p) {
      Mo(p, r);
    }), r.addEventListener("mouseleave", function() {
      ee = -1, document.getElementById("sparkTooltip").style.display = "none", an(-1), $e(Ae, He, -1);
    });
  }
  ["val_main", "val_super", "val_large", "val_mid", "val_small"].forEach(function(p) {
    var f = document.getElementById(p);
    f && (f.textContent = "--", f.style.color = "#8b93a3");
  }), Pe = "", Tr = "";
  try {
    Mr = "";
  } catch {
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var d = document.getElementById("sparkModalName");
  wr(e) ? (d.style.cursor = "pointer", d.title = "点击查看成分股") : (d.style.cursor = "", d.title = "");
  var a = document.getElementById("sparkFlowLegends");
  a && (a.style.display = l ? "none" : "flex");
  var c = document.getElementById("sparkModalTurnoverBox");
  c && (c.style.display = Gt(e) ? "none" : "inline"), i.style.display = "flex", Pt(i);
  var s = document.getElementById("sparkModalCanvas"), u = bt(s);
  u.ctx.fillStyle = at(s), u.ctx.fillRect(0, 0, u.w, u.h), jn(!0), Me && (clearInterval(Me), Me = null), ye(G) && (Me = setInterval(function() {
    jn(!1);
  }, 3e3));
}
function To() {
  Me && (clearInterval(Me), Me = null), ee = -1, tr();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none");
  var t = document.getElementById("sparkModal");
  if (!(!t || t.dataset.owner !== "wl")) {
    t.style.display = "none";
    var o = document.getElementById("sparkUnderlay");
    if (o) {
      Hr();
      var n = Gn;
      Gn = null, n && (Dr(n.code, n.name, n.lastClose), Lr(n.code, n.name));
    }
  }
}
function Mo(e, t) {
  var o = document.getElementById("sparkTooltip");
  if (!H.length) {
    o.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), l = e.clientX - n.left, i = e.clientY - n.top, r = 58, d = 65;
  if (l < r || l > n.width - d) {
    ee !== -1 && (ee = -1, o.style.display = "none", an(-1), $e(Ae, He, -1));
    return;
  }
  for (var a = 0, c = 1 / 0, s = 0; s < H.length; s++) {
    var u = Math.abs(H[s].x - l);
    u < c && (c = u, a = s);
  }
  var p = ee;
  ee = a;
  var f = H[a];
  o.style.display = "block";
  var g = o.offsetWidth || 210, v = f.x + 26;
  v + g > n.width - d && (v = f.x - g - 26);
  var h = i - 80;
  h < 10 && (h = 10), o.style.left = v + "px", o.style.top = h + "px";
  var y = f.rawTime ? f.rawTime.length >= 4 ? f.rawTime.substring(0, 2) + ":" + f.rawTime.substring(2, 4) : f.rawTime : "", m = f.v, x = Ot > 0 ? Ot : Ae[0], S = x > 0 ? (m - x) / x * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = y, document.getElementById("sparkTooltipPrice").textContent = m.toFixed(2);
  var A = document.getElementById("sparkTooltipPct");
  A.textContent = (S >= 0 ? "+" : "") + S.toFixed(2) + "%", A.style.color = S >= 0 ? "#f04438" : "#12b76a";
  var E = document.getElementById("sparkTooltipExtraRow"), P = document.getElementById("sparkTooltipTurnover"), w = document.getElementById("sparkTooltipAmt"), k = P ? P.parentElement : null, D = w ? w.parentElement : null;
  function L(K) {
    return K >= 1e8 ? (K / 1e8).toFixed(2) + "亿" : (K / 1e4).toFixed(0) + "万";
  }
  var Y = Gt(G), j = "";
  if (!Y)
    k && (k.style.display = "block"), P && (P.textContent = f.toPct ? f.toPct.toFixed(2) + "%" : "0.00%"), f.amt && (j = "成交额: " + L(f.amt));
  else if (k && (k.style.display = "none"), f.amt)
    j = "成交额: " + L(f.amt);
  else if (ee >= 0 && me.length > ee) {
    var I = me[ee] - (ee ? me[ee - 1] : 0);
    I > 0 && (j = "成交量: " + (I >= 1e8 ? (I / 1e8).toFixed(2) + "亿" : I >= 1e4 ? (I / 1e4).toFixed(1) + "万" : String(I)));
  }
  E && (E.style.display = !Y || j ? "block" : "none"), D && (D.style.display = j ? "block" : "none", w && (w.textContent = j));
  var O = document.getElementById("sparkTooltipFlowBox");
  if (!Ft(G) && z && z.length > 0) {
    O && (O.style.display = "block");
    for (var V = null, b = 0; b < z.length; b++)
      if (z[b].mIdx === f.mIdx) {
        V = z[b];
        break;
      }
    if (!V)
      for (var De = 1 / 0, b = 0; b < z.length; b++) {
        var T = Math.abs(z[b].mIdx - f.mIdx);
        T < De && (De = T, V = z[b]);
      }
    if (V) {
      let K = function(ae, te) {
        var B = document.getElementById(ae);
        B && (B.textContent = mt(te), B.style.color = te >= 0 ? "#f04438" : "#12b76a");
      };
      K("sparkTipMain", V.main), K("sparkTipSuper", V.super), K("sparkTipLarge", V.large), K("sparkTipMid", V.mid), K("sparkTipSmall", V.small);
    }
  } else
    O && (O.style.display = "none");
  a !== p && (an(a), $e(Ae, He, a));
}
function $e(e, t, o) {
  var n = pt("--text", "#d1d5db", document.getElementById("sparkModalCanvas")), l = pt("--muted", "#8b93a3", document.getElementById("sparkModalCanvas")), i = pt("--border-soft", "rgba(127,140,160,.18)", document.getElementById("sparkModalCanvas")), r = l;
  Ae = e, He = t || [];
  var d = document.getElementById("sparkModalCanvas");
  if (!d) return;
  var a = document.getElementById("sparkFlowRetry");
  a && (a.style.display = "none");
  var c = bt(d), s = c.ctx, u = c.w, p = c.h;
  if (s.fillStyle = at(d), s.fillRect(0, 0, u, p), !e || e.length < 1) return;
  var f = Ot > 0 ? Ot : e[0], g = 58, v = 65, h = 25, y = 35, m = u - g - v, x = p - h - y, S = Ft(G), A = G.indexOf(".HK") >= 0, E = /\.US$/.test(G), P = G === "N225" || G === "KS11", w = P || E ? 390 : A ? 330 : 240;
  P && (S = !0);
  var k = (!me.length || !me.some(function(J) {
    return J > 0;
  })) && (!t.length || !t.some(function(J) {
    return J > 0;
  })), D, L, Y, j, I;
  S && k ? (L = 0, j = 0, Y = 0, I = 0, D = x) : k ? (L = x * 0.78, Y = 0, I = 0, D = x - L - 8, j = h + D + 8) : S ? (L = 0, j = 0, D = x * 0.72, Y = x * 0.28, I = h + D + 4) : (D = x * 0.54, L = x * 0.24, j = h + D + 8, Y = x * 0.22 - 14, I = j + L + 6);
  for (var O = 0, V = 0, b = 0; b < e.length; b++) {
    var De = e[b] - f;
    De > O && (O = De), De < V && (V = De);
  }
  var T = Math.max(O, -V) * 1.15;
  T < 1e-3 && (T = f * 5e-3 || 0.01);
  var K = f - T, ae = f + T, te = h + D - (f - K) / (ae - K) * D, B = me.length > 0 ? me[me.length - 1] : 0, kt = Bt > 0 ? Bt : 0.01, X = document.getElementById("sparkModalTurnoverVal");
  X && (X.textContent = Bt ? Bt.toFixed(2) + "%" : "0.00%");
  var he = document.getElementById("sparkModalPriceInfo");
  if (he && e.length > 0) {
    var be = e[e.length - 1], ce = be - f, ie = f > 0 ? ce / f * 100 : 0;
    he.innerHTML = '<span style="color:' + (ce >= 0 ? "#f04438" : "#12b76a") + '">' + be.toFixed(2) + " (" + (ce >= 0 ? "+" : "") + ie.toFixed(2) + "%)</span>";
  }
  H = [];
  for (var fe = E ? "us" : P ? "global" : A ? "hk" : "cn", b = 0; b < e.length; b++) {
    var ne = Cr[b], le = Fr(ne, fe);
    le < 0 && (le = e.length > 1 ? Math.round(b / (e.length - 1) * w) : b);
    var Le = B > 0 && Bt > 0 ? me[b] / B * Bt : 0, St = g + le / w * m, R = h + D - (e[b] - K) / (ae - K) * D, Ve = h + D - Le / kt * D * 0.85;
    H.push({ x: St, y: R, yTo: Ve, v: e[b], toPct: Le, amt: t[b], rawTime: ne, mIdx: le });
  }
  s.strokeStyle = i, s.lineWidth = 1;
  for (var C = 0; C < 5; C++) {
    var N = h + C * D / 4;
    s.beginPath(), s.moveTo(g, N), s.lineTo(u - v, N), s.stroke();
  }
  if (H.length > 0) {
    var Tt = h + D, Mt = e[e.length - 1], it = Mt > f ? "rgba(239,68,68,0.12)" : Mt < f ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    s.beginPath(), s.moveTo(H[0].x, H[0].y);
    for (var Q = 1; Q < H.length; Q++)
      s.lineTo(H[Q].x, H[Q].y);
    s.lineTo(H[H.length - 1].x, Tt), s.lineTo(H[0].x, Tt), s.closePath(), s.fillStyle = it, s.fill();
  }
  s.strokeStyle = r, s.setLineDash([4, 4]), s.beginPath(), s.moveTo(g, te), s.lineTo(u - v, te), s.stroke(), s.setLineDash([]);
  var Z = te;
  if (Z > h + D - 10 && (Z = h + D - 10), Z < h + 12 && (Z = h + 12), H.length > 1 && Bt > 0 && !Gt(G)) {
    s.strokeStyle = "#a855f7", s.lineWidth = 1.2, s.beginPath(), s.moveTo(H[0].x, H[0].yTo);
    for (var b = 1; b < H.length; b++)
      s.lineTo(H[b].x, H[b].yTo);
    s.stroke();
  }
  for (var b = 0; b < H.length - 1; b++) {
    var Et = H[b].v >= f || H[b + 1].v >= f ? "#f04438" : "#12b76a";
    s.beginPath(), s.strokeStyle = Et, s.lineWidth = 1.5, s.moveTo(H[b].x, H[b].y), s.lineTo(H[b + 1].x, H[b + 1].y), s.stroke();
  }
  var Xe = j + L / 2, Re = 1e4;
  function Jt(J) {
    return Xe - J / Re * (L / 2);
  }
  if (!S && L > 0)
    if (s.strokeStyle = i, s.lineWidth = 1, s.strokeRect(g, j, m, L), s.strokeStyle = r, s.setLineDash([4, 4]), s.beginPath(), s.moveTo(g, Xe), s.lineTo(u - v, Xe), s.stroke(), s.setLineDash([]), z && z.length > 0) {
      let J = function(Ce, _n, Vo, Xo) {
        s.strokeStyle = _n, s.lineWidth = Vo, Xo ? s.setLineDash([5, 3]) : s.setLineDash([]), s.beginPath();
        for (var Nr = !1, rr = 0; rr < z.length; rr++) {
          var or = z[rr];
          if (!(or.mIdx < 0)) {
            var Or = g + or.mIdx / w * m, Wr = Jt(or[Ce]);
            Nr ? s.lineTo(Or, Wr) : (s.moveTo(Or, Wr), Nr = !0);
          }
        }
        s.stroke(), s.setLineDash([]);
      };
      for (var se = 0, Q = 0; Q < z.length; Q++) {
        var de = z[Q];
        Se.main && Math.abs(de.main) > se && (se = Math.abs(de.main)), Se.super && Math.abs(de.super) > se && (se = Math.abs(de.super)), Se.large && Math.abs(de.large) > se && (se = Math.abs(de.large)), Se.mid && Math.abs(de.mid) > se && (se = Math.abs(de.mid)), Se.small && Math.abs(de.small) > se && (se = Math.abs(de.small));
      }
      se < 1e4 && (se = 1e4), Re = se * 1.15, Se.small && J("small", "#12b76a", 1.2, !1), Se.mid && J("mid", "#38bdf8", 1.2, !1), Se.large && J("large", "#f97316", 1.6, !1), Se.super && J("super", "#f04438", 1.8, !1), Se.main && J("main", "#facc15", 2.8, !0), s.textAlign = "right", s.font = "10px sans-serif", s.fillStyle = "#f04438", s.fillText("+" + mt(Re).replace("+", ""), g - 2, j + 10), s.fillStyle = n, s.fillText("0轴", g - 2, Xe + 3), s.fillStyle = "#12b76a", s.fillText("-" + mt(Re).replace("+", ""), g - 2, j + L - 2), s.textAlign = "left", s.fillStyle = "#f04438", s.fillText("净流入", u - v + 4, j + 10), s.fillStyle = l, s.fillText("0.00", u - v + 4, Xe + 3), s.fillStyle = "#12b76a", s.fillText("净流出", u - v + 4, j + L - 2);
    } else {
      var a = document.getElementById("sparkFlowRetry");
      a && (a.style.display = Pe ? "block" : "none");
      var Qe = document.getElementById("sparkFlowErrText");
      Qe && Pe && (Qe.textContent = "资金流拉取失败: " + Pe), s.fillStyle = Pe ? "#f04438" : l, s.font = "11px sans-serif", s.textAlign = "center", s.fillText(Pe ? "资金流拉取失败" : "正在拉取主力资金流向数据...", g + m / 2, j + L / 2 + 4);
    }
  if (Y > 0) {
    for (var Be = 0, we = null, b = 0; b < t.length; b++)
      t[b] > Be && (Be = t[b]);
    if (!(Be > 0) && me.length) {
      we = new Array(me.length);
      for (var b = 0; b < me.length; b++)
        we[b] = me[b] - (b ? me[b - 1] : 0), we[b] > Be && (Be = we[b]);
    }
    if (Be > 0) {
      let J = function(Ce) {
        return Ce >= 1e8 ? (Ce / 1e8).toFixed(1) + "亿" : Ce >= 1e4 ? (Ce / 1e4).toFixed(0) + "万" : String(Math.round(Ce));
      };
      for (var ue = Math.max(1, m / w * 0.75), b = 0; b < H.length; b++) {
        var qe = H[b], _e = we ? we[b] : qe.amt, lt = _e / Be * Y * 0.88, ke = b === 0 ? f : e[b - 1];
        s.fillStyle = qe.v >= ke ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", s.fillRect(qe.x - ue / 2, I + Y - lt, ue, lt);
      }
      s.strokeStyle = i, s.lineWidth = 1, s.beginPath(), s.moveTo(g, I - 3), s.lineTo(u - v, I - 3), s.stroke(), s.fillStyle = l, s.font = "9px sans-serif", s.textAlign = "right";
      for (var pe = [[1, J(Be)], [0.5, J(Be / 2)], [0, "0"]], st = 0; st < pe.length; st++) {
        var _ = I + Y - pe[st][0] * Y * 0.88;
        s.fillText(pe[st][1], g - 2, _ + 3);
      }
      s.textAlign = "left";
    }
  }
  s.textAlign = "right", s.fillStyle = n, s.font = "11px sans-serif";
  for (var C = 0; C < 5; C++) {
    var $ = ae - C * (ae - K) / 4, N = h + C * D / 4;
    Math.abs(N - Z) < 16 || s.fillText($.toFixed(2), g - 2, N + 4);
  }
  s.textAlign = "left";
  for (var Ye = f > 0 ? (ae - f) / f * 100 : 0, Ke = f > 0 ? (K - f) / f * 100 : 0, C = 0; C < 5; C++) {
    var Ne = Ye - C * (Ye - Ke) / 4, N = h + C * D / 4;
    Math.abs(N - Z) < 18 || (s.fillStyle = Ne >= 0 ? "#f04438" : "#12b76a", s.fillText((Ne >= 0 ? "+" : "") + Ne.toFixed(2) + "%", u - v + 4, N + 4));
  }
  s.fillStyle = n, s.font = "10px sans-serif", s.textAlign = "right", s.fillText("昨收", g - 2, Z - 8), s.fillText(f.toFixed(2), g - 2, Z + 4), s.textAlign = "left", s.fillText("0.00%", u - v + 4, Z + 3);
  var Bn = Y > 0 ? I + Y : L > 0 ? j + L : h + D;
  s.fillStyle = n, s.font = "10px sans-serif", s.textAlign = "center";
  var un = E ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : P ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : A ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (un.forEach(function(J) {
    var Ce = g + J.m / w * m;
    s.strokeStyle = i, s.setLineDash([4, 4]), s.beginPath(), s.moveTo(Ce, h), s.lineTo(Ce, Bn), s.stroke(), s.setLineDash([]), s.fillText(J.l, Ce, p - y + 14);
  }), o !== void 0 && o >= 0 && o < H.length) {
    var ge = H[o];
    if (s.strokeStyle = "REF", s.lineWidth = 1, s.setLineDash([3, 3]), s.beginPath(), s.moveTo(ge.x, h), s.lineTo(ge.x, Bn), s.stroke(), s.beginPath(), s.moveTo(g, ge.y), s.lineTo(u - v, ge.y), s.stroke(), s.setLineDash([]), s.fillStyle = ge.v >= f ? "#f04438" : "#12b76a", s.beginPath(), s.arc(ge.x, ge.y, 4, 0, Math.PI * 2), s.fill(), s.strokeStyle = n, s.lineWidth = 1.5, s.beginPath(), s.arc(ge.x, ge.y, 4, 0, Math.PI * 2), s.stroke(), !S && L > 0 && z && z.length > 0) {
      for (var et = null, Je = 0; Je < z.length; Je++)
        if (z[Je].mIdx === ge.mIdx) {
          et = z[Je];
          break;
        }
      if (!et)
        for (var Oe = 1 / 0, Je = 0; Je < z.length; Je++) {
          var Zt = Math.abs(z[Je].mIdx - ge.mIdx);
          Zt < Oe && (Oe = Zt, et = z[Je]);
        }
      if (et && Se.main) {
        var pn = Jt(et.main);
        s.fillStyle = "#facc15", s.beginPath(), s.arc(ge.x, pn, 4, 0, Math.PI * 2), s.fill(), s.strokeStyle = n, s.lineWidth = 1.5, s.beginPath(), s.arc(ge.x, pn, 4, 0, Math.PI * 2), s.stroke();
      }
    }
  }
}
var ze = "", xn = null, oe = [], ot = -1, Ee = null, tt = 0, _t = 0, vn = !1, qr = 0, Yr = 0, re = [];
function wa() {
  Lt = !Lt, localStorage.setItem("show5dVolume", Lt ? "true" : "false"), Pr(), Ze(ot);
}
function Pr() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Lt ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Lt ? "#eab308" : "#8b93a3", e.style.borderColor = Lt ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function vr(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.dataset.owner !== "wl" || t.style.display === "none") {
    Ee && (clearInterval(Ee), Ee = null);
    return;
  }
  if (!zt()) {
    if (!e && !ye(ze)) {
      Ee && (clearInterval(Ee), Ee = null);
      var o = document.getElementById("modal5dUpdateTime");
      o && o.textContent.indexOf("已停止刷新") < 0 && (o.textContent += "（已停止刷新）");
      return;
    }
    var n = ze;
    lo(ze, function(l) {
      if (n === ze) {
        var i = document.getElementById("modal5dCanvas"), r = bt(i);
        if (!l || !l.trends || !l.trends.length) {
          xn || (r.ctx.fillStyle = at(i), r.ctx.fillRect(0, 0, r.w, r.h), r.ctx.fillStyle = "#f04438", r.ctx.textAlign = "center", r.ctx.fillText("未能获取到5日分时数据", r.w / 2, r.h / 2));
          return;
        }
        xn = l, Eo(l), Ze(-1);
        var d = document.getElementById("modal5dUpdateTime");
        d && (d.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (ye(ze) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function ka(e, t) {
  document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(r) {
    r.dataset.owner !== "wl" && r.remove();
  }), ze = e, ot = -1, xn = null, oe = [], _t = 0;
  var o = document.getElementById("modal5d");
  if (!o) {
    o = document.createElement("div"), o.id = "modal5d", o.dataset.owner = "wl", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Xt(o), o.onclick = function(r) {
      r.target === o && Io();
    };
    var n = document.getElementById("modal5dCanvas");
    n.addEventListener("mousemove", function(r) {
      Hn(r, n);
    }), n.addEventListener("mouseleave", function() {
      ot = -1, document.getElementById("modal5dTooltip").style.display = "none", xn && Ze(-1);
    }), n.addEventListener("wheel", function(r) {
      if (r.preventDefault(), !(!oe || !oe.length)) {
        var d = n.getBoundingClientRect(), a = r.clientX - d.left, c = 58, s = 65, u = d.width - c - s, p = Math.max(0, Math.min(1, (a - c) / u)), f = oe.length, g = f - _t, v = Math.max(0, g - tt), h = v + p * Math.max(0, g - v - 1), y = r.deltaY > 0 ? 1 : -1, m = Math.ceil(tt * 0.15) || 20, x = Math.max(40, Math.min(f, tt + y * m)), S = h - p * Math.max(0, x - 1), A = S + x;
        S < 0 && (S = 0, A = x), A > f && (A = f, S = Math.max(0, f - x)), tt = x, _t = Math.max(0, Math.round(f - A)), Ze(-1), Hn(r, n);
      }
    }, { passive: !1 }), n.addEventListener("dblclick", function(r) {
      r.preventDefault(), !(!oe || !oe.length) && (vn = !1, tt = oe.length, _t = 0, ot = -1, document.getElementById("modal5dTooltip").style.display = "none", Ze(-1), Hn(r, n));
    }), n.addEventListener("mousedown", function(r) {
      r.button === 0 && (vn = !0, n.style.cursor = "grabbing", qr = r.clientX, Yr = _t);
    }), window.addEventListener("mousemove", function(r) {
      if (!(!vn || !oe || !oe.length)) {
        var d = n.getBoundingClientRect(), a = d.width - 58 - 65, c = a / tt, s = Math.round((r.clientX - qr) / c);
        _t = Math.max(0, Math.min(oe.length - tt, Yr + s)), Ze(-1);
      }
    }), window.addEventListener("mouseup", function() {
      vn && (vn = !1, n.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Pr(), o.style.display = "flex", Pt(o);
  var l = document.getElementById("modal5dCanvas"), i = bt(l);
  i.ctx.fillStyle = at(l), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#8b93a3", i.ctx.font = "14px sans-serif", i.ctx.textAlign = "center", i.ctx.fillText("正在拉取 5 日分时数据...", i.w / 2, i.h / 2), vr(!0), Ee && (clearInterval(Ee), Ee = null), ye(ze) && (Ee = setInterval(function() {
    vr(!1);
  }, 15e3));
}
function Eo(e) {
  var t = e.trends || [];
  if (t.length) {
    var o = {}, n = [];
    t.forEach(function(v) {
      var h = v.split(",")[0], y = h.split(" ")[0];
      o[y] || (o[y] = [], n.push(y)), o[y].push(v);
    });
    for (var l = t[t.length - 1].split(","), i = parseFloat(l[2]), r = t[0].split(","), d = parseFloat(r[1]) || parseFloat(r[2]), a = null, c = 0; c < U.length; c++)
      if (U[c]._fc === ze) {
        a = U[c];
        break;
      }
    var s = d;
    a && typeof a.change_5d == "number" && a.change_5d !== 0 && (s = +(i / (1 + a.change_5d / 100)).toFixed(2));
    for (var u = {}, p = 0; p < n.length; p++) {
      var f = n[p];
      if (p === 0)
        u[f] = s > 0 ? s : d;
      else {
        var g = o[n[p - 1]];
        u[f] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    oe = [], t.forEach(function(v) {
      var h = v.split(","), y = h[0].trim(), m = y.split(" "), x = m[0], S = m[1] || "", A = parseFloat(h[1]) || parseFloat(h[2]), E = parseFloat(h[2]), P = parseFloat(h[7]), w = parseFloat(h[5]), k = parseFloat(h[6]) || 0, D = u[x] || E, L = D > 0 ? (E - D) / D * 100 : 0, Y = Jn(k);
      oe.push({
        dt: y,
        datePart: x,
        timePart: S,
        open: A,
        price: E,
        avg: isNaN(P) ? E : P,
        vol: w,
        amt: k,
        amtStr: Y,
        dayPct: L
      });
    }), tt = oe.length, _t = 0;
  }
}
function Io() {
  Ee && (clearInterval(Ee), Ee = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), ot = -1;
}
function Hn(e, t) {
  var o = document.getElementById("modal5dTooltip");
  if (!re.length) {
    o.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), l = e.clientX - n.left, i = e.clientY - n.top, r = 58, d = 65;
  if (l < r || l > n.width - d) {
    ot !== -1 && (ot = -1, o.style.display = "none", Ze(-1));
    return;
  }
  for (var a = 0, c = 1 / 0, s = 0; s < re.length; s++) {
    var u = Math.abs(re[s].x - l);
    u < c && (c = u, a = s);
  }
  var p = ot;
  ot = a;
  var f = re[a];
  o.style.display = "block";
  var g = o.offsetWidth || 200, v = f.x + 26;
  v + g > n.width - d && (v = f.x - g - 26);
  var h = i - 65;
  h < 10 && (h = 10), o.style.left = v + "px", o.style.top = h + "px";
  var y = f.datePart ? f.datePart.substring(5) : "", m = (y ? y + " " : "") + f.timePart;
  document.getElementById("modal5dTipTime").textContent = m, document.getElementById("modal5dTipPrice").textContent = f.price.toFixed(2);
  var x = document.getElementById("modal5dTipDayPct");
  x.textContent = (f.dayPct >= 0 ? "+" : "") + f.dayPct.toFixed(2) + "%", x.style.color = f.dayPct >= 0 ? "#f04438" : "#12b76a", a !== p && (document.getElementById("modal5dTipAvg").textContent = f.avg > 0 ? f.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = f.amtStr, Ze(a));
}
function Ze(e) {
  var t = pt("--text", "#d1d5db", document.getElementById("modal5dCanvas")), o = pt("--muted", "#8b93a3", document.getElementById("modal5dCanvas")), n = pt("--border-soft", "rgba(127,140,160,.18)", document.getElementById("modal5dCanvas")), l = document.getElementById("modal5dCanvas");
  if (!(!l || !oe || !oe.length)) {
    var i = bt(l), r = i.ctx, d = i.w, a = i.h;
    r.fillStyle = at(l), r.fillRect(0, 0, d, a);
    var c = oe.length, s = c - _t, u = Math.max(0, s - tt), p = oe.slice(u, s);
    if (p.length) {
      for (var f = oe[c - 1].price, g = null, v = 0; v < U.length; v++)
        if (U[v]._fc === ze) {
          g = U[v];
          break;
        }
      var h = oe[0], y = h && h.open ? h.open : h ? h.price : 0, m = 0, x = y;
      g && typeof g.change_5d == "number" && g.change_5d !== 0 ? (m = g.change_5d, x = +(f / (1 + m / 100)).toFixed(2)) : y > 0 && (m = +((f - y) / y * 100).toFixed(2), x = y);
      var S = m >= 0 ? "#f04438" : "#12b76a", A = document.getElementById("modal5dPriceInfo");
      A && (A.innerHTML = '最新价：<b style="color:' + S + ';font-size:1.05em">' + f.toFixed(2) + "</b>");
      var E = document.getElementById("modal5dChange5d");
      E && (E.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", E.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), E.style.color = S, E.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var P = 58, w = 65, k = 30, D = 35, L = d - P - w, Y = a - k - D, j = Lt, I, O, V;
      j ? (I = Y * 0.72, O = Y * 0.28, V = k + I + 4) : (I = Y, O = 0, V = k + I);
      for (var b = 0, De = 0, T = 0; T < p.length; T++) {
        var K = p[T].price - x;
        K > b && (b = K), K < De && (De = K);
      }
      var ae = Math.max(b, -De) * 1.12;
      ae < 1e-3 && (ae = x * 0.01);
      var te = x - ae, B = x + ae, kt = k + I - (x - te) / (B - te) * I;
      re = [];
      for (var X = p.length, T = 0; T < X; T++) {
        var he = P + T / Math.max(1, X - 1) * L, be = k + I - (p[T].price - te) / (B - te) * I, ce = k + I - (p[T].avg - te) / (B - te) * I, ie = Object.assign({}, p[T]);
        ie.x = he, ie.y = be, ie.yAvg = ce, re.push(ie);
      }
      r.strokeStyle = n, r.lineWidth = 1;
      for (var fe = 0; fe < 5; fe++) {
        var ne = k + fe * I / 4;
        r.beginPath(), r.moveTo(P, ne), r.lineTo(d - w, ne), r.stroke();
      }
      for (var le = [], Le = [], St = "", T = 0; T < re.length; T++) {
        var R = re[T];
        St && R.datePart !== St && (Le.length && le.push(Le), Le = []), Le.push(R), St = R.datePart;
      }
      if (Le.length && le.push(Le), re.length > 0) {
        var Ve = k + I;
        r.fillStyle = m >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", le.forEach(function(_) {
          if (_.length) {
            r.beginPath(), r.moveTo(_[0].x, Ve), r.lineTo(_[0].x, _[0].y);
            for (var $ = 1; $ < _.length; $++)
              r.lineTo(_[$].x, _[$].y);
            r.lineTo(_[_.length - 1].x, Ve), r.closePath(), r.fill();
          }
        });
      }
      for (var C = [], N = { dateStr: p[0].datePart, startX: re[0].x, endX: re[0].x }, T = 1; T < X; T++) {
        var Tt = p[T - 1].datePart, Mt = p[T].datePart;
        if (Mt !== Tt) {
          N.endX = re[T - 1].x, C.push(N);
          var it = re[T].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo(it, k), r.lineTo(it, k + I + O), r.stroke(), r.setLineDash([]), N = { dateStr: Mt, startX: it, endX: it };
        } else
          N.endX = re[T].x;
      }
      C.push(N), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", C.forEach(function(_) {
        var $ = (_.startX + _.endX) / 2, Ye = _.dateStr ? _.dateStr.substring(5) : "";
        r.fillText(Ye, $, k - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(P, kt), r.lineTo(d - w, kt), r.stroke(), r.setLineDash([]);
      var Q = kt;
      if (Q > k + I - 10 && (Q = k + I - 10), Q < k + 12 && (Q = k + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, le.forEach(function(_) {
        if (_.length) {
          r.beginPath(), r.moveTo(_[0].x, _[0].yAvg);
          for (var $ = 1; $ < _.length; $++)
            r.lineTo(_[$].x, _[$].yAvg);
          r.stroke();
        }
      }), r.strokeStyle = "#38bdf8", r.lineWidth = 1.5, le.forEach(function(_) {
        if (_.length) {
          r.beginPath(), r.moveTo(_[0].x, _[0].y);
          for (var $ = 1; $ < _.length; $++)
            r.lineTo(_[$].x, _[$].y);
          r.stroke();
        }
      }), j && O > 0) {
        for (var Z = 0, T = 0; T < X; T++)
          p[T].amt > Z && (Z = p[T].amt);
        if (Z > 0)
          for (var Et = Math.max(1, L / X * 0.9), T = 0; T < X; T++) {
            var R = re[T], Xe = R.amt / Z * O * 0.88, Re = T === 0 ? x : p[T - 1].price;
            r.fillStyle = R.price >= Re ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(R.x - Et / 2, V + O - Xe, Et, Xe);
          }
      }
      r.textAlign = "right", r.fillStyle = t, r.font = "11px sans-serif";
      for (var fe = 0; fe < 5; fe++) {
        var Jt = B - fe * (B - te) / 4, ne = k + fe * I / 4;
        Math.abs(ne - Q) < 14 || r.fillText(Jt.toFixed(2), P - 4, ne + 4);
      }
      r.textAlign = "left";
      for (var se = x > 0 ? (B - x) / x * 100 : 0, de = x > 0 ? (te - x) / x * 100 : 0, fe = 0; fe < 5; fe++) {
        var Qe = se - fe * (se - de) / 4, ne = k + fe * I / 4;
        Math.abs(ne - Q) < 14 || (r.fillStyle = Qe >= 0 ? "#f04438" : "#12b76a", r.fillText((Qe >= 0 ? "+" : "") + Qe.toFixed(2) + "%", d - w + 4, ne + 4));
      }
      r.fillStyle = t, r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", P - 4, Q - 2), r.fillText(x.toFixed(2), P - 4, Q + 10), r.textAlign = "left", r.fillText("0.00%", d - w + 4, Q + 3);
      var Be = ze.indexOf(".HK") >= 0, we = k + I + O;
      r.fillStyle = o, r.font = "10px sans-serif";
      var ue = tt < oe.length * 0.75;
      if (!ue)
        C.forEach(function(_) {
          var $ = _.endX - _.startX;
          if (!($ < 35)) {
            var Ye = "09:30", Ke = Be ? "12:00/13:00" : "11:30/13:00", Ne = Be ? "16:00" : "15:00";
            ze === "N225" ? (Ye = "08:00", Ke = "10:30/11:30", Ne = "14:30") : ze === "KS11" ? (Ye = "08:00", Ke = "11:15", Ne = "14:30") : /\.US$/.test(ze) && (Ye = "09:30", Ke = "12:30", Ne = "16:00"), r.textAlign = "left", r.fillText(Ye, _.startX + 2, we + 16), r.textAlign = "center", r.fillText(Ke, (_.startX + _.endX) / 2, we + 16), r.textAlign = "right", r.fillText(Ne, _.endX - 2, we + 16);
          }
        });
      else
        for (var qe = 5, _e = 0; _e < qe; _e++) {
          var lt = Math.round(_e / (qe - 1) * (re.length - 1)), ke = re[lt];
          if (ke) {
            var pe = ke.timePart || "";
            (_e === 0 || _e === qe - 1 || lt > 0 && ke.datePart !== re[lt - 1].datePart) && (pe = (ke.datePart ? ke.datePart.substring(5) + " " : "") + pe), r.textAlign = _e === 0 ? "left" : _e === qe - 1 ? "right" : "center";
            var st = _e === 0 ? ke.x + 2 : _e === qe - 1 ? ke.x - 2 : ke.x;
            r.fillText(pe, st, we + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < re.length) {
        var R = re[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(R.x, k), r.lineTo(R.x, we), r.stroke(), r.beginPath(), r.moveTo(P, R.y), r.lineTo(d - w, R.y), r.stroke(), r.setLineDash([]), r.fillStyle = o, r.beginPath(), r.arc(R.x, R.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(R.x, R.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var M = [], Qt = "", Kt = "", Te = 999, dt = 0, ut = 0, Ct = 0, It = !1, Jr = 0, Zr = 0, We = !1, Ie = -1;
function Ln(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(o) {
    var n = o.textContent.trim();
    e === 30 && n === "30天" || e === 60 && n === "60天" || e === 120 && n === "120天" || e >= 999 && n === "全部" ? o.classList.add("active") : o.classList.remove("active");
  });
}
function Sa(e, t, o, n) {
  if (document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(c) {
    c.dataset.owner !== "wl" && c.remove();
  }), Kt = e, Te = 999, dt = 0, It = !1, We = !1, Ie = -1, Ga(e), ut = o || 0, Ct = n || 0, !ut || !Ct) {
    for (var l = 0; l < U.length; l++)
      if (U[l]._fc === e) {
        ut || (ut = U[l].float_mcap_yi || 0), Ct || (Ct = U[l].mcap_yi || 0);
        break;
      }
  }
  var i = document.getElementById("klineModal");
  if (!i) {
    i = document.createElement("div"), i.id = "klineModal", i.dataset.owner = "wl", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Xt(i), i.onclick = function(c) {
      c.target === i && Bo();
    };
    var r = document.getElementById("klineConcepts");
    r.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var d = document.getElementById("klineModalCanvas");
    d.addEventListener("mousemove", function(c) {
      It || gr(c, d);
    }), d.addEventListener("mouseleave", function() {
      It || (Ie = -1, document.getElementById("klineTooltip").style.display = "none", je(M, -1));
    }), d.addEventListener("wheel", function(c) {
      if (c.preventDefault(), !(!M || !M.length)) {
        var s = c.deltaY * (c.deltaMode === 1 ? 33 : c.deltaMode === 2 ? 100 : 1);
        if (!(Math.abs(s) < 12)) {
          var u = Te, p = Ie, f = p >= 0 && p < u ? (p + 0.5) / u : 1, g = Math.ceil(u * 0.12) || 3;
          if (Te = Math.max(15, Math.min(M.length, u + (s > 0 ? 1 : -1) * g)), Te !== u) {
            if (f < 1) {
              var v = M.length - dt - u + p;
              dt = Math.round(Math.max(0, Math.min(M.length - Te, M.length - v - (1 - f) * Te - 0.5)));
            }
            Ln(Te), It ? je(M, -1) : (Ie = -1, gr(c, d));
          }
        }
      }
    }, { passive: !1 }), d.addEventListener("dblclick", function(c) {
      c.preventDefault(), !(!M || !M.length) && (dt = 0, Te = 999, Ie = -1, Ln(999), je(M, -1));
    }), d.addEventListener("mousedown", function(c) {
      c.button !== 0 || !M || !M.length || (c.preventDefault(), It = !0, d.style.cursor = "grabbing", Ie = -1, Jr = c.clientX, Zr = dt, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(c) {
      if (!(!It || !M || !M.length)) {
        var s = d.getBoundingClientRect(), u = Rr(s.width), p = u / Te, f = Math.round((c.clientX - Jr) / p);
        dt = Math.max(0, Math.min(M.length - Te, Zr + f)), je(M, -1);
      }
    }), window.addEventListener("mouseup", function() {
      It && (It = !1, d.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var a = document.getElementById("klineFlowHeader");
  a && (a.style.display = "none"), i.style.display = "flex", Pt(i), Ln(999), _o(), zr(e);
}
function zr(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var o = t.getContext("2d");
    o.clearRect(0, 0, t.width, t.height), o.fillStyle = at(t), o.fillRect(0, 0, t.width, t.height);
  }
  Qt = Qt === e ? Qt : "";
  var n = e;
  Mn(e).then(function(l) {
    if (n === Kt) {
      if (!l || !l.length) {
        M = [], Qt = "";
        var i = document.getElementById("klineModal"), r = document.getElementById("klineModalCanvas");
        if (i && r && i.style.display === "flex") {
          var d = r.getContext("2d");
          d.clearRect(0, 0, r.width, r.height), d.fillStyle = at(r), d.fillRect(0, 0, r.width, r.height), d.fillStyle = "#8b93a3", d.font = "13px sans-serif", d.fillText("日K数据获取失败 (腾讯/代理上游暂不可用), 将每15秒自动重试", 24, 46);
        }
        Ue && clearTimeout(Ue), Ue = setTimeout(function() {
          Vn(e, ye() ? 6e5 : 36e5);
        }, 15e3);
        return;
      }
      M = l, Qt = e, Ie = -1, Te >= 999 && (Te = M.length), Ho(e, ut), je(M, -1), fo(e, function(a) {
        if (n === Kt && a && Object.keys(a).length > 0) {
          var c = !1;
          M.forEach(function(s) {
            var u = s.date.trim(), p = a[u] || a[u.replace(/-/g, "")];
            p ? (s.mainFlow = p.main, s.superFlow = p.super, s.largeFlow = p.large, c = !0) : s.mainFlow = null;
          }), We = c, je(M, Ie >= 0 ? Ie : -1);
        }
      });
    }
  }, function() {
    if (n === Kt) {
      var l = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
      if (l && i && l.style.display === "flex") {
        var r = i.getContext("2d");
        r.fillStyle = at(i), r.fillRect(0, 0, i.width, i.height), r.fillStyle = "#8b93a3", r.font = "13px sans-serif", r.fillText("日K数据获取失败 (腾讯/代理上游暂不可用), 将每15秒自动重试", 24, 46);
      }
      Ue && clearTimeout(Ue), Ue = setTimeout(function() {
        Vn(e, ye() ? 6e5 : 36e5);
      }, 15e3);
    }
  });
}
function Bo() {
  var e = document.getElementById("klineModal");
  !e || e.dataset.owner !== "wl" || (e.style.display = "none", Go());
}
function _o(e) {
  var t = document.getElementById("klineIndustry"), o = document.getElementById("klineConcepts");
  t && (t.textContent = ""), o && (o.textContent = "");
}
function Ta(e) {
}
function Ma() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Pt(e);
    var t = document.getElementById("autoScaleChk");
    t && (t.checked = localStorage.getItem("autoScale") !== "false");
    var o = document.getElementById("proxyBaseInput");
    if (o)
      try {
        o.value = localStorage.getItem("wl.proxyBase") || "";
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
function Ea() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function Ia() {
  var e = document.getElementById("proxyBaseInput");
  if (e) {
    var t = (e.value || "").trim().replace(/\/+$/, "");
    try {
      t ? localStorage.setItem("wl.proxyBase", t) : localStorage.removeItem("wl.proxyBase");
    } catch {
    }
    var o = document.getElementById("proxyStatus");
    o && (o.textContent = "已保存 ✓", setTimeout(function() {
      o.textContent = "";
    }, 2e3));
  }
}
function Ba() {
  var e = document.getElementById("fuyaoKeyInput");
  if (e) {
    var t = (e.value || "").trim();
    try {
      t ? localStorage.setItem("wl.fuyaoKey", t) : localStorage.removeItem("wl.fuyaoKey");
    } catch {
    }
    var o = document.getElementById("fuyaoKeyStatus");
    o && (o.textContent = "已保存 ✓", setTimeout(function() {
      o.textContent = "";
    }, 2e3));
  }
}
function Wt() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return W.style.zoom ? (W.style.zoom = "", !0) : !1;
    var e = W && W.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, o = String(t);
    return W.style.zoom !== o ? (W.style.zoom = o, !0) : !1;
  } catch {
    return !1;
  }
}
function _a(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Wt() && Ge();
}
var Co = "themeMode";
function fn() {
  return localStorage.getItem(Co) || "dark";
}
function Ar() {
  var e = fn();
  if (e !== "auto") return e;
  try {
    var t = document.documentElement;
    if (t.classList.contains("dark")) return "dark";
    var o = "";
    try {
      o = getComputedStyle(t).colorScheme || "";
    } catch {
    }
    return /dark/i.test(o) ? "dark" : "light";
  } catch {
    return "dark";
  }
}
function ln() {
  var t, o, n;
  W && W.classList.toggle("theme-light", Ar() === "light"), ja();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[fn()]);
  try {
    ((t = (document.getElementById("sparkModal") || {}).style) == null ? void 0 : t.display) === "flex" && $e(Ae, He, ee);
  } catch {
  }
  try {
    ((o = (document.getElementById("klineModal") || {}).style) == null ? void 0 : o.display) === "flex" && M.length && je(M, Ie);
  } catch {
  }
  try {
    ((n = (document.getElementById("modal5d") || {}).style) == null ? void 0 : n.display) === "flex" && Ze(ot);
  } catch {
  }
}
function Fo(e) {
  localStorage.setItem(Co, e), ln();
}
function Ca() {
  var e = ["dark", "light", "auto"];
  Fo(e[(e.indexOf(fn()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      fn() === "auto" && ln();
    });
  } catch {
  }
function er() {
  gt(), Ge();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && $e(Ae, He, ee);
  } catch {
  }
  try {
    xn && Ze(-1);
  } catch {
  }
  try {
    M.length && je(M, Ie >= 0 ? Ie : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  gt(), Wt() && er();
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    try {
      if (W && W.getBoundingClientRect().width < 2) return;
    } catch {
    }
    ct && clearTimeout(ct), In();
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && jn(!1);
  }
});
setInterval(function() {
  zt() || (Wt() && er(), Tn(), gt());
}, 1e3);
function Fa(e, t) {
  var o = wt().indexOf(e) < 0, n = qt(o ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!n) {
    alert(sn);
    return;
  }
  Promise.resolve(n.call(xe.api, e)).then(function() {
    return Yt();
  }).catch(function(l) {
    alert((o ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var bn = "", yt = null, Dn = "", Do = "", nt = { key: "wpct", dir: -1 }, Da = {}, $r = {}, Gn = null;
function Hr() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function Po(e) {
  Hr(), Gn = null;
  var t = document.getElementById("sparkModal"), o = t ? t.querySelector(":scope > div") : null;
  if (!(!o || t.style.display === "none")) {
    var n = o.cloneNode(!0);
    Array.prototype.forEach.call(n.querySelectorAll("[onclick],[onmouseover],[onmouseout]"), function(a) {
      a.removeAttribute("onclick"), a.removeAttribute("onmouseover"), a.removeAttribute("onmouseout");
    });
    for (var l = o.querySelectorAll("canvas"), i = n.querySelectorAll("canvas"), r = 0; r < l.length && r < i.length; r++)
      try {
        i[r].width = l[r].width, i[r].height = l[r].height, i[r].getContext("2d").drawImage(l[r], 0, 0);
      } catch {
      }
    var d = document.createElement("div");
    d.id = "sparkUnderlay", d.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (pr || 400), d.appendChild(n), Xt(d), Gn = e;
  }
}
function tr() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), bn = "", yt = null;
}
function Pa() {
  wr(G) && Lr(G, document.getElementById("sparkModalName").textContent);
}
function za(e) {
  nt.key === e ? nt.dir = -nt.dir : (nt.key = e, nt.dir = e === "name" ? 1 : -1), rn();
}
function en(e) {
  return nt.key !== e ? "" : nt.dir < 0 ? "▼" : "▲";
}
function zo() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + en("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + en("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + en("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + en("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + en("mcap") + "</span>";
}
function rn() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = zo()), yt === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!yt.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var o = nt.key, n = nt.dir, l = yt.slice().sort(function(h, y) {
      if (o === "name") return n * (h.name || "").localeCompare(y.name || "", "zh");
      var m = h[o] == null ? -1 / 0 : h[o], x = y[o] == null ? -1 / 0 : y[o];
      return n * (m - x);
    }), i = "", r = wt(), d = 0; d < l.length; d++) {
      var a = l[d], c = nn(a.code), s = c && r.indexOf(c) >= 0, u = a.pct == null ? "--" : (a.pct > 0 ? "+" : "") + a.pct.toFixed(2) + "%", p = a.price == null ? "--" : (+a.price).toFixed(3).replace(/\.?0+$/, ""), f = a.wpct == null ? "--" : (+a.wpct).toFixed(2) + "%", g = a.mcap == null ? "--" : (a.mcap / 1e8).toFixed(0) + "亿", v = a.pct == null ? "#8b93a3" : a.pct > 0 ? "#f04438" : a.pct < 0 ? "#12b76a" : "#8b93a3";
      i += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + a.code + "','" + ht(a.name) + "'," + (a.fmcap == null ? 0 : a.fmcap / 1e8) + "," + (a.mcap == null ? 0 : a.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Fe(a.name) + kr(a.code) + ' <span style="color:#8b93a5;font-size:10px">' + a.code + "</span></span>" + (c ? `<span onclick="event.stopPropagation();toggleWatch('` + c + "','" + ht(a.name) + `')" title="` + (s ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (s ? "#eab308" : "#8b93a3") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + p + '</span><span style="width:54px;text-align:right;color:' + v + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + c + "','" + ht(a.name) + "'," + (a.lastClose || 0) + ')" title="点击查看分时图">' + u + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + f + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = i;
  }
}
function Ao(e) {
  var t = bn === e ? yt : null;
  if (!(!t || !t.length)) {
    var o = t.map(function(n) {
      return nn(n.code) ? dn(nn(n.code), !0) : "";
    }).filter(Boolean).join(",");
    o && fetch(Xn + o + "&_=" + Date.now()).then(function(n) {
      return n.text();
    }).then(function(n) {
      if (bn === e) {
        var l = {};
        $n(n).forEach(function(i) {
          l[i._fc] = i;
        }), yt.forEach(function(i) {
          var r = nn(i.code), d = l[r];
          d && (i.code = r, i.price = d.price || null, i.pct = d.change_pct, i.lastClose = d.last_close || 0, i.mcap = d.mcap_yi ? d.mcap_yi * 1e8 : i.mcap, i.fmcap = d.float_mcap_yi ? d.float_mcap_yi * 1e8 : null);
        }), rn();
      }
    }).catch(function() {
    });
  }
}
function Lr(e, t) {
  tr();
  var o = document.querySelector("#sparkModal > div");
  if (!o) return;
  var n = document.createElement("div");
  n.id = "etfHoldPop", n.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", n.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', o.appendChild(n), Pt(n), n.style.width = "470px";
  var l = o.getBoundingClientRect(), i = l.width / o.offsetWidth || 1, r = l.right + 12, d = window.innerWidth - 470 - 8;
  r > d && (r = Math.max(d, l.left + l.width * 0.45)), n.style.left = (r - l.left) / i + "px", n.style.top = "0", n.style.bottom = "0", bn = e, Do = t, yt = null, Dn = "", nt = { key: "wpct", dir: -1 }, rn();
  var a = Da[e];
  if (a && Date.now() - a.ts < 3e5) {
    yt = a.list, Dn = a.asof || "", Dn && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + Dn), rn(), Ao(e);
    return;
  }
  if ($r[e]) return;
  delete $r[e], yt = [], c("持仓数据需本地加速服务, 插件模式下不可用"), rn();
  function c(s) {
    var u = document.getElementById("ehRows");
    u && (u.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + s + "</div>");
  }
}
function Aa(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(o) {
    o.classList.remove("active");
  }), t.classList.add("active")), !(!M || !M.length) && (Te = e >= 999 ? M.length : Math.min(e, M.length), dt = 0, je(M, -1));
}
function Rn(e, t) {
  for (var o = [], n = 0; n < t.length; n++) {
    if (n < e - 1) {
      o.push(null);
      continue;
    }
    for (var l = 0, i = 0; i < e; i++) l += t[n - i].close;
    o.push(+(l / e).toFixed(2));
  }
  return o;
}
var wn = !1, kn = 0, hr = 100, Ut = null, tn = { endIdx: -1, result: null };
function Rr(e) {
  var t = wn && kn > 0 && !!Ut;
  return e - 58 - (t ? 130 : 20);
}
function Ho(e, t) {
  if (wn = !1, kn = 0, Ut = null, hr = 100, tn.endIdx = -1, tn.result = null, !(Gt(e) || e === "N225" || e === "KS11")) {
    var o = null;
    if (!(t > 0)) {
      for (var n = 0; n < U.length; n++)
        if (U[n]._fc === e) {
          o = U[n];
          break;
        }
    }
    var l = t > 0 ? t : o && o.float_mcap_yi || 0;
    if (!(l <= 0 || !M.length)) {
      var i = o && o.price > 0 ? o.price : M[M.length - 1].close;
      if (!(i <= 0)) {
        kn = l * 1e8 / i, hr = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var r = 1 / 0, d = -1 / 0, n = 0; n < M.length; n++)
          M[n].low < r && (r = M[n].low), M[n].high > d && (d = M[n].high);
        d <= r || (Ut = { pMin: r * 0.998, pMax: d * 1.002, bins: 220 }, wn = !0);
      }
    }
  }
}
function Lo(e) {
  if (!wn || !Ut || e < 0 || e >= M.length) return null;
  if (tn.endIdx === e) return tn.result;
  for (var t = Ut, o = t.bins, n = (t.pMax - t.pMin) / o, l = new Float32Array(o), i = 0; i <= e; i++) {
    var r = M[i], d = (r.vol || 0) * hr;
    if (!(d <= 0 || r.high <= 0)) {
      var a = Math.min(1, d / kn);
      if (!(a <= 0)) {
        for (var c = 0; c < o; c++) l[c] *= 1 - a;
        var s, u, p, f;
        r.high <= r.low ? (p = r.close, f = 0, s = u = Math.max(0, Math.min(o - 1, Math.round((p - t.pMin) / n)))) : (p = r.amt > 0 ? r.amt / d : (r.open + r.close + r.high + r.low) / 4, p < r.low ? p = r.low : p > r.high && (p = r.high), f = r.high - r.low, s = Math.max(0, Math.floor((r.low - t.pMin) / n)), u = Math.min(o - 1, Math.ceil((r.high - t.pMin) / n)));
        for (var g = 0, c = s; c <= u; c++) {
          var v = t.pMin + (c + 0.5) * n, h = f === 0 ? 1 : 1 - Math.abs(v - p) / f;
          h > 0 && (g += h);
        }
        if (g > 0)
          for (var y = a / g, c = s; c <= u; c++) {
            var m = t.pMin + (c + 0.5) * n, x = f === 0 ? 1 : 1 - Math.abs(m - p) / f;
            x > 0 && (l[c] += x * y);
          }
      }
    }
  }
  for (var S = 0, A = 0, E = 0, P = M[e].close, c = 0; c < o; c++)
    if (!(l[c] <= 0)) {
      S += l[c];
      var v = t.pMin + (c + 0.5) * n;
      A += l[c] * v, v <= P && (E += l[c]);
    }
  if (S <= 0) return null;
  for (var w = 0, k = 0, D = 0, c = 0; c < o; c++)
    if (w += l[c], k === 0 && w >= S * 0.05 && (k = t.pMin + (c + 0.5) * n), w >= S * 0.95) {
      D = t.pMin + (c + 0.5) * n;
      break;
    }
  var L = { dist: l, profit: E / S, avgCost: A / S, p05: k, p95: D, binW: n };
  return tn.endIdx = e, tn.result = L, L;
}
function gr(e, t) {
  var o = document.getElementById("klineTooltip");
  if (!M || !M.length) {
    o.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), l = 58, i = Rr(n.width), r = e.clientX - n.left, d = Ie;
  if (r < l || r > l + i) {
    Ie = -1, o.style.display = "none", d !== -1 && je(M, -1);
    return;
  }
  var a = M.length - dt, c = Math.max(0, a - Te), s = M.slice(c, a);
  if (s.length) {
    var u = i / s.length, p = Math.floor((r - l) / u);
    p = Math.max(0, Math.min(s.length - 1, p)), Ie = p, o.style.display = "block";
    var f = r - 215;
    f < 5 && (f = r + 15);
    var g = e.clientY - n.top - 80;
    if (g < 10 && (g = 10), o.style.left = f + "px", o.style.top = g + "px", p !== d) {
      var v = s[p], h = c + p, y = h > 0 ? M[h - 1].close : v.open, m = v.close - y, x = y > 0 ? (m / y * 100).toFixed(2) : "0.00", S = v.amt || 0, A = Jn(S), E = "";
      if (We && v.mainFlow != null) {
        var P = v.mainFlow >= 0 ? "#f04438" : "#12b76a";
        E = '<div>主力净流入: <span style="color:' + P + ';font-weight:700">' + mt(v.mainFlow) + "</span></div>";
      }
      o.innerHTML = "<div>日期: " + v.date + "</div><div>开盘: " + v.open.toFixed(2) + " 收盘: " + v.close.toFixed(2) + "</div><div>最高: " + v.high.toFixed(2) + " 最低: " + v.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (m >= 0 ? "#f04438" : "#12b76a") + '">' + (m >= 0 ? "+" : "") + x + "%</span></div><div>成交额: " + A + "</div>" + E, je(M, p);
    }
  }
}
function je(e, t) {
  var o = pt("--text", "#d1d5db", document.getElementById("klineModalCanvas")), n = pt("--muted", "#8b93a3", document.getElementById("klineModalCanvas")), l = pt("--border-soft", "rgba(127,140,160,.18)", document.getElementById("klineModalCanvas")), i = n, r = document.getElementById("klineModalCanvas");
  if (!r) return;
  var d = bt(r), a = d.ctx, c = d.w, s = d.h;
  if (a.fillStyle = at(r), a.fillRect(0, 0, c, s), !e || !e.length) return;
  var u = e.length - dt, p = Math.max(0, u - Te), f = e.slice(p, u), g = Rn(5, e).slice(p, u), v = Rn(10, e).slice(p, u), h = Rn(20, e).slice(p, u), y = e[e.length - 1].close, m = document.getElementById("sincePctVal");
  if (t >= 0 && t < f.length) {
    var x = f[t].close;
    if (y > 0 && x > 0) {
      var S = (y - x) / x * 100;
      m && (m.style.color = S >= 0 ? "#f04438" : "#12b76a", m.textContent = (S >= 0 ? "+" : "") + S.toFixed(2) + "%");
    } else m && (m.style.color = n, m.textContent = "-");
  } else
    m && (m.style.color = n, m.textContent = "-");
  var A = document.getElementById("klineFlowHeader"), E = document.getElementById("klineMainFlowVal");
  if (A && (A.style.display = We ? "inline" : "none"), We && E) {
    var P = t >= 0 && t < f.length ? f[t].mainFlow : f.length ? f[f.length - 1].mainFlow : null;
    P != null ? (E.textContent = mt(P), E.style.color = P >= 0 ? "#f04438" : "#12b76a") : (E.textContent = "-", E.style.color = n);
  }
  var w = 58, k = 25, D = 35, L = wn && kn > 0 && !!Ut, Y = L ? 12 : 20, j = 118, I = 0, O = 0;
  L && (I = c - Y - j + 6, O = j - 12);
  var V = c - w - Y - (L ? j : 0), b = s - k - D, De = Kt === "N225" || Kt === "KS11";
  De && (We = !1);
  for (var T = 1 / 0, K = -1 / 0, ae = 0, te = 0, B = 0; B < f.length; B++)
    if (f[B].low < T && (T = f[B].low), f[B].high > K && (K = f[B].high), f[B].amt > ae && (ae = f[B].amt), We && f[B].mainFlow != null) {
      var kt = Math.abs(f[B].mainFlow);
      kt > te && (te = kt);
    }
  T === K && (T -= 1, K += 1);
  var X, he, be, ce, ie;
  We ? (X = b * 0.54, he = b * 0.22, ce = k + X + 6, be = b * 0.24 - 10, ie = ce + he + 4) : ae > 0 ? (X = b * 0.72, he = 0, ce = 0, be = b * 0.28, ie = k + X + 4) : (X = b, he = 0, ce = 0, be = 0, ie = 0);
  var fe = be > 0 ? ie + be : k + X;
  function ne(Oe) {
    return k + X - (Oe - T) / (K - T) * X;
  }
  a.strokeStyle = l, a.lineWidth = 1;
  for (var le = 0; le < 5; le++) {
    var Le = k + le * X / 4;
    a.beginPath(), a.moveTo(w, Le), a.lineTo(w + V, Le), a.stroke();
  }
  a.strokeStyle = "GRID";
  var St = We ? ce - 3 : ie - 2;
  a.beginPath(), a.moveTo(0, St), a.lineTo(w + V, St), a.stroke(), We && (a.beginPath(), a.moveTo(0, ie - 2), a.lineTo(w + V, ie - 2), a.stroke());
  for (var R = V / f.length, Ve = Math.max(1, R * 0.72), B = 0; B < f.length; B++) {
    var C = f[B], N = w + B * R + R / 2, Tt = C.close >= C.open, Mt = Tt ? "#f04438" : "#12b76a";
    a.strokeStyle = Mt, a.lineWidth = 1.2, a.beginPath(), a.moveTo(N, ne(C.high)), a.lineTo(N, ne(C.low)), a.stroke();
    var it = ne(C.open), Q = ne(C.close);
    a.fillStyle = Mt, a.fillRect(N - Ve / 2, Math.min(it, Q), Ve, Math.max(1, Math.abs(it - Q)));
  }
  var Z = ce + he / 2, Et = (te > 0 ? te : 1e4) * 1.15;
  function Xe(Oe) {
    return Z - Oe / Et * (he / 2 * 0.9);
  }
  if (We && he > 0) {
    a.strokeStyle = l, a.lineWidth = 1, a.strokeRect(w, ce, V, he), a.strokeStyle = i, a.setLineDash([4, 4]), a.beginPath(), a.moveTo(w, Z), a.lineTo(w + V, Z), a.stroke(), a.setLineDash([]);
    for (var B = 0; B < f.length; B++) {
      var C = f[B], N = w + B * R + R / 2;
      if (C.mainFlow != null) {
        var Re = Xe(C.mainFlow), Jt = C.mainFlow >= 0 ? Re : Z, se = Math.max(1, Math.abs(Z - Re));
        a.fillStyle = C.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", a.fillRect(N - Ve / 2, Jt, Ve, se);
      }
    }
    a.textAlign = "right", a.font = "10px sans-serif", a.fillStyle = "#f04438", a.fillText("+" + mt(Et).replace("+", ""), w - 4, ce + 10), a.fillStyle = o, a.fillText("主力", w - 4, Z + 3), a.fillStyle = "#12b76a", a.fillText("-" + mt(Et).replace("+", ""), w - 4, ce + he - 2), a.font = "9px sans-serif", a.textAlign = "right", a.fillStyle = n, a.fillText("净流入", w - 4, ce + 21), a.fillText("净流出", w - 4, ce + he - 14), a.textAlign = "left", a.fillText("0", w + 4, Z + 3);
  }
  if (ae > 0 && be > 0) {
    a.strokeStyle = l, a.lineWidth = 1, a.strokeRect(w, ie, V, be);
    for (var B = 0; B < f.length; B++) {
      var C = f[B], N = w + B * R + R / 2, Tt = C.close >= C.open, de = C.amt / ae * be * 0.88;
      a.fillStyle = Tt ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", a.fillRect(N - Ve / 2, ie + be - de, Ve, de);
    }
    a.textAlign = "right", a.font = "10px sans-serif", a.fillStyle = n, a.fillText(Jn(ae), w - 4, ie + 10), a.fillText("0", w - 4, ie + be - 2), a.font = "9px sans-serif", a.textAlign = "right", a.fillStyle = n, a.fillText("成交额", w - 4, ie + 21);
  }
  function Qe(Oe, Zt) {
    a.strokeStyle = Zt, a.lineWidth = 1.5, a.beginPath();
    for (var pn = !1, J = 0; J < Oe.length; J++)
      if (Oe[J] != null) {
        var Ce = w + J * R + R / 2, _n = ne(Oe[J]);
        pn ? a.lineTo(Ce, _n) : (a.moveTo(Ce, _n), pn = !0);
      }
    a.stroke();
  }
  Qe(g, "#eab308"), Qe(v, "#38bdf8"), Qe(h, "#a855f7"), a.textAlign = "right", a.fillStyle = o, a.font = "11px sans-serif";
  for (var le = 0; le < 5; le++)
    a.fillText((K - le * (K - T) / 4).toFixed(2), w - 4, k + le * X / 4 + 4);
  a.textAlign = "center", a.font = "10px sans-serif", a.fillStyle = o;
  for (var Be = Math.max(1, Math.floor(f.length / 4)), B = 0; B < f.length; B += Be)
    a.fillText(f[B].date, w + B * R + R / 2, s - D + 14);
  if (L) {
    var we = p + (t >= 0 && t < f.length ? t : f.length - 1), ue = Lo(we);
    if (ue) {
      var qe = e[we].close, _e = Ut, lt = _e.bins;
      a.fillStyle = "GRID", a.fillRect(I, k, O, X);
      for (var ke = 0, pe = 0; pe < lt; pe++)
        ue.dist[pe] > ke && (ke = ue.dist[pe]);
      if (ke > 0)
        for (var de = Math.max(1, X * ue.binW / (K - T)), pe = 0; pe < lt; pe++) {
          var st = ue.dist[pe];
          if (!(st <= 0)) {
            var _ = _e.pMin + (pe + 0.5) * ue.binW;
            if (!(_ < T || _ > K)) {
              var $ = ne(_), Ye = st / ke * (O - 4);
              a.fillStyle = _ <= qe ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", a.fillRect(I + 2, $ - de / 2, Ye, Math.max(1, de - 0.5));
            }
          }
        }
      a.strokeStyle = "rgba(250,204,21,.75)", a.lineWidth = 1, a.setLineDash([3, 3]);
      var Ke = ne(ue.avgCost);
      Ke >= k && Ke <= k + X && (a.beginPath(), a.moveTo(I, Ke), a.lineTo(I + O, Ke), a.stroke(), a.textAlign = "right", a.font = "9px sans-serif", a.fillStyle = "#facc15", a.fillText("成本 " + ue.avgCost.toFixed(2), I + O - 2, Ke - 3)), a.setLineDash([]), a.textAlign = "center", a.font = "10px sans-serif", a.fillStyle = n, a.fillText("筹码分布", I + O / 2, k + 13);
      var Ne = k + X;
      a.fillStyle = o, a.fillText("获利 " + (ue.profit * 100).toFixed(1) + "%", I + O / 2, Ne + 15), a.fillText("成本 " + ue.avgCost.toFixed(2), I + O / 2, Ne + 30), a.font = "9px sans-serif", a.fillText("90%[" + ue.p05.toFixed(2) + "~" + ue.p95.toFixed(2) + "]", I + O / 2, Ne + 44);
    }
  }
  var Bn = (L ? I + O : c - 10) - 59, un = k + X + 58;
  a.textAlign = "center", a.font = "9px sans-serif";
  function ge(Oe, Zt) {
    un <= s - 6 && (a.fillStyle = Zt || n, a.fillText(Oe, Bn, un)), un += 13;
  }
  if (Ct > 0 && ge("总市值 " + (Ct < 1e4 ? Ct.toFixed(0) + "亿" : (Ct / 1e4).toFixed(2) + "万亿"), o), ut > 0 && ge("流通市值 " + (ut < 1e4 ? ut.toFixed(0) + "亿" : (ut / 1e4).toFixed(2) + "万亿"), o), t >= 0 && t < f.length) {
    var C = f[t], N = w + t * R + R / 2, et = ne(C.close);
    a.strokeStyle = "REF", a.lineWidth = 1, a.setLineDash([4, 4]), a.beginPath(), a.moveTo(N, k), a.lineTo(N, fe), a.stroke(), a.beginPath(), a.moveTo(w, et), a.lineTo(L ? I + O : c - Y, et), a.stroke(), a.setLineDash([]);
    var Je = C.close >= C.open ? "#f04438" : "#12b76a";
    if (a.fillStyle = Je, a.beginPath(), a.arc(N, et, 4.5, 0, Math.PI * 2), a.fill(), a.strokeStyle = o, a.lineWidth = 2, a.beginPath(), a.arc(N, et, 4.5, 0, Math.PI * 2), a.stroke(), We && he > 0 && C.mainFlow != null) {
      var Re = Xe(C.mainFlow);
      a.fillStyle = "#facc15", a.beginPath(), a.arc(N, Re, 4, 0, Math.PI * 2), a.fill(), a.strokeStyle = o, a.lineWidth = 1.5, a.beginPath(), a.arc(N, Re, 4, 0, Math.PI * 2), a.stroke();
    }
  }
}
function Ha(e, t) {
  t && t.stopPropagation();
  var o = qn(), n = o.indexOf(e);
  n >= 0 ? o.splice(n, 1) : o.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(o)), Ge();
}
function La() {
  var e = document.getElementById("addStockInput").value, t = nn(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (wt().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var o = qt(["watchlistAdd", "watchlistAddStock"]);
  if (!o) {
    alert(sn);
    return;
  }
  Promise.resolve(o.call(xe.api, t, void 0, q ? cn(q) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Yt();
  }).catch(function(n) {
    alert("添加失败: " + (n && n.message || n));
  });
}
var Pn = !1;
function mr() {
  U.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + Yn() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', Tn()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function In() {
  if (!Pn) {
    Pn = !0;
    var e = wt();
    ao(), oo(e).then(function(t) {
      if (Pn = !1, Sn(), !t.length) {
        mr();
        return;
      }
      var o = {};
      t.forEach(function(n) {
        o[n._fc] = n;
      }), U = [], e.forEach(function(n) {
        var l = o[n];
        l && U.push(l);
      }), Ir(), Ge(), Wo(), document.getElementById("stockCount").textContent = U.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + Yn() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', Tn(), po(U).then(function() {
        Ge();
      }), go(e);
    }).catch(function() {
      Pn = !1, Sn(), mr();
    });
  }
}
var hn = "", Ht = null, Kn = !1, yr = !1, Nn = "";
function Ra() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Qr(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function eo() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Nn === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Ka(e, t) {
  var o = document.getElementById("newsModal");
  o || (o = document.createElement("div"), o.id = "newsModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Xt(o), o.onclick = function(i) {
    i.target === o && Ro();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", hn = e, Ht = null, Kn = !1, yr = !1, Nn = "", o.style.display = "flex", Pt(o), At();
  var n = Ra();
  if (Qr(e) && n)
    Nn = "fuyao", eo(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": n } }).then(function(i) {
      return i.json();
    }).then(function(i) {
      if (hn !== e) return;
      var r = i && i.code === 0 && i.data || null, d = r && r.items || [];
      function a(c) {
        return ("0" + c).slice(-2);
      }
      Ht = d.map(function(c) {
        var s = c.publish_time_ms ? new Date(c.publish_time_ms) : null, u = s ? s.getFullYear() + "-" + a(s.getMonth() + 1) + "-" + a(s.getDate()) + " " + a(s.getHours()) + ":" + a(s.getMinutes()) : "";
        return {
          title: c.title || "",
          url: c.jump_url || "",
          date: u,
          source: c.source || "",
          type: c.type === 100 ? "公告" : c.type === 2 ? "研报" : "新闻"
        };
      }), At();
    }).catch(function() {
      hn === e && (Ht = [], Kn = !0, At());
    });
  else if (Qr(e))
    yr = !0, At();
  else {
    Nn = "em", eo();
    var l = Vt();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(i) {
      return i.json();
    }).then(function(i) {
      hn === e && (Ht = i && i.items || [], At());
    }).catch(function() {
      hn === e && (Ht = [], Kn = !0, At());
    });
  }
}
function At() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", yr) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Ht === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (Kn) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Ht;
  if (!t.length) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">暂无相关资讯</div>';
    return;
  }
  var o = [], n = {};
  t.forEach(function(v) {
    var h = (v.date || "").split(" ")[0] || "--";
    n[h] || (n[h] = [], o.push(h)), n[h].push(v);
  });
  var l = ["日", "一", "二", "三", "四", "五", "六"];
  function i(v, h) {
    var y = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + v + " 12:00:00"), m = isNaN(y) ? "" : " 周" + l[y.getDay()];
    return Fe(v) + m + ' <span style="color:var(--muted);font-weight:400">' + h + "条</span>";
  }
  function r(v) {
    var h = v.type === "公告", y = v.type === "研报", m = h ? "background:rgba(56,189,248,.15);color:#38bdf8" : y ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", x = (v.date || "").split(" ")[1] || "", S = v.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Fe(v.source) + "</span>" : "", A = v.url ? '<a href="' + Fe(v.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Fe(v.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Fe(v.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + m + '">' + (h ? "公告" : y ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Fe(x) + "</span>" + S + "</div>" + A + "</div>";
  }
  var d = document.getElementById("newsModal"), a = d.firstElementChild;
  a.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var c = Math.ceil(t.length / 2) || 1, s = [];
  o.forEach(function(v) {
    for (var h = n[v], y = Math.max(1, Math.min(h.length, c)), m = 0; m < h.length; m += y) {
      var x = h.slice(m, m + y);
      s.push({ day: v, items: x, cnt: x.length });
    }
  });
  var u = [[], []], p = 0;
  s.forEach(function(v) {
    var h = p >= c ? 1 : 0;
    u[h].push(v), p += v.cnt;
  });
  function f(v) {
    return v.map(function(h) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + i(h.day, h.cnt) + "</div>" + h.items.map(r).join("");
    }).join("");
  }
  function g(v, h) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (h ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + v + "</div>";
  }
  e.innerHTML = g(f(u[0]), !1) + g(f(u[1]), !0);
}
function Ro() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function Ko() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function No() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function nr() {
  var e = Object.keys(jt()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var o = document.getElementById("alertBtn");
  o && o.classList.toggle("on", e > 0);
}
function Na(e, t, o) {
  var n = jt(), l = parseFloat(o);
  n[e] || (n[e] = {}), isNaN(l) || l <= 0 ? delete n[e][t] : n[e][t] = l, !n[e].hi && !n[e].lo && delete n[e], br(n), No();
}
function Oa(e) {
  var t = jt();
  delete t[e], br(t), Kr();
}
function Wa() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Xt(e), e.onclick = function(t) {
    t.target === e && Oo();
  }), Kr(), e.style.display = "flex", Pt(e);
}
function Oo() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Kr() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = jt(), o = wt(), n = {};
    U.forEach(function(r) {
      n[r._fc] = r.name || r.symbol;
    });
    var l = o.slice();
    if (Object.keys(t).forEach(function(r) {
      l.indexOf(r) < 0 && l.push(r);
    }), !l.length) {
      e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">先添加自选股</div>';
      return;
    }
    var i = '<div style="display:flex;align-items:center;gap:6px;padding:4px 2px;border-bottom:1px solid var(--border-soft);color:var(--muted);font-size:11px"><span style="flex:1;min-width:0">股票 / 现价</span><span style="width:86px">上限价</span><span style="width:86px">下限价</span><span style="width:24px"></span></div>';
    l.forEach(function(r) {
      for (var d = t[r] || {}, a = null, c = 0; c < U.length; c++)
        if (U[c]._fc === r) {
          a = U[c];
          break;
        }
      var s = a && a.price ? a.price.toFixed(2) : "--", u = Fe(n[r] || r);
      i += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + u + ' <span style="color:var(--muted);font-size:10px">' + Fe(r) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + s + '</b></span><input type="number" step="any" value="' + (d.hi || "") + `" placeholder="上限" onchange="setAlert('` + ht(r) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (d.hi && a && a.price >= d.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (d.lo || "") + `" placeholder="下限" onchange="setAlert('` + ht(r) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (d.lo && a && a.price <= d.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + ht(r) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = i;
  }
}
function Wo() {
  var e = jt();
  if (Object.keys(e).length) {
    var t = Ko(), o = [];
    U.forEach(function(n) {
      var l = e[n._fc];
      !l || !n.price || (l.hi && n.price >= l.hi ? t[n._fc] !== "hi" && (t[n._fc] = "hi", o.push(n._fc + " 触及上限 " + l.hi + "（现价 " + n.price + "）")) : t[n._fc] === "hi" && n.price < l.hi && delete t[n._fc], l.lo && n.price <= l.lo ? t[n._fc] !== "lo" && (t[n._fc] = "lo", o.push(n._fc + " 跌破下限 " + l.lo + "（现价 " + n.price + "）")) : t[n._fc] === "lo" && n.price > l.lo && delete t[n._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), o.length && Uo(o);
  }
}
var to = null;
function Uo(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(o) {
    return Fe(o);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(to), to = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(o) {
    try {
      new Notification("到价提醒", { body: o });
    } catch {
    }
  });
}
nr();
ln();
var ct = null;
function Sn() {
  if (ct && clearTimeout(ct), zt()) {
    ct = setTimeout(Sn, 2e3);
    return;
  }
  if (!ye()) {
    ct = setTimeout(Sn, 6e4);
    return;
  }
  ct = setTimeout(function() {
    In();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var xe = null, W = null;
function Xt(e) {
  (W || document.body).appendChild(e);
}
function qt(e) {
  for (var t = xe && xe.api || {}, o = 0; o < e.length; o++)
    if (typeof t[e[o]] == "function") return t[e[o]];
  return null;
}
function jo() {
  var e = xe && xe.api || {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), o = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, o]).then(function(n) {
    var l = n[0] && n[0].groups || [], i = n[1] || {}, r = i.symbols || i.list || [];
    fr = {};
    var d = [], a = {};
    l.forEach(function(f) {
      !f || !f.name || (fr[f.name] = f.id, a[f.name] = { name: f.name, codes: [] }, d.push(a[f.name]));
    });
    function c(f) {
      return String(typeof f == "string" ? f : f && (f.symbol || f.code) || "").toUpperCase();
    }
    function s(f) {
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
    var u = {};
    l.forEach(function(f) {
      f && f.id != null && (u[String(f.id)] = a[f.name]);
    });
    var p = [];
    r.forEach(function(f) {
      var g = c(f);
      !g || p.indexOf(g) >= 0 || (p.push(g), s(f).forEach(function(v) {
        var h = u[v];
        h && h.codes.indexOf(g) < 0 && h.codes.push(g);
      }));
    }), p.length && (mn = p), vt = d, q && !Dt(q) && (q = null);
  });
}
function Yt() {
  return jo().then(function() {
    En(), Ge();
  });
}
function no() {
  gt(), Wt() && er();
}
var zn = null;
function Ua() {
  if (zn) return zn;
  var e = {}, t = {}, o = !1;
  try {
    for (var n = 0; n < document.styleSheets.length; n++) {
      var l = null;
      try {
        l = document.styleSheets[n].cssRules;
      } catch {
        continue;
      }
      if (l)
        for (var i = 0; i < l.length; i++) {
          var r = l[i];
          if (!(!r.selectorText || !r.style)) {
            var d = r.selectorText, a = d === "html.dark" || d === ".dark" || d === "html.dark:root", c = d === ":root" || d === "html" || d === ":root:root" || d === "html:root";
            if (!(!a && !c))
              for (var s = 0; s < r.style.length; s++) {
                var u = r.style[s];
                u.charCodeAt(0) !== 45 || u.charCodeAt(1) !== 45 || (a ? (t[u] = r.style.getPropertyValue(u).trim(), o = !0) : e[u] = r.style.getPropertyValue(u).trim());
              }
          }
        }
    }
  } catch {
  }
  return o && (zn = { light: e, dark: t }), zn;
}
function ja() {
  if (W) {
    var e = Ua(), t = e ? Ar() === "light" ? e.light : e.dark : null, o = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var n = 0; n < o.length; n++) {
        var l = t[o[n][0]];
        l && W.style.setProperty(o[n][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && W.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && W.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var i = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], r = 0; r < i.length; r++) W.style.removeProperty(i[r]);
  }
}
var Ue = null;
function Vn(e, t) {
  Ue = null;
  var o = document.getElementById("klineModal");
  !o || o.dataset.owner !== "wl" || o.style.display !== "flex" || zt() || e !== Kt || (zr(e), Ue = setTimeout(function() {
    Vn(e, t);
  }, Qt === e && M.length ? t : 15e3));
}
function Ga(e) {
  Go(), Ue = setTimeout(function() {
    Vn(e, ye() ? 6e5 : 36e5);
  }, ye() ? 6e5 : 36e5);
}
function Go() {
  Ue && (clearTimeout(Ue), Ue = null);
}
function zt() {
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
function Va(e, t) {
  W = e, xe = t || null;
  var o = e.id;
  e.id = "wl-root", e.innerHTML = Yo;
  try {
    var n = getComputedStyle(document.body).fontFamily;
    n && (e.style.fontFamily = n);
  } catch {
  }
  try {
    if (!document.getElementById("wl-page-style"))
      if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype && document.adoptedStyleSheets) {
        var l = new CSSStyleSheet();
        l.__wlSheet = !0, l.replaceSync(ar), document.adoptedStyleSheets = document.adoptedStyleSheets.concat([l]), document.head.appendChild(Object.assign(document.createElement("style"), { id: "wl-page-style", textContent: "" }));
      } else {
        var i = document.createElement("style");
        i.id = "wl-page-style", i.textContent = ar, document.head.appendChild(i);
      }
  } catch {
    var r = document.createElement("style");
    r.id = "wl-page-style", r.textContent = ar, document.head.appendChild(r);
  }
  window.addEventListener("resize", no);
  var d = null, a = null;
  try {
    window.MutationObserver && (a = new MutationObserver(function() {
      fn() === "auto" && ln();
    }), a.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }));
  } catch {
  }
  try {
    window.ResizeObserver && e.parentElement && (d = new ResizeObserver(function() {
      gt();
    }), d.observe(e.parentElement));
  } catch {
  }
  return ro.forEach(function(c) {
    window[c[0]] = c[1];
  }), ln(), Tn(), Wt(), gt(), jo().then(function() {
    Wt(), gt(), In(), nr();
  }), function() {
    if (window.removeEventListener("resize", no), d)
      try {
        d.disconnect();
      } catch {
      }
    if (a)
      try {
        a.disconnect();
      } catch {
      }
    ct && clearTimeout(ct), Me && clearInterval(Me), Ee && clearInterval(Ee), ["sparkModal", "modal5d", "klineModal", "alertModal"].forEach(function(u) {
      var p = document.getElementById(u);
      p && (p.dataset.owner === "wl" || u === "alertModal") && p.remove();
    }), ro.forEach(function(u) {
      try {
        delete window[u[0]];
      } catch {
        window[u[0]] = void 0;
      }
    });
    var s = document.getElementById("wl-page-style");
    s && s.remove();
    try {
      document.adoptedStyleSheets && (document.adoptedStyleSheets = document.adoptedStyleSheets.filter(function(u) {
        return u.__wlSheet !== !0;
      }));
    } catch {
    }
    o ? e.id = o : e.removeAttribute("id"), e.innerHTML = "", W = null, xe = null;
  };
}
var ro = [
  ["getPriceAlerts", jt],
  ["saveAlerts", br],
  ["exportWatchlist", $o],
  ["importWatchlistFile", Qo],
  ["dataDateStr", Yn],
  ["updTradeStatus", Tn],
  ["isTradingTime", ye],
  ["isIndexCode", Gt],
  ["isNoFlow", Ft],
  ["isEtfCode", wr],
  ["formatMoneyUnit", Jn],
  ["saveSessionItem", Nt],
  ["getSessionItem", Zn],
  ["themeCardBg", at],
  ["setupHdCanvas", bt],
  ["getList", wt],
  ["saveList", na],
  ["normalizeCode", nn],
  ["boardTagHtml", kr],
  ["toTQ", dn],
  ["parseQuoteText", $n],
  ["fetchQuotes", oo],
  ["fetchMarketIndices", ao],
  ["renderIndexBubbles", dr],
  ["openIndexModal", ra],
  ["emJsonp", io],
  ["parseTxMinuteResp", cr],
  ["fetchIntraday", Sr],
  ["fetch5DayTrends", lo],
  ["fetchEastmoney5DayTrends", so],
  ["fetchIntradayFundFlow", Er],
  ["fetchRemoteIntradayFundFlow", co],
  ["fetchDailyFundFlow", fo],
  ["fetchRemoteDailyFundFlow", uo],
  ["fetchKline", Mn],
  ["enrichMultiDayData", po],
  ["toggleDir", oa],
  ["renderToggles", Ir],
  ["toggleCol", aa],
  ["toggleColDD", ia],
  ["closeColDD", On],
  ["fmt", vo],
  ["getDir", ho],
  ["fetchTdxMainFlow", go],
  ["tdxFlowMap", Qn],
  ["sortedData", mo],
  ["buildGridCSS", yo],
  ["render", Ge],
  ["doSort", la],
  ["loadGroups", sa],
  ["saveGroups", da],
  ["tspGroupWrites", _r],
  ["tspGroupId", cn],
  ["escHtml", Fe],
  ["escJs", ht],
  ["groupByName", Dt],
  ["renderGroupBar", En],
  ["updateTableH", gt],
  ["selectGroup", xo],
  ["createGroup", ca],
  ["renameGroup", fa],
  ["deleteGroup", ua],
  ["openBatchAddDialog", pa],
  ["closeBatchAdd", Wn],
  ["batchToggleAll", va],
  ["batchUpdateCount", bo],
  ["batchAddConfirm", ha],
  ["loadSpark", wo],
  ["drawSpark", ko],
  ["loadKlineThumb", Un],
  ["drawKlineThumb", ur],
  ["formatFlowMoney", mt],
  ["toggleFlowLine", xa],
  ["updateHeaderFlowValues", an],
  ["getMinuteIndex", Fr],
  ["refreshSparkData", jn],
  ["retrySparkFlow", ba],
  ["bringModalFront", Pt],
  ["openSparkModal", Dr],
  ["closeSparkModal", To],
  ["onSparkHover", Mo],
  ["drawBigSpark", $e],
  ["toggle5dVolume", wa],
  ["update5dVolBtn", Pr],
  ["refresh5DayData", vr],
  ["open5DayModal", ka],
  ["parseAndPrepare5DayData", Eo],
  ["close5DayModal", Io],
  ["on5DayHover", Hn],
  ["draw5DayChart", Ze],
  ["syncKlineBtnState", Ln],
  ["openKlineModal", Sa],
  ["loadKlineData", zr],
  ["closeKlineModal", Bo],
  ["loadKlineBoards", _o],
  ["loadKlineEvents", Ta],
  ["openSettingsModal", Ma],
  ["closeSettingsModal", Ea],
  ["saveProxyBase", Ia],
  ["saveFuyaoKey", Ba],
  ["applyAutoScale", Wt],
  ["toggleAutoScale", _a],
  ["getThemeMode", fn],
  ["resolvedTheme", Ar],
  ["applyTheme", ln],
  ["setThemeMode", Fo],
  ["cycleTheme", Ca],
  ["redrawForScaleChange", er],
  ["toggleWatch", Fa],
  ["removeSparkUnderlay", Hr],
  ["sparkFreezeUnderlay", Po],
  ["closeEtfHoldPop", tr],
  ["sparkNameClick", Pa],
  ["ehSortBy", za],
  ["ehArrow", en],
  ["ehHeaderHtml", zo],
  ["renderEtfHoldRows", rn],
  ["applyEtfQuotes", Ao],
  ["openEtfHoldPop", Lr],
  ["setKlineZoom", Aa],
  ["calcMA", Rn],
  ["klineCandleAreaW", Rr],
  ["initChipDist", Ho],
  ["computeChipDist", Lo],
  ["onKlineHover", gr],
  ["drawKlineChart", je],
  ["togglePin", Ha],
  ["addStock", La],
  ["showFetchError", mr],
  ["loadData", In],
  ["openNewsModal", Ka],
  ["renderNewsBody", At],
  ["closeNewsModal", Ro],
  ["getAlertFired", Ko],
  ["requestNotifyPermission", No],
  ["updateAlertBadge", nr],
  ["setAlert", Na],
  ["removeAlert", Oa],
  ["openAlertModal", Wa],
  ["closeAlertModal", Oo],
  ["renderAlertRows", Kr],
  ["checkPriceAlerts", Wo],
  ["fireAlertBanner", Uo],
  ["scheduleNextRefresh", Sn]
];
const Xa = {
  id: "tickflow.watchlist",
  apiVersion: 1,
  routes: [
    {
      id: "watchlist",
      path: "/watchlist-quotes",
      mount: (e) => Va(e, qo)
    }
  ],
  navigation: [
    { id: "watchlist", routeId: "watchlist", label: "自选股行情", icon: "Star" }
  ]
};
export {
  Xa as default
};
