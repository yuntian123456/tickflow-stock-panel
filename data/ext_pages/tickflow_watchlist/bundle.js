const zo = window.__TSP_EXT__, Jn = `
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
`, Do = `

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
var On = "https://qt.gtimg.cn/q=", qn = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Ao = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", gn = "b2884a393a59ad64002292a3e90d46a5", Ur = {}, _ = {}, Dt = localStorage.getItem("show5dVolume") !== "false", dr = "priceAlerts";
function mn() {
  try {
    var e = mn();
    return Array.isArray(e) ? e : [];
  } catch {
    return [];
  }
}
function Rt() {
  try {
    var e = JSON.parse(localStorage.getItem(dr) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function cr(e) {
  if (localStorage.setItem(dr, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Xn();
}
function Ho() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: pt(),
    groups: it,
    pins: mn(),
    alerts: Rt()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), a = document.createElement("a");
  a.href = URL.createObjectURL(t), a.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", a.click(), setTimeout(function() {
    URL.revokeObjectURL(a.href);
  }, 1e3);
  var n = document.getElementById("backupStatus");
  n && (n.textContent = "已导出 " + e.list.length + " 只自选股", n.style.color = "#12b76a");
}
function Lo(e) {
  var t = e.files && e.files[0];
  if (t) {
    var a = new FileReader();
    a.onload = function() {
      var n = document.getElementById("backupStatus");
      try {
        var o = JSON.parse(a.result);
        if (!Array.isArray(o.list) || !o.list.length) throw new Error("文件中无自选股");
        dn = o.list.slice(), Array.isArray(o.groups) && (it = o.groups), Array.isArray(o.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(o.pins)), o.alerts && typeof o.alerts == "object" && localStorage.setItem(dr, JSON.stringify(o.alerts)), Y = null, localStorage.removeItem("wlCurrentGroup");
        var i = Wt(["watchlistSet"]);
        i && Promise.resolve(i.call(he.api, {
          symbols: dn.map(function(r) {
            return { symbol: r };
          }),
          groups: it.map(function(r, l) {
            return { id: tn(r.name) || "imp" + l, name: r.name };
          })
        })).then(function() {
          return jt();
        }), kn(), n && (n.textContent = "已导入 " + o.list.length + " 只自选股" + (i ? "" : "(宿主未开放写入, 仅本次会话生效)"), n.style.color = "#12b76a");
      } catch (r) {
        n && (n.textContent = "导入失败: " + (r.message || r), n.style.color = "#f04438");
      }
      e.value = "";
    }, a.readAsText(t);
  }
}
function fr() {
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
function yn() {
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
var Ko = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Ot(e) {
  return e ? Ko.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function St(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Ot(e) : !0;
}
function ur(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Wn(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function kt(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function jn(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var a = JSON.parse(t);
    return a ? a.data : null;
  } catch {
    return null;
  }
}
var sn = [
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
function ut(e) {
  var t = e.getBoundingClientRect(), a = window.devicePixelRatio || 1, n = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, o = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(n * a), e.height = Math.round(o * a);
  var i = e.getContext("2d");
  return i.resetTransform && i.resetTransform(), i.scale(a, a), { ctx: i, w: n, h: o, dpr: a };
}
var No = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], dn = No.slice(), Qt = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function pt() {
  return dn;
}
function Ro(e) {
  dn = e.slice();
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
function pr(e, t) {
  var a = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(a) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function en(e, t) {
  var a = String(e).split("."), n = a[0], o = a[1] || "";
  return o === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + n : "hk" + n : o === "US" ? "us" + n : o === "BJ" ? "bj" + n : o === "SH" ? "sh" + n : o === "SZ" ? "sz" + n : e;
}
function Un(e) {
  for (var t = [], a = /v_(\w+)="([^"]*)"/g, n; (n = a.exec(e)) !== null; ) {
    var o = n[1], i = n[2].split("~");
    if (!(i.length < 35 || !i[1])) {
      var r = i[2] || "";
      if (r) {
        var l = o.startsWith("us"), d = o.startsWith("hk") || o.startsWith("r_hk") || !l && r.length === 5, s = l ? r.split(".")[0] + ".US" : r + (d ? ".HK" : o.startsWith("sh") ? ".SH" : o.startsWith("bj") ? ".BJ" : ".SZ");
        l && (Ur[s] = r);
        var p = +i[3] || 0, c = +i[4] || 0, u = p > 0 && c > 0 ? +(p - c).toFixed(3) : +i[31] || 0, f = p > 0 && c > 0 ? +((p - c) / c * 100).toFixed(2) : +i[32] || 0, g = parseFloat(i[45]) || 0, h = parseFloat(i[44]) || 0;
        g === 0 && (g = h);
        var v = +i[37] || 0, m = d || l ? v / 1e4 : v, b = +i[38] || 0, k = h || g;
        b === 0 && m > 0 && k > 0 && (b = +(m / (k * 100)).toFixed(2)), t.push({
          _fc: s,
          symbol: r,
          name: i[1],
          price: p,
          last_close: c,
          open: +i[5] || 0,
          change_amt: u,
          change_pct: f,
          high: +i[33] || 0,
          low: +i[34] || 0,
          volume: +i[36] || 0,
          amount_wan: m,
          turnover_pct: b,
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
function Gr(e) {
  for (var t = [], a = 0; a < e.length; a += 50)
    t.push(e.slice(a, a + 50).map(function(n) {
      return en(n, !0);
    }).join(","));
  return Promise.all(t.map(function(n) {
    return fetch(On + n + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
      return o.arrayBuffer();
    }).then(function(o) {
      try {
        return new TextDecoder("gbk").decode(o);
      } catch {
        return new TextDecoder("utf-8").decode(o);
      }
    }).then(Un);
  })).then(function(n) {
    return [].concat.apply([], n);
  });
}
function Vr() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(On + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    sn.forEach(function(i) {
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
            var p = +l[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - p).toFixed(2) : 0;
          }
        }
      } else if (i.id === "gzKS11") {
        var r = a.gzKS11 || a.gzKOSPI;
        if (r) {
          var l = r.split("~");
          if (l.length >= 6) {
            i.price = +l[3] || 0, i.change_pct = +l[5] || 0;
            var p = +l[4] || 0;
            i.last_close = i.price > 0 ? +(i.price - p).toFixed(2) : 0;
          }
        }
      }
    }), $n();
  }).catch(function() {
    $n();
  });
}
function $n() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    sn.forEach(function(a) {
      var n = a.change_pct > 0 ? "up" : a.change_pct < 0 ? "down" : "flat", o = a.change_pct > 0 ? "+" : "", i = a.code === "000001.SH" && a.price ? a.price.toFixed(2) : "", r = a.change_pct != null && !isNaN(a.change_pct) ? o + a.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + n + `" onclick="openIndexModal('` + a.code + `')" title="` + a.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + a.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + a.code + "', '" + a.name + `')" style="cursor:pointer">` + a.shortName + '</span><span class="ib-val">' + i + '</span><span class="ib-pct" title="' + a.name + ' · 点击查看分时图">' + r + "</span></div>";
    }), e.innerHTML = t;
  }
}
function Oo(e) {
  for (var t = null, a = 0; a < sn.length; a++)
    if (sn[a].code === e) {
      t = sn[a];
      break;
    }
  t && wr(t.code, t.name, t.last_close || 0);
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
var Pr = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function xn(e, t, a, n) {
  var o = 0;
  function i() {
    if (o >= Pr.length) {
      n(null);
      return;
    }
    var r = Pr[o++], l = !1, d = null, s = document.createElement("script");
    s.id = t, s.referrerPolicy = "no-referrer";
    function p() {
      if (l) return !0;
      l = !0, clearTimeout(d);
      var c = document.getElementById(t);
      return c && c.remove(), delete window[t], !1;
    }
    d = setTimeout(function() {
      p() || i();
    }, a || 4e3), window[t] = function(c) {
      p() || n(c);
    }, s.onerror = function() {
      p() || i();
    }, s.src = r + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(s);
  }
  i();
}
function Qn(e, t) {
  if (!e || e.code !== 0) return null;
  for (var a = (e.data || {})[t] || {}, n = (a.data || {}).data || [], o = [], i = [], r = [], l = [], d = 0, s = 0; s < n.length; s++) {
    var p = n[s].split(" ");
    if (!(p.length < 4)) {
      l.push(p[0]), o.push(+p[1]);
      var c = +p[2] || 0, u = +p[3] || 0;
      r.push(c), i.push(Math.max(0, u - d)), d = u;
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
function hr(e, t) {
  var a = _[e];
  if (a && a.prices && a.prices.length > 0 && a.priceTs && (!Be(e) || Date.now() - a.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(a);
  if (e === "N225" || e === "KS11") {
    let d = function(c) {
      if (!c || !c.data || !c.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var u = c.data.trends, f = [], g = [], h = [], v = [], m = +c.data.preClose || 0, b = 0; b < u.length; b++) {
        var k = u[b].split(","), y = (k[0].split(" ")[1] || "").replace(":", "");
        v.push(y), f.push(parseFloat(k[2]) || 0), g.push(parseFloat(k[6]) || 0), h.push(parseFloat(k[5]) || 0);
      }
      var T = { prices: f, amounts: g, cumVols: h, rawTimes: v, last_close: m, turnover_pct: 0 };
      return _[e] = Object.assign({}, T, { priceTs: Date.now() }), T;
    }, s = function() {
      var c = "/api/qt/stock/trends2/get?secid=" + n + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + gn;
      return new Promise(function(u) {
        xn(c, "cb_idx_trends_" + Date.now(), 4e3, function(f) {
          u(d(f));
        });
      });
    }, p = function() {
      var c = ht();
      return fetch(c + "/em/trends?secid=" + n + "&ndays=1", { cache: "no-cache" }).then(function(u) {
        return u.json();
      }).then(function(u) {
        return u && u.data && u.data.trends && u.data.trends.length ? d({ data: u.data }) : Wo(n).then(function(f) {
          if (f && f.rows && f.rows.length >= 2) {
            var g = [], h = [];
            return f.rows.forEach(function(v) {
              var m = ("0" + new Date(v.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(v.t * 1e3).getUTCMinutes()).slice(-2);
              h.push(m), g.push(v.price);
            }), { prices: g, amounts: [], cumVols: [], rawTimes: h, last_close: f.preClose, turnover_pct: 0 };
          }
          return s();
        });
      }).catch(function() {
        return s();
      });
    };
    var n = e === "N225" ? "100.N225" : "100.KS11", o = "gz" + e;
    return fetch(qn + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var u = c && c.code === 0 && c.data ? c.data[o] || {} : {}, f = (u.data || {}).data || [], g = [], h = [], v = [], m = [], b = 0, k = 0; k < f.length; k++) {
        var y = f[k].split(" ");
        if (!(y.length < 4)) {
          m.push(y[0]), g.push(+y[1]);
          var T = +y[2] || 0, x = +y[3] || 0;
          v.push(T), h.push(Math.max(0, x - b)), b = x;
        }
      }
      if (g.length) {
        var I = (u.qt || {})[o] || [], D = { prices: g, amounts: h, cumVols: v, rawTimes: m, last_close: I.length > 4 && +I[4] || 0, turnover_pct: 0 };
        return _[e] = Object.assign({}, D, { priceTs: Date.now() }), D;
      }
      return p();
    }).catch(function() {
      return p();
    });
  }
  var i = en(e, !1);
  if (Bn[e] && Date.now() < Bn[e]) return Promise.resolve(r());
  function r() {
    return Bn[e] = Date.now() + 6e4, { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function l(d) {
    return _[e] || (_[e] = {}), Object.assign(_[e], d, { priceTs: Date.now() }), d;
  }
  return fetch(qn + i + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
    return d.json();
  }).then(function(d) {
    var s = Qn(d, i);
    return s && s.prices.length ? l(s) : i === "sh000680" ? fetch(qn + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      var c = Qn(p, "sh000688");
      return c && c.prices.length ? (c.turnover_pct = 0, l(c)) : r();
    }) : r();
  });
}
function Xr(e, t) {
  if (!Be(e) && _[e] && _[e].day5Trends) {
    t(_[e].day5Trends);
    return;
  }
  var a = e.indexOf(".HK") >= 0, n = /\.US$/.test(e), o = en(e, !1);
  fetch(Ao + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(i) {
    return i.json();
  }).then(function(i) {
    if (!i || i.code !== 0 || !i.data || !i.data[o])
      throw new Error("tx empty");
    var r = i.data[o], l = r.data, d = [];
    if (Array.isArray(l) ? l.forEach(function(c) {
      if (c) {
        var u = (c.date || "").replace(/[^\d]/g, "");
        d.push({ dateKey: u, itemObj: c });
      }
    }) : l && typeof l == "object" && Object.keys(l).forEach(function(c) {
      var u = l[c] || {}, f = (u.date || c || "").replace(/[^\d]/g, "");
      d.push({ dateKey: f, itemObj: u });
    }), !d.length) throw new Error("no dayList");
    d.sort(function(c, u) {
      return c.dateKey.localeCompare(u.dateKey);
    });
    var s = [];
    if (d.forEach(function(c) {
      for (var u = c.itemObj || {}, f = u.data || [], g = c.dateKey, h = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, v = 0, m = 0, b = 0; b < f.length; b++) {
        var k = f[b].split(" ");
        if (!(k.length < 2)) {
          var y = k[0].replace(/[^\d]/g, "");
          if (y.length < 4 && (y = ("0000" + y).slice(-4)), !(!a && !n && y > "1500") && !(n && y > "1600") && !(y < "0930")) {
            var T = h + " " + y.substring(0, 2) + ":" + y.substring(2, 4), x = parseFloat(k[1]) || 0, I = parseFloat(k[2]) || 0, D = b === 0 ? I : Math.max(0, I - v);
            v = I;
            var A = 0;
            if (k.length >= 4 && parseFloat(k[3]) > 0) {
              var C = parseFloat(k[3]);
              A = b === 0 ? C : Math.max(0, C - m), m = C;
            } else
              A = D * (a ? 1 : 100) * x;
            s.push(T + "," + x + "," + x + "," + x + "," + x + "," + D + "," + A + "," + x);
          }
        }
      }
    }), !s.length) throw new Error("trends empty");
    var p = { trends: s };
    _[e] || (_[e] = {}), _[e].day5Trends = p, kt("trends5d_" + e, p), t(p);
  }).catch(function() {
    if (n) {
      t(_[e] && _[e].day5Trends || null);
      return;
    }
    Yr(e, t);
  });
}
function Yr(e, t) {
  var a = jn("trends5d_" + e), n = e.indexOf(".HK") >= 0, o = e.split("."), i = o[0], r = o[1] || "", l = n ? "116." + ("00000" + i.replace(/[^\d]/g, "")).slice(-5) : (r === "SH" || i.charAt(0) === "6" || i.charAt(0) === "9" ? "1." : "0.") + i, d = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = ht(), p = "/api/qt/stock/trends2/get?secid=" + l + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + gn;
  fetch(s + "/em/trends?secid=" + l + "&ndays=5", { cache: "no-cache" }).then(function(c) {
    return c.json();
  }).then(function(c) {
    if (!c || !c.data || !c.data.trends) throw new Error("proxy empty");
    _[e] || (_[e] = {}), _[e].day5Trends = c.data, kt("trends5d_" + e, c.data), t(c.data);
  }).catch(function() {
    xn(p, d, 9e3, function(c) {
      if (!c || !c.data || !c.data.trends) {
        t(a || null);
        return;
      }
      _[e] || (_[e] = {}), _[e].day5Trends = c.data, kt("trends5d_" + e, c.data), t(c.data);
    });
  });
}
var we = "";
function vr(e, t) {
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
  Zr(e, t);
}
function Zr(e, t) {
  var a = jn("fflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", l = r + o, d = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + l + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + gn, p = ht();
  fetch(p + "/em/fflow?secid=" + l + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(u) {
      return { ok: c.ok, d: u };
    });
  }).then(function(c) {
    var u = c.d && c.d.rows || [];
    if (!u.length) {
      we = we || "东财数据不可用", t(a && a.length > 0 ? a : []);
      return;
    }
    for (var f = [], g = 0; g < u.length; g++) {
      var h = String(u[g].date || ""), v = h.split(" ")[1] || h;
      f.push({
        time: v.replace(":", ""),
        timeFull: v,
        mIdx: Kn(v, "cn"),
        main: parseFloat(u[g].main) || 0,
        small: parseFloat(u[g].small) || 0,
        mid: parseFloat(u[g].medium) || 0,
        large: parseFloat(u[g].large) || 0,
        sup: parseFloat(u[g].super) || 0
      });
    }
    we = "", _[e] || (_[e] = {}), _[e].fundFlow = f, _[e].flowTs = Date.now(), kt("fflow_" + e, f), t(f);
  }).catch(function() {
    xn(s, d, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        we = we || "东财数据不可用", t(a && a.length > 0 ? a : []);
        return;
      }
      we = "";
      for (var u = [], f = c.data.klines, g = 0; g < f.length; g++) {
        var h = f[g].split(",");
        if (!(h.length < 6)) {
          var v = h[0].split(" ")[1] || h[0];
          u.push({
            time: v.replace(":", ""),
            timeFull: v,
            mIdx: Kn(v, "cn"),
            main: parseFloat(h[1]) || 0,
            small: parseFloat(h[2]) || 0,
            mid: parseFloat(h[3]) || 0,
            large: parseFloat(h[4]) || 0,
            super: parseFloat(h[5]) || 0
          });
        }
      }
      _[e] || (_[e] = {}), _[e].fundFlow = u, _[e].flowTs = Date.now(), kt("fflow_" + e, u), t(u);
    });
  });
}
function Jr(e, t) {
  if (St(e)) {
    t(null);
    return;
  }
  qr(e, t);
}
function qr(e, t) {
  var a = jn("dfflow_" + e), n = e.split("."), o = n[0], i = n[1] || "", r = i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" || o.charAt(0) === "5" ? "1." : "0.", l = r + o, d = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), s = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + l + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + gn, p = ht();
  fetch(p + "/em/fflow?secid=" + l + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(u) {
      return { ok: c.ok, d: u };
    });
  }).then(function(c) {
    var u = c.d && c.d.rows || [];
    if (!u.length) {
      t(a || null);
      return;
    }
    for (var f = {}, g = 0; g < u.length; g++) {
      var h = String(u[g].date || "").trim();
      if (h) {
        var v = {
          main: parseFloat(u[g].main) || 0,
          small: parseFloat(u[g].small) || 0,
          mid: parseFloat(u[g].medium) || 0,
          large: parseFloat(u[g].large) || 0,
          super: parseFloat(u[g].super) || 0
        };
        f[h] = v, f[h.replace(/-/g, "")] = v;
      }
    }
    kt("dfflow_" + e, f), t(f);
  }).catch(function() {
    xn(s, d, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        t(a || null);
        return;
      }
      for (var u = {}, f = 0; f < c.data.klines.length; f++) {
        var g = c.data.klines[f].split(",");
        if (!(g.length < 6)) {
          var h = g[0].trim(), v = {
            main: parseFloat(g[1]) || 0,
            small: parseFloat(g[2]) || 0,
            mid: parseFloat(g[3]) || 0,
            large: parseFloat(g[4]) || 0,
            super: parseFloat(g[5]) || 0
          };
          u[h] = v, u[h.replace(/-/g, "")] = v;
        }
      }
      kt("dfflow_" + e, u), t(u);
    });
  });
}
function $r(e, t, a) {
  return gr(e, t, a || "1");
}
function gr(e, t, a) {
  t = t || "101", a = a || "1";
  var n = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function o(l) {
    for (var d = l && l.data && l.data.klines || [], s = [], p = 0; p < d.length; p++) {
      var c = d[p].split(",");
      if (!(c.length < 7)) {
        var u = +c[1], f = +c[2], g = +c[3], h = +c[4];
        !(u > 0) || !(f > 0) || !(g > 0) || !(h > 0) || g < h || s.push({ date: c[0].trim(), open: u, close: f, high: g, low: h, vol: +c[5] || 0, amt: +c[6] || 0 });
      }
    }
    return s;
  }
  function i(l) {
    if (l.length < 60) return !1;
    var d = (new Date(l[l.length - 1].date) - new Date(l[0].date)) / 864e5;
    return l.length >= d * 0.55;
  }
  var r = ht();
  return fetch(r + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + a + "&lmt=500", { cache: "no-cache" }).then(function(l) {
    return l.json();
  }).then(function(l) {
    var d = l && l.rows || [];
    if (d.length && i(d)) return d;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(l) {
      var d = 0, s = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], p = null;
      function c() {
        if (d >= s.length) {
          if (p)
            l(p);
          else
            try {
              mr(e).then(function(m) {
                l(m || []);
              }, function() {
                l([]);
              });
            } catch {
              l([]);
            }
          return;
        }
        var u = s[d++], f = !1, g = null, h = document.createElement("script");
        h.id = n, h.referrerPolicy = "no-referrer";
        function v() {
          if (f) return !0;
          f = !0, clearTimeout(g);
          var m = document.getElementById(n);
          return m && m.remove(), delete window[n], !1;
        }
        g = setTimeout(function() {
          v() || c();
        }, 5e3), window[n] = function(m) {
          if (!v()) {
            var b = o(m);
            i(b) ? (l(b), v()) : (b.length && (!p || b.length > p.length) && (p = b), c());
          }
        }, h.onerror = function() {
          v() || c();
        }, h.src = u + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + a + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + gn + "&cb=" + n + "&_=" + Date.now(), It(h);
      }
      c();
    });
  });
}
function Wo(e) {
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
function mr(e) {
  var t = ht();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    for (var n = a && a.rows || [], o = [], i = 0; i < n.length; i++) {
      var r = n[i].split(",");
      if (!(r.length < 7)) {
        var l = +r[1], d = +r[2], s = +r[3], p = +r[4];
        !(l > 0) || !(d > 0) || !(s > 0) || !(p > 0) || s < p || o.push({ date: r[0].trim(), open: l, close: d, high: s, low: p, vol: +r[5] || 0, amt: +r[6] || 0 });
      }
    }
    return o;
  }).catch(function() {
    return [];
  });
}
function bn(e, t) {
  t = t || "day";
  var a = en(e, !1), n = e.indexOf(".HK") >= 0, o = /\.US$/.test(e), i = Ot(e);
  if (i && (e === "N225" || e === "KS11") && (a = "gz" + e), o) {
    var r = Ur[e];
    return r ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + r + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(u) {
      return u.json();
    }).then(function(u) {
      if (!u || u.code !== 0) return [];
      var f = (u.data || {})["us" + r] || {}, g = f[t] || f["qfq" + t] || [];
      return g.map(function(h) {
        var v = +h[1], m = +h[2], b = +h[3], k = +h[4], y = +h[5] || 0, T = (v + m + b + k) / 4, x = +h[6], I = x && !isNaN(x) && x > 0 ? x : y * T;
        return { date: h[0], open: v, close: m, high: b, low: k, vol: y, amt: I };
      });
    }).catch(function() {
      return [];
    }) : fetch(On + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(u) {
      return u.text();
    }).then(function(u) {
      return Un(u), bn(e, t);
    }).catch(function() {
      return [];
    });
  }
  function l() {
    var u = e === "N225" || e === "KS11", f = u ? "100." + e : n ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = i ? $r(f, "101").then(function(h) {
      return h && h.length ? h : mr(f);
    }) : gr(f, "101", "1");
    return u ? g.then(function(h) {
      var v = ht();
      return fetch(v + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(m) {
        return m.json();
      }).then(function(m) {
        var b = m && m.rows || [];
        return b.length > (h || []).length ? b : h || [];
      }).catch(function() {
        return h || [];
      });
    }) : g;
  }
  function d(u) {
    if (!u || u.code !== 0) return [];
    var f = (u.data || {})[a] || {}, g = f["qfq" + t] || f["hk" + t] || f[t] || [];
    return g.map(function(h) {
      var v = +h[1], m = +h[2], b = +h[3], k = +h[4], y = +h[5] || 0, T = (v + m + b + k) / 4, x = +h[6], I = x && !isNaN(x) && x > 0 ? x : y * (n ? 1 : 100) * T;
      return { date: h[0], open: v, close: m, high: b, low: k, vol: y, amt: I };
    });
  }
  var s = n ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], p = 0;
  function c() {
    if (p >= s.length) return l();
    var u = s[p++] + a + "," + t + ",,,500,qfq&_=" + Date.now(), f = typeof AbortController < "u" ? new AbortController() : null, g = f ? setTimeout(function() {
      try {
        f.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(u, { cache: "no-cache", signal: f ? f.signal : void 0 }).then(function(h) {
      return h.json();
    }).then(function(h) {
      g && clearTimeout(g);
      var v = d(h);
      return v.length >= 250 ? v : v.length ? l().then(function(m) {
        return m && m.length > v.length ? m : v;
      }) : c();
    }).catch(function() {
      return g && clearTimeout(g), c();
    });
  }
  return c();
}
var zr = {};
function Qr(e) {
  return Promise.all(e.map(function(t) {
    var a = t._fc.indexOf(".HK") >= 0, n = tr[t._fc];
    if (!a && !(n && n.bars && n.bars.length >= 2)) return Promise.resolve();
    var o;
    if (a) {
      var i = zr[t._fc];
      o = i && Date.now() - i.ts < 6e5 ? Promise.resolve(i.data) : bn(t._fc).then(function(r) {
        return r && r.length && (zr[t._fc] = { ts: Date.now(), data: r }), r;
      });
    } else
      o = Promise.resolve(n.bars);
    return o.then(function(r) {
      if (!(!r || r.length < 2)) {
        var l = r.length, d = t.price > 0 ? t.price : r[l - 1].close;
        if (a) {
          if (l >= 6) {
            var s = r[l - 6].close;
            s > 0 && (t.change_5d = +((d - s) / s * 100).toFixed(2));
          } else if (l >= 2) {
            var p = r[0].close;
            p > 0 && (t.change_5d = +((d - p) / p * 100).toFixed(2));
          }
          if (l >= 21) {
            var c = r[l - 21].close;
            c > 0 && (t.change_20d = +((d - c) / c * 100).toFixed(2));
          } else if (l >= 2) {
            var p = r[0].close;
            p > 0 && (t.change_20d = +((d - p) / p * 100).toFixed(2));
          }
          if (l >= 61) {
            var u = r[l - 61].close;
            u > 0 && (t.change_60d = +((d - u) / u * 100).toFixed(2));
          } else if (l >= 2) {
            var p = r[0].close;
            p > 0 && (t.change_60d = +((d - p) / p * 100).toFixed(2));
          }
          if (l >= 121) {
            var f = r[l - 121].close;
            f > 0 && (t.change_120d = +((d - f) / f * 100).toFixed(2));
          }
          for (var g = (/* @__PURE__ */ new Date()).getFullYear().toString(), h = null, v = l - 1; v >= 0; v--)
            if (r[v].date && !r[v].date.startsWith(g)) {
              h = r[v];
              break;
            }
          h && h.close > 0 && (t.ytd_change = +((d - h.close) / h.close * 100).toFixed(2));
        } else if (l >= 121) {
          var f = r[l - 121].close;
          f > 0 && (t.change_120d = +((d - f) / f * 100).toFixed(2));
        }
      }
    }).catch(function() {
    });
  }));
}
var R = [], cn = "change_pct", rt = !0, At = [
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
At.forEach(function(e) {
  ft[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  ft[e] = !1;
});
function jo() {
  rt = !rt, document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge();
}
function yr() {
  var e = "";
  At.forEach(function(n) {
    var o = !!ft[n.k];
    e += '<label class="col-dd-item' + (o ? " on" : "") + '"><input type="checkbox"' + (o ? " checked" : "") + ` onchange="toggleCol('` + n.k + `')">` + n.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var a = At.filter(function(n) {
      return !!ft[n.k];
    }).length;
    t.innerHTML = "显示列(" + a + "/" + At.length + ") ▾";
  }
}
function Uo(e) {
  ft[e] = !ft[e], yr(), Ge();
}
function Go(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var a = t.classList.toggle("open"), n = document.getElementById("colDDBtn");
    n && n.classList.toggle("on", a), a ? setTimeout(function() {
      document.addEventListener("click", An);
    }, 0) : document.removeEventListener("click", An);
  }
}
function An() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", An);
}
function eo(e, t) {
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
function to(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function no() {
  var e = mn();
  return R.slice().sort(function(t, a) {
    var n = t._fc, o = a._fc, i = e.indexOf(n) >= 0, r = e.indexOf(o) >= 0;
    if (i !== r) return i ? -1 : 1;
    var l = t[cn] || 0, d = a[cn] || 0;
    return rt ? d - l : l - d;
  });
}
function ro() {
  var e = ["140px", "120px"];
  return At.forEach(function(t) {
    ft[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function Ge() {
  wn();
  var e = ro(), t = no(), a = Y ? Mt(Y) : null;
  a && (t = t.filter(function(r) {
    return a.codes.indexOf(r._fc) >= 0;
  }));
  var n = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  n += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', At.forEach(function(r) {
    if (ft[r.k]) {
      if (r.k === "kthumb") {
        n += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var l = r.k === cn ? '<span class="smark">' + (rt ? "▼" : "▲") + "</span>" : "";
      n += `<div class="col-cell header-cell" onclick="doSort('` + r.k + `')"` + (r.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + r.l + l + "</div>";
    }
  }), n += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var o = mn(), i = !1;
  t.forEach(function(r) {
    var l = r._fc, d = o.indexOf(l) >= 0;
    !i && !d && t.filter(function(s) {
      return o.indexOf(s._fc) >= 0;
    }).length > 0 && (n += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', i = !0), n += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', n += `<div class="col-name" onclick="openKlineModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (r.name || r.symbol) + pr(l, ".52em") + '</div><div class="scode">' + l + "</div></div>", n += `<div class="col-spark" onclick="openSparkModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + r.symbol + '"></canvas></div>', At.forEach(function(s) {
      if (ft[s.k]) {
        if (s.k === "kthumb") {
          n += `<div class="col-cell" onclick="openKlineModal('` + l + "','" + (r.name || r.symbol) + "'," + (r.float_mcap_yi || 0) + "," + (r.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + r.symbol + '"></canvas></div>';
          return;
        }
        var p = r[s.k], c = s.k === "change_5d", u = "col-cell " + (s.c || "") + " " + to(s.k, p) + (c ? " col-5d-btn" : "");
        n += '<div class="' + u + '"' + (c ? ` onclick="open5DayModal('` + l + "','" + (r.name || r.symbol) + `')"` : "") + ">" + eo(p, s.f) + "</div>";
      }
    }), n += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + l + `',event)" style="cursor:pointer;color:` + (d ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + l + "','" + lt(r.name || r.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, n += "</div>";
  }), a && (n += '<div style="grid-column:1/-1;padding:10px;text-align:center">', n += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = n || '<div class="loading-text">暂无数据</div>', t.forEach(function(r) {
    var l = document.getElementById("sp_" + r.symbol);
    l && io(r._fc, l);
  }), t.forEach(function(r) {
    var l = document.getElementById("kt_" + r.symbol);
    l && Ln(r._fc, l);
  });
}
function Vo(e) {
  e !== "kthumb" && (cn === e ? rt = !rt : (cn = e, rt = !0), document.getElementById("sortDirBtn").textContent = rt ? "↓ 降序" : "↑ 升序", Ge());
}
var it = [], er = {}, Y = localStorage.getItem("wlCurrentGroup") || null;
Mt(Y) || (Y = null);
function Xo() {
  return it;
}
function Yo() {
}
function xr() {
  var e = he && he.api || {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function tn(e) {
  return er[e] || null;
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
function wn() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = pt(), a = function(o) {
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
  if (e && W && !Bt()) {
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
    var l = (a - t.top) / r - 2;
    l > 0 && Math.abs(W.clientHeight - l) > 2 && (W.style.minHeight = Math.ceil(l) + "px");
    var d = Math.max(200, Math.ceil((a - e.getBoundingClientRect().top) / r) - 2), s = parseFloat(e.style.height) || 0;
    Math.abs(s - d) > 1 && (e.style.height = d + "px");
  }
}
function oo(e) {
  Y = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), wn(), Ge();
}
function Zo() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Mt(e)) {
      alert("分组「" + e + "」已存在"), oo(e);
      return;
    }
    var t = Wt(["watchlistGroupCreate"]);
    if (!t) {
      alert(Qt);
      return;
    }
    Promise.resolve(t.call(he.api, e)).then(function() {
      return jt();
    }).catch(function(a) {
      alert("创建失败: " + (a && a.message || a));
    });
  }
}
function Jo() {
  if (!xr()) {
    alert(Qt);
    return;
  }
  if (Y) {
    var e = Y, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Mt(t)) {
        alert("已存在同名分组");
        return;
      }
      var a = Wt(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(a.call(he.api, tn(e), t)).then(function() {
        return Y = t, localStorage.setItem("wlCurrentGroup", t), jt();
      }).catch(function(n) {
        alert("重命名失败: " + (n && n.message || n));
      });
    }
  }
}
function qo() {
  if (!xr()) {
    alert(Qt);
    return;
  }
  if (Y && confirm("删除分组「" + Y + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Wt(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(he.api, tn(Y))).then(function() {
      return Y = null, localStorage.removeItem("wlCurrentGroup"), jt();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function $o() {
  var e = Mt(Y);
  if (e) {
    var t = pt(), a = {};
    R.forEach(function(r) {
      a[r._fc] = r.name || r.symbol;
    });
    var n = t.filter(function(r) {
      return e.codes.indexOf(r) < 0;
    }), o = document.createElement("div");
    o.id = "batchAddOverlay", o.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var i = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    i += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Ee(Y) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', n.length ? (i += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', i += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', n.forEach(function(r) {
      var l = a[r] || r;
      i += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + r + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Ee(l) + ' <span style="color:#8b93a5;font-size:10px">' + r + "</span></span></label>";
    }), i += "</div>", i += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : i += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', i += "</div>", o.innerHTML = i, It(o), o.onclick = function(r) {
      r.target === o && Hn();
    };
  }
}
function Hn() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function Qo(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), ao();
}
function ao() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function ea() {
  var e = Mt(Y);
  if (!e) {
    Hn();
    return;
  }
  var t = Wt(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(Qt);
    return;
  }
  var a = tn(Y), n = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(o) {
    e.codes.indexOf(o.value) < 0 && n.indexOf(o.value) < 0 && n.push(o.value);
  }), Hn(), n.length && Promise.all(n.map(function(o) {
    return Promise.resolve(a ? t.call(he.api, a, o) : t.call(he.api, o)).catch(function() {
      return null;
    });
  })).then(function() {
    return jt();
  });
}
wn();
var Bn = {};
function io(e, t) {
  hr(e).then(function(a) {
    document.body.contains(t) && a.prices && a.prices.length > 1 && lo(t, a.prices, a.last_close);
  }).catch(function() {
    Bn[e] = Date.now() + 6e4;
  });
}
function lo(e, t, a) {
  for (var n = ut(e), o = n.ctx, i = n.w, r = n.h, l = 1 / 0, d = -1 / 0, s = 0; s < t.length; s++)
    t[s] < l && (l = t[s]), t[s] > d && (d = t[s]);
  l === d && (l -= 0.01, d += 0.01);
  var p = t[t.length - 1], c = a > 0 ? a : t[0], u = p >= c ? "#f04438" : "#12b76a";
  o.beginPath(), o.strokeStyle = u, o.lineWidth = 1;
  for (var f = 2, g = (i - f * 2) / (t.length - 1), s = 0; s < t.length; s++) {
    var h = f + s * g, v = r - f - (t[s] - l) / (d - l) * (r - f * 2);
    s === 0 ? o.moveTo(h, v) : o.lineTo(h, v);
  }
  o.stroke();
  var m = f + (t.length - 1) * g, b = r - f - (p - l) / (d - l) * (r - f * 2);
  o.fillStyle = u, o.beginPath(), o.arc(m, b, 2, 0, Math.PI * 2), o.fill();
}
var tr = {}, se = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, Tn = {};
function ta(e) {
  se.list.push(e), _n();
}
function _n() {
  for (; se.active < se.max && se.list.length; ) {
    var e = Date.now();
    if (e < se.pauseUntil) {
      setTimeout(_n, se.pauseUntil - e + 50);
      return;
    }
    if (Bt()) {
      setTimeout(_n, 3e3);
      return;
    }
    var t = Math.max(0, se.last + se.gap - e), a = se.list.shift();
    se.active++, se.last = e + t, setTimeout(function() {
      a(function(n) {
        se.active--, n === !1 ? se.fails++ : se.fails = 0, se.fails >= 3 && (se.pauseUntil = Date.now() + 45e3, se.fails = 0), _n();
      });
    }, t);
  }
}
function Ln(e, t, a) {
  var n = tr[e];
  if (n && Date.now() - n.ts < 216e5) {
    nr(t, n.bars.slice(-60));
    return;
  }
  Tn[e] || (Tn[e] = 1, ta(function(o) {
    bn(e).then(function(i) {
      var r = !!(i && i.length);
      o(r), delete Tn[e];
      var l = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(l) || !r)) {
        var d = i.slice(-320);
        tr[e] = { ts: Date.now(), bars: d }, nr(l, d.slice(-60));
      }
    }).catch(function() {
      o(!1), delete Tn[e];
      var i = a || 0;
      i < 3 && t && setTimeout(function() {
        if (Bt()) {
          Ln(e, t, 0);
          return;
        }
        Ln(e, t, i + 1);
      }, [6e3, 18e3, 45e3][i]);
    });
  }));
}
function nr(e, t) {
  for (var a = ut(e), n = a.ctx, o = a.w, i = a.h, r = 1 / 0, l = -1 / 0, d = 0; d < t.length; d++)
    t[d].low < r && (r = t[d].low), t[d].high > l && (l = t[d].high);
  r === l && (r -= 0.01, l += 0.01);
  for (var s = o / t.length, p = Math.max(1, s * 0.55), d = 0; d < t.length; d++) {
    var c = t[d], u = c.close >= c.open, f = s * d + s / 2, g = i - 1 - (c.high - r) / (l - r) * (i - 2), h = i - 1 - (c.low - r) / (l - r) * (i - 2), v = i - 1 - (c.open - r) / (l - r) * (i - 2), m = i - 1 - (c.close - r) / (l - r) * (i - 2), b = u ? "#f04438" : "#12b76a";
    n.strokeStyle = b, n.lineWidth = 1, n.beginPath(), n.moveTo(f, g), n.lineTo(f, h), n.stroke(), n.fillStyle = b, n.fillRect(f - p / 2, Math.min(v, m), p, Math.max(1, Math.abs(m - v)));
  }
}
var Le = [], Ke = [], pe = [], br = [], H = [], Lt = 0, xt = 0, X = "", ke = null, re = -1, z = [], xe = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function dt(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), a = e >= 0 ? "+" : "-";
  return t >= 1e8 ? a + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? a + (t / 1e4).toFixed(1) + "万" : a + t.toFixed(0) + "元";
}
function na(e) {
  xe[e] = !xe[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = xe[e] ? "1" : "0.35", t.style.textDecoration = xe[e] ? "none" : "line-through"), Qe(Le, Ke, re);
}
function qt(e) {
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
    s && (s.textContent = dt(d), s.style.color = d >= 0 ? "#f04438" : "#12b76a");
  }
  r("val_main", t.main), r("val_super", t.super), r("val_large", t.large), r("val_mid", t.mid), r("val_small", t.small);
}
function Kn(e, t) {
  if (!e) return -1;
  var a = e.replace(":", "");
  if (a.length < 4) return -1;
  var n = parseInt(a.substring(0, 2), 10) * 60 + parseInt(a.substring(2, 4), 10);
  return t === "hk" ? n <= 720 ? Math.max(0, Math.min(150, n - 570)) : Math.max(150, Math.min(330, 150 + (n - 780))) : t === "us" ? Math.max(0, Math.min(390, n - 570)) : t === "global" ? Math.max(0, Math.min(390, n - 480)) : n <= 690 ? Math.max(0, Math.min(120, n - 570)) : Math.max(120, Math.min(240, 120 + (n - 780)));
}
function Nn(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    ke && (clearInterval(ke), ke = null);
    return;
  }
  if (!Bt()) {
    if (!e && !Be(X)) {
      ke && (clearInterval(ke), ke = null);
      var a = document.getElementById("sparkModalUpdateTime");
      a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
      return;
    }
    for (var n = X, o = null, i = 0; i < R.length; i++)
      if (R[i]._fc === X) {
        o = R[i];
        break;
      }
    hr(X, 0).then(function(r) {
      if (n === X && r.prices && r.prices.length > 0) {
        Le = r.prices, Ke = r.amounts || [], pe = r.cumVols || [], br = r.rawTimes || [], xt = r.turnover_pct > 0 ? r.turnover_pct : o ? o.turnover_pct : 0, r.last_close > 0 && (Lt = r.last_close), Qe(r.prices, Ke, re);
        var l = document.getElementById("sparkModalUpdateTime");
        l && (l.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(X) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    }), St(X) || vr(X, function(r) {
      r && r.length > 0 ? (z = r, qt(re)) : we = we || "东财数据不可用", Qe(Le, Ke, re);
    });
  }
}
function ra() {
  we = "", z = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), Qe(Le, Ke, re), _[X] && (_[X].fundFlow = null, _[X].flowTs = 0), St(X) || vr(X, function(t) {
    t && t.length > 0 && (z = t, qt(re)), Qe(Le, Ke, re);
  });
}
var rr = 400;
function Et(e) {
  e && (e.style.zIndex = ++rr, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++rr;
  })));
}
function wr(e, t, a) {
  var n = document.getElementById("etfHoldPop") ? { code: un, name: mo, lastClose: Lt } : null;
  X = e, Lt = a || 0, re = -1, Le = [], Ke = [], pe = [], br = [], H = [], z = [], n && yo(n), Vn();
  var o = St(e), i = document.getElementById("sparkModal");
  if (!i) {
    i = document.createElement("div"), i.id = "sparkModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, It(i), i.onclick = function(u) {
      u.target === i && so();
    };
    var r = document.getElementById("sparkModalCanvas");
    r.addEventListener("mousemove", function(u) {
      co(u, r);
    }), r.addEventListener("mouseleave", function() {
      re = -1, document.getElementById("sparkTooltip").style.display = "none", qt(-1), Qe(Le, Ke, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var l = document.getElementById("sparkModalName");
  ur(e) ? (l.style.cursor = "pointer", l.title = "点击查看成分股") : (l.style.cursor = "", l.title = "");
  var d = document.getElementById("sparkFlowLegends");
  d && (d.style.display = o ? "none" : "flex");
  var s = document.getElementById("sparkModalTurnoverBox");
  s && (s.style.display = Ot(e) ? "none" : "inline"), i.style.display = "flex", Et(i);
  var p = document.getElementById("sparkModalCanvas"), c = ut(p);
  c.ctx.fillStyle = Tt(p), c.ctx.fillRect(0, 0, c.w, c.h), Nn(!0), ke && (clearInterval(ke), ke = null), Be(X) && (ke = setInterval(function() {
    Nn(!1);
  }, 3e3));
}
function so() {
  ke && (clearInterval(ke), ke = null), re = -1, Vn();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    Mr();
    var a = Rn;
    Rn = null, a && (wr(a.code, a.name, a.lastClose), Er(a.code, a.name));
  }
}
function co(e, t) {
  var a = document.getElementById("sparkTooltip");
  if (!H.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, l = 65;
  if (o < r || o > n.width - l) {
    re !== -1 && (re = -1, a.style.display = "none", qt(-1), Qe(Le, Ke, -1));
    return;
  }
  for (var d = 0, s = 1 / 0, p = 0; p < H.length; p++) {
    var c = Math.abs(H[p].x - o);
    c < s && (s = c, d = p);
  }
  var u = re;
  re = d;
  var f = H[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 220 && (g = f.x - 220);
  var h = i - 80;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.rawTime ? f.rawTime.length >= 4 ? f.rawTime.substring(0, 2) + ":" + f.rawTime.substring(2, 4) : f.rawTime : "", m = f.v, b = Lt > 0 ? Lt : Le[0], k = b > 0 ? (m - b) / b * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = v, document.getElementById("sparkTooltipPrice").textContent = m.toFixed(2);
  var y = document.getElementById("sparkTooltipPct");
  y.textContent = (k >= 0 ? "+" : "") + k.toFixed(2) + "%", y.style.color = k >= 0 ? "#f04438" : "#12b76a";
  var T = document.getElementById("sparkTooltipExtraRow"), x = document.getElementById("sparkTooltipTurnover"), I = document.getElementById("sparkTooltipAmt"), D = x ? x.parentElement : null, A = I ? I.parentElement : null;
  function C(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var B = Ot(X), L = "";
  if (!B)
    D && (D.style.display = "block"), x && (x.textContent = f.toPct ? f.toPct.toFixed(2) + "%" : "0.00%"), f.amt && (L = "成交额: " + C(f.amt));
  else if (D && (D.style.display = "none"), f.amt)
    L = "成交额: " + C(f.amt);
  else if (re >= 0 && pe.length > re) {
    var w = pe[re] - (re ? pe[re - 1] : 0);
    w > 0 && (L = "成交量: " + (w >= 1e8 ? (w / 1e8).toFixed(2) + "亿" : w >= 1e4 ? (w / 1e4).toFixed(1) + "万" : String(w)));
  }
  T && (T.style.display = !B || L ? "block" : "none"), A && (A.style.display = L ? "block" : "none", I && (I.textContent = L));
  var ve = document.getElementById("sparkTooltipFlowBox");
  if (!St(X) && z && z.length > 0) {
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
  d !== u && (qt(d), Qe(Le, Ke, d));
}
function Qe(e, t, a) {
  Le = e, Ke = t || [];
  var n = document.getElementById("sparkModalCanvas");
  if (!n) return;
  var o = document.getElementById("sparkFlowRetry");
  o && (o.style.display = "none");
  var i = ut(n), r = i.ctx, l = i.w, d = i.h;
  if (r.fillStyle = Tt(n), r.fillRect(0, 0, l, d), !e || e.length < 1) return;
  var s = Lt > 0 ? Lt : e[0], p = 58, c = 65, u = 25, f = 35, g = l - p - c, h = d - u - f, v = St(X), m = X.indexOf(".HK") >= 0, b = /\.US$/.test(X), k = X === "N225" || X === "KS11", y = k || b ? 390 : m ? 330 : 240;
  k && (v = !0);
  var T = (!pe.length || !pe.some(function(J) {
    return J > 0;
  })) && (!t.length || !t.some(function(J) {
    return J > 0;
  })), x, I, D, A, C;
  v && T ? (I = 0, A = 0, D = 0, C = 0, x = h) : T ? (I = h * 0.78, D = 0, C = 0, x = h - I - 8, A = u + x + 8) : v ? (I = 0, A = 0, x = h * 0.72, D = h * 0.28, C = u + x + 4) : (x = h * 0.54, I = h * 0.24, A = u + x + 8, D = h * 0.22 - 14, C = A + I + 6);
  for (var B = 0, L = 0, w = 0; w < e.length; w++) {
    var ve = e[w] - s;
    ve > B && (B = ve), ve < L && (L = ve);
  }
  var K = Math.max(B, -L) * 1.15;
  K < 1e-3 && (K = s * 5e-3 || 0.01);
  var S = s - K, ee = s + K, de = u + x - (s - S) / (ee - S) * x, M = pe.length > 0 ? pe[pe.length - 1] : 0, _e = xt > 0 ? xt : 0.01, j = document.getElementById("sparkModalTurnoverVal");
  j && (j.textContent = xt ? xt.toFixed(2) + "%" : "0.00%");
  var U = document.getElementById("sparkModalPriceInfo");
  if (U && e.length > 0) {
    var ge = e[e.length - 1], ie = ge - s, ce = s > 0 ? ie / s * 100 : 0;
    U.innerHTML = '<span style="color:' + (ie >= 0 ? "#f04438" : "#12b76a") + '">' + ge.toFixed(2) + " (" + (ie >= 0 ? "+" : "") + ce.toFixed(2) + "%)</span>";
  }
  H = [];
  for (var vt = b ? "us" : k ? "global" : m ? "hk" : "cn", w = 0; w < e.length; w++) {
    var G = br[w], q = Kn(G, vt);
    q < 0 && (q = e.length > 1 ? Math.round(w / (e.length - 1) * y) : w);
    var Ne = M > 0 && xt > 0 ? pe[w] / M * xt : 0, Re = p + q / y * g, oe = u + x - (e[w] - S) / (ee - S) * x, V = u + x - Ne / _e * x * 0.85;
    H.push({ x: Re, y: oe, yTo: V, v: e[w], toPct: Ne, amt: t[w], rawTime: G, mIdx: q });
  }
  r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
  for (var P = 0; P < 5; P++) {
    var N = u + P * x / 4;
    r.beginPath(), r.moveTo(p, N), r.lineTo(l - c, N), r.stroke();
  }
  if (H.length > 0) {
    var Pe = u + x, _t = e[e.length - 1], Ct = _t > s ? "rgba(239,68,68,0.12)" : _t < s ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    r.beginPath(), r.moveTo(H[0].x, H[0].y);
    for (var fe = 1; fe < H.length; fe++)
      r.lineTo(H[fe].x, H[fe].y);
    r.lineTo(H[H.length - 1].x, Pe), r.lineTo(H[0].x, Pe), r.closePath(), r.fillStyle = Ct, r.fill();
  }
  r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(p, de), r.lineTo(l - c, de), r.stroke(), r.setLineDash([]);
  var O = de;
  if (O > u + x - 10 && (O = u + x - 10), O < u + 12 && (O = u + 12), H.length > 1 && xt > 0 && !Ot(X)) {
    r.strokeStyle = "#a855f7", r.lineWidth = 1.2, r.beginPath(), r.moveTo(H[0].x, H[0].yTo);
    for (var w = 1; w < H.length; w++)
      r.lineTo(H[w].x, H[w].yTo);
    r.stroke();
  }
  for (var w = 0; w < H.length - 1; w++) {
    var Ve = H[w].v >= s || H[w + 1].v >= s ? "#f04438" : "#12b76a";
    r.beginPath(), r.strokeStyle = Ve, r.lineWidth = 1.5, r.moveTo(H[w].x, H[w].y), r.lineTo(H[w + 1].x, H[w + 1].y), r.stroke();
  }
  var Oe = A + I / 2, Ce = 1e4;
  function Ut(J) {
    return Oe - J / Ce * (I / 2);
  }
  if (!v && I > 0)
    if (r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1, r.strokeRect(p, A, g, I), r.strokeStyle = "rgba(255,255,255,.28)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(p, Oe), r.lineTo(l - c, Oe), r.stroke(), r.setLineDash([]), z && z.length > 0) {
      let J = function(Me, Sn, Fo, Po) {
        r.strokeStyle = Sn, r.lineWidth = Fo, Po ? r.setLineDash([5, 3]) : r.setLineDash([]), r.beginPath();
        for (var _r = !1, Yn = 0; Yn < z.length; Yn++) {
          var Zn = z[Yn];
          if (!(Zn.mIdx < 0)) {
            var Cr = p + Zn.mIdx / y * g, Fr = Ut(Zn[Me]);
            _r ? r.lineTo(Cr, Fr) : (r.moveTo(Cr, Fr), _r = !0);
          }
        }
        r.stroke(), r.setLineDash([]);
      };
      for (var le = 0, fe = 0; fe < z.length; fe++) {
        var ae = z[fe];
        xe.main && Math.abs(ae.main) > le && (le = Math.abs(ae.main)), xe.super && Math.abs(ae.super) > le && (le = Math.abs(ae.super)), xe.large && Math.abs(ae.large) > le && (le = Math.abs(ae.large)), xe.mid && Math.abs(ae.mid) > le && (le = Math.abs(ae.mid)), xe.small && Math.abs(ae.small) > le && (le = Math.abs(ae.small));
      }
      le < 1e4 && (le = 1e4), Ce = le * 1.15, xe.small && J("small", "#12b76a", 1.2, !1), xe.mid && J("mid", "#38bdf8", 1.2, !1), xe.large && J("large", "#f97316", 1.6, !1), xe.super && J("super", "#f04438", 1.8, !1), xe.main && J("main", "#facc15", 2.8, !0), r.textAlign = "right", r.font = "10px sans-serif", r.fillStyle = "#f04438", r.fillText("+" + dt(Ce).replace("+", ""), p - 2, A + 10), r.fillStyle = "#ffffff", r.fillText("0轴", p - 2, Oe + 3), r.fillStyle = "#12b76a", r.fillText("-" + dt(Ce).replace("+", ""), p - 2, A + I - 2), r.textAlign = "left", r.fillStyle = "#f04438", r.fillText("净流入", l - c + 4, A + 10), r.fillStyle = "#8b93a3", r.fillText("0.00", l - c + 4, Oe + 3), r.fillStyle = "#12b76a", r.fillText("净流出", l - c + 4, A + I - 2);
    } else {
      var o = document.getElementById("sparkFlowRetry");
      o && (o.style.display = we ? "block" : "none");
      var gt = document.getElementById("sparkFlowErrText");
      gt && we && (gt.textContent = "资金流拉取失败: " + we), r.fillStyle = we ? "#f04438" : "#8b93a3", r.font = "11px sans-serif", r.textAlign = "center", r.fillText(we ? "资金流拉取失败" : "正在拉取主力资金流向数据...", p + g / 2, A + I / 2 + 4);
    }
  if (D > 0) {
    for (var me = 0, ze = null, w = 0; w < t.length; w++)
      t[w] > me && (me = t[w]);
    if (!(me > 0) && pe.length) {
      ze = new Array(pe.length);
      for (var w = 0; w < pe.length; w++)
        ze[w] = pe[w] - (w ? pe[w - 1] : 0), ze[w] > me && (me = ze[w]);
    }
    if (me > 0) {
      let J = function(Me) {
        return Me >= 1e8 ? (Me / 1e8).toFixed(1) + "亿" : Me >= 1e4 ? (Me / 1e4).toFixed(0) + "万" : String(Math.round(Me));
      };
      for (var Q = Math.max(1, g / y * 0.75), w = 0; w < H.length; w++) {
        var Ft = H[w], Xe = ze ? ze[w] : Ft.amt, ye = Xe / me * D * 0.88, Ye = w === 0 ? s : e[w - 1];
        r.fillStyle = Ft.v >= Ye ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", r.fillRect(Ft.x - Q / 2, C + D - ye, Q, ye);
      }
      r.strokeStyle = "rgba(255,255,255,.15)", r.lineWidth = 1, r.beginPath(), r.moveTo(p, C - 3), r.lineTo(l - c, C - 3), r.stroke(), r.fillStyle = "#8b93a3", r.font = "9px sans-serif", r.textAlign = "right";
      for (var $ = [[1, J(me)], [0.5, J(me / 2)], [0, "0"]], We = 0; We < $.length; We++) {
        var mt = C + D - $[We][0] * D * 0.88;
        r.fillText($[We][1], p - 2, mt + 3);
      }
      r.textAlign = "left";
    }
  }
  r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
  for (var P = 0; P < 5; P++) {
    var F = ee - P * (ee - S) / 4, N = u + P * x / 4;
    Math.abs(N - O) < 16 || r.fillText(F.toFixed(2), p - 2, N + 4);
  }
  r.textAlign = "left";
  for (var Z = s > 0 ? (ee - s) / s * 100 : 0, Te = s > 0 ? (S - s) / s * 100 : 0, P = 0; P < 5; P++) {
    var De = Z - P * (Z - Te) / 4, N = u + P * x / 4;
    Math.abs(N - O) < 18 || (r.fillStyle = De >= 0 ? "#f04438" : "#12b76a", r.fillText((De >= 0 ? "+" : "") + De.toFixed(2) + "%", l - c + 4, N + 4));
  }
  r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("昨收", p - 2, O - 8), r.fillText(s.toFixed(2), p - 2, O + 4), r.textAlign = "left", r.fillText("0.00%", l - c + 4, O + 3);
  var et = D > 0 ? C + D : I > 0 ? A + I : u + x;
  r.fillStyle = "#d1d5db", r.font = "10px sans-serif", r.textAlign = "center";
  var rn = b ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : k ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : m ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (rn.forEach(function(J) {
    var Me = p + J.m / y * g;
    r.strokeStyle = "rgba(255,255,255,.15)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(Me, u), r.lineTo(Me, et), r.stroke(), r.setLineDash([]), r.fillText(J.l, Me, d - f + 14);
  }), a !== void 0 && a >= 0 && a < H.length) {
    var ue = H[a];
    if (r.strokeStyle = "rgba(255,255,255,0.7)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(ue.x, u), r.lineTo(ue.x, et), r.stroke(), r.beginPath(), r.moveTo(p, ue.y), r.lineTo(l - c, ue.y), r.stroke(), r.setLineDash([]), r.fillStyle = ue.v >= s ? "#f04438" : "#12b76a", r.beginPath(), r.arc(ue.x, ue.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(ue.x, ue.y, 4, 0, Math.PI * 2), r.stroke(), !v && I > 0 && z && z.length > 0) {
      for (var Ze = null, je = 0; je < z.length; je++)
        if (z[je].mIdx === ue.mIdx) {
          Ze = z[je];
          break;
        }
      if (!Ze)
        for (var Ae = 1 / 0, je = 0; je < z.length; je++) {
          var Gt = Math.abs(z[je].mIdx - ue.mIdx);
          Gt < Ae && (Ae = Gt, Ze = z[je]);
        }
      if (Ze && xe.main) {
        var on = Ut(Ze.main);
        r.fillStyle = "#facc15", r.beginPath(), r.arc(ue.x, on, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(ue.x, on, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Fe = "", fn = null, ne = [], ot = -1, Se = null, Je = 0, bt = 0, an = !1, Dr = 0, Ar = 0, te = [];
function oa() {
  Dt = !Dt, localStorage.setItem("show5dVolume", Dt ? "true" : "false"), kr(), $e(ot);
}
function kr() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Dt ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Dt ? "#eab308" : "#8b93a3", e.style.borderColor = Dt ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function or(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Se && (clearInterval(Se), Se = null);
    return;
  }
  if (!Bt()) {
    if (!e && !Be(Fe)) {
      Se && (clearInterval(Se), Se = null);
      var a = document.getElementById("modal5dUpdateTime");
      a && a.textContent.indexOf("已停止刷新") < 0 && (a.textContent += "（已停止刷新）");
      return;
    }
    var n = Fe;
    Xr(Fe, function(o) {
      if (n === Fe) {
        var i = document.getElementById("modal5dCanvas"), r = ut(i);
        if (!o || !o.trends || !o.trends.length) {
          fn || (r.ctx.fillStyle = Tt(i), r.ctx.fillRect(0, 0, r.w, r.h), r.ctx.fillStyle = "#f04438", r.ctx.textAlign = "center", r.ctx.fillText("未能获取到5日分时数据", r.w / 2, r.h / 2));
          return;
        }
        fn = o, fo(o), $e(-1);
        var l = document.getElementById("modal5dUpdateTime");
        l && (l.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Be(Fe) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function aa(e, t) {
  Fe = e, ot = -1, fn = null, ne = [], bt = 0;
  var a = document.getElementById("modal5d");
  if (!a) {
    a = document.createElement("div"), a.id = "modal5d", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, It(a), a.onclick = function(r) {
      r.target === a && uo();
    };
    var n = document.getElementById("modal5dCanvas");
    n.addEventListener("mousemove", function(r) {
      Cn(r, n);
    }), n.addEventListener("mouseleave", function() {
      ot = -1, document.getElementById("modal5dTooltip").style.display = "none", fn && $e(-1);
    }), n.addEventListener("wheel", function(r) {
      if (r.preventDefault(), !(!ne || !ne.length)) {
        var l = n.getBoundingClientRect(), d = r.clientX - l.left, s = 58, p = 65, c = l.width - s - p, u = Math.max(0, Math.min(1, (d - s) / c)), f = ne.length, g = f - bt, h = Math.max(0, g - Je), v = h + u * Math.max(0, g - h - 1), m = r.deltaY > 0 ? 1 : -1, b = Math.ceil(Je * 0.15) || 20, k = Math.max(40, Math.min(f, Je + m * b)), y = v - u * Math.max(0, k - 1), T = y + k;
        y < 0 && (y = 0, T = k), T > f && (T = f, y = Math.max(0, f - k)), Je = k, bt = Math.max(0, Math.round(f - T)), $e(-1), Cn(r, n);
      }
    }, { passive: !1 }), n.addEventListener("dblclick", function(r) {
      r.preventDefault(), !(!ne || !ne.length) && (an = !1, Je = ne.length, bt = 0, ot = -1, document.getElementById("modal5dTooltip").style.display = "none", $e(-1), Cn(r, n));
    }), n.addEventListener("mousedown", function(r) {
      r.button === 0 && (an = !0, n.style.cursor = "grabbing", Dr = r.clientX, Ar = bt);
    }), window.addEventListener("mousemove", function(r) {
      if (!(!an || !ne || !ne.length)) {
        var l = n.getBoundingClientRect(), d = l.width - 58 - 65, s = d / Je, p = Math.round((r.clientX - Dr) / s);
        bt = Math.max(0, Math.min(ne.length - Je, Ar + p)), $e(-1);
      }
    }), window.addEventListener("mouseup", function() {
      an && (an = !1, n.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, kr(), a.style.display = "flex", Et(a);
  var o = document.getElementById("modal5dCanvas"), i = ut(o);
  i.ctx.fillStyle = Tt(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#8b93a3", i.ctx.font = "14px sans-serif", i.ctx.textAlign = "center", i.ctx.fillText("正在拉取 5 日分时数据...", i.w / 2, i.h / 2), or(!0), Se && (clearInterval(Se), Se = null), Be(Fe) && (Se = setInterval(function() {
    or(!1);
  }, 15e3));
}
function fo(e) {
  var t = e.trends || [];
  if (t.length) {
    var a = {}, n = [];
    t.forEach(function(h) {
      var v = h.split(",")[0], m = v.split(" ")[0];
      a[m] || (a[m] = [], n.push(m)), a[m].push(h);
    });
    for (var o = t[t.length - 1].split(","), i = parseFloat(o[2]), r = t[0].split(","), l = parseFloat(r[1]) || parseFloat(r[2]), d = null, s = 0; s < R.length; s++)
      if (R[s]._fc === Fe) {
        d = R[s];
        break;
      }
    var p = l;
    d && typeof d.change_5d == "number" && d.change_5d !== 0 && (p = +(i / (1 + d.change_5d / 100)).toFixed(2));
    for (var c = {}, u = 0; u < n.length; u++) {
      var f = n[u];
      if (u === 0)
        c[f] = p > 0 ? p : l;
      else {
        var g = a[n[u - 1]];
        c[f] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    ne = [], t.forEach(function(h) {
      var v = h.split(","), m = v[0].trim(), b = m.split(" "), k = b[0], y = b[1] || "", T = parseFloat(v[1]) || parseFloat(v[2]), x = parseFloat(v[2]), I = parseFloat(v[7]), D = parseFloat(v[5]), A = parseFloat(v[6]) || 0, C = c[k] || x, B = C > 0 ? (x - C) / C * 100 : 0, L = Wn(A);
      ne.push({
        dt: m,
        datePart: k,
        timePart: y,
        open: T,
        price: x,
        avg: isNaN(I) ? x : I,
        vol: D,
        amt: A,
        amtStr: L,
        dayPct: B
      });
    }), Je = ne.length, bt = 0;
  }
}
function uo() {
  Se && (clearInterval(Se), Se = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), ot = -1;
}
function Cn(e, t) {
  var a = document.getElementById("modal5dTooltip");
  if (!te.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = e.clientX - n.left, i = e.clientY - n.top, r = 58, l = 65;
  if (o < r || o > n.width - l) {
    ot !== -1 && (ot = -1, a.style.display = "none", $e(-1));
    return;
  }
  for (var d = 0, s = 1 / 0, p = 0; p < te.length; p++) {
    var c = Math.abs(te[p].x - o);
    c < s && (s = c, d = p);
  }
  var u = ot;
  ot = d;
  var f = te[d];
  a.style.display = "block";
  var g = f.x + 15;
  g > n.width - 210 && (g = f.x - 210);
  var h = i - 65;
  h < 10 && (h = 10), a.style.left = g + "px", a.style.top = h + "px";
  var v = f.datePart ? f.datePart.substring(5) : "", m = (v ? v + " " : "") + f.timePart;
  document.getElementById("modal5dTipTime").textContent = m, document.getElementById("modal5dTipPrice").textContent = f.price.toFixed(2);
  var b = document.getElementById("modal5dTipDayPct");
  b.textContent = (f.dayPct >= 0 ? "+" : "") + f.dayPct.toFixed(2) + "%", b.style.color = f.dayPct >= 0 ? "#f04438" : "#12b76a", d !== u && (document.getElementById("modal5dTipAvg").textContent = f.avg > 0 ? f.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = f.amtStr, $e(d));
}
function $e(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !ne || !ne.length)) {
    var a = ut(t), n = a.ctx, o = a.w, i = a.h;
    n.fillStyle = Tt(t), n.fillRect(0, 0, o, i);
    var r = ne.length, l = r - bt, d = Math.max(0, l - Je), s = ne.slice(d, l);
    if (s.length) {
      for (var p = ne[r - 1].price, c = null, u = 0; u < R.length; u++)
        if (R[u]._fc === Fe) {
          c = R[u];
          break;
        }
      var f = ne[0], g = f && f.open ? f.open : f ? f.price : 0, h = 0, v = g;
      c && typeof c.change_5d == "number" && c.change_5d !== 0 ? (h = c.change_5d, v = +(p / (1 + h / 100)).toFixed(2)) : g > 0 && (h = +((p - g) / g * 100).toFixed(2), v = g);
      var m = h >= 0 ? "#f04438" : "#12b76a", b = document.getElementById("modal5dPriceInfo");
      b && (b.innerHTML = '最新价：<b style="color:' + m + ';font-size:1.05em">' + p.toFixed(2) + "</b>");
      var k = document.getElementById("modal5dChange5d");
      k && (k.style.background = h >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", k.style.border = "1px solid " + (h >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), k.style.color = m, k.textContent = "5日涨跌幅：" + (h >= 0 ? "+" : "") + h.toFixed(2) + "%");
      var y = 58, T = 65, x = 30, I = 35, D = o - y - T, A = i - x - I, C = Dt, B, L, w;
      C ? (B = A * 0.72, L = A * 0.28, w = x + B + 4) : (B = A, L = 0, w = x + B);
      for (var ve = 0, K = 0, S = 0; S < s.length; S++) {
        var ee = s[S].price - v;
        ee > ve && (ve = ee), ee < K && (K = ee);
      }
      var de = Math.max(ve, -K) * 1.12;
      de < 1e-3 && (de = v * 0.01);
      var M = v - de, _e = v + de, j = x + B - (v - M) / (_e - M) * B;
      te = [];
      for (var U = s.length, S = 0; S < U; S++) {
        var ge = y + S / Math.max(1, U - 1) * D, ie = x + B - (s[S].price - M) / (_e - M) * B, ce = x + B - (s[S].avg - M) / (_e - M) * B, vt = Object.assign({}, s[S]);
        vt.x = ge, vt.y = ie, vt.yAvg = ce, te.push(vt);
      }
      n.strokeStyle = "rgba(255,255,255,.08)", n.lineWidth = 1;
      for (var G = 0; G < 5; G++) {
        var q = x + G * B / 4;
        n.beginPath(), n.moveTo(y, q), n.lineTo(o - T, q), n.stroke();
      }
      for (var Ne = [], Re = [], oe = "", S = 0; S < te.length; S++) {
        var V = te[S];
        oe && V.datePart !== oe && (Re.length && Ne.push(Re), Re = []), Re.push(V), oe = V.datePart;
      }
      if (Re.length && Ne.push(Re), te.length > 0) {
        var P = x + B;
        n.fillStyle = h >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Ne.forEach(function(F) {
          if (F.length) {
            n.beginPath(), n.moveTo(F[0].x, P), n.lineTo(F[0].x, F[0].y);
            for (var Z = 1; Z < F.length; Z++)
              n.lineTo(F[Z].x, F[Z].y);
            n.lineTo(F[F.length - 1].x, P), n.closePath(), n.fill();
          }
        });
      }
      for (var N = [], Pe = { dateStr: s[0].datePart, startX: te[0].x, endX: te[0].x }, S = 1; S < U; S++) {
        var _t = s[S - 1].datePart, Ct = s[S].datePart;
        if (Ct !== _t) {
          Pe.endX = te[S - 1].x, N.push(Pe);
          var fe = te[S].x;
          n.strokeStyle = "rgba(234,179,8,0.45)", n.lineWidth = 1, n.setLineDash([4, 4]), n.beginPath(), n.moveTo(fe, x), n.lineTo(fe, x + B + L), n.stroke(), n.setLineDash([]), Pe = { dateStr: Ct, startX: fe, endX: fe };
        } else
          Pe.endX = te[S].x;
      }
      N.push(Pe), n.font = "11px sans-serif", n.textAlign = "center", n.fillStyle = "#eab308", N.forEach(function(F) {
        var Z = (F.startX + F.endX) / 2, Te = F.dateStr ? F.dateStr.substring(5) : "";
        n.fillText(Te, Z, x - 8);
      }), n.strokeStyle = "rgba(255,255,255,.35)", n.setLineDash([4, 4]), n.beginPath(), n.moveTo(y, j), n.lineTo(o - T, j), n.stroke(), n.setLineDash([]);
      var O = j;
      if (O > x + B - 10 && (O = x + B - 10), O < x + 12 && (O = x + 12), n.strokeStyle = "#eab308", n.lineWidth = 1.2, Ne.forEach(function(F) {
        if (F.length) {
          n.beginPath(), n.moveTo(F[0].x, F[0].yAvg);
          for (var Z = 1; Z < F.length; Z++)
            n.lineTo(F[Z].x, F[Z].yAvg);
          n.stroke();
        }
      }), n.strokeStyle = "#38bdf8", n.lineWidth = 1.5, Ne.forEach(function(F) {
        if (F.length) {
          n.beginPath(), n.moveTo(F[0].x, F[0].y);
          for (var Z = 1; Z < F.length; Z++)
            n.lineTo(F[Z].x, F[Z].y);
          n.stroke();
        }
      }), C && L > 0) {
        for (var Ve = 0, S = 0; S < U; S++)
          s[S].amt > Ve && (Ve = s[S].amt);
        if (Ve > 0)
          for (var Oe = Math.max(1, D / U * 0.9), S = 0; S < U; S++) {
            var V = te[S], Ce = V.amt / Ve * L * 0.88, Ut = S === 0 ? v : s[S - 1].price;
            n.fillStyle = V.price >= Ut ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", n.fillRect(V.x - Oe / 2, w + L - Ce, Oe, Ce);
          }
      }
      n.textAlign = "right", n.fillStyle = "#d1d5db", n.font = "11px sans-serif";
      for (var G = 0; G < 5; G++) {
        var le = _e - G * (_e - M) / 4, q = x + G * B / 4;
        Math.abs(q - O) < 14 || n.fillText(le.toFixed(2), y - 4, q + 4);
      }
      n.textAlign = "left";
      for (var ae = v > 0 ? (_e - v) / v * 100 : 0, gt = v > 0 ? (M - v) / v * 100 : 0, G = 0; G < 5; G++) {
        var me = ae - G * (ae - gt) / 4, q = x + G * B / 4;
        Math.abs(q - O) < 14 || (n.fillStyle = me >= 0 ? "#f04438" : "#12b76a", n.fillText((me >= 0 ? "+" : "") + me.toFixed(2) + "%", o - T + 4, q + 4));
      }
      n.fillStyle = "#ffffff", n.font = "10px sans-serif", n.textAlign = "right", n.fillText("5日基准", y - 4, O - 2), n.fillText(v.toFixed(2), y - 4, O + 10), n.textAlign = "left", n.fillText("0.00%", o - T + 4, O + 3);
      var ze = Fe.indexOf(".HK") >= 0, Q = x + B + L;
      n.fillStyle = "#8b93a3", n.font = "10px sans-serif";
      var Ft = Je < ne.length * 0.75;
      if (!Ft)
        N.forEach(function(F) {
          var Z = F.endX - F.startX;
          if (!(Z < 35)) {
            var Te = "09:30", De = ze ? "12:00/13:00" : "11:30/13:00", et = ze ? "16:00" : "15:00";
            Fe === "N225" ? (Te = "08:00", De = "10:30/11:30", et = "14:30") : Fe === "KS11" ? (Te = "08:00", De = "11:15", et = "14:30") : /\.US$/.test(Fe) && (Te = "09:30", De = "12:30", et = "16:00"), n.textAlign = "left", n.fillText(Te, F.startX + 2, Q + 16), n.textAlign = "center", n.fillText(De, (F.startX + F.endX) / 2, Q + 16), n.textAlign = "right", n.fillText(et, F.endX - 2, Q + 16);
          }
        });
      else
        for (var Xe = 5, ye = 0; ye < Xe; ye++) {
          var Ye = Math.round(ye / (Xe - 1) * (te.length - 1)), $ = te[Ye];
          if ($) {
            var We = $.timePart || "";
            (ye === 0 || ye === Xe - 1 || Ye > 0 && $.datePart !== te[Ye - 1].datePart) && (We = ($.datePart ? $.datePart.substring(5) + " " : "") + We), n.textAlign = ye === 0 ? "left" : ye === Xe - 1 ? "right" : "center";
            var mt = ye === 0 ? $.x + 2 : ye === Xe - 1 ? $.x - 2 : $.x;
            n.fillText(We, mt, Q + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < te.length) {
        var V = te[e];
        n.strokeStyle = "rgba(255,255,255,0.6)", n.lineWidth = 1, n.setLineDash([3, 3]), n.beginPath(), n.moveTo(V.x, x), n.lineTo(V.x, Q), n.stroke(), n.beginPath(), n.moveTo(y, V.y), n.lineTo(o - T, V.y), n.stroke(), n.setLineDash([]), n.fillStyle = "#8b93a3", n.beginPath(), n.arc(V.x, V.y, 4, 0, Math.PI * 2), n.fill(), n.strokeStyle = "#fff", n.lineWidth = 1.5, n.beginPath(), n.arc(V.x, V.y, 4, 0, Math.PI * 2), n.stroke();
      }
    }
  }
}
var E = [], Ht = "", be = 999, tt = 0, at = 0, wt = 0, yt = !1, Hr = 0, Lr = 0, He = !1, Ie = -1;
function Fn(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(a) {
    var n = a.textContent.trim();
    e === 30 && n === "30天" || e === 60 && n === "60天" || e === 120 && n === "120天" || e >= 999 && n === "全部" ? a.classList.add("active") : a.classList.remove("active");
  });
}
function ia(e, t, a, n) {
  if (Ht = e, be = 999, tt = 0, yt = !1, He = !1, Ie = -1, Ba(e), at = a || 0, wt = n || 0, !at || !wt) {
    for (var o = 0; o < R.length; o++)
      if (R[o]._fc === e) {
        at || (at = R[o].float_mcap_yi || 0), wt || (wt = R[o].mcap_yi || 0);
        break;
      }
  }
  var i = document.getElementById("klineModal");
  if (!i) {
    i = document.createElement("div"), i.id = "klineModal", i.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", i.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, It(i), i.onclick = function(s) {
      s.target === i && po();
    };
    var r = document.getElementById("klineConcepts");
    r.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var l = document.getElementById("klineModalCanvas");
    l.addEventListener("mousemove", function(s) {
      yt || ir(s, l);
    }), l.addEventListener("mouseleave", function() {
      yt || (Ie = -1, document.getElementById("klineTooltip").style.display = "none", Ue(E, -1));
    }), l.addEventListener("wheel", function(s) {
      if (s.preventDefault(), !(!E || !E.length)) {
        var p = be, c = Ie, u = c >= 0 && c < p ? (c + 0.5) / p : 1, f = Math.ceil(p * 0.12) || 3;
        if (be = Math.max(15, Math.min(E.length, p + (s.deltaY > 0 ? 1 : -1) * f)), be !== p) {
          if (u < 1) {
            var g = E.length - tt - p + c;
            tt = Math.round(Math.max(0, Math.min(E.length - be, E.length - g - (1 - u) * be - 0.5)));
          }
          Fn(be), yt ? Ue(E, -1) : (Ie = -1, ir(s, l));
        }
      }
    }, { passive: !1 }), l.addEventListener("dblclick", function(s) {
      s.preventDefault(), !(!E || !E.length) && (tt = 0, be = 999, Ie = -1, Fn(999), Ue(E, -1));
    }), l.addEventListener("mousedown", function(s) {
      s.button !== 0 || !E || !E.length || (s.preventDefault(), yt = !0, l.style.cursor = "grabbing", Ie = -1, Hr = s.clientX, Lr = tt, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(s) {
      if (!(!yt || !E || !E.length)) {
        var p = l.getBoundingClientRect(), c = Ir(p.width), u = c / be, f = Math.round((s.clientX - Hr) / u);
        tt = Math.max(0, Math.min(E.length - be, Lr + f)), Ue(E, -1);
      }
    }), window.addEventListener("mouseup", function() {
      yt && (yt = !1, l.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var d = document.getElementById("klineFlowHeader");
  d && (d.style.display = "none"), i.style.display = "flex", Et(i), Fn(999), ho(), Sr(e);
}
function Sr(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var a = t.getContext("2d");
    a.clearRect(0, 0, t.width, t.height), a.fillStyle = Tt(t), a.fillRect(0, 0, t.width, t.height);
  }
  E = [];
  var n = e;
  bn(e).then(function(o) {
    if (n === Ht) {
      if (!o || !o.length) {
        E = [];
        var i = document.getElementById("klineModal"), r = document.getElementById("klineModalCanvas");
        if (i && r && i.style.display === "flex") {
          var l = r.getContext("2d");
          l.clearRect(0, 0, r.width, r.height), l.fillStyle = "#1a2029", l.fillRect(0, 0, r.width, r.height), l.fillStyle = "#8b93a5", l.font = "13px sans-serif", l.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
        }
        return;
      }
      E = o, Ie = -1, be >= 999 && (be = E.length), wo(e, at), Ue(E, -1), Jr(e, function(d) {
        if (n === Ht && d && Object.keys(d).length > 0) {
          var s = !1;
          E.forEach(function(p) {
            var c = p.date.trim(), u = d[c] || d[c.replace(/-/g, "")];
            u ? (p.mainFlow = u.main, p.superFlow = u.super, p.largeFlow = u.large, s = !0) : p.mainFlow = null;
          }), He = s, Ue(E, Ie >= 0 ? Ie : -1);
        }
      });
    }
  }, function() {
    if (n === Ht) {
      var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
      if (o && i && o.style.display === "flex") {
        var r = i.getContext("2d");
        r.fillStyle = "#1a2029", r.fillRect(0, 0, i.width, i.height), r.fillStyle = "#8b93a5", r.font = "13px sans-serif", r.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function po() {
  document.getElementById("klineModal").style.display = "none", Co();
}
function ho(e) {
  var t = document.getElementById("klineIndustry"), a = document.getElementById("klineConcepts");
  t && (t.textContent = ""), a && (a.textContent = "");
}
function la(e) {
}
function sa() {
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
function da() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function ca() {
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
function fa() {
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
function Kt() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return W.style.zoom ? (W.style.zoom = "", !0) : !1;
    var e = W && W.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, a = String(t);
    return W.style.zoom !== a ? (W.style.zoom = a, !0) : !1;
  } catch {
    return !1;
  }
}
function ua(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Kt() && Ge();
}
var vo = "themeMode";
function nn() {
  return localStorage.getItem(vo) || "dark";
}
function Tr() {
  var e = nn();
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
function $t() {
  W && W.classList.toggle("theme-light", Tr() === "light"), Ia();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[nn()]);
}
function go(e) {
  localStorage.setItem(vo, e), $t();
}
function pa() {
  var e = ["dark", "light", "auto"];
  go(e[(e.indexOf(nn()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      nn() === "auto" && $t();
    });
  } catch {
  }
function Gn() {
  st(), Ge();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && Qe(Le, Ke, re);
  } catch {
  }
  try {
    fn && $e(-1);
  } catch {
  }
  try {
    E.length && Ue(E, Ie >= 0 ? Ie : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  st(), Kt() && Gn();
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    try {
      if (W && W.getBoundingClientRect().width < 2) return;
    } catch {
    }
    nt && clearTimeout(nt), kn();
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && Nn(!1);
  }
});
setInterval(function() {
  Bt() || (Kt() && Gn(), yn(), st());
}, 1e3);
function ha(e, t) {
  var a = pt().indexOf(e) < 0, n = Wt(a ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!n) {
    alert(Qt);
    return;
  }
  Promise.resolve(n.call(he.api, e)).then(function() {
    return jt();
  }).catch(function(o) {
    alert((a ? "关注失败: " : "取消关注失败: ") + (o && o.message || o));
  });
}
var un = "", ct = null, Mn = "", mo = "", qe = { key: "wpct", dir: -1 }, va = {}, Kr = {}, Rn = null;
function Mr() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function yo(e) {
  Mr(), Rn = null;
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
    l.id = "sparkUnderlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (rr || 400), l.appendChild(n), It(l), Rn = e;
  }
}
function Vn() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), un = "", ct = null;
}
function ga() {
  ur(X) && Er(X, document.getElementById("sparkModalName").textContent);
}
function ma(e) {
  qe.key === e ? qe.dir = -qe.dir : (qe.key = e, qe.dir = e === "name" ? 1 : -1), Zt();
}
function Vt(e) {
  return qe.key !== e ? "" : qe.dir < 0 ? "▼" : "▲";
}
function xo() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + Vt("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + Vt("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + Vt("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + Vt("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + Vt("mcap") + "</span>";
}
function Zt() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = xo()), ct === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!ct.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var a = qe.key, n = qe.dir, o = ct.slice().sort(function(v, m) {
      if (a === "name") return n * (v.name || "").localeCompare(m.name || "", "zh");
      var b = v[a] == null ? -1 / 0 : v[a], k = m[a] == null ? -1 / 0 : m[a];
      return n * (b - k);
    }), i = "", r = pt(), l = 0; l < o.length; l++) {
      var d = o[l], s = Yt(d.code), p = s && r.indexOf(s) >= 0, c = d.pct == null ? "--" : (d.pct > 0 ? "+" : "") + d.pct.toFixed(2) + "%", u = d.price == null ? "--" : (+d.price).toFixed(3).replace(/\.?0+$/, ""), f = d.wpct == null ? "--" : (+d.wpct).toFixed(2) + "%", g = d.mcap == null ? "--" : (d.mcap / 1e8).toFixed(0) + "亿", h = d.pct == null ? "#8b93a5" : d.pct > 0 ? "#f04438" : d.pct < 0 ? "#12b76a" : "#8b93a5";
      i += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + d.code + "','" + lt(d.name) + "'," + (d.fmcap == null ? 0 : d.fmcap / 1e8) + "," + (d.mcap == null ? 0 : d.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Ee(d.name) + pr(d.code) + ' <span style="color:#8b93a5;font-size:10px">' + d.code + "</span></span>" + (s ? `<span onclick="event.stopPropagation();toggleWatch('` + s + "','" + lt(d.name) + `')" title="` + (p ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (p ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + u + '</span><span style="width:54px;text-align:right;color:' + h + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + s + "','" + lt(d.name) + "'," + (d.lastClose || 0) + ')" title="点击查看分时图">' + c + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + f + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = i;
  }
}
function bo(e) {
  var t = un === e ? ct : null;
  if (!(!t || !t.length)) {
    var a = t.map(function(n) {
      return Yt(n.code) ? en(Yt(n.code), !0) : "";
    }).filter(Boolean).join(",");
    a && fetch(On + a + "&_=" + Date.now()).then(function(n) {
      return n.text();
    }).then(function(n) {
      if (un === e) {
        var o = {};
        Un(n).forEach(function(i) {
          o[i._fc] = i;
        }), ct.forEach(function(i) {
          var r = Yt(i.code), l = o[r];
          l && (i.code = r, i.price = l.price || null, i.pct = l.change_pct, i.lastClose = l.last_close || 0, i.mcap = l.mcap_yi ? l.mcap_yi * 1e8 : i.mcap, i.fmcap = l.float_mcap_yi ? l.float_mcap_yi * 1e8 : null);
        }), Zt();
      }
    }).catch(function() {
    });
  }
}
function Er(e, t) {
  Vn();
  var a = document.querySelector("#sparkModal > div");
  if (!a) return;
  var n = document.createElement("div");
  n.id = "etfHoldPop", n.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", n.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', a.appendChild(n), Et(n), n.style.width = "470px";
  var o = a.getBoundingClientRect(), i = o.width / a.offsetWidth || 1, r = o.right + 12, l = window.innerWidth - 470 - 8;
  r > l && (r = Math.max(l, o.left + o.width * 0.45)), n.style.left = (r - o.left) / i + "px", n.style.top = "0", n.style.bottom = "0", un = e, mo = t, ct = null, Mn = "", qe = { key: "wpct", dir: -1 }, Zt();
  var d = va[e];
  if (d && Date.now() - d.ts < 3e5) {
    ct = d.list, Mn = d.asof || "", Mn && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + Mn), Zt(), bo(e);
    return;
  }
  if (Kr[e]) return;
  delete Kr[e], ct = [], s("持仓数据需本地加速服务, 插件模式下不可用"), Zt();
  function s(p) {
    var c = document.getElementById("ehRows");
    c && (c.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + p + "</div>");
  }
}
function ya(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(a) {
    a.classList.remove("active");
  }), t.classList.add("active")), !(!E || !E.length) && (be = e >= 999 ? E.length : Math.min(e, E.length), tt = 0, Ue(E, -1));
}
function Pn(e, t) {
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
var pn = !1, hn = 0, ar = 100, Nt = null, Xt = { endIdx: -1, result: null };
function Ir(e) {
  var t = pn && hn > 0 && !!Nt;
  return e - 58 - (t ? 130 : 20);
}
function wo(e, t) {
  if (pn = !1, hn = 0, Nt = null, ar = 100, Xt.endIdx = -1, Xt.result = null, !(Ot(e) || e === "N225" || e === "KS11")) {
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
        hn = o * 1e8 / i, ar = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var r = 1 / 0, l = -1 / 0, n = 0; n < E.length; n++)
          E[n].low < r && (r = E[n].low), E[n].high > l && (l = E[n].high);
        l <= r || (Nt = { pMin: r * 0.998, pMax: l * 1.002, bins: 220 }, pn = !0);
      }
    }
  }
}
function ko(e) {
  if (!pn || !Nt || e < 0 || e >= E.length) return null;
  if (Xt.endIdx === e) return Xt.result;
  for (var t = Nt, a = t.bins, n = (t.pMax - t.pMin) / a, o = new Float32Array(a), i = 0; i <= e; i++) {
    var r = E[i], l = (r.vol || 0) * ar;
    if (!(l <= 0 || r.high <= 0)) {
      var d = Math.min(1, l / hn);
      if (!(d <= 0)) {
        for (var s = 0; s < a; s++) o[s] *= 1 - d;
        var p, c, u, f;
        r.high <= r.low ? (u = r.close, f = 0, p = c = Math.max(0, Math.min(a - 1, Math.round((u - t.pMin) / n)))) : (u = r.amt > 0 ? r.amt / l : (r.open + r.close + r.high + r.low) / 4, u < r.low ? u = r.low : u > r.high && (u = r.high), f = r.high - r.low, p = Math.max(0, Math.floor((r.low - t.pMin) / n)), c = Math.min(a - 1, Math.ceil((r.high - t.pMin) / n)));
        for (var g = 0, s = p; s <= c; s++) {
          var h = t.pMin + (s + 0.5) * n, v = f === 0 ? 1 : 1 - Math.abs(h - u) / f;
          v > 0 && (g += v);
        }
        if (g > 0)
          for (var m = d / g, s = p; s <= c; s++) {
            var b = t.pMin + (s + 0.5) * n, k = f === 0 ? 1 : 1 - Math.abs(b - u) / f;
            k > 0 && (o[s] += k * m);
          }
      }
    }
  }
  for (var y = 0, T = 0, x = 0, I = E[e].close, s = 0; s < a; s++)
    if (!(o[s] <= 0)) {
      y += o[s];
      var h = t.pMin + (s + 0.5) * n;
      T += o[s] * h, h <= I && (x += o[s]);
    }
  if (y <= 0) return null;
  for (var D = 0, A = 0, C = 0, s = 0; s < a; s++)
    if (D += o[s], A === 0 && D >= y * 0.05 && (A = t.pMin + (s + 0.5) * n), D >= y * 0.95) {
      C = t.pMin + (s + 0.5) * n;
      break;
    }
  var B = { dist: o, profit: x / y, avgCost: T / y, p05: A, p95: C, binW: n };
  return Xt.endIdx = e, Xt.result = B, B;
}
function ir(e, t) {
  var a = document.getElementById("klineTooltip");
  if (!E || !E.length) {
    a.style.display = "none";
    return;
  }
  var n = t.getBoundingClientRect(), o = 58, i = Ir(n.width), r = e.clientX - n.left, l = Ie;
  if (r < o || r > o + i) {
    Ie = -1, a.style.display = "none", l !== -1 && Ue(E, -1);
    return;
  }
  var d = E.length - tt, s = Math.max(0, d - be), p = E.slice(s, d);
  if (p.length) {
    var c = i / p.length, u = Math.floor((r - o) / c);
    u = Math.max(0, Math.min(p.length - 1, u)), Ie = u, a.style.display = "block";
    var f = r - 215;
    f < 5 && (f = r + 15);
    var g = e.clientY - n.top - 80;
    if (g < 10 && (g = 10), a.style.left = f + "px", a.style.top = g + "px", u !== l) {
      var h = p[u], v = s + u, m = v > 0 ? E[v - 1].close : h.open, b = h.close - m, k = m > 0 ? (b / m * 100).toFixed(2) : "0.00", y = h.amt || 0, T = Wn(y), x = "";
      if (He && h.mainFlow != null) {
        var I = h.mainFlow >= 0 ? "#f04438" : "#12b76a";
        x = '<div>主力净流入: <span style="color:' + I + ';font-weight:700">' + dt(h.mainFlow) + "</span></div>";
      }
      a.innerHTML = "<div>日期: " + h.date + "</div><div>开盘: " + h.open.toFixed(2) + " 收盘: " + h.close.toFixed(2) + "</div><div>最高: " + h.high.toFixed(2) + " 最低: " + h.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (b >= 0 ? "#f04438" : "#12b76a") + '">' + (b >= 0 ? "+" : "") + k + "%</span></div><div>成交额: " + T + "</div>" + x, Ue(E, u);
    }
  }
}
function Ue(e, t) {
  var a = document.getElementById("klineModalCanvas");
  if (!a) return;
  var n = ut(a), o = n.ctx, i = n.w, r = n.h;
  if (o.fillStyle = Tt(a), o.fillRect(0, 0, i, r), !e || !e.length) return;
  var l = e.length - tt, d = Math.max(0, l - be), s = e.slice(d, l), p = Pn(5, e).slice(d, l), c = Pn(10, e).slice(d, l), u = Pn(20, e).slice(d, l), f = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < s.length) {
    var h = s[t].close;
    if (f > 0 && h > 0) {
      var v = (f - h) / h * 100;
      g && (g.style.color = v >= 0 ? "#f04438" : "#12b76a", g.textContent = (v >= 0 ? "+" : "") + v.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var m = document.getElementById("klineFlowHeader"), b = document.getElementById("klineMainFlowVal");
  if (m && (m.style.display = He ? "inline" : "none"), He && b) {
    var k = t >= 0 && t < s.length ? s[t].mainFlow : s.length ? s[s.length - 1].mainFlow : null;
    k != null ? (b.textContent = dt(k), b.style.color = k >= 0 ? "#f04438" : "#12b76a") : (b.textContent = "-", b.style.color = "#8b93a3");
  }
  var y = 58, T = 25, x = 35, I = pn && hn > 0 && !!Nt, D = I ? 12 : 20, A = 118, C = 0, B = 0;
  I && (C = i - D - A + 6, B = A - 12);
  var L = i - y - D - (I ? A : 0), w = r - T - x, ve = Ht === "N225" || Ht === "KS11";
  ve && (He = !1);
  for (var K = 1 / 0, S = -1 / 0, ee = 0, de = 0, M = 0; M < s.length; M++)
    if (s[M].low < K && (K = s[M].low), s[M].high > S && (S = s[M].high), s[M].amt > ee && (ee = s[M].amt), He && s[M].mainFlow != null) {
      var _e = Math.abs(s[M].mainFlow);
      _e > de && (de = _e);
    }
  K === S && (K -= 1, S += 1);
  var j, U, ge, ie, ce;
  He ? (j = w * 0.54, U = w * 0.22, ie = T + j + 6, ge = w * 0.24 - 10, ce = ie + U + 4) : ee > 0 ? (j = w * 0.72, U = 0, ie = 0, ge = w * 0.28, ce = T + j + 4) : (j = w, U = 0, ie = 0, ge = 0, ce = 0);
  var vt = ge > 0 ? ce + ge : T + j;
  function G(Ae) {
    return T + j - (Ae - K) / (S - K) * j;
  }
  o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1;
  for (var q = 0; q < 5; q++) {
    var Ne = T + q * j / 4;
    o.beginPath(), o.moveTo(y, Ne), o.lineTo(y + L, Ne), o.stroke();
  }
  o.strokeStyle = "rgba(255,255,255,.16)";
  var Re = He ? ie - 3 : ce - 2;
  o.beginPath(), o.moveTo(0, Re), o.lineTo(y + L, Re), o.stroke(), He && (o.beginPath(), o.moveTo(0, ce - 2), o.lineTo(y + L, ce - 2), o.stroke());
  for (var oe = L / s.length, V = Math.max(1, oe * 0.72), M = 0; M < s.length; M++) {
    var P = s[M], N = y + M * oe + oe / 2, Pe = P.close >= P.open, _t = Pe ? "#f04438" : "#12b76a";
    o.strokeStyle = _t, o.lineWidth = 1.2, o.beginPath(), o.moveTo(N, G(P.high)), o.lineTo(N, G(P.low)), o.stroke();
    var Ct = G(P.open), fe = G(P.close);
    o.fillStyle = _t, o.fillRect(N - V / 2, Math.min(Ct, fe), V, Math.max(1, Math.abs(Ct - fe)));
  }
  var O = ie + U / 2, Ve = (de > 0 ? de : 1e4) * 1.15;
  function Oe(Ae) {
    return O - Ae / Ve * (U / 2 * 0.9);
  }
  if (He && U > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(y, ie, L, U), o.strokeStyle = "rgba(255,255,255,.28)", o.setLineDash([4, 4]), o.beginPath(), o.moveTo(y, O), o.lineTo(y + L, O), o.stroke(), o.setLineDash([]);
    for (var M = 0; M < s.length; M++) {
      var P = s[M], N = y + M * oe + oe / 2;
      if (P.mainFlow != null) {
        var Ce = Oe(P.mainFlow), Ut = P.mainFlow >= 0 ? Ce : O, le = Math.max(1, Math.abs(O - Ce));
        o.fillStyle = P.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - V / 2, Ut, V, le);
      }
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#f04438", o.fillText("+" + dt(Ve).replace("+", ""), y - 4, ie + 10), o.fillStyle = "#ffffff", o.fillText("主力", y - 4, O + 3), o.fillStyle = "#12b76a", o.fillText("-" + dt(Ve).replace("+", ""), y - 4, ie + U - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("净流入", y - 4, ie + 21), o.fillText("净流出", y - 4, ie + U - 14), o.textAlign = "left", o.fillText("0", y + 4, O + 3);
  }
  if (ee > 0 && ge > 0) {
    o.strokeStyle = "rgba(255,255,255,.08)", o.lineWidth = 1, o.strokeRect(y, ce, L, ge);
    for (var M = 0; M < s.length; M++) {
      var P = s[M], N = y + M * oe + oe / 2, Pe = P.close >= P.open, ae = P.amt / ee * ge * 0.88;
      o.fillStyle = Pe ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", o.fillRect(N - V / 2, ce + ge - ae, V, ae);
    }
    o.textAlign = "right", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText(Wn(ee), y - 4, ce + 10), o.fillText("0", y - 4, ce + ge - 2), o.font = "9px sans-serif", o.textAlign = "right", o.fillStyle = "#8b93a3", o.fillText("成交额", y - 4, ce + 21);
  }
  function gt(Ae, Gt) {
    o.strokeStyle = Gt, o.lineWidth = 1.5, o.beginPath();
    for (var on = !1, J = 0; J < Ae.length; J++)
      if (Ae[J] != null) {
        var Me = y + J * oe + oe / 2, Sn = G(Ae[J]);
        on ? o.lineTo(Me, Sn) : (o.moveTo(Me, Sn), on = !0);
      }
    o.stroke();
  }
  gt(p, "#eab308"), gt(c, "#38bdf8"), gt(u, "#a855f7"), o.textAlign = "right", o.fillStyle = "#d1d5db", o.font = "11px sans-serif";
  for (var q = 0; q < 5; q++)
    o.fillText((S - q * (S - K) / 4).toFixed(2), y - 4, T + q * j / 4 + 4);
  o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#d1d5db";
  for (var me = Math.max(1, Math.floor(s.length / 4)), M = 0; M < s.length; M += me)
    o.fillText(s[M].date, y + M * oe + oe / 2, r - x + 14);
  if (I) {
    var ze = d + (t >= 0 && t < s.length ? t : s.length - 1), Q = ko(ze);
    if (Q) {
      var Ft = e[ze].close, Xe = Nt, ye = Xe.bins;
      o.fillStyle = "rgba(255,255,255,.035)", o.fillRect(C, T, B, j);
      for (var Ye = 0, $ = 0; $ < ye; $++)
        Q.dist[$] > Ye && (Ye = Q.dist[$]);
      if (Ye > 0)
        for (var ae = Math.max(1, j * Q.binW / (S - K)), $ = 0; $ < ye; $++) {
          var We = Q.dist[$];
          if (!(We <= 0)) {
            var mt = Xe.pMin + ($ + 0.5) * Q.binW;
            if (!(mt < K || mt > S)) {
              var F = G(mt), Z = We / Ye * (B - 4);
              o.fillStyle = mt <= Ft ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", o.fillRect(C + 2, F - ae / 2, Z, Math.max(1, ae - 0.5));
            }
          }
        }
      o.strokeStyle = "rgba(250,204,21,.75)", o.lineWidth = 1, o.setLineDash([3, 3]);
      var Te = G(Q.avgCost);
      Te >= T && Te <= T + j && (o.beginPath(), o.moveTo(C, Te), o.lineTo(C + B, Te), o.stroke(), o.textAlign = "right", o.font = "9px sans-serif", o.fillStyle = "#facc15", o.fillText("成本 " + Q.avgCost.toFixed(2), C + B - 2, Te - 3)), o.setLineDash([]), o.textAlign = "center", o.font = "10px sans-serif", o.fillStyle = "#8b93a3", o.fillText("筹码分布", C + B / 2, T + 13);
      var De = T + j;
      o.fillStyle = "#d1d5db", o.fillText("获利 " + (Q.profit * 100).toFixed(1) + "%", C + B / 2, De + 15), o.fillText("成本 " + Q.avgCost.toFixed(2), C + B / 2, De + 30), o.font = "9px sans-serif", o.fillText("90%[" + Q.p05.toFixed(2) + "~" + Q.p95.toFixed(2) + "]", C + B / 2, De + 44);
    }
  }
  var et = (I ? C + B : i - 10) - 59, rn = T + j + 58;
  o.textAlign = "center", o.font = "9px sans-serif";
  function ue(Ae, Gt) {
    rn <= r - 6 && (o.fillStyle = Gt, o.fillText(Ae, et, rn)), rn += 13;
  }
  if (wt > 0 && ue("总市值 " + (wt < 1e4 ? wt.toFixed(0) + "亿" : (wt / 1e4).toFixed(2) + "万亿"), "#ffffff"), at > 0 && ue("流通市值 " + (at < 1e4 ? at.toFixed(0) + "亿" : (at / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < s.length) {
    var P = s[t], N = y + t * oe + oe / 2, Ze = G(P.close);
    o.strokeStyle = "rgba(255,255,255,0.75)", o.lineWidth = 1, o.setLineDash([4, 4]), o.beginPath(), o.moveTo(N, T), o.lineTo(N, vt), o.stroke(), o.beginPath(), o.moveTo(y, Ze), o.lineTo(I ? C + B : i - D, Ze), o.stroke(), o.setLineDash([]);
    var je = P.close >= P.open ? "#f04438" : "#12b76a";
    if (o.fillStyle = je, o.beginPath(), o.arc(N, Ze, 4.5, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 2, o.beginPath(), o.arc(N, Ze, 4.5, 0, Math.PI * 2), o.stroke(), He && U > 0 && P.mainFlow != null) {
      var Ce = Oe(P.mainFlow);
      o.fillStyle = "#facc15", o.beginPath(), o.arc(N, Ce, 4, 0, Math.PI * 2), o.fill(), o.strokeStyle = "#ffffff", o.lineWidth = 1.5, o.beginPath(), o.arc(N, Ce, 4, 0, Math.PI * 2), o.stroke();
    }
  }
}
function xa(e, t) {
  t && t.stopPropagation();
  var a = mn(), n = a.indexOf(e);
  n >= 0 ? a.splice(n, 1) : a.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(a)), Ge();
}
function ba() {
  var e = document.getElementById("addStockInput").value, t = Yt(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (pt().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var a = Wt(["watchlistAdd", "watchlistAddStock"]);
  if (!a) {
    alert(Qt);
    return;
  }
  Promise.resolve(a.call(he.api, t, void 0, Y ? tn(Y) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", jt();
  }).catch(function(n) {
    alert("添加失败: " + (n && n.message || n));
  });
}
var En = !1;
function lr() {
  R.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + fr() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', yn()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function kn() {
  if (!En) {
    En = !0;
    var e = pt();
    Vr(), Gr(e).then(function(t) {
      if (En = !1, vn(), !t.length) {
        lr();
        return;
      }
      var a = {};
      t.forEach(function(n) {
        a[n._fc] = n;
      }), R = [], e.forEach(function(n) {
        var o = a[n];
        o && R.push(o);
      }), yr(), Ge(), Io(), document.getElementById("stockCount").textContent = R.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + fr() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', yn(), Qr(R).then(function() {
        Ge();
      });
    }).catch(function() {
      En = !1, vn(), lr();
    });
  }
}
var ln = "", zt = null, zn = !1, sr = !1, Dn = "";
function wa() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Nr(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Rr() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Dn === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function ka(e, t) {
  var a = document.getElementById("newsModal");
  a || (a = document.createElement("div"), a.id = "newsModal", a.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", a.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, It(a), a.onclick = function(i) {
    i.target === a && So();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", ln = e, zt = null, zn = !1, sr = !1, Dn = "", a.style.display = "flex", Et(a), Pt();
  var n = wa();
  if (Nr(e) && n)
    Dn = "fuyao", Rr(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": n } }).then(function(i) {
      return i.json();
    }).then(function(i) {
      if (ln !== e) return;
      var r = i && i.code === 0 && i.data || null, l = r && r.items || [];
      function d(s) {
        return ("0" + s).slice(-2);
      }
      zt = l.map(function(s) {
        var p = s.publish_time_ms ? new Date(s.publish_time_ms) : null, c = p ? p.getFullYear() + "-" + d(p.getMonth() + 1) + "-" + d(p.getDate()) + " " + d(p.getHours()) + ":" + d(p.getMinutes()) : "";
        return {
          title: s.title || "",
          url: s.jump_url || "",
          date: c,
          source: s.source || "",
          type: s.type === 100 ? "公告" : s.type === 2 ? "研报" : "新闻"
        };
      }), Pt();
    }).catch(function() {
      ln === e && (zt = [], zn = !0, Pt());
    });
  else if (Nr(e))
    sr = !0, Pt();
  else {
    Dn = "em", Rr();
    var o = ht();
    fetch(o + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(i) {
      return i.json();
    }).then(function(i) {
      ln === e && (zt = i && i.items || [], Pt());
    }).catch(function() {
      ln === e && (zt = [], zn = !0, Pt());
    });
  }
}
function Pt() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", sr) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (zt === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (zn) {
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
    var m = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + h + " 12:00:00"), b = isNaN(m) ? "" : " 周" + o[m.getDay()];
    return Ee(h) + b + ' <span style="color:var(--muted);font-weight:400">' + v + "条</span>";
  }
  function r(h) {
    var v = h.type === "公告", m = h.type === "研报", b = v ? "background:rgba(56,189,248,.15);color:#38bdf8" : m ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", k = (h.date || "").split(" ")[1] || "", y = h.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Ee(h.source) + "</span>" : "", T = h.url ? '<a href="' + Ee(h.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Ee(h.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Ee(h.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + b + '">' + (v ? "公告" : m ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Ee(k) + "</span>" + y + "</div>" + T + "</div>";
  }
  var l = document.getElementById("newsModal"), d = l.firstElementChild;
  d.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var s = Math.ceil(t.length / 2) || 1, p = [];
  a.forEach(function(h) {
    for (var v = n[h], m = Math.max(1, Math.min(v.length, s)), b = 0; b < v.length; b += m) {
      var k = v.slice(b, b + m);
      p.push({ day: h, items: k, cnt: k.length });
    }
  });
  var c = [[], []], u = 0;
  p.forEach(function(h) {
    var v = u >= s ? 1 : 0;
    c[v].push(h), u += h.cnt;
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
function So() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function To() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function Mo() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Xn() {
  var e = Object.keys(Rt()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var a = document.getElementById("alertBtn");
  a && a.classList.toggle("on", e > 0);
}
function Sa(e, t, a) {
  var n = Rt(), o = parseFloat(a);
  n[e] || (n[e] = {}), isNaN(o) || o <= 0 ? delete n[e][t] : n[e][t] = o, !n[e].hi && !n[e].lo && delete n[e], cr(n), Mo();
}
function Ta(e) {
  var t = Rt();
  delete t[e], cr(t), Br();
}
function Ma() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', It(e), e.onclick = function(t) {
    t.target === e && Eo();
  }), Br(), e.style.display = "flex", Et(e);
}
function Eo() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Br() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Rt(), a = pt(), n = {};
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
      var p = d && d.price ? d.price.toFixed(2) : "--", c = Ee(n[r] || r);
      i += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c + ' <span style="color:var(--muted);font-size:10px">' + Ee(r) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + p + '</b></span><input type="number" step="any" value="' + (l.hi || "") + `" placeholder="上限" onchange="setAlert('` + lt(r) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (l.hi && d && d.price >= l.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (l.lo || "") + `" placeholder="下限" onchange="setAlert('` + lt(r) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (l.lo && d && d.price <= l.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + lt(r) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = i;
  }
}
function Io() {
  var e = Rt();
  if (Object.keys(e).length) {
    var t = To(), a = [];
    R.forEach(function(n) {
      var o = e[n._fc];
      !o || !n.price || (o.hi && n.price >= o.hi ? t[n._fc] !== "hi" && (t[n._fc] = "hi", a.push(n._fc + " 触及上限 " + o.hi + "（现价 " + n.price + "）")) : t[n._fc] === "hi" && n.price < o.hi && delete t[n._fc], o.lo && n.price <= o.lo ? t[n._fc] !== "lo" && (t[n._fc] = "lo", a.push(n._fc + " 跌破下限 " + o.lo + "（现价 " + n.price + "）")) : t[n._fc] === "lo" && n.price > o.lo && delete t[n._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), a.length && Bo(a);
  }
}
var Or = null;
function Bo(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(a) {
    return Ee(a);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(Or), Or = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(a) {
    try {
      new Notification("到价提醒", { body: a });
    } catch {
    }
  });
}
Xn();
$t();
var nt = null;
function vn() {
  if (nt && clearTimeout(nt), Bt()) {
    nt = setTimeout(vn, 2e3);
    return;
  }
  if (!Be()) {
    nt = setTimeout(vn, 6e4);
    return;
  }
  nt = setTimeout(function() {
    kn();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var he = null, W = null;
function It(e) {
  (W || document.body).appendChild(e);
}
function Wt(e) {
  for (var t = he && he.api || {}, a = 0; a < e.length; a++)
    if (typeof t[e[a]] == "function") return t[e[a]];
  return null;
}
function _o() {
  var e = he && he.api || {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), a = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, a]).then(function(n) {
    var o = n[0] && n[0].groups || [], i = n[1] || {}, r = i.symbols || i.list || [];
    er = {};
    var l = [], d = {};
    o.forEach(function(f) {
      !f || !f.name || (er[f.name] = f.id, d[f.name] = { name: f.name, codes: [] }, l.push(d[f.name]));
    });
    function s(f) {
      return String(typeof f == "string" ? f : f && (f.symbol || f.code) || "").toUpperCase();
    }
    function p(f) {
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
    var u = [];
    r.forEach(function(f) {
      var g = s(f);
      !g || u.indexOf(g) >= 0 || (u.push(g), p(f).forEach(function(h) {
        var v = c[h];
        v && v.codes.indexOf(g) < 0 && v.codes.push(g);
      }));
    }), u.length && (dn = u), it = l, Y && !Mt(Y) && (Y = null);
  });
}
function jt() {
  return _o().then(function() {
    wn(), Ge();
  });
}
function Wr() {
  st(), Kt() && Gn();
}
var In = null;
function Ea() {
  if (In) return In;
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
              for (var p = 0; p < r.style.length; p++) {
                var c = r.style[p];
                c.charCodeAt(0) !== 45 || c.charCodeAt(1) !== 45 || (d ? (t[c] = r.style.getPropertyValue(c).trim(), a = !0) : e[c] = r.style.getPropertyValue(c).trim());
              }
          }
        }
    }
  } catch {
  }
  return a && (In = { light: e, dark: t }), In;
}
function Ia() {
  if (W) {
    var e = Ea(), t = e ? Tr() === "light" ? e.light : e.dark : null, a = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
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
var Jt = null;
function Ba(e) {
  Co();
  var t = function() {
    Jt = null;
    var a = document.getElementById("klineModal");
    !a || a.style.display !== "flex" || Bt() || e !== Ht || (Sr(e), Jt = setTimeout(t, Be() ? 6e5 : 36e5));
  };
  Jt = setTimeout(t, Be() ? 6e5 : 36e5);
}
function Co() {
  Jt && (clearTimeout(Jt), Jt = null);
}
function Bt() {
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
function _a(e, t) {
  W = e, he = t || null;
  var a = e.id;
  e.id = "wl-root", e.innerHTML = Do;
  try {
    var n = getComputedStyle(document.body).fontFamily;
    n && (e.style.fontFamily = n);
  } catch {
  }
  try {
    if (!document.getElementById("wl-page-style"))
      if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype && document.adoptedStyleSheets) {
        var o = new CSSStyleSheet();
        o.__wlSheet = !0, o.replaceSync(Jn), document.adoptedStyleSheets = document.adoptedStyleSheets.concat([o]), document.head.appendChild(Object.assign(document.createElement("style"), { id: "wl-page-style", textContent: "" }));
      } else {
        var i = document.createElement("style");
        i.id = "wl-page-style", i.textContent = Jn, document.head.appendChild(i);
      }
  } catch {
    var r = document.createElement("style");
    r.id = "wl-page-style", r.textContent = Jn, document.head.appendChild(r);
  }
  window.addEventListener("resize", Wr);
  var l = null, d = null;
  try {
    window.MutationObserver && (d = new MutationObserver(function() {
      nn() === "auto" && $t();
    }), d.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }));
  } catch {
  }
  try {
    window.ResizeObserver && e.parentElement && (l = new ResizeObserver(function() {
      st();
    }), l.observe(e.parentElement));
  } catch {
  }
  return jr.forEach(function(s) {
    window[s[0]] = s[1];
  }), $t(), yn(), Kt(), st(), _o().then(function() {
    Kt(), st(), kn(), Xn();
  }), function() {
    if (window.removeEventListener("resize", Wr), l)
      try {
        l.disconnect();
      } catch {
      }
    if (d)
      try {
        d.disconnect();
      } catch {
      }
    nt && clearTimeout(nt), ke && clearInterval(ke), Se && clearInterval(Se), ["sparkModal", "modal5d", "klineModal", "alertModal"].forEach(function(c) {
      var u = document.getElementById(c);
      u && u.remove();
    }), jr.forEach(function(c) {
      try {
        delete window[c[0]];
      } catch {
        window[c[0]] = void 0;
      }
    });
    var p = document.getElementById("wl-page-style");
    p && p.remove();
    try {
      document.adoptedStyleSheets && (document.adoptedStyleSheets = document.adoptedStyleSheets.filter(function(c) {
        return c.__wlSheet !== !0;
      }));
    } catch {
    }
    a ? e.id = a : e.removeAttribute("id"), e.innerHTML = "", W = null, he = null;
  };
}
var jr = [
  ["getPriceAlerts", Rt],
  ["saveAlerts", cr],
  ["exportWatchlist", Ho],
  ["importWatchlistFile", Lo],
  ["dataDateStr", fr],
  ["updTradeStatus", yn],
  ["isTradingTime", Be],
  ["isIndexCode", Ot],
  ["isNoFlow", St],
  ["isEtfCode", ur],
  ["formatMoneyUnit", Wn],
  ["saveSessionItem", kt],
  ["getSessionItem", jn],
  ["themeCardBg", Tt],
  ["setupHdCanvas", ut],
  ["getList", pt],
  ["saveList", Ro],
  ["normalizeCode", Yt],
  ["boardTagHtml", pr],
  ["toTQ", en],
  ["parseQuoteText", Un],
  ["fetchQuotes", Gr],
  ["fetchMarketIndices", Vr],
  ["renderIndexBubbles", $n],
  ["openIndexModal", Oo],
  ["emJsonp", xn],
  ["parseTxMinuteResp", Qn],
  ["fetchIntraday", hr],
  ["fetch5DayTrends", Xr],
  ["fetchEastmoney5DayTrends", Yr],
  ["fetchIntradayFundFlow", vr],
  ["fetchRemoteIntradayFundFlow", Zr],
  ["fetchDailyFundFlow", Jr],
  ["fetchRemoteDailyFundFlow", qr],
  ["fetchEMIndexKline", $r],
  ["fetchEMStockKline", gr],
  ["fetchKlineProxy", mr],
  ["fetchKline", bn],
  ["enrichMultiDayData", Qr],
  ["toggleDir", jo],
  ["renderToggles", yr],
  ["toggleCol", Uo],
  ["toggleColDD", Go],
  ["closeColDD", An],
  ["fmt", eo],
  ["getDir", to],
  ["sortedData", no],
  ["buildGridCSS", ro],
  ["render", Ge],
  ["doSort", Vo],
  ["loadGroups", Xo],
  ["saveGroups", Yo],
  ["tspGroupWrites", xr],
  ["tspGroupId", tn],
  ["escHtml", Ee],
  ["escJs", lt],
  ["groupByName", Mt],
  ["renderGroupBar", wn],
  ["updateTableH", st],
  ["selectGroup", oo],
  ["createGroup", Zo],
  ["renameGroup", Jo],
  ["deleteGroup", qo],
  ["openBatchAddDialog", $o],
  ["closeBatchAdd", Hn],
  ["batchToggleAll", Qo],
  ["batchUpdateCount", ao],
  ["batchAddConfirm", ea],
  ["loadSpark", io],
  ["drawSpark", lo],
  ["loadKlineThumb", Ln],
  ["drawKlineThumb", nr],
  ["formatFlowMoney", dt],
  ["toggleFlowLine", na],
  ["updateHeaderFlowValues", qt],
  ["getMinuteIndex", Kn],
  ["refreshSparkData", Nn],
  ["retrySparkFlow", ra],
  ["bringModalFront", Et],
  ["openSparkModal", wr],
  ["closeSparkModal", so],
  ["onSparkHover", co],
  ["drawBigSpark", Qe],
  ["toggle5dVolume", oa],
  ["update5dVolBtn", kr],
  ["refresh5DayData", or],
  ["open5DayModal", aa],
  ["parseAndPrepare5DayData", fo],
  ["close5DayModal", uo],
  ["on5DayHover", Cn],
  ["draw5DayChart", $e],
  ["syncKlineBtnState", Fn],
  ["openKlineModal", ia],
  ["loadKlineData", Sr],
  ["closeKlineModal", po],
  ["loadKlineBoards", ho],
  ["loadKlineEvents", la],
  ["openSettingsModal", sa],
  ["closeSettingsModal", da],
  ["saveProxyBase", ca],
  ["saveFuyaoKey", fa],
  ["applyAutoScale", Kt],
  ["toggleAutoScale", ua],
  ["getThemeMode", nn],
  ["resolvedTheme", Tr],
  ["applyTheme", $t],
  ["setThemeMode", go],
  ["cycleTheme", pa],
  ["redrawForScaleChange", Gn],
  ["toggleWatch", ha],
  ["removeSparkUnderlay", Mr],
  ["sparkFreezeUnderlay", yo],
  ["closeEtfHoldPop", Vn],
  ["sparkNameClick", ga],
  ["ehSortBy", ma],
  ["ehArrow", Vt],
  ["ehHeaderHtml", xo],
  ["renderEtfHoldRows", Zt],
  ["applyEtfQuotes", bo],
  ["openEtfHoldPop", Er],
  ["setKlineZoom", ya],
  ["calcMA", Pn],
  ["klineCandleAreaW", Ir],
  ["initChipDist", wo],
  ["computeChipDist", ko],
  ["onKlineHover", ir],
  ["drawKlineChart", Ue],
  ["togglePin", xa],
  ["addStock", ba],
  ["showFetchError", lr],
  ["loadData", kn],
  ["openNewsModal", ka],
  ["renderNewsBody", Pt],
  ["closeNewsModal", So],
  ["getAlertFired", To],
  ["requestNotifyPermission", Mo],
  ["updateAlertBadge", Xn],
  ["setAlert", Sa],
  ["removeAlert", Ta],
  ["openAlertModal", Ma],
  ["closeAlertModal", Eo],
  ["renderAlertRows", Br],
  ["checkPriceAlerts", Io],
  ["fireAlertBanner", Bo],
  ["scheduleNextRefresh", vn]
];
const Ca = {
  id: "tickflow.watchlist",
  apiVersion: 1,
  routes: [
    {
      id: "watchlist",
      path: "/watchlist-quotes",
      mount: (e) => _a(e, zo)
    }
  ],
  navigation: [
    { id: "watchlist", routeId: "watchlist", label: "自选股行情", icon: "Star" }
  ]
};
export {
  Ca as default
};
