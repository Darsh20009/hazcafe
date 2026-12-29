const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/thermal-printer-BYkqO4L7.js","assets/index-DksjNmWH.js","assets/vendor-query-Cx7SvVkI.js","assets/vendor-ui-acybbFIe.js","assets/vendor-utils-UagjiSbi.js","assets/index-CR_odDWP.css"])))=>i.map(i=>d[i]);
import{_,z as X}from"./index-DksjNmWH.js";import{Q as L}from"./browser-BN3utQoq.js";import"./vendor-query-Cx7SvVkI.js";import"./vendor-ui-acybbFIe.js";import"./vendor-utils-UagjiSbi.js";const H=.15,U=new Map;function he(e){const t=typeof e.total=="number"?e.total:parseFloat(String(e.total).replace(/[^0-9.-]/g,""))||0,n=t/(1+H),o=t-n,s=e.date?new Date(e.date).toISOString():new Date().toISOString(),a=`zatca:${e.orderNumber}:${t.toFixed(2)}`;if(U.has(a))return;const r=Z({sellerName:D,vatNumber:e.vatNumber||j,timestamp:s,totalWithVat:t.toFixed(2),vatAmount:o.toFixed(2)});L.toString(r,{type:"svg",width:100,margin:1,errorCorrectionLevel:"M"}).then(p=>{const i=p.replace(/<\?xml[^?]*\?>/g,"").replace(/width="\d+"/,'width="100"').replace(/height="\d+"/,'height="100"');U.set(a,i)}).catch(()=>{})}function W(e){const t=String(e).trim(),n=t.replace(/\D/g,"");return n?`#${n.padStart(4,"0")}`:`#${t}`}function Y(e){const t=$(e.price??e.unitPrice);return t>0?t:$(e.coffeeItem.price)}function E(e){return e.selectedSize??e.customization?.selectedSize??void 0}function k(e){if(e.customization?.selectedItemAddons?.length)return e.customization.selectedItemAddons;const t=e.customization?.addons;return Array.isArray(t)&&t.length?t.map(n=>({nameAr:n.nameAr||n.name||String(n)})):[]}let C=[],R=!1,I=null;function ne(){I&&clearTimeout(I),I=setTimeout(()=>{R&&(console.warn("[Print] Watchdog: print job stuck >8s — resetting queue"),R=!1,I=null,C.length>0&&setTimeout(F,300))},8e3)}function re(){I&&(clearTimeout(I),I=null)}const B=typeof navigator<"u"&&/Android/i.test(navigator.userAgent),be=B,ae="'Segoe UI', Tahoma, Arial, 'Helvetica Neue', sans-serif",M="__br_android_print_layer",Q="__br_android_print_style";function ee(e){document.getElementById(M)?.remove(),document.getElementById(Q)?.remove();const n=(e.match(/@page\s*\{[^}]*\}/g)||[]).join(`
`),o=[];e.replace(/@page\s*\{[^}]*\}/g,"").replace(/<style[^>]*>([\s\S]*?)<\/style>/gi,(d,l)=>(o.push(l.replace(/@page\s*\{[^}]*\}/g,"")),""));const a=(e.match(/<body([^>]*)>/i)||["",""])[1],r=(e.match(/<body[^>]*>([\s\S]*?)<\/body>/i)||["",""])[1],p=document.createElement("div");p.id=M,/dir=["']?rtl/i.test(a)&&p.setAttribute("dir","rtl"),/lang=["']?ar/i.test(a)&&p.setAttribute("lang","ar"),p.innerHTML=r,p.style.cssText="display:none!important;position:absolute;top:0;left:0;z-index:-9999;",document.body.appendChild(p);const i=document.createElement("style");return i.id=Q,i.textContent=`
    /* @page outside @media so paper size applies to the print job */
    ${n}

    @media print {
      /* hide every direct child of body except our overlay */
      body > *:not(#${M}) {
        display: none !important;
        visibility: hidden !important;
      }
      /* show the overlay as if it were the body */
      #${M} {
        display: block !important;
        visibility: visible !important;
        position: static !important;
        top: auto !important;
        left: auto !important;
        z-index: auto !important;
      }
      /* apply the original body-level styles to the overlay */
      ${o.join(`
`)}
    }
  `,document.head.appendChild(i),new Promise(d=>{let l=!1;const m=()=>{l||(l=!0,document.getElementById(M)?.remove(),document.getElementById(Q)?.remove(),d())};window.addEventListener("afterprint",m,{once:!0}),requestAnimationFrame(()=>{setTimeout(()=>{try{window.print()}catch{m();return}setTimeout(m,500)},0)})})}function se(e,t){return`<!DOCTYPE html><html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <style>
    @page { size: ${t} auto; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 4px; font-family: ${ae}; direction: rtl; color: #000; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .no-print { display: none !important; }
    img { max-width: 100%; }
  </style>
</head>
<body>${e}</body>
</html>`}async function V(e,t,n){const o=n?e:se(e,t);if(B)return ee(o);const s=document.createElement("iframe");s.setAttribute("aria-hidden","true");const a=t==="58mm"?220:302;s.style.cssText=`position:fixed;top:-9999px;left:-9999px;width:${a}px;height:1px;border:none;opacity:0;pointer-events:none;overflow:hidden;`,document.body.appendChild(s);const r=s.contentDocument||s.contentWindow?.document;if(!r){try{s.remove()}catch{}R=!1,setTimeout(F,300);return}r.open(),r.write(o),r.close();const p=s.contentWindow;if(!p){try{s.remove()}catch{}R=!1,setTimeout(F,300);return}return await new Promise(i=>setTimeout(i,20)),new Promise(i=>{let d=!1;const l=()=>{d||(d=!0,setTimeout(()=>{try{s.remove()}catch{}i()},200))};p.addEventListener("afterprint",l,{once:!0}),setTimeout(l,2e3),requestAnimationFrame(()=>{setTimeout(()=>{try{p.print()}catch{l()}},0)})})}function F(){if(R||C.length===0)return;R=!0,ne();const{html:e,paperWidth:t,isFullDoc:n}=C.shift();V(e,t,n).catch(o=>console.warn("[Print] Error:",o)).finally(()=>{re(),R=!1,C.length>0&&setTimeout(F,80)})}function q(e,t,n={}){const{paperWidth:o="80mm"}=n,s=/<html[\s>]/i.test(e);return C.push({html:e,paperWidth:o,isFullDoc:s}),F(),null}function xe(e,t="80mm"){C.push({html:e,paperWidth:t,isFullDoc:!1}),F()}function te(e,t="80mm"){const n=`<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"><style>
    @page { size: ${t} auto; margin: 0; }
    html,body { margin:0; padding:0; background:#fff; }
    img { width: ${t}; display: block; margin: 0; padding: 0; }
  </style></head><body><img src="${e}" /></body></html>`;if(B){ee(n).catch(()=>{});return}const o=document.createElement("iframe");o.setAttribute("aria-hidden","true"),o.style.cssText="position:fixed;top:-9999px;left:-9999px;width:302px;height:1px;border:none;opacity:0;pointer-events:none;",document.body.appendChild(o);const s=o.contentDocument||o.contentWindow?.document;if(!s){try{o.remove()}catch{}return}s.open(),s.write(n),s.close();const a=s.querySelector("img");let r=!1;const p=()=>{r||(r=!0,setTimeout(()=>{try{o.remove()}catch{}},200))},i=()=>{o.contentWindow?.addEventListener("afterprint",p,{once:!0}),setTimeout(p,5e3),requestAnimationFrame(()=>{setTimeout(()=>{try{o.contentWindow?.print()}catch{p()}},0)})};a&&!a.complete?(a.onload=()=>setTimeout(i,100),a.onerror=()=>setTimeout(i,100)):setTimeout(i,200)}async function ye(e,t="BLACK ROSE CAFE"){const{loadPrinterSettings:n,buildShiftReportEscPos:o,buildShiftReportCanvas:s,thermalPrint:a}=await _(async()=>{const{loadPrinterSettings:c,buildShiftReportEscPos:P,buildShiftReportCanvas:b,thermalPrint:N}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:c,buildShiftReportEscPos:P,buildShiftReportCanvas:b,thermalPrint:N}},__vite__mapDeps([0,1,2,3,4,5])),r=n(),p=c=>c?new Date(c).toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit"}):"",i=c=>c?new Date(c).toLocaleDateString("ar-SA",{year:"numeric",month:"short",day:"numeric"}):"",d=e.openedAt||e.windowStart,l=e.closedAt||e.windowEnd,m=e.totalCash??e.totalCashSales??e.paymentBreakdown?.cash??0,x=e.totalCard??e.totalCardSales??(e.paymentBreakdown?.card??0)+(e.paymentBreakdown?.network??0),g=e.paymentBreakdown?.loyalty??0,u={shopName:t,reportTitle:e.reportTitle??(e.shiftNumber?"تقرير Z — إغلاق الوردية":e.isOngoing?"تقرير وردية جارية":"تقرير وردية مكتملة"),shiftNumber:e.shiftNumber,dateLabel:i(d),periodLabel:e.periodLabel,fromTime:p(d),toTime:e.isOngoing?"جارية...":p(l),cashierName:e.employeeName,totalOrders:e.totalOrders||0,totalSales:e.totalSales||0,totalCash:m,totalCard:x,totalLoyalty:g,productsByCategory:e.productsByCategory,paperWidth:r.paperWidth},f=await o(u);if(!(await a(f,"",r.paperWidth)).success){const P=(await s(u)).toDataURL("image/png");te(P,r.paperWidth)}}async function ve(e){const{loadPrinterSettings:t,buildRefundEscPos:n,buildRefundCanvas:o,thermalPrint:s}=await _(async()=>{const{loadPrinterSettings:i,buildRefundEscPos:d,buildRefundCanvas:l,thermalPrint:m}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:i,buildRefundEscPos:d,buildRefundCanvas:l,thermalPrint:m}},__vite__mapDeps([0,1,2,3,4,5])),a=t(),r={shopName:e.shopName||D,refundId:e.refundId,originalOrderNumber:e.originalOrderNumber,items:e.items,refundAmount:e.refundAmount,paymentMethod:e.paymentMethod,cashAmount:e.cashAmount,cardAmount:e.cardAmount,reason:e.reason,employeeName:e.employeeName,date:e.date,originalPaymentMethod:e.originalPaymentMethod,paperWidth:a.paperWidth};if(a.enabled&&a.mode!=="browser")try{const i=await n(r);if((await s(i,"",a.paperWidth)).success)return}catch(i){console.warn("[printRefundThermal] Hardware print failed:",i)}const p=await o(r);te(p.toDataURL("image/png"),a.paperWidth)}async function we(e){let t="";if(e.qrCode)try{t=(await L.toString(e.qrCode,{type:"svg",width:100,margin:1,errorCorrectionLevel:"M"})).replace(/<\?xml[^?]*\?>/g,"").replace(/width="\d+"/,'width="100"').replace(/height="\d+"/,'height="100"')}catch(o){console.error("Error generating QR code:",o)}const n=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>بطاقة الموظف - ${e.employeeName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Tahoma, Arial, 'Segoe UI', sans-serif; background: #fff; color: #000; direction: rtl; }
    .card { margin: 20px auto; padding: 24px; border: 2px solid #333; border-radius: 12px; }
    .header { text-align: center; border-bottom: 2px dashed #333; padding-bottom: 16px; margin-bottom: 16px; }
    .company-name { font-size: 20px; font-weight: 700; color: #b45309; }
    .employee-title { font-size: 12px; color: #666; margin-top: 4px; }
    .employee-name { font-size: 18px; font-weight: 700; margin: 16px 0 8px; }
    .info-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-bottom: 1px solid #eee; }
    .info-label { color: #666; }
    .info-value { font-weight: 600; }
    .qr-section { text-align: center; margin-top: 16px; padding-top: 16px; border-top: 2px dashed #333; }
    .qr-section img { width: 100px; height: 100px; }
    .qr-note { font-size: 10px; color: #888; margin-top: 8px; }
    @media print { body { margin: 0; } .no-print { display: none !important; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="company-name">BLACK ROSE CAFE</div>
      <div class="employee-title">بطاقة تعريف الموظف</div>
    </div>
    <div class="employee-name">${e.employeeName}</div>
    <div class="info-row"><span class="info-label">رقم الموظف:</span><span class="info-value">${e.employmentNumber}</span></div>
    <div class="info-row"><span class="info-label">المنصب:</span><span class="info-value">${e.role}</span></div>
    <div class="info-row"><span class="info-label">الجوال:</span><span class="info-value">${e.phone}</span></div>
    ${e.branchName?`<div class="info-row"><span class="info-label">الفرع:</span><span class="info-value">${e.branchName}</span></div>`:""}
    ${t?`
    <div class="qr-section">
      ${t}
      <div class="qr-note">امسح للتسجيل السريع</div>
    </div>
    `:""}
  </div>
</body>
</html>
  `;q(n,`بطاقة الموظف - ${e.employeeName}`,{paperWidth:"80mm"})}async function $e(e){const t=e.items.map(o=>`
    <div style="padding: 8px 0; border-bottom: 1px dashed #ccc; display: flex; justify-content: space-between; align-items: flex-start;">
      <div style="flex: 1; padding-left: 8px; font-size: 16px;">
        ${K(o.coffeeItem.nameAr,o.coffeeItem.nameEn)}
      </div>
      <div style="font-size: 24px; font-weight: 700; background: #000; color: #fff; padding: 4px 12px; border-radius: 8px; flex-shrink: 0;">x${o.quantity}</div>
    </div>
  `).join(""),n=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>طلب المطبخ - ${e.orderNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Tahoma, Arial, 'Segoe UI', sans-serif; background: #fff; color: #000; direction: rtl; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .ticket { margin: 0 auto; padding: 16px; }
    .header { text-align: center; border-bottom: 3px solid #000; padding-bottom: 12px; margin-bottom: 12px; }
    .order-number { font-size: 28px; font-weight: 700; }
    .urgent { background: #dc2626; color: #fff; padding: 4px 12px; border-radius: 4px; display: inline-block; margin-top: 8px; animation: blink 1s infinite; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .table-info { font-size: 20px; font-weight: 700; color: #b45309; margin-top: 8px; }
    .timestamp { font-size: 12px; color: #666; }
    .items { margin: 16px 0; }
    .notes { background: #fef3c7; padding: 12px; border-radius: 8px; margin-top: 12px; font-size: 14px; }
    .notes-label { font-weight: 700; color: #92400e; }
    @media print { body { margin: 0; } .no-print { display: none !important; } }
  </style>
</head>
<body>
  <div class="ticket">
    <div class="header">
      <div class="order-number">${W(e.orderNumber)}</div>
      ${e.priority==="urgent"?'<div class="urgent">عاجل!</div>':""}
      ${e.tableNumber?`<div class="table-info">طاولة ${e.tableNumber}</div>`:""}
      <div class="timestamp">${e.timestamp}</div>
    </div>
    <div class="items">${t}</div>
    ${e.notes?`<div class="notes"><span class="notes-label">ملاحظات:</span> ${e.notes}</div>`:""}
  </div>
</body>
</html>
  `;q(n,`طلب المطبخ - ${e.orderNumber}`,{paperWidth:"80mm"})}const j="312718675800003",D="BLACK ROSE CAFE",pe="BLACK ROSE CAFE";function Z(e){const t=(l,m)=>{const g=new TextEncoder().encode(m),u=new Uint8Array(2+g.length);return u[0]=l,u[1]=g.length,u.set(g,2),u},n=t(1,e.sellerName),o=t(2,e.vatNumber),s=t(3,e.timestamp),a=t(4,e.totalWithVat),r=t(5,e.vatAmount),p=new Uint8Array(n.length+o.length+s.length+a.length+r.length);let i=0;p.set(n,i),i+=n.length,p.set(o,i),i+=o.length,p.set(s,i),i+=s.length,p.set(a,i),i+=a.length,p.set(r,i);let d="";return p.forEach(l=>{d+=String.fromCharCode(l)}),btoa(d)}function $(e){if(e==null)return 0;if(typeof e=="number")return e;const t=parseFloat(e.toString().replace(/[^0-9.-]/g,""));return isNaN(t)?0:t}function K(e,t){return!t||t.trim()===""||t.trim()===e.trim()?`<span style="font-weight:600;">${e}</span>`:`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
    <span style="direction:ltr;text-align:left;font-size:10px;color:#444;flex:1;word-break:break-word;">${t}</span>
    <span style="direction:rtl;text-align:right;font-weight:600;flex:1;word-break:break-word;">${e}</span>
  </div>`}async function ce(e){await de(e,{autoPrint:!0})}async function ie(e,t,n,o){const{buildReceiptBitmapEscPos:s}=await _(async()=>{const{buildReceiptBitmapEscPos:c}=await import("./thermal-printer-BYkqO4L7.js");return{buildReceiptBitmapEscPos:c}},__vite__mapDeps([0,1,2,3,4,5])),a=$(e.total),r=a/(1+H),p=a-r,i=e.invoiceDiscount?$(e.invoiceDiscount):0,d=e.date?new Date(e.date).toISOString():new Date().toISOString(),{date:l,time:m}=O(e.date),x=Z({sellerName:D,vatNumber:e.vatNumber||j,timestamp:d,totalWithVat:a.toFixed(2),vatAmount:p.toFixed(2)}),g=String(e.orderNumber).replace(/\D/g,"")||String(e.orderNumber),[u,f]=await Promise.all([(async()=>{try{const c=`${window.location.origin}/track/${g}`;return await L.toDataURL(c,{width:180,margin:1,errorCorrectionLevel:"M"})}catch{return""}})(),(async()=>{try{return await L.toDataURL(x,{width:140,margin:1,errorCorrectionLevel:"M"})}catch{return""}})()]),v=(()=>{const c=(e.paymentMethod||"").toLowerCase();return c==="cash"?"نقدي":c==="apple_pay"||c==="paymob-apple-pay"||c==="neoleap-apple-pay"?"Apple Pay":c==="stc-pay"||c==="stc_pay"?"STC Pay":c==="mada"?"مدى":c==="card"||c==="network"||c==="pos"||c==="pos-network"?"شبكة":c==="loyalty"||c.includes("qirox")||c.includes("qahwa")||c==="loyalty-card"?"بطاقة ولاء":c==="geidea"||c==="paymob-card"||c==="paymob"?"بطاقة ائتمان":c==="bank_transfer"||c==="rajhi"||c==="alinma"?"تحويل بنكي":c==="split"?"نقدي + شبكة":e.paymentMethod||"غير محدد"})();return s({shopName:D,vatNumber:e.vatNumber||j,branchName:e.branchName||void 0,orderNumber:e.orderNumber,orderDate:`${l} · ${m}`,cashierName:e.employeeName||"—",customerName:e.customerName&&e.customerName!=="عميل نقدي"?e.customerName:void 0,tableNumber:e.tableNumber,orderType:t||void 0,items:e.items.map(c=>({name:c.coffeeItem.nameAr,nameEn:c.coffeeItem.nameEn||"",qty:c.quantity,price:Y(c),addons:[...E(c)?[`الحجم: ${E(c)}`]:[],...k(c).map(P=>P.nameAr)].filter(Boolean)})),subtotal:r,vat:p,total:a,discount:i>0?i:void 0,splitPayment:e.splitPayment,paymentMethod:v,...e.cashReceived?{cashReceived:e.cashReceived}:{},logoDataUrl:"/black-rose-logo-receipt.png",trackingQrDataUrl:u||void 0,zatcaQrDataUrl:f||void 0,paperWidth:n,feedLines:o})}async function Te(e,t="customer"){try{const{loadPrinterSettings:n,thermalPrint:o,buildEscPosKitchenTicketBitmap:s,getProfilesForRole:a,thermalPrintWithProfile:r}=await _(async()=>{const{loadPrinterSettings:i,thermalPrint:d,buildEscPosKitchenTicketBitmap:l,getProfilesForRole:m,thermalPrintWithProfile:x}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:i,thermalPrint:d,buildEscPosKitchenTicketBitmap:l,getProfilesForRole:m,thermalPrintWithProfile:x}},__vite__mapDeps([0,1,2,3,4,5])),p=n();if(p.enabled&&p.mode!=="browser"){const i=e.orderTypeName||e.orderType||"",d=i==="dine_in"||i==="dine-in"?"محلي":i==="takeaway"||i==="pickup"?"سفري":i==="delivery"?"توصيل":i==="car_pickup"||i==="car-pickup"?"استلام بالسيارة":i||"محلي",l=i==="car_pickup"||i==="car-pickup"?[e.carInfo?.carType,e.carInfo?.carColor||e.carColor,e.carInfo?.plateNumber||e.plateNumber?`لوحة: ${e.carInfo?.plateNumber||e.plateNumber}`:""].filter(Boolean).join(" | "):void 0,m=a("receipt"),x=a("kitchen");let g=!1;if(t==="customer"||t==="both"){const u=await ie(e,d,p.paperWidth,p.feedLines??4);if(m.length>0){for(const f of m)await r(u,f);g=!0}else(await o(u,"",p.paperWidth)).success&&(g=!0)}if(t==="kitchen"||t==="both"){t==="both"&&await new Promise(f=>setTimeout(f,1200));const u=await s({orderNumber:e.orderNumber,tableNumber:e.tableNumber,orderType:d,cashierName:e.employeeName||"—",items:e.items.map(f=>({name:f.coffeeItem.nameAr,nameEn:f.coffeeItem.nameEn||"",qty:f.quantity,addons:[...E(f)?[`الحجم: ${E(f)}`]:[],...k(f).map(v=>v.nameAr)]})),notes:[l,e.notes].filter(Boolean).join(" | ")||void 0,paperWidth:p.paperWidth});if(x.length>0){for(const f of x)await r(u,f);g=!0}else(await o(u,"",p.paperWidth)).success&&(g=!0)}if(g)return}}catch(n){console.warn("[printReceiptSection] Thermal error, falling back to browser:",n)}if(t==="customer"||t==="both"){const n=await G(e);C.push({html:n,paperWidth:"80mm",isFullDoc:!0})}if(t==="kitchen"||t==="both"){const n=J(e);C.push({html:n,paperWidth:"80mm",isFullDoc:!0})}F()}async function Ne(e){const t=await G(e),n=J(e);await V(t,"80mm",!0),await new Promise(o=>setTimeout(o,300)),await V(n,"80mm",!0)}async function Pe(e){const t=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; direction: rtl; }
    .invoice-page { width: 80mm; padding: 10px; border-bottom: 2px dashed #000; page-break-after: always; }
    .header { text-align: center; border-bottom: 1px solid #000; padding-bottom: 10px; }
    .content { margin-top: 10px; }
    .row { display: flex; justify-content: space-between; margin: 5px 0; }
    .total { font-weight: bold; border-top: 1px solid #000; padding-top: 5px; margin-top: 5px; }
  </style>
</head>
<body>
  ${e.map(n=>{const o=new Date(n.createdAt),s=o.toLocaleDateString("ar-SA"),a=o.toLocaleTimeString("ar-SA");return`
    <div class="invoice-page">
      <div class="header">
        <h3>ملخص طلب موظف</h3>
        <div>رقم الطلب: ${W(n.orderNumber)}</div>
        <div>التاريخ: ${s} ${a}</div>
      </div>
      <div class="content">
        ${(n.items||[]).map(r=>`
          <div class="row">
            <span>${r.name||r.coffeeItem?.nameAr}</span>
            <span>${r.quantity}</span>
          </div>
        `).join("")}
        <div class="row total">
          <span>الإجمالي:</span>
          <span>${n.totalAmount} ر.س</span>
        </div>
      </div>
    </div>
    `}).join("")}
</body>
</html>
  `;q(t,"Bulk Employee Invoices",{paperWidth:"80mm"})}function O(e){try{const t=new Date(e);return isNaN(t.getTime())?{date:e,time:""}:{date:t.toLocaleDateString("ar-SA",{year:"numeric",month:"2-digit",day:"2-digit"}),time:t.toLocaleTimeString("ar-SA",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!0})}}catch{return{date:e,time:""}}}async function G(e){const t=$(e.total),n=t/(1+H),o=t-n,s=e.invoiceDiscount?$(e.invoiceDiscount):0,{date:a,time:r}=O(e.date),p=String(e.orderNumber).replace(/\D/g,"").padStart(4,"0")||e.orderNumber,i=e.orderTypeName||e.orderType||"",d=i==="dine_in"||i==="dine-in"?"محلي":i==="takeaway"||i==="pickup"?"سفري":i==="delivery"?"توصيل":i==="car_pickup"||i==="car-pickup"?"🚗 سيارة":i,l=e.date?new Date(e.date).toISOString():new Date().toISOString(),m=Z({sellerName:D,vatNumber:e.vatNumber||j,timestamp:l,totalWithVat:t.toFixed(2),vatAmount:o.toFixed(2)}),x=`zatca:${e.orderNumber}:${t.toFixed(2)}`;let g=U.get(x)||"";if(!g)try{g=(await L.toString(m,{type:"svg",width:100,margin:1,errorCorrectionLevel:"M"})).replace(/<\?xml[^?]*\?>/g,"").replace(/width="\d+"/,'width="100"').replace(/height="\d+"/,'height="100"'),U.set(x,g)}catch{}e.items.reduce((b,N)=>b+(N.quantity||1),0),e.items.map(b=>{const N=Y(b),w=$(b.itemDiscount),A=b.quantity*N-w,T=k(b).map(h=>h.nameAr).join("، "),z=E(b),y=[z?`الحجم: ${z}`:"",T?`+ ${T}`:""].filter(Boolean).join(" · ");return`
      <div style="padding:6px 10px 0;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;font-size:13px;line-height:1.7;">
          <span style="direction:ltr;flex-shrink:0;white-space:nowrap;font-weight:600;">﷼ ${A.toFixed(2)}</span>
          <span style="text-align:right;">
            ${b.coffeeItem.nameAr} &times;${b.quantity}
            ${y?`<br/><span style="font-size:11px;color:#666;">${y}</span>`:""}
            ${w>0?`<br/><span style="font-size:11px;color:#16a34a;">خصم -﷼${w.toFixed(2)}</span>`:""}
          </span>
        </div>
      </div>
      <div style="border-top:1px dashed #bbb;margin:6px 10px 0;"></div>`}).join("");const f=i==="car_pickup"||i==="car-pickup"?(()=>{const b=e.carInfo?.carType||"",N=e.carInfo?.carColor||e.carColor||"",w=e.carInfo?.plateNumber||e.plateNumber||"",A=[N,b,w?`لوحة: ${w}`:""].filter(Boolean);return A.length?`
    <div style="margin:0 10px 4px;background:#fef9c3;border:1px solid #fbbf24;border-radius:6px;padding:7px 10px;font-size:12px;font-weight:700;text-align:center;">
      🚗 ${A.join(" | ")}
    </div>`:""})():"",v=e.paymentMethod==="cash"?"نقدي":e.paymentMethod==="card"?"شبكة":e.paymentMethod==="split"?"مقسّم":e.paymentMethod==="qahwa-card"?"بطاقة بلاك روز":e.paymentMethod||"نقدي",c=e.paymentMethod==="cash"?"💵":e.paymentMethod==="card"?"💳":e.paymentMethod==="split"?"⇄":e.paymentMethod==="qahwa-card"?"🎴":"💵";return e.loyaltyPoints&&`${e.loyaltyPoints}`,`<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Cairo',Tahoma,Arial,sans-serif;direction:rtl;background:#d6d6d6;display:flex;justify-content:center;align-items:flex-start;padding:24px 10px;min-height:100vh;color:#000;}
.paper{background:#fff;width:302px;padding:12px 12px 10px;box-shadow:0 2px 8px rgba(0,0,0,.18),0 8px 32px rgba(0,0,0,.12);}
.label{background:#000;color:#fff;padding:2px 8px;border-radius:4px;font-size:13px;font-weight:bold;margin-bottom:8px;display:inline-block;}
.header{text-align:center;border-bottom:1px solid #000;padding-bottom:10px;margin-bottom:10px;}
.website{font-size:13px;font-weight:bold;color:#b45309;margin-bottom:4px;}
.head-line{font-size:11.5px;margin:2px 0;}
.order-line{font-size:13px;font-weight:bold;margin-top:4px;}
.info-block{margin-bottom:10px;font-size:12px;border-bottom:1px dashed #ccc;padding-bottom:6px;}
.info-block div{padding:1px 0;}
.item-row{display:flex;justify-content:space-between;align-items:flex-start;padding:4px 0;border-bottom:1px dashed #eee;font-size:12.5px;}
.item-name{flex:1;text-align:right;font-weight:600;}
.item-extra{font-size:10.5px;color:#666;margin-top:2px;font-weight:400;}
.item-disc{font-size:10.5px;color:#16a34a;margin-top:2px;}
.item-price{width:60px;text-align:left;flex-shrink:0;direction:ltr;}
.totals{margin-top:10px;}
.row{display:flex;justify-content:space-between;margin:4px 0;font-size:12.5px;}
.row span:last-child{direction:ltr;}
.total{font-weight:bold;font-size:16px;border-top:2px solid #000;padding-top:6px;margin-top:8px;}
.split-row{font-size:11px;color:#555;margin:2px 0;}
.change-box{background:#f0fdf4;border:1px solid #86efac;border-radius:6px;margin:8px 0 2px;padding:6px 10px;}
.change-row{display:flex;justify-content:space-between;font-size:11.5px;color:#166534;}
.change-row span:last-child{direction:ltr;font-weight:700;}
.car-box{margin:8px 0 4px;background:#fef9c3;border:1px solid #fbbf24;border-radius:6px;padding:6px 10px;font-size:11.5px;font-weight:700;text-align:center;}
.notes-box{margin:8px 0 4px;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:6px 10px;font-size:11.5px;line-height:1.7;}
.loyalty-box{margin:8px 0 4px;background:#f0fdf4;border:1px solid #86efac;border-radius:6px;padding:6px 10px;text-align:center;font-size:11px;color:#166534;font-weight:700;}
.qr-container{text-align:center;margin-top:10px;}
.footer{text-align:center;margin-top:12px;font-size:11px;color:#666;}
@media print{
  @page{size:80mm auto;margin:0;}
  body{background:#fff!important;padding:0!important;display:block!important;}
  .paper{width:80mm!important;box-shadow:none!important;}
}
</style></head><body><div class="paper">

  <!-- ══ رأس الفاتورة ══ -->
  <div class="header">
    <div class="label">إيصال العميل (فاتورة ضريبية)</div>
    
    <div style="text-align:center;padding:6px 0 10px;">
      <div style="font-size:32px;font-weight:700;color:#000;letter-spacing:8px;text-transform:uppercase;line-height:1;">BLACK ROSE</div>
      <div style="font-size:17px;font-weight:700;color:#000;letter-spacing:4px;line-height:1.3;direction:rtl;margin-top:2px;">بـلـاك روز</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:5px 0 2px;">
        <span style="flex:1;height:1px;background:#000;max-width:45px;display:block;"></span>
        <span style="font-size:10px;color:#000;letter-spacing:3px;">cafe</span>
        <span style="width:4px;height:4px;background:#000;border-radius:50%;display:inline-block;"></span>
        <span style="font-size:10px;color:#000;letter-spacing:2px;direction:rtl;">كافيه</span>
        <span style="flex:1;height:1px;background:#000;max-width:45px;display:block;"></span>
      </div>
    </div>
    <div class="website">${X.website}</div>
    <div class="head-line">الرقم الضريبي: ${e.vatNumber||j}</div>
    <div class="order-line">رقم الطلب: #${p}</div>
    <div class="head-line" style="direction:ltr;">${a} ${r}</div>
  </div>

  <!-- ══ بيانات الطلب ══ -->
  <div class="info-block">
    <div>${d?`نوع الطلب: ${d}`:""}</div>
    ${e.tableNumber?`<div>طاولة: ${e.tableNumber}</div>`:""}
    ${e.employeeName?`<div>الموظف: ${e.employeeName}</div>`:""}
  </div>

  <!-- ══ الأصناف ══ -->
  ${e.items.map(b=>{const N=Y(b),w=$(b.itemDiscount),A=b.quantity*N-w,T=k(b).map(h=>h.nameAr).join("، "),z=E(b),y=[z?`الحجم: ${z}`:"",T?`+ ${T}`:""].filter(Boolean).join(" · ");return`<div class="item-row">
      <div class="item-name">
        ${b.coffeeItem.nameAr} &times;${b.quantity}
        ${y?`<div class="item-extra">${y}</div>`:""}
        ${w>0?`<div class="item-disc">خصم -﷼${w.toFixed(2)}</div>`:""}
      </div>
      <div class="item-price">${A.toFixed(2)}</div>
    </div>`}).join("")}

  <!-- ══ الحساب ══ -->
  <div class="totals">
    <div class="row"><span>المجموع (غير شامل الضريبة):</span><span>${n.toFixed(2)} ر.س</span></div>
    <div class="row"><span>ضريبة القيمة المضافة (15%):</span><span>${o.toFixed(2)} ر.س</span></div>
    ${s>0?`<div class="row" style="color:#16a34a;"><span>الخصم:</span><span>-${s.toFixed(2)} ر.س</span></div>`:""}
    <div class="row total"><span>الإجمالي شامل الضريبة:</span><span>${t.toFixed(2)} ر.س</span></div>
    <div class="row" style="margin-top:5px;font-size:11px;"><span>طريقة الدفع:</span><span>${c} ${v}</span></div>
    ${e.splitPayment?`
    <div class="split-row row">${e.splitPayment.cash>0?`<span>نقدي: ${e.splitPayment.cash.toFixed(2)}</span>`:"<span></span>"}${e.splitPayment.card>0?`<span>شبكة: ${e.splitPayment.card.toFixed(2)}</span>`:""}</div>`:""}
    ${e.cashReceived&&e.cashReceived>0&&!e.splitPayment?`
    <div class="change-box">
      <div class="change-row"><span>المبلغ المستلم:</span><span>${e.cashReceived.toFixed(2)} ر.س</span></div>
      <div class="change-row" style="font-weight:900;font-size:13px;margin-top:2px;"><span>الباقي للعميل:</span><span>${Math.max(0,e.cashReceived-t).toFixed(2)} ر.س</span></div>
    </div>`:""}
  </div>

  <!-- ══ بيانات السيارة ══ -->
  ${f}

  <!-- ══ ملاحظات ══ -->
  ${e.notes?`<div class="notes-box"><strong>ملاحظات:</strong> ${e.notes}</div>`:""}

  <!-- ══ كود QR ZATCA ══ -->
  ${g?`<div class="qr-container">${g}<div style="font-size:10px;margin-top:4px;">امسح للتحقق من الفاتورة</div></div>`:""}

  <!-- ══ نقاط الولاء ══ -->
  ${e.loyaltyPoints?`<div class="loyalty-box">⭐ +${e.loyaltyPoints} نقطة أضيفت لرصيدك</div>`:""}

  <!-- ══ التذييل ══ -->
  <div class="footer">
    <div style="font-weight:bold;margin-bottom:4px;">${X.website}</div>
    شكراً لزيارتكم!
  </div>

</div></body></html>`}function J(e){const{date:t,time:n}=O(e.date),o=String(e.orderNumber).replace(/\D/g,"").padStart(4,"0")||e.orderNumber,s=e.orderTypeName||e.orderType||"",a=s==="dine_in"||s==="dine-in"?e.tableNumber?`محلي — طاولة رقم ${e.tableNumber}`:"محلي":s==="takeaway"||s==="pickup"?"سفري":s==="delivery"?"توصيل":s==="car_pickup"||s==="car-pickup"?"استلام بالسيارة":s,r=e.items.map(m=>{const x=k(m).map(u=>u.nameAr).join(" &bull; "),g=E(m);return`
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;align-items:flex-start;">
        <div style="flex:1;padding-left:8px;">
          <div style="font-size:17px;font-weight:600;">${m.coffeeItem.nameAr}</div>
          ${g?`<div style="font-size:13px;color:#2563eb;margin-top:3px;">الحجم: ${g}</div>`:""}
          ${x?`<div style="font-size:13px;color:#555;margin-top:3px;">+ ${x}</div>`:""}
        </div>
        <div style="font-size:26px;font-weight:bold;border:2px solid #000;padding:2px 10px;border-radius:4px;flex-shrink:0;">x${m.quantity}</div>
      </div>`}).join(""),p=e.carInfo?.carType||"",i=e.carInfo?.carColor||e.carColor||"",d=e.carInfo?.plateNumber||e.plateNumber||"",l=[i,p,d?`لوحة: ${d}`:""].filter(Boolean);return`<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Cairo',Tahoma,Arial,sans-serif;direction:rtl;background:#d6d6d6;display:flex;justify-content:center;align-items:flex-start;padding:24px 10px;min-height:100vh;color:#000;}
.paper{background:#fff;width:302px;padding:12px 12px 10px;box-shadow:0 2px 8px rgba(0,0,0,.18),0 8px 32px rgba(0,0,0,.12);}
.label{color:#fff;padding:2px 8px;border-radius:4px;font-size:13px;font-weight:bold;margin-bottom:8px;display:inline-block;}
.header{text-align:center;border-bottom:1px solid #000;padding-bottom:10px;margin-bottom:10px;}
.order-num{font-size:28px;font-weight:bold;margin:8px 0;}
.table-badge{font-size:16px;font-weight:bold;color:#b45309;border:2px solid #b45309;padding:3px 8px;margin-top:5px;display:inline-block;}
.emp-line{font-size:11px;color:#555;margin-top:6px;}
.car-box{margin:10px 0;background:#fef9c3;border:1px solid #fbbf24;border-radius:6px;padding:6px 10px;font-size:12px;font-weight:700;text-align:center;}
.notes-box{margin-top:12px;background:#fef3c7;border:2px solid #f59e0b;border-radius:8px;padding:10px 12px;font-size:13px;line-height:1.7;}
.footer-note{text-align:center;margin-top:12px;font-weight:bold;font-size:12px;border-top:1px dashed #000;padding-top:8px;}
@media print{
  @page{size:80mm auto;margin:0;}
  body{background:#fff!important;padding:0!important;display:block!important;}
  .paper{width:80mm!important;box-shadow:none!important;}
}
</style></head><body><div class="paper">

  <!-- ══ رأس الفاتورة ══ -->
  <div class="header">
    <div class="label" style="background:#444;">إيصال الموظف (التحضير)</div>
    <div class="order-num">#${o}</div>
    ${a?`<div style="font-size:13px;font-weight:700;color:#333;">${a}</div>`:""}
    ${e.tableNumber&&!(s==="dine_in"||s==="dine-in")?`<div class="table-badge">طاولة: ${e.tableNumber}</div>`:""}
    <div class="emp-line">الموظف: ${e.employeeName||"—"} &nbsp;|&nbsp; ${n} — ${t}</div>
  </div>

  <!-- ══ الأصناف ══ -->
  <div class="items">${r}</div>

  <!-- ══ بيانات السيارة ══ -->
  ${l.length?`<div class="car-box">🚗 ${l.join(" | ")}</div>`:""}

  <!-- ══ ملاحظات ══ -->
  ${e.notes?`
  <div class="notes-box">
    <div style="font-weight:900;color:#92400e;margin-bottom:4px;">⚠ ملاحظات العميل:</div>
    <div style="font-weight:700;">${e.notes}</div>
  </div>`:""}

  <div class="footer-note">يرجى التحقق من الأصناف قبل التسليم</div>

</div></body></html>`}async function de(e,t={}){const n=t.autoPrint!==void 0?t.autoPrint:!0;if(n)try{const{loadPrinterSettings:r,buildEscPosKitchenTicketBitmap:p,thermalPrint:i}=await _(async()=>{const{loadPrinterSettings:l,buildEscPosKitchenTicketBitmap:m,thermalPrint:x}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:l,buildEscPosKitchenTicketBitmap:m,thermalPrint:x}},__vite__mapDeps([0,1,2,3,4,5])),d=r();if(d.enabled&&d.mode!=="browser"){const l=e.orderTypeName||e.orderType||"",m=l==="dine_in"||l==="dine-in"?"محلي":l==="takeaway"||l==="pickup"?"سفري":l==="delivery"?"توصيل":l==="car_pickup"||l==="car-pickup"?"استلام بالسيارة":l||"محلي",x=e.carInfo?.carType||"",g=e.carInfo?.carColor||e.carColor||"",u=e.carInfo?.plateNumber||e.plateNumber||"",f=l==="car_pickup"||l==="car-pickup"?[x,g,u?`لوحة: ${u}`:""].filter(Boolean).join(" | "):void 0,v=await ie(e,m,d.paperWidth,d.feedLines??4),c=Math.max(1,Math.min(5,d.customerCopies||1)),P=Math.max(1,Math.min(5,d.kitchenCopies||1)),{getProfilesForRole:b,thermalPrintWithProfile:N}=await _(async()=>{const{getProfilesForRole:y,thermalPrintWithProfile:h}=await import("./thermal-printer-BYkqO4L7.js");return{getProfilesForRole:y,thermalPrintWithProfile:h}},__vite__mapDeps([0,1,2,3,4,5])),w=b("receipt"),A=b("kitchen");let T={success:!1,mode:"error",error:""};if(w.length>0){for(const y of w)for(let h=0;h<c;h++)h>0&&await new Promise(S=>setTimeout(S,1200)),T=await N(v,y);T.success=!0}else{T=await i(v,"",d.paperWidth);for(let y=1;y<c&&T.success;y++)await new Promise(h=>setTimeout(h,1200)),T=await i(v,"",d.paperWidth)}if(T.success||w.length>0){if(d.autoKitchenCopy||A.length>0){const y=await p({orderNumber:e.orderNumber,tableNumber:e.tableNumber,orderType:m,cashierName:e.employeeName||"—",items:e.items.map(h=>({name:h.coffeeItem.nameAr,nameEn:h.coffeeItem.nameEn||"",qty:h.quantity,addons:[...E(h)?[`الحجم: ${E(h)}`]:[],...k(h).map(S=>S.nameAr)]})),notes:[f,e.notes].filter(Boolean).join(" | ")||void 0,paperWidth:d.paperWidth});if(await new Promise(h=>setTimeout(h,1200)),A.length>0)for(const h of A)for(let S=0;S<P;S++)S>0&&await new Promise(oe=>setTimeout(oe,1200)),await N(y,h);else if(d.autoKitchenCopy)for(let h=0;h<P;h++)h>0&&await new Promise(S=>setTimeout(S,1400)),await i(y,"",d.paperWidth)}return}const z=T.error||"فشلت الطباعة الحرارية";console.error("[PrintTaxInvoice] Hardware print failed — mode:",d.mode,"— error:",z),typeof window<"u"&&window.__qiroxPrintError!==void 0?window.__qiroxPrintError(z):window.dispatchEvent(new CustomEvent("qirox:print-error",{detail:{error:z,mode:d.mode}}));return}}catch(r){if(console.warn("[PrintTaxInvoice] Thermal print error:",r),window.dispatchEvent(new CustomEvent("qirox:print-error",{detail:{error:r?.message||"فشل الاتصال بالطابعة — تحقق من إعدادات الطابعة الحرارية",mode:"thermal"}})),B)return}W(e.orderNumber);const o=await G(e),s=J(e),a=r=>V(r,"80mm",!0);if(n){if(B){window.dispatchEvent(new CustomEvent("qirox:print-error",{detail:{error:"يرجى ضبط الطابعة الحرارية في إعدادات الطباعة",mode:"browser"}}));return}const{loadPrinterSettings:r}=await _(async()=>{const{loadPrinterSettings:l}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:l}},__vite__mapDeps([0,1,2,3,4,5])),p=r(),i=Math.max(1,Math.min(5,p.customerCopies||1)),d=p.autoKitchenCopy?Math.max(1,Math.min(5,p.kitchenCopies||1)):0;for(let l=0;l<i;l++)l>0&&await new Promise(m=>setTimeout(m,150)),await a(o);for(let l=0;l<d;l++)await new Promise(m=>setTimeout(m,150)),await a(s)}else await a(o),await new Promise(r=>setTimeout(r,300)),await a(s)}async function ke(e){const t=String(e.orderNumber).replace(/\D/g,"")||String(e.orderNumber),n=`${window.location.origin}/track/${t}`;let o="";try{o=(await L.toString(n,{type:"svg",width:100,margin:1,errorCorrectionLevel:"M"})).replace(/<\?xml[^?]*\?>/g,"").replace(/width="\d+"/,'width="100"').replace(/height="\d+"/,'height="100"')}catch(i){console.error("Error generating order tracking QR:",i)}const{date:s,time:a}=O(e.date),r=e.deliveryTypeAr||(e.deliveryType==="dine-in"?"في الكافيه":e.deliveryType==="delivery"?"توصيل":"استلام"),p=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>إيصال استلام - ${e.orderNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; background: #fff; color: #000; direction: rtl; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .receipt { max-width: 80mm; margin: 0 auto; padding: 16px; }
    .header { text-align: center; border-bottom: 3px solid #b45309; padding-bottom: 16px; margin-bottom: 16px; }
    .company-name { font-size: 28px; font-weight: 700; color: #b45309; }
    .order-badge { display: inline-block; background: #fef3c7; border: 2px solid #b45309; padding: 12px 24px; border-radius: 12px; margin: 16px 0; }
    .order-number { font-size: 32px; font-weight: 700; color: #b45309; }
    .order-type { display: inline-block; background: ${e.deliveryType==="dine-in"?"#8b5cf6":e.deliveryType==="delivery"?"#10b981":"#3b82f6"}; color: white; padding: 8px 16px; border-radius: 20px; font-size: 16px; font-weight: 600; margin-top: 8px; }
    .section { margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px dashed #ccc; }
    .info-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
    .items-section { background: #f9fafb; padding: 12px; border-radius: 8px; margin-bottom: 16px; }
    .item-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
    .item-row:last-child { border-bottom: none; }
    .item-name { font-weight: 600; }
    .item-qty { background: #000; color: #fff; padding: 2px 10px; border-radius: 12px; font-size: 14px; }
    .total-section { background: #fef3c7; padding: 16px; border-radius: 8px; text-align: center; margin-bottom: 16px; }
    .total-amount { font-size: 28px; font-weight: 700; color: #b45309; }
    .qr-section { text-align: center; padding: 16px; border: 2px dashed #b45309; border-radius: 12px; background: #fffbeb; }
    .qr-title { font-size: 14px; font-weight: 600; color: #92400e; margin-bottom: 8px; }
    .qr-container img { width: 120px; height: 120px; }
    .qr-note { font-size: 11px; color: #666; margin-top: 8px; }
    .footer { text-align: center; padding-top: 16px; font-size: 12px; color: #666; }
    @media print { body { margin: 0; } .no-print { display: none !important; } }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <h1 class="company-name">${D}</h1>
      <p style="color: #666; font-size: 14px;">إيصال الاستلام</p>
      <div class="order-badge">
        <div class="order-number">${W(e.orderNumber)}</div>
      </div>
      <div class="order-type">${r}</div>
    </div>

    <div class="section">
      <div class="info-row">
        <span>العميل:</span>
        <span style="font-weight: 600;">${e.customerName}</span>
      </div>
      <div class="info-row">
        <span>التاريخ:</span>
        <span>${s} - ${a}</span>
      </div>
      ${e.tableNumber?`
      <div class="info-row">
        <span>الطاولة:</span>
        <span style="font-weight: 700; font-size: 18px;">${e.tableNumber}</span>
      </div>
      `:""}
    </div>

    <div class="items-section">
      ${e.items.map(i=>{const d=k(i).map(l=>l.nameAr).join("، ");return`
        <div class="item-row" style="align-items:flex-start;">
          <div class="item-name" style="flex:1;">
            ${K(i.coffeeItem.nameAr,i.coffeeItem.nameEn)}
            ${d?`<div style="font-size:11px;color:#92400e;margin-top:2px;">+ ${d}</div>`:""}
          </div>
          <span class="item-qty">x${i.quantity}</span>
        </div>`}).join("")}
    </div>

    <div class="total-section">
      <p style="font-size: 14px; color: #92400e;">الإجمالي المدفوع</p>
      <p class="total-amount">${e.total} ر.س</p>
      <p style="font-size: 12px; color: #666; margin-top: 4px;">${e.paymentMethod}</p>
    </div>

    <div class="footer">
      <p style="font-weight: 600;">شكراً لزيارتكم</p>
      <p>نتمنى لكم تجربة ممتعة</p>
      <p style="margin-top: 8px;">@BLACK ROSE CAFE</p>
    </div>
  </div>
</body>
</html>
  `;q(p,`إيصال استلام - ${e.orderNumber}`,{paperWidth:"80mm"})}async function Ae(e){const{date:t,time:n}=O(e.date),o=e.deliveryTypeAr||(e.deliveryType==="dine-in"?"في الكافيه":e.deliveryType==="delivery"?"توصيل":"استلام"),s=$(e.total),a=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>نسخة الكاشير - ${e.orderNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; background: #fff; color: #000; direction: rtl; }
    .receipt { max-width: 80mm; margin: 0 auto; padding: 12px; }
    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 12px; }
    .title { font-size: 14px; font-weight: 700; background: #000; color: #fff; padding: 4px 12px; display: inline-block; margin-bottom: 8px; }
    .order-number { font-size: 24px; font-weight: 700; }
    .order-type { font-size: 14px; font-weight: 600; color: #666; }
    .section { margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px dashed #999; font-size: 12px; }
    .info-row { display: flex; justify-content: space-between; padding: 3px 0; }
    .items { font-size: 12px; }
    .item-row { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dotted #ccc; }
    .totals { font-size: 12px; margin-top: 12px; }
    .total-row { display: flex; justify-content: space-between; padding: 3px 0; }
    .total-grand { font-size: 16px; font-weight: 700; border-top: 2px solid #000; padding-top: 8px; margin-top: 8px; }
    .signature { margin-top: 24px; border-top: 1px solid #000; padding-top: 8px; }
    .signature-line { border-bottom: 1px solid #000; height: 30px; margin-top: 12px; }
    .footer { text-align: center; font-size: 10px; color: #666; margin-top: 12px; }
    @media print { .no-print { display: none !important; } }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <span class="title">نسخة الكاشير</span>
      <div class="order-number">${W(e.orderNumber)}</div>
      <div class="order-type">${o}</div>
    </div>

    <div class="section">
      <div class="info-row"><span>التاريخ:</span><span>${t}</span></div>
      <div class="info-row"><span>الوقت:</span><span>${n}</span></div>
      <div class="info-row"><span>الكاشير:</span><span>${e.employeeName}</span></div>
      <div class="info-row"><span>العميل:</span><span>${e.customerName}</span></div>
      <div class="info-row"><span>الجوال:</span><span>${e.customerPhone}</span></div>
      ${e.tableNumber?`<div class="info-row"><span>الطاولة:</span><span>${e.tableNumber}</span></div>`:""}
    </div>

    <div class="items">
      ${e.items.map(r=>{const p=$(r.coffeeItem.price),i=k(r).map(d=>d.nameAr).join("، ");return`
        <div class="item-row" style="align-items:flex-start;">
          <div style="flex:1;">
            ${K(r.coffeeItem.nameAr,r.coffeeItem.nameEn)}<span style="font-size:11px;color:#555;"> x${r.quantity}</span>
            ${i?`<div style="font-size:10px;color:#777;margin-top:2px;">+ ${i}</div>`:""}
          </div>
          <span style="flex-shrink:0;">${(p*r.quantity).toFixed(2)}</span>
        </div>
        `}).join("")}
    </div>

    <div class="totals">
      <div class="total-row"><span>المجموع الفرعي:</span><span>${e.subtotal} ر.س</span></div>
      ${e.discount?`<div class="total-row" style="color: green;"><span>الخصم (${e.discount.percentage}%):</span><span>-${e.discount.amount} ر.س</span></div>`:""}
      <div class="total-row total-grand"><span>الإجمالي:</span><span>${s.toFixed(2)} ر.س</span></div>
      <div class="total-row"><span>طريقة الدفع:</span><span>${e.paymentMethod}</span></div>
      ${e.splitPayment?`
      ${e.splitPayment.cash>0?`<div class="total-row" style="font-size:11px;font-weight:600;"><span>💵 نقدي:</span><span>${e.splitPayment.cash.toFixed(2)} ر.س</span></div>`:""}
      ${e.splitPayment.card>0?`<div class="total-row" style="font-size:11px;font-weight:600;"><span>💳 شبكة:</span><span>${e.splitPayment.card.toFixed(2)} ر.س</span></div>`:""}`:""}
      ${e.cashReceived&&e.cashReceived>0&&!e.splitPayment?`
      <div class="total-row" style="font-size:11px;"><span>المبلغ المستلم:</span><span>${e.cashReceived.toFixed(2)} ر.س</span></div>
      <div class="total-row" style="font-size:11px;color:#16a34a;font-weight:700;"><span>↩ الباقي:</span><span>${Math.max(0,e.cashReceived-s).toFixed(2)} ر.س</span></div>`:""}
    </div>

    <div class="signature">
      <p style="font-size: 11px;">توقيع العميل (للدفع بالبطاقة):</p>
      <div class="signature-line"></div>
    </div>

    <div class="footer">
      <p>تم الحفظ في ${n} - ${t}</p>
    </div>
  </div>
</body>
</html>
  `;q(a,`نسخة الكاشير - ${e.orderNumber}`,{paperWidth:"80mm"})}async function ze(e){try{const{loadPrinterSettings:t,buildEscPosReceipt:n,buildEscPosKitchenTicketBitmap:o,thermalPrint:s}=await _(async()=>{const{loadPrinterSettings:r,buildEscPosReceipt:p,buildEscPosKitchenTicketBitmap:i,thermalPrint:d}=await import("./thermal-printer-BYkqO4L7.js");return{loadPrinterSettings:r,buildEscPosReceipt:p,buildEscPosKitchenTicketBitmap:i,thermalPrint:d}},__vite__mapDeps([0,1,2,3,4,5])),a=t();if(a.enabled&&a.autoPrint){const{date:r,time:p}=O(e.date),i=`${r} ${p}`,d=$(e.total),l=d/(1+H),m=d-l,x=e.orderTypeName||(e.orderType==="dine_in"?"محلي":e.orderType==="takeaway"?"سفري":e.orderType==="delivery"?"توصيل":e.deliveryTypeAr||""),g=n({shopName:D,vatNumber:e.vatNumber||j,branchName:e.branchName,address:e.branchAddress,orderNumber:e.orderNumber,date:i,cashierName:e.employeeName,customerName:e.customerName!=="عميل نقدي"?e.customerName:void 0,tableNumber:e.tableNumber,orderType:x||void 0,items:e.items.map(f=>({name:f.coffeeItem.nameAr,qty:f.quantity,price:$(f.coffeeItem.price),addons:k(f).map(v=>v.nameAr)})),subtotal:l,vat:m,total:d,discount:e.invoiceDiscount?$(e.invoiceDiscount):void 0,paymentMethod:e.paymentMethod,paperWidth:a.paperWidth,feedLines:a.feedLines,arabicEncoding:a.arabicEncoding}),u=await s(g,"",a.paperWidth);if(console.log("[PrintAllReceipts] Result:",u.mode,u.success),u.mode==="webusb"||u.mode==="network"){if(u.mode==="webusb"&&a.autoKitchenCopy){await new Promise(c=>setTimeout(c,1200));const f=await o({orderNumber:e.orderNumber,tableNumber:e.tableNumber,orderType:x||void 0,cashierName:e.employeeName,items:e.items.map(c=>({name:c.coffeeItem.nameAr,qty:c.quantity,addons:k(c).map(P=>P.nameAr)})),notes:e.notes||void 0,paperWidth:a.paperWidth}),{thermalPrint:v}=await _(async()=>{const{thermalPrint:c}=await import("./thermal-printer-BYkqO4L7.js");return{thermalPrint:c}},__vite__mapDeps([0,1,2,3,4,5]));await v(f,"",a.paperWidth)}return}}}catch(t){console.error("[PrintAllReceipts] Thermal printer error, falling back:",t)}await ce(e)}async function Se(e){const t=e.items.map(o=>{const a=$(o.coffeeItem.price)*o.quantity,r=k(o).map(p=>p.nameAr).join("، ");return`
      <tr style="border-bottom: 1px solid #e5e5e5;">
        <td style="padding: 8px 4px;">
          ${K(o.coffeeItem.nameAr,o.coffeeItem.nameEn)}
          ${r?`<div style="font-size:11px;color:#666;margin-top:2px;">+ ${r}</div>`:""}
        </td>
        <td style="padding: 8px 4px; text-align: center;">${o.quantity}</td>
        <td style="padding: 8px 4px; text-align: left;">${a.toFixed(2)}</td>
      </tr>
    `}).join(""),n=`
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>إيصال - ${e.orderNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: Tahoma, Arial, 'Segoe UI', sans-serif;
      background: #fff;
      color: #000;
      direction: rtl;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    .receipt {
      max-width: 80mm;
      margin: 0 auto;
      padding: 16px;
    }
    
    .header {
      text-align: center;
      border-bottom: 2px dashed #333;
      padding-bottom: 16px;
      margin-bottom: 16px;
    }
    
    .company-name { font-size: 24px; font-weight: 700; }
    .company-name-en { font-size: 14px; color: #666; }
    .order-num-block { text-align: center; margin: 12px 0; padding: 10px; background: #f0f0f0; border-radius: 6px; border: 1.5px solid #ccc; }
    .order-num-label { font-size: 11px; color: #666; margin-bottom: 4px; }
    .order-num-value { font-size: 26px; font-weight: 700; letter-spacing: 1px; color: #000; font-family: monospace; direction: ltr; }
    
    .section {
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px dashed #ccc;
    }
    
    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
      font-size: 14px;
    }
    
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th { padding: 8px 4px; font-weight: 700; border-bottom: 2px solid #333; }
    th:first-child { text-align: right; }
    th:nth-child(2) { text-align: center; }
    th:last-child { text-align: left; }
    
    .total-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
    .total-row.grand { font-size: 18px; font-weight: 700; border-top: 2px solid #333; padding-top: 12px; }
    
    .footer { text-align: center; padding-top: 16px; border-top: 2px dashed #333; }
    
    @media print {
      body { margin: 0; padding: 0; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <h1 class="company-name">${D}</h1>
      <p class="company-name-en">${pe}</p>
      <p style="margin-top: 8px; font-size: 12px;">فاتورة مبيعات</p>
    </div>

    <div class="order-num-block">
      <div class="order-num-label">رقم الطلب</div>
      <div class="order-num-value">${W(e.orderNumber)}</div>
    </div>

    <div class="section">
      <div class="info-row">
        <span>التاريخ:</span>
        <span>${e.date}</span>
      </div>
      <div class="info-row">
        <span>العميل:</span>
        <span>${e.customerName}</span>
      </div>
      <div class="info-row">
        <span>الجوال:</span>
        <span>${e.customerPhone}</span>
      </div>
      ${e.tableNumber?`
      <div class="info-row">
        <span>الطاولة:</span>
        <span>${e.tableNumber}</span>
      </div>
      `:""}
      <div class="info-row">
        <span>الكاشير:</span>
        <span>${e.employeeName}</span>
      </div>
    </div>

    <div class="section">
      <table>
        <thead>
          <tr>
            <th>المنتج</th>
            <th>الكمية</th>
            <th>السعر</th>
          </tr>
        </thead>
        <tbody>
          ${t}
        </tbody>
      </table>
    </div>

    <div>
      <div class="total-row">
        <span>المجموع الفرعي:</span>
        <span>${e.subtotal} ريال</span>
      </div>
      ${e.discount?`
      <div class="total-row" style="color: #16a34a;">
        <span>الخصم (${e.discount.code} - ${e.discount.percentage}%):</span>
        <span>-${e.discount.amount} ريال</span>
      </div>
      `:""}
      <div class="total-row grand">
        <span>الإجمالي:</span>
        <span>${e.total} ريال</span>
      </div>
      <div class="total-row" style="margin-top: 12px;">
        <span>طريقة الدفع:</span>
        <span><strong>${e.paymentMethod}</strong></span>
      </div>
    </div>


    <div class="footer">
      <p>شكراً لزيارتكم</p>
      <p style="font-size: 12px; color: #666;">نتمنى لكم تجربة ممتعة</p>
      <p style="margin-top: 12px; font-size: 12px;">تابعونا على وسائل التواصل الاجتماعي</p>
      <p style="font-family: monospace;">@BLACK ROSE CAFE</p>
    </div>
  </div>

</body>
</html>
  `;q(n,`إيصال - ${e.orderNumber}`,{paperWidth:"80mm"})}export{J as buildEmployeeReceiptPreviewHtml,G as buildReceiptPreviewHtml,W as fmtOrderNum,be as isAndroidDevice,Ne as openReceiptPreviewWindow,he as prewarmZatcaQr,ze as printAllReceipts,Pe as printBulkEmployeeInvoices,Ae as printCashierReceipt,ke as printCustomerPickupReceipt,we as printEmployeeCard,xe as printHtmlInPage,$e as printKitchenOrder,Te as printReceiptSection,ve as printRefundThermal,ye as printShiftThermal,Se as printSimpleReceipt,de as printTaxInvoice,ce as printUnifiedReceipt};
