// script.js (keys hidden, countdown for nnhat5.0)
(function () {
  const fixedKeysRev = ["kaitokid", "kaitokid1", "kaitokid2", "kaitokid3", "kaitokid4"];
  const specialKeyRev = "kaybasan";
  const testKeysRev = ["kaybaro", "kaydayne", "anhkayne", "==devkayyyy", "==QN0NXZ0RXYo5mb", "==gN0NXZ0RXYo5mb", "==wN0NXZ0RXYo5mb", "==AO0NXZ0RXYo5mb", "==QO0NXZ0RXYo5mb", "=ATM0NXZ0RXYo5mb", "=ETM0NXZ0RXYo5mb", "=ITM0NXZ0RXYo5mb", "=MTM0NXZ0RXYo5mb", "=QTM0NXZ0RXYo5mb", "=UTM0NXZ0RXYo5mb", "=YTM0NXZ0RXYo5mb", "=cTM0NXZ0RXYo5mb", "=gTM0NXZ0RXYo5mb", "=kTM0NXZ0RXYo5mb", "=AjM0NXZ0RXYo5mb", "=EjM0NXZ0RXYo5mb", "=IjM0NXZ0RXYo5mb", "=MjM0NXZ0RXYo5mb", "=QjM0NXZ0RXYo5mb", "=UjM0NXZ0RXYo5mb", "=YjM0NXZ0RXYo5mb", "=cjM0NXZ0RXYo5mb", "=gjM0NXZ0RXYo5mb", "=kjM0NXZ0RXYo5mb", "=AzM0NXZ0RXYo5mb", "=EzM0NXZ0RXYo5mb", "=IzM0NXZ0RXYo5mb", "=MzM0NXZ0RXYo5mb", "=QzM0NXZ0RXYo5mb", "=UzM0NXZ0RXYo5mb", "=YzM0NXZ0RXYo5mb", "=czM0NXZ0RXYo5mb", "=gzM0NXZ0RXYo5mb", "=kzM0NXZ0RXYo5mb", "=ADN0NXZ0RXYo5mb", "=EDN0NXZ0RXYo5mb", "=IDN0NXZ0RXYo5mb", "=MDN0NXZ0RXYo5mb", "=QDN0NXZ0RXYo5mb", "=UDN0NXZ0RXYo5mb", "=YDN0NXZ0RXYo5mb", "=cDN0NXZ0RXYo5mb", "=gDN0NXZ0RXYo5mb", "=kDN0NXZ0RXYo5mb", "=ATN0NXZ0RXYo5mb", "=ETN0NXZ0RXYo5mb", "=ITN0NXZ0RXYo5mb", "=MTN0NXZ0RXYo5mb", "=QTN0NXZ0RXYo5mb", "=UTN0NXZ0RXYo5mb", "=YTN0NXZ0RXYo5mb", "=cTN0NXZ0RXYo5mb", "=gTN0NXZ0RXYo5mb", "=kTN0NXZ0RXYo5mb", "=AjN0NXZ0RXYo5mb", "=EjN0NXZ0RXYo5mb", "=IjN0NXZ0RXYo5mb", "=MjN0NXZ0RXYo5mb", "=QjN0NXZ0RXYo5mb", "=UjN0NXZ0RXYo5mb", "=YjN0NXZ0RXYo5mb", "=cjN0NXZ0RXYo5mb", "=gjN0NXZ0RXYo5mb", "=kjN0NXZ0RXYo5mb", "=AzN0NXZ0RXYo5mb", "=EzN0NXZ0RXYo5mb", "=IzN0NXZ0RXYo5mb", "=MzN0NXZ0RXYo5mb", "=QzN0NXZ0RXYo5mb", "=UzN0NXZ0RXYo5mb", "=YzN0NXZ0RXYo5mb", "=czN0NXZ0RXYo5mb", "=gzN0NXZ0RXYo5mb", "=kzN0NXZ0RXYo5mb", "=ADO0NXZ0RXYo5mb", "=EDO0NXZ0RXYo5mb", "=IDO0NXZ0RXYo5mb", "=MDO0NXZ0RXYo5mb", "=QDO0NXZ0RXYo5mb", "=UDO0NXZ0RXYo5mb", "=YDO0NXZ0RXYo5mb", "=cDO0NXZ0RXYo5mb", "=gDO0NXZ0RXYo5mb", "=kDO0NXZ0RXYo5mb", "=ATO0NXZ0RXYo5mb", "=ETO0NXZ0RXYo5mb", "=ITO0NXZ0RXYo5mb", "=MTO0NXZ0RXYo5mb", "=QTO0NXZ0RXYo5mb", "=UTO0NXZ0RXYo5mb", "=YTO0NXZ0RXYo5mb", "=cTO0NXZ0RXYo5mb", "=gTO0NXZ0RXYo5mb", "=kTO0NXZ0RXYo5mb", "wATM0NXZ0RXYo5mb"];

  const specialStart = new Date("2025-09-16T00:00:00").getTime();
  const specialEnd = new Date("2025-09-18T23:59:59").getTime();

  function revstr(s){ return s.split("").reverse().join(""); }
  function atobSafe(s){ try{ return atob(s); }catch(e){ return ''; } }
  function decodeRev(rev){ return atobSafe(revstr(rev)); }
  function q(id){ return document.getElementById(id); }

  function updateSpecialCountdown(){
    const el = q("specialCountdown") || q("specialCountdownMain");
    if(!el) return;
    const now = Date.now();
    if(now < specialStart){
      el.textContent = "🔒 Key đặc biệt sẽ mở sau: " + formatDuration(specialStart-now);
    } else if(now<=specialEnd){
el.textContent = "⏳ Key đặc biệt còn hiệu lực: " + formatDuration(specialEnd-now);
    } else {
      el.textContent = "❌ Key đặc biệt đã hết hạn.";
    }
  }
  function formatDuration(ms){
    if(ms<=0) return "0s";
    let s=Math.floor(ms/1000);
    let d=Math.floor(s/86400);
    let h=Math.floor((s%86400)/3600);
    let m=Math.floor((s%3600)/60);
    let sec=s%60;
    return (d?d+'d ':'')+(h?h+'h ':'')+(m?m+'m ':'')+sec+'s';
  }
  setInterval(updateSpecialCountdown,1000);
  window.addEventListener("load", updateSpecialCountdown);

  function checkKey(){
    const raw=(q("keyInput")&&q("keyInput").value||"").trim();
    const e=q("errorMsg");
    if(!raw){ if(e) e.textContent="❌ Vui lòng nhập key."; return; }
    for(const r of fixedKeysRev){ if(raw===decodeRev(r)){ localStorage.setItem("logged_rev",r); location.href="main.html"; return; } }
    if(raw===decodeRev(specialKeyRev)){
      const now=Date.now();
      if(now>=specialStart&&now<=specialEnd){ localStorage.setItem("logged_rev",specialKeyRev); location.href="main.html"; }
      else if(e) e.textContent="❌ Key đặc biệt chỉ hiệu lực 16-18/09/2025.";
      return;
    }
    for(const r of testKeysRev){
      if(raw===decodeRev(r)){
        if(localStorage.getItem("used_"+r)){ if(e) e.textContent="❌ Key này đã dùng."; return; }
        localStorage.setItem("used_"+r,"true");
        localStorage.setItem("logged_rev",r);
        location.href="main.html"; return;
      }
    }
    if(e) e.textContent="❌ Key không hợp lệ.";
  }
  function logout(){ localStorage.removeItem("logged_rev"); location.href="index.html"; }
  window.addEventListener("load",()=>{
    const path=location.pathname; const logged=localStorage.getItem("logged_rev");
    if((path.endsWith("index.html")||path.endsWith("/"))&&logged) location.href="main.html";
    if(path.endsWith("main.html")&&!logged) location.href="index.html";
  });
  window.checkKey=checkKey; window.logout=logout;
})();
