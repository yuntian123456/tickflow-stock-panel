const Ho = window.__TSP_EXT__, Qn = `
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
`, Lo = `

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
var Wn = "https://qt.gtimg.cn/q=", er = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Ko = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", xn = "b2884a393a59ad64002292a3e90d46a5", Xr = {}, _ = {}, At = localStorage.getItem("show5dVolume") !== "false", ur = "priceAlerts";
function Un() {
  try {
    var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
    return Array.isArray(e) ? e : [];
  } catch {
    return [];
  }
}
function Ot() {
  try {
    var e = JSON.parse(localStorage.getItem(ur) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function pr(e) {
  if (localStorage.setItem(ur, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Jn();
}
function No() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: vt(),
    groups: st,
    pins: Un(),
    alerts: Ot()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), a = document.createElement("a");
  a.href = URL.createObjectURL(t), a.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", a.click(), setTimeout(function() {
    URL.revokeObjectURL(a.href);
  }, 1e3);
  var n = document.getElementById("backupStatus");
  n && (n.textContent = "已导出 " + e.list.length + " 只自选股", n.style.color = "#12b76a");
}
function Ro(e) {
  var t = e.files && e.files[0];
  if (t) {
    var a = new FileReader();
    a.onload = function() {
      var n = document.getElementById("backupStatus");
      try {
        var o = JSON.parse(a.result);
        if (!Array.isArray(o.list) || !o.list.length) throw new Error("文件中无自选股");
        un = o.list.slice(), Array.isArray(o.groups) && (st = o.groups), Array.isArray(o.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(o.pins)), o.alerts && typeof o.alerts == "object" && localStorage.setItem(ur, JSON.stringify(o.alerts)), q = null, localStorage.removeItem("wlCurrentGroup");
        var i = Ut(["watchlistSet"]);
        i && Promise.resolve(i.call(ve.api, {
          symbols: un.map(function(r) {
            return { symbol: r };
          }),
          groups: st.map(function(r, l) {
            return { id: nn(r.name) || "imp" + l, name: r.name };
          })
        })).then(function() {
          return jt();
        }), Tn(), n && (n.textContent = "已导入 " + o.list.length + " 只自选股" + (i ? "" : "(宿主未开放写入, 仅本次会话生效)"), n.style.color = "#12b76a");
      } catch (r) {
        n && (n.textContent = "导入失败: " + (r.message || r), n.style.color = "#f04438");
      }
      e.value = "";
    }, a.readAsText(t);
  }
}
function jn() {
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
function bn() {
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
    var o = t.getFullYear(), i = new Date(o, 2, 1), r = new Date(o, 10, 1), l = new Date(o, 2, 1 + (7 - i.getDay()) % 7 + 7), d = new Date(o, 10, 1 + (7 - r.getDay()) % 7);
    return t >= l && t < d ? n >= 1290 || n <= 240 : n >= 1350 || n <= 300;
  }
  if (e === "N225")
    return n >= 480 && n <= 630 || n >= 690 && n <= 870;
  if (e === "KS11")
    return n >= 480 && n <= 870;
  var s = e ? e.indexOf(".HK") >= 0 || e.toLowerCase().startsWith("hk") : !1;
  return s ? n >= 540 && n <= 720 || n >= 780 && n <= 970 : e ? n >= 555 && n <= 690 || n >= 780 && n <= 900 : n >= 480 && n <= 975;
}
var Oo = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Wt(e) {
  return e ? Oo.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function Tt(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Wt(e) : !0;
}
function hr(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Gn(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function et(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Vn(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var a = JSON.parse(t);
    return a ? a.data : null;
  } catch {
    return null;
  }
}
var dn = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function Mt(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, a = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return a || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function ht(e) {
  var t = e.getBoundingClientRect(), a = window.devicePixelRatio || 1, n = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, o = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(n * a), e.height = Math.round(o * a);
  var i = e.getContext("2d");
  return i.resetTransform && i.resetTransform(), i.scale(a, a), { ctx: i, w: n, h: o, dpr: a };
}
var Wo = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], un = Wo.slice(), en = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function vt() {
  return un;
}
function Uo(e) {
  un = e.slice();
}
function Yt(e) {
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
function vr(e, t) {
  var a = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function tn(e, t) {
  var a = String(e).split("."), n = a[0], o = a[1] || "";
  return o === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + n : "hk" + n : o === "US" ? "us" + n : o === "BJ" ? "bj" + n : o === "SH" ? "sh" + n : o === "SZ" ? "sz" + n : e;
}
function Xn(e) {
  for (var t = [], a = /v_(\w+)="([^"]*)"/g, n; (n = a.exec(e)) !== null; ) {
    var o = n[1], i = n[2].split("~");
    if (!(i.length < 35 || !i[1])) {
      var r = i[2] || "";
      if (r) {
        var l = o.startsWith("us"), d = o.startsWith("hk") || o.startsWith("r_hk") || !l && r.length === 5, s = l ? r.split(".")[0] + ".US" : r + (d ? ".HK" : o.startsWith("sh") ? ".SH" : o.startsWith("bj") ? ".BJ" : ".SZ");
        l && (Xr[s] = r);
        var u = +i[3] || 0, c = +i[4] || 0, p = u > 0 && c > 0 ? +(u - c).toFixed(3) : +i[31] || 0, f = u > 0 && c > 0 ? +((u - c) / c * 100).toFixed(2) : +i[32] || 0, g = parseFloat(i[45]) || 0, h = parseFloat(i[44]) || 0;
        g === 0 && (g = h);
        var v = +i[37] || 0, w = d || l ? v / 1e4 : v, m = +i[38] || 0, y = h || g;
        m === 0 && w > 0 && y > 0 && (m = +(w / (y * 100)).toFixed(2)), t.push({
          _fc: s,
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
          amount_wan: w,
          turnover_pct: m,
          pe_ttm: +i[39] || 0,
          amplitude_pct: +i[43] || 0,
          mcap_yi: g,
          float_mcap_yi: h,
          float_ratio: g > 0 ? +(h / g * 100).toFixed(2) : 0,
          pb: l ? +i[41] || 0 : +i[46] || 0,
          vol_ratio: d || l ? null : +i[49] || 0,
          pe_static: +i[52] || 0,
          pe_dynamic: +i[53] || 0,
          ytd_change: d || l ? null : +i[62] || 0,
          change_5d: d || l ? null : +i[63] || 0,
          change_20d: d || l ? null : +i[70] || 0,
          change_60d: d || l ? null : +i[71] || 0,
          change_120d: null,
          dividend_yield: l ? +i[47] || 0 : +i[64] || 0,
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
function qr(e) {
  for (var t = [], a = 0; a < e.length; a += 50)
    t.push(e.slice(a, a + 50).map(function(n) {
      return tn(n, !0);
    }).join(","));
  return Promise.all(t.map(function(n) {
    return fetch(Wn + n + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
      return o.arrayBuffer();
    }).then(function(o) {
      try {
        return new TextDecoder("gbk").decode(o);
      } catch {
        return new TextDecoder("utf-8").decode(o);
      }
    }).then(Xn);
  })).then(function(n) {
    return [].concat.apply([], n);
  });
}
function Yr() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Wn + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    dn.forEach(function(i) {
      if (i.type === "cn") {
        var r = a[i.id] || (i.altId ? a[i.altId] : "");
        if (r) {
          var l = r.split("~");
          if (l.length >= 33) {
            var d = +l[3] || 0, s = +l[4] || 0;
            i.price = d, i.last_close = s, i.change_pct = d > 0 && s > 0 ? +((d - s) / s * 100).toFixed(2) : +l[32] || 0;
          }
        }
      } else if (i.id === "gzN225") {
        var r = a.gzN225;
        if (r) {
          var l = r.split("~");
          if (l.length >= 6) {
            i.price = +l[3] || 0, i.change_pct = +l[5] || 0;
            var u = +l[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - u).toFixed(2) : 0;
          }
        }
      } else if (i.id === "gzKS11") {
        var r = a.gzKS11 || a.gzKOSPI;
        if (r) {
          var l = r.split("~");
          if (l.length >= 6) {
            i.price = +l[3] || 0, i.change_pct = +l[5] || 0;
            var u = +l[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - u).toFixed(2) : 0;
          }
        }
      }
    }), tr();
  }).catch(function() {
    tr();
  });
}
function tr() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    dn.forEach(function(a) {
      var n = a.change_pct > 0 ? "up" : a.change_pct < 0 ? "down" : "flat", o = a.change_pct > 0 ? "+" : "", i = a.code === "000001.SH" && a.price ? a.price.toFixed(2) : "", r = a.change_pct != null && !isNaN(a.change_pct) ? o + a.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + n + `" onclick="openIndexModal('` + a.code + `')" title="` + a.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + a.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + a.code + "', '" + a.name + `')" style="cursor:pointer">` + a.shortName + '</span><span class="ib-val">' + i + '</span><span class="ib-pct" title="' + a.name + ' · 点击查看分时图">' + r + "</span></div>";
    }), e.innerHTML = t;
  }
}
function jo(e) {
  for (var t = null, a = 0; a < dn.length; a++)
    if (dn[a].code === e) {
      t = dn[a];
      break;
    }
  t && Tr(t.code, t.name, t.last_close || 0);
}
function gt() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("wl.proxyBase") || localStorage.getItem("moneyflow.api");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Ar = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function wn(e, t, a, n) {
  var o = 0;
  function i() {
    if (o >= Ar.length) {
      n(null);
      return;
    }
    var r = Ar[o++], l = !1, d = null, s = document.createElement("script");
    s.id = t, s.referrerPolicy = "no-referrer";
    function u() {
      if (l) return !0;
      l = !0, clearTimeout(d);
      var c = document.getElementById(t);
      return c && c.remove(), delete window[t], !1;
    }
    d = setTimeout(function() {
      u() || i();
    }, a || 4e3), window[t] = function(c) {
      u() || n(c);
    }, s.onerror = function() {
      u() || i();
    }, s.src = r + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(s);
  }
  i();
}
function nr(e, t) {
  if (!e || e.code !== 0) return null;
  for (var a = (e.data || {})[t] || {}, n = (a.data || {}).data || [], o = [], i = [], r = [], l = [], d = 0, s = 0; s < n.length; s++) {
    var u = n[s].split(" ");
    if (!(u.length < 4)) {
      l.push(u[0]), o.push(+u[1]);
      var c = +u[2] || 0, p = +u[3] || 0;
      r.push(c), i.push(Math.max(0, p - d)), d = p;
    }
  }
  var f = (a.qt || {})[t] || [];
  return {
    prices: o,
    amounts: i,
    cumVols: r,
    rawTimes: l,
    last_close: f.length > 4 && +f[4] || 0,
    turnover_pct: f.length > 38 && +f[38] || 0
  };
}
function gr(e, t) {
  var a = _[e];
  if (a && a.prices && a.prices.length > 0 && a.priceTs && (!Be(e) || Date.now() - a.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(a);
  if (e === "N225" || e === "KS11") {
    let d = function(c) {
      if (!c || !c.data || !c.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var p = c.data.trends, f = [], g = [], h = [], v = [], w = +c.data.preClose || 0, m = 0; m < p.length; m++) {
        var y = p[m].split(","), b = (y[0].split(" ")[1] || "").replace(":", "");
        v.push(b), f.push(parseFloat(y[2]) || 0), g.push(parseFloat(y[6]) || 0), h.push(parseFloat(y[5]) || 0);
      }
      var k = { prices: f, amounts: g, cumVols: h, rawTimes: v, last_close: w, turnover_pct: 0 };
      return _[e] = Object.assign({}, k, { priceTs: Date.now() }), k;
    }, s = function() {
      var c = "/api/qt/stock/trends2/get?secid=" + n + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + xn;
      return new Promise(function(p) {
        wn(c, "cb_idx_trends_" + Date.now(), 4e3, function(f) {
          p(d(f));
        });
      });
    }, u = function() {
      var c = gt();
      return fetch(c + "/em/trends?secid=" + n + "&ndays=1", { cache: "no-cache" }).then(function(p) {
        return p.json();
      }).then(function(p) {
        return p && p.data && p.data.trends && p.data.trends.length ? d({ data: p.data }) : Go(n).then(function(f) {
          if (f && f.rows && f.rows.length >= 2) {
            var g = [], h = [];
            return f.rows.forEach(function(v) {
              var w = ("0" + new Date(v.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(v.t * 1e3).getUTCMinutes()).slice(-2);
              h.push(w), g.push(v.price);
            }), { prices: g, amounts: [], cumVols: [], rawTimes: h, last_close: f.preClose, turnover_pct: 0 };
          }
          return s();
        });
      }).catch(function() {
        return s();
      });
    };
    var n = e === "N225" ? "100.N225" : "100.KS11", o = "gz" + e;
    return fetch(er + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var p = c && c.code === 0 && c.data ? c.data[o] || {} : {}, f = (p.data || {}).data || [], g = [], h = [], v = [], w = [], m = 0, y = 0; y < f.length; y++) {
        var b = f[y].split(" ");
        if (!(b.length < 4)) {
          w.push(b[0]), g.push(+b[1]);
          var k = +b[2] || 0, x = +b[3] || 0;
          v.push(k), h.push(Math.max(0, x - m)), m = x;
        }
      }
      if (g.length) {
        var S = (p.qt || {})[o] || [], F = { prices: g, amounts: h, cumVols: v, rawTimes: w, last_close: S.length > 4 && +S[4] || 0, turnover_pct: 0 };
        return _[e] = Object.assign({}, F, { priceTs: Date.now() }), F;
      }
      return u();
    }).catch(function() {
      return u();
    });
  }
  var i = tn(e, !1);
  if (Fn[e] && Date.now() < Fn[e]) return Promise.resolve(r());
  function r() {
    return Fn[e] = Date.now() + 6e4, { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function l(d) {
    return _[e] || (_[e] = {}), Object.assign(_[e], d, { priceTs: Date.now() }), d;
  }
  return fetch(er + i + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
    return d.json();
  }).then(function(d) {
    var s = nr(d, i);
    return s && s.prices.length ? l(s) : i === "sh000680" ? fetch(er + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(u) {
      return u.json();
    }).then(function(u) {
      var c = nr(u, "sh000688");
      return c && c.prices.length ? (c.turnover_pct = 0, l(c)) : r();
    }) : r();
  });
}
function Jr(e, t) {
  if (!Be(e) && _[e] && _[e].day5Trends) {
    t(_[e].day5Trends);
    return;
  }
  var a = e.indexOf(".HK") >= 0, n = /\.US$/.test(e), o = tn(e, !1);
  fetch(Ko + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(i) {
    return i.json();
  }).then(function(i) {
    if (!i || i.code !== 0 || !i.data || !i.data[o])
      throw new Error("tx empty");
    var r = i.data[o], l = r.data, d = [];
    if (Array.isArray(l) ? l.forEach(function(c) {
      if (c) {
        var p = (c.date || "").replace(/[^\d]/g, "");
        d.push({ dateKey: p, itemObj: c });
      }
    }) : l && typeof l == "object" && Object.keys(l).forEach(function(c) {
      var p = l[c] || {}, f = (p.date || c || "").replace(/[^\d]/g, "");
      d.push({ dateKey: f, itemObj: p });
    }), !d.length) throw new Error("no dayList");
    d.sort(function(c, p) {
      return c.dateKey.localeCompare(p.dateKey);
    });
    var s = [];
    if (d.forEach(function(c) {
      for (var p = c.itemObj || {}, f = p.data || [], g = c.dateKey, h = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, v = 0, w = 0, m = 0; m < f.length; m++) {
        var y = f[m].split(" ");
        if (!(y.length < 2)) {
          var b = y[0].replace(/[^\d]/g, "");
          if (b.length < 4 && (b = ("0000" + b).slice(-4)), !(!a && !n && b > "1500") && !(n && b > "1600") && !(b < "0930")) {
            var k = h + " " + b.substring(0, 2) + ":" + b.substring(2, 4), x = parseFloat(y[1]) || 0, S = parseFloat(y[2]) || 0, F = m === 0 ? S : Math.max(0, S - v);
            v = S;
            var A = 0;
            if (y.length >= 4 && parseFloat(y[3]) > 0) {
              var C = parseFloat(y[3]);
              A = m === 0 ? C : Math.max(0, C - w), w = C;
            } else
              A = F * (a ? 1 : 100) * x;
            s.push(k + "," + x + "," + x + "," + x + "," + x + "," + F + "," + A + "," + x);
          }
        }
      }
    }), !s.length) throw new Error("trends empty");
    var u = { trends: s };
    _[e] || (_[e] = {}), _[e].day5Trends = u, et("trends5d_" + e, u), t(u);
  }).catch(function() {
    if (n) {
      t(_[e] && _[e].day5Trends || null);
      return;
    }
    Zr(e, t);
  });
}
function Zr(e, t) {
  var a = Vn("trends5d_" + e), n = e.indexOf(".HK") >= 0, o = e.split("."), i = o[0], r = o[1] || "", l = n ? "116." + ("00000" + i.replace(/[^\d]/g, "")).slice(-5) : (r === "SH" || i.charAt(0) === "6" || i.charAt(0) === "9" ? "1." : "0.") + i, d = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = gt(), u = "/api/qt/stock/trends2/get?secid=" + l + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + xn;
  fetch(s + "/em/trends?secid=" + l + "&ndays=5", { cache: "no-cache" }).then(function(c) {
    return c.json();
  }).then(function(c) {
    if (!c || !c.data || !c.data.trends) throw new Error("proxy empty");
    _[e] || (_[e] = {}), _[e].day5Trends = c.data, et("trends5d_" + e, c.data), t(c.data);
  }).catch(function() {
    wn(u, d, 9e3, function(c) {
      if (!c || !c.data || !c.data.trends) {
        t(a || null);
        return;
      }
      _[e] || (_[e] = {}), _[e].day5Trends = c.data, et("trends5d_" + e, c.data), t(c.data);
    });
  });
}
var Te = "", cn = "em", Z = { em: 0, tdx: 0, jsonp: 0 }, Z = { em: 0, tdx: 0, jsonp: 0 }, mr = "";
function yr(e, t) {
  if (Tt(e)) {
    t([]);
    return;
  }
  var a = Date.now();
  if (_[e] && _[e].fundFlow && _[e].fundFlow.length > 0) {
    var n = _[e].fundFlow;
    if (n[0] && n[0].super === void 0 && n[0].sup !== void 0) {
      for (var o = 0; o < n.length; o++)
        n[o].super = n[o].sup, delete n[o].sup;
      try {
        et("fflow_" + e, n);
      } catch {
      }
    }
  }
  if (!Be(e) && _[e] && _[e].fundFlow && _[e].fundFlow.length > 0) {
    Te = "", t(_[e].fundFlow);
    return;
  }
  if (_[e] && _[e].fundFlow && _[e].flowTs && a - _[e].flowTs < 1e4) {
    t(_[e].fundFlow);
    return;
  }
  $r(e, t);
}
function $r(e, t) {
  var a = Vn("fflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", l = r + o, d = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + l + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + xn, u = gt(), c = Date.now(), p = Z.em <= c, f = Z.tdx <= c, g = Z.jsonp <= c, h = function() {
    Te = Te || "东财数据不可用", t(a && a.length > 0 ? a : []);
  }, v = function() {
    if (!g) {
      h();
      return;
    }
    wn(s, d, 4e3, function(m) {
      if (!m || !m.data || !m.data.klines || !m.data.klines.length) {
        Z.jsonp = Date.now() + 18e4, h();
        return;
      }
      Z.jsonp = 0, Te = "", cn = "em";
      for (var y = [], b = m.data.klines, k = 0; k < b.length; k++) {
        var x = b[k].split(",");
        if (!(x.length < 6)) {
          var S = x[0].split(" ")[1] || x[0];
          y.push({
            time: S.replace(":", ""),
            timeFull: S,
            mIdx: fn(S, "cn"),
            main: parseFloat(x[1]) || 0,
            small: parseFloat(x[2]) || 0,
            mid: parseFloat(x[3]) || 0,
            large: parseFloat(x[4]) || 0,
            super: parseFloat(x[5]) || 0
          });
        }
      }
      _[e] || (_[e] = {}), _[e].fundFlow = y, _[e].flowTs = Date.now(), et("fflow_" + e, y), t(y);
    });
  }, w = function() {
    if (!f) {
      v();
      return;
    }
    fetch(u + "/tdx/fflow/intraday?secid=" + l, { cache: "no-cache" }).then(function(m) {
      return m.ok ? m.json() : null;
    }).then(function(m) {
      var y = m && m.rows || [], b = m && m.data_date || "";
      if (y.length < 2 || b !== jn()) {
        Z.tdx = Date.now() + 18e4, v();
        return;
      }
      Z.tdx = 0, mr = b, cn = "tdx";
      for (var k = [], x = 0; x < y.length; x++) {
        var S = String(y[x].date || ""), F = S.split(" ")[1] || S;
        k.push({
          time: F.replace(":", ""),
          timeFull: F,
          mIdx: fn(F, "cn"),
          main: parseFloat(y[x].main) || 0,
          small: parseFloat(y[x].small) || 0,
          mid: parseFloat(y[x].medium) || 0,
          large: parseFloat(y[x].large) || 0,
          super: parseFloat(y[x].super) || 0,
          approx: !0
        });
      }
      Te = "", _[e] || (_[e] = {}), _[e].fundFlow = k, _[e].flowTs = Date.now(), et("fflow_" + e, k), t(k);
    }).catch(function() {
      Z.tdx = Date.now() + 18e4, v();
    });
  };
  if (!p) {
    w();
    return;
  }
  fetch(u + "/em/fflow?secid=" + l + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(m) {
    return m.json().then(function(y) {
      return { ok: m.ok, d: y };
    });
  }).then(function(m) {
    var y = m.d && m.d.rows || [];
    if (!y.length) {
      Z.em = Date.now() + 18e4, w();
      return;
    }
    Z.em = 0, cn = "em";
    for (var b = [], k = 0; k < y.length; k++) {
      var x = String(y[k].date || ""), S = x.split(" ")[1] || x;
      b.push({
        time: S.replace(":", ""),
        timeFull: S,
        mIdx: fn(S, "cn"),
        main: parseFloat(y[k].main) || 0,
        small: parseFloat(y[k].small) || 0,
        mid: parseFloat(y[k].medium) || 0,
        large: parseFloat(y[k].large) || 0,
        super: parseFloat(y[k].super) || 0
      });
    }
    Te = "", _[e] || (_[e] = {}), _[e].fundFlow = b, _[e].flowTs = Date.now(), et("fflow_" + e, b), t(b);
  }).catch(function() {
    Z.em = Date.now() + 18e4, w();
  });
}
function Qr(e, t) {
  if (Tt(e)) {
    t(null);
    return;
  }
  eo(e, t);
}
function eo(e, t) {
  var a = Vn("dfflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", l = r + o, d = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + l + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + xn, u = gt(), c = Date.now(), p = Z.em <= c, f = Z.tdx <= c, g = Z.jsonp <= c, h = function() {
    t(a || null);
  }, v = function() {
    if (!g) {
      h();
      return;
    }
    wn(s, d, 4e3, function(m) {
      if (!m || !m.data || !m.data.klines || !m.data.klines.length) {
        Z.jsonp = Date.now() + 18e4, h();
        return;
      }
      Z.jsonp = 0;
      for (var y = {}, b = 0; b < m.data.klines.length; b++) {
        var k = m.data.klines[b].split(",");
        if (!(k.length < 6)) {
          var x = k[0].trim(), S = {
            main: parseFloat(k[1]) || 0,
            small: parseFloat(k[2]) || 0,
            mid: parseFloat(k[3]) || 0,
            large: parseFloat(k[4]) || 0,
            super: parseFloat(k[5]) || 0
          };
          y[x] = S, y[x.replace(/-/g, "")] = S;
        }
      }
      et("dfflow_" + e, y), t(y);
    });
  }, w = function() {
    if (!f) {
      v();
      return;
    }
    fetch(u + "/tdx/fflow/daily?secid=" + l + "&days=20", { cache: "no-cache" }).then(function(m) {
      return m.ok ? m.json() : null;
    }).then(function(m) {
      var y = m && m.rows || [];
      if (!y.length) {
        Z.tdx = Date.now() + 18e4, v();
        return;
      }
      Z.tdx = 0;
      for (var b = {}, k = 0; k < y.length; k++) {
        var x = String(y[k].date || "").trim();
        if (x) {
          var S = {
            main: parseFloat(y[k].main) || 0,
            small: parseFloat(y[k].small) || 0,
            mid: parseFloat(y[k].medium) || 0,
            large: parseFloat(y[k].large) || 0,
            super: parseFloat(y[k].super) || 0,
            approx: !0
          };
          b[x] = S, b[x.replace(/-/g, "")] = S;
        }
      }
      t(b);
    }).catch(function() {
      Z.tdx = Date.now() + 18e4, v();
    });
  };
  if (!p) {
    w();
    return;
  }
  fetch(u + "/em/fflow?secid=" + l + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(m) {
    return m.json().then(function(y) {
      return { ok: m.ok, d: y };
    });
  }).then(function(m) {
    var y = m.d && m.d.rows || [];
    if (!y.length) {
      Z.em = Date.now() + 18e4, w();
      return;
    }
    Z.em = 0;
    for (var b = {}, k = 0; k < y.length; k++) {
      var x = String(y[k].date || "").trim();
      if (x) {
        var S = {
          main: parseFloat(y[k].main) || 0,
          small: parseFloat(y[k].small) || 0,
          mid: parseFloat(y[k].medium) || 0,
          large: parseFloat(y[k].large) || 0,
          super: parseFloat(y[k].super) || 0
        };
        b[x] = S, b[x.replace(/-/g, "")] = S;
      }
    }
    et("dfflow_" + e, b), t(b);
  }).catch(function() {
    Z.em = Date.now() + 18e4, w();
  });
}
function to(e, t, a) {
  return xr(e, t, a || "1");
}
function xr(e, t, a) {
  t = t || "101", a = a || "1";
  var n = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function o(l) {
    for (var d = l && l.data && l.data.klines || [], s = [], u = 0; u < d.length; u++) {
      var c = d[u].split(",");
      if (!(c.length < 7)) {
        var p = +c[1], f = +c[2], g = +c[3], h = +c[4];
        !(p > 0) || !(f > 0) || !(g > 0) || !(h > 0) || g < h || s.push({ date: c[0].trim(), open: p, close: f, high: g, low: h, vol: +c[5] || 0, amt: +c[6] || 0 });
      }
    }
    return s;
  }
  function i(l) {
    if (l.length < 60) return !1;
    var d = (new Date(l[l.length - 1].date) - new Date(l[0].date)) / 864e5;
    return l.length >= d * 0.55;
  }
  var r = gt();
  return fetch(r + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + a + "&lmt=500", { cache: "no-cache" }).then(function(l) {
    return l.json();
  }).then(function(l) {
    var d = l && l.rows || [];
    if (d.length && i(d)) return d;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(l) {
      var d = 0, s = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], u = null;
      function c() {
        if (d >= s.length) {
          if (u)
            l(u);
          else
            try {
              br(e).then(function(w) {
                l(w || []);
              }, function() {
                l([]);
              });
            } catch {
              l([]);
            }
          return;
        }
        var p = s[d++], f = !1, g = null, h = document.createElement("script");
        h.id = n, h.referrerPolicy = "no-referrer";
        function v() {
          if (f) return !0;
          f = !0, clearTimeout(g);
          var w = document.getElementById(n);
          return w && w.remove(), delete window[n], !1;
        }
        g = setTimeout(function() {
          v() || c();
        }, 5e3), window[n] = function(w) {
          if (!v()) {
            var m = o(w);
            i(m) ? (l(m), v()) : (m.length && (!u || m.length > u.length) && (u = m), c());
          }
        }, h.onerror = function() {
          v() || c();
        }, h.src = p + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + a + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + xn + "&cb=" + n + "&_=" + Date.now(), _t(h);
      }
      c();
    });
  });
}
function Go(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var a = gt();
  return fetch(a + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows && n.rows.length >= 2 ? { rows: n.rows, preClose: n.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function br(e) {
  var t = gt();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    return a && a.rows || [];
  }).catch(function() {
    return [];
  });
}
function kn(e, t) {
  t = t || "day";
  var a = tn(e, !1), n = e.indexOf(".HK") >= 0, o = /\.US$/.test(e), i = Wt(e);
  if (i && (e === "N225" || e === "KS11") && (a = "gz" + e), o) {
    var r = Xr[e];
    return r ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + r + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      if (!p || p.code !== 0) return [];
      var f = (p.data || {})["us" + r] || {}, g = f[t] || f["qfq" + t] || [];
      return g.map(function(h) {
        var v = +h[1], w = +h[2], m = +h[3], y = +h[4], b = +h[5] || 0, k = (v + w + m + y) / 4, x = +h[6], S = x && !isNaN(x) && x > 0 ? x : b * k;
        return { date: h[0], open: v, close: w, high: m, low: y, vol: b, amt: S };
      });
    }).catch(function() {
      return [];
    }) : fetch(Wn + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.text();
    }).then(function(p) {
      return Xn(p), kn(e, t);
    }).catch(function() {
      return [];
    });
  }
  function l() {
    var p = e === "N225" || e === "KS11", f = p ? "100." + e : n ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = i ? to(f, "101").then(function(h) {
      return h && h.length ? h : br(f);
    }) : xr(f, "101", "1");
    return p ? g.then(function(h) {
      var v = gt();
      return fetch(v + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(w) {
        return w.json();
      }).then(function(w) {
        var m = w && w.rows || [];
        return m.length > (h || []).length ? m : h || [];
      }).catch(function() {
        return h || [];
      });
    }) : g;
  }
  function d(p) {
    if (!p || p.code !== 0) return [];
    var f = (p.data || {})[a] || {}, g = f["qfq" + t] || f["hk" + t] || f[t] || [];
    return g.map(function(h) {
      var v = +h[1], w = +h[2], m = +h[3], y = +h[4], b = +h[5] || 0, k = (v + w + m + y) / 4, x = +h[6], S = x && !isNaN(x) && x > 0 ? x : b * (n ? 1 : 100) * k;
      return { date: h[0], open: v, close: w, high: m, low: y, vol: b, amt: S };
    });
  }
  var s = n ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], u = 0;
  function c() {
    if (u >= s.length)
      return klinePathFail.tx = Date.now() + 18e4, l();
    var p = s[u++] + a + "," + t + ",,,500,qfq&_=" + Date.now(), f = typeof AbortController < "u" ? new AbortController() : null, g = f ? setTimeout(function() {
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
      return v.length >= 250 ? v : v.length ? l().then(function(w) {
        return w && w.length > v.length ? w : v;
      }) : c();
    }).catch(function() {
      return g && clearTimeout(g), c();
    });
  }
  return c();
}
var Hr = {};
function no(e) {
  return Promise.all(e.map(function(t) {
    var a = t._fc.indexOf(".HK") >= 0, n = /\.US$/.test(t._fc), o = or[t._fc];
    if (!a && !n && !(o && o.bars && o.bars.length >= 2)) return Promise.resolve();
    var i;
    if (a || n) {
      var r = Hr[t._fc];
      i = r && Date.now() - r.ts < 6e5 ? Promise.resolve(r.data) : kn(t._fc).then(function(l) {
        return l && l.length && (Hr[t._fc] = { ts: Date.now(), data: l }), l;
      });
    } else
      i = Promise.resolve(o.bars);
    return i.then(function(l) {
      if (!(!l || l.length < 2)) {
        var d = l.length, s = t.price > 0 ? t.price : l[d - 1].close;
        if (a || n) {
          if (d >= 6) {
            var u = l[d - 6].close;
            u > 0 && (t.change_5d = +((s - u) / u * 100).toFixed(2));
          } else if (d >= 2) {
            var c = l[0].close;
            c > 0 && (t.change_5d = +((s - c) / c * 100).toFixed(2));
          }
          if (d >= 21) {
            var p = l[d - 21].close;
            p > 0 && (t.change_20d = +((s - p) / p * 100).toFixed(2));
          } else if (d >= 2) {
            var c = l[0].close;
            c > 0 && (t.change_20d = +((s - c) / c * 100).toFixed(2));
          }
          if (d >= 61) {
            var f = l[d - 61].close;
            f > 0 && (t.change_60d = +((s - f) / f * 100).toFixed(2));
          } else if (d >= 2) {
            var c = l[0].close;
            c > 0 && (t.change_60d = +((s - c) / c * 100).toFixed(2));
          }
          if (d >= 121) {
            var g = l[d - 121].close;
            g > 0 && (t.change_120d = +((s - g) / g * 100).toFixed(2));
          }
          for (var h = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = null, w = d - 1; w >= 0; w--)
            if (l[w].date && !l[w].date.startsWith(h)) {
              v = l[w];
              break;
            }
          v && v.close > 0 && (t.ytd_change = +((s - v.close) / v.close * 100).toFixed(2));
        } else if (d >= 121) {
          var g = l[d - 121].close;
          g > 0 && (t.change_120d = +((s - g) / g * 100).toFixed(2));
        }
      }
    }).catch(function() {
    });
  }));
}
var R = [], pn = "change_pct", at = !0, Ht = [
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
], pt = {};
Ht.forEach(function(e) {
  pt[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  pt[e] = !1;
});
function Vo() {
  at = !at, document.getElementById("sortDirBtn").textContent = at ? "↓ 降序" : "↑ 升序", Ve();
}
function wr() {
  var e = "";
  Ht.forEach(function(n) {
    var o = !!pt[n.k];
    e += '<label class="col-dd-item' + (o ? " on" : "") + '"><input type="checkbox"' + (o ? " checked" : "") + ` onchange="toggleCol('` + n.k + `')">` + n.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var a = Ht.filter(function(n) {
      return !!pt[n.k];
    }).length;
    t.innerHTML = "显示列(" + a + "/" + Ht.length + ") ▾";
  }
}
function Xo(e) {
  pt[e] = !pt[e], wr(), Ve();
}
function qo(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var a = t.classList.toggle("open"), n = document.getElementById("colDDBtn");
    n && n.classList.toggle("on", a), a ? setTimeout(function() {
      document.addEventListener("click", Ln);
    }, 0) : document.removeEventListener("click", Ln);
  }
}
function Ln() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", Ln);
}
function ro(e, t) {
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
function oo(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function ao() {
  var e = Un();
  return R.slice().sort(function(t, a) {
    var n = t._fc, o = a._fc, i = e.indexOf(n) >= 0, r = e.indexOf(o) >= 0;
    if (i !== r) return i ? -1 : 1;
    var l = t[pn] || 0, d = a[pn] || 0;
    return at ? d - l : l - d;
  });
}
function io() {
  var e = ["140px", "120px"];
  return Ht.forEach(function(t) {
    pt[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function Ve() {
  Sn();
  var e = io(), t = ao(), a = q ? Et(q) : null;
  a && (t = t.filter(function(r) {
    return a.codes.indexOf(r._fc) >= 0;
  }));
  var n = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  n += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Ht.forEach(function(r) {
    if (pt[r.k]) {
      if (r.k === "kthumb") {
        n += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var l = r.k === pn ? '<span class="smark">' + (at ? "▼" : "▲") + "</span>" : "";
      n += `<div class="col-cell header-cell" onclick="doSort('` + r.k + `')"` + (r.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + r.l + l + "</div>";
    }
  }), n += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var o = Un(), i = !1;
  t.forEach(function(r) {
    var l = r._fc, d = o.indexOf(l) >= 0;
    !i && !d && t.filter(function(s) {
      return o.indexOf(s._fc) >= 0;
    }).length > 0 && (n += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', i = !0), n += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', n += `<div class="col-name" onclick="openKlineModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (r.name || r.symbol) + vr(l, ".52em") + '</div><div class="scode">' + l + "</div></div>", n += `<div class="col-spark" onclick="openSparkModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + r.symbol + '"></canvas></div>', Ht.forEach(function(s) {
      if (pt[s.k]) {
        if (s.k === "kthumb") {
          n += `<div class="col-cell" onclick="openKlineModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + r.symbol + '"></canvas></div>';
          return;
        }
        var u = r[s.k], c = s.k === "change_5d", p = "col-cell " + (s.c || "") + " " + oo(s.k, u) + (c ? " col-5d-btn" : "");
        n += '<div class="' + p + '"' + (c ? ` onclick="open5DayModal('` + l + "','" + (r.name || r.symbol) + `')"` : "") + ">" + ro(u, s.f) + "</div>";
      }
    }), n += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + l + `',event)" style="cursor:pointer;color:` + (d ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + l + "','" + dt(r.name || r.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, n += "</div>";
  }), a && (n += '<div style="grid-column:1/-1;padding:10px;text-align:center">', n += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = n || '<div class="loading-text">暂无数据</div>', t.forEach(function(r) {
    var l = document.getElementById("sp_" + r.symbol);
    l && co(r._fc, l);
  }), t.forEach(function(r) {
    var l = document.getElementById("kt_" + r.symbol);
    l && Nn(r._fc, l);
  });
}
function Yo(e) {
  e !== "kthumb" && (pn === e ? at = !at : (pn = e, at = !0), document.getElementById("sortDirBtn").textContent = at ? "↓ 降序" : "↑ 升序", Ve());
}
var st = [], rr = {}, q = localStorage.getItem("wlCurrentGroup") || null;
Et(q) || (q = null);
function Jo() {
  return st;
}
function Zo() {
}
function kr() {
  var e = ve && ve.api || {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function nn(e) {
  return rr[e] || null;
}
function Ie(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function dt(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Et(e) {
  if (e == null) return null;
  for (var t = 0; t < st.length; t++)
    if (st[t].name === e) return st[t];
  return null;
}
function Sn() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = vt(), a = function(o) {
      var i = 0;
      return o.codes.forEach(function(r) {
        t.indexOf(r) >= 0 && i++;
      }), i;
    }, n = '<span class="group-chip' + (q === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    st.forEach(function(o) {
      n += '<span class="group-chip' + (q === o.name ? " on" : "") + `" onclick="selectGroup('` + dt(o.name) + `')">` + Ie(o.name) + " (" + a(o) + ")" + (q === o.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), n += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = n, ct();
  }
}
function ct() {
  var e = document.getElementById("tableWrap");
  if (e && U && !Bt()) {
    var t = U.getBoundingClientRect(), a = window.innerHeight;
    try {
      for (var n = U.parentElement; n && n !== document.documentElement; ) {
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
    var r = t.width && U.clientWidth ? t.width / U.clientWidth : 1;
    (!isFinite(r) || r <= 0) && (r = 1);
    var l = (a - t.top) / r - 2;
    l > 0 && Math.abs(U.clientHeight - l) > 2 && (U.style.minHeight = Math.ceil(l) + "px");
    var d = Math.max(200, Math.ceil((a - e.getBoundingClientRect().top) / r) - 2), s = parseFloat(e.style.height) || 0;
    Math.abs(s - d) > 1 && (e.style.height = d + "px");
  }
}
function lo(e) {
  q = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Sn(), Ve();
}
function $o() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Et(e)) {
      alert("分组「" + e + "」已存在"), lo(e);
      return;
    }
    var t = Ut(["watchlistGroupCreate"]);
    if (!t) {
      alert(en);
      return;
    }
    Promise.resolve(t.call(ve.api, e)).then(function() {
      return jt();
    }).catch(function(a) {
      alert("创建失败: " + (a && a.message || a));
    });
  }
}
function Qo() {
  if (!kr()) {
    alert(en);
    return;
  }
  if (q) {
    var e = q, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Et(t)) {
        alert("已存在同名分组");
        return;
      }
      var a = Ut(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(a.call(ve.api, nn(e), t)).then(function() {
        return q = t, localStorage.setItem("wlCurrentGroup", t), jt();
      }).catch(function(n) {
        alert("重命名失败: " + (n && n.message || n));
      });
    }
  }
}
function ea() {
  if (!kr()) {
    alert(en);
    return;
  }
  if (q && confirm("删除分组「" + q + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Ut(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(ve.api, nn(q))).then(function() {
      return q = null, localStorage.removeItem("wlCurrentGroup"), jt();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function ta() {
  var e = Et(q);
  if (e) {
    var t = vt(), a = {};
    R.forEach(function(r) {
      a[r._fc] = r.name || r.symbol;
    });
    var n = t.filter(function(r) {
      return e.codes.indexOf(r) < 0;
    }), o = document.createElement("div");
    o.id = "batchAddOverlay", o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var i = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    i += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Ie(q) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', n.length ? (i += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', i += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', n.forEach(function(r) {
      var l = a[r] || r;
      i += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + r + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Ie(l) + ' <span style="color:#8b93a5;font-size:10px">' + r + "</span></span></label>";
    }), i += "</div>", i += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : i += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', i += "</div>", o.innerHTML = i, _t(o), o.onclick = function(r) {
      r.target === o && Kn();
    };
  }
}
function Kn() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function na(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), so();
}
function so() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function ra() {
  var e = Et(q);
  if (!e) {
    Kn();
    return;
  }
  var t = Ut(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(en);
    return;
  }
  var a = nn(q), n = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(o) {
    e.codes.indexOf(o.value) < 0 && n.indexOf(o.value) < 0 && n.push(o.value);
  }), Kn(), n.length && Promise.all(n.map(function(o) {
    return Promise.resolve(a ? t.call(ve.api, a, o) : t.call(ve.api, o)).catch(function() {
      return null;
    });
  })).then(function() {
    return jt();
  });
}
Sn();
var Fn = {};
function co(e, t) {
  gr(e).then(function(a) {
    document.body.contains(t) && a.prices && a.prices.length > 1 && fo(t, a.prices, a.last_close);
  }).catch(function() {
    Fn[e] = Date.now() + 6e4;
  });
}
function fo(e, t, a) {
  for (var n = ht(e), o = n.ctx, i = n.w, r = n.h, l = 1 / 0, d = -1 / 0, s = 0; s < t.length; s++)
    t[s] < l && (l = t[s]), t[s] > d && (d = t[s]);
  l === d && (l -= 0.01, d += 0.01);
  var u = t[t.length - 1], c = a > 0 ? a : t[0], p = u >= c ? "#f04438" : "#12b76a";
  o.beginPath(), o.strokeStyle = p, o.lineWidth = 1;
  for (var f = 2, g = (i - f * 2) / (t.length - 1), s = 0; s < t.length; s++) {
    var h = f + s * g, v = r - f - (t[s] - l) / (d - l) * (r - f * 2);
    s === 0 ? o.moveTo(h, v) : o.lineTo(h, v);
  }
  o.stroke();
  var w = f + (t.length - 1) * g, m = r - f - (u - l) / (d - l) * (r - f * 2);
  o.fillStyle = p, o.beginPath(), o.arc(w, m, 2, 0, Math.PI * 2), o.fill();
}
var or = {}, de = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, En = {};
function oa(e) {
  de.list.push(e), Cn();
}
function Cn() {
  for (; de.active < de.max && de.list.length; ) {
    var e = Date.now();
    if (e < de.pauseUntil) {
      setTimeout(Cn, de.pauseUntil - e + 50);
      return;
    }
    if (Bt()) {
      setTimeout(Cn, 3e3);
      return;
    }
    var t = Math.max(0, de.last + de.gap - e), a = de.list.shift();
    de.active++, de.last = e + t, setTimeout(function() {
      a(function(n) {
        de.active--, n === !1 ? de.fails++ : de.fails = 0, de.fails >= 3 && (de.pauseUntil = Date.now() + 45e3, de.fails = 0), Cn();
      });
    }, t);
  }
}
function Nn(e, t, a) {
  var n = or[e];
  if (n && Date.now() - n.ts < 216e5) {
    ar(t, n.bars.slice(-60));
    return;
  }
  En[e] || (En[e] = 1, oa(function(o) {
    kn(e).then(function(i) {
      var r = !!(i && i.length);
      o(r), delete En[e];
      var l = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(l) || !r)) {
        var d = i.slice(-320);
        or[e] = { ts: Date.now(), bars: d }, ar(l, d.slice(-60));
      }
    }).catch(function() {
      o(!1), delete En[e];
      var i = a || 0;
      i < 3 && t && setTimeout(function() {
        if (Bt()) {
          Nn(e, t, 0);
          return;
        }
        Nn(e, t, i + 1);
      }, [6e3, 18e3, 45e3][i]);
    });
  }));
}
function ar(e, t) {
  for (var a = ht(e), n = a.ctx, o = a.w, i = a.h, r = 1 / 0, l = -1 / 0, d = 0; d < t.length; d++)
    t[d].low < r && (r = t[d].low), t[d].high > l && (l = t[d].high);
  r === l && (r -= 0.01, l += 0.01);
  for (var s = o / t.length, u = Math.max(1, s * 0.55), d = 0; d < t.length; d++) {
    var c = t[d], p = c.close >= c.open, f = s * d + s / 2, g = i - 1 - (c.high - r) / (l - r) * (i - 2), h = i - 1 - (c.low - r) / (l - r) * (i - 2), v = i - 1 - (c.open - r) / (l - r) * (i - 2), w = i - 1 - (c.close - r) / (l - r) * (i - 2), m = p ? "#f04438" : "#12b76a";
    n.strokeStyle = m, n.lineWidth = 1, n.beginPath(), n.moveTo(f, g), n.lineTo(f, h), n.stroke(), n.fillStyle = m, n.fillRect(f - u / 2, Math.min(v, w), u, Math.max(1, Math.abs(w - v)));
  }
}
var Ke = [], Ne = [], he = [], Sr = [], H = [], Kt = 0, wt = 0, W = "", ke = null, oe = -1, z = [], be = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function ft(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), a = e >= 0 ? "+" : "-";
  return t >= 1e8 ? a + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? a + (t / 1e4).toFixed(1) + "万" : a + t.toFixed(0) + "元";
}
function aa(e) {
  be[e] = !be[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = be[e] ? "1" : "0.35", t.style.textDecoration = be[e] ? "none" : "line-through"), tt(Ke, Ne, oe);
}
function $t(e) {
  if (!z || !z.length) return;
  var t = null;
  if (e >= 0 && H[e]) {
    for (var a = H[e].mIdx, n = 0; n < z.length; n++)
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
  function r(l, d) {
    var s = document.getElementById(l);
    s && (s.textContent = ft(d), s.style.color = d >= 0 ? "#f04438" : "#12b76a");
  }
  r("val_main", t.main), r("val_super", t.super), r("val_large", t.large), r("val_mid", t.mid), r("val_small", t.small);
}
function fn(e, t) {
  if (!e) return -1;
  var a = e.replace(":", "");
  if (a.length < 4) return -1;
  var n = parseInt(a.substring(0, 2), 10) * 60 + parseInt(a.substring(2, 4), 10);
  return t === "hk" ? n <= 720 ? Math.max(0, Math.min(150, n - 570)) : Math.max(150, Math.min(330, 150 + (n - 780))) : t === "us" ? Math.max(0, Math.min(390, n - 570)) : t === "global" ? Math.max(0, Math.min(390, n - 480)) : n <= 690 ? Math.max(0, Math.min(120, n - 570)) : Math.max(120, Math.min(240, 120 + (n - 780)));
}
function Rn(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    ke && (clearInterval(ke), ke = null);
    return;
  }
  if (!Bt()) {
    if (!e && !Be(W)) {
      ke && (clearInterval(ke), ke = null);
      var a = document.getElementById("sparkModalUpdateTime");
      a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
      return;
    }
    for (var n = W, o = null, i = 0; i < R.length; i++)
      if (R[i]._fc === W) {
        o = R[i];
        break;
      }
    gr(W, 0).then(function(l) {
      if (n === W && l.prices && l.prices.length > 0) {
        Ke = l.prices, Ne = l.amounts || [], he = l.cumVols || [], Sr = l.rawTimes || [], wt = l.turnover_pct > 0 ? l.turnover_pct : o ? o.turnover_pct : 0, l.last_close > 0 && (Kt = l.last_close), tt(l.prices, Ne, oe);
        var d = document.getElementById("sparkModalUpdateTime");
        d && (d.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(W) ? "" : "（已停止刷新）") + (cn === "tdx" ? " · 资金流:通达信近似(" + mr + ")" : ""));
      }
    }).catch(function() {
    });
    var r = W;
    Tt(W) || yr(W, function(l) {
      r === W && (l && l.length > 0 ? (z = l, $t(oe)) : Te = Te || "东财数据不可用", tt(Ke, Ne, oe));
    });
  }
}
function ia() {
  Te = "", z = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), tt(Ke, Ne, oe), _[W] && (_[W].fundFlow = null, _[W].flowTs = 0), Tt(W) || yr(W, function(t) {
    t && t.length > 0 && (z = t, $t(oe)), tt(Ke, Ne, oe);
  });
}
var ir = 400;
function It(e) {
  e && (e.style.zIndex = ++ir, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++ir;
  })));
}
function Tr(e, t, a) {
  var n = document.getElementById("etfHoldPop") ? { code: vn, name: bo, lastClose: Kt } : null;
  W = e, Kt = a || 0, oe = -1, Ke = [], Ne = [], he = [], Sr = [], H = [], z = [], n && wo(n), Yn();
  var o = Tt(e), i = document.getElementById("sparkModal");
  if (!i) {
    i = document.createElement("div"), i.id = "sparkModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, _t(i), i.onclick = function(p) {
      p.target === i && uo();
    };
    var r = document.getElementById("sparkModalCanvas");
    r.addEventListener("mousemove", function(p) {
      po(p, r);
    }), r.addEventListener("mouseleave", function() {
      oe = -1, document.getElementById("sparkTooltip").style.display = "none", $t(-1), tt(Ke, Ne, -1);
    });
  }
  ["val_main", "val_super", "val_large", "val_mid", "val_small"].forEach(function(p) {
    var f = document.getElementById(p);
    f && (f.textContent = "--", f.style.color = "#8b93a3");
  }), Te = "", cn = "em";
  try {
    mr = "";
  } catch {
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var l = document.getElementById("sparkModalName");
  hr(e) ? (l.style.cursor = "pointer", l.title = "点击查看成分股") : (l.style.cursor = "", l.title = "");
  var d = document.getElementById("sparkFlowLegends");
  d && (d.style.display = o ? "none" : "flex");
  var s = document.getElementById("sparkModalTurnoverBox");
  s && (s.style.display = Wt(e) ? "none" : "inline"), i.style.display = "flex", It(i);
  var u = document.getElementById("sparkModalCanvas"), c = ht(u);
  c.ctx.fillStyle = Mt(u), c.ctx.fillRect(0, 0, c.w, c.h), Rn(!0), ke && (clearInterval(ke), ke = null), Be(W) && (ke = setInterval(function() {
    Rn(!1);
  }, 3e3));
}
function uo() {
  ke && (clearInterval(ke), ke = null), oe = -1, Yn();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    _r();
    var a = On;
    On = null, a && (Tr(a.code, a.name, a.lastClose), Br(a.code, a.name));
  }
}
function po(e, t) {
  var a = document.getElementById("sparkTooltip");
  if (!H.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, l = 65;
  if (o < r || o > n.width - l) {
    oe !== -1 && (oe = -1, a.style.display = "none", $t(-1), tt(Ke, Ne, -1));
    return;
  }
  for (var d = 0, s = 1 / 0, u = 0; u < H.length; u++) {
    var c = Math.abs(H[u].x - o);
    c < s && (s = c, d = u);
  }
  var p = oe;
  oe = d;
  var f = H[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 220 && (g = f.x - 220);
  var h = i - 80;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.rawTime ? f.rawTime.length >= 4 ? f.rawTime.substring(0, 2) + ":" + f.rawTime.substring(2, 4) : f.rawTime : "", w = f.v, m = Kt > 0 ? Kt : Ke[0], y = m > 0 ? (w - m) / m * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = v, document.getElementById("sparkTooltipPrice").textContent = w.toFixed(2);
  var b = document.getElementById("sparkTooltipPct");
  b.textContent = (y >= 0 ? "+" : "") + y.toFixed(2) + "%", b.style.color = y >= 0 ? "#f04438" : "#12b76a";
  var k = document.getElementById("sparkTooltipExtraRow"), x = document.getElementById("sparkTooltipTurnover"), S = document.getElementById("sparkTooltipAmt"), F = x ? x.parentElement : null, A = S ? S.parentElement : null;
  function C(E) {
    return E >= 1e8 ? (E / 1e8).toFixed(2) + "亿" : (E / 1e4).toFixed(0) + "万";
  }
  var B = Wt(W), L = "";
  if (!B)
    F && (F.style.display = "block"), x && (x.textContent = f.toPct ? f.toPct.toFixed(2) + "%" : "0.00%"), f.amt && (L = "成交额: " + C(f.amt));
  else if (F && (F.style.display = "none"), f.amt)
    L = "成交额: " + C(f.amt);
  else if (oe >= 0 && he.length > oe) {
    var T = he[oe] - (oe ? he[oe - 1] : 0);
    T > 0 && (L = "成交量: " + (T >= 1e8 ? (T / 1e8).toFixed(2) + "亿" : T >= 1e4 ? (T / 1e4).toFixed(1) + "万" : String(T)));
  }
  k && (k.style.display = !B || L ? "block" : "none"), A && (A.style.display = L ? "block" : "none", S && (S.textContent = L));
  var ge = document.getElementById("sparkTooltipFlowBox");
  if (!Tt(W) && z && z.length > 0) {
    ge && (ge.style.display = "block");
    for (var K = null, M = 0; M < z.length; M++)
      if (z[M].mIdx === f.mIdx) {
        K = z[M];
        break;
      }
    if (!K)
      for (var te = 1 / 0, M = 0; M < z.length; M++) {
        var ce = Math.abs(z[M].mIdx - f.mIdx);
        ce < te && (te = ce, K = z[M]);
      }
    if (K) {
      let E = function(Fe, j) {
        var G = document.getElementById(Fe);
        G && (G.textContent = ft(j), G.style.color = j >= 0 ? "#f04438" : "#12b76a");
      };
      E("sparkTipMain", K.main), E("sparkTipSuper", K.super), E("sparkTipLarge", K.large), E("sparkTipMid", K.mid), E("sparkTipSmall", K.small);
    }
  } else
    ge && (ge.style.display = "none");
  d !== p && ($t(d), tt(Ke, Ne, d));
}
function tt(e, t, a) {
  Ke = e, Ne = t || [];
  var n = document.getElementById("sparkModalCanvas");
  if (!n) return;
  var o = document.getElementById("sparkFlowRetry");
  o && (o.style.display = "none");
  var i = ht(n), r = i.ctx, l = i.w, d = i.h;
  if (r.fillStyle = Mt(n), r.fillRect(0, 0, l, d), !e || e.length < 1) return;
  var s = Kt > 0 ? Kt : e[0], u = 58, c = 65, p = 25, f = 35, g = l - u - c, h = d - p - f, v = Tt(W), w = W.indexOf(".HK") >= 0, m = /\.US$/.test(W), y = W === "N225" || W === "KS11", b = y || m ? 390 : w ? 330 : 240;
  y && (v = !0);
  var k = (!he.length || !he.some(function(J) {
    return J > 0;
  })) && (!t.length || !t.some(function(J) {
    return J > 0;
  })), x, S, F, A, C;
  v && k ? (S = 0, A = 0, F = 0, C = 0, x = h) : k ? (S = h * 0.78, F = 0, C = 0, x = h - S - 8, A = p + x + 8) : v ? (S = 0, A = 0, x = h * 0.72, F = h * 0.28, C = p + x + 4) : (x = h * 0.54, S = h * 0.24, A = p + x + 8, F = h * 0.22 - 14, C = A + S + 6);
  for (var B = 0, L = 0, T = 0; T < e.length; T++) {
    var ge = e[T] - s;
    ge > B && (B = ge), ge < L && (L = ge);
  }
  var K = Math.max(B, -L) * 1.15;
  K < 1e-3 && (K = s * 5e-3 || 0.01);
  var M = s - K, te = s + K, ce = p + x - (s - M) / (te - M) * x, E = he.length > 0 ? he[he.length - 1] : 0, Fe = wt > 0 ? wt : 0.01, j = document.getElementById("sparkModalTurnoverVal");
  j && (j.textContent = wt ? wt.toFixed(2) + "%" : "0.00%");
  var G = document.getElementById("sparkModalPriceInfo");
  if (G && e.length > 0) {
    var me = e[e.length - 1], le = me - s, fe = s > 0 ? le / s * 100 : 0;
    G.innerHTML = '<span style="color:' + (le >= 0 ? "#f04438" : "#12b76a") + '">' + me.toFixed(2) + " (" + (le >= 0 ? "+" : "") + fe.toFixed(2) + "%)</span>";
  }
  H = [];
  for (var mt = m ? "us" : y ? "global" : w ? "hk" : "cn", T = 0; T < e.length; T++) {
    var V = Sr[T], $ = fn(V, mt);
    $ < 0 && ($ = e.length > 1 ? Math.round(T / (e.length - 1) * b) : T);
    var Re = E > 0 && wt > 0 ? he[T] / E * wt : 0, Oe = u + $ / b * g, ae = p + x - (e[T] - M) / (te - M) * x, X = p + x - Re / Fe * x * 0.85;
    H.push({ x: Oe, y: ae, yTo: X, v: e[T], toPct: Re, amt: t[T], rawTime: V, mIdx: $ });
  }
  r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
  for (var P = 0; P < 5; P++) {
    var N = p + P * x / 4;
    r.beginPath(), r.moveTo(u, N), r.lineTo(l - c, N), r.stroke();
  }
  if (H.length > 0) {
    var Pe = p + x, Ft = e[e.length - 1], Ct = Ft > s ? "rgba(239,68,68,0.12)" : Ft < s ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    r.beginPath(), r.moveTo(H[0].x, H[0].y);
    for (var ue = 1; ue < H.length; ue++)
      r.lineTo(H[ue].x, H[ue].y);
    r.lineTo(H[H.length - 1].x, Pe), r.lineTo(H[0].x, Pe), r.closePath(), r.fillStyle = Ct, r.fill();
  }
  r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(u, ce), r.lineTo(l - c, ce), r.stroke(), r.setLineDash([]);
  var O = ce;
  if (O > p + x - 10 && (O = p + x - 10), O < p + 12 && (O = p + 12), H.length > 1 && wt > 0 && !Wt(W)) {
    r.strokeStyle = "#a855f7", r.lineWidth = 1.2, r.beginPath(), r.moveTo(H[0].x, H[0].yTo);
    for (var T = 1; T < H.length; T++)
      r.lineTo(H[T].x, H[T].yTo);
    r.stroke();
  }
  for (var T = 0; T < H.length - 1; T++) {
    var Xe = H[T].v >= s || H[T + 1].v >= s ? "#f04438" : "#12b76a";
    r.beginPath(), r.strokeStyle = Xe, r.lineWidth = 1.5, r.moveTo(H[T].x, H[T].y), r.lineTo(H[T + 1].x, H[T + 1].y), r.stroke();
  }
  var We = A + S / 2, Ce = 1e4;
  function Gt(J) {
    return We - J / Ce * (S / 2);
  }
  if (!v && S > 0)
    if (r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1, r.strokeRect(u, A, g, S), r.strokeStyle = "rgba(255,255,255,.28)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(u, We), r.lineTo(l - c, We), r.stroke(), r.setLineDash([]), z && z.length > 0) {
      let J = function(Ee, Mn, zo, Ao) {
        r.strokeStyle = Mn, r.lineWidth = zo, Ao ? r.setLineDash([5, 3]) : r.setLineDash([]), r.beginPath();
        for (var Dr = !1, Zn = 0; Zn < z.length; Zn++) {
          var $n = z[Zn];
          if (!($n.mIdx < 0)) {
            var Pr = u + $n.mIdx / b * g, zr = Gt($n[Ee]);
            Dr ? r.lineTo(Pr, zr) : (r.moveTo(Pr, zr), Dr = !0);
          }
        }
        r.stroke(), r.setLineDash([]);
      };
      for (var se = 0, ue = 0; ue < z.length; ue++) {
        var ie = z[ue];
        be.main && Math.abs(ie.main) > se && (se = Math.abs(ie.main)), be.super && Math.abs(ie.super) > se && (se = Math.abs(ie.super)), be.large && Math.abs(ie.large) > se && (se = Math.abs(ie.large)), be.mid && Math.abs(ie.mid) > se && (se = Math.abs(ie.mid)), be.small && Math.abs(ie.small) > se && (se = Math.abs(ie.small));
      }
      se < 1e4 && (se = 1e4), Ce = se * 1.15, be.small && J("small", "#12b76a", 1.2, !1), be.mid && J("mid", "#38bdf8", 1.2, !1), be.large && J("large", "#f97316", 1.6, !1), be.super && J("super", "#f04438", 1.8, !1), be.main && J("main", "#facc15", 2.8, !0), r.textAlign = "right", r.font = "10px sans-serif", r.fillStyle = "#f04438", r.fillText("+" + ft(Ce).replace("+", ""), u - 2, A + 10), r.fillStyle = "#ffffff", r.fillText("0轴", u - 2, We + 3), r.fillStyle = "#12b76a", r.fillText("-" + ft(Ce).replace("+", ""), u - 2, A + S - 2), r.textAlign = "left", r.fillStyle = "#f04438", r.fillText("净流入", l - c + 4, A + 10), r.fillStyle = "#8b93a3", r.fillText("0.00", l - c + 4, We + 3), r.fillStyle = "#12b76a", r.fillText("净流出", l - c + 4, A + S - 2);
    } else {
      var o = document.getElementById("sparkFlowRetry");
      o && (o.style.display = Te ? "block" : "none");
      var yt = document.getElementById("sparkFlowErrText");
      yt && Te && (yt.textContent = "资金流拉取失败: " + Te), r.fillStyle = Te ? "#f04438" : "#8b93a3", r.font = "11px sans-serif", r.textAlign = "center", r.fillText(Te ? "资金流拉取失败" : "正在拉取主力资金流向数据...", u + g / 2, A + S / 2 + 4);
    }
  if (F > 0) {
    for (var ye = 0, ze = null, T = 0; T < t.length; T++)
      t[T] > ye && (ye = t[T]);
    if (!(ye > 0) && he.length) {
      ze = new Array(he.length);
      for (var T = 0; T < he.length; T++)
        ze[T] = he[T] - (T ? he[T - 1] : 0), ze[T] > ye && (ye = ze[T]);
    }
    if (ye > 0) {
      let J = function(Ee) {
        return Ee >= 1e8 ? (Ee / 1e8).toFixed(1) + "亿" : Ee >= 1e4 ? (Ee / 1e4).toFixed(0) + "万" : String(Math.round(Ee));
      };
      for (var ee = Math.max(1, g / b * 0.75), T = 0; T < H.length; T++) {
        var Dt = H[T], qe = ze ? ze[T] : Dt.amt, xe = qe / ye * F * 0.88, Ye = T === 0 ? s : e[T - 1];
        r.fillStyle = Dt.v >= Ye ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", r.fillRect(Dt.x - ee / 2, C + F - xe, ee, xe);
      }
      r.strokeStyle = "rgba(255,255,255,.15)", r.lineWidth = 1, r.beginPath(), r.moveTo(u, C - 3), r.lineTo(l - c, C - 3), r.stroke(), r.fillStyle = "#8b93a3", r.font = "9px sans-serif", r.textAlign = "right";
      for (var Q = [[1, J(ye)], [0.5, J(ye / 2)], [0, "0"]], Ue = 0; Ue < Q.length; Ue++) {
        var xt = C + F - Q[Ue][0] * F * 0.88;
        r.fillText(Q[Ue][1], u - 2, xt + 3);
      }
      r.textAlign = "left";
    }
  }
  r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
  for (var P = 0; P < 5; P++) {
    var D = te - P * (te - M) / 4, N = p + P * x / 4;
    Math.abs(N - O) < 16 || r.fillText(D.toFixed(2), u - 2, N + 4);
  }
  r.textAlign = "left";
  for (var Y = s > 0 ? (te - s) / s * 100 : 0, Me = s > 0 ? (M - s) / s * 100 : 0, P = 0; P < 5; P++) {
    var Ae = Y - P * (Y - Me) / 4, N = p + P * x / 4;
    Math.abs(N - O) < 18 || (r.fillStyle = Ae >= 0 ? "#f04438" : "#12b76a", r.fillText((Ae >= 0 ? "+" : "") + Ae.toFixed(2) + "%", l - c + 4, N + 4));
  }
  r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("昨收", u - 2, O - 8), r.fillText(s.toFixed(2), u - 2, O + 4), r.textAlign = "left", r.fillText("0.00%", l - c + 4, O + 3);
  var nt = F > 0 ? C + F : S > 0 ? A + S : p + x;
  r.fillStyle = "#d1d5db", r.font = "10px sans-serif", r.textAlign = "center";
  var on = m ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : w ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (on.forEach(function(J) {
    var Ee = u + J.m / b * g;
    r.strokeStyle = "rgba(255,255,255,.15)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(Ee, p), r.lineTo(Ee, nt), r.stroke(), r.setLineDash([]), r.fillText(J.l, Ee, d - f + 14);
  }), a !== void 0 && a >= 0 && a < H.length) {
    var pe = H[a];
    if (r.strokeStyle = "rgba(255,255,255,0.7)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(pe.x, p), r.lineTo(pe.x, nt), r.stroke(), r.beginPath(), r.moveTo(u, pe.y), r.lineTo(l - c, pe.y), r.stroke(), r.setLineDash([]), r.fillStyle = pe.v >= s ? "#f04438" : "#12b76a", r.beginPath(), r.arc(pe.x, pe.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(pe.x, pe.y, 4, 0, Math.PI * 2), r.stroke(), !v && S > 0 && z && z.length > 0) {
      for (var Je = null, je = 0; je < z.length; je++)
        if (z[je].mIdx === pe.mIdx) {
          Je = z[je];
          break;
        }
      if (!Je)
        for (var He = 1 / 0, je = 0; je < z.length; je++) {
          var Vt = Math.abs(z[je].mIdx - pe.mIdx);
          Vt < He && (He = Vt, Je = z[je]);
        }
      if (Je && be.main) {
        var an = Gt(Je.main);
        r.fillStyle = "#facc15", r.beginPath(), r.arc(pe.x, an, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(pe.x, an, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var De = "", hn = null, re = [], it = -1, Se = null, Ze = 0, kt = 0, ln = !1, Lr = 0, Kr = 0, ne = [];
function la() {
  At = !At, localStorage.setItem("show5dVolume", At ? "true" : "false"), Mr(), Qe(it);
}
function Mr() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = At ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = At ? "#eab308" : "#8b93a3", e.style.borderColor = At ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function lr(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Se && (clearInterval(Se), Se = null);
    return;
  }
  if (!Bt()) {
    if (!e && !Be(De)) {
      Se && (clearInterval(Se), Se = null);
      var a = document.getElementById("modal5dUpdateTime");
      a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
      return;
    }
    var n = De;
    Jr(De, function(o) {
      if (n === De) {
        var i = document.getElementById("modal5dCanvas"), r = ht(i);
        if (!o || !o.trends || !o.trends.length) {
          hn || (r.ctx.fillStyle = Mt(i), r.ctx.fillRect(0, 0, r.w, r.h), r.ctx.fillStyle = "#f04438", r.ctx.textAlign = "center", r.ctx.fillText("未能获取到5日分时数据", r.w / 2, r.h / 2));
          return;
        }
        hn = o, ho(o), Qe(-1);
        var l = document.getElementById("modal5dUpdateTime");
        l && (l.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(De) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function sa(e, t) {
  De = e, it = -1, hn = null, re = [], kt = 0;
  var a = document.getElementById("modal5d");
  if (!a) {
    a = document.createElement("div"), a.id = "modal5d", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, _t(a), a.onclick = function(r) {
      r.target === a && vo();
    };
    var n = document.getElementById("modal5dCanvas");
    n.addEventListener("mousemove", function(r) {
      Dn(r, n);
    }), n.addEventListener("mouseleave", function() {
      it = -1, document.getElementById("modal5dTooltip").style.display = "none", hn && Qe(-1);
    }), n.addEventListener("wheel", function(r) {
      if (r.preventDefault(), !(!re || !re.length)) {
        var l = n.getBoundingClientRect(), d = r.clientX - l.left, s = 58, u = 65, c = l.width - s - u, p = Math.max(0, Math.min(1, (d - s) / c)), f = re.length, g = f - kt, h = Math.max(0, g - Ze), v = h + p * Math.max(0, g - h - 1), w = r.deltaY > 0 ? 1 : -1, m = Math.ceil(Ze * 0.15) || 20, y = Math.max(40, Math.min(f, Ze + w * m)), b = v - p * Math.max(0, y - 1), k = b + y;
        b < 0 && (b = 0, k = y), k > f && (k = f, b = Math.max(0, f - y)), Ze = y, kt = Math.max(0, Math.round(f - k)), Qe(-1), Dn(r, n);
      }
    }, { passive: !1 }), n.addEventListener("dblclick", function(r) {
      r.preventDefault(), !(!re || !re.length) && (ln = !1, Ze = re.length, kt = 0, it = -1, document.getElementById("modal5dTooltip").style.display = "none", Qe(-1), Dn(r, n));
    }), n.addEventListener("mousedown", function(r) {
      r.button === 0 && (ln = !0, n.style.cursor = "grabbing", Lr = r.clientX, Kr = kt);
    }), window.addEventListener("mousemove", function(r) {
      if (!(!ln || !re || !re.length)) {
        var l = n.getBoundingClientRect(), d = l.width - 58 - 65, s = d / Ze, u = Math.round((r.clientX - Lr) / s);
        kt = Math.max(0, Math.min(re.length - Ze, Kr + u)), Qe(-1);
      }
    }), window.addEventListener("mouseup", function() {
      ln && (ln = !1, n.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Mr(), a.style.display = "flex", It(a);
  var o = document.getElementById("modal5dCanvas"), i = ht(o);
  i.ctx.fillStyle = Mt(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#8b93a3", i.ctx.font = "14px sans-serif", i.ctx.textAlign = "center", i.ctx.fillText("正在拉取 5 日分时数据...", i.w / 2, i.h / 2), lr(!0), Se && (clearInterval(Se), Se = null), Be(De) && (Se = setInterval(function() {
    lr(!1);
  }, 15e3));
}
function ho(e) {
  var t = e.trends || [];
  if (t.length) {
    var a = {}, n = [];
    t.forEach(function(h) {
      var v = h.split(",")[0], w = v.split(" ")[0];
      a[w] || (a[w] = [], n.push(w)), a[w].push(h);
    });
    for (var o = t[t.length - 1].split(","), i = parseFloat(o[2]), r = t[0].split(","), l = parseFloat(r[1]) || parseFloat(r[2]), d = null, s = 0; s < R.length; s++)
      if (R[s]._fc === De) {
        d = R[s];
        break;
      }
    var u = l;
    d && typeof d.change_5d == "number" && d.change_5d !== 0 && (u = +(i / (1 + d.change_5d / 100)).toFixed(2));
    for (var c = {}, p = 0; p < n.length; p++) {
      var f = n[p];
      if (p === 0)
        c[f] = u > 0 ? u : l;
      else {
        var g = a[n[p - 1]];
        c[f] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    re = [], t.forEach(function(h) {
      var v = h.split(","), w = v[0].trim(), m = w.split(" "), y = m[0], b = m[1] || "", k = parseFloat(v[1]) || parseFloat(v[2]), x = parseFloat(v[2]), S = parseFloat(v[7]), F = parseFloat(v[5]), A = parseFloat(v[6]) || 0, C = c[y] || x, B = C > 0 ? (x - C) / C * 100 : 0, L = Gn(A);
      re.push({
        dt: w,
        datePart: y,
        timePart: b,
        open: k,
        price: x,
        avg: isNaN(S) ? x : S,
        vol: F,
        amt: A,
        amtStr: L,
        dayPct: B
      });
    }), Ze = re.length, kt = 0;
  }
}
function vo() {
  Se && (clearInterval(Se), Se = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), it = -1;
}
function Dn(e, t) {
  var a = document.getElementById("modal5dTooltip");
  if (!ne.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, l = 65;
  if (o < r || o > n.width - l) {
    it !== -1 && (it = -1, a.style.display = "none", Qe(-1));
    return;
  }
  for (var d = 0, s = 1 / 0, u = 0; u < ne.length; u++) {
    var c = Math.abs(ne[u].x - o);
    c < s && (s = c, d = u);
  }
  var p = it;
  it = d;
  var f = ne[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 210 && (g = f.x - 210);
  var h = i - 65;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.datePart ? f.datePart.substring(5) : "", w = (v ? v + " " : "") + f.timePart;
  document.getElementById("modal5dTipTime").textContent = w, document.getElementById("modal5dTipPrice").textContent = f.price.toFixed(2);
  var m = document.getElementById("modal5dTipDayPct");
  m.textContent = (f.dayPct >= 0 ? "+" : "") + f.dayPct.toFixed(2) + "%", m.style.color = f.dayPct >= 0 ? "#f04438" : "#12b76a", d !== p && (document.getElementById("modal5dTipAvg").textContent = f.avg > 0 ? f.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = f.amtStr, Qe(d));
}
function Qe(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !re || !re.length)) {
    var a = ht(t), n = a.ctx, o = a.w, i = a.h;
    n.fillStyle = Mt(t), n.fillRect(0, 0, o, i);
    var r = re.length, l = r - kt, d = Math.max(0, l - Ze), s = re.slice(d, l);
    if (s.length) {
      for (var u = re[r - 1].price, c = null, p = 0; p < R.length; p++)
        if (R[p]._fc === De) {
          c = R[p];
          break;
        }
      var f = re[0], g = f && f.open ? f.open : f ? f.price : 0, h = 0, v = g;
      c && typeof c.change_5d == "number" && c.change_5d !== 0 ? (h = c.change_5d, v = +(u / (1 + h / 100)).toFixed(2)) : g > 0 && (h = +((u - g) / g * 100).toFixed(2), v = g);
      var w = h >= 0 ? "#f04438" : "#12b76a", m = document.getElementById("modal5dPriceInfo");
      m && (m.innerHTML = '最新价：<b style="color:' + w + ';font-size:1.05em">' + u.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = h >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (h >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = w, y.textContent = "5日涨跌幅：" + (h >= 0 ? "+" : "") + h.toFixed(2) + "%");
      var b = 58, k = 65, x = 30, S = 35, F = o - b - k, A = i - x - S, C = At, B, L, T;
      C ? (B = A * 0.72, L = A * 0.28, T = x + B + 4) : (B = A, L = 0, T = x + B);
      for (var ge = 0, K = 0, M = 0; M < s.length; M++) {
        var te = s[M].price - v;
        te > ge && (ge = te), te < K && (K = te);
      }
      var ce = Math.max(ge, -K) * 1.12;
      ce < 1e-3 && (ce = v * 0.01);
      var E = v - ce, Fe = v + ce, j = x + B - (v - E) / (Fe - E) * B;
      ne = [];
      for (var G = s.length, M = 0; M < G; M++) {
        var me = b + M / Math.max(1, G - 1) * F, le = x + B - (s[M].price - E) / (Fe - E) * B, fe = x + B - (s[M].avg - E) / (Fe - E) * B, mt = Object.assign({}, s[M]);
        mt.x = me, mt.y = le, mt.yAvg = fe, ne.push(mt);
      }
      n.strokeStyle = "rgba(255,255,255,.08)", n.lineWidth = 1;
      for (var V = 0; V < 5; V++) {
        var $ = x + V * B / 4;
        n.beginPath(), n.moveTo(b, $), n.lineTo(o - k, $), n.stroke();
      }
      for (var Re = [], Oe = [], ae = "", M = 0; M < ne.length; M++) {
        var X = ne[M];
        ae && X.datePart !== ae && (Oe.length && Re.push(Oe), Oe = []), Oe.push(X), ae = X.datePart;
      }
      if (Oe.length && Re.push(Oe), ne.length > 0) {
        var P = x + B;
        n.fillStyle = h >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Re.forEach(function(D) {
          if (D.length) {
            n.beginPath(), n.moveTo(D[0].x, P), n.lineTo(D[0].x, D[0].y);
            for (var Y = 1; Y < D.length; Y++)
              n.lineTo(D[Y].x, D[Y].y);
            n.lineTo(D[D.length - 1].x, P), n.closePath(), n.fill();
          }
        });
      }
      for (var N = [], Pe = { dateStr: s[0].datePart, startX: ne[0].x, endX: ne[0].x }, M = 1; M < G; M++) {
        var Ft = s[M - 1].datePart, Ct = s[M].datePart;
        if (Ct !== Ft) {
          Pe.endX = ne[M - 1].x, N.push(Pe);
          var ue = ne[M].x;
          n.strokeStyle = "rgba(234,179,8,0.45)", n.lineWidth = 1, n.setLineDash([4, 4]), n.beginPath(), n.moveTo(ue, x), n.lineTo(ue, x + B + L), n.stroke(), n.setLineDash([]), Pe = { dateStr: Ct, startX: ue, endX: ue };
        } else
          Pe.endX = ne[M].x;
      }
      N.push(Pe), n.font = "11px sans-serif", n.textAlign = "center", n.fillStyle = "#eab308", N.forEach(function(D) {
        var Y = (D.startX + D.endX) / 2, Me = D.dateStr ? D.dateStr.substring(5) : "";
        n.fillText(Me, Y, x - 8);
      }), n.strokeStyle = "rgba(255,255,255,.35)", n.setLineDash([4, 4]), n.beginPath(), n.moveTo(b, j), n.lineTo(o - k, j), n.stroke(), n.setLineDash([]);
      var O = j;
      if (O > x + B - 10 && (O = x + B - 10), O < x + 12 && (O = x + 12), n.strokeStyle = "#eab308", n.lineWidth = 1.2, Re.forEach(function(D) {
        if (D.length) {
          n.beginPath(), n.moveTo(D[0].x, D[0].yAvg);
          for (var Y = 1; Y < D.length; Y++)
            n.lineTo(D[Y].x, D[Y].yAvg);
          n.stroke();
        }
      }), n.strokeStyle = "#38bdf8", n.lineWidth = 1.5, Re.forEach(function(D) {
        if (D.length) {
          n.beginPath(), n.moveTo(D[0].x, D[0].y);
          for (var Y = 1; Y < D.length; Y++)
            n.lineTo(D[Y].x, D[Y].y);
          n.stroke();
        }
      }), C && L > 0) {
        for (var Xe = 0, M = 0; M < G; M++)
          s[M].amt > Xe && (Xe = s[M].amt);
        if (Xe > 0)
          for (var We = Math.max(1, F / G * 0.9), M = 0; M < G; M++) {
            var X = ne[M], Ce = X.amt / Xe * L * 0.88, Gt = M === 0 ? v : s[M - 1].price;
            n.fillStyle = X.price >= Gt ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", n.fillRect(X.x - We / 2, T + L - Ce, We, Ce);
          }
      }
      n.textAlign = "right", n.fillStyle = "#d1d5db", n.font = "11px sans-serif";
      for (var V = 0; V < 5; V++) {
        var se = Fe - V * (Fe - E) / 4, $ = x + V * B / 4;
        Math.abs($ - O) < 14 || n.fillText(se.toFixed(2), b - 4, $ + 4);
      }
      n.textAlign = "left";
      for (var ie = v > 0 ? (Fe - v) / v * 100 : 0, yt = v > 0 ? (E - v) / v * 100 : 0, V = 0; V < 5; V++) {
        var ye = ie - V * (ie - yt) / 4, $ = x + V * B / 4;
        Math.abs($ - O) < 14 || (n.fillStyle = ye >= 0 ? "#f04438" : "#12b76a", n.fillText((ye >= 0 ? "+" : "") + ye.toFixed(2) + "%", o - k + 4, $ + 4));
      }
      n.fillStyle = "#ffffff", n.font = "10px sans-serif", n.textAlign = "right", n.fillText("5日基准", b - 4, O - 2), n.fillText(v.toFixed(2), b - 4, O + 10), n.textAlign = "left", n.fillText("0.00%", o - k + 4, O + 3);
      var ze = De.indexOf(".HK") >= 0, ee = x + B + L;
      n.fillStyle = "#8b93a3", n.font = "10px sans-serif";
      var Dt = Ze < re.length * 0.75;
      if (!Dt)
        N.forEach(function(D) {
          var Y = D.endX - D.startX;
          if (!(Y < 35)) {
            var Me = "09:30", Ae = ze ? "12:00/13:00" : "11:30/13:00", nt = ze ? "16:00" : "15:00";
            De === "N225" ? (Me = "08:00", Ae = "10:30/11:30", nt = "14:30") : De === "KS11" ? (Me = "08:00", Ae = "11:15", nt = "14:30") : /\.US$/.test(De) && (Me = "09:30", Ae = "12:30", nt = "16:00"), n.textAlign = "left", n.fillText(Me, D.startX + 2, ee + 16), n.textAlign = "center", n.fillText(Ae, (D.startX + D.endX) / 2, ee + 16), n.textAlign = "right", n.fillText(nt, D.endX - 2, ee + 16);
          }
        });
      else
        for (var qe = 5, xe = 0; xe < qe; xe++) {
          var Ye = Math.round(xe / (qe - 1) * (ne.length - 1)), Q = ne[Ye];
          if (Q) {
            var Ue = Q.timePart || "";
            (xe === 0 || xe === qe - 1 || Ye > 0 && Q.datePart !== ne[Ye - 1].datePart) && (Ue = (Q.datePart ? Q.datePart.substring(5) + " " : "") + Ue), n.textAlign = xe === 0 ? "left" : xe === qe - 1 ? "right" : "center";
            var xt = xe === 0 ? Q.x + 2 : xe === qe - 1 ? Q.x - 2 : Q.x;
            n.fillText(Ue, xt, ee + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < ne.length) {
        var X = ne[e];
        n.strokeStyle = "rgba(255,255,255,0.6)", n.lineWidth = 1, n.setLineDash([3, 3]), n.beginPath(), n.moveTo(X.x, x), n.lineTo(X.x, ee), n.stroke(), n.beginPath(), n.moveTo(b, X.y), n.lineTo(o - k, X.y), n.stroke(), n.setLineDash([]), n.fillStyle = "#8b93a3", n.beginPath(), n.arc(X.x, X.y, 4, 0, Math.PI * 2), n.fill(), n.strokeStyle = "#fff", n.lineWidth = 1.5, n.beginPath(), n.arc(X.x, X.y, 4, 0, Math.PI * 2), n.stroke();
      }
    }
  }
}
var I = [], Lt = "", we = 999, rt = 0, lt = 0, St = 0, bt = !1, Nr = 0, Rr = 0, Le = !1, _e = -1;
function Pn(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(a) {
    var n = a.textContent.trim();
    e === 30 && n === "30天" || e === 60 && n === "60天" || e === 120 && n === "120天" || e >= 999 && n === "全部" ? a.classList.add("active") : a.classList.remove("active");
  });
}
function da(e, t, a, n) {
  if (Lt = e, we = 999, rt = 0, bt = !1, Le = !1, _e = -1, Ca(e), lt = a || 0, St = n || 0, !lt || !St) {
    for (var o = 0; o < R.length; o++)
      if (R[o]._fc === e) {
        lt || (lt = R[o].float_mcap_yi || 0), St || (St = R[o].mcap_yi || 0);
        break;
      }
  }
  var i = document.getElementById("klineModal");
  if (!i) {
    i = document.createElement("div"), i.id = "klineModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, _t(i), i.onclick = function(s) {
      s.target === i && go();
    };
    var r = document.getElementById("klineConcepts");
    r.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var l = document.getElementById("klineModalCanvas");
    l.addEventListener("mousemove", function(s) {
      bt || dr(s, l);
    }), l.addEventListener("mouseleave", function() {
      bt || (_e = -1, document.getElementById("klineTooltip").style.display = "none", Ge(I, -1));
    }), l.addEventListener("wheel", function(s) {
      if (s.preventDefault(), !(!I || !I.length)) {
        var u = we, c = _e, p = c >= 0 && c < u ? (c + 0.5) / u : 1, f = Math.ceil(u * 0.12) || 3;
        if (we = Math.max(15, Math.min(I.length, u + (s.deltaY > 0 ? 1 : -1) * f)), we !== u) {
          if (p < 1) {
            var g = I.length - rt - u + c;
            rt = Math.round(Math.max(0, Math.min(I.length - we, I.length - g - (1 - p) * we - 0.5)));
          }
          Pn(we), bt ? Ge(I, -1) : (_e = -1, dr(s, l));
        }
      }
    }, { passive: !1 }), l.addEventListener("dblclick", function(s) {
      s.preventDefault(), !(!I || !I.length) && (rt = 0, we = 999, _e = -1, Pn(999), Ge(I, -1));
    }), l.addEventListener("mousedown", function(s) {
      s.button !== 0 || !I || !I.length || (s.preventDefault(), bt = !0, l.style.cursor = "grabbing", _e = -1, Nr = s.clientX, Rr = rt, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(s) {
      if (!(!bt || !I || !I.length)) {
        var u = l.getBoundingClientRect(), c = Fr(u.width), p = c / we, f = Math.round((s.clientX - Nr) / p);
        rt = Math.max(0, Math.min(I.length - we, Rr + f)), Ge(I, -1);
      }
    }), window.addEventListener("mouseup", function() {
      bt && (bt = !1, l.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var d = document.getElementById("klineFlowHeader");
  d && (d.style.display = "none"), i.style.display = "flex", It(i), Pn(999), mo(), Er(e);
}
function Er(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var a = t.getContext("2d");
    a.clearRect(0, 0, t.width, t.height), a.fillStyle = Mt(t), a.fillRect(0, 0, t.width, t.height);
  }
  I = [];
  var n = e;
  kn(e).then(function(o) {
    if (n === Lt) {
      if (!o || !o.length) {
        I = [];
        var i = document.getElementById("klineModal"), r = document.getElementById("klineModalCanvas");
        if (i && r && i.style.display === "flex") {
          var l = r.getContext("2d");
          l.clearRect(0, 0, r.width, r.height), l.fillStyle = "#1a2029", l.fillRect(0, 0, r.width, r.height), l.fillStyle = "#8b93a5", l.font = "13px sans-serif", l.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
        }
        return;
      }
      I = o, _e = -1, we >= 999 && (we = I.length), To(e, lt), Ge(I, -1), Qr(e, function(d) {
        if (n === Lt && d && Object.keys(d).length > 0) {
          var s = !1;
          I.forEach(function(u) {
            var c = u.date.trim(), p = d[c] || d[c.replace(/-/g, "")];
            p ? (u.mainFlow = p.main, u.superFlow = p.super, u.largeFlow = p.large, s = !0) : u.mainFlow = null;
          }), Le = s, Ge(I, _e >= 0 ? _e : -1);
        }
      });
    }
  }, function() {
    if (n === Lt) {
      var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
      if (o && i && o.style.display === "flex") {
        var r = i.getContext("2d");
        r.fillStyle = "#1a2029", r.fillRect(0, 0, i.width, i.height), r.fillStyle = "#8b93a5", r.font = "13px sans-serif", r.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function go() {
  document.getElementById("klineModal").style.display = "none", Po();
}
function mo(e) {
  var t = document.getElementById("klineIndustry"), a = document.getElementById("klineConcepts");
  t && (t.textContent = ""), a && (a.textContent = "");
}
function ca(e) {
}
function fa() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", It(e);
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
function ua() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function pa() {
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
function ha() {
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
function Nt() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return U.style.zoom ? (U.style.zoom = "", !0) : !1;
    var e = U && U.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, a = String(t);
    return U.style.zoom !== a ? (U.style.zoom = a, !0) : !1;
  } catch {
    return !1;
  }
}
function va(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Nt() && Ve();
}
var yo = "themeMode";
function rn() {
  return localStorage.getItem(yo) || "dark";
}
function Ir() {
  var e = rn();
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
function Qt() {
  U && U.classList.toggle("theme-light", Ir() === "light"), Fa();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[rn()]);
}
function xo(e) {
  localStorage.setItem(yo, e), Qt();
}
function ga() {
  var e = ["dark", "light", "auto"];
  xo(e[(e.indexOf(rn()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      rn() === "auto" && Qt();
    });
  } catch {
  }
function qn() {
  ct(), Ve();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && tt(Ke, Ne, oe);
  } catch {
  }
  try {
    hn && Qe(-1);
  } catch {
  }
  try {
    I.length && Ge(I, _e >= 0 ? _e : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  ct(), Nt() && qn();
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    try {
      if (U && U.getBoundingClientRect().width < 2) return;
    } catch {
    }
    ot && clearTimeout(ot), Tn();
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && Rn(!1);
  }
});
setInterval(function() {
  Bt() || (Nt() && qn(), bn(), ct());
}, 1e3);
function ma(e, t) {
  var a = vt().indexOf(e) < 0, n = Ut(a ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!n) {
    alert(en);
    return;
  }
  Promise.resolve(n.call(ve.api, e)).then(function() {
    return jt();
  }).catch(function(o) {
    alert((a ? "关注失败: " : "取消关注失败: ") + (o && o.message || o));
  });
}
var vn = "", ut = null, In = "", bo = "", $e = { key: "wpct", dir: -1 }, ya = {}, Or = {}, On = null;
function _r() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function wo(e) {
  _r(), On = null;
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
    var l = document.createElement("div");
    l.id = "sparkUnderlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (ir || 400), l.appendChild(n), _t(l), On = e;
  }
}
function Yn() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), vn = "", ut = null;
}
function xa() {
  hr(W) && Br(W, document.getElementById("sparkModalName").textContent);
}
function ba(e) {
  $e.key === e ? $e.dir = -$e.dir : ($e.key = e, $e.dir = e === "name" ? 1 : -1), Jt();
}
function Xt(e) {
  return $e.key !== e ? "" : $e.dir < 0 ? "▼" : "▲";
}
function ko() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + Xt("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + Xt("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + Xt("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + Xt("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + Xt("mcap") + "</span>";
}
function Jt() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = ko()), ut === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!ut.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var a = $e.key, n = $e.dir, o = ut.slice().sort(function(v, w) {
      if (a === "name") return n * (v.name || "").localeCompare(w.name || "", "zh");
      var m = v[a] == null ? -1 / 0 : v[a], y = w[a] == null ? -1 / 0 : w[a];
      return n * (m - y);
    }), i = "", r = vt(), l = 0; l < o.length; l++) {
      var d = o[l], s = Yt(d.code), u = s && r.indexOf(s) >= 0, c = d.pct == null ? "--" : (d.pct > 0 ? "+" : "") + d.pct.toFixed(2) + "%", p = d.price == null ? "--" : (+d.price).toFixed(3).replace(/\.?0+$/, ""), f = d.wpct == null ? "--" : (+d.wpct).toFixed(2) + "%", g = d.mcap == null ? "--" : (d.mcap / 1e8).toFixed(0) + "亿", h = d.pct == null ? "#8b93a5" : d.pct > 0 ? "#f04438" : d.pct < 0 ? "#12b76a" : "#8b93a5";
      i += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + d.code + "','" + dt(d.name) + "'," + (d.fmcap == null ? 0 : d.fmcap / 1e8) + "," + (d.mcap == null ? 0 : d.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Ie(d.name) + vr(d.code) + ' <span style="color:#8b93a5;font-size:10px">' + d.code + "</span></span>" + (s ? `<span onclick="event.stopPropagation();toggleWatch('` + s + "','" + dt(d.name) + `')" title="` + (u ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (u ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + p + '</span><span style="width:54px;text-align:right;color:' + h + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + s + "','" + dt(d.name) + "'," + (d.lastClose || 0) + ')" title="点击查看分时图">' + c + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + f + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = i;
  }
}
function So(e) {
  var t = vn === e ? ut : null;
  if (!(!t || !t.length)) {
    var a = t.map(function(n) {
      return Yt(n.code) ? tn(Yt(n.code), !0) : "";
    }).filter(Boolean).join(",");
    a && fetch(Wn + a + "&_=" + Date.now()).then(function(n) {
      return n.text();
    }).then(function(n) {
      if (vn === e) {
        var o = {};
        Xn(n).forEach(function(i) {
          o[i._fc] = i;
        }), ut.forEach(function(i) {
          var r = Yt(i.code), l = o[r];
          l && (i.code = r, i.price = l.price || null, i.pct = l.change_pct, i.lastClose = l.last_close || 0, i.mcap = l.mcap_yi ? l.mcap_yi * 1e8 : i.mcap, i.fmcap = l.float_mcap_yi ? l.float_mcap_yi * 1e8 : null);
        }), Jt();
      }
    }).catch(function() {
    });
  }
}
function Br(e, t) {
  Yn();
  var a = document.querySelector("#sparkModal > div");
  if (!a) return;
  var n = document.createElement("div");
  n.id = "etfHoldPop", n.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", n.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', a.appendChild(n), It(n), n.style.width = "470px";
  var o = a.getBoundingClientRect(), i = o.width / a.offsetWidth || 1, r = o.right + 12, l = window.innerWidth - 470 - 8;
  r > l && (r = Math.max(l, o.left + o.width * 0.45)), n.style.left = (r - o.left) / i + "px", n.style.top = "0", n.style.bottom = "0", vn = e, bo = t, ut = null, In = "", $e = { key: "wpct", dir: -1 }, Jt();
  var d = ya[e];
  if (d && Date.now() - d.ts < 3e5) {
    ut = d.list, In = d.asof || "", In && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + In), Jt(), So(e);
    return;
  }
  if (Or[e]) return;
  delete Or[e], ut = [], s("持仓数据需本地加速服务, 插件模式下不可用"), Jt();
  function s(u) {
    var c = document.getElementById("ehRows");
    c && (c.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + u + "</div>");
  }
}
function wa(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(a) {
    a.classList.remove("active");
  }), t.classList.add("active")), !(!I || !I.length) && (we = e >= 999 ? I.length : Math.min(e, I.length), rt = 0, Ge(I, -1));
}
function zn(e, t) {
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
var gn = !1, mn = 0, sr = 100, Rt = null, qt = { endIdx: -1, result: null };
function Fr(e) {
  var t = gn && mn > 0 && !!Rt;
  return e - 58 - (t ? 130 : 20);
}
function To(e, t) {
  if (gn = !1, mn = 0, Rt = null, sr = 100, qt.endIdx = -1, qt.result = null, !(Wt(e) || e === "N225" || e === "KS11")) {
    var a = null;
    if (!(t > 0)) {
      for (var n = 0; n < R.length; n++)
        if (R[n]._fc === e) {
          a = R[n];
          break;
        }
    }
    var o = t > 0 ? t : a && a.float_mcap_yi || 0;
    if (!(o <= 0 || !I.length)) {
      var i = a && a.price > 0 ? a.price : I[I.length - 1].close;
      if (!(i <= 0)) {
        mn = o * 1e8 / i, sr = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var r = 1 / 0, l = -1 / 0, n = 0; n < I.length; n++)
          I[n].low < r && (r = I[n].low), I[n].high > l && (l = I[n].high);
        l <= r || (Rt = { pMin: r * 0.998, pMax: l * 1.002, bins: 220 }, gn = !0);
      }
    }
  }
}
function Mo(e) {
  if (!gn || !Rt || e < 0 || e >= I.length) return null;
  if (qt.endIdx === e) return qt.result;
  for (var t = Rt, a = t.bins, n = (t.pMax - t.pMin) / a, o = new Float32Array(a), i = 0; i <= e; i++) {
    var r = I[i], l = (r.vol || 0) * sr;
    if (!(l <= 0 || r.high <= 0)) {
      var d = Math.min(1, l / mn);
      if (!(d <= 0)) {
        for (var s = 0; s < a; s++) o[s] *= 1 - d;
        var u, c, p, f;
        r.high <= r.low ? (p = r.close, f = 0, u = c = Math.max(0, Math.min(a - 1, Math.round((p - t.pMin) / n)))) : (p = r.amt > 0 ? r.amt / l : (r.open + r.close + r.high + r.low) / 4, p < r.low ? p = r.low : p > r.high && (p = r.high), f = r.high - r.low, u = Math.max(0, Math.floor((r.low - t.pMin) / n)), c = Math.min(a - 1, Math.ceil((r.high - t.pMin) / n)));
        for (var g = 0, s = u; s <= c; s++) {
          var h = t.pMin + (s + 0.5) * n, v = f === 0 ? 1 : 1 - Math.abs(h - p) / f;
          v > 0 && (g += v);
        }
        if (g > 0)
          for (var w = d / g, s = u; s <= c; s++) {
            var m = t.pMin + (s + 0.5) * n, y = f === 0 ? 1 : 1 - Math.abs(m - p) / f;
            y > 0 && (o[s] += y * w);
          }
      }
    }
  }
  for (var b = 0, k = 0, x = 0, S = I[e].close, s = 0; s < a; s++)
    if (!(o[s] <= 0)) {
      b += o[s];
      var h = t.pMin + (s + 0.5) * n;
      k += o[s] * h, h <= S && (x += o[s]);
    }
  if (b <= 0) return null;
  for (var F = 0, A = 0, C = 0, s = 0; s < a; s++)
    if (F += o[s], A === 0 && F >= b * 0.05 && (A = t.pMin + (s + 0.5) * n), F >= b * 0.95) {
      C = t.pMin + (s + 0.5) * n;
      break;
    }
  var B = { dist: o, profit: x / b, avgCost: k / b, p05: A, p95: C, binW: n };
  return qt.endIdx = e, qt.result = B, B;
}
function dr(e, t) {
  var a = document.getElementById("klineTooltip");
  if (!I || !I.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = 58, i = Fr(n.width), r = e.clientX - n.left, l = _e;
  if (r < o || r > o + i) {
    _e = -1, a.style.display = "none", l !== -1 && Ge(I, -1);
    return;
  }
  var d = I.length - rt, s = Math.max(0, d - we), u = I.slice(s, d);
  if (u.length) {
    var c = i / u.length, p = Math.floor((r - o) / c);
    p = Math.max(0, Math.min(u.length - 1, p)), _e = p, a.style.display = "block";
    var f = r - 215;
    f < 5 && (f = r + 15);
    var g = e.clientY - n.top - 80;
    if (g < 10 && (g = 10), a.style.left = f + "px", a.style.top = g + "px", p !== l) {
      var h = u[p], v = s + p, w = v > 0 ? I[v - 1].close : h.open, m = h.close - w, y = w > 0 ? (m / w * 100).toFixed(2) : "0.00", b = h.amt || 0, k = Gn(b), x = "";
      if (Le && h.mainFlow != null) {
        var S = h.mainFlow >= 0 ? "#f04438" : "#12b76a";
        x = '<div>主力净流入: <span style="color:' + S + ';font-weight:700">' + ft(h.mainFlow) + "</span></div>";
      }
      a.innerHTML = "<div>日期: " + h.date + "</div><div>开盘: " + h.open.toFixed(2) + " 收盘: " + h.close.toFixed(2) + "</div><div>最高: " + h.high.toFixed(2) + " 最低: " + h.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (m >= 0 ? "#f04438" : "#12b76a") + '">' + (m >= 0 ? "+" : "") + y + "%</span></div><div>成交额: " + k + "</div>" + x, Ge(I, p);
    }
  }
}
function Ge(e, t) {
  var a = document.getElementById("klineModalCanvas");
  if (!a) return;
  var n = ht(a), o = n.ctx, i = n.w, r = n.h;
  if (o.fillStyle = Mt(a), o.fillRect(0, 0, i, r), !e || !e.length) return;
  var l = e.length - rt, d = Math.max(0, l - we), s = e.slice(d, l), u = zn(5, e).slice(d, l), c = zn(10, e).slice(d, l), p = zn(20, e).slice(d, l), f = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < s.length) {
    var h = s[t].close;
    if (f > 0 && h > 0) {
      var v = (f - h) / h * 100;
      g && (g.style.color = v >= 0 ? "#f04438" : "#12b76a", g.textContent = (v >= 0 ? "+" : "") + v.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var w = document.getElementById("klineFlowHeader"), m = document.getElementById("klineMainFlowVal");
  if (w && (w.style.display = Le ? "inline" : "none"), Le && m) {
    var y = t >= 0 && t < s.length ? s[t].mainFlow : s.length ? s[s.length - 1].mainFlow : null;
    y != null ? (m.textContent = ft(y), m.style.color = y >= 0 ? "#f04438" : "#12b76a") : (m.textContent = "-", m.style.color = "#8b93a3");
  }
  var b = 58, k = 25, x = 35, S = gn && mn > 0 && !!Rt, F = S ? 12 : 20, A = 118, C = 0, B = 0;
  S && (C = i - F - A + 6, B = A - 12);
  var L = i - b - F - (S ? A : 0), T = r - k - x, ge = Lt === "N225" || Lt === "KS11";
  ge && (Le = !1);
  for (var K = 1 / 0, M = -1 / 0, te = 0, ce = 0, E = 0; E < s.length; E++)
    if (s[E].low < K && (K = s[E].low), s[E].high > M && (M = s[E].high), s[E].amt > te && (te = s[E].amt), Le && s[E].mainFlow != null) {
      var Fe = Math.abs(s[E].mainFlow);
      Fe > ce && (ce = Fe);
    }
  K === M && (K -= 1, M += 1);
  var j, G, me, le, fe;
  Le ? (j = T * 0.54, G = T * 0.22, le = k + j + 6, me = T * 0.24 - 10, fe = le + G + 4) : te > 0 ? (j = T * 0.72, G = 0, le = 0, me = T * 0.28, fe = k + j + 4) : (j = T, G = 0, le = 0, me = 0, fe = 0);
  var mt = me > 0 ? fe + me : k + j;
  function V(He) {
    return k + j - (He - K) / (M - K) * j;
  }
  o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1;
  for (var $ = 0; $ < 5; $++) {
    var Re = k + $ * j / 4;
    o.beginPath(), o.moveTo(b, Re), o.lineTo(b + L, Re), o.stroke();
  }
  o.strokeStyle = "rgba(255,255,255,.16)";
  var Oe = Le ? le - 3 : fe - 2;
  o.beginPath(), o.moveTo(0, Oe), o.lineTo(b + L, Oe), o.stroke(), Le && (o.beginPath(), o.moveTo(0, fe - 2), o.lineTo(b + L, fe - 2), o.stroke());
  for (var ae = L / s.length, X = Math.max(1, ae * 0.72), E = 0; E < s.length; E++) {
    var P = s[E], N = b + E * ae + ae / 2, Pe = P.close >= P.open, Ft = Pe ? "#f04438" : "#12b76a";
    o.strokeStyle = Ft, o.lineWidth = 1.2, o.beginPath(), o.moveTo(N, V(P.high)), o.lineTo(N, V(P.low)), o.stroke();
    var Ct = V(P.open), ue = V(P.close);
    o.fillStyle = Ft, o.fillRect(N - X / 2, Math.min(Ct, ue), X, Math.max(1, Math.abs(Ct - ue)));
  }
  var O = le + G / 2, Xe = (ce > 0 ? ce : 1e4) * 1.15;
  function We(He) {
    return O - He / Xe * (G / 2 * 0.9);
  }
  if (Le && G > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(b, le, L, G), o.strokeStyle = "rgba(255,255,255,.28)", o.setLineDash([4, 4]), o.beginPath(), o.moveTo(b, O), o.lineTo(b + L, O), o.stroke(), o.setLineDash([]);
    for (var E = 0; E < s.length; E++) {
      var P = s[E], N = b + E * ae + ae / 2;
      if (P.mainFlow != null) {
        var Ce = We(P.mainFlow), Gt = P.mainFlow >= 0 ? Ce : O, se = Math.max(1, Math.abs(O - Ce));
        o.fillStyle = P.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - X / 2, Gt, X, se);
      }
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#f04438", o.fillText("+" + ft(Xe).replace("+", ""), b - 4, le + 10), o.fillStyle = "#ffffff", o.fillText("主力", b - 4, O + 3), o.fillStyle = "#12b76a", o.fillText("-" + ft(Xe).replace("+", ""), b - 4, le + G - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("净流入", b - 4, le + 21), o.fillText("净流出", b - 4, le + G - 14), o.textAlign = "left", o.fillText("0", b + 4, O + 3);
  }
  if (te > 0 && me > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(b, fe, L, me);
    for (var E = 0; E < s.length; E++) {
      var P = s[E], N = b + E * ae + ae / 2, Pe = P.close >= P.open, ie = P.amt / te * me * 0.88;
      o.fillStyle = Pe ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - X / 2, fe + me - ie, X, ie);
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText(Gn(te), b - 4, fe + 10), o.fillText("0", b - 4, fe + me - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("成交额", b - 4, fe + 21);
  }
  function yt(He, Vt) {
    o.strokeStyle = Vt, o.lineWidth = 1.5, o.beginPath();
    for (var an = !1, J = 0; J < He.length; J++)
      if (He[J] != null) {
        var Ee = b + J * ae + ae / 2, Mn = V(He[J]);
        an ? o.lineTo(Ee, Mn) : (o.moveTo(Ee, Mn), an = !0);
      }
    o.stroke();
  }
  yt(u, "#eab308"), yt(c, "#38bdf8"), yt(p, "#a855f7"), o.textAlign = "right", o.fillStyle = "#d1d5db", o.font = "11px sans-serif";
  for (var $ = 0; $ < 5; $++)
    o.fillText((M - $ * (M - K) / 4).toFixed(2), b - 4, k + $ * j / 4 + 4);
  o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#d1d5db";
  for (var ye = Math.max(1, Math.floor(s.length / 4)), E = 0; E < s.length; E += ye)
    o.fillText(s[E].date, b + E * ae + ae / 2, r - x + 14);
  if (S) {
    var ze = d + (t >= 0 && t < s.length ? t : s.length - 1), ee = Mo(ze);
    if (ee) {
      var Dt = e[ze].close, qe = Rt, xe = qe.bins;
      o.fillStyle = "rgba(255,255,255,.035)", o.fillRect(C, k, B, j);
      for (var Ye = 0, Q = 0; Q < xe; Q++)
        ee.dist[Q] > Ye && (Ye = ee.dist[Q]);
      if (Ye > 0)
        for (var ie = Math.max(1, j * ee.binW / (M - K)), Q = 0; Q < xe; Q++) {
          var Ue = ee.dist[Q];
          if (!(Ue <= 0)) {
            var xt = qe.pMin + (Q + 0.5) * ee.binW;
            if (!(xt < K || xt > M)) {
              var D = V(xt), Y = Ue / Ye * (B - 4);
              o.fillStyle = xt <= Dt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", o.fillRect(C + 2, D - ie / 2, Y, Math.max(1, ie - 0.5));
            }
          }
        }
      o.strokeStyle = "rgba(250,204,21,.75)", o.lineWidth = 1, o.setLineDash([3, 3]);
      var Me = V(ee.avgCost);
      Me >= k && Me <= k + j && (o.beginPath(), o.moveTo(C, Me), o.lineTo(C + B, Me), o.stroke(), o.textAlign = "right", o.font = "9px sans-serif", o.fillStyle = "#facc15", o.fillText("成本 " + ee.avgCost.toFixed(2), C + B - 2, Me - 3)), o.setLineDash([]), o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText("筹码分布", C + B / 2, k + 13);
      var Ae = k + j;
      o.fillStyle = "#d1d5db", o.fillText("获利 " + (ee.profit * 100).toFixed(1) + "%", C + B / 2, Ae + 15), o.fillText("成本 " + ee.avgCost.toFixed(2), C + B / 2, Ae + 30), o.font = "9px sans-serif", o.fillText("90%[" + ee.p05.toFixed(2) + "~" + ee.p95.toFixed(2) + "]", C + B / 2, Ae + 44);
    }
  }
  var nt = (S ? C + B : i - 10) - 59, on = k + j + 58;
  o.textAlign = "center", o.font = "9px sans-serif";
  function pe(He, Vt) {
    on <= r - 6 && (o.fillStyle = Vt, o.fillText(He, nt, on)), on += 13;
  }
  if (St > 0 && pe("总市值 " + (St < 1e4 ? St.toFixed(0) + "亿" : (St / 1e4).toFixed(2) + "万亿"), "#ffffff"), lt > 0 && pe("流通市值 " + (lt < 1e4 ? lt.toFixed(0) + "亿" : (lt / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < s.length) {
    var P = s[t], N = b + t * ae + ae / 2, Je = V(P.close);
    o.strokeStyle = "rgba(255,255,255,0.75)", o.lineWidth = 1, o.setLineDash([4, 4]), o.beginPath(), o.moveTo(N, k), o.lineTo(N, mt), o.stroke(), o.beginPath(), o.moveTo(b, Je), o.lineTo(S ? C + B : i - F, Je), o.stroke(), o.setLineDash([]);
    var je = P.close >= P.open ? "#f04438" : "#12b76a";
    if (o.fillStyle = je, o.beginPath(), o.arc(N, Je, 4.5, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 2, o.beginPath(), o.arc(N, Je, 4.5, 0, Math.PI * 2), o.stroke(), Le && G > 0 && P.mainFlow != null) {
      var Ce = We(P.mainFlow);
      o.fillStyle = "#facc15", o.beginPath(), o.arc(N, Ce, 4, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 1.5, o.beginPath(), o.arc(N, Ce, 4, 0, Math.PI * 2), o.stroke();
    }
  }
}
function ka(e, t) {
  t && t.stopPropagation();
  var a = Un(), n = a.indexOf(e);
  n >= 0 ? a.splice(n, 1) : a.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(a)), Ve();
}
function Sa() {
  var e = document.getElementById("addStockInput").value, t = Yt(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (vt().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var a = Ut(["watchlistAdd", "watchlistAddStock"]);
  if (!a) {
    alert(en);
    return;
  }
  Promise.resolve(a.call(ve.api, t, void 0, q ? nn(q) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", jt();
  }).catch(function(n) {
    alert("添加失败: " + (n && n.message || n));
  });
}
var _n = !1;
function cr() {
  R.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + jn() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', bn()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Tn() {
  if (!_n) {
    _n = !0;
    var e = vt();
    Yr(), qr(e).then(function(t) {
      if (_n = !1, yn(), !t.length) {
        cr();
        return;
      }
      var a = {};
      t.forEach(function(n) {
        a[n._fc] = n;
      }), R = [], e.forEach(function(n) {
        var o = a[n];
        o && R.push(o);
      }), wr(), Ve(), Fo(), document.getElementById("stockCount").textContent = R.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + jn() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', bn(), no(R).then(function() {
        Ve();
      });
    }).catch(function() {
      _n = !1, yn(), cr();
    });
  }
}
var sn = "", zt = null, An = !1, fr = !1, Hn = "";
function Ta() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Wr(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Ur() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Hn === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Ma(e, t) {
  var a = document.getElementById("newsModal");
  a || (a = document.createElement("div"), a.id = "newsModal", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, _t(a), a.onclick = function(i) {
    i.target === a && Eo();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", sn = e, zt = null, An = !1, fr = !1, Hn = "", a.style.display = "flex", It(a), Pt();
  var n = Ta();
  if (Wr(e) && n)
    Hn = "fuyao", Ur(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": n } }).then(function(i) {
      return i.json();
    }).then(function(i) {
      if (sn !== e) return;
      var r = i && i.code === 0 && i.data || null, l = r && r.items || [];
      function d(s) {
        return ("0" + s).slice(-2);
      }
      zt = l.map(function(s) {
        var u = s.publish_time_ms ? new Date(s.publish_time_ms) : null, c = u ? u.getFullYear() + "-" + d(u.getMonth() + 1) + "-" + d(u.getDate()) + " " + d(u.getHours()) + ":" + d(u.getMinutes()) : "";
        return {
          title: s.title || "",
          url: s.jump_url || "",
          date: c,
          source: s.source || "",
          type: s.type === 100 ? "公告" : s.type === 2 ? "研报" : "新闻"
        };
      }), Pt();
    }).catch(function() {
      sn === e && (zt = [], An = !0, Pt());
    });
  else if (Wr(e))
    fr = !0, Pt();
  else {
    Hn = "em", Ur();
    var o = gt();
    fetch(o + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(i) {
      return i.json();
    }).then(function(i) {
      sn === e && (zt = i && i.items || [], Pt());
    }).catch(function() {
      sn === e && (zt = [], An = !0, Pt());
    });
  }
}
function Pt() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", fr) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (zt === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (An) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = zt;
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
    var w = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + h + " 12:00:00"), m = isNaN(w) ? "" : " 周" + o[w.getDay()];
    return Ie(h) + m + ' <span style="color:var(--muted);font-weight:400">' + v + "条</span>";
  }
  function r(h) {
    var v = h.type === "公告", w = h.type === "研报", m = v ? "background:rgba(56,189,248,.15);color:#38bdf8" : w ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", y = (h.date || "").split(" ")[1] || "", b = h.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Ie(h.source) + "</span>" : "", k = h.url ? '<a href="' + Ie(h.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Ie(h.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Ie(h.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + m + '">' + (v ? "公告" : w ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Ie(y) + "</span>" + b + "</div>" + k + "</div>";
  }
  var l = document.getElementById("newsModal"), d = l.firstElementChild;
  d.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var s = Math.ceil(t.length / 2) || 1, u = [];
  a.forEach(function(h) {
    for (var v = n[h], w = Math.max(1, Math.min(v.length, s)), m = 0; m < v.length; m += w) {
      var y = v.slice(m, m + w);
      u.push({ day: h, items: y, cnt: y.length });
    }
  });
  var c = [[], []], p = 0;
  u.forEach(function(h) {
    var v = p >= s ? 1 : 0;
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
function Eo() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function Io() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function _o() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Jn() {
  var e = Object.keys(Ot()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var a = document.getElementById("alertBtn");
  a && a.classList.toggle("on", e > 0);
}
function Ea(e, t, a) {
  var n = Ot(), o = parseFloat(a);
  n[e] || (n[e] = {}), isNaN(o) || o <= 0 ? delete n[e][t] : n[e][t] = o, !n[e].hi && !n[e].lo && delete n[e], pr(n), _o();
}
function Ia(e) {
  var t = Ot();
  delete t[e], pr(t), Cr();
}
function _a() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', _t(e), e.onclick = function(t) {
    t.target === e && Bo();
  }), Cr(), e.style.display = "flex", It(e);
}
function Bo() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Cr() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Ot(), a = vt(), n = {};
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
      for (var l = t[r] || {}, d = null, s = 0; s < R.length; s++)
        if (R[s]._fc === r) {
          d = R[s];
          break;
        }
      var u = d && d.price ? d.price.toFixed(2) : "--", c = Ie(n[r] || r);
      i += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c + ' <span style="color:var(--muted);font-size:10px">' + Ie(r) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + u + '</b></span><input type="number" step="any" value="' + (l.hi || "") + `" placeholder="上限" onchange="setAlert('` + dt(r) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (l.hi && d && d.price >= l.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (l.lo || "") + `" placeholder="下限" onchange="setAlert('` + dt(r) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (l.lo && d && d.price <= l.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + dt(r) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = i;
  }
}
function Fo() {
  var e = Ot();
  if (Object.keys(e).length) {
    var t = Io(), a = [];
    R.forEach(function(n) {
      var o = e[n._fc];
      !o || !n.price || (o.hi && n.price >= o.hi ? t[n._fc] !== "hi" && (t[n._fc] = "hi", a.push(n._fc + " 触及上限 " + o.hi + "（现价 " + n.price + "）")) : t[n._fc] === "hi" && n.price < o.hi && delete t[n._fc], o.lo && n.price <= o.lo ? t[n._fc] !== "lo" && (t[n._fc] = "lo", a.push(n._fc + " 跌破下限 " + o.lo + "（现价 " + n.price + "）")) : t[n._fc] === "lo" && n.price > o.lo && delete t[n._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), a.length && Co(a);
  }
}
var jr = null;
function Co(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(a) {
    return Ie(a);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(jr), jr = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(a) {
    try {
      new Notification("到价提醒", { body: a });
    } catch {
    }
  });
}
Jn();
Qt();
var ot = null;
function yn() {
  if (ot && clearTimeout(ot), Bt()) {
    ot = setTimeout(yn, 2e3);
    return;
  }
  if (!Be()) {
    ot = setTimeout(yn, 6e4);
    return;
  }
  ot = setTimeout(function() {
    Tn();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var ve = null, U = null;
function _t(e) {
  (U || document.body).appendChild(e);
}
function Ut(e) {
  for (var t = ve && ve.api || {}, a = 0; a < e.length; a++)
    if (typeof t[e[a]] == "function") return t[e[a]];
  return null;
}
function Do() {
  var e = ve && ve.api || {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), a = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, a]).then(function(n) {
    var o = n[0] && n[0].groups || [], i = n[1] || {}, r = i.symbols || i.list || [];
    rr = {};
    var l = [], d = {};
    o.forEach(function(f) {
      !f || !f.name || (rr[f.name] = f.id, d[f.name] = { name: f.name, codes: [] }, l.push(d[f.name]));
    });
    function s(f) {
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
      var g = s(f);
      !g || p.indexOf(g) >= 0 || (p.push(g), u(f).forEach(function(h) {
        var v = c[h];
        v && v.codes.indexOf(g) < 0 && v.codes.push(g);
      }));
    }), p.length && (un = p), st = l, q && !Et(q) && (q = null);
  });
}
function jt() {
  return Do().then(function() {
    Sn(), Ve();
  });
}
function Gr() {
  ct(), Nt() && qn();
}
var Bn = null;
function Ba() {
  if (Bn) return Bn;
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
            var l = r.selectorText, d = l === "html.dark" || l === ".dark" || l === "html.dark:root", s = l === ":root" || l === "html" || l === ":root:root" || l === "html:root";
            if (!(!d && !s))
              for (var u = 0; u < r.style.length; u++) {
                var c = r.style[u];
                c.charCodeAt(0) !== 45 || c.charCodeAt(1) !== 45 || (d ? (t[c] = r.style.getPropertyValue(c).trim(), a = !0) : e[c] = r.style.getPropertyValue(c).trim());
              }
          }
        }
    }
  } catch {
  }
  return a && (Bn = { light: e, dark: t }), Bn;
}
function Fa() {
  if (U) {
    var e = Ba(), t = e ? Ir() === "light" ? e.light : e.dark : null, a = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var n = 0; n < a.length; n++) {
        var o = t[a[n][0]];
        o && U.style.setProperty(a[n][1], "hsl(" + o + ")");
      }
      t["--fg-primary"] && U.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && U.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var i = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], r = 0; r < i.length; r++) U.style.removeProperty(i[r]);
  }
}
var Zt = null;
function Ca(e) {
  Po();
  var t = function() {
    Zt = null;
    var a = document.getElementById("klineModal");
    !a || a.style.display !== "flex" || Bt() || e !== Lt || (Er(e), Zt = setTimeout(t, Be() ? 6e5 : 36e5));
  };
  Zt = setTimeout(t, Be() ? 6e5 : 36e5);
}
function Po() {
  Zt && (clearTimeout(Zt), Zt = null);
}
function Bt() {
  if (!U) return !0;
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    return U.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
function Da(e, t) {
  U = e, ve = t || null;
  var a = e.id;
  e.id = "wl-root", e.innerHTML = Lo;
  try {
    var n = getComputedStyle(document.body).fontFamily;
    n && (e.style.fontFamily = n);
  } catch {
  }
  try {
    if (!document.getElementById("wl-page-style"))
      if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype && document.adoptedStyleSheets) {
        var o = new CSSStyleSheet();
        o.__wlSheet = !0, o.replaceSync(Qn), document.adoptedStyleSheets = document.adoptedStyleSheets.concat([o]), document.head.appendChild(Object.assign(document.createElement("style"), { id: "wl-page-style", textContent: "" }));
      } else {
        var i = document.createElement("style");
        i.id = "wl-page-style", i.textContent = Qn, document.head.appendChild(i);
      }
  } catch {
    var r = document.createElement("style");
    r.id = "wl-page-style", r.textContent = Qn, document.head.appendChild(r);
  }
  window.addEventListener("resize", Gr);
  var l = null, d = null;
  try {
    window.MutationObserver && (d = new MutationObserver(function() {
      rn() === "auto" && Qt();
    }), d.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }));
  } catch {
  }
  try {
    window.ResizeObserver && e.parentElement && (l = new ResizeObserver(function() {
      ct();
    }), l.observe(e.parentElement));
  } catch {
  }
  return Vr.forEach(function(s) {
    window[s[0]] = s[1];
  }), Qt(), bn(), Nt(), ct(), Do().then(function() {
    Nt(), ct(), Tn(), Jn();
  }), function() {
    if (window.removeEventListener("resize", Gr), l)
      try {
        l.disconnect();
      } catch {
      }
    if (d)
      try {
        d.disconnect();
      } catch {
      }
    ot && clearTimeout(ot), ke && clearInterval(ke), Se && clearInterval(Se), ["sparkModal", "modal5d", "klineModal", "alertModal"].forEach(function(c) {
      var p = document.getElementById(c);
      p && p.remove();
    }), Vr.forEach(function(c) {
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
    a ? e.id = a : e.removeAttribute("id"), e.innerHTML = "", U = null, ve = null;
  };
}
var Vr = [
  ["getPriceAlerts", Ot],
  ["saveAlerts", pr],
  ["exportWatchlist", No],
  ["importWatchlistFile", Ro],
  ["dataDateStr", jn],
  ["updTradeStatus", bn],
  ["isTradingTime", Be],
  ["isIndexCode", Wt],
  ["isNoFlow", Tt],
  ["isEtfCode", hr],
  ["formatMoneyUnit", Gn],
  ["saveSessionItem", et],
  ["getSessionItem", Vn],
  ["themeCardBg", Mt],
  ["setupHdCanvas", ht],
  ["getList", vt],
  ["saveList", Uo],
  ["normalizeCode", Yt],
  ["boardTagHtml", vr],
  ["toTQ", tn],
  ["parseQuoteText", Xn],
  ["fetchQuotes", qr],
  ["fetchMarketIndices", Yr],
  ["renderIndexBubbles", tr],
  ["openIndexModal", jo],
  ["emJsonp", wn],
  ["parseTxMinuteResp", nr],
  ["fetchIntraday", gr],
  ["fetch5DayTrends", Jr],
  ["fetchEastmoney5DayTrends", Zr],
  ["fetchIntradayFundFlow", yr],
  ["fetchRemoteIntradayFundFlow", $r],
  ["fetchDailyFundFlow", Qr],
  ["fetchRemoteDailyFundFlow", eo],
  ["fetchEMIndexKline", to],
  ["fetchEMStockKline", xr],
  ["fetchKlineProxy", br],
  ["fetchKline", kn],
  ["enrichMultiDayData", no],
  ["toggleDir", Vo],
  ["renderToggles", wr],
  ["toggleCol", Xo],
  ["toggleColDD", qo],
  ["closeColDD", Ln],
  ["fmt", ro],
  ["getDir", oo],
  ["sortedData", ao],
  ["buildGridCSS", io],
  ["render", Ve],
  ["doSort", Yo],
  ["loadGroups", Jo],
  ["saveGroups", Zo],
  ["tspGroupWrites", kr],
  ["tspGroupId", nn],
  ["escHtml", Ie],
  ["escJs", dt],
  ["groupByName", Et],
  ["renderGroupBar", Sn],
  ["updateTableH", ct],
  ["selectGroup", lo],
  ["createGroup", $o],
  ["renameGroup", Qo],
  ["deleteGroup", ea],
  ["openBatchAddDialog", ta],
  ["closeBatchAdd", Kn],
  ["batchToggleAll", na],
  ["batchUpdateCount", so],
  ["batchAddConfirm", ra],
  ["loadSpark", co],
  ["drawSpark", fo],
  ["loadKlineThumb", Nn],
  ["drawKlineThumb", ar],
  ["formatFlowMoney", ft],
  ["toggleFlowLine", aa],
  ["updateHeaderFlowValues", $t],
  ["getMinuteIndex", fn],
  ["refreshSparkData", Rn],
  ["retrySparkFlow", ia],
  ["bringModalFront", It],
  ["openSparkModal", Tr],
  ["closeSparkModal", uo],
  ["onSparkHover", po],
  ["drawBigSpark", tt],
  ["toggle5dVolume", la],
  ["update5dVolBtn", Mr],
  ["refresh5DayData", lr],
  ["open5DayModal", sa],
  ["parseAndPrepare5DayData", ho],
  ["close5DayModal", vo],
  ["on5DayHover", Dn],
  ["draw5DayChart", Qe],
  ["syncKlineBtnState", Pn],
  ["openKlineModal", da],
  ["loadKlineData", Er],
  ["closeKlineModal", go],
  ["loadKlineBoards", mo],
  ["loadKlineEvents", ca],
  ["openSettingsModal", fa],
  ["closeSettingsModal", ua],
  ["saveProxyBase", pa],
  ["saveFuyaoKey", ha],
  ["applyAutoScale", Nt],
  ["toggleAutoScale", va],
  ["getThemeMode", rn],
  ["resolvedTheme", Ir],
  ["applyTheme", Qt],
  ["setThemeMode", xo],
  ["cycleTheme", ga],
  ["redrawForScaleChange", qn],
  ["toggleWatch", ma],
  ["removeSparkUnderlay", _r],
  ["sparkFreezeUnderlay", wo],
  ["closeEtfHoldPop", Yn],
  ["sparkNameClick", xa],
  ["ehSortBy", ba],
  ["ehArrow", Xt],
  ["ehHeaderHtml", ko],
  ["renderEtfHoldRows", Jt],
  ["applyEtfQuotes", So],
  ["openEtfHoldPop", Br],
  ["setKlineZoom", wa],
  ["calcMA", zn],
  ["klineCandleAreaW", Fr],
  ["initChipDist", To],
  ["computeChipDist", Mo],
  ["onKlineHover", dr],
  ["drawKlineChart", Ge],
  ["togglePin", ka],
  ["addStock", Sa],
  ["showFetchError", cr],
  ["loadData", Tn],
  ["openNewsModal", Ma],
  ["renderNewsBody", Pt],
  ["closeNewsModal", Eo],
  ["getAlertFired", Io],
  ["requestNotifyPermission", _o],
  ["updateAlertBadge", Jn],
  ["setAlert", Ea],
  ["removeAlert", Ia],
  ["openAlertModal", _a],
  ["closeAlertModal", Bo],
  ["renderAlertRows", Cr],
  ["checkPriceAlerts", Fo],
  ["fireAlertBanner", Co],
  ["scheduleNextRefresh", yn]
];
const Pa = {
  id: "tickflow.watchlist",
  apiVersion: 1,
  routes: [
    {
      id: "watchlist",
      path: "/watchlist-quotes",
      mount: (e) => Da(e, Ho)
    }
  ],
  navigation: [
    { id: "watchlist", routeId: "watchlist", label: "自选股行情", icon: "Star" }
  ]
};
export {
  Pa as default
};
