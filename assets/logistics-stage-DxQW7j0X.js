import{a as at,b as st,r as Z,j as $,c as lt}from"./main-D1oljtH2.js";import"./index-O8fHQnf4.js";const dt={"E-A2-01":{intro:"货柜序列失衡",compile:"分拣机构拒签",runtime:"分拣机构急停"},"E-A2-02":{intro:"仓储索引失灵",compile:"检索机构拒签",runtime:"检索机构急停"},"E-A2-03":{intro:"中央订单失序，总仓闸门封锁。",compile:"编译未通过，中央调度枢纽拒签。",runtime:"运行异常或超时，总仓机构急停。"}},ct=new Set(["runtime_error","timeout","memory_limit","output_limit"]),it=n=>n.match(/[^\x09-\x0d\x20]+/g)??[],tt=(n,A)=>n.length===A.length&&n.every((U,a)=>U===A[a]);function ft(n,A,U,a){const v=it(U),C=it(a);if(n==="E-A2-01"&&C.length>0){const k=C.slice().reverse();if(!tt(C,k)&&tt(v,k))return{state:"public_desc",status:"公开样例差异 · 货柜输出降序"};const N=[...new Set(C)];if(N.length<C.length&&tt(v,N))return{state:"public_dedup",status:"公开样例差异 · 重复货柜缺位"}}if(n==="E-A2-02"&&C.length===1&&v.length===1){const[k,...N]=it(A),D=N.slice(0,Number(k)),E=N[D.length],_=Number(C[0]);if(E!==void 0&&_>=0&&D[_]===E){if(v[0]==="-1")return{state:"public_not_found",status:"公开样例差异 · 漏检目标"};const P=/^\d+$/.test(v[0])?Number(v[0]):-1;if(P>_&&P<D.length&&D[P]===E)return{state:"public_dup_mid",status:"公开样例差异 · 返回了后续下标",laterIndex:P}}}if(n==="E-A2-03"&&C.length>=4&&C.length%2===0){if(tt(v,C.slice(0,-2)))return{state:"public_tail_dropped",status:"公开样例差异 · 漏末尾组"};if(v.length===C.length&&!tt(v,C)){const k=D=>D.filter((E,_)=>_%2===0).map((E,_)=>E+" "+D[_*2+1]),N=k(v);if(tt(N.slice().sort(),k(C).sort()))return{state:"public_unsorted",status:"公开样例差异 · 订单值未升序",groups:N}}}return{state:"public_difference",status:"公开样例差异"}}function ht(n){const A=n.settlement;if(A)return A.awarded?"首通结算：+"+A.xp+" XP · +"+A.parts+" 零件"+(A.next==="E-A3-01"?" · 下一章：A3 观测区 (E-A3-01)":""):"本关奖励已领取"}function xt(n,A,U,a=!1){const v=dt[n],C={state:"intro",status:v.intro,detail:"",count:"",ratio:0,concealPublic:!1};if(a)return{...C,state:"teaching",status:"教学演示"};if(U.state!=="result"){if(U.state==="idle")return C;const _=at(U,!1);return{...C,status:_.label,detail:U.state==="error"?U.message:_.direction}}const k=U.report;if(k.source==="trusted_fixture")return C;const N=k.caseScope==="hidden",D=k.total!==void 0&&k.passed!==void 0,E={...C,status:st(k).label,concealPublic:N,count:D?k.passed+" / "+k.total:"",ratio:k.total&&k.passed!==void 0?k.passed/k.total:0,passed:k.passed};if(k.status==="compile_error"||k.status==="compile_timeout"){const _=N?"":k.diagnostics?.split(/\r?\n/).find(P=>P.trim())||k.message||E.status;return{...E,state:"compile_error",status:v.compile,detail:_}}if(ct.has(k.status))return{...E,state:"runtime_error",status:v.runtime,detail:N?"":E.status};if(k.status==="wrong_answer"||k.status==="no_output"){if(N)return{...E,state:"hidden_fail",status:"隐藏用例未通过"};if(k.caseScope!=="public"||!k.visible)return E;const _={actual:k.visible.stdout,expected:k.visible.expected};return{...E,...ft(n,A,_.actual,_.expected),publicOutput:_}}if(k.status==="passed"){const _=!N&&k.visible?{actual:k.visible.stdout,expected:k.visible.expected}:void 0;return k.mode==="sample"?{...E,state:"sample_pass",status:"公开样例通过",publicOutput:_}:{...E,state:n==="E-A2-03"?"boss_clear":"passed",status:n==="E-A2-03"?"全部校验通过，中央物流解除封锁。":"全部校验通过",publicOutput:_,settlementText:n==="E-A2-03"?ht(k):void 0}}return E}const pt="http://www.w3.org/2000/svg";function m(n,A={}){const U=document.createElementNS(pt,n);for(const[a,v]of Object.entries(A))U.setAttribute(a,String(v));return U}function ut(n,A,U){const a=D=>U+D,v=document.createElement("template");v.innerHTML=A.replace(/\bid="([\w-]+)"/g,(D,E)=>'id="'+a(E)+'"').replace(/\bhref="#([\w-]+)"/g,(D,E)=>'href="#'+a(E)+'"').replace(/url\(#([\w-]+)\)/g,(D,E)=>"url(#"+a(E)+")");const C=v.content.firstElementChild;if(!(C instanceof SVGSVGElement))throw new Error("物流工位缺少 SVG 图层。");const k=D=>{const E=C.querySelector("#"+a(D));if(!E)throw new Error("物流工位缺少 SVG 图层："+D);return E};function N(...D){for(const E of D){const _=k(E);_.localName==="text"&&_.setAttribute("data-public-reading","");for(const P of _.querySelectorAll("text"))P.setAttribute("data-public-reading","")}}return n.replaceChildren(C),{get:k,concealText:N,paint:D=>"url(#"+a(D)+")"}}function gt({get:n,paint:A,concealText:U}){const a=[185,330,475,620,765],v=354,C=300,k=[{id:"c0",val:4,twin:"#1",neg:!1,barH:56},{id:"c1",val:1,twin:"",neg:!1,barH:28},{id:"c2",val:4,twin:"#2",neg:!1,barH:56},{id:"c3",val:-2,twin:"",neg:!0,barH:20},{id:"c4",val:0,twin:"",neg:!1,barH:14}];function N(t,o){const e=t*.86;let c="";for(let d=0;d<o;d++){const s=d/o*Math.PI*2,i=(d+.28)/o*Math.PI*2,M=(d+.52)/o*Math.PI*2,w=(d+.8)/o*Math.PI*2;c+=(d===0?"M ":"L ")+(Math.cos(s)*e).toFixed(1)+" "+(Math.sin(s)*e).toFixed(1)+" ",c+="L "+(Math.cos(i)*t).toFixed(1)+" "+(Math.sin(i)*t).toFixed(1)+" ",c+="L "+(Math.cos(M)*t).toFixed(1)+" "+(Math.sin(M)*t).toFixed(1)+" ",c+="L "+(Math.cos(w)*e).toFixed(1)+" "+(Math.sin(w)*e).toFixed(1)+" "}return c+"Z"}function D(t,o,e){const c=n(t),d=m("g",{class:"gear-rotor"});return d.appendChild(m("path",{d:N(o,e),fill:"#1b2421",stroke:"#635943","stroke-width":"2.2",opacity:"0.52"})),d.appendChild(m("circle",{cx:0,cy:0,r:o*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.4"})),d.appendChild(m("circle",{cx:0,cy:0,r:o*.22,fill:"#111a18",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),c.appendChild(d),d}const E={left:D("bgGearLeft",128,22),top:D("bgGearTop",94,18),right:D("bgGearRight",110,20)},_=n("slotBays"),P=[];a.forEach((t,o)=>{const e=m("g",{transform:`translate(${t}, ${v})`}),c=m("g",{transform:"translate(0, 2)"});c.appendChild(m("rect",{x:-48,y:-6,width:10,height:14,rx:2,fill:"#9d7948",stroke:"#edcc83","stroke-width":"1.2"})),c.appendChild(m("rect",{x:38,y:-6,width:10,height:14,rx:2,fill:"#9d7948",stroke:"#edcc83","stroke-width":"1.2"})),e.appendChild(c),e.appendChild(m("rect",{x:-24,y:28,width:48,height:22,rx:4,fill:"#121a18",stroke:"#635943","stroke-width":"1.4"}));const d=m("text",{x:0,y:43,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"12","font-weight":"700",fill:"#edcc83"});d.textContent=`[${o}]`,e.appendChild(d);const s=m("circle",{cx:0,cy:13,r:4.5,fill:"#354540",stroke:"#635943","stroke-width":"1"});e.appendChild(s),_.appendChild(e),P.push({clamp:c,led:s})});const V=n("hiddenPips"),z=[];[[902,130],[938,130],[974,130],[1010,130],[920,158],[956,158],[992,158]].forEach(([t,o])=>{const e=m("circle",{cx:t,cy:o,r:9.5,fill:"#131d1b",stroke:"#635943","stroke-width":"2"});V.appendChild(e),z.push(e)});const x=n("cratesLayer"),R={};k.forEach(t=>{const o=m("g",{id:`crate-${t.id}`,transform:`translate(${a[0]}, ${C})`}),e=m("rect",{x:-44,y:-48,width:88,height:96,rx:7,fill:t.neg?A("crateNegGrad"):A("crateBrassGrad"),stroke:t.neg?"#8ee6cd":"#edcc83","stroke-width":"2.2"});o.appendChild(e),o.appendChild(m("rect",{x:-16,y:-55,width:32,height:8,rx:3,fill:"#2a2217",stroke:"#edcc83","stroke-width":"1.4"})),[[-36,-40],[36,-40],[-36,40],[36,40]].forEach(([s,i])=>{o.appendChild(m("circle",{cx:s,cy:i,r:2.4,fill:"#21180e"}))}),o.appendChild(m("rect",{x:-34,y:-28,width:8,height:58,rx:2,fill:"#111917",stroke:"#635943","stroke-width":"1"})),o.appendChild(m("rect",{x:-32.5,y:30-t.barH,width:5,height:t.barH,rx:1.5,fill:t.neg?"#8ee6cd":"#edcc83"}));const c=m("text",{x:6,y:9,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"30","font-weight":"700",fill:"#f4edda"});if(c.textContent=String(t.val),o.appendChild(c),t.neg){o.appendChild(m("rect",{x:-14,y:-38,width:38,height:15,rx:3,fill:"#122a27",stroke:"#8ee6cd","stroke-width":"1.2"}));const s=m("text",{x:5,y:-27,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10","font-weight":"700",fill:"#8ee6cd"});s.textContent="NEG",o.appendChild(s)}else if(t.twin){o.appendChild(m("rect",{x:-12,y:-38,width:36,height:15,rx:3,fill:"#2c1e0f",stroke:"#edcc83","stroke-width":"1.2"}));const s=m("text",{x:6,y:-27,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10","font-weight":"700",fill:"#edcc83"});s.textContent=t.twin,o.appendChild(s)}const d=m("rect",{x:-50,y:-54,width:100,height:108,rx:10,fill:"none",stroke:"#b9f6a1","stroke-width":"2.5",opacity:"0"});o.appendChild(d),x.appendChild(o),R[t.id]={g:o,body:e,ring:d,meta:t}});function T(t){const o=k.map(s=>({...s})),e=[];let c=.45;function d(s){s.start=c,s.end=c+s.dur,c=s.end,e.push(s)}if(t==="bubble")for(let s=0;s<o.length-1;s++)for(let i=0;i<o.length-1-s;i++){const M=o[i],w=o[i+1],f=M.val>w.val;if(d({type:"compare",i,j:i+1,snapshot:o.map(l=>l.id),sortedFrom:o.length-s,label:f?`${M.val} > ${w.val} ⇄ 交换 [${i}]↔[${i+1}]`:`${M.val} ≤ ${w.val} ✓ 保持顺序`,dur:.46}),f){const l=o.map(u=>u.id);[o[i],o[i+1]]=[o[i+1],o[i]],d({type:"swap",i,j:i+1,idA:M.id,idB:w.id,before:l,after:o.map(u=>u.id),sortedFrom:o.length-s,label:`吊装交换：${M.val} ⇄ ${w.val}`,dur:.88})}}else for(let s=0;s<o.length-1;s++){let i=s;for(let M=s+1;M<o.length;M++){const w=o[M].val<o[i].val;w&&(i=M),d({type:"compare",i,j:M,snapshot:o.map(f=>f.id),sortedUntil:s,label:w?`发现更小值 ${o[M].val} (位于 [${M}])`:`扫描 [${M}]=${o[M].val} · 当前最小 ${o[i].val}`,dur:.42})}if(i!==s){const M=o.map(l=>l.id),w=o[s],f=o[i];[o[s],o[i]]=[o[i],o[s]],d({type:"swap",i:s,j:i,idA:w.id,idB:f.id,before:M,after:o.map(l=>l.id),sortedUntil:s,label:`选择归位：${f.val} → 槽位 [${s}]`,dur:.92})}}return d({type:"done",snapshot:o.map(s=>s.id),label:"升序完成：-2  0  1  4  4 ✓",dur:.95}),{steps:e,totalDuration:c}}const B={bubble:T("bubble"),selection:T("selection")};function p(t){const o=Math.max(0,Math.min(1,t));return o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2}function H(t){const o=Math.max(0,Math.min(1,t));return 1-Math.pow(1-o,3)}U("slotBays","cratesLayer");const r={shakeGroup:n("shakeGroup"),conduitLeftFill:n("conduitLeftFill"),conduitRightFill:n("conduitRightFill"),conduitBottomFill:n("conduitBottomFill"),dockGlow:n("dockGlow"),gaugeText:n("gaugeText"),gaugeLedL:n("gaugeLedL"),gaugeLedR:n("gaugeLedR"),craneA:n("craneA"),craneARod:n("craneARod"),craneARodHi:n("craneARodHi"),craneAJaw:n("craneAJaw"),craneB:n("craneB"),craneBRod:n("craneBRod"),craneBRodHi:n("craneBRodHi"),craneBJaw:n("craneBJaw"),missingSlotGhost:n("missingSlotGhost"),descScanner:n("descScanner"),descScanLine:n("descScanLine"),descSlopeLine:n("descSlopeLine"),descCaliperBox:n("descCaliperBox"),steamLayer:n("steamLayer"),runtimeWarning:n("runtimeWarning"),warnBeaconL:n("warnBeaconL"),warnBeaconR:n("warnBeaconR"),diagPlaque:n("diagPlaque"),diagBg:n("diagBg"),diagTitle:n("diagTitle"),diagDetail:n("diagDetail"),compileOverlay:n("compileOverlay"),compileCard:n("compileCard"),compileScanLine:n("compileScanLine"),compileCaret:n("compileCaret"),compileStamp:n("compileStamp"),compileDiagnostic:n("compileDiagnostic"),hiddenTowerSub:n("hiddenTowerSub"),hiddenShutter:n("hiddenShutter"),hiddenShutterText:n("hiddenShutterText"),signalWire:n("signalWire"),publicGateGlow:n("publicGateGlow"),publicGateLabel:n("publicGateLabel"),pubDoorL:n("pubDoorL"),pubDoorR:n("pubDoorR")};function S(t,o,e){const c=t==="A"?r.craneA:r.craneB,d=t==="A"?r.craneARod:r.craneBRod,s=t==="A"?r.craneARodHi:r.craneBRodHi,i=t==="A"?r.craneAJaw:r.craneBJaw;c.setAttribute("transform",`translate(${o.toFixed(1)}, 118)`),d.setAttribute("y2",e.toFixed(1)),s.setAttribute("y2",e.toFixed(1)),i.setAttribute("transform",`translate(0, ${e.toFixed(1)})`)}function Y(t,o,e,c="default",d=1,s=0){const i=R[t];i.g.setAttribute("transform",`translate(${o.toFixed(1)}, ${e.toFixed(1)})`),i.g.setAttribute("opacity",String(d)),i.ring.setAttribute("opacity",String(s)),c==="pass"?(i.body.setAttribute("fill",A("cratePassGrad")),i.body.setAttribute("stroke","#b4efa3")):c==="err"?(i.body.setAttribute("fill",A("crateErrGrad")),i.body.setAttribute("stroke","#fb9873")):(i.body.setAttribute("fill",i.meta.neg?A("crateNegGrad"):A("crateBrassGrad")),i.body.setAttribute("stroke",i.meta.neg?"#8ee6cd":"#edcc83"))}function J(t){r.steamLayer.innerHTML="",t.forEach(({x:o,y:e,r:c,o:d,tint:s})=>{d<=.02||r.steamLayer.appendChild(m("circle",{cx:o.toFixed(1),cy:e.toFixed(1),r:c.toFixed(1),fill:s||"#dcece8",opacity:d.toFixed(2)}))})}function b(t){const o=Math.max(0,Math.min(1,t)),e=o*404;r.conduitLeftFill.setAttribute("y",(432-e).toFixed(1)),r.conduitLeftFill.setAttribute("height",e.toFixed(1)),r.conduitRightFill.setAttribute("y",(432-e).toFixed(1)),r.conduitRightFill.setAttribute("height",e.toFixed(1)),r.conduitBottomFill.setAttribute("width",(o*1036).toFixed(1)),r.dockGlow.setAttribute("opacity",(.12+o*.34).toFixed(2))}function g(t,o,e){const c=Math.max(0,Math.min(1,t)),d=c*56;r.pubDoorL.setAttribute("x",(888-d).toFixed(1)),r.pubDoorL.setAttribute("width",Math.max(12,68-d).toFixed(1)),r.pubDoorR.setAttribute("x",(956+d).toFixed(1)),r.pubDoorR.setAttribute("width",Math.max(12,68-d).toFixed(1)),r.publicGateGlow.setAttribute("opacity",(c*.24).toFixed(2)),r.publicGateLabel.textContent=o,r.publicGateLabel.setAttribute("fill",e)}function h(t,o,e="err"){r.diagPlaque.setAttribute("opacity","1");const c=e==="pass"?"#b4efa3":e==="gold"?"#edcc83":"#fb9873";r.diagBg.setAttribute("stroke",c),r.diagTitle.setAttribute("fill",c),r.diagTitle.textContent=t,r.diagDetail.textContent=o}function I(){r.shakeGroup.setAttribute("transform","translate(0,0)"),r.missingSlotGhost.setAttribute("opacity","0"),r.descScanner.setAttribute("opacity","0"),r.runtimeWarning.setAttribute("opacity","0"),r.diagPlaque.setAttribute("opacity","0"),r.compileOverlay.setAttribute("opacity","0"),r.steamLayer.innerHTML="",r.signalWire.setAttribute("stroke-dashoffset","165"),r.signalWire.setAttribute("stroke","#8ee6cd"),r.hiddenTowerSub.textContent="隐藏校验待命",r.hiddenTowerSub.setAttribute("fill","#8fa69f"),r.hiddenShutter.setAttribute("fill","#233029"),r.hiddenShutter.setAttribute("stroke","#635943"),r.hiddenShutterText.textContent="SEALED",r.hiddenShutterText.setAttribute("fill","#9cb2ab"),g(0,"LOCKED","#635943"),b(0),P.forEach(t=>{t.clamp.setAttribute("transform","translate(0, 2)"),t.led.setAttribute("fill","#354540")}),z.forEach(t=>{t.setAttribute("fill","#131d1b"),t.setAttribute("stroke","#635943")})}function L(t,o,e,c,d){const s=e.state,i=d?o:t;I();let M=0;if(d?M=0:s==="compile_error"?i>=.42&&i<=.6&&(M=Math.sin((i-.42)/.18*Math.PI)*2):s==="runtime_error"?M=Math.min(i,.55)*14:M=i*11,E.left.setAttribute("transform",`rotate(${M.toFixed(2)})`),E.top.setAttribute("transform",`rotate(${(-M*1.25).toFixed(2)})`),E.right.setAttribute("transform",`rotate(${(M*.9).toFixed(2)})`),s==="intro"||s==="public_difference"){k.forEach((w,f)=>Y(w.id,a[f],C)),S("A",a[0],34),S("B",a[1],34),r.gaugeText.textContent=e.status,r.gaugeLedL.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#edcc83"),s==="public_difference"&&h(e.status,e.count);return}if(s==="teaching"){const w=B[c],f=w.steps.find(u=>i>=u.start&&i<=u.end)||w.steps[w.steps.length-1],l=f?Math.max(0,Math.min(1,(i-f.start)/f.dur)):1;if(r.gaugeText.textContent=f?f.label:"升序完成：-2 0 1 4 4",r.gaugeLedL.setAttribute("fill","#edcc83"),r.gaugeLedR.setAttribute("fill","#8ee6cd"),i<.45){k.forEach((u,y)=>Y(u.id,a[y],C)),S("A",a[0],34),S("B",a[1],34);return}if(f.type==="compare")f.snapshot.forEach((u,y)=>{const G=f.sortedFrom!==void 0&&y>=f.sortedFrom||f.sortedUntil!==void 0&&y<f.sortedUntil;Y(u,a[y],C,G?"pass":"default"),G&&P[y].led.setAttribute("fill","#b4efa3")}),S("A",a[f.i],68),S("B",a[f.j],68),P[f.i].led.setAttribute("fill","#edcc83"),P[f.j].led.setAttribute("fill","#8ee6cd");else if(f.type==="swap"){const u=a[f.i],y=a[f.j];f.before.forEach((Q,K)=>{if(Q!==f.idA&&Q!==f.idB){const et=f.sortedFrom!==void 0&&K>=f.sortedFrom||f.sortedUntil!==void 0&&K<f.sortedUntil;Y(Q,a[K],C,et?"pass":"default"),et&&P[K].led.setAttribute("fill","#b4efa3")}});let G=u,O=C,j=y,X=C;const q=[];if(l<.28){const Q=H(l/.28);O=C-Q*98,X=C-Q*12}else if(l<.72){const Q=p((l-.28)/.44);G=u+(y-u)*Q,O=C-98,j=y+(u-y)*Q,X=C-12}else{const Q=H((l-.72)/.28);if(G=y,O=C-98+Q*98,j=u,X=C-12+Q*12,Q>.65){const K=(Q-.65)/.35;q.push({x:y-26-K*18,y:348-K*10,r:6+K*10,o:(1-K)*.42}),q.push({x:y+26+K*18,y:348-K*10,r:6+K*10,o:(1-K)*.42})}}Y(f.idB,j,X),Y(f.idA,G,O),S("A",G,Math.max(24,O-118-65)),S("B",j,Math.max(24,X-118-65)),J(q)}else f.snapshot.forEach((u,y)=>{const G=u==="c0"||u==="c2";Y(u,a[y],C,"pass",1,G?.75:0),P[y].clamp.setAttribute("transform","translate(0, -10)"),P[y].led.setAttribute("fill","#b4efa3")}),S("A",a[0],34),S("B",a[4],34),g(H(l),"教学预览","#b4efa3"),b(H(l)*.45);return}if(s==="compile_error"){k.forEach((u,y)=>Y(u.id,a[y],C)),S("A",a[0],26),S("B",a[1],26),r.gaugeText.textContent=e.status,r.compileDiagnostic.textContent=e.detail.slice(0,72)||"查看判题报告",r.gaugeLedL.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#fb9873"),r.compileOverlay.setAttribute("opacity",String(H(i/.2)));const w=175+H(i/.25)*50;r.compileCard.setAttribute("transform",`translate(580, ${w.toFixed(1)})`);const f=Math.max(0,Math.min(1,(i-.24)/.26)),l=-220+f*172;r.compileScanLine.setAttribute("x1",l.toFixed(1)),r.compileScanLine.setAttribute("x2",l.toFixed(1)),r.compileScanLine.setAttribute("stroke",f>=.96?"#fb9873":"#edcc83"),r.compileCaret.setAttribute("opacity",f>=.96?"1":"0"),r.compileStamp.setAttribute("opacity",i>=.72?String(H((i-.72)/.14)):"0");return}if(s==="runtime_error"){const w=H(i/.55);k.forEach((l,u)=>{u===0?Y(l.id,a[0]+w*68,C-w*54,"err"):Y(l.id,a[u],C,"err")}),S("A",a[0]+w*68,56),S("B",a[2],42),P.forEach(l=>{l.clamp.setAttribute("transform","translate(0, -10)"),l.led.setAttribute("fill","#fb9873")});const f=d?1:.55+.45*Math.sin(i*18);if(r.runtimeWarning.setAttribute("opacity",f.toFixed(2)),r.gaugeText.textContent=e.status,r.gaugeLedL.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#fb9873"),i>=.5){const l=Math.min(1,(i-.5)/.85);J([{x:108+l*45,y:120-l*20,r:10+l*20,o:(1-l)*.5,tint:"#fb9873"},{x:848-l*45,y:120-l*20,r:10+l*20,o:(1-l)*.5,tint:"#fb9873"}]),h(e.status,e.detail||e.count,"err")}return}if(s==="public_desc"){const w=["c0","c2","c1","c4","c3"],f=p(i/.9);if(w.forEach((l,u)=>{const y=k.findIndex(j=>j.id===l),G=a[y]+(a[u]-a[y])*f,O=C-Math.sin(f*Math.PI)*(u%2===0?42:0);Y(l,G,O,i>1.55?"err":"default")}),S("A",a[0],34),S("B",a[4],34),i>=.95){r.descScanner.setAttribute("opacity","1");const l=Math.min(1,(i-.95)/.65),u=185+l*580;r.descScanLine.setAttribute("x1",u.toFixed(1)),r.descScanLine.setAttribute("x2",u.toFixed(1)),r.descSlopeLine.setAttribute("opacity",l>.7?"1":"0"),r.descCaliperBox.setAttribute("opacity",l>=.95?"1":"0")}i>=1.55?(P.forEach(l=>l.led.setAttribute("fill","#fb9873")),r.gaugeText.textContent="排序方向反转 · 应为升序",r.gaugeLedL.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#fb9873"),h("公开样例差异 · 排序方向反转（应为升序）",e.count,"err")):r.gaugeText.textContent="正在校验公开序列坡度...";return}if(s==="public_dedup"){const w=["c3","c4","c1","c0"],f=p(i/.95);w.forEach((l,u)=>{const y=k.findIndex(O=>O.id===l),G=a[y]+(a[u]-a[y])*f;Y(l,G,C,i>1.1?"pass":"default")}),Y("c2",a[2],C-f*70,"err",Math.max(0,1-f*1.4)),S("A",a[4],42),S("B",a[3],34),i>=1.05?(r.missingSlotGhost.setAttribute("opacity",String(H((i-1.05)/.3))),P.forEach((l,u)=>l.led.setAttribute("fill",u===4?"#fb9873":"#b4efa3")),r.gaugeText.textContent="缺位 [4]：重复编号 4 被丢弃",r.gaugeLedL.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#fb9873"),h("缺位 [4]：重复编号 4 被丢弃（排序不得去重）",e.count,"err")):r.gaugeText.textContent="正在核对货柜总数（期望 5 只）...";return}if(s==="hidden_fail"){r.gaugeText.textContent=e.status;const w=["c3","c4","c1","c0","c2"],f=p(Math.min(1,i/1.1));if(w.forEach((l,u)=>{const y=k.findIndex(j=>j.id===l),G=a[y]+(a[u]-a[y])*f,O=Math.sin(f*Math.PI)*(u%2===0?40:0);Y(l,G,C-O,i>=1.1?"pass":"default")}),S("A",a[0],34),S("B",a[4],34),i>=1.1&&(P.forEach(l=>{l.clamp.setAttribute("transform","translate(0, -10)"),l.led.setAttribute("fill","#b4efa3")}),g(H((i-1.1)/.35),"PUBLIC OK","#b4efa3"),r.gaugeLedL.setAttribute("fill","#b4efa3")),i>=1.5){const l=H((i-1.5)/.35);r.signalWire.setAttribute("stroke-dashoffset",String((1-l)*165));const u=Math.min(z.length-1,Math.max(0,(e.passed??1)-1));for(let y=0;y<u;y++)i>=1.85+y*.53/Math.max(u,2)&&(z[y].setAttribute("fill","#b4efa3"),z[y].setAttribute("stroke","#b4efa3"));i>=2.38&&(z[u].setAttribute("fill","#fb9873"),z[u].setAttribute("stroke","#fb9873"),r.signalWire.setAttribute("stroke","#fb9873"),r.hiddenTowerSub.textContent=e.count,r.hiddenTowerSub.setAttribute("fill","#fb9873"),r.hiddenShutter.setAttribute("fill","#4a2119"),r.hiddenShutter.setAttribute("stroke","#fb9873"),r.hiddenShutterText.textContent="HALTED",r.hiddenShutterText.setAttribute("fill","#fb9873"),r.gaugeLedR.setAttribute("fill","#fb9873"),h(e.status,e.count,"err"))}return}if(s==="passed"||s==="sample_pass"){const w=["c3","c4","c1","c0","c2"],f=p(Math.min(1,i/.95)),l=i>=.95;if(w.forEach((u,y)=>{const G=k.findIndex(Q=>Q.id===u),O=a[G]+(a[y]-a[G])*f,j=Math.sin(f*Math.PI)*(y%2===0?44:0),q=l&&(u==="c0"||u==="c2")?H((i-.95)/.35):0;Y(u,O,C-j,l?"pass":"default",1,q)}),S("A",a[0],34),S("B",a[4],34),l){if(!d&&i>=.95&&i<=1.15){const G=Math.sin((i-.95)/.2*Math.PI)*3;r.shakeGroup.setAttribute("transform",`translate(0, ${G.toFixed(1)})`)}if(i>=.95&&i<=1.55){const G=(i-.95)/.6;J([{x:130-G*34,y:356-G*16,r:8+G*14,o:(1-G)*.45},{x:820+G*34,y:356-G*16,r:8+G*14,o:(1-G)*.45}])}P.forEach(G=>{G.clamp.setAttribute("transform","translate(0, -10)"),G.led.setAttribute("fill","#b4efa3")});const u=s==="sample_pass";if(g(H((i-.95)/.4),u?"PUBLIC OK":"DISPATCHED","#b4efa3"),u){r.gaugeText.textContent=e.status,r.gaugeLedL.setAttribute("fill","#b4efa3");return}const y=H((i-1.05)/.3);r.signalWire.setAttribute("stroke-dashoffset",String((1-y)*165)),z.forEach((G,O)=>{i>=1.25+O*.08&&(G.setAttribute("fill","#b4efa3"),G.setAttribute("stroke","#b9f6a1"))}),i>=1.8&&(r.hiddenTowerSub.textContent=e.count,r.hiddenTowerSub.setAttribute("fill","#b4efa3"),r.hiddenShutter.setAttribute("fill","#1c3b2f"),r.hiddenShutter.setAttribute("stroke","#b4efa3"),r.hiddenShutterText.textContent="CLEARED",r.hiddenShutterText.setAttribute("fill","#b9f6a1"),b(H((i-1.75)/.75)),r.gaugeText.textContent="全部校验通过 · 物流轨道恢复供电",r.gaugeLedL.setAttribute("fill","#b4efa3"),r.gaugeLedR.setAttribute("fill","#8ee6cd"),h("货柜分拣与总闸调度恢复",e.count,"pass"))}else r.gaugeText.textContent="正在执行升序分拣..."}}function F(t,o){return t==="intro"||t==="public_difference"?0:t==="teaching"?B[o].totalDuration:t==="compile_error"?1.15:t==="runtime_error"?1.8:t==="public_desc"?2.2:t==="public_dedup"?2.1:t==="hidden_fail"?3.2:t==="sample_pass"?1.45:2.6}return{draw:L,duration:F}}function bt({get:n,paint:A,concealText:U}){const a=[205,355,505,655,805,955],v=[{idx:0,val:1,dup:""},{idx:1,val:2,dup:"#1"},{idx:2,val:2,dup:"#2"},{idx:3,val:2,dup:"#3"},{idx:4,val:4,dup:""},{idx:5,val:9,dup:""}];function C(b,g){const h=b*.86;let I="";for(let L=0;L<g;L++){const F=L/g*Math.PI*2,t=(L+.28)/g*Math.PI*2,o=(L+.52)/g*Math.PI*2,e=(L+.8)/g*Math.PI*2;I+=(L===0?"M ":"L ")+(Math.cos(F)*h).toFixed(1)+" "+(Math.sin(F)*h).toFixed(1)+" ",I+="L "+(Math.cos(t)*b).toFixed(1)+" "+(Math.sin(t)*b).toFixed(1)+" ",I+="L "+(Math.cos(o)*b).toFixed(1)+" "+(Math.sin(o)*b).toFixed(1)+" ",I+="L "+(Math.cos(e)*h).toFixed(1)+" "+(Math.sin(e)*h).toFixed(1)+" "}return I+"Z"}function k(b,g,h){const I=n(b),L=m("g");return L.appendChild(m("path",{d:C(g,h),fill:"#17211e",stroke:"#635943","stroke-width":"2",opacity:"0.52"})),L.appendChild(m("circle",{cx:0,cy:0,r:g*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.38"})),L.appendChild(m("circle",{cx:0,cy:0,r:g*.22,fill:"#0b1210",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),I.appendChild(L),L}const N=k("bgGearLeft",124,22),D=k("bgGearRight",124,22),E=n("rackTicks");for(let b=140;b<=1020;b+=15){const g=(b-140)%75===0;E.appendChild(m("line",{x1:b,y1:88,x2:b,y2:g?97:93,stroke:g?"#edcc83":"#635943","stroke-width":g?"1.5":"1"}))}const _=n("layerVaults"),P=[];v.forEach(b=>{const g=a[b.idx],h=m("g",{transform:`translate(${g}, 267)`}),I=m("rect",{x:-16,y:61,width:32,height:18,rx:3,fill:"#4a371f",stroke:"#9d7948","stroke-width":"1.6"});h.appendChild(I);const L=m("g",{transform:"translate(0, 0)"}),F=m("g",{opacity:"0"});F.appendChild(m("rect",{x:-66,y:-16,width:10,height:32,rx:2,fill:"#9d7948",stroke:"#b4efa3","stroke-width":"1.5"})),F.appendChild(m("rect",{x:56,y:-16,width:10,height:32,rx:2,fill:"#9d7948",stroke:"#b4efa3","stroke-width":"1.5"})),L.appendChild(F);const t=m("rect",{x:-60,y:-61,width:120,height:122,rx:8,fill:A("vaultBronzeGrad"),stroke:"#9d7948","stroke-width":"2.2"});L.appendChild(t),L.appendChild(m("rect",{x:-26,y:-56,width:52,height:20,rx:4,fill:"#101917",stroke:"#635943","stroke-width":"1.3"}));const o=m("text",{x:0,y:-42,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"12","font-weight":"700",fill:"#edcc83"});o.textContent=`[${b.idx}]`,L.appendChild(o),[[-52,-53],[52,-53],[-52,53],[52,53]].forEach(([s,i])=>{L.appendChild(m("circle",{cx:s,cy:i,r:2.3,fill:"#101917",stroke:"#635943","stroke-width":"0.8"}))});const e=m("text",{x:0,y:16,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"38","font-weight":"700",fill:"#f4edda"});if(e.textContent=String(b.val),L.appendChild(e),b.dup){L.appendChild(m("rect",{x:20,y:-28,width:32,height:16,rx:3,fill:"#2c2012",stroke:"#edcc83","stroke-width":"1.2"}));const s=m("text",{x:36,y:-16,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10.5","font-weight":"700",fill:"#edcc83"});s.textContent=b.dup,L.appendChild(s)}const c=m("rect",{x:-44,y:44,width:88,height:7,rx:3,fill:"#233029",stroke:"#635943","stroke-width":"1"});L.appendChild(c);const d=m("rect",{x:-58,y:-32,width:116,height:72,rx:4,fill:"#0b1210",opacity:"0"});L.appendChild(d),h.appendChild(L),_.appendChild(h),P.push({liftGroup:L,frame:t,led:c,shutter:d,clamps:F})});const V=(b,g,h)=>b+(g-b)*Math.max(0,Math.min(1,h)),z=b=>1-Math.pow(1-Math.max(0,Math.min(1,b)),3),W=b=>{const g=Math.max(0,Math.min(1,b));return g<.5?2*g*g:1-Math.pow(-2*g+2,2)/2};U("layerVaults","jawLText","jawRText","scannerPillText","outRegText");const x={shakeGroup:n("shakeGroup"),topBannerBg:n("topBannerBg"),topBannerText:n("topBannerText"),conduitLeftFill:n("conduitLeftFill"),conduitRightFill:n("conduitRightFill"),floorPipeLeft:n("floorPipeLeft"),floorPipeRight:n("floorPipeRight"),rangeSpanBar:n("rangeSpanBar"),jawL:n("jawL"),jawLText:n("jawLText"),jawR:n("jawR"),jawRText:n("jawRText"),scannerHead:n("scannerHead"),scannerIris:n("scannerIris"),scanCone:n("scanCone"),scannerPillText:n("scannerPillText"),diagMainText:n("diagMainText"),diagSubText:n("diagSubText"),outRegText:n("outRegText"),caseBarFill:n("caseBarFill"),caseProgressText:n("caseProgressText"),steamLayer:n("steamLayer"),diffCaliperDup:n("diffCaliperDup"),dupCaliperPath:n("dupCaliperPath"),dupCaliperTip:n("dupCaliperTip"),dupCaliperFrame:n("dupCaliperFrame"),dupCaliperText:n("dupCaliperText"),diffBeamMiss:n("diffBeamMiss"),runtimeGauge:n("runtimeGauge"),hiddenBulkhead:n("hiddenBulkhead"),hiddenMeterFill:n("hiddenMeterFill"),hiddenMeterLabel:n("hiddenMeterLabel"),compileOverlay:n("compileOverlay"),compileCard:n("compileCard"),compileScanLine:n("compileScanLine"),compileCaret:n("compileCaret"),compileStamp:n("compileStamp"),compileDiagnostic:n("compileDiagnostic")};function R(b,g,h,I,L="#8ee6cd",F=.28){x.jawL.setAttribute("transform",`translate(${b.toFixed(1)}, 94)`),x.jawR.setAttribute("transform",`translate(${g.toFixed(1)}, 94)`),x.jawLText.textContent=h,x.jawRText.textContent=I;const t=Math.min(b,g),o=Math.max(0,g-b);x.rangeSpanBar.setAttribute("x",t.toFixed(1)),x.rangeSpanBar.setAttribute("width",o.toFixed(1)),x.rangeSpanBar.setAttribute("fill",L),x.rangeSpanBar.setAttribute("opacity",String(F))}function T(b,g,h=A("scanConeGrad"),I=.85,L=0){x.scannerHead.setAttribute("transform",`translate(${b.toFixed(1)}, 138)`),x.scannerPillText.textContent=g,x.scanCone.setAttribute("fill",h),x.scanCone.setAttribute("opacity",String(I)),x.scannerIris.setAttribute("transform",`rotate(${L.toFixed(1)})`)}function B(b,g={}){const h=P[b],I=g.lift||0;h.liftGroup.setAttribute("transform",`translate(0, ${I.toFixed(1)})`),h.shutter.setAttribute("opacity",String(g.dim||0)),h.clamps.setAttribute("opacity",String(g.clamps||0)),g.mode==="pass"?(h.frame.setAttribute("fill",A("vaultPassGrad")),h.frame.setAttribute("stroke","#b4efa3"),h.led.setAttribute("fill","#b4efa3")):g.mode==="err"?(h.frame.setAttribute("fill",A("vaultErrGrad")),h.frame.setAttribute("stroke","#fb9873"),h.led.setAttribute("fill","#fb9873")):g.mode==="amber"?(h.frame.setAttribute("fill",A("vaultBronzeGrad")),h.frame.setAttribute("stroke","#edcc83"),h.led.setAttribute("fill","#edcc83")):(h.frame.setAttribute("fill",A("vaultBronzeGrad")),h.frame.setAttribute("stroke","#9d7948"),h.led.setAttribute("fill","#233029"))}function p(b,g){const h=Math.max(0,Math.min(1,b)),I=Math.max(0,Math.min(1,g)),L=h*291,F=h*741;x.floorPipeLeft.setAttribute("x",(355-L).toFixed(1)),x.floorPipeLeft.setAttribute("width",L.toFixed(1)),x.floorPipeRight.setAttribute("x","355"),x.floorPipeRight.setAttribute("width",F.toFixed(1));const t=I*388;x.conduitLeftFill.setAttribute("y",(424-t).toFixed(1)),x.conduitLeftFill.setAttribute("height",t.toFixed(1)),x.conduitRightFill.setAttribute("y",(424-t).toFixed(1)),x.conduitRightFill.setAttribute("height",t.toFixed(1))}function H(b){x.steamLayer.innerHTML="",b.forEach(({x:g,y:h,r:I,o:L,fill:F})=>{L<=.02||x.steamLayer.appendChild(m("circle",{cx:g.toFixed(1),cy:h.toFixed(1),r:I.toFixed(1),fill:F||"#dcece8",opacity:L.toFixed(2)}))})}function r(b,g,h,I,L,F,t){x.diagMainText.textContent=b,x.diagSubText.textContent=g,x.outRegText.textContent=h,x.outRegText.setAttribute("fill",I),x.caseBarFill.setAttribute("width",(Math.max(0,Math.min(1,L))*140).toFixed(1)),x.caseBarFill.setAttribute("fill",F),x.caseProgressText.textContent=t}function S(){x.shakeGroup.setAttribute("transform","translate(0, 0)"),x.topBannerBg.setAttribute("stroke","#635943"),x.topBannerText.setAttribute("fill","#edcc83"),x.topBannerText.textContent="黄铜仓储检索台 · 有序序列定位系统",x.steamLayer.innerHTML="",x.diffCaliperDup.setAttribute("opacity","0"),x.diffBeamMiss.setAttribute("opacity","0"),x.runtimeGauge.setAttribute("opacity","0"),x.hiddenBulkhead.setAttribute("opacity","0"),x.hiddenBulkhead.setAttribute("transform","translate(0, -220)"),x.compileOverlay.setAttribute("opacity","0"),p(0,0);for(let b=0;b<6;b++)B(b,{})}function Y(b,g,h,I,L){const F=h.state,t=L?g:b;S();let o=0;if(L?o=0:F==="compile_error"?t>=.35&&t<=.55&&(o=Math.sin((t-.35)/.2*Math.PI)*2):F==="runtime_error"?o=Math.min(t,1.4)*16:o=t*10,N.setAttribute("transform",`rotate(${o.toFixed(2)})`),D.setAttribute("transform",`rotate(${(-o).toFixed(2)})`),F==="intro"||F==="public_difference"){R(a[0]-58,a[5]+58,"L=0","R=5","#635943",.14),T(a[2],"STANDBY",A("scanConeGrad"),0,0),r(h.status,"","输出下标 OUT: --","#edcc83",h.ratio,"#8ee6cd",h.count);return}if(F==="teaching"){if(I==="binary")if(t<.6)R(a[0]-58,a[5]+58,"L=0","R=5"),T(a[2],"MID=2",A("scanConeGrad"),z(t/.6)*.5,t*40),r("系统加电 · 初始化查找区间 [0 .. 5]","目标 k=2  |  候选 ans = -1","输出下标 OUT: ?","#edcc83",0,"#8ee6cd","教学");else if(t<2){const e=t<1.3?0:W((t-1.3)/.6),c=V(a[5]+58,a[1]+58,e);R(a[0]-58,c,"L=0",e>.5?"R=1":"R=5","#edcc83",.3),T(a[2],"MID=2",A("scanConeAmberGrad"),.9,t*65),B(2,{mode:"amber",dim:e*.62});for(let d=3;d<=5;d++)B(d,{dim:e*.68});r(e>.1?"命中 [2]=2#2，但继续向左收紧 R = mid - 1 = 1":"扫描 [2]：a[2] = 2 == k，记录候选 ans = 2","候选 ans = 2  |  为寻找首次出现，必须排除右侧 [2..5]","输出下标 OUT: ?","#edcc83",.33,"#edcc83","步骤 1/3")}else if(t<3.3){const e=W((t-2)/.35),c=t<2.65?0:W((t-2.65)/.55),d=V(a[0]-58,a[1]-58,c);R(d,a[1]+58,c>.5?"L=1":"L=0","R=1","#8ee6cd",.32),T(V(a[2],a[0],e),"MID=0",A("scanConeGrad"),.85,t*65),B(0,{mode:c<.3?"amber":"default",dim:c*.68});for(let s=2;s<=5;s++)B(s,{dim:.68});r(c>.1?"a[0]=1 < 2，推进左界 L = mid + 1 = 1":"扫描 [0]：a[0] = 1 < 2，目标在右侧","候选 ans = 2  |  排除左侧 [0]","输出下标 OUT: ?","#edcc83",.66,"#8ee6cd","步骤 2/3")}else if(t<4.5){const e=W((t-3.3)/.35),c=t<3.9?0:W((t-3.9)/.5),d=V(a[1]+58,a[0]+58,c);R(a[1]-58,d,"L=1",c>.5?"R=0":"R=1","#b4efa3",.35),T(V(a[0],a[1],e),"MID=1",A("scanConeGrad"),.9,t*65),B(0,{dim:.68}),B(1,{mode:"pass"});for(let s=2;s<=5;s++)B(s,{dim:.68});r(c>.1?"更新 ans = 1，R = 0（L > R 退出循环）":"扫描 [1]：a[1] = 2#1 == k，更新更早候选 ans = 1","候选 ans = 1  |  已锁定首次出现位置","输出下标 OUT: 1","#b4efa3",.9,"#b4efa3","步骤 3/3")}else{const e=z((t-4.5)/.55);R(a[1]-58,a[1]+58,"L=1","R=0","#b4efa3",.25),T(a[1],"LOCK [1]",A("scanConeGrad"),.5,0),B(0,{dim:.68}),B(1,{mode:"pass",lift:-12*e,clamps:e});for(let c=2;c<=5;c++)B(c,{dim:.68});p(e*.7,e*.28),r("二分下界检索完成 · 锁定首次出现下标 [1]","最终结果 ans = 1（2#1） |  区间收束完成","输出下标 OUT: 1","#b4efa3",1,"#b4efa3","教学完成")}else if(t<1.3){const e=z(t/.5);R(a[0]-58,a[5]+58,"i=0","n-1=5","#8ee6cd",.2),T(a[0],"SCAN=0",A("scanConeGrad"),.85,t*55),B(0,{mode:t>.7?"default":"amber",dim:t>.7?z((t-.7)/.4)*.68:0}),r("顺序扫描 [0]：a[0] = 1 ≠ 2，继续右移","线性遍历 · 尚未命中目标 k=2","输出下标 OUT: ?","#edcc83",.3*e,"#8ee6cd","扫描 [0]")}else if(t<2.6){const e=W((t-1.3)/.45);R(a[1]-58,a[5]+58,"i=1","n-1=5","#b4efa3",.24),T(V(a[0],a[1],e),"SCAN=1",A("scanConeGrad"),.9,t*55),B(0,{dim:.68}),B(1,{mode:e>.8?"pass":"default"}),r("命中 [1]：a[1] = 2#1 == k，立即 break 早停！","右侧 [2..5] 无需再查，天然保证首次出现","输出下标 OUT: 1","#b4efa3",.8,"#b4efa3","命中早停")}else{const e=z((t-2.6)/.55);R(a[1]-58,a[1]+58,"i=1","STOP","#b4efa3",.25),T(a[1],"LOCK [1]",A("scanConeGrad"),.5,0),B(0,{dim:.68}),B(1,{mode:"pass",lift:-12*e,clamps:e}),p(e*.65,e*.22),r("顺序查找首次早停完成 · 锁定下标 [1]","右侧 [2..5] 保持静默未触碰","输出下标 OUT: 1","#b4efa3",1,"#b4efa3","教学完成")}return}if(F==="compile_error"){R(a[0]-58,a[5]+58,"L=0","R=5","#635943",.14),T(a[2],"STANDBY",A("scanConeGrad"),0,0);const e=h.detail.slice(0,72)||"查看判题报告";x.compileDiagnostic.textContent=e,r(h.status,"引擎未点火","输出下标 OUT: --","#fb9873",h.ratio,"#fb9873",h.count),x.compileOverlay.setAttribute("opacity",String(z(t/.2)));const c=178+z(t/.26)*46;x.compileCard.setAttribute("transform",`translate(580, ${c.toFixed(1)})`);const d=Math.max(0,Math.min(1,(t-.24)/.26)),s=-228+d*212;x.compileScanLine.setAttribute("x1",s.toFixed(1)),x.compileScanLine.setAttribute("x2",s.toFixed(1)),x.compileScanLine.setAttribute("stroke",d>=.95?"#fb9873":"#edcc83"),x.compileCaret.setAttribute("opacity",d>=.95?"1":"0"),x.compileStamp.setAttribute("opacity",t>=.72?String(z((t-.72)/.14)):"0");return}if(F==="runtime_error"){const e=L?0:Math.sin(t*28)*(t<1.5?7:0);R(a[1]-58,a[2]+58,"BRAKE","BRAKE","#fb9873",.42),T(a[1]+e,"HALT",A("scanConeRustGrad"),.9,t*240),B(0,{dim:.65}),B(1,{mode:"err"}),B(2,{mode:"err"});for(let c=3;c<=5;c++)B(c,{dim:.65});if(!L&&t>=1.2&&t<=1.65){const c=(Math.sin(t*75)*4.5).toFixed(1),d=(Math.cos(t*62)*2.5).toFixed(1);x.shakeGroup.setAttribute("transform",`translate(${c}, ${d})`)}if(t>=1.35){const c=Math.min(1,(t-1.35)/.9);H([{x:84+c*46,y:332-c*28,r:9+c*18,o:(1-c)*.52,fill:"#fb9873"},{x:1076-c*46,y:332-c*28,r:9+c*18,o:(1-c)*.52,fill:"#fb9873"}]),x.runtimeGauge.setAttribute("opacity",String(z((t-1.35)/.25)))}r(h.status,h.detail,"输出下标 OUT: ERR","#fb9873",h.ratio,"#d94f4f",h.count);return}if(F==="public_dup_mid"){const e=t>=1.45,c=h.laterIndex,d=a[c],s=a[1],i=(s+d)/2;if(R(a[0]-58,a[5]+58,"L=0","R=5",e?"#fb9873":"#edcc83",.28),T(d,e?"STOP ["+c+"]":"OUT="+c,A(e?"scanConeRustGrad":"scanConeAmberGrad"),.9,e?0:t*65),B(c,{mode:e?"err":"amber",lift:e?-5:0}),e){const M=z((t-1.45)/.35);B(1,{mode:"pass"}),x.dupCaliperPath.setAttribute("d","M "+s+" 198 L "+s+" 178 L "+d+" 178 L "+d+" 198"),x.dupCaliperTip.setAttribute("transform","translate("+(d-a[2])+", 0)"),x.dupCaliperFrame.setAttribute("x",String(i-155)),x.dupCaliperText.setAttribute("x",String(i)),x.dupCaliperText.textContent="左侧 [1] 存在更早目标（实际 "+c+" ≠ 期望 1）",x.diffCaliperDup.setAttribute("opacity",String(M)),r(h.status,"左侧 [1] 存在更早目标","输出下标 OUT: "+c,"#fb9873",h.ratio,"#fb9873",h.count)}else r("正在核对公开输出下标","","输出下标 OUT: "+c,"#edcc83",0,"#edcc83",h.count);return}if(F==="public_not_found"){const e=W(Math.min(1,t/1.35)),c=V(a[0]-58,a[4]-58,e),d=V(a[5]+58,a[3]+58,e),s=t>=1.5;R(c,d,e>.7?"L=4":"L=0",e>.7?"R=3":"R=5","#fb9873",.32),T(V(a[2],a[4],e),s?"MISS (-1)":"MID=4",A("scanConeRustGrad"),.85,s?0:t*70);for(let i=0;i<6;i++)i===1&&s?B(1,{mode:"amber"}):B(i,{dim:e*.62});s?(x.diffBeamMiss.setAttribute("opacity",String(z((t-1.5)/.35))),r("漏检目标 · 目标 k=2 位于 [1]（实际 -1 ≠ 期望 1）","","输出下标 OUT: -1","#fb9873",h.ratio,"#fb9873",h.count)):r("正在核对公开输出下标","","输出下标 OUT: -1","#edcc83",0,"#edcc83",h.count);return}if(F==="hidden_fail"){if(t<1.6){const e=z(Math.min(1,t/.9));R(a[1]-58,a[1]+58,"L=1","R=1","#b4efa3",.32),T(a[1],"PASS [1]",A("scanConeGrad"),.8,0);for(let c=0;c<6;c++)c===1?B(1,{mode:"pass",lift:-10*e,clamps:e}):B(c,{dim:.65});r(h.status,"","","#b4efa3",0,"#b4efa3",h.count)}else{const e=z((t-1.6)/.55),c=z(Math.max(0,(t-2.15)/.85));R(a[1]-58,a[1]+58,"SEALED","SEALED","#fb9873",.25),T(a[1],"HIDDEN",A("scanConeRustGrad"),.2,0),x.hiddenBulkhead.setAttribute("opacity",String(Math.min(1,e*1.4))),x.hiddenBulkhead.setAttribute("transform",`translate(0, ${V(-220,0,e).toFixed(1)})`),x.hiddenMeterFill.setAttribute("width",(c*574*h.ratio).toFixed(1)),x.hiddenMeterLabel.textContent=h.status+" · "+h.count,r(h.status,"","","#fb9873",c*h.ratio,"#fb9873",h.count)}return}if(F==="passed"||F==="sample_pass"){const e=W(Math.min(1,t/1.1)),c=V(a[0]-58,a[1]-58,e),d=V(a[5]+58,a[1]+58,e),s=t>=1.1;R(c,d,s?"L=1":"L→1",s?"R=1":"R→1","#b4efa3",.36),T(V(a[2],a[1],e),s?"LOCK [1]":"MID→1",A("scanConeGrad"),.9,s?0:t*80);const i=s?z((t-1.1)/.45):0;for(let M=0;M<6;M++)M===1?B(1,{mode:s?"pass":"amber",lift:-12*i,clamps:i}):B(M,{dim:e*.65});if(F==="sample_pass"){r(h.status,"首次下标 [1]","输出下标 OUT: 1","#b9f6a1",i*h.ratio,"#b4efa3",h.count);return}if(s){if(!L&&t>=1.1&&t<=1.3){const l=Math.sin((t-1.1)/.2*Math.PI)*3.2;x.shakeGroup.setAttribute("transform",`translate(0, ${l.toFixed(1)})`)}const M=z((t-1.2)/.65),w=z((t-1.65)/1.1);if(p(M,w),t>=1.55&&t<=2.65){const l=(t-1.55)/1.1;H([{x:86+l*54,y:332-l*32,r:8+l*18,o:(1-l)*.55},{x:1074-l*54,y:332-l*32,r:8+l*18,o:(1-l)*.55}])}const f=z((t-1.1)/1.4)*h.ratio;x.topBannerBg.setAttribute("stroke","#b4efa3"),x.topBannerText.setAttribute("fill","#b9f6a1"),x.topBannerText.textContent="黄铜仓储检索台修复完成 · 全线恢复定位",r("全部 8 组校验通过 · 有序仓库定位恢复","首次下标 [1] (2#1) 锁紧 · 主塔双柱以太充能完毕","输出下标 OUT: 1","#b9f6a1",f,"#b4efa3",h.count)}else r("正在对齐首次出现位置 [1]","","输出下标 OUT: ?","#8ee6cd",0,"#8ee6cd",h.count)}}function J(b,g){return b==="intro"||b==="public_difference"?0:b==="teaching"?g==="binary"?5.6:3.8:b==="compile_error"?1.15:b==="runtime_error"?2.6:b==="public_dup_mid"||b==="public_not_found"?3.4:b==="hidden_fail"?3.8:b==="sample_pass"?1.55:4.2}return{draw:Y,duration:J}}function yt({get:n,paint:A,concealText:U}){const a=[132,248,364,480,596],v=[166,363,560],C=[{id:"o0",val:3,twin:"#1",rawIdx:0,sortIdx:3,chamber:2,slotInChamber:0},{id:"o1",val:1,twin:"#1",rawIdx:1,sortIdx:0,chamber:0,slotInChamber:0},{id:"o2",val:3,twin:"#2",rawIdx:2,sortIdx:4,chamber:2,slotInChamber:1},{id:"o3",val:2,twin:"",rawIdx:3,sortIdx:2,chamber:1,slotInChamber:0},{id:"o4",val:1,twin:"#2",rawIdx:4,sortIdx:1,chamber:0,slotInChamber:1}],k={intro:2.6,teaching:6.8,compile_error:1.15,runtime_error:2.2,public_tail_dropped:4.2,public_unsorted:3.8,hidden_fail:4.4,public_difference:0,sample_pass:1.8,boss_clear:6.5};function N(t,o){const e=t*.86;let c="";for(let d=0;d<o;d++){const s=d/o*Math.PI*2,i=(d+.28)/o*Math.PI*2,M=(d+.52)/o*Math.PI*2,w=(d+.8)/o*Math.PI*2;c+=(d===0?"M ":"L ")+(Math.cos(s)*e).toFixed(1)+" "+(Math.sin(s)*e).toFixed(1)+" ",c+="L "+(Math.cos(i)*t).toFixed(1)+" "+(Math.sin(i)*t).toFixed(1)+" ",c+="L "+(Math.cos(M)*t).toFixed(1)+" "+(Math.sin(M)*t).toFixed(1)+" ",c+="L "+(Math.cos(w)*e).toFixed(1)+" "+(Math.sin(w)*e).toFixed(1)+" "}return c+"Z"}function D(t,o,e){const c=n(t),d=m("g");return d.appendChild(m("path",{d:N(o,e),fill:"#1b2522",stroke:"#635943","stroke-width":"2",opacity:"0.52"})),d.appendChild(m("circle",{cx:0,cy:0,r:o*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.38"})),d.appendChild(m("circle",{cx:0,cy:0,r:o*.22,fill:"#101816",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),c.appendChild(d),d}const E=D("bgGearLeft",120,22),_=D("bgGearRight",120,22),P=n("chambersContainer"),V=[],z=["分组 A · 值 1","分组 B · 值 2","分组 C · 值 3"];v.forEach((t,o)=>{const e=m("g",{transform:`translate(${t}, 248)`}),c=m("rect",{x:-90,y:-80,width:180,height:160,rx:8,fill:"#141e1c",stroke:"#9d7948","stroke-width":"2"});e.appendChild(c),e.appendChild(m("rect",{x:-82,y:-73,width:164,height:22,rx:4,fill:"#101816",stroke:"#635943","stroke-width":"1.2"}));const d=m("text",{x:0,y:-58,"text-anchor":"middle","font-family":"Segoe UI, Microsoft YaHei UI, sans-serif","font-size":"11.5","font-weight":"700",fill:"#edcc83"});d.textContent=z[o],e.appendChild(d),e.appendChild(m("rect",{x:-78,y:-44,width:156,height:74,rx:5,fill:"#0c1312",stroke:"#635943","stroke-width":"1.2"})),e.appendChild(m("rect",{x:-78,y:38,width:156,height:32,rx:5,fill:"#101816",stroke:"#635943","stroke-width":"1.3"}));const s=m("text",{x:-16,y:59,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"14","font-weight":"700",fill:"#edcc83"});s.textContent="×0",e.appendChild(s);const i=m("text",{x:42,y:58,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"11","font-weight":"700",fill:"#8fa69f"});i.textContent="WAIT",e.appendChild(i),P.appendChild(e),V.push({frame:c,dialTxt:s,badgeTxt:i})});const W=n("cratesLayer"),x={};C.forEach(t=>{const o=m("g",{transform:`translate(${a[t.rawIdx]}, 112)`}),e=m("rect",{x:-28,y:-20,width:56,height:40,rx:5,fill:A("crateBrassGrad"),stroke:"#edcc83","stroke-width":"1.8"});o.appendChild(e);const c=m("text",{x:t.twin?-6:0,y:7,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"20","font-weight":"700",fill:"#f4edda"});if(c.textContent=String(t.val),o.appendChild(c),t.twin){const d=m("text",{x:15,y:4,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"9.5","font-weight":"700",fill:"#edcc83"});d.textContent=t.twin,o.appendChild(d)}W.appendChild(o),x[t.id]={g:o,body:e,meta:t}});const R=(t,o,e)=>t+(o-t)*Math.max(0,Math.min(1,e)),T=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3),B=t=>{const o=Math.max(0,Math.min(1,t));return o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2};U("chambersContainer","cratesLayer","actLine1","actLine2","actLine3");const p={bannerBg:n("bannerBg"),bannerText:n("bannerText"),gantryPhaseTag:n("gantryPhaseTag"),conduitLeftFill:n("conduitLeftFill"),conduitRightFill:n("conduitRightFill"),leftBeads:n("leftBeads"),rightBeads:n("rightBeads"),lBeads:[n("lBead0"),n("lBead1"),n("lBead2")],rBeads:[n("rBead0"),n("rBead1"),n("rBead2")],vaultDoorLeft:n("vaultDoorLeft"),vaultDoorRight:n("vaultDoorRight"),bolts:[n("bolt0"),n("bolt1"),n("bolt2")],boltLeds:[n("boltLed0"),n("boltLed1"),n("boltLed2")],wires:[n("wireBolt0"),n("wireBolt1"),n("wireBolt2")],unsortedInterlock:n("unsortedInterlock"),brakeCalipers:n("brakeCalipers"),tailFlushCallout:n("tailFlushCallout"),tailDroppedTag:n("tailDroppedTag"),hiddenShutter:n("hiddenShutter"),hiddenShutterBar:n("hiddenShutterBar"),hiddenShutterSeal:n("hiddenShutterSeal"),steamLayer:n("steamLayer"),compileOverlay:n("compileOverlay"),compileCard:n("compileCard"),compileScanLine:n("compileScanLine"),compileCaret:n("compileCaret"),compileStamp:n("compileStamp"),bossFinaleRibbon:n("bossFinaleRibbon"),finaleLine1:n("finaleLine1"),finaleLine2:n("finaleLine2"),finaleLine3:n("finaleLine3"),finaleSettlement:n("finaleSettlement"),finaleSettlementText:n("finaleSettlementText"),teleBadgeBg:n("teleBadgeBg"),teleBadgeText:n("teleBadgeText"),teleStatusCode:n("teleStatusCode"),teleMainLine:n("teleMainLine"),teleSubLine:n("teleSubLine"),actLine1:n("actLine1"),actLine2:n("actLine2"),actLine3:n("actLine3"),teleCountText:n("teleCountText"),teleCountBar:n("teleCountBar"),teleVaultState:n("teleVaultState"),compileDiagnostic:n("compileDiagnostic")};function H(t,o,e,c="brass",d=1){const s=x[t];s.g.setAttribute("transform",`translate(${o.toFixed(1)}, ${e.toFixed(1)})`),s.g.setAttribute("opacity",String(d)),c==="pass"?(s.body.setAttribute("fill",A("cratePassGrad")),s.body.setAttribute("stroke","#b4efa3")):c==="err"?(s.body.setAttribute("fill",A("crateErrGrad")),s.body.setAttribute("stroke","#fb9873")):(s.body.setAttribute("fill",A("crateBrassGrad")),s.body.setAttribute("stroke","#edcc83"))}function r(t,o,e,c="idle"){const d=V[t];d.dialTxt.textContent=o,d.badgeTxt.textContent=e,c==="pass"?(d.frame.setAttribute("stroke","#b4efa3"),d.dialTxt.setAttribute("fill","#b9f6a1"),d.badgeTxt.setAttribute("fill","#8ee6cd")):c==="err"?(d.frame.setAttribute("stroke","#fb9873"),d.dialTxt.setAttribute("fill","#fb9873"),d.badgeTxt.setAttribute("fill","#fb9873")):(d.frame.setAttribute("stroke","#9d7948"),d.dialTxt.setAttribute("fill","#edcc83"),d.badgeTxt.setAttribute("fill","#8fa69f"))}function S(t,o,e,c=0,d="#8ee6cd"){const s=Math.max(0,Math.min(1,o))*124;p.bolts[t].setAttribute("transform",`translate(${s.toFixed(1)}, 0)`),p.boltLeds[t].setAttribute("fill",e),p.wires[t].setAttribute("opacity",String(c)),p.wires[t].setAttribute("stroke",d)}function Y(t){const o=Math.max(0,Math.min(1,t))*172;p.vaultDoorLeft.setAttribute("transform",`translate(${(-o).toFixed(1)}, 0)`),p.vaultDoorRight.setAttribute("transform",`translate(${o.toFixed(1)}, 0)`)}function J(t,o,e=!1){const d=Math.max(0,Math.min(1,t))*408;if(p.conduitLeftFill.setAttribute("y",(442-d).toFixed(1)),p.conduitLeftFill.setAttribute("height",d.toFixed(1)),p.conduitRightFill.setAttribute("y",(442-d).toFixed(1)),p.conduitRightFill.setAttribute("height",d.toFixed(1)),p.leftBeads.setAttribute("opacity",e?"0.9":"0"),p.rightBeads.setAttribute("opacity",e?"0.9":"0"),e)for(let s=0;s<3;s++){const i=435-(o*140+s*135)%400;p.lBeads[s].setAttribute("cy",i.toFixed(1)),p.rBeads[s].setAttribute("cy",i.toFixed(1))}}function b(t){p.bannerText.textContent=t.banner,p.bannerBg.setAttribute("stroke",t.tone==="pass"?"#b4efa3":t.tone==="err"?"#fb9873":"#9d7948"),p.bannerText.setAttribute("fill",t.tone==="pass"?"#b9f6a1":t.tone==="err"?"#fb9873":"#edcc83"),p.teleBadgeText.textContent=t.badge;const o=t.tone==="pass"?"#b4efa3":t.tone==="err"?"#fb9873":"#edcc83";p.teleBadgeBg.setAttribute("stroke",o),p.teleBadgeText.setAttribute("fill",o),p.teleStatusCode.textContent=t.statusCode,p.teleMainLine.textContent=t.mainLine,p.teleSubLine.textContent=t.subLine;const e=t.actualLines||["L1: --","L2: --","L3: --"],c=t.actualColor||"#9eb4ad";[p.actLine1,p.actLine2,p.actLine3].forEach((d,s)=>{d.textContent=e[s]||"",d.setAttribute("fill",c)}),p.teleCountText.textContent=t.countText,p.teleCountText.setAttribute("fill",o),p.teleCountBar.setAttribute("width",(Math.max(0,Math.min(1,t.countRatio||0))*210).toFixed(1)),p.teleCountBar.setAttribute("fill",t.tone==="err"?"#fb9873":"#b4efa3"),p.teleVaultState.textContent=t.vaultState,p.teleVaultState.setAttribute("fill",o)}function g(t){p.steamLayer.innerHTML="",t.forEach(({x:o,y:e,r:c,o:d,fill:s})=>{d<=.02||p.steamLayer.appendChild(m("circle",{cx:o.toFixed(1),cy:e.toFixed(1),r:c.toFixed(1),fill:s||"#dcece8",opacity:d.toFixed(2)}))})}function h(t){const o=v[t.chamber];return t.chamber===1?{x:o,y:242}:{x:o+(t.slotInChamber===0?-34:34),y:242}}function I(){p.gantryPhaseTag.textContent="STANDBY",p.unsortedInterlock.setAttribute("opacity","0"),p.brakeCalipers.setAttribute("opacity","0"),p.tailFlushCallout.setAttribute("opacity","0"),p.tailDroppedTag.setAttribute("opacity","0"),p.hiddenShutter.setAttribute("opacity","0"),p.hiddenShutter.setAttribute("transform","translate(0, -172)"),p.compileOverlay.setAttribute("opacity","0"),p.bossFinaleRibbon.setAttribute("opacity","0"),p.steamLayer.innerHTML="",Y(0),J(0,0,!1);for(let t=0;t<3;t++)r(t,"×0","WAIT","idle"),S(t,0,"#fb9873",0)}function L(t,o,e,c,d){const s=e.state,i=d?o:t;I();let M=0;if(d?M=0:s==="compile_error"?i>=.36&&i<=.54&&(M=Math.sin((i-.36)/.18*Math.PI)*2):s==="runtime_error"?M=Math.min(i,.7)*14:s==="intro"?M=0:M=i*9,E.setAttribute("transform",`rotate(${M.toFixed(2)})`),_.setAttribute("transform",`rotate(${(-M).toFixed(2)})`),s==="intro"||s==="public_difference"){const w=o===0?1:T(Math.min(1,i/.9));C.forEach(f=>{const l=R(a[f.rawIdx]-32,a[f.rawIdx],w);H(f.id,l,112,"brass",1)}),p.gantryPhaseTag.textContent="UNSORTED · STALLED",J(.08,i,!1),b({banner:e.status,badge:s==="intro"?"总仓封锁":"公开差异",statusCode:"stage: prepare",mainLine:e.status,subLine:"",actualLines:["L1: --","L2: --","L3: --"],countText:e.count,countRatio:0,vaultState:"VAULT: SEALED (3 BOLTS)",tone:s==="intro"?"gold":"err"});return}if(s==="teaching"){const w=B(Math.min(1,i/1.8)),f=B((i-2)/.55),l=T((i-2.65)/.45),u=B((i-3.2)/.5),y=T((i-3.8)/.45),G=B((i-4.4)/.55),O=T((i-5.25)/.55);C.forEach(j=>{const X=R(a[j.rawIdx],a[j.sortIdx],w),q=112-Math.sin(w*Math.PI)*(j.rawIdx%2===0?12:0),Q=j.chamber===0?f:j.chamber===1?u:G,K=h(j),et=R(X,K.x,Q),ot=R(q,K.y,Q),rt=j.chamber===0&&l>.5||j.chamber===1&&y>.5||j.chamber===2&&O>.5;H(j.id,et,ot,rt?"pass":"brass",1)}),f>.5&&r(0,f>.85?"×2":"×1",l>.4?"1 2 ✓":"COUNT",l>.4?"pass":"idle"),u>.5&&r(1,"×1",y>.4?"2 1 ✓":"COUNT",y>.4?"pass":"idle"),G>.5&&r(2,G>.85?"×2":"×1",O>.4?"3 2 ✓":"FLUSH",O>.4?"pass":"idle"),S(0,l,l>.5?"#b4efa3":"#fb9873",l,"#8ee6cd"),S(1,y,y>.5?"#b4efa3":"#fb9873",y,"#8ee6cd"),S(2,O,O>.5?"#b4efa3":"#fb9873",O,"#8ee6cd"),i>=4.95&&p.tailFlushCallout.setAttribute("opacity",String(T((i-4.95)/.25))),Y(T((i-5.9)/.7)*.14),J(.15+l*.15+y*.15+O*.2,i,!1),p.gantryPhaseTag.textContent=i<2?"PHASE 1: SORTING":i<4.4?"PHASE 2: SWITCH SETTLE":"PHASE 3: TAIL FLUSH",b({banner:"教学演示：先升序排列，分组切换时结算，循环结束后强制结算末组。",badge:"教学演示 · 非正式判题",statusCode:"mode: teaching",mainLine:i<2?"阶段 1：将 [3, 1, 3, 2, 1] 升序排列为 [1, 1, 2, 3, 3]":i<4.4?"阶段 2：遇到不同订单值时结算上一组并重置计数":"阶段 3：遍历结束无后续切换，必须显式输出最后一组 3 2",subLine:"教学演示不计入正式通过与奖励",actualLines:[l>.4?"L1: 1 2":"L1: --",y>.4?"L2: 2 1":"L2: --",O>.4?"L3: 3 2":"L3: --"],actualColor:"#8ee6cd",countText:"教学",countRatio:(l+y+O)/3,vaultState:O>.5?"PREVIEW CRACK OPEN":"VAULT: SEALED",tone:"gold"});return}if(s==="compile_error"){C.forEach(l=>H(l.id,a[l.rawIdx],112,"brass",1)),p.gantryPhaseTag.textContent="COLD · IGNITION BLOCKED",p.compileOverlay.setAttribute("opacity",String(T(i/.2))),p.compileDiagnostic.textContent=e.detail.slice(0,72)||"查看判题报告",p.compileCard.setAttribute("transform",`translate(580, ${(170+T(i/.25)*42).toFixed(1)})`);const w=Math.max(0,Math.min(1,(i-.24)/.28)),f=-230+w*278;p.compileScanLine.setAttribute("x1",f.toFixed(1)),p.compileScanLine.setAttribute("x2",f.toFixed(1)),p.compileScanLine.setAttribute("stroke",w>=.95?"#fb9873":"#edcc83"),p.compileCaret.setAttribute("opacity",w>=.95?"1":"0"),p.compileStamp.setAttribute("opacity",i>=.72?String(T((i-.72)/.14)):"0"),b({banner:"编译未通过，中央调度枢纽拒签。",badge:"编译拒签",statusCode:"stage: compile",mainLine:"编译未通过，中央调度枢纽拒签。",subLine:"引擎未点火",actualLines:["L1: (未运行)","L2: --","L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"COLD · NOT IGNITED",tone:"err"});return}if(s==="runtime_error"){const w=T(Math.min(1,i/.65));if(C.forEach(f=>{const l=R(a[f.rawIdx],a[f.sortIdx],w*.45);H(f.id,l,112,i>.65?"err":"brass",1)}),p.gantryPhaseTag.textContent="EMERGENCY BRAKE",i>=.65){p.brakeCalipers.setAttribute("opacity",String(T((i-.65)/.2)));const f=Math.min(1,(i-.65)/1.1);g([{x:64+f*42,y:120-f*22,r:9+f*18,o:(1-f)*.5,fill:"#fb9873"},{x:662-f*42,y:120-f*22,r:9+f*18,o:(1-f)*.5,fill:"#fb9873"}])}b({banner:"运行异常或超时，总仓机构急停。",badge:"运行急停",statusCode:"stage: run",mainLine:"运行异常或超时，总仓机构急停。",subLine:e.detail,actualLines:["L1: (异常中止)","L2: --","L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"EMERGENCY HALT",tone:"err"});return}if(s==="public_tail_dropped"){const w=B(Math.min(1,i/1.1)),f=B((i-1.2)/.75),l=T((i-2)/.55),u=T((i-2.65)/.35);C.forEach(y=>{const G=R(a[y.rawIdx],a[y.sortIdx],w),O=h(y),j=R(G,O.x,f),X=R(112,O.y,f),q=y.chamber<2?l>.5?"pass":"brass":u>.2?"err":"brass";H(y.id,j,X,q,1)}),f>.6&&(r(0,"×2",l>.5?"1 2 ✓":"COUNT",l>.5?"pass":"idle"),r(1,"×1",l>.5?"2 1 ✓":"COUNT",l>.5?"pass":"idle"),r(2,"×2",u>.2?"未输出!":"HOLD",u>.2?"err":"idle")),S(0,l,l>.5?"#b4efa3":"#fb9873",l,"#8ee6cd"),S(1,l,l>.5?"#b4efa3":"#fb9873",l,"#8ee6cd"),S(2,0,"#fb9873",u,"#fb9873"),u>.05&&p.tailDroppedTag.setAttribute("opacity",String(u)),p.gantryPhaseTag.textContent=u>.2?"HALTED · TAIL DROPPED":"AGGREGATING",b({banner:"公开差异：请核查订单分组计数。",badge:"公开差异",statusCode:"stage: compare · public",mainLine:"公开差异：请核查订单分组计数。",subLine:"末尾分组 3 2 未在循环结束后显式输出",actualLines:[l>.5?"L1: 1 2":"L1: --",l>.5?"L2: 2 1":"L2: --",u>.2?"L3: (缺失 3 2)":"L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"BOLT #3 JAMMED",tone:"err"});return}if(s==="public_unsorted"){const w=e.groups,f=B(Math.min(1,(i-.5)/1)),l=T((i-1.6)/.35);C.forEach(u=>{const y=h(u),G=R(a[u.rawIdx],y.x,f),O=R(112,y.y,f);H(u.id,G,O,l>.2?"err":"brass",1)}),f>.6&&["1 2","2 1","3 2"].forEach((u,y)=>{r(y,y===1?"×1":"×2",u+" (第"+(w.indexOf(u)+1)+")",l>.2?"err":"idle")}),S(0,0,"#fb9873",l,"#fb9873"),S(1,0,"#fb9873",l,"#fb9873"),S(2,0,"#fb9873",l,"#fb9873"),p.unsortedInterlock.setAttribute("opacity",String(l)),p.gantryPhaseTag.textContent="SORT BYPASSED · ORDER JAM",b({banner:"公开差异：请核查订单汇总顺序。",badge:"公开差异",statusCode:"stage: compare · public",mainLine:"公开差异：请核查订单汇总顺序。",subLine:"订单值应按升序输出",actualLines:w.map((u,y)=>"L"+(y+1)+": "+u),actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"INTERLOCK JAMMED",tone:"err"});return}if(s==="hidden_fail"||s==="sample_pass"){const w=B(Math.min(1,i/1.1)),f=i>=1.1;if(C.forEach(l=>{const u=h(l);H(l.id,R(a[l.rawIdx],u.x,w),R(112,u.y,w),f?"pass":"brass",1)}),f&&(r(0,"×2","1 2 ✓","pass"),r(1,"×1","2 1 ✓","pass"),r(2,"×2","3 2 ✓","pass")),s==="sample_pass"){b({banner:e.status,badge:"公开样例",statusCode:"stage: compare · public",mainLine:e.status,subLine:"",actualLines:["L1: 1 2","L2: 2 1","L3: 3 2"],actualColor:"#b4efa3",countText:e.count,countRatio:w*e.ratio,vaultState:"VAULT: SEALED",tone:"pass"});return}if(i<1.8){const l=T((i-1.1)/.45);S(0,l*.4,"#b4efa3",l,"#8ee6cd"),S(1,l*.4,"#b4efa3",l,"#8ee6cd"),S(2,l*.4,"#b4efa3",l,"#8ee6cd"),p.gantryPhaseTag.textContent="HIDDEN VERIFICATION",b({banner:e.status,badge:"隐藏校验",statusCode:"caseScope: hidden",mainLine:e.status,subLine:"",actualLines:[],countText:e.count,countRatio:0,vaultState:"SEALED",tone:"err"})}else{const l=T((i-1.8)/.55),u=T((i-2.35)/1);p.hiddenShutter.setAttribute("opacity",String(Math.min(1,l*1.4))),p.hiddenShutter.setAttribute("transform",`translate(0, ${R(-172,0,l).toFixed(1)})`),p.hiddenShutterBar.setAttribute("width",(u*424*e.ratio).toFixed(1)),p.hiddenShutterSeal.textContent=e.status+" · "+e.count,S(0,0,"#fb9873",1,"#fb9873"),S(1,0,"#fb9873",1,"#fb9873"),S(2,0,"#fb9873",1,"#fb9873"),p.gantryPhaseTag.textContent="HIDDEN SHUTTER SEALED",b({banner:e.status,badge:"隐藏校验",statusCode:"caseScope: hidden",mainLine:e.status,subLine:"",actualLines:[],countText:e.count,countRatio:u*e.ratio,vaultState:"SEALED · HALT",tone:"err"})}return}if(s==="boss_clear"){const w=B(Math.min(1,i/.85)),f=B((i-.85)/.65),l=T((i-1.45)/.3),u=T((i-1.72)/.3),y=T((i-1.98)/.32);C.forEach(j=>{const X=R(a[j.rawIdx],a[j.sortIdx],w),q=h(j);H(j.id,R(X,q.x,f),R(112,q.y,f),i>=1.45?"pass":"brass",1)}),f>.6&&(r(0,"×2",l>.3?"1 2 ✓":"COUNT",l>.3?"pass":"idle"),r(1,"×1",u>.3?"2 1 ✓":"COUNT",u>.3?"pass":"idle"),r(2,"×2",y>.3?"3 2 ✓":"COUNT",y>.3?"pass":"idle")),S(0,l,l>.3?"#b4efa3":"#edcc83",l,"#8ee6cd"),S(1,u,u>.3?"#b4efa3":"#edcc83",u,"#8ee6cd"),S(2,y,y>.3?"#b4efa3":"#edcc83",y,"#8ee6cd");const G=B((i-2.4)/1.65);Y(G),J(T((i-1.9)/1.6),i,i>=2.5&&!d),i>=4.2&&(p.bossFinaleRibbon.setAttribute("opacity",String(T((i-4.2)/.35))),p.finaleLine1.setAttribute("opacity",String(T((i-4.4)/.35))),p.finaleLine2.setAttribute("opacity",String(T((i-4.95)/.35))),p.finaleLine3.setAttribute("opacity",String(T((i-5.5)/.35))),p.finaleSettlementText.textContent=e.settlementText||"",p.finaleSettlement.setAttribute("opacity",e.settlementText?String(T((i-5.95)/.35)):"0"));const O=T(i/2.3)*e.ratio;p.gantryPhaseTag.textContent=i>=2.4?"BOSS CLEARED":"AGGREGATING",b({banner:"全部校验通过，中央物流解除封锁。",badge:"Boss 通关",statusCode:"status: passed",mainLine:"全部校验通过，中央物流解除封锁。",subLine:"",actualLines:["L1: 1 2","L2: 2 1","L3: 3 2"],actualColor:"#b9f6a1",countText:e.count,countRatio:O,vaultState:G>.5?"VAULT: WIDE OPEN":"UNLOCKING BOLTS",tone:"pass"})}}function F(t){return k[t]}return{draw:L,duration:F}}const mt=`<svg id="sceneSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A2-01 齿轮货柜分拣台机械动画">
  <defs>
    <!-- 环境与金属渐变 -->
    <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111a18" />
      <stop offset="55%" stop-color="#182220" />
      <stop offset="100%" stop-color="#0d1413" />
    </linearGradient>
    <linearGradient id="windowSkyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#153230" />
      <stop offset="52%" stop-color="#1f443e" />
      <stop offset="100%" stop-color="#10211f" />
    </linearGradient>
    <linearGradient id="volLightGrad" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#edcc83" stop-opacity="0.16" />
      <stop offset="55%" stop-color="#9d7948" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#182220" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="brassBeamGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4e3d26" />
      <stop offset="22%" stop-color="#2a241b" />
      <stop offset="80%" stop-color="#1a1712" />
      <stop offset="100%" stop-color="#6b502c" />
    </linearGradient>
    <linearGradient id="crateBrassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c49a5d" />
      <stop offset="48%" stop-color="#876335" />
      <stop offset="100%" stop-color="#4a3419" />
    </linearGradient>
    <linearGradient id="crateNegGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4e7d75" />
      <stop offset="50%" stop-color="#2c4e49" />
      <stop offset="100%" stop-color="#182e2b" />
    </linearGradient>
    <linearGradient id="cratePassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3b6e56" />
      <stop offset="55%" stop-color="#204235" />
      <stop offset="100%" stop-color="#12261f" />
    </linearGradient>
    <linearGradient id="crateErrGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8a4433" />
      <stop offset="55%" stop-color="#52241b" />
      <stop offset="100%" stop-color="#2e130e" />
    </linearGradient>
    <linearGradient id="energySurgeV" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="55%" stop-color="#b4efa3" />
      <stop offset="100%" stop-color="#f4edda" />
    </linearGradient>
    <linearGradient id="energySurgeH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="50%" stop-color="#b9f6a1" />
      <stop offset="100%" stop-color="#8ee6cd" />
    </linearGradient>
    <clipPath id="dockWindowClip">
      <path d="M 965 360 L 965 135 A 80 80 0 0 1 1125 135 L 1125 360 Z" />
    </clipPath>
  </defs>

  <!-- ==================== LAYER 0: 宏大古铜物流大厅环境 ==================== -->
  <g id="layerEnv">
    <rect x="0" y="0" width="1160" height="460" fill="url(#bgWallGrad)" />

    <!-- 3 组巨型远景暗铜齿轮（由时间轴驱动） -->
    <g id="bgGearLeft" transform="translate(130, 195)"></g>
    <g id="bgGearTop" transform="translate(490, 56)"></g>
    <g id="bgGearRight" transform="translate(915, 295)"></g>

    <!-- 穹顶古铜哥特拱肋 -->
    <g fill="none" stroke="#635943" stroke-opacity="0.34" stroke-width="4">
      <path d="M 76 460 Q 170 40 540 20 Q 910 40 1010 460" />
      <path d="M 155 460 Q 245 85 540 65 Q 835 85 930 460" stroke-width="2.5" stroke-opacity="0.24" />
      <path d="M 240 460 Q 320 125 540 110 Q 760 125 845 460" stroke-width="2" stroke-opacity="0.18" />
    </g>

    <!-- 右侧高拱货港舷窗（浮空城尖塔与远景吊机） -->
    <g id="dockWindow">
      <path d="M 965 360 L 965 135 A 80 80 0 0 1 1125 135 L 1125 360 Z" fill="url(#windowSkyGrad)" />
      <g clip-path="url(#dockWindowClip)">
        <!-- 远景云雾与浮空岛尖塔 -->
        <ellipse id="dockGlow" cx="1045" cy="185" rx="95" ry="65" fill="#8ee6cd" opacity="0.12" />
        <path d="M 960 360 L 960 250 L 985 240 L 995 190 L 1005 240 L 1030 232 L 1044 155 L 1058 232 L 1085 215 L 1098 175 L 1110 225 L 1130 245 L 1130 360 Z" fill="#0f2321" />
        <!-- 远景港吊剪影 -->
        <path d="M 982 285 L 982 215 L 1036 196 M 982 232 L 1015 204 M 1028 199 L 1028 242" stroke="#1b3a36" stroke-width="2.5" fill="none" />
        <path d="M 1092 295 L 1092 235 L 1052 218" stroke="#1b3a36" stroke-width="2" fill="none" />
        <!-- 浮空城窗口微光点 -->
        <g id="cityLights" fill="#edcc83" opacity="0.55">
          <rect x="1042" y="180" width="3" height="6" />
          <rect x="1042" y="196" width="3" height="6" />
          <rect x="1042" y="212" width="3" height="6" />
          <rect x="994" y="216" width="2.5" height="5" />
          <rect x="1096" y="202" width="2.5" height="5" />
        </g>
      </g>
      <!-- 舷窗古铜窗棂 -->
      <path d="M 965 360 L 965 135 A 80 80 0 0 1 1125 135 L 1125 360 Z" fill="none" stroke="#9d7948" stroke-width="4" />
      <line x1="1045" y1="55" x2="1045" y2="360" stroke="#635943" stroke-width="2" opacity="0.65" />
      <line x1="965" y1="225" x2="1125" y2="225" stroke="#635943" stroke-width="2" opacity="0.65" />
    </g>

    <!-- 斜向暖金体积光束 -->
    <polygon id="volBeam" points="1030,60 1125,160 670,460 470,460" fill="url(#volLightGrad)" />

    <!-- 深色凹槽机房地板 -->
    <rect x="0" y="382" width="1160" height="78" fill="#101816" />
    <line x1="0" y1="382" x2="1160" y2="382" stroke="#635943" stroke-width="2" />

    <!-- 两侧垂直主以太能源管道 (x=46, x=1114) 与底部峡谷能源带 (y=434) -->
    <g id="energyConduits">
      <!-- 左柱管道 -->
      <rect x="34" y="22" width="24" height="416" rx="6" fill="#0d1514" stroke="#9d7948" stroke-width="2" />
      <rect id="conduitLeftFill" x="39" y="432" width="14" height="0" rx="3" fill="url(#energySurgeV)" />
      <g fill="#635943">
        <rect x="31" y="96" width="30" height="6" rx="2" />
        <rect x="31" y="210" width="30" height="6" rx="2" />
        <rect x="31" y="324" width="30" height="6" rx="2" />
      </g>
      <!-- 右柱管道 -->
      <rect x="1102" y="22" width="24" height="416" rx="6" fill="#0d1514" stroke="#9d7948" stroke-width="2" />
      <rect id="conduitRightFill" x="1107" y="432" width="14" height="0" rx="3" fill="url(#energySurgeV)" />
      <g fill="#635943">
        <rect x="1099" y="96" width="30" height="6" rx="2" />
        <rect x="1099" y="210" width="30" height="6" rx="2" />
        <rect x="1099" y="324" width="30" height="6" rx="2" />
      </g>
      <!-- 底部主能源带 -->
      <rect x="58" y="428" width="1044" height="12" rx="4" fill="#0b1312" stroke="#635943" stroke-width="1.5" />
      <rect id="conduitBottomFill" x="62" y="431" width="0" height="6" rx="3" fill="url(#energySurgeH)" />
    </g>
  </g>

  <!-- ==================== LAYER 1: 轨道、闸门与隐藏总闸 ==================== -->
  <g id="layerMachinery">
    <!-- 顶部主场景微震容器 -->
    <g id="shakeGroup">
      <!-- 高架重型龙门吊桥 (x=110..855, y=76..132) -->
      <g id="gantryBridge">
        <rect x="92" y="76" width="778" height="32" rx="4" fill="url(#brassBeamGrad)" stroke="#9d7948" stroke-width="2" />
        <!-- 吊桥导轨槽 -->
        <rect x="110" y="108" width="745" height="10" fill="#121917" stroke="#635943" stroke-width="1.5" />
        <!-- 黄铜铆钉与加强箍 -->
        <g fill="#9d7948">
          <rect x="110" y="74" width="14" height="36" rx="2" />
          <rect x="470" y="74" width="22" height="36" rx="2" />
          <rect x="838" y="74" width="16" height="36" rx="2" />
        </g>
        <!-- 左右立柱支撑 -->
        <rect x="96" y="108" width="16" height="274" fill="#1e2724" stroke="#635943" stroke-width="1.5" />
        <rect x="844" y="108" width="16" height="274" fill="#1e2724" stroke="#635943" stroke-width="1.5" />
      </g>

      <!-- 中央古铜比较卡尺 / 扭矩仪表 (挂于龙门桥上方) -->
      <g id="compareGauge" transform="translate(475, 42)">
        <rect x="-152" y="-22" width="304" height="44" rx="8" fill="#151f1d" stroke="#9d7948" stroke-width="2" />
        <rect x="-146" y="-16" width="292" height="32" rx="5" fill="#0d1413" stroke="#635943" stroke-width="1" />
        <circle id="gaugeLedL" cx="-132" cy="0" r="4.5" fill="#635943" />
        <circle id="gaugeLedR" cx="132" cy="0" r="4.5" fill="#635943" />
        <text id="gaugeText" x="0" y="5" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#edcc83">准备分拣 · 输入: 4 1 4 -2 0</text>
      </g>

      <!-- 精密 5 槽分拣轨道 (slots 0..4: x=185, 330, 475, 620, 765, track top y=354) -->
      <g id="sortingTrack">
        <rect x="116" y="354" width="724" height="26" rx="5" fill="#1a2422" stroke="#9d7948" stroke-width="2" />
        <rect x="124" y="360" width="708" height="8" rx="2" fill="#0d1413" />
        <!-- 5 个工位底座、编号铭牌、状态 LED 与升降液压夹钳 -->
        <g id="slotBays"></g>
      </g>

      <!-- 右侧：公开出料闸门 (下) & 隐藏调度总闸塔 (上) -->
      <g id="rightTowers">
        <!-- 上部：隐藏调度总闸塔 (x=872..1038, y=72..232) -->
        <rect x="872" y="72" width="168" height="156" rx="9" fill="#172220" stroke="#9d7948" stroke-width="2" />
        <rect x="880" y="80" width="152" height="26" rx="5" fill="#101816" stroke="#635943" stroke-width="1" />
        <text x="956" y="97" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#edcc83">隐藏调度总闸</text>

        <!-- 7 枚隐藏测试用例状态指示灯（严禁显示任何编造的隐藏数据） -->
        <g id="hiddenPips"></g>

        <!-- 隐藏总闸内部状态字 -->
        <text id="hiddenTowerSub" x="956" y="182" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#8fa69f">待命 · 7 组隐藏用例</text>

        <!-- 隐藏总闸重型百叶闸门 -->
        <rect id="hiddenShutter" x="884" y="194" width="144" height="24" rx="4" fill="#233029" stroke="#635943" stroke-width="1.5" />
        <text id="hiddenShutterText" x="956" y="210" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11" font-weight="700" fill="#9cb2ab">SEALED</text>

        <!-- 连接轨道与隐藏总闸的竖向信号导管 -->
        <path d="M 852 364 L 876 364 L 876 228" fill="none" stroke="#635943" stroke-width="4" />
        <path id="signalWire" d="M 852 364 L 876 364 L 876 228" fill="none" stroke="#8ee6cd" stroke-width="3" stroke-dasharray="165" stroke-dashoffset="165" />

        <!-- 下部：公开出料闸门 (x=872..1038, y=248..380) -->
        <rect x="872" y="248" width="168" height="132" rx="9" fill="#151f1d" stroke="#9d7948" stroke-width="2" />
        <text x="956" y="268" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11.5" font-weight="700" fill="#edcc83">公开出料闸门</text>
        <!-- 闸门内部深槽 -->
        <rect x="886" y="278" width="140" height="88" rx="5" fill="#0b1211" stroke="#635943" stroke-width="1.5" />
        <rect id="publicGateGlow" x="890" y="282" width="132" height="80" rx="4" fill="#8ee6cd" opacity="0" />
        <text id="publicGateLabel" x="956" y="326" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12" font-weight="700" fill="#635943">LOCKED</text>
        <!-- 左右对开重型铜门叶 -->
        <rect id="pubDoorL" x="888" y="280" width="68" height="84" rx="2" fill="#2c2419" stroke="#9d7948" stroke-width="1.8" />
        <rect id="pubDoorR" x="956" y="280" width="68" height="84" rx="2" fill="#2c2419" stroke="#9d7948" stroke-width="1.8" />
      </g>

      <!-- ==================== LAYER 2: 双液压磁力抓手 (craneA / craneB) ==================== -->
      <g id="craneA" transform="translate(185, 118)">
        <rect x="-26" y="-12" width="52" height="18" rx="4" fill="#3a2d1b" stroke="#edcc83" stroke-width="1.8" />
        <line id="craneARod" x1="0" y1="6" x2="0" y2="32" stroke="#9d7948" stroke-width="7" />
        <line id="craneARodHi" x1="-1.5" y1="6" x2="-1.5" y2="32" stroke="#edcc83" stroke-width="1.5" opacity="0.6" />
        <g id="craneAJaw" transform="translate(0, 32)">
          <rect x="-22" y="0" width="44" height="10" rx="3" fill="#233029" stroke="#edcc83" stroke-width="1.5" />
          <path d="M -20 10 L -26 24 L -16 28" fill="none" stroke="#edcc83" stroke-width="3" stroke-linecap="round" />
          <path d="M 20 10 L 26 24 L 16 28" fill="none" stroke="#edcc83" stroke-width="3" stroke-linecap="round" />
        </g>
      </g>

      <g id="craneB" transform="translate(330, 118)">
        <rect x="-26" y="-12" width="52" height="18" rx="4" fill="#2d3935" stroke="#8ee6cd" stroke-width="1.8" />
        <line id="craneBRod" x1="0" y1="6" x2="0" y2="32" stroke="#635943" stroke-width="7" />
        <line id="craneBRodHi" x1="-1.5" y1="6" x2="-1.5" y2="32" stroke="#8ee6cd" stroke-width="1.5" opacity="0.6" />
        <g id="craneBJaw" transform="translate(0, 32)">
          <rect x="-22" y="0" width="44" height="10" rx="3" fill="#233029" stroke="#8ee6cd" stroke-width="1.5" />
          <path d="M -20 10 L -26 24 L -16 28" fill="none" stroke="#8ee6cd" stroke-width="3" stroke-linecap="round" />
          <path d="M 20 10 L 26 24 L 16 28" fill="none" stroke="#8ee6cd" stroke-width="3" stroke-linecap="round" />
        </g>
      </g>

      <!-- ==================== LAYER 3: 5 只重型古铜货柜与缺失虚线框 ==================== -->
      <!-- 缺位虚线框（仅 public_dedup 状态在 slot 4 显示） -->
      <g id="missingSlotGhost" transform="translate(765, 300)" opacity="0">
        <rect x="-46" y="-50" width="92" height="100" rx="8" fill="rgba(251,152,115,0.08)" stroke="#fb9873" stroke-width="2.5" stroke-dasharray="7 5" />
        <text x="0" y="-8" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="22" font-weight="700" fill="#fb9873">4?</text>
        <text x="0" y="18" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11" font-weight="700" fill="#fb9873">重复项丢失</text>
        <path d="M 0 -76 L 0 -56 M -8 -64 L 0 -56 L 8 -64" stroke="#fb9873" stroke-width="2.5" fill="none" stroke-linecap="round" />
      </g>

      <!-- 5 只货柜容器 -->
      <g id="cratesLayer"></g>

      <!-- ==================== LAYER 4: 扫描器、蒸汽、故障铭牌与告警 ==================== -->
      <!-- 降序扫描激光与卡尺（仅 public_desc 显示） -->
      <g id="descScanner" opacity="0">
        <line id="descScanLine" x1="185" y1="155" x2="185" y2="354" stroke="#fb9873" stroke-width="2.5" />
        <path id="descSlopeLine" d="M 185 256 L 765 322" fill="none" stroke="#fb9873" stroke-width="2.5" stroke-dasharray="8 5" opacity="0" />
        <rect id="descCaliperBox" x="132" y="242" width="686" height="114" rx="10" fill="none" stroke="#fb9873" stroke-width="3" opacity="0" />
      </g>

      <!-- 蒸汽喷射图层 -->
      <g id="steamLayer"></g>

      <!-- 运行异常警示灯与泄压标牌 -->
      <g id="runtimeWarning" opacity="0">
        <circle id="warnBeaconL" cx="104" cy="92" r="10" fill="#fb9873" />
        <circle id="warnBeaconR" cx="852" cy="92" r="10" fill="#fb9873" />
      </g>

      <!-- 底部/中央统一诊断铭牌（零重叠、动态切换） -->
      <g id="diagPlaque" transform="translate(475, 198)" opacity="0">
        <rect id="diagBg" x="-265" y="-36" width="530" height="72" rx="9" fill="#161f1d" stroke="#fb9873" stroke-width="2.2" />
        <text id="diagTitle" x="0" y="-9" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="14" font-weight="700" fill="#fb9873"></text>
        <text id="diagDetail" x="0" y="16" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#f4edda"></text>
      </g>

      <!-- 编译错误专属：铆接指令铭板拒签面板（1.15s 点火前拦截） -->
      <g id="compileOverlay" opacity="0">
        <rect x="0" y="0" width="1160" height="460" fill="#0d1413" opacity="0.56" />
        <g id="compileCard" transform="translate(580, 225)">
          <rect x="-255" y="-82" width="510" height="164" rx="10" fill="#182220" stroke="#fb9873" stroke-width="2.4" />
          <rect x="-249" y="-76" width="498" height="32" rx="6" fill="#233029" />
          <text x="-234" y="-56" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="13" font-weight="700" fill="#edcc83">编译未通过 · 分拣机构拒签</text>
          <text x="234" y="-56" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#fb9873">STAGE: COMPILE · 未点火</text>

          <rect x="-236" y="-30" width="472" height="62" rx="6" fill="#0e1514" stroke="#635943" stroke-width="1.4" />
          <text x="-220" y="-2" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#f4edda">main.c · COMPILE</text>
          <line id="compileScanLine" x1="-220" y1="-24" x2="-220" y2="26" stroke="#edcc83" stroke-width="2.4" />
          <text id="compileCaret" x="-52" y="20" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#fb9873" opacity="0">^</text>

          <text id="compileDiagnostic" x="-234" y="58" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#fb9873">查看判题报告</text>
          <g id="compileStamp" transform="translate(154, 52) rotate(-6)" opacity="0">
            <rect x="-74" y="-16" width="148" height="32" rx="5" fill="#3a1c16" stroke="#fb9873" stroke-width="2" />
            <text x="0" y="5" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#f4edda">拒签 · 启动已拦截</text>
          </g>
        </g>
      </g>
    </g>
  </g>
</svg>
`,Ct=`<svg id="sceneSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A2-02 黄铜仓储检索台机械动画">
  <defs>
    <!-- 环境与金属渐变 -->
    <linearGradient id="bgCavernGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b1210" />
      <stop offset="52%" stop-color="#141e1c" />
      <stop offset="100%" stop-color="#0b1210" />
    </linearGradient>
    <linearGradient id="volShaftGrad" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#edcc83" stop-opacity="0.14" />
      <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#0b1210" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="brassRackGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#584327" />
      <stop offset="45%" stop-color="#2c2318" />
      <stop offset="100%" stop-color="#765831" />
    </linearGradient>
    <linearGradient id="vaultBronzeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#352a1d" />
      <stop offset="50%" stop-color="#1d2623" />
      <stop offset="100%" stop-color="#131a18" />
    </linearGradient>
    <linearGradient id="vaultPassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2d5743" />
      <stop offset="55%" stop-color="#193328" />
      <stop offset="100%" stop-color="#0f2019" />
    </linearGradient>
    <linearGradient id="vaultErrGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#693125" />
      <stop offset="55%" stop-color="#3f1c16" />
      <stop offset="100%" stop-color="#24100d" />
    </linearGradient>
    <linearGradient id="etherVertGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="55%" stop-color="#b4efa3" />
      <stop offset="100%" stop-color="#f4edda" />
    </linearGradient>
    <linearGradient id="etherHorizGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="50%" stop-color="#b9f6a1" />
      <stop offset="100%" stop-color="#8ee6cd" />
    </linearGradient>
    <linearGradient id="scanConeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.48" />
      <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0.03" />
    </linearGradient>
    <linearGradient id="scanConeAmberGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#edcc83" stop-opacity="0.52" />
      <stop offset="100%" stop-color="#edcc83" stop-opacity="0.04" />
    </linearGradient>
    <linearGradient id="scanConeRustGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fb9873" stop-opacity="0.52" />
      <stop offset="100%" stop-color="#fb9873" stop-opacity="0.04" />
    </linearGradient>
  </defs>

  <!-- 主场景微震容器（仅 passed / runtime_error 且 speed!=0 时启用） -->
  <g id="shakeGroup">

    <!-- ==================== LAYER 1: 宏大古铜仓储大厅背景 ==================== -->
    <g id="layerBg">
      <rect x="0" y="0" width="1160" height="460" fill="url(#bgCavernGrad)" />

      <!-- 左右墙面内嵌巨型古铜齿轮（JS 程序化生成齿廓） -->
      <g id="bgGearLeft" transform="translate(152, 220)"></g>
      <g id="bgGearRight" transform="translate(1008, 220)"></g>

      <!-- 穹顶古铜哥特拱肋 -->
      <g fill="none" stroke="#635943" stroke-opacity="0.34" stroke-width="3.5">
        <path d="M 80 365 Q 200 18 580 12 Q 960 18 1080 365" />
        <path d="M 165 365 Q 275 56 580 48 Q 885 56 995 365" stroke-width="2.4" stroke-opacity="0.24" />
        <path d="M 265 365 Q 360 92 580 86 Q 800 92 895 365" stroke-width="1.8" stroke-opacity="0.18" />
      </g>

      <!-- 远景轨道立柱 -->
      <g fill="#121b19" stroke="#635943" stroke-opacity="0.26" stroke-width="1.5">
        <rect x="112" y="88" width="18" height="275" />
        <rect x="1030" y="88" width="18" height="275" />
      </g>

      <!-- 顶部天窗斜向体积光束 -->
      <polygon points="340,0 510,0 710,365 440,365" fill="url(#volShaftGrad)" />
      <polygon points="680,0 820,0 970,365 760,365" fill="url(#volShaftGrad)" opacity="0.65" />

      <!-- 顶部通关横幅灯槽（passed 态点亮） -->
      <g id="topBannerGroup" transform="translate(580, 30)">
        <rect id="topBannerBg" x="-260" y="-18" width="520" height="36" rx="7" fill="#131c1a" stroke="#635943" stroke-width="1.8" />
        <text id="topBannerText" x="0" y="5" text-anchor="middle" font-family="Songti SC, SimSun, serif" font-size="14" font-weight="700" fill="#edcc83">黄铜仓储检索台 · 有序序列定位系统</text>
      </g>
    </g>

    <!-- ==================== LAYER 2: 两侧主以太管道 & 地板能量管 ==================== -->
    <g id="layerConduits">
      <!-- 左柱主以太管 (x=28..64) -->
      <rect x="28" y="20" width="36" height="420" rx="8" fill="#131c1a" stroke="#9d7948" stroke-width="2.2" />
      <rect x="37" y="34" width="18" height="392" rx="4" fill="#0b1210" stroke="#635943" stroke-width="1.2" />
      <rect id="conduitLeftFill" x="39" y="424" width="14" height="0" rx="3" fill="url(#etherVertGrad)" />
      <g fill="#635943">
        <rect x="25" y="102" width="42" height="7" rx="2" />
        <rect x="25" y="216" width="42" height="7" rx="2" />
        <rect x="25" y="330" width="42" height="7" rx="2" />
      </g>
      <!-- 左柱高压蒸汽喷口 -->
      <rect x="64" y="324" width="14" height="18" rx="3" fill="#4a371f" stroke="#edcc83" stroke-width="1.4" />

      <!-- 右柱主以太管 (x=1096..1132) -->
      <rect x="1096" y="20" width="36" height="420" rx="8" fill="#131c1a" stroke="#9d7948" stroke-width="2.2" />
      <rect x="1105" y="34" width="18" height="392" rx="4" fill="#0b1210" stroke="#635943" stroke-width="1.2" />
      <rect id="conduitRightFill" x="1107" y="424" width="14" height="0" rx="3" fill="url(#etherVertGrad)" />
      <g fill="#635943">
        <rect x="1093" y="102" width="42" height="7" rx="2" />
        <rect x="1093" y="216" width="42" height="7" rx="2" />
        <rect x="1093" y="330" width="42" height="7" rx="2" />
      </g>
      <!-- 右柱高压蒸汽喷口 -->
      <rect x="1082" y="324" width="14" height="18" rx="3" fill="#4a371f" stroke="#edcc83" stroke-width="1.4" />

      <!-- 地板横向以太导管 (y=346) -->
      <rect x="64" y="344" width="1032" height="10" rx="3" fill="#0d1513" stroke="#635943" stroke-width="1.4" />
      <rect id="floorPipeLeft" x="355" y="346" width="0" height="6" rx="2" fill="url(#etherHorizGrad)" />
      <rect id="floorPipeRight" x="355" y="346" width="0" height="6" rx="2" fill="url(#etherHorizGrad)" />
    </g>

    <!-- ==================== LAYER 3: 精密游标齿条 & 双爪黄铜卡尺 L / R ==================== -->
    <g id="layerCaliper">
      <!-- 水平游标齿条 (x=130..1030, y=88..100) -->
      <rect x="130" y="88" width="900" height="12" rx="3" fill="url(#brassRackGrad)" stroke="#9d7948" stroke-width="1.6" />
      <!-- 刻度线容器（JS 生成） -->
      <g id="rackTicks"></g>

      <!-- 有效区间 [L..R] 发光连接带 -->
      <rect id="rangeSpanBar" x="147" y="90" width="866" height="8" rx="2" fill="#8ee6cd" opacity="0.28" />

      <!-- 左卡尺爪 L -->
      <g id="jawL" transform="translate(147, 94)">
        <rect x="-28" y="-32" width="56" height="22" rx="5" fill="#1b2926" stroke="#8ee6cd" stroke-width="1.8" />
        <text id="jawLText" x="0" y="-17" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12" font-weight="700" fill="#8ee6cd">L=0</text>
        <path d="M -8 -10 L 8 -10 L 8 18 L 0 26 L -8 18 Z" fill="#9d7948" stroke="#edcc83" stroke-width="1.5" />
      </g>

      <!-- 右卡尺爪 R -->
      <g id="jawR" transform="translate(1013, 94)">
        <rect x="-28" y="-32" width="56" height="22" rx="5" fill="#1b2926" stroke="#edcc83" stroke-width="1.8" />
        <text id="jawRText" x="0" y="-17" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12" font-weight="700" fill="#edcc83">R=5</text>
        <path d="M -8 -10 L 8 -10 L 8 18 L 0 26 L -8 18 Z" fill="#9d7948" stroke="#edcc83" stroke-width="1.5" />
      </g>
    </g>

    <!-- ==================== LAYER 4: 悬吊光学棱镜扫描头 MID / SCAN ==================== -->
    <g id="layerScanner">
      <!-- 铜质扫描滑轨 (y=138) -->
      <line x1="130" y1="138" x2="1030" y2="138" stroke="#635943" stroke-width="4" />
      <line x1="130" y1="137" x2="1030" y2="137" stroke="#9d7948" stroke-width="1.5" />

      <!-- 扫描头主体 -->
      <g id="scannerHead" transform="translate(505, 138)">
        <!-- 垂直光锥 -->
        <polygon id="scanCone" points="-16,22 16,22 54,68 -54,68" fill="url(#scanConeGrad)" opacity="0.85" />
        <!-- 黄铜外壳 -->
        <rect x="-36" y="-14" width="72" height="28" rx="6" fill="#233029" stroke="#edcc83" stroke-width="2" />
        <!-- 底部棱镜镜头 -->
        <polygon points="-18,14 18,14 12,23 -12,23" fill="#101917" stroke="#8ee6cd" stroke-width="1.6" />
        <!-- 旋转光圈环 -->
        <g id="scannerIris" transform="translate(0, 0)">
          <circle cx="0" cy="0" r="8" fill="#0b1210" stroke="#8ee6cd" stroke-width="1.6" stroke-dasharray="6 3" />
          <circle cx="0" cy="0" r="3" fill="#8ee6cd" />
        </g>
        <!-- 实时读数胶囊 -->
        <rect x="-46" y="-39" width="92" height="21" rx="5" fill="#111a18" stroke="#edcc83" stroke-width="1.4" />
        <text id="scannerPillText" x="0" y="-25" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#edcc83">MID=2</text>
      </g>
    </g>

    <!-- ==================== LAYER 5: 6 座有序黄铜货仓 (public-01: 1,2,2,2,4,9) ==================== -->
    <g id="layerVaults"></g>

    <!-- ==================== LAYER 6: 底部遥测与差分仪表条 (y=368..444) ==================== -->
    <g id="layerTelemetry">
      <rect x="86" y="368" width="988" height="76" rx="9" fill="#151f1d" stroke="#9d7948" stroke-width="2" />

      <!-- 左侧：目标寄存器 -->
      <rect x="98" y="378" width="176" height="56" rx="6" fill="#0e1614" stroke="#635943" stroke-width="1.4" />
      <text data-public-reading="" x="186" y="397" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11" fill="#9cb2ab">目标检索编号</text>
      <text data-public-reading="" x="186" y="422" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="19" font-weight="700" fill="#edcc83">k = 2</text>

      <!-- 中央：诊断读数与候选追踪 -->
      <rect x="286" y="378" width="528" height="56" rx="6" fill="#0e1614" stroke="#635943" stroke-width="1.4" />
      <text id="diagMainText" x="550" y="400" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="13.5" font-weight="700" fill="#f4edda">系统待命 · 准备检索有序货仓</text>
      <text id="diagSubText" x="550" y="422" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" fill="#8ee6cd">候选 ans = -1  |  区间 [0 .. 5]</text>

      <!-- 右侧：输出下标 & 进度条 -->
      <rect x="826" y="378" width="236" height="56" rx="6" fill="#0e1614" stroke="#635943" stroke-width="1.4" />
      <text id="outRegText" x="944" y="399" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#edcc83">输出下标 OUT: ?</text>
      <rect x="842" y="410" width="144" height="12" rx="4" fill="#182220" stroke="#635943" stroke-width="1" />
      <rect id="caseBarFill" x="844" y="412" width="0" height="8" rx="3" fill="#b4efa3" />
      <text id="caseProgressText" x="1024" y="420" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#9cb2ab">0 / 8</text>
    </g>

    <!-- ==================== LAYER 7: 蒸汽、差分卡尺、隐藏隔板与拒签印章 ==================== -->
    <g id="layerOverlays">
      <!-- 蒸汽喷射图层 -->
      <g id="steamLayer"></g>

      <!-- 公开差异 A (public_dup_mid): 精密红色差分卡尺，框定 [1] 与 [2] -->
      <g id="diffCaliperDup" opacity="0">
        <path id="dupCaliperPath" d="M 355 198 L 355 178 L 505 178 L 505 198" fill="none" stroke="#fb9873" stroke-width="3" />
        <polygon points="355,204 348,192 362,192" fill="#b4efa3" />
        <polygon id="dupCaliperTip" points="505,204 498,192 512,192" fill="#fb9873" />
        <rect id="dupCaliperFrame" x="275" y="144" width="310" height="28" rx="6" fill="#2a1613" stroke="#fb9873" stroke-width="1.8" />
        <text id="dupCaliperText" x="430" y="162" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#fb9873"></text>
      </g>

      <!-- 公开差异 B (public_not_found): 校准光束照亮被漏检的 [1] -->
      <g id="diffBeamMiss" opacity="0">
        <polygon points="335,148 375,148 415,206 295,206" fill="url(#scanConeAmberGrad)" />
        <rect x="215" y="144" width="280" height="28" rx="6" fill="#2a1613" stroke="#fb9873" stroke-width="1.8" />
        <text x="355" y="162" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#fb9873">漏检目标 · k=2 位于 [1]（实际 -1 ≠ 期望 1）</text>
      </g>

      <!-- 运行急停 (runtime_error): 顶部红线压力表与警报灯 -->
      <g id="runtimeGauge" transform="translate(580, 174)" opacity="0">
        <rect x="-195" y="-22" width="390" height="44" rx="8" fill="#291412" stroke="#d94f4f" stroke-width="2.2" />
        <circle cx="-172" cy="0" r="7" fill="#d94f4f" />
        <circle cx="172" cy="0" r="7" fill="#d94f4f" />
        <text x="0" y="5" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="13.5" font-weight="700" fill="#fb9873">检索机构急停 · 紧急泄压</text>
      </g>

      <!-- 隐藏边界未通过 (hidden_fail) Phase 2: 密封暗铜隔板（彻底遮蔽公开仓位数字，绝不伪造隐藏数据） -->
      <g id="hiddenBulkhead" transform="translate(0, -220)" opacity="0">
        <rect x="122" y="186" width="916" height="162" rx="10" fill="#141d1b" stroke="#9d7948" stroke-width="2.6" />
        <!-- 铆接暗铜护板条纹 -->
        <line x1="136" y1="204" x2="1024" y2="204" stroke="#635943" stroke-width="1.5" />
        <line x1="136" y1="330" x2="1024" y2="330" stroke="#635943" stroke-width="1.5" />
        <text x="580" y="232" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="13" font-weight="700" fill="#edcc83">HIDDEN VERIFICATION BULKHEAD · 隐藏用例密封校验舱</text>
        <!-- 隐藏总线进度槽（0/8 -> 4/8） -->
        <rect x="290" y="250" width="580" height="22" rx="6" fill="#0b1210" stroke="#635943" stroke-width="1.6" />
        <rect id="hiddenMeterFill" x="293" y="253" width="0" height="16" rx="4" fill="#fb9873" />
        <text id="hiddenMeterLabel" x="580" y="298" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="14" font-weight="700" fill="#fb9873">隐藏边界校验</text>
        <text x="580" y="320" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" fill="#f4edda">隐藏用例未通过</text>
      </g>

      <!-- 编译拒签 (compile_error): 1.15s 冷态琥珀锈红印章铭板 -->
      <g id="compileOverlay" opacity="0">
        <rect x="0" y="0" width="1160" height="460" fill="#0b1210" opacity="0.54" />
        <g id="compileCard" transform="translate(580, 224)">
          <rect x="-265" y="-82" width="530" height="164" rx="10" fill="#182220" stroke="#fb9873" stroke-width="2.4" />
          <rect x="-259" y="-76" width="518" height="32" rx="6" fill="#233029" />
          <text x="-242" y="-56" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="13" font-weight="700" fill="#edcc83">检索机构拒签 · 编译未通过</text>
          <text x="242" y="-56" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#fb9873">STAGE: COMPILE · 冷态拦截</text>

          <rect x="-244" y="-30" width="488" height="60" rx="6" fill="#0d1513" stroke="#635943" stroke-width="1.4" />
          <text x="-228" y="-2" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#f4edda">main.c · COMPILE</text>
          <line id="compileScanLine" x1="-228" y1="-24" x2="-228" y2="24" stroke="#edcc83" stroke-width="2.4" />
          <text id="compileCaret" x="-16" y="19" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#fb9873" opacity="0">^</text>

          <text id="compileDiagnostic" x="-244" y="56" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" fill="#fb9873">查看判题报告</text>
          <g id="compileStamp" transform="translate(166, 50) rotate(-6)" opacity="0">
            <rect x="-76" y="-16" width="152" height="32" rx="5" fill="#3a1c16" stroke="#fb9873" stroke-width="2" />
            <text x="0" y="5" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#f4edda">拒签 · 引擎未点火</text>
          </g>
        </g>
      </g>
    </g>
  </g>
</svg>
`,wt=`<svg id="sceneSvg" viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A2-03 中央订单调度枢纽 Boss 机械动画">
  <defs>
    <!-- 环境与金属渐变 -->
    <linearGradient id="bgHallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#101816" />
      <stop offset="50%" stop-color="#182220" />
      <stop offset="100%" stop-color="#0d1413" />
    </linearGradient>
    <linearGradient id="goldenSkyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2b453e" />
      <stop offset="45%" stop-color="#5d4c2c" />
      <stop offset="82%" stop-color="#9d7948" />
      <stop offset="100%" stop-color="#edcc83" />
    </linearGradient>
    <linearGradient id="bronzeDoorGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3c2f1d" />
      <stop offset="45%" stop-color="#25211a" />
      <stop offset="100%" stop-color="#151917" />
    </linearGradient>
    <linearGradient id="brassBoltGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#edcc83" />
      <stop offset="45%" stop-color="#9d7948" />
      <stop offset="100%" stop-color="#584020" />
    </linearGradient>
    <linearGradient id="crateBrassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c99f62" />
      <stop offset="52%" stop-color="#876335" />
      <stop offset="100%" stop-color="#4b3519" />
    </linearGradient>
    <linearGradient id="cratePassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3a6e56" />
      <stop offset="55%" stop-color="#1f4134" />
      <stop offset="100%" stop-color="#12261e" />
    </linearGradient>
    <linearGradient id="crateErrGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8b4634" />
      <stop offset="55%" stop-color="#52241b" />
      <stop offset="100%" stop-color="#2e130e" />
    </linearGradient>
    <linearGradient id="conduitEnergyV" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="55%" stop-color="#b4efa3" />
      <stop offset="100%" stop-color="#f4edda" />
    </linearGradient>
    <linearGradient id="volRayGrad" x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="#edcc83" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#182220" stop-opacity="0" />
    </linearGradient>
    <clipPath id="vaultOpeningClip">
      <rect x="702" y="84" width="376" height="236" rx="6" />
    </clipPath>
    <clipPath id="chamberAreaClip">
      <rect x="68" y="166" width="590" height="164" rx="8" />
    </clipPath>
  </defs>

  <!-- ==================== LAYER 1: 宏大中央调度大厅背景 ==================== -->
  <g id="layerBackdrop">
    <rect x="0" y="0" width="1160" height="475" fill="url(#bgHallGrad)" />

    <!-- 左右立柱内嵌巨型古铜齿轮 -->
    <g id="bgGearLeft" transform="translate(122, 225)"></g>
    <g id="bgGearRight" transform="translate(1038, 225)"></g>

    <!-- 高耸穹顶古铜拱肋与远景高架桥剪影 -->
    <g fill="none" stroke="#635943" stroke-opacity="0.32" stroke-width="3.5">
      <path d="M 62 340 Q 190 12 580 10 Q 970 12 1098 340" />
      <path d="M 155 340 Q 275 48 580 42 Q 885 48 1005 340" stroke-width="2.2" stroke-opacity="0.22" />
    </g>
    <!-- 远景高架货运轨道剪影 -->
    <g opacity="0.25" fill="none" stroke="#8ee6cd" stroke-width="1.5">
      <line x1="65" y1="62" x2="1095" y2="62" stroke-dasharray="12 8" />
      <path d="M 220 62 L 220 340 M 440 62 L 440 340 M 674 62 L 674 340" stroke="#635943" stroke-dasharray="none" />
    </g>
    <!-- 天窗斜向暖金体积光 -->
    <polygon points="360,0 560,0 740,340 420,340" fill="url(#volRayGrad)" />

    <!-- 两侧垂直主以太能源管道 (x=20..48, x=1112..1140) -->
    <g id="flankConduits">
      <!-- 左侧管道 -->
      <rect x="20" y="20" width="28" height="435" rx="7" fill="#101816" stroke="#9d7948" stroke-width="2" />
      <rect x="27" y="32" width="14" height="411" rx="3" fill="#0b1210" stroke="#635943" stroke-width="1" />
      <rect id="conduitLeftFill" x="28" y="442" width="12" height="0" rx="3" fill="url(#conduitEnergyV)" />
      <g id="leftBeads" opacity="0" fill="#f4edda">
        <circle id="lBead0" cx="34" cy="400" r="3.5" />
        <circle id="lBead1" cx="34" cy="260" r="3.5" />
        <circle id="lBead2" cx="34" cy="120" r="3.5" />
      </g>
      <g fill="#635943">
        <rect x="17" y="106" width="34" height="6" rx="2" />
        <rect x="17" y="228" width="34" height="6" rx="2" />
        <rect x="17" y="350" width="34" height="6" rx="2" />
      </g>

      <!-- 右侧管道 -->
      <rect x="1112" y="20" width="28" height="435" rx="7" fill="#101816" stroke="#9d7948" stroke-width="2" />
      <rect x="1119" y="32" width="14" height="411" rx="3" fill="#0b1210" stroke="#635943" stroke-width="1" />
      <rect id="conduitRightFill" x="1120" y="442" width="12" height="0" rx="3" fill="url(#conduitEnergyV)" />
      <g id="rightBeads" opacity="0" fill="#f4edda">
        <circle id="rBead0" cx="1126" cy="400" r="3.5" />
        <circle id="rBead1" cx="1126" cy="260" r="3.5" />
        <circle id="rBead2" cx="1126" cy="120" r="3.5" />
      </g>
      <g fill="#635943">
        <rect x="1109" y="106" width="34" height="6" rx="2" />
        <rect x="1109" y="228" width="34" height="6" rx="2" />
        <rect x="1109" y="350" width="34" height="6" rx="2" />
      </g>
    </g>

    <!-- 顶部状态横幅槽 (y=18..52) -->
    <g transform="translate(580, 34)">
      <rect id="bannerBg" x="-310" y="-17" width="620" height="34" rx="7" fill="#131c1a" stroke="#9d7948" stroke-width="1.8" />
      <text id="bannerText" x="0" y="5" text-anchor="middle" font-family="Songti SC, SimSun, serif" font-size="14.5" font-weight="700" fill="#edcc83">中央订单失序，总仓闸门封锁。</text>
    </g>
  </g>

  <!-- ==================== LAYER 2: 总仓巨型黄铜闸门与浮空城远景 (x=690..1090, y=72..330) ==================== -->
  <g id="layerVaultGate">
    <!-- 闸门厚重古铜外框 -->
    <rect x="690" y="72" width="400" height="258" rx="10" fill="#141e1c" stroke="#9d7948" stroke-width="2.6" />
    <text x="890" y="81" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="9.5" font-weight="700" fill="#edcc83">CENTRAL TREASURY VAULT GATE</text>

    <!-- 闸门内部：浮空城黄金输水渠、高架铜桥与金色尖塔远景（开门后显现） -->
    <g clip-path="url(#vaultOpeningClip)">
      <rect x="702" y="84" width="376" height="236" fill="url(#goldenSkyGrad)" />
      <!-- 浮空城暖金光晕 -->
      <circle id="citySunGlow" cx="890" cy="186" r="110" fill="#edcc83" opacity="0.32" />
      <!-- 远景浮空岛与尖塔群 -->
      <path d="M 702 320 L 702 228 L 732 216 L 748 164 L 764 216 L 800 205 L 822 142 L 842 204 L 876 190 L 890 118 L 904 190 L 940 202 L 964 148 L 986 206 L 1022 215 L 1038 170 L 1054 222 L 1078 232 L 1078 320 Z" fill="#182b27" />
      <!-- 发光的青绿浮空城货运输水渠与铜拱桥 -->
      <path d="M 702 252 Q 890 220 1078 252 L 1078 272 Q 890 240 702 272 Z" fill="#233029" stroke="#edcc83" stroke-width="1.5" />
      <path d="M 702 258 Q 890 226 1078 258" fill="none" stroke="#8ee6cd" stroke-width="4" />
      <!-- 桥拱与金色灯火 -->
      <g fill="#edcc83" opacity="0.85">
        <rect x="888" y="138" width="4" height="10" />
        <rect x="888" y="156" width="4" height="10" />
        <rect x="820" y="164" width="3" height="8" />
        <rect x="962" y="168" width="3" height="8" />
        <circle cx="775" cy="242" r="2.2" />
        <circle cx="835" cy="236" r="2.2" />
        <circle cx="890" cy="234" r="2.5" />
        <circle cx="945" cy="236" r="2.2" />
        <circle cx="1005" cy="242" r="2.2" />
      </g>

      <!-- 左右对开重型黄铜双扇闸门 -->
      <g id="vaultDoorLeft" transform="translate(0, 0)">
        <rect x="702" y="84" width="188" height="236" fill="url(#bronzeDoorGrad)" stroke="#9d7948" stroke-width="2" />
        <!-- 雕刻几何锁环左半 -->
        <path d="M 890 144 A 58 58 0 0 0 890 260" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0.65" />
        <path d="M 890 164 A 38 38 0 0 0 890 240" fill="none" stroke="#9d7948" stroke-width="2" opacity="0.7" />
        <rect x="716" y="100" width="154" height="204" fill="none" stroke="#635943" stroke-width="1.4" />
      </g>
      <g id="vaultDoorRight" transform="translate(0, 0)">
        <rect x="890" y="84" width="188" height="236" fill="url(#bronzeDoorGrad)" stroke="#9d7948" stroke-width="2" />
        <!-- 雕刻几何锁环右半 -->
        <path d="M 890 144 A 58 58 0 0 1 890 260" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0.65" />
        <path d="M 890 164 A 38 38 0 0 1 890 240" fill="none" stroke="#9d7948" stroke-width="2" opacity="0.7" />
        <rect x="910" y="100" width="154" height="204" fill="none" stroke="#635943" stroke-width="1.4" />
      </g>
    </g>

    <!-- 3 根横跨门缝的重型黄铜锁栓（#1, #2, #3） -->
    <g id="vaultBoltsGroup">
      <!-- 锁栓 #1 (对应分组 A · 值 1) -->
      <g id="bolt0" transform="translate(0, 0)">
        <rect x="814" y="118" width="152" height="22" rx="4" fill="url(#brassBoltGrad)" stroke="#edcc83" stroke-width="1.6" />
        <circle id="boltLed0" cx="890" cy="129" r="5" fill="#fb9873" />
        <text x="842" y="133" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" font-weight="700" fill="#182220">#1</text>
      </g>
      <!-- 锁栓 #2 (对应分组 B · 值 2) -->
      <g id="bolt1" transform="translate(0, 0)">
        <rect x="814" y="191" width="152" height="22" rx="4" fill="url(#brassBoltGrad)" stroke="#edcc83" stroke-width="1.6" />
        <circle id="boltLed1" cx="890" cy="202" r="5" fill="#fb9873" />
        <text x="842" y="206" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" font-weight="700" fill="#182220">#2</text>
      </g>
      <!-- 锁栓 #3 (对应分组 C · 值 3) -->
      <g id="bolt2" transform="translate(0, 0)">
        <rect x="814" y="264" width="152" height="22" rx="4" fill="url(#brassBoltGrad)" stroke="#edcc83" stroke-width="1.6" />
        <circle id="boltLed2" cx="890" cy="275" r="5" fill="#fb9873" />
        <text x="842" y="279" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" font-weight="700" fill="#182220">#3</text>
      </g>
    </g>

    <!-- 门缝乱序互锁卡钳（仅 public_unsorted 态显示） -->
    <g id="unsortedInterlock" opacity="0">
      <rect x="802" y="108" width="176" height="188" rx="8" fill="rgba(251,152,115,0.12)" stroke="#fb9873" stroke-width="2.6" stroke-dasharray="8 5" />
      <rect x="786" y="186" width="208" height="32" rx="6" fill="#2a1613" stroke="#fb9873" stroke-width="1.8" />
      <text x="890" y="206" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12.5" font-weight="700" fill="#fb9873">未按订单值升序输出</text>
    </g>
  </g>

  <!-- ==================== LAYER 3: 上部进料与分序导轨 (x=68..658, y=72..148) ==================== -->
  <g id="layerGantry">
    <rect x="68" y="72" width="590" height="74" rx="8" fill="#131c1a" stroke="#9d7948" stroke-width="2" />
    <!-- 内部导轨横梁 -->
    <line x1="84" y1="132" x2="642" y2="132" stroke="#635943" stroke-width="4" />
    <line x1="84" y1="131" x2="642" y2="131" stroke="#9d7948" stroke-width="1.5" />
    <text x="82" y="88" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" font-weight="700" fill="#9eb4ad">INTAKE &amp; SORTING GANTRY<tspan data-public-reading=""> · [3, 1, 3, 2, 1]</tspan></text>
    <text id="gantryPhaseTag" x="644" y="88" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" font-weight="700" fill="#edcc83">STANDBY</text>

    <!-- 5 个导轨槽位指示点 -->
    <g fill="#233029" stroke="#635943" stroke-width="1">
      <circle cx="132" cy="132" r="4" />
      <circle cx="248" cy="132" r="4" />
      <circle cx="364" cy="132" r="4" />
      <circle cx="480" cy="132" r="4" />
      <circle cx="596" cy="132" r="4" />
    </g>

    <!-- 紧急制动黄铜卡钳（仅 runtime_error 态夹紧） -->
    <g id="brakeCalipers" opacity="0">
      <rect x="292" y="92" width="16" height="44" rx="3" fill="#4a2119" stroke="#fb9873" stroke-width="2" />
      <rect x="420" y="92" width="16" height="44" rx="3" fill="#4a2119" stroke="#fb9873" stroke-width="2" />
    </g>
  </g>

  <!-- ==================== LAYER 4: 三联聚合计量仓 (x=68..658, y=166..330) ==================== -->
  <g id="layerChambers">
    <!-- 连接计量仓到右侧锁栓的 3 条信号能量导管 -->
    <g fill="none" stroke="#635943" stroke-width="3">
      <path d="M 658 194 L 674 194 L 674 129 L 690 129" />
      <path d="M 658 248 L 678 248 L 678 202 L 690 202" />
      <path d="M 658 302 L 682 302 L 682 275 L 690 275" />
    </g>
    <g fill="none" stroke-width="3">
      <path id="wireBolt0" d="M 658 194 L 674 194 L 674 129 L 690 129" stroke="#8ee6cd" opacity="0" />
      <path id="wireBolt1" d="M 658 248 L 678 248 L 678 202 L 690 202" stroke="#8ee6cd" opacity="0" />
      <path id="wireBolt2" d="M 658 302 L 682 302 L 682 275 L 690 275" stroke="#8ee6cd" opacity="0" />
    </g>

    <!-- 3 座计量仓（JS 生成内部引用，确保零重叠） -->
    <g id="chambersContainer"></g>

    <!-- 5 只动态古铜订单货柜容器（位于导轨与计量仓之上） -->
    <g id="cratesLayer"></g>

    <!-- 教学模式专属高亮标牌：「末尾强制结算 · 无后续切换」 -->
    <g id="tailFlushCallout" transform="translate(560, 174)" opacity="0">
      <rect x="-98" y="-16" width="196" height="32" rx="6" fill="#182b27" stroke="#edcc83" stroke-width="2" />
      <text x="0" y="4" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11.5" font-weight="700" fill="#edcc83">末尾强制结算 · 无后续切换</text>
    </g>

    <!-- 公开漏末组专属告警标牌：「末尾分组漏输出」 -->
    <g id="tailDroppedTag" transform="translate(560, 174)" opacity="0">
      <rect x="-78" y="-16" width="156" height="32" rx="6" fill="#2d1512" stroke="#fb9873" stroke-width="2" />
      <text x="0" y="4" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#fb9873">末尾分组漏输出</text>
    </g>

    <!-- ==================== LAYER 6: 隐藏边界密封隔板 (仅 hidden_fail 降下) ==================== -->
    <g clip-path="url(#chamberAreaClip)">
      <g id="hiddenShutter" transform="translate(0, -172)" opacity="0">
        <rect x="68" y="166" width="590" height="164" rx="8" fill="#151f1d" stroke="#9d7948" stroke-width="2.6" />
        <line x1="82" y1="184" x2="644" y2="184" stroke="#635943" stroke-width="1.5" />
        <line x1="82" y1="312" x2="644" y2="312" stroke="#635943" stroke-width="1.5" />
        <text x="363" y="216" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="13" font-weight="700" fill="#edcc83">HIDDEN BOUNDARY SHUTTER · 隐藏密封舱</text>
        <rect x="148" y="232" width="430" height="20" rx="5" fill="#0d1413" stroke="#635943" stroke-width="1.4" />
        <rect id="hiddenShutterBar" x="151" y="235" width="0" height="14" rx="3" fill="#fb9873" />
        <text id="hiddenShutterSeal" x="363" y="276" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12.5" font-weight="700" fill="#fb9873">隐藏边界校验</text>
        <text x="363" y="298" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11.5" fill="#f4edda">隐藏用例未通过</text>
      </g>
    </g>
  </g>

  <!-- ==================== LAYER 5: 底部遥测与调度清单铭牌 (x=68..1090, y=344..456) ==================== -->
  <g id="layerTelemetry">
    <rect x="68" y="344" width="1022" height="112" rx="9" fill="#131c1a" stroke="#9d7948" stroke-width="2" />

    <!-- 左栏：PlayerJudgeReport 状态与诊断 -->
    <rect x="80" y="355" width="356" height="90" rx="6" fill="#0d1413" stroke="#635943" stroke-width="1.3" />
    <rect id="teleBadgeBg" x="92" y="365" width="156" height="22" rx="4" fill="#233029" stroke="#edcc83" stroke-width="1.2" />
    <text id="teleBadgeText" x="170" y="380" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11.5" font-weight="700" fill="#edcc83">故障入场</text>
    <text id="teleStatusCode" x="424" y="380" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="10.5" fill="#8ee6cd">stage: prepare</text>
    <text id="teleMainLine" x="92" y="408" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12.5" font-weight="700" fill="#f4edda">中央订单失序，总仓闸门封锁。</text>
    <text id="teleSubLine" x="92" y="432" font-family="Cascadia Code, Consolas, monospace" font-size="11" fill="#9eb4ad">public-01: 5 | 3 1 3 2 1</text>

    <!-- 中栏：期望 vs 实际输出清单 -->
    <rect x="448" y="355" width="376" height="90" rx="6" fill="#0d1413" stroke="#635943" stroke-width="1.3" />
    <text data-public-reading="" x="462" y="375" font-family="Cascadia Code, Consolas, monospace" font-size="11" font-weight="700" fill="#9d7948">期望输出 (EXPECTED)</text>
    <text data-public-reading="" x="646" y="375" font-family="Cascadia Code, Consolas, monospace" font-size="11" font-weight="700" fill="#9d7948">实际输出 (ACTUAL)</text>
    <line x1="634" y1="364" x2="634" y2="436" stroke="#635943" stroke-width="1" stroke-dasharray="4 3" />
    <text data-public-reading="" x="462" y="396" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#8ee6cd">L1: 1 2</text>
    <text data-public-reading="" x="462" y="414" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#8ee6cd">L2: 2 1</text>
    <text data-public-reading="" x="462" y="432" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#8ee6cd">L3: 3 2</text>

    <text id="actLine1" x="646" y="396" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#9eb4ad">L1: --</text>
    <text id="actLine2" x="646" y="414" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#9eb4ad">L2: --</text>
    <text id="actLine3" x="646" y="432" font-family="Cascadia Code, Consolas, monospace" font-size="12" fill="#9eb4ad">L3: --</text>

    <!-- 右栏：通过计数与总仓状态 -->
    <rect x="836" y="355" width="242" height="90" rx="6" fill="#0d1413" stroke="#635943" stroke-width="1.3" />
    <text x="850" y="377" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="11.5" fill="#9eb4ad">校验进度 (passed / total)</text>
    <text id="teleCountText" x="1064" y="382" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="18" font-weight="700" fill="#edcc83">0 / 8</text>
    <rect x="850" y="394" width="214" height="14" rx="4" fill="#182220" stroke="#635943" stroke-width="1" />
    <rect id="teleCountBar" x="852" y="396" width="0" height="10" rx="3" fill="#b4efa3" />
    <text id="teleVaultState" x="850" y="431" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#fb9873">VAULT: SEALED (3 BOLTS)</text>
  </g>

  <!-- ==================== 蒸汽、编译拒签与 Boss 终局丝带层 ==================== -->
  <g id="steamLayer"></g>

  <!-- 编译错误冷态拒签铭板 (1.15s) -->
  <g id="compileOverlay" opacity="0">
    <rect x="0" y="0" width="1160" height="475" fill="#0d1413" opacity="0.54" />
    <g id="compileCard" transform="translate(580, 212)">
      <rect x="-270" y="-82" width="540" height="164" rx="10" fill="#182220" stroke="#fb9873" stroke-width="2.4" />
      <rect x="-264" y="-76" width="528" height="32" rx="6" fill="#233029" />
      <text x="-246" y="-56" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="13" font-weight="700" fill="#edcc83">编译未通过，中央调度枢纽拒签。</text>
      <text x="246" y="-56" text-anchor="end" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#fb9873">stage: compile · 铭板拒签</text>

      <rect x="-246" y="-30" width="492" height="60" rx="6" fill="#0d1413" stroke="#635943" stroke-width="1.4" />
      <text x="-230" y="-2" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#f4edda">main.c · COMPILE</text>
      <line id="compileScanLine" x1="-230" y1="-24" x2="-230" y2="24" stroke="#edcc83" stroke-width="2.4" />
      <text id="compileCaret" x="48" y="19" font-family="Cascadia Code, Consolas, monospace" font-size="14" font-weight="700" fill="#fb9873" opacity="0">^</text>

      <text id="compileDiagnostic" x="-246" y="56" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" fill="#fb9873">查看判题报告</text>
      <g id="compileStamp" transform="translate(174, 50) rotate(-6)" opacity="0">
        <rect x="-72" y="-16" width="144" height="32" rx="5" fill="#3a1c16" stroke="#fb9873" stroke-width="2" />
        <text x="0" y="5" text-anchor="middle" font-family="Segoe UI, Microsoft YaHei UI, sans-serif" font-size="12" font-weight="700" fill="#f4edda">冷态拦截 · 未点火</text>
      </g>
    </g>
  </g>

  <!-- Boss 通关剧院级结算丝带 (4.2s - 6.5s) -->
  <g id="bossFinaleRibbon" transform="translate(580, 202)" opacity="0">
    <rect x="-350" y="-92" width="700" height="184" rx="12" fill="rgba(16, 26, 24, 0.94)" stroke="#edcc83" stroke-width="2.4" />
    <rect x="-342" y="-84" width="684" height="168" rx="8" fill="none" stroke="#8ee6cd" stroke-width="1" stroke-opacity="0.45" />
    <text x="0" y="-56" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="11.5" font-weight="700" fill="#8ee6cd">A2 LOGISTICS CHAPTER CLEARED · 中央总仓解封</text>

    <text id="finaleLine1" x="0" y="-22" text-anchor="middle" font-family="Songti SC, SimSun, serif" font-size="18" font-weight="700" fill="#f4edda" opacity="0">订单归序，中央调度重新接管。</text>
    <text id="finaleLine2" x="0" y="8" text-anchor="middle" font-family="Songti SC, SimSun, serif" font-size="18" font-weight="700" fill="#edcc83" opacity="0">黄铜锁栓退回，总仓闸门开启。</text>
    <text id="finaleLine3" x="0" y="38" text-anchor="middle" font-family="Songti SC, SimSun, serif" font-size="18" font-weight="700" fill="#b9f6a1" opacity="0">万千货轨重鸣，浮空城物资复流。</text>

    <g id="finaleSettlement" opacity="0">
      <rect x="-270" y="54" width="540" height="28" rx="6" fill="#1d332a" stroke="#b4efa3" stroke-width="1.5" />
      <text id="finaleSettlementText" x="0" y="72" text-anchor="middle" font-family="Cascadia Code, Consolas, monospace" font-size="12" font-weight="700" fill="#b9f6a1"></text>
    </g>
  </g>
</svg>
`,kt={"E-A2-01":{art:mt,mount:gt,lessons:[{id:"bubble",title:"冒泡排序"},{id:"selection",title:"选择排序"}]},"E-A2-02":{art:Ct,mount:bt,lessons:[{id:"binary",title:"二分查找"},{id:"linear",title:"顺序查找"}]},"E-A2-03":{art:wt,mount:yt,lessons:[{id:"aggregate",title:"分组汇总"}]}},nt="(prefers-reduced-motion: reduce)";function St({level:n,stage:A,run:U,speed:a,obscured:v,openReport:C,onFinish:k}){const N=kt[n],D="logistics-"+Z.useId().replace(/[^\w-]/g,"")+"-",E=Z.useRef(null),_=Z.useRef(void 0),P=Z.useRef(void 0),[V,z]=Z.useState(),W=V?.run===U?V.algorithm:void 0,x=Z.useMemo(()=>xt(n,A.stdin,U,W!==void 0),[n,A.stdin,U,W]),[R,T]=Z.useState(()=>matchMedia(nt).matches),[B,p]=Z.useState(()=>document.hidden),H=a===2?2:1,r=a===0||R,S=v||B,Y=Z.useRef({rate:H,reduced:r,blocked:S,obscured:v}),J=Z.useRef({onFinish:k,run:U});J.current={onFinish:k,run:U},Z.useLayoutEffect(()=>{const g=E.current;if(g)return _.current=N.mount(ut(g,N.art,D)),()=>{_.current=void 0,g.replaceChildren()}},[N,D]),Z.useLayoutEffect(()=>{const g=matchMedia(nt);function h(){T(g.matches)}function I(){P.current?.clock.setBlocked(document.hidden||Y.current.obscured),p(document.hidden)}function L(){P.current?.clock.setBlocked(!0)}return g.addEventListener("change",h),document.addEventListener("visibilitychange",I),window.addEventListener("pagehide",L),window.addEventListener("pageshow",I),()=>{g.removeEventListener("change",h),document.removeEventListener("visibilitychange",I),window.removeEventListener("pagehide",L),window.removeEventListener("pageshow",I)}},[]),Z.useLayoutEffect(()=>{Y.current={rate:H,reduced:r,blocked:S,obscured:v};const g=P.current;g&&(g.clock.setRate(H),g.clock.setBlocked(S),r&&!S&&g.clock.seek(g.end))},[H,r,S,v]),Z.useLayoutEffect(()=>{const g=_.current;if(!g)return;const h=x.state==="intro"&&U.state!=="idle"?0:g.duration(x.state,W);let I=!1;const L=lt(h,t=>{if(g.draw(t.time,h,x,W,Y.current.reduced),!I&&!Y.current.blocked&&!t.playing&&t.time>=h){const o=J.current.run;(x.state==="passed"||x.state==="boss_clear")&&o.state==="result"&&o.report.source!=="trusted_fixture"&&(I=!0,J.current.onFinish(o.report))}});P.current={clock:L,end:h};const F=Y.current;return L.setRate(F.rate),L.setBlocked(F.blocked||document.hidden),F.reduced||h===0?L.seek(h):L.play(),()=>{L.dispose(),P.current=void 0}},[x,W,N,U.state]);const b=()=>P.current?.clock;return $.jsxs("div",{className:"logistics-stage","data-scene":n,"data-logistics-state":x.state,"data-conceal-public":x.concealPublic?"":void 0,children:[$.jsx("div",{className:"logistics-frame",children:$.jsx("div",{className:"logistics-art",ref:E})}),$.jsxs("div",{className:"logistics-status",children:[$.jsxs("p",{role:"status",children:[$.jsx("strong",{children:x.status}),x.count&&$.jsxs("span",{children:["通过 ",x.count," 组用例"]})]}),x.detail&&$.jsx("p",{children:x.detail})]}),$.jsx("div",{className:"logistics-controls",children:$.jsxs("div",{className:"logistics-buttons",role:"group","aria-label":"教学演示",children:[N.lessons.map(g=>$.jsxs("button",{type:"button","aria-pressed":W===g.id,disabled:S||U.state==="pending"||r&&W===g.id,onClick:()=>W===g.id?b()?.play(!0):z({run:U,algorithm:g.id}),children:["演示",g.title]},g.id)),W&&$.jsx("button",{type:"button",disabled:S,onClick:()=>z(void 0),children:"结束演示"}),U.state!=="idle"&&$.jsx("button",{type:"button",onClick:C,children:"判题报告"})]})}),!x.concealPublic&&$.jsxs("details",{className:"logistics-sample",open:x.publicOutput?!0:void 0,children:[$.jsx("summary",{children:x.publicOutput?"公开样例回执":"公开样例"}),$.jsxs("div",{className:"console-results",children:[$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例输入"}),$.jsx("pre",{children:A.stdin})]}),x.publicOutput&&$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例实际输出"}),$.jsx("pre",{children:x.publicOutput.actual||"（空）"})]}),$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例预期输出"}),$.jsx("pre",{children:x.publicOutput?.expected??A.stdout})]})]})]})]})}export{St as LogisticsStage};
