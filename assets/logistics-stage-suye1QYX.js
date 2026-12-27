import{a as at,b as st,r as J,j as P,c as lt}from"./main-BxeYHnjk.js";import"./index-DZ_an_6q.js";const dt={"E-A2-01":{intro:"货柜序列失衡",compile:"分拣机构拒签",runtime:"分拣机构急停"},"E-A2-02":{intro:"仓储索引失灵",compile:"检索机构拒签",runtime:"检索机构急停"},"E-A2-03":{intro:"中央订单失序，总仓闸门封锁。",compile:"编译未通过，中央调度枢纽拒签。",runtime:"运行异常或超时，总仓机构急停。"}},ct=new Set(["runtime_error","timeout","memory_limit","output_limit"]),it=o=>o.match(/[^\x09-\x0d\x20]+/g)??[],tt=(o,k)=>o.length===k.length&&o.every((D,r)=>D===k[r]);function ft(o,k,D,r){const H=it(D),m=it(r);if(o==="E-A2-01"&&m.length>0){const w=m.slice().reverse();if(!tt(m,w)&&tt(H,w))return{state:"public_desc",status:"公开样例差异 · 货柜输出降序"};const N=[...new Set(m)];if(N.length<m.length&&tt(H,N))return{state:"public_dedup",status:"公开样例差异 · 重复货柜缺位"}}if(o==="E-A2-02"&&m.length===1&&H.length===1){const[w,...N]=it(k),O=N.slice(0,Number(w)),R=N[O.length],U=Number(m[0]);if(R!==void 0&&U>=0&&O[U]===R){if(H[0]==="-1")return{state:"public_not_found",status:"公开样例差异 · 漏检目标"};const _=/^\d+$/.test(H[0])?Number(H[0]):-1;if(_>U&&_<O.length&&O[_]===R)return{state:"public_dup_mid",status:"公开样例差异 · 返回了后续下标",laterIndex:_}}}if(o==="E-A2-03"&&m.length>=4&&m.length%2===0){if(tt(H,m.slice(0,-2)))return{state:"public_tail_dropped",status:"公开样例差异 · 漏末尾组"};if(H.length===m.length&&!tt(H,m)){const w=O=>O.filter((R,U)=>U%2===0).map((R,U)=>R+" "+O[U*2+1]),N=w(H);if(tt(N.slice().sort(),w(m).sort()))return{state:"public_unsorted",status:"公开样例差异 · 订单值未升序",groups:N}}}return{state:"public_difference",status:"公开样例差异"}}function ht(o){const k=o.settlement;if(k)return k.awarded?"首通结算：+"+k.xp+" XP · +"+k.parts+" 零件"+(k.next==="E-A3-01"?" · 下一章：A3 观测区 (E-A3-01)":""):"本关奖励已入账"}function xt(o,k,D,r=!1){const H=dt[o],m={state:"intro",status:H.intro,detail:"",count:"",ratio:0,concealPublic:!1};if(r)return{...m,state:"teaching",status:"教学演示"};if(D.state!=="result"){if(D.state==="idle")return m;const U=at(D,!1);return{...m,status:U.label,detail:D.state==="error"?D.message:U.direction}}const w=D.report;if(w.source==="trusted_fixture")return m;const N=w.caseScope==="hidden",O=w.total!==void 0&&w.passed!==void 0,R={...m,status:st(w).label,concealPublic:N,count:O?w.passed+" / "+w.total:"",ratio:w.total&&w.passed!==void 0?w.passed/w.total:0,passed:w.passed};if(w.status==="compile_error"||w.status==="compile_timeout"){const U=N?"":w.diagnostics?.split(/\r?\n/).find(_=>_.trim())||w.message||R.status;return{...R,state:"compile_error",status:H.compile,detail:U}}if(ct.has(w.status))return{...R,state:"runtime_error",status:H.runtime,detail:N?"":R.status};if(w.status==="wrong_answer"||w.status==="no_output"){if(N)return{...R,state:"hidden_fail",status:"隐藏用例未通过"};if(w.caseScope!=="public"||!w.visible)return R;const U={actual:w.visible.stdout,expected:w.visible.expected};return{...R,...ft(o,k,U.actual,U.expected),publicOutput:U}}if(w.status==="passed"){const U=!N&&w.visible?{actual:w.visible.stdout,expected:w.visible.expected}:void 0;return w.mode==="sample"?{...R,state:"sample_pass",status:"公开样例通过",publicOutput:U}:{...R,state:o==="E-A2-03"?"boss_clear":"passed",status:o==="E-A2-03"?"全部校验通过，中央物流解除封锁。":"全部校验通过",publicOutput:U,settlementText:o==="E-A2-03"?ht(w):void 0}}return R}const ut="http://www.w3.org/2000/svg";function y(o,k={}){const D=document.createElementNS(ut,o);for(const[r,H]of Object.entries(k))D.setAttribute(r,String(H));return D}function pt(o,k,D){const r=O=>D+O,H=document.createElement("template");H.innerHTML=k.replace(/\bid="([\w-]+)"/g,(O,R)=>'id="'+r(R)+'"').replace(/\bhref="#([\w-]+)"/g,(O,R)=>'href="#'+r(R)+'"').replace(/url\(#([\w-]+)\)/g,(O,R)=>"url(#"+r(R)+")");const m=H.content.firstElementChild;if(!(m instanceof SVGSVGElement))throw new Error("物流工位缺少 SVG 图层。");const w=O=>{const R=m.querySelector("#"+r(O));if(!R)throw new Error("物流工位缺少 SVG 图层："+O);return R};function N(...O){for(const R of O){const U=w(R);U.localName==="text"&&U.setAttribute("data-public-reading","");for(const _ of U.querySelectorAll("text"))_.setAttribute("data-public-reading","")}}return o.replaceChildren(m),{get:w,concealText:N,paint:O=>"url(#"+r(O)+")"}}function gt({get:o,paint:k,concealText:D}){const r=[185,330,475,620,765],H=354,m=300,w=[{id:"c0",val:4,twin:"#1",neg:!1,barH:56},{id:"c1",val:1,twin:"",neg:!1,barH:28},{id:"c2",val:4,twin:"#2",neg:!1,barH:56},{id:"c3",val:-2,twin:"",neg:!0,barH:20},{id:"c4",val:0,twin:"",neg:!1,barH:14}];function N(t,n){const e=t*.86;let l="";for(let c=0;c<n;c++){const a=c/n*Math.PI*2,i=(c+.28)/n*Math.PI*2,M=(c+.52)/n*Math.PI*2,C=(c+.8)/n*Math.PI*2;l+=(c===0?"M ":"L ")+(Math.cos(a)*e).toFixed(1)+" "+(Math.sin(a)*e).toFixed(1)+" ",l+="L "+(Math.cos(i)*t).toFixed(1)+" "+(Math.sin(i)*t).toFixed(1)+" ",l+="L "+(Math.cos(M)*t).toFixed(1)+" "+(Math.sin(M)*t).toFixed(1)+" ",l+="L "+(Math.cos(C)*e).toFixed(1)+" "+(Math.sin(C)*e).toFixed(1)+" "}return l+"Z"}function O(t,n,e){const l=o(t),c=y("g",{class:"gear-rotor"});return c.appendChild(y("path",{d:N(n,e),fill:"#1b2421",stroke:"#635943","stroke-width":"2.2",opacity:"0.52"})),c.appendChild(y("circle",{cx:0,cy:0,r:n*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.4"})),c.appendChild(y("circle",{cx:0,cy:0,r:n*.22,fill:"#111a18",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),l.appendChild(c),c}const R={left:O("bgGearLeft",128,22),top:O("bgGearTop",94,18),right:O("bgGearRight",110,20)},U=o("slotBays"),_=[];r.forEach((t,n)=>{const e=y("g",{transform:`translate(${t}, ${H})`}),l=y("g",{transform:"translate(0, 2)"});l.appendChild(y("rect",{x:-48,y:-6,width:10,height:14,rx:2,fill:"#9d7948",stroke:"#edcc83","stroke-width":"1.2"})),l.appendChild(y("rect",{x:38,y:-6,width:10,height:14,rx:2,fill:"#9d7948",stroke:"#edcc83","stroke-width":"1.2"})),e.appendChild(l),e.appendChild(y("rect",{x:-24,y:28,width:48,height:22,rx:4,fill:"#121a18",stroke:"#635943","stroke-width":"1.4"}));const c=y("text",{x:0,y:43,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"12","font-weight":"700",fill:"#edcc83"});c.textContent=`[${n}]`,e.appendChild(c);const a=y("circle",{cx:0,cy:13,r:4.5,fill:"#354540",stroke:"#635943","stroke-width":"1"});e.appendChild(a),U.appendChild(e),_.push({clamp:l,led:a})});const V=o("hiddenPips"),v=[];[[902,130],[938,130],[974,130],[1010,130],[920,158],[956,158],[992,158]].forEach(([t,n])=>{const e=y("circle",{cx:t,cy:n,r:9.5,fill:"#131d1b",stroke:"#635943","stroke-width":"2"});V.appendChild(e),v.push(e)});const x=o("cratesLayer"),G={};w.forEach(t=>{const n=y("g",{id:`crate-${t.id}`,transform:`translate(${r[0]}, ${m})`}),e=y("rect",{x:-44,y:-48,width:88,height:96,rx:7,fill:t.neg?k("crateNegGrad"):k("crateBrassGrad"),stroke:t.neg?"#8ee6cd":"#edcc83","stroke-width":"2.2"});n.appendChild(e),n.appendChild(y("rect",{x:-16,y:-55,width:32,height:8,rx:3,fill:"#2a2217",stroke:"#edcc83","stroke-width":"1.4"})),[[-36,-40],[36,-40],[-36,40],[36,40]].forEach(([a,i])=>{n.appendChild(y("circle",{cx:a,cy:i,r:2.4,fill:"#21180e"}))}),n.appendChild(y("rect",{x:-34,y:-28,width:8,height:58,rx:2,fill:"#111917",stroke:"#635943","stroke-width":"1"})),n.appendChild(y("rect",{x:-32.5,y:30-t.barH,width:5,height:t.barH,rx:1.5,fill:t.neg?"#8ee6cd":"#edcc83"}));const l=y("text",{x:6,y:9,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"30","font-weight":"700",fill:"#f4edda"});if(l.textContent=String(t.val),n.appendChild(l),t.neg){n.appendChild(y("rect",{x:-14,y:-38,width:38,height:15,rx:3,fill:"#122a27",stroke:"#8ee6cd","stroke-width":"1.2"}));const a=y("text",{x:5,y:-27,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10","font-weight":"700",fill:"#8ee6cd"});a.textContent="NEG",n.appendChild(a)}else if(t.twin){n.appendChild(y("rect",{x:-12,y:-38,width:36,height:15,rx:3,fill:"#2c1e0f",stroke:"#edcc83","stroke-width":"1.2"}));const a=y("text",{x:6,y:-27,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10","font-weight":"700",fill:"#edcc83"});a.textContent=t.twin,n.appendChild(a)}const c=y("rect",{x:-50,y:-54,width:100,height:108,rx:10,fill:"none",stroke:"#b9f6a1","stroke-width":"2.5",opacity:"0"});n.appendChild(c),x.appendChild(n),G[t.id]={g:n,body:e,ring:c,meta:t}});function S(t){const n=w.map(a=>({...a})),e=[];let l=.45;function c(a){a.start=l,a.end=l+a.dur,l=a.end,e.push(a)}if(t==="bubble")for(let a=0;a<n.length-1;a++)for(let i=0;i<n.length-1-a;i++){const M=n[i],C=n[i+1],f=M.val>C.val;if(c({type:"compare",i,j:i+1,snapshot:n.map(d=>d.id),sortedFrom:n.length-a,label:f?`${M.val} > ${C.val} ⇄ 交换 [${i}]↔[${i+1}]`:`${M.val} ≤ ${C.val} ✓ 保持顺序`,dur:.46}),f){const d=n.map(p=>p.id);[n[i],n[i+1]]=[n[i+1],n[i]],c({type:"swap",i,j:i+1,idA:M.id,idB:C.id,before:d,after:n.map(p=>p.id),sortedFrom:n.length-a,label:`吊装交换：${M.val} ⇄ ${C.val}`,dur:.88})}}else for(let a=0;a<n.length-1;a++){let i=a;for(let M=a+1;M<n.length;M++){const C=n[M].val<n[i].val;C&&(i=M),c({type:"compare",i,j:M,snapshot:n.map(f=>f.id),sortedUntil:a,label:C?`发现更小值 ${n[M].val} (位于 [${M}])`:`扫描 [${M}]=${n[M].val} · 当前最小 ${n[i].val}`,dur:.42})}if(i!==a){const M=n.map(d=>d.id),C=n[a],f=n[i];[n[a],n[i]]=[n[i],n[a]],c({type:"swap",i:a,j:i,idA:C.id,idB:f.id,before:M,after:n.map(d=>d.id),sortedUntil:a,label:`选择归位：${f.val} → 槽位 [${a}]`,dur:.92})}}return c({type:"done",snapshot:n.map(a=>a.id),label:"升序完成：-2  0  1  4  4 ✓",dur:.95}),{steps:e,totalDuration:l}}const T={bubble:S("bubble"),selection:S("selection")};function u(t){const n=Math.max(0,Math.min(1,t));return n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2}function j(t){const n=Math.max(0,Math.min(1,t));return 1-Math.pow(1-n,3)}D("slotBays","cratesLayer");const s={shakeGroup:o("shakeGroup"),conduitLeftFill:o("conduitLeftFill"),conduitRightFill:o("conduitRightFill"),conduitBottomFill:o("conduitBottomFill"),dockGlow:o("dockGlow"),gaugeText:o("gaugeText"),gaugeLedL:o("gaugeLedL"),gaugeLedR:o("gaugeLedR"),craneA:o("craneA"),craneARod:o("craneARod"),craneARodHi:o("craneARodHi"),craneAJaw:o("craneAJaw"),craneB:o("craneB"),craneBRod:o("craneBRod"),craneBRodHi:o("craneBRodHi"),craneBJaw:o("craneBJaw"),missingSlotGhost:o("missingSlotGhost"),descScanner:o("descScanner"),descScanLine:o("descScanLine"),descSlopeLine:o("descSlopeLine"),descCaliperBox:o("descCaliperBox"),steamLayer:o("steamLayer"),runtimeWarning:o("runtimeWarning"),warnBeaconL:o("warnBeaconL"),warnBeaconR:o("warnBeaconR"),diagPlaque:o("diagPlaque"),diagBg:o("diagBg"),diagTitle:o("diagTitle"),diagDetail:o("diagDetail"),compileOverlay:o("compileOverlay"),compileCard:o("compileCard"),compileScanLine:o("compileScanLine"),compileCaret:o("compileCaret"),compileStamp:o("compileStamp"),compileDiagnostic:o("compileDiagnostic"),hiddenTowerSub:o("hiddenTowerSub"),hiddenShutter:o("hiddenShutter"),hiddenShutterText:o("hiddenShutterText"),signalWire:o("signalWire"),publicGateGlow:o("publicGateGlow"),publicGateLabel:o("publicGateLabel"),pubDoorL:o("pubDoorL"),pubDoorR:o("pubDoorR")};function B(t,n,e){const l=t==="A"?s.craneA:s.craneB,c=t==="A"?s.craneARod:s.craneBRod,a=t==="A"?s.craneARodHi:s.craneBRodHi,i=t==="A"?s.craneAJaw:s.craneBJaw;l.setAttribute("transform",`translate(${n.toFixed(1)}, 118)`),c.setAttribute("y2",e.toFixed(1)),a.setAttribute("y2",e.toFixed(1)),i.setAttribute("transform",`translate(0, ${e.toFixed(1)})`)}function $(t,n,e,l="default",c=1,a=0){const i=G[t];i.g.setAttribute("transform",`translate(${n.toFixed(1)}, ${e.toFixed(1)})`),i.g.setAttribute("opacity",String(c)),i.ring.setAttribute("opacity",String(a)),l==="pass"?(i.body.setAttribute("fill",k("cratePassGrad")),i.body.setAttribute("stroke","#b4efa3")):l==="err"?(i.body.setAttribute("fill",k("crateErrGrad")),i.body.setAttribute("stroke","#fb9873")):(i.body.setAttribute("fill",i.meta.neg?k("crateNegGrad"):k("crateBrassGrad")),i.body.setAttribute("stroke",i.meta.neg?"#8ee6cd":"#edcc83"))}function Q(t){s.steamLayer.innerHTML="",t.forEach(({x:n,y:e,r:l,o:c,tint:a})=>{c<=.02||s.steamLayer.appendChild(y("circle",{cx:n.toFixed(1),cy:e.toFixed(1),r:l.toFixed(1),fill:a||"#dcece8",opacity:c.toFixed(2)}))})}function g(t){const n=Math.max(0,Math.min(1,t)),e=n*404;s.conduitLeftFill.setAttribute("y",(432-e).toFixed(1)),s.conduitLeftFill.setAttribute("height",e.toFixed(1)),s.conduitRightFill.setAttribute("y",(432-e).toFixed(1)),s.conduitRightFill.setAttribute("height",e.toFixed(1)),s.conduitBottomFill.setAttribute("width",(n*1036).toFixed(1)),s.dockGlow.setAttribute("opacity",(.12+n*.34).toFixed(2))}function L(t,n,e){const l=Math.max(0,Math.min(1,t)),c=l*56;s.pubDoorL.setAttribute("x",(888-c).toFixed(1)),s.pubDoorL.setAttribute("width",Math.max(12,68-c).toFixed(1)),s.pubDoorR.setAttribute("x",(956+c).toFixed(1)),s.pubDoorR.setAttribute("width",Math.max(12,68-c).toFixed(1)),s.publicGateGlow.setAttribute("opacity",(l*.24).toFixed(2)),s.publicGateLabel.textContent=n,s.publicGateLabel.setAttribute("fill",e)}function h(t,n,e="err"){s.diagPlaque.setAttribute("opacity","1");const l=e==="pass"?"#b4efa3":e==="gold"?"#edcc83":"#fb9873";s.diagBg.setAttribute("stroke",l),s.diagTitle.setAttribute("fill",l),s.diagTitle.textContent=t,s.diagDetail.textContent=n}function I(){s.shakeGroup.setAttribute("transform","translate(0,0)"),s.missingSlotGhost.setAttribute("opacity","0"),s.descScanner.setAttribute("opacity","0"),s.runtimeWarning.setAttribute("opacity","0"),s.diagPlaque.setAttribute("opacity","0"),s.compileOverlay.setAttribute("opacity","0"),s.steamLayer.innerHTML="",s.signalWire.setAttribute("stroke-dashoffset","165"),s.signalWire.setAttribute("stroke","#8ee6cd"),s.hiddenTowerSub.textContent="隐藏校验待命",s.hiddenTowerSub.setAttribute("fill","#8fa69f"),s.hiddenShutter.setAttribute("fill","#233029"),s.hiddenShutter.setAttribute("stroke","#635943"),s.hiddenShutterText.textContent="SEALED",s.hiddenShutterText.setAttribute("fill","#9cb2ab"),L(0,"LOCKED","#635943"),g(0),_.forEach(t=>{t.clamp.setAttribute("transform","translate(0, 2)"),t.led.setAttribute("fill","#354540")}),v.forEach(t=>{t.setAttribute("fill","#131d1b"),t.setAttribute("stroke","#635943")})}function A(t,n,e,l,c){const a=e.state,i=c?n:t;I();let M=0;if(c?M=0:a==="compile_error"?i>=.42&&i<=.6&&(M=Math.sin((i-.42)/.18*Math.PI)*2):a==="runtime_error"?M=Math.min(i,.55)*14:M=i*11,R.left.setAttribute("transform",`rotate(${M.toFixed(2)})`),R.top.setAttribute("transform",`rotate(${(-M*1.25).toFixed(2)})`),R.right.setAttribute("transform",`rotate(${(M*.9).toFixed(2)})`),a==="intro"||a==="public_difference"){w.forEach((C,f)=>$(C.id,r[f],m)),B("A",r[0],34),B("B",r[1],34),s.gaugeText.textContent=e.status,s.gaugeLedL.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#edcc83"),a==="public_difference"&&h(e.status,e.count);return}if(a==="teaching"){const C=T[l],f=C.steps.find(p=>i>=p.start&&i<=p.end)||C.steps[C.steps.length-1],d=f?Math.max(0,Math.min(1,(i-f.start)/f.dur)):1;if(s.gaugeText.textContent=f?f.label:"升序完成：-2 0 1 4 4",s.gaugeLedL.setAttribute("fill","#edcc83"),s.gaugeLedR.setAttribute("fill","#8ee6cd"),i<.45){w.forEach((p,b)=>$(p.id,r[b],m)),B("A",r[0],34),B("B",r[1],34);return}if(f.type==="compare")f.snapshot.forEach((p,b)=>{const E=f.sortedFrom!==void 0&&b>=f.sortedFrom||f.sortedUntil!==void 0&&b<f.sortedUntil;$(p,r[b],m,E?"pass":"default"),E&&_[b].led.setAttribute("fill","#b4efa3")}),B("A",r[f.i],68),B("B",r[f.j],68),_[f.i].led.setAttribute("fill","#edcc83"),_[f.j].led.setAttribute("fill","#8ee6cd");else if(f.type==="swap"){const p=r[f.i],b=r[f.j];f.before.forEach((K,Z)=>{if(K!==f.idA&&K!==f.idB){const et=f.sortedFrom!==void 0&&Z>=f.sortedFrom||f.sortedUntil!==void 0&&Z<f.sortedUntil;$(K,r[Z],m,et?"pass":"default"),et&&_[Z].led.setAttribute("fill","#b4efa3")}});let E=p,z=m,Y=b,X=m;const q=[];if(d<.28){const K=j(d/.28);z=m-K*98,X=m-K*12}else if(d<.72){const K=u((d-.28)/.44);E=p+(b-p)*K,z=m-98,Y=b+(p-b)*K,X=m-12}else{const K=j((d-.72)/.28);if(E=b,z=m-98+K*98,Y=p,X=m-12+K*12,K>.65){const Z=(K-.65)/.35;q.push({x:b-26-Z*18,y:348-Z*10,r:6+Z*10,o:(1-Z)*.42}),q.push({x:b+26+Z*18,y:348-Z*10,r:6+Z*10,o:(1-Z)*.42})}}$(f.idB,Y,X),$(f.idA,E,z),B("A",E,Math.max(24,z-118-65)),B("B",Y,Math.max(24,X-118-65)),Q(q)}else f.snapshot.forEach((p,b)=>{const E=p==="c0"||p==="c2";$(p,r[b],m,"pass",1,E?.75:0),_[b].clamp.setAttribute("transform","translate(0, -10)"),_[b].led.setAttribute("fill","#b4efa3")}),B("A",r[0],34),B("B",r[4],34),L(j(d),"教学预览","#b4efa3"),g(j(d)*.45);return}if(a==="compile_error"){w.forEach((p,b)=>$(p.id,r[b],m)),B("A",r[0],26),B("B",r[1],26),s.gaugeText.textContent=e.status,s.compileDiagnostic.textContent=e.detail.slice(0,72)||"查看判题报告",s.gaugeLedL.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#fb9873"),s.compileOverlay.setAttribute("opacity",String(j(i/.2)));const C=175+j(i/.25)*50;s.compileCard.setAttribute("transform",`translate(580, ${C.toFixed(1)})`);const f=Math.max(0,Math.min(1,(i-.24)/.26)),d=-220+f*172;s.compileScanLine.setAttribute("x1",d.toFixed(1)),s.compileScanLine.setAttribute("x2",d.toFixed(1)),s.compileScanLine.setAttribute("stroke",f>=.96?"#fb9873":"#edcc83"),s.compileCaret.setAttribute("opacity",f>=.96?"1":"0"),s.compileStamp.setAttribute("opacity",i>=.72?String(j((i-.72)/.14)):"0");return}if(a==="runtime_error"){const C=j(i/.55);w.forEach((d,p)=>{p===0?$(d.id,r[0]+C*68,m-C*54,"err"):$(d.id,r[p],m,"err")}),B("A",r[0]+C*68,56),B("B",r[2],42),_.forEach(d=>{d.clamp.setAttribute("transform","translate(0, -10)"),d.led.setAttribute("fill","#fb9873")});const f=c?1:.55+.45*Math.sin(i*18);if(s.runtimeWarning.setAttribute("opacity",f.toFixed(2)),s.gaugeText.textContent=e.status,s.gaugeLedL.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#fb9873"),i>=.5){const d=Math.min(1,(i-.5)/.85);Q([{x:108+d*45,y:120-d*20,r:10+d*20,o:(1-d)*.5,tint:"#fb9873"},{x:848-d*45,y:120-d*20,r:10+d*20,o:(1-d)*.5,tint:"#fb9873"}]),h(e.status,e.detail||e.count,"err")}return}if(a==="public_desc"){const C=["c0","c2","c1","c4","c3"],f=u(i/.9);if(C.forEach((d,p)=>{const b=w.findIndex(Y=>Y.id===d),E=r[b]+(r[p]-r[b])*f,z=m-Math.sin(f*Math.PI)*(p%2===0?42:0);$(d,E,z,i>1.55?"err":"default")}),B("A",r[0],34),B("B",r[4],34),i>=.95){s.descScanner.setAttribute("opacity","1");const d=Math.min(1,(i-.95)/.65),p=185+d*580;s.descScanLine.setAttribute("x1",p.toFixed(1)),s.descScanLine.setAttribute("x2",p.toFixed(1)),s.descSlopeLine.setAttribute("opacity",d>.7?"1":"0"),s.descCaliperBox.setAttribute("opacity",d>=.95?"1":"0")}i>=1.55?(_.forEach(d=>d.led.setAttribute("fill","#fb9873")),s.gaugeText.textContent="排序方向反转 · 应为升序",s.gaugeLedL.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#fb9873"),h("公开样例差异 · 排序方向反转（应为升序）",e.count,"err")):s.gaugeText.textContent="正在校验公开序列坡度...";return}if(a==="public_dedup"){const C=["c3","c4","c1","c0"],f=u(i/.95);C.forEach((d,p)=>{const b=w.findIndex(z=>z.id===d),E=r[b]+(r[p]-r[b])*f;$(d,E,m,i>1.1?"pass":"default")}),$("c2",r[2],m-f*70,"err",Math.max(0,1-f*1.4)),B("A",r[4],42),B("B",r[3],34),i>=1.05?(s.missingSlotGhost.setAttribute("opacity",String(j((i-1.05)/.3))),_.forEach((d,p)=>d.led.setAttribute("fill",p===4?"#fb9873":"#b4efa3")),s.gaugeText.textContent="缺位 [4]：重复编号 4 被丢弃",s.gaugeLedL.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#fb9873"),h("缺位 [4]：重复编号 4 被丢弃（排序不得去重）",e.count,"err")):s.gaugeText.textContent="正在核对货柜总数（期望 5 只）...";return}if(a==="hidden_fail"){s.gaugeText.textContent=e.status;const C=["c3","c4","c1","c0","c2"],f=u(Math.min(1,i/1.1));if(C.forEach((d,p)=>{const b=w.findIndex(Y=>Y.id===d),E=r[b]+(r[p]-r[b])*f,z=Math.sin(f*Math.PI)*(p%2===0?40:0);$(d,E,m-z,i>=1.1?"pass":"default")}),B("A",r[0],34),B("B",r[4],34),i>=1.1&&(_.forEach(d=>{d.clamp.setAttribute("transform","translate(0, -10)"),d.led.setAttribute("fill","#b4efa3")}),L(j((i-1.1)/.35),"PUBLIC OK","#b4efa3"),s.gaugeLedL.setAttribute("fill","#b4efa3")),i>=1.5){const d=j((i-1.5)/.35);s.signalWire.setAttribute("stroke-dashoffset",String((1-d)*165));const p=Math.min(v.length-1,Math.max(0,(e.passed??1)-1));for(let b=0;b<p;b++)i>=1.85+b*.53/Math.max(p,2)&&(v[b].setAttribute("fill","#b4efa3"),v[b].setAttribute("stroke","#b4efa3"));i>=2.38&&(v[p].setAttribute("fill","#fb9873"),v[p].setAttribute("stroke","#fb9873"),s.signalWire.setAttribute("stroke","#fb9873"),s.hiddenTowerSub.textContent=e.count,s.hiddenTowerSub.setAttribute("fill","#fb9873"),s.hiddenShutter.setAttribute("fill","#4a2119"),s.hiddenShutter.setAttribute("stroke","#fb9873"),s.hiddenShutterText.textContent="HALTED",s.hiddenShutterText.setAttribute("fill","#fb9873"),s.gaugeLedR.setAttribute("fill","#fb9873"),h(e.status,e.count,"err"))}return}if(a==="passed"||a==="sample_pass"){const C=["c3","c4","c1","c0","c2"],f=u(Math.min(1,i/.95)),d=i>=.95;if(C.forEach((p,b)=>{const E=w.findIndex(K=>K.id===p),z=r[E]+(r[b]-r[E])*f,Y=Math.sin(f*Math.PI)*(b%2===0?44:0),q=d&&(p==="c0"||p==="c2")?j((i-.95)/.35):0;$(p,z,m-Y,d?"pass":"default",1,q)}),B("A",r[0],34),B("B",r[4],34),d){if(!c&&i>=.95&&i<=1.15){const E=Math.sin((i-.95)/.2*Math.PI)*3;s.shakeGroup.setAttribute("transform",`translate(0, ${E.toFixed(1)})`)}if(i>=.95&&i<=1.55){const E=(i-.95)/.6;Q([{x:130-E*34,y:356-E*16,r:8+E*14,o:(1-E)*.45},{x:820+E*34,y:356-E*16,r:8+E*14,o:(1-E)*.45}])}_.forEach(E=>{E.clamp.setAttribute("transform","translate(0, -10)"),E.led.setAttribute("fill","#b4efa3")});const p=a==="sample_pass";if(L(j((i-.95)/.4),p?"PUBLIC OK":"DISPATCHED","#b4efa3"),p){s.gaugeText.textContent=e.status,s.gaugeLedL.setAttribute("fill","#b4efa3");return}const b=j((i-1.05)/.3);s.signalWire.setAttribute("stroke-dashoffset",String((1-b)*165)),v.forEach((E,z)=>{i>=1.25+z*.08&&(E.setAttribute("fill","#b4efa3"),E.setAttribute("stroke","#b9f6a1"))}),i>=1.8&&(s.hiddenTowerSub.textContent=e.count,s.hiddenTowerSub.setAttribute("fill","#b4efa3"),s.hiddenShutter.setAttribute("fill","#1c3b2f"),s.hiddenShutter.setAttribute("stroke","#b4efa3"),s.hiddenShutterText.textContent="CLEARED",s.hiddenShutterText.setAttribute("fill","#b9f6a1"),g(j((i-1.75)/.75)),s.gaugeText.textContent="全部校验通过 · 物流轨道恢复供电",s.gaugeLedL.setAttribute("fill","#b4efa3"),s.gaugeLedR.setAttribute("fill","#8ee6cd"),h("货柜分拣与总闸调度恢复",e.count,"pass"))}else s.gaugeText.textContent="正在执行升序分拣..."}}function F(t,n){return t==="intro"||t==="public_difference"?0:t==="teaching"?T[n].totalDuration:t==="compile_error"?1.15:t==="runtime_error"?1.8:t==="public_desc"?2.2:t==="public_dedup"?2.1:t==="hidden_fail"?3.2:t==="sample_pass"?1.45:2.6}return{draw:A,duration:F}}function bt({get:o,paint:k,concealText:D}){const r=[205,355,505,655,805,955],H=[{idx:0,val:1,dup:""},{idx:1,val:2,dup:"#1"},{idx:2,val:2,dup:"#2"},{idx:3,val:2,dup:"#3"},{idx:4,val:4,dup:""},{idx:5,val:9,dup:""}];function m(g,L){const h=g*.86;let I="";for(let A=0;A<L;A++){const F=A/L*Math.PI*2,t=(A+.28)/L*Math.PI*2,n=(A+.52)/L*Math.PI*2,e=(A+.8)/L*Math.PI*2;I+=(A===0?"M ":"L ")+(Math.cos(F)*h).toFixed(1)+" "+(Math.sin(F)*h).toFixed(1)+" ",I+="L "+(Math.cos(t)*g).toFixed(1)+" "+(Math.sin(t)*g).toFixed(1)+" ",I+="L "+(Math.cos(n)*g).toFixed(1)+" "+(Math.sin(n)*g).toFixed(1)+" ",I+="L "+(Math.cos(e)*h).toFixed(1)+" "+(Math.sin(e)*h).toFixed(1)+" "}return I+"Z"}function w(g,L,h){const I=o(g),A=y("g");return A.appendChild(y("path",{d:m(L,h),fill:"#17211e",stroke:"#635943","stroke-width":"2",opacity:"0.52"})),A.appendChild(y("circle",{cx:0,cy:0,r:L*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.38"})),A.appendChild(y("circle",{cx:0,cy:0,r:L*.22,fill:"#0b1210",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),I.appendChild(A),A}const N=w("bgGearLeft",124,22),O=w("bgGearRight",124,22),R=o("rackTicks");for(let g=140;g<=1020;g+=15){const L=(g-140)%75===0;R.appendChild(y("line",{x1:g,y1:88,x2:g,y2:L?97:93,stroke:L?"#edcc83":"#635943","stroke-width":L?"1.5":"1"}))}const U=o("layerVaults"),_=[];H.forEach(g=>{const L=r[g.idx],h=y("g",{transform:`translate(${L}, 267)`}),I=y("rect",{x:-16,y:61,width:32,height:18,rx:3,fill:"#4a371f",stroke:"#9d7948","stroke-width":"1.6"});h.appendChild(I);const A=y("g",{transform:"translate(0, 0)"}),F=y("g",{opacity:"0"});F.appendChild(y("rect",{x:-66,y:-16,width:10,height:32,rx:2,fill:"#9d7948",stroke:"#b4efa3","stroke-width":"1.5"})),F.appendChild(y("rect",{x:56,y:-16,width:10,height:32,rx:2,fill:"#9d7948",stroke:"#b4efa3","stroke-width":"1.5"})),A.appendChild(F);const t=y("rect",{x:-60,y:-61,width:120,height:122,rx:8,fill:k("vaultBronzeGrad"),stroke:"#9d7948","stroke-width":"2.2"});A.appendChild(t),A.appendChild(y("rect",{x:-26,y:-56,width:52,height:20,rx:4,fill:"#101917",stroke:"#635943","stroke-width":"1.3"}));const n=y("text",{x:0,y:-42,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"12","font-weight":"700",fill:"#edcc83"});n.textContent=`[${g.idx}]`,A.appendChild(n),[[-52,-53],[52,-53],[-52,53],[52,53]].forEach(([a,i])=>{A.appendChild(y("circle",{cx:a,cy:i,r:2.3,fill:"#101917",stroke:"#635943","stroke-width":"0.8"}))});const e=y("text",{x:0,y:16,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"38","font-weight":"700",fill:"#f4edda"});if(e.textContent=String(g.val),A.appendChild(e),g.dup){A.appendChild(y("rect",{x:20,y:-28,width:32,height:16,rx:3,fill:"#2c2012",stroke:"#edcc83","stroke-width":"1.2"}));const a=y("text",{x:36,y:-16,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"10.5","font-weight":"700",fill:"#edcc83"});a.textContent=g.dup,A.appendChild(a)}const l=y("rect",{x:-44,y:44,width:88,height:7,rx:3,fill:"#233029",stroke:"#635943","stroke-width":"1"});A.appendChild(l);const c=y("rect",{x:-58,y:-32,width:116,height:72,rx:4,fill:"#0b1210",opacity:"0"});A.appendChild(c),h.appendChild(A),U.appendChild(h),_.push({liftGroup:A,frame:t,led:l,shutter:c,clamps:F})});const V=(g,L,h)=>g+(L-g)*Math.max(0,Math.min(1,h)),v=g=>1-Math.pow(1-Math.max(0,Math.min(1,g)),3),W=g=>{const L=Math.max(0,Math.min(1,g));return L<.5?2*L*L:1-Math.pow(-2*L+2,2)/2};D("layerVaults","jawLText","jawRText","scannerPillText","outRegText");const x={shakeGroup:o("shakeGroup"),topBannerBg:o("topBannerBg"),topBannerText:o("topBannerText"),conduitLeftFill:o("conduitLeftFill"),conduitRightFill:o("conduitRightFill"),floorPipeLeft:o("floorPipeLeft"),floorPipeRight:o("floorPipeRight"),rangeSpanBar:o("rangeSpanBar"),jawL:o("jawL"),jawLText:o("jawLText"),jawR:o("jawR"),jawRText:o("jawRText"),scannerHead:o("scannerHead"),scannerIris:o("scannerIris"),scanCone:o("scanCone"),scannerPillText:o("scannerPillText"),diagMainText:o("diagMainText"),diagSubText:o("diagSubText"),outRegText:o("outRegText"),caseBarFill:o("caseBarFill"),caseProgressText:o("caseProgressText"),steamLayer:o("steamLayer"),diffCaliperDup:o("diffCaliperDup"),dupCaliperPath:o("dupCaliperPath"),dupCaliperTip:o("dupCaliperTip"),dupCaliperFrame:o("dupCaliperFrame"),dupCaliperText:o("dupCaliperText"),diffBeamMiss:o("diffBeamMiss"),runtimeGauge:o("runtimeGauge"),hiddenBulkhead:o("hiddenBulkhead"),hiddenMeterFill:o("hiddenMeterFill"),hiddenMeterLabel:o("hiddenMeterLabel"),compileOverlay:o("compileOverlay"),compileCard:o("compileCard"),compileScanLine:o("compileScanLine"),compileCaret:o("compileCaret"),compileStamp:o("compileStamp"),compileDiagnostic:o("compileDiagnostic")};function G(g,L,h,I,A="#8ee6cd",F=.28){x.jawL.setAttribute("transform",`translate(${g.toFixed(1)}, 94)`),x.jawR.setAttribute("transform",`translate(${L.toFixed(1)}, 94)`),x.jawLText.textContent=h,x.jawRText.textContent=I;const t=Math.min(g,L),n=Math.max(0,L-g);x.rangeSpanBar.setAttribute("x",t.toFixed(1)),x.rangeSpanBar.setAttribute("width",n.toFixed(1)),x.rangeSpanBar.setAttribute("fill",A),x.rangeSpanBar.setAttribute("opacity",String(F))}function S(g,L,h=k("scanConeGrad"),I=.85,A=0){x.scannerHead.setAttribute("transform",`translate(${g.toFixed(1)}, 138)`),x.scannerPillText.textContent=L,x.scanCone.setAttribute("fill",h),x.scanCone.setAttribute("opacity",String(I)),x.scannerIris.setAttribute("transform",`rotate(${A.toFixed(1)})`)}function T(g,L={}){const h=_[g],I=L.lift||0;h.liftGroup.setAttribute("transform",`translate(0, ${I.toFixed(1)})`),h.shutter.setAttribute("opacity",String(L.dim||0)),h.clamps.setAttribute("opacity",String(L.clamps||0)),L.mode==="pass"?(h.frame.setAttribute("fill",k("vaultPassGrad")),h.frame.setAttribute("stroke","#b4efa3"),h.led.setAttribute("fill","#b4efa3")):L.mode==="err"?(h.frame.setAttribute("fill",k("vaultErrGrad")),h.frame.setAttribute("stroke","#fb9873"),h.led.setAttribute("fill","#fb9873")):L.mode==="amber"?(h.frame.setAttribute("fill",k("vaultBronzeGrad")),h.frame.setAttribute("stroke","#edcc83"),h.led.setAttribute("fill","#edcc83")):(h.frame.setAttribute("fill",k("vaultBronzeGrad")),h.frame.setAttribute("stroke","#9d7948"),h.led.setAttribute("fill","#233029"))}function u(g,L){const h=Math.max(0,Math.min(1,g)),I=Math.max(0,Math.min(1,L)),A=h*291,F=h*741;x.floorPipeLeft.setAttribute("x",(355-A).toFixed(1)),x.floorPipeLeft.setAttribute("width",A.toFixed(1)),x.floorPipeRight.setAttribute("x","355"),x.floorPipeRight.setAttribute("width",F.toFixed(1));const t=I*388;x.conduitLeftFill.setAttribute("y",(424-t).toFixed(1)),x.conduitLeftFill.setAttribute("height",t.toFixed(1)),x.conduitRightFill.setAttribute("y",(424-t).toFixed(1)),x.conduitRightFill.setAttribute("height",t.toFixed(1))}function j(g){x.steamLayer.innerHTML="",g.forEach(({x:L,y:h,r:I,o:A,fill:F})=>{A<=.02||x.steamLayer.appendChild(y("circle",{cx:L.toFixed(1),cy:h.toFixed(1),r:I.toFixed(1),fill:F||"#dcece8",opacity:A.toFixed(2)}))})}function s(g,L,h,I,A,F,t){x.diagMainText.textContent=g,x.diagSubText.textContent=L,x.outRegText.textContent=h,x.outRegText.setAttribute("fill",I),x.caseBarFill.setAttribute("width",(Math.max(0,Math.min(1,A))*140).toFixed(1)),x.caseBarFill.setAttribute("fill",F),x.caseProgressText.textContent=t}function B(){x.shakeGroup.setAttribute("transform","translate(0, 0)"),x.topBannerBg.setAttribute("stroke","#635943"),x.topBannerText.setAttribute("fill","#edcc83"),x.topBannerText.textContent="黄铜仓储检索台 · 有序序列定位系统",x.steamLayer.innerHTML="",x.diffCaliperDup.setAttribute("opacity","0"),x.diffBeamMiss.setAttribute("opacity","0"),x.runtimeGauge.setAttribute("opacity","0"),x.hiddenBulkhead.setAttribute("opacity","0"),x.hiddenBulkhead.setAttribute("transform","translate(0, -220)"),x.compileOverlay.setAttribute("opacity","0"),u(0,0);for(let g=0;g<6;g++)T(g,{})}function $(g,L,h,I,A){const F=h.state,t=A?L:g;B();let n=0;if(A?n=0:F==="compile_error"?t>=.35&&t<=.55&&(n=Math.sin((t-.35)/.2*Math.PI)*2):F==="runtime_error"?n=Math.min(t,1.4)*16:n=t*10,N.setAttribute("transform",`rotate(${n.toFixed(2)})`),O.setAttribute("transform",`rotate(${(-n).toFixed(2)})`),F==="intro"||F==="public_difference"){G(r[0]-58,r[5]+58,"L=0","R=5","#635943",.14),S(r[2],"STANDBY",k("scanConeGrad"),0,0),s(h.status,"","输出下标 OUT: --","#edcc83",h.ratio,"#8ee6cd",h.count);return}if(F==="teaching"){if(I==="binary")if(t<.6)G(r[0]-58,r[5]+58,"L=0","R=5"),S(r[2],"MID=2",k("scanConeGrad"),v(t/.6)*.5,t*40),s("系统加电 · 初始化查找区间 [0 .. 5]","目标 k=2  |  候选 ans = -1","输出下标 OUT: ?","#edcc83",0,"#8ee6cd","教学");else if(t<2){const e=t<1.3?0:W((t-1.3)/.6),l=V(r[5]+58,r[1]+58,e);G(r[0]-58,l,"L=0",e>.5?"R=1":"R=5","#edcc83",.3),S(r[2],"MID=2",k("scanConeAmberGrad"),.9,t*65),T(2,{mode:"amber",dim:e*.62});for(let c=3;c<=5;c++)T(c,{dim:e*.68});s(e>.1?"命中 [2]=2#2，但继续向左收紧 R = mid - 1 = 1":"扫描 [2]：a[2] = 2 == k，记录候选 ans = 2","候选 ans = 2  |  为寻找首次出现，必须排除右侧 [2..5]","输出下标 OUT: ?","#edcc83",.33,"#edcc83","步骤 1/3")}else if(t<3.3){const e=W((t-2)/.35),l=t<2.65?0:W((t-2.65)/.55),c=V(r[0]-58,r[1]-58,l);G(c,r[1]+58,l>.5?"L=1":"L=0","R=1","#8ee6cd",.32),S(V(r[2],r[0],e),"MID=0",k("scanConeGrad"),.85,t*65),T(0,{mode:l<.3?"amber":"default",dim:l*.68});for(let a=2;a<=5;a++)T(a,{dim:.68});s(l>.1?"a[0]=1 < 2，推进左界 L = mid + 1 = 1":"扫描 [0]：a[0] = 1 < 2，目标在右侧","候选 ans = 2  |  排除左侧 [0]","输出下标 OUT: ?","#edcc83",.66,"#8ee6cd","步骤 2/3")}else if(t<4.5){const e=W((t-3.3)/.35),l=t<3.9?0:W((t-3.9)/.5),c=V(r[1]+58,r[0]+58,l);G(r[1]-58,c,"L=1",l>.5?"R=0":"R=1","#b4efa3",.35),S(V(r[0],r[1],e),"MID=1",k("scanConeGrad"),.9,t*65),T(0,{dim:.68}),T(1,{mode:"pass"});for(let a=2;a<=5;a++)T(a,{dim:.68});s(l>.1?"更新 ans = 1，R = 0（L > R 退出循环）":"扫描 [1]：a[1] = 2#1 == k，更新更早候选 ans = 1","候选 ans = 1  |  已锁定首次出现位置","输出下标 OUT: 1","#b4efa3",.9,"#b4efa3","步骤 3/3")}else{const e=v((t-4.5)/.55);G(r[1]-58,r[1]+58,"L=1","R=0","#b4efa3",.25),S(r[1],"LOCK [1]",k("scanConeGrad"),.5,0),T(0,{dim:.68}),T(1,{mode:"pass",lift:-12*e,clamps:e});for(let l=2;l<=5;l++)T(l,{dim:.68});u(e*.7,e*.28),s("二分下界检索完成 · 锁定首次出现下标 [1]","最终结果 ans = 1（2#1） |  区间收束完成","输出下标 OUT: 1","#b4efa3",1,"#b4efa3","教学完成")}else if(t<1.3){const e=v(t/.5);G(r[0]-58,r[5]+58,"i=0","n-1=5","#8ee6cd",.2),S(r[0],"SCAN=0",k("scanConeGrad"),.85,t*55),T(0,{mode:t>.7?"default":"amber",dim:t>.7?v((t-.7)/.4)*.68:0}),s("顺序扫描 [0]：a[0] = 1 ≠ 2，继续右移","线性遍历 · 尚未命中目标 k=2","输出下标 OUT: ?","#edcc83",.3*e,"#8ee6cd","扫描 [0]")}else if(t<2.6){const e=W((t-1.3)/.45);G(r[1]-58,r[5]+58,"i=1","n-1=5","#b4efa3",.24),S(V(r[0],r[1],e),"SCAN=1",k("scanConeGrad"),.9,t*55),T(0,{dim:.68}),T(1,{mode:e>.8?"pass":"default"}),s("命中 [1]：a[1] = 2#1 == k，立即 break 早停！","右侧 [2..5] 无需再查，天然保证首次出现","输出下标 OUT: 1","#b4efa3",.8,"#b4efa3","命中早停")}else{const e=v((t-2.6)/.55);G(r[1]-58,r[1]+58,"i=1","STOP","#b4efa3",.25),S(r[1],"LOCK [1]",k("scanConeGrad"),.5,0),T(0,{dim:.68}),T(1,{mode:"pass",lift:-12*e,clamps:e}),u(e*.65,e*.22),s("顺序查找首次早停完成 · 锁定下标 [1]","右侧 [2..5] 保持静默未触碰","输出下标 OUT: 1","#b4efa3",1,"#b4efa3","教学完成")}return}if(F==="compile_error"){G(r[0]-58,r[5]+58,"L=0","R=5","#635943",.14),S(r[2],"STANDBY",k("scanConeGrad"),0,0);const e=h.detail.slice(0,72)||"查看判题报告";x.compileDiagnostic.textContent=e,s(h.status,"引擎未点火","输出下标 OUT: --","#fb9873",h.ratio,"#fb9873",h.count),x.compileOverlay.setAttribute("opacity",String(v(t/.2)));const l=178+v(t/.26)*46;x.compileCard.setAttribute("transform",`translate(580, ${l.toFixed(1)})`);const c=Math.max(0,Math.min(1,(t-.24)/.26)),a=-228+c*212;x.compileScanLine.setAttribute("x1",a.toFixed(1)),x.compileScanLine.setAttribute("x2",a.toFixed(1)),x.compileScanLine.setAttribute("stroke",c>=.95?"#fb9873":"#edcc83"),x.compileCaret.setAttribute("opacity",c>=.95?"1":"0"),x.compileStamp.setAttribute("opacity",t>=.72?String(v((t-.72)/.14)):"0");return}if(F==="runtime_error"){const e=A?0:Math.sin(t*28)*(t<1.5?7:0);G(r[1]-58,r[2]+58,"BRAKE","BRAKE","#fb9873",.42),S(r[1]+e,"HALT",k("scanConeRustGrad"),.9,t*240),T(0,{dim:.65}),T(1,{mode:"err"}),T(2,{mode:"err"});for(let l=3;l<=5;l++)T(l,{dim:.65});if(!A&&t>=1.2&&t<=1.65){const l=(Math.sin(t*75)*4.5).toFixed(1),c=(Math.cos(t*62)*2.5).toFixed(1);x.shakeGroup.setAttribute("transform",`translate(${l}, ${c})`)}if(t>=1.35){const l=Math.min(1,(t-1.35)/.9);j([{x:84+l*46,y:332-l*28,r:9+l*18,o:(1-l)*.52,fill:"#fb9873"},{x:1076-l*46,y:332-l*28,r:9+l*18,o:(1-l)*.52,fill:"#fb9873"}]),x.runtimeGauge.setAttribute("opacity",String(v((t-1.35)/.25)))}s(h.status,h.detail,"输出下标 OUT: ERR","#fb9873",h.ratio,"#d94f4f",h.count);return}if(F==="public_dup_mid"){const e=t>=1.45,l=h.laterIndex,c=r[l],a=r[1],i=(a+c)/2;if(G(r[0]-58,r[5]+58,"L=0","R=5",e?"#fb9873":"#edcc83",.28),S(c,e?"STOP ["+l+"]":"OUT="+l,k(e?"scanConeRustGrad":"scanConeAmberGrad"),.9,e?0:t*65),T(l,{mode:e?"err":"amber",lift:e?-5:0}),e){const M=v((t-1.45)/.35);T(1,{mode:"pass"}),x.dupCaliperPath.setAttribute("d","M "+a+" 198 L "+a+" 178 L "+c+" 178 L "+c+" 198"),x.dupCaliperTip.setAttribute("transform","translate("+(c-r[2])+", 0)"),x.dupCaliperFrame.setAttribute("x",String(i-155)),x.dupCaliperText.setAttribute("x",String(i)),x.dupCaliperText.textContent="左侧 [1] 存在更早目标（实际 "+l+" ≠ 期望 1）",x.diffCaliperDup.setAttribute("opacity",String(M)),s(h.status,"左侧 [1] 存在更早目标","输出下标 OUT: "+l,"#fb9873",h.ratio,"#fb9873",h.count)}else s("正在核对公开输出下标","","输出下标 OUT: "+l,"#edcc83",0,"#edcc83",h.count);return}if(F==="public_not_found"){const e=W(Math.min(1,t/1.35)),l=V(r[0]-58,r[4]-58,e),c=V(r[5]+58,r[3]+58,e),a=t>=1.5;G(l,c,e>.7?"L=4":"L=0",e>.7?"R=3":"R=5","#fb9873",.32),S(V(r[2],r[4],e),a?"MISS (-1)":"MID=4",k("scanConeRustGrad"),.85,a?0:t*70);for(let i=0;i<6;i++)i===1&&a?T(1,{mode:"amber"}):T(i,{dim:e*.62});a?(x.diffBeamMiss.setAttribute("opacity",String(v((t-1.5)/.35))),s("漏检目标 · 目标 k=2 位于 [1]（实际 -1 ≠ 期望 1）","","输出下标 OUT: -1","#fb9873",h.ratio,"#fb9873",h.count)):s("正在核对公开输出下标","","输出下标 OUT: -1","#edcc83",0,"#edcc83",h.count);return}if(F==="hidden_fail"){if(t<1.6){const e=v(Math.min(1,t/.9));G(r[1]-58,r[1]+58,"L=1","R=1","#b4efa3",.32),S(r[1],"PASS [1]",k("scanConeGrad"),.8,0);for(let l=0;l<6;l++)l===1?T(1,{mode:"pass",lift:-10*e,clamps:e}):T(l,{dim:.65});s(h.status,"","","#b4efa3",0,"#b4efa3",h.count)}else{const e=v((t-1.6)/.55),l=v(Math.max(0,(t-2.15)/.85));G(r[1]-58,r[1]+58,"SEALED","SEALED","#fb9873",.25),S(r[1],"HIDDEN",k("scanConeRustGrad"),.2,0),x.hiddenBulkhead.setAttribute("opacity",String(Math.min(1,e*1.4))),x.hiddenBulkhead.setAttribute("transform",`translate(0, ${V(-220,0,e).toFixed(1)})`),x.hiddenMeterFill.setAttribute("width",(l*574*h.ratio).toFixed(1)),x.hiddenMeterLabel.textContent=h.status+" · "+h.count,s(h.status,"","","#fb9873",l*h.ratio,"#fb9873",h.count)}return}if(F==="passed"||F==="sample_pass"){const e=W(Math.min(1,t/1.1)),l=V(r[0]-58,r[1]-58,e),c=V(r[5]+58,r[1]+58,e),a=t>=1.1;G(l,c,a?"L=1":"L→1",a?"R=1":"R→1","#b4efa3",.36),S(V(r[2],r[1],e),a?"LOCK [1]":"MID→1",k("scanConeGrad"),.9,a?0:t*80);const i=a?v((t-1.1)/.45):0;for(let M=0;M<6;M++)M===1?T(1,{mode:a?"pass":"amber",lift:-12*i,clamps:i}):T(M,{dim:e*.65});if(F==="sample_pass"){s(h.status,"首次下标 [1]","输出下标 OUT: 1","#b9f6a1",i*h.ratio,"#b4efa3",h.count);return}if(a){if(!A&&t>=1.1&&t<=1.3){const d=Math.sin((t-1.1)/.2*Math.PI)*3.2;x.shakeGroup.setAttribute("transform",`translate(0, ${d.toFixed(1)})`)}const M=v((t-1.2)/.65),C=v((t-1.65)/1.1);if(u(M,C),t>=1.55&&t<=2.65){const d=(t-1.55)/1.1;j([{x:86+d*54,y:332-d*32,r:8+d*18,o:(1-d)*.55},{x:1074-d*54,y:332-d*32,r:8+d*18,o:(1-d)*.55}])}const f=v((t-1.1)/1.4)*h.ratio;x.topBannerBg.setAttribute("stroke","#b4efa3"),x.topBannerText.setAttribute("fill","#b9f6a1"),x.topBannerText.textContent="黄铜仓储检索台修复完成 · 全线恢复定位",s("全部 8 组校验通过 · 有序仓库定位恢复","首次下标 [1] (2#1) 锁紧 · 主塔双柱以太充能完毕","输出下标 OUT: 1","#b9f6a1",f,"#b4efa3",h.count)}else s("正在对齐首次出现位置 [1]","","输出下标 OUT: ?","#8ee6cd",0,"#8ee6cd",h.count)}}function Q(g,L){return g==="intro"||g==="public_difference"?0:g==="teaching"?L==="binary"?5.6:3.8:g==="compile_error"?1.15:g==="runtime_error"?2.6:g==="public_dup_mid"||g==="public_not_found"?3.4:g==="hidden_fail"?3.8:g==="sample_pass"?1.55:4.2}return{draw:$,duration:Q}}function yt({get:o,paint:k,concealText:D}){const r=[132,248,364,480,596],H=[166,363,560],m=[{id:"o0",val:3,twin:"#1",rawIdx:0,sortIdx:3,chamber:2,slotInChamber:0},{id:"o1",val:1,twin:"#1",rawIdx:1,sortIdx:0,chamber:0,slotInChamber:0},{id:"o2",val:3,twin:"#2",rawIdx:2,sortIdx:4,chamber:2,slotInChamber:1},{id:"o3",val:2,twin:"",rawIdx:3,sortIdx:2,chamber:1,slotInChamber:0},{id:"o4",val:1,twin:"#2",rawIdx:4,sortIdx:1,chamber:0,slotInChamber:1}],w={intro:2.6,teaching:6.8,compile_error:1.15,runtime_error:2.2,public_tail_dropped:4.2,public_unsorted:3.8,hidden_fail:4.4,public_difference:0,sample_pass:1.8,boss_clear:6.5};function N(t,n){const e=t*.86;let l="";for(let c=0;c<n;c++){const a=c/n*Math.PI*2,i=(c+.28)/n*Math.PI*2,M=(c+.52)/n*Math.PI*2,C=(c+.8)/n*Math.PI*2;l+=(c===0?"M ":"L ")+(Math.cos(a)*e).toFixed(1)+" "+(Math.sin(a)*e).toFixed(1)+" ",l+="L "+(Math.cos(i)*t).toFixed(1)+" "+(Math.sin(i)*t).toFixed(1)+" ",l+="L "+(Math.cos(M)*t).toFixed(1)+" "+(Math.sin(M)*t).toFixed(1)+" ",l+="L "+(Math.cos(C)*e).toFixed(1)+" "+(Math.sin(C)*e).toFixed(1)+" "}return l+"Z"}function O(t,n,e){const l=o(t),c=y("g");return c.appendChild(y("path",{d:N(n,e),fill:"#1b2522",stroke:"#635943","stroke-width":"2",opacity:"0.52"})),c.appendChild(y("circle",{cx:0,cy:0,r:n*.58,fill:"none",stroke:"#635943","stroke-width":"2",opacity:"0.38"})),c.appendChild(y("circle",{cx:0,cy:0,r:n*.22,fill:"#101816",stroke:"#9d7948","stroke-width":"2",opacity:"0.55"})),l.appendChild(c),c}const R=O("bgGearLeft",120,22),U=O("bgGearRight",120,22),_=o("chambersContainer"),V=[],v=["分组 A · 值 1","分组 B · 值 2","分组 C · 值 3"];H.forEach((t,n)=>{const e=y("g",{transform:`translate(${t}, 248)`}),l=y("rect",{x:-90,y:-80,width:180,height:160,rx:8,fill:"#141e1c",stroke:"#9d7948","stroke-width":"2"});e.appendChild(l),e.appendChild(y("rect",{x:-82,y:-73,width:164,height:22,rx:4,fill:"#101816",stroke:"#635943","stroke-width":"1.2"}));const c=y("text",{x:0,y:-58,"text-anchor":"middle","font-family":"Segoe UI, Microsoft YaHei UI, sans-serif","font-size":"11.5","font-weight":"700",fill:"#edcc83"});c.textContent=v[n],e.appendChild(c),e.appendChild(y("rect",{x:-78,y:-44,width:156,height:74,rx:5,fill:"#0c1312",stroke:"#635943","stroke-width":"1.2"})),e.appendChild(y("rect",{x:-78,y:38,width:156,height:32,rx:5,fill:"#101816",stroke:"#635943","stroke-width":"1.3"}));const a=y("text",{x:-16,y:59,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"14","font-weight":"700",fill:"#edcc83"});a.textContent="×0",e.appendChild(a);const i=y("text",{x:42,y:58,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"11","font-weight":"700",fill:"#8fa69f"});i.textContent="WAIT",e.appendChild(i),_.appendChild(e),V.push({frame:l,dialTxt:a,badgeTxt:i})});const W=o("cratesLayer"),x={};m.forEach(t=>{const n=y("g",{transform:`translate(${r[t.rawIdx]}, 112)`}),e=y("rect",{x:-28,y:-20,width:56,height:40,rx:5,fill:k("crateBrassGrad"),stroke:"#edcc83","stroke-width":"1.8"});n.appendChild(e);const l=y("text",{x:t.twin?-6:0,y:7,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"20","font-weight":"700",fill:"#f4edda"});if(l.textContent=String(t.val),n.appendChild(l),t.twin){const c=y("text",{x:15,y:4,"text-anchor":"middle","font-family":"Cascadia Code, Consolas, monospace","font-size":"9.5","font-weight":"700",fill:"#edcc83"});c.textContent=t.twin,n.appendChild(c)}W.appendChild(n),x[t.id]={g:n,body:e,meta:t}});const G=(t,n,e)=>t+(n-t)*Math.max(0,Math.min(1,e)),S=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3),T=t=>{const n=Math.max(0,Math.min(1,t));return n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2};D("chambersContainer","cratesLayer","actLine1","actLine2","actLine3");const u={bannerBg:o("bannerBg"),bannerText:o("bannerText"),gantryPhaseTag:o("gantryPhaseTag"),conduitLeftFill:o("conduitLeftFill"),conduitRightFill:o("conduitRightFill"),leftBeads:o("leftBeads"),rightBeads:o("rightBeads"),lBeads:[o("lBead0"),o("lBead1"),o("lBead2")],rBeads:[o("rBead0"),o("rBead1"),o("rBead2")],vaultDoorLeft:o("vaultDoorLeft"),vaultDoorRight:o("vaultDoorRight"),bolts:[o("bolt0"),o("bolt1"),o("bolt2")],boltLeds:[o("boltLed0"),o("boltLed1"),o("boltLed2")],wires:[o("wireBolt0"),o("wireBolt1"),o("wireBolt2")],unsortedInterlock:o("unsortedInterlock"),brakeCalipers:o("brakeCalipers"),tailFlushCallout:o("tailFlushCallout"),tailDroppedTag:o("tailDroppedTag"),hiddenShutter:o("hiddenShutter"),hiddenShutterBar:o("hiddenShutterBar"),hiddenShutterSeal:o("hiddenShutterSeal"),steamLayer:o("steamLayer"),compileOverlay:o("compileOverlay"),compileCard:o("compileCard"),compileScanLine:o("compileScanLine"),compileCaret:o("compileCaret"),compileStamp:o("compileStamp"),bossFinaleRibbon:o("bossFinaleRibbon"),finaleLine1:o("finaleLine1"),finaleLine2:o("finaleLine2"),finaleLine3:o("finaleLine3"),finaleSettlement:o("finaleSettlement"),finaleSettlementText:o("finaleSettlementText"),teleBadgeBg:o("teleBadgeBg"),teleBadgeText:o("teleBadgeText"),teleStatusCode:o("teleStatusCode"),teleMainLine:o("teleMainLine"),teleSubLine:o("teleSubLine"),actLine1:o("actLine1"),actLine2:o("actLine2"),actLine3:o("actLine3"),teleCountText:o("teleCountText"),teleCountBar:o("teleCountBar"),teleVaultState:o("teleVaultState"),compileDiagnostic:o("compileDiagnostic")};function j(t,n,e,l="brass",c=1){const a=x[t];a.g.setAttribute("transform",`translate(${n.toFixed(1)}, ${e.toFixed(1)})`),a.g.setAttribute("opacity",String(c)),l==="pass"?(a.body.setAttribute("fill",k("cratePassGrad")),a.body.setAttribute("stroke","#b4efa3")):l==="err"?(a.body.setAttribute("fill",k("crateErrGrad")),a.body.setAttribute("stroke","#fb9873")):(a.body.setAttribute("fill",k("crateBrassGrad")),a.body.setAttribute("stroke","#edcc83"))}function s(t,n,e,l="idle"){const c=V[t];c.dialTxt.textContent=n,c.badgeTxt.textContent=e,l==="pass"?(c.frame.setAttribute("stroke","#b4efa3"),c.dialTxt.setAttribute("fill","#b9f6a1"),c.badgeTxt.setAttribute("fill","#8ee6cd")):l==="err"?(c.frame.setAttribute("stroke","#fb9873"),c.dialTxt.setAttribute("fill","#fb9873"),c.badgeTxt.setAttribute("fill","#fb9873")):(c.frame.setAttribute("stroke","#9d7948"),c.dialTxt.setAttribute("fill","#edcc83"),c.badgeTxt.setAttribute("fill","#8fa69f"))}function B(t,n,e,l=0,c="#8ee6cd"){const a=Math.max(0,Math.min(1,n))*124;u.bolts[t].setAttribute("transform",`translate(${a.toFixed(1)}, 0)`),u.boltLeds[t].setAttribute("fill",e),u.wires[t].setAttribute("opacity",String(l)),u.wires[t].setAttribute("stroke",c)}function $(t){const n=Math.max(0,Math.min(1,t))*172;u.vaultDoorLeft.setAttribute("transform",`translate(${(-n).toFixed(1)}, 0)`),u.vaultDoorRight.setAttribute("transform",`translate(${n.toFixed(1)}, 0)`)}function Q(t,n,e=!1){const c=Math.max(0,Math.min(1,t))*408;if(u.conduitLeftFill.setAttribute("y",(442-c).toFixed(1)),u.conduitLeftFill.setAttribute("height",c.toFixed(1)),u.conduitRightFill.setAttribute("y",(442-c).toFixed(1)),u.conduitRightFill.setAttribute("height",c.toFixed(1)),u.leftBeads.setAttribute("opacity",e?"0.9":"0"),u.rightBeads.setAttribute("opacity",e?"0.9":"0"),e)for(let a=0;a<3;a++){const i=435-(n*140+a*135)%400;u.lBeads[a].setAttribute("cy",i.toFixed(1)),u.rBeads[a].setAttribute("cy",i.toFixed(1))}}function g(t){u.bannerText.textContent=t.banner,u.bannerBg.setAttribute("stroke",t.tone==="pass"?"#b4efa3":t.tone==="err"?"#fb9873":"#9d7948"),u.bannerText.setAttribute("fill",t.tone==="pass"?"#b9f6a1":t.tone==="err"?"#fb9873":"#edcc83"),u.teleBadgeText.textContent=t.badge;const n=t.tone==="pass"?"#b4efa3":t.tone==="err"?"#fb9873":"#edcc83";u.teleBadgeBg.setAttribute("stroke",n),u.teleBadgeText.setAttribute("fill",n),u.teleStatusCode.textContent=t.statusCode,u.teleMainLine.textContent=t.mainLine,u.teleSubLine.textContent=t.subLine;const e=t.actualLines||["L1: --","L2: --","L3: --"],l=t.actualColor||"#9eb4ad";[u.actLine1,u.actLine2,u.actLine3].forEach((c,a)=>{c.textContent=e[a]||"",c.setAttribute("fill",l)}),u.teleCountText.textContent=t.countText,u.teleCountText.setAttribute("fill",n),u.teleCountBar.setAttribute("width",(Math.max(0,Math.min(1,t.countRatio||0))*210).toFixed(1)),u.teleCountBar.setAttribute("fill",t.tone==="err"?"#fb9873":"#b4efa3"),u.teleVaultState.textContent=t.vaultState,u.teleVaultState.setAttribute("fill",n)}function L(t){u.steamLayer.innerHTML="",t.forEach(({x:n,y:e,r:l,o:c,fill:a})=>{c<=.02||u.steamLayer.appendChild(y("circle",{cx:n.toFixed(1),cy:e.toFixed(1),r:l.toFixed(1),fill:a||"#dcece8",opacity:c.toFixed(2)}))})}function h(t){const n=H[t.chamber];return t.chamber===1?{x:n,y:242}:{x:n+(t.slotInChamber===0?-34:34),y:242}}function I(){u.gantryPhaseTag.textContent="STANDBY",u.unsortedInterlock.setAttribute("opacity","0"),u.brakeCalipers.setAttribute("opacity","0"),u.tailFlushCallout.setAttribute("opacity","0"),u.tailDroppedTag.setAttribute("opacity","0"),u.hiddenShutter.setAttribute("opacity","0"),u.hiddenShutter.setAttribute("transform","translate(0, -172)"),u.compileOverlay.setAttribute("opacity","0"),u.bossFinaleRibbon.setAttribute("opacity","0"),u.steamLayer.innerHTML="",$(0),Q(0,0,!1);for(let t=0;t<3;t++)s(t,"×0","WAIT","idle"),B(t,0,"#fb9873",0)}function A(t,n,e,l,c){const a=e.state,i=c?n:t;I();let M=0;if(c?M=0:a==="compile_error"?i>=.36&&i<=.54&&(M=Math.sin((i-.36)/.18*Math.PI)*2):a==="runtime_error"?M=Math.min(i,.7)*14:a==="intro"?M=0:M=i*9,R.setAttribute("transform",`rotate(${M.toFixed(2)})`),U.setAttribute("transform",`rotate(${(-M).toFixed(2)})`),a==="intro"||a==="public_difference"){const C=n===0?1:S(Math.min(1,i/.9));m.forEach(f=>{const d=G(r[f.rawIdx]-32,r[f.rawIdx],C);j(f.id,d,112,"brass",1)}),u.gantryPhaseTag.textContent="UNSORTED · STALLED",Q(.08,i,!1),g({banner:e.status,badge:a==="intro"?"总仓封锁":"公开差异",statusCode:"stage: prepare",mainLine:e.status,subLine:"",actualLines:["L1: --","L2: --","L3: --"],countText:e.count,countRatio:0,vaultState:"VAULT: SEALED (3 BOLTS)",tone:a==="intro"?"gold":"err"});return}if(a==="teaching"){const C=T(Math.min(1,i/1.8)),f=T((i-2)/.55),d=S((i-2.65)/.45),p=T((i-3.2)/.5),b=S((i-3.8)/.45),E=T((i-4.4)/.55),z=S((i-5.25)/.55);m.forEach(Y=>{const X=G(r[Y.rawIdx],r[Y.sortIdx],C),q=112-Math.sin(C*Math.PI)*(Y.rawIdx%2===0?12:0),K=Y.chamber===0?f:Y.chamber===1?p:E,Z=h(Y),et=G(X,Z.x,K),ot=G(q,Z.y,K),rt=Y.chamber===0&&d>.5||Y.chamber===1&&b>.5||Y.chamber===2&&z>.5;j(Y.id,et,ot,rt?"pass":"brass",1)}),f>.5&&s(0,f>.85?"×2":"×1",d>.4?"1 2 ✓":"COUNT",d>.4?"pass":"idle"),p>.5&&s(1,"×1",b>.4?"2 1 ✓":"COUNT",b>.4?"pass":"idle"),E>.5&&s(2,E>.85?"×2":"×1",z>.4?"3 2 ✓":"FLUSH",z>.4?"pass":"idle"),B(0,d,d>.5?"#b4efa3":"#fb9873",d,"#8ee6cd"),B(1,b,b>.5?"#b4efa3":"#fb9873",b,"#8ee6cd"),B(2,z,z>.5?"#b4efa3":"#fb9873",z,"#8ee6cd"),i>=4.95&&u.tailFlushCallout.setAttribute("opacity",String(S((i-4.95)/.25))),$(S((i-5.9)/.7)*.14),Q(.15+d*.15+b*.15+z*.2,i,!1),u.gantryPhaseTag.textContent=i<2?"PHASE 1: SORTING":i<4.4?"PHASE 2: SWITCH SETTLE":"PHASE 3: TAIL FLUSH",g({banner:"教学演示：先升序排列，分组切换时结算，循环结束后强制结算末组。",badge:"教学演示 · 非正式判题",statusCode:"mode: teaching",mainLine:i<2?"阶段 1：将 [3, 1, 3, 2, 1] 升序排列为 [1, 1, 2, 3, 3]":i<4.4?"阶段 2：遇到不同订单值时结算上一组并重置计数":"阶段 3：遍历结束无后续切换，必须显式输出最后一组 3 2",subLine:"教学演示不计入正式通过与奖励",actualLines:[d>.4?"L1: 1 2":"L1: --",b>.4?"L2: 2 1":"L2: --",z>.4?"L3: 3 2":"L3: --"],actualColor:"#8ee6cd",countText:"教学",countRatio:(d+b+z)/3,vaultState:z>.5?"PREVIEW CRACK OPEN":"VAULT: SEALED",tone:"gold"});return}if(a==="compile_error"){m.forEach(d=>j(d.id,r[d.rawIdx],112,"brass",1)),u.gantryPhaseTag.textContent="COLD · IGNITION BLOCKED",u.compileOverlay.setAttribute("opacity",String(S(i/.2))),u.compileDiagnostic.textContent=e.detail.slice(0,72)||"查看判题报告",u.compileCard.setAttribute("transform",`translate(580, ${(170+S(i/.25)*42).toFixed(1)})`);const C=Math.max(0,Math.min(1,(i-.24)/.28)),f=-230+C*278;u.compileScanLine.setAttribute("x1",f.toFixed(1)),u.compileScanLine.setAttribute("x2",f.toFixed(1)),u.compileScanLine.setAttribute("stroke",C>=.95?"#fb9873":"#edcc83"),u.compileCaret.setAttribute("opacity",C>=.95?"1":"0"),u.compileStamp.setAttribute("opacity",i>=.72?String(S((i-.72)/.14)):"0"),g({banner:"编译未通过，中央调度枢纽拒签。",badge:"编译拒签",statusCode:"stage: compile",mainLine:"编译未通过，中央调度枢纽拒签。",subLine:"引擎未点火",actualLines:["L1: (未运行)","L2: --","L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"COLD · NOT IGNITED",tone:"err"});return}if(a==="runtime_error"){const C=S(Math.min(1,i/.65));if(m.forEach(f=>{const d=G(r[f.rawIdx],r[f.sortIdx],C*.45);j(f.id,d,112,i>.65?"err":"brass",1)}),u.gantryPhaseTag.textContent="EMERGENCY BRAKE",i>=.65){u.brakeCalipers.setAttribute("opacity",String(S((i-.65)/.2)));const f=Math.min(1,(i-.65)/1.1);L([{x:64+f*42,y:120-f*22,r:9+f*18,o:(1-f)*.5,fill:"#fb9873"},{x:662-f*42,y:120-f*22,r:9+f*18,o:(1-f)*.5,fill:"#fb9873"}])}g({banner:"运行异常或超时，总仓机构急停。",badge:"运行急停",statusCode:"stage: run",mainLine:"运行异常或超时，总仓机构急停。",subLine:e.detail,actualLines:["L1: (异常中止)","L2: --","L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"EMERGENCY HALT",tone:"err"});return}if(a==="public_tail_dropped"){const C=T(Math.min(1,i/1.1)),f=T((i-1.2)/.75),d=S((i-2)/.55),p=S((i-2.65)/.35);m.forEach(b=>{const E=G(r[b.rawIdx],r[b.sortIdx],C),z=h(b),Y=G(E,z.x,f),X=G(112,z.y,f),q=b.chamber<2?d>.5?"pass":"brass":p>.2?"err":"brass";j(b.id,Y,X,q,1)}),f>.6&&(s(0,"×2",d>.5?"1 2 ✓":"COUNT",d>.5?"pass":"idle"),s(1,"×1",d>.5?"2 1 ✓":"COUNT",d>.5?"pass":"idle"),s(2,"×2",p>.2?"未输出!":"HOLD",p>.2?"err":"idle")),B(0,d,d>.5?"#b4efa3":"#fb9873",d,"#8ee6cd"),B(1,d,d>.5?"#b4efa3":"#fb9873",d,"#8ee6cd"),B(2,0,"#fb9873",p,"#fb9873"),p>.05&&u.tailDroppedTag.setAttribute("opacity",String(p)),u.gantryPhaseTag.textContent=p>.2?"HALTED · TAIL DROPPED":"AGGREGATING",g({banner:"公开差异：请核查订单分组计数。",badge:"公开差异",statusCode:"stage: compare · public",mainLine:"公开差异：请核查订单分组计数。",subLine:"末尾分组 3 2 未在循环结束后显式输出",actualLines:[d>.5?"L1: 1 2":"L1: --",d>.5?"L2: 2 1":"L2: --",p>.2?"L3: (缺失 3 2)":"L3: --"],actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"BOLT #3 JAMMED",tone:"err"});return}if(a==="public_unsorted"){const C=e.groups,f=T(Math.min(1,(i-.5)/1)),d=S((i-1.6)/.35);m.forEach(p=>{const b=h(p),E=G(r[p.rawIdx],b.x,f),z=G(112,b.y,f);j(p.id,E,z,d>.2?"err":"brass",1)}),f>.6&&["1 2","2 1","3 2"].forEach((p,b)=>{s(b,b===1?"×1":"×2",p+" (第"+(C.indexOf(p)+1)+")",d>.2?"err":"idle")}),B(0,0,"#fb9873",d,"#fb9873"),B(1,0,"#fb9873",d,"#fb9873"),B(2,0,"#fb9873",d,"#fb9873"),u.unsortedInterlock.setAttribute("opacity",String(d)),u.gantryPhaseTag.textContent="SORT BYPASSED · ORDER JAM",g({banner:"公开差异：请核查订单汇总顺序。",badge:"公开差异",statusCode:"stage: compare · public",mainLine:"公开差异：请核查订单汇总顺序。",subLine:"订单值应按升序输出",actualLines:C.map((p,b)=>"L"+(b+1)+": "+p),actualColor:"#fb9873",countText:e.count,countRatio:e.ratio,vaultState:"INTERLOCK JAMMED",tone:"err"});return}if(a==="hidden_fail"||a==="sample_pass"){const C=T(Math.min(1,i/1.1)),f=i>=1.1;if(m.forEach(d=>{const p=h(d);j(d.id,G(r[d.rawIdx],p.x,C),G(112,p.y,C),f?"pass":"brass",1)}),f&&(s(0,"×2","1 2 ✓","pass"),s(1,"×1","2 1 ✓","pass"),s(2,"×2","3 2 ✓","pass")),a==="sample_pass"){g({banner:e.status,badge:"公开样例",statusCode:"stage: compare · public",mainLine:e.status,subLine:"",actualLines:["L1: 1 2","L2: 2 1","L3: 3 2"],actualColor:"#b4efa3",countText:e.count,countRatio:C*e.ratio,vaultState:"VAULT: SEALED",tone:"pass"});return}if(i<1.8){const d=S((i-1.1)/.45);B(0,d*.4,"#b4efa3",d,"#8ee6cd"),B(1,d*.4,"#b4efa3",d,"#8ee6cd"),B(2,d*.4,"#b4efa3",d,"#8ee6cd"),u.gantryPhaseTag.textContent="HIDDEN VERIFICATION",g({banner:e.status,badge:"隐藏校验",statusCode:"caseScope: hidden",mainLine:e.status,subLine:"",actualLines:[],countText:e.count,countRatio:0,vaultState:"SEALED",tone:"err"})}else{const d=S((i-1.8)/.55),p=S((i-2.35)/1);u.hiddenShutter.setAttribute("opacity",String(Math.min(1,d*1.4))),u.hiddenShutter.setAttribute("transform",`translate(0, ${G(-172,0,d).toFixed(1)})`),u.hiddenShutterBar.setAttribute("width",(p*424*e.ratio).toFixed(1)),u.hiddenShutterSeal.textContent=e.status+" · "+e.count,B(0,0,"#fb9873",1,"#fb9873"),B(1,0,"#fb9873",1,"#fb9873"),B(2,0,"#fb9873",1,"#fb9873"),u.gantryPhaseTag.textContent="HIDDEN SHUTTER SEALED",g({banner:e.status,badge:"隐藏校验",statusCode:"caseScope: hidden",mainLine:e.status,subLine:"",actualLines:[],countText:e.count,countRatio:p*e.ratio,vaultState:"SEALED · HALT",tone:"err"})}return}if(a==="boss_clear"){const C=T(Math.min(1,i/.85)),f=T((i-.85)/.65),d=S((i-1.45)/.3),p=S((i-1.72)/.3),b=S((i-1.98)/.32);m.forEach(Y=>{const X=G(r[Y.rawIdx],r[Y.sortIdx],C),q=h(Y);j(Y.id,G(X,q.x,f),G(112,q.y,f),i>=1.45?"pass":"brass",1)}),f>.6&&(s(0,"×2",d>.3?"1 2 ✓":"COUNT",d>.3?"pass":"idle"),s(1,"×1",p>.3?"2 1 ✓":"COUNT",p>.3?"pass":"idle"),s(2,"×2",b>.3?"3 2 ✓":"COUNT",b>.3?"pass":"idle")),B(0,d,d>.3?"#b4efa3":"#edcc83",d,"#8ee6cd"),B(1,p,p>.3?"#b4efa3":"#edcc83",p,"#8ee6cd"),B(2,b,b>.3?"#b4efa3":"#edcc83",b,"#8ee6cd");const E=T((i-2.4)/1.65);$(E),Q(S((i-1.9)/1.6),i,i>=2.5&&!c),i>=4.2&&(u.bossFinaleRibbon.setAttribute("opacity",String(S((i-4.2)/.35))),u.finaleLine1.setAttribute("opacity",String(S((i-4.4)/.35))),u.finaleLine2.setAttribute("opacity",String(S((i-4.95)/.35))),u.finaleLine3.setAttribute("opacity",String(S((i-5.5)/.35))),u.finaleSettlementText.textContent=e.settlementText||"",u.finaleSettlement.setAttribute("opacity",e.settlementText?String(S((i-5.95)/.35)):"0"));const z=S(i/2.3)*e.ratio;u.gantryPhaseTag.textContent=i>=2.4?"BOSS CLEARED":"AGGREGATING",g({banner:"全部校验通过，中央物流解除封锁。",badge:"Boss 通关",statusCode:"status: passed",mainLine:"全部校验通过，中央物流解除封锁。",subLine:"",actualLines:["L1: 1 2","L2: 2 1","L3: 3 2"],actualColor:"#b9f6a1",countText:e.count,countRatio:z,vaultState:E>.5?"VAULT: WIDE OPEN":"UNLOCKING BOLTS",tone:"pass"})}}function F(t){return w[t]}return{draw:A,duration:F}}const mt=`<svg id="sceneSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A2-01 齿轮货柜分拣台机械动画">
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
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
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
      <rect id="conduitLeftFill" x="39" y="432" width="14" height="0" rx="3" fill="url(#energySurgeV)" filter="url(#softGlow)" />
      <g fill="#635943">
        <rect x="31" y="96" width="30" height="6" rx="2" />
        <rect x="31" y="210" width="30" height="6" rx="2" />
        <rect x="31" y="324" width="30" height="6" rx="2" />
      </g>
      <!-- 右柱管道 -->
      <rect x="1102" y="22" width="24" height="416" rx="6" fill="#0d1514" stroke="#9d7948" stroke-width="2" />
      <rect id="conduitRightFill" x="1107" y="432" width="14" height="0" rx="3" fill="url(#energySurgeV)" filter="url(#softGlow)" />
      <g fill="#635943">
        <rect x="1099" y="96" width="30" height="6" rx="2" />
        <rect x="1099" y="210" width="30" height="6" rx="2" />
        <rect x="1099" y="324" width="30" height="6" rx="2" />
      </g>
      <!-- 底部主能源带 -->
      <rect x="58" y="428" width="1044" height="12" rx="4" fill="#0b1312" stroke="#635943" stroke-width="1.5" />
      <rect id="conduitBottomFill" x="62" y="431" width="0" height="6" rx="3" fill="url(#energySurgeH)" filter="url(#softGlow)" />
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
        <circle id="warnBeaconL" cx="104" cy="92" r="10" fill="#fb9873" filter="url(#softGlow)" />
        <circle id="warnBeaconR" cx="852" cy="92" r="10" fill="#fb9873" filter="url(#softGlow)" />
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
    <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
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
      <rect id="conduitLeftFill" x="39" y="424" width="14" height="0" rx="3" fill="url(#etherVertGrad)" filter="url(#glowSoft)" />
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
      <rect id="conduitRightFill" x="1107" y="424" width="14" height="0" rx="3" fill="url(#etherVertGrad)" filter="url(#glowSoft)" />
      <g fill="#635943">
        <rect x="1093" y="102" width="42" height="7" rx="2" />
        <rect x="1093" y="216" width="42" height="7" rx="2" />
        <rect x="1093" y="330" width="42" height="7" rx="2" />
      </g>
      <!-- 右柱高压蒸汽喷口 -->
      <rect x="1082" y="324" width="14" height="18" rx="3" fill="#4a371f" stroke="#edcc83" stroke-width="1.4" />

      <!-- 地板横向以太导管 (y=346) -->
      <rect x="64" y="344" width="1032" height="10" rx="3" fill="#0d1513" stroke="#635943" stroke-width="1.4" />
      <rect id="floorPipeLeft" x="355" y="346" width="0" height="6" rx="2" fill="url(#etherHorizGrad)" filter="url(#glowSoft)" />
      <rect id="floorPipeRight" x="355" y="346" width="0" height="6" rx="2" fill="url(#etherHorizGrad)" filter="url(#glowSoft)" />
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
        <circle cx="-172" cy="0" r="7" fill="#d94f4f" filter="url(#glowSoft)" />
        <circle cx="172" cy="0" r="7" fill="#d94f4f" filter="url(#glowSoft)" />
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
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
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
      <rect id="conduitLeftFill" x="28" y="442" width="12" height="0" rx="3" fill="url(#conduitEnergyV)" filter="url(#softGlow)" />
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
      <rect id="conduitRightFill" x="1120" y="442" width="12" height="0" rx="3" fill="url(#conduitEnergyV)" filter="url(#softGlow)" />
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
      <path d="M 702 258 Q 890 226 1078 258" fill="none" stroke="#8ee6cd" stroke-width="4" filter="url(#softGlow)" />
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
`,kt={"E-A2-01":{art:mt,mount:gt,step:.25,lessons:[{id:"bubble",title:"冒泡排序"},{id:"selection",title:"选择排序"}]},"E-A2-02":{art:Ct,mount:bt,step:.15,lessons:[{id:"binary",title:"二分查找"},{id:"linear",title:"顺序查找"}]},"E-A2-03":{art:wt,mount:yt,step:.25,lessons:[{id:"aggregate",title:"分组汇总"}]}},nt="(prefers-reduced-motion: reduce)";function St({level:o,stage:k,run:D,speed:r,obscured:H,openReport:m,onFinish:w}){const N=kt[o],O="logistics-"+J.useId().replace(/[^\w-]/g,"")+"-",R=J.useRef(null),U=J.useRef(void 0),_=J.useRef(void 0),[V,v]=J.useState(),W=V?.run===D?V.algorithm:void 0,x=J.useMemo(()=>xt(o,k.stdin,D,W!==void 0),[o,k.stdin,D,W]),[G,S]=J.useState(),[T,u]=J.useState(r===2?2:1),[j,s]=J.useState(()=>matchMedia(nt).matches),[B,$]=J.useState(()=>document.hidden),Q=r===0||j,g=H||B,L=J.useRef({rate:T,reduced:Q,blocked:g,obscured:H});J.useLayoutEffect(()=>{const n=R.current;if(n)return U.current=N.mount(pt(n,N.art,O)),()=>{U.current=void 0,n.replaceChildren()}},[N,O]),J.useLayoutEffect(()=>{const n=matchMedia(nt);function e(){s(n.matches)}function l(){_.current?.clock.setBlocked(document.hidden||L.current.obscured),$(document.hidden)}function c(){_.current?.clock.setBlocked(!0)}return n.addEventListener("change",e),document.addEventListener("visibilitychange",l),window.addEventListener("pagehide",c),window.addEventListener("pageshow",l),()=>{n.removeEventListener("change",e),document.removeEventListener("visibilitychange",l),window.removeEventListener("pagehide",c),window.removeEventListener("pageshow",l)}},[]),J.useLayoutEffect(()=>{(r===1||r===2)&&u(r)},[r]),J.useLayoutEffect(()=>{L.current={rate:T,reduced:Q,blocked:g,obscured:H};const n=_.current;n&&(n.clock.setRate(T),n.clock.setBlocked(g),Q&&!g&&n.clock.seek(n.end))},[T,Q,g,H]),J.useLayoutEffect(()=>{const n=U.current;if(!n)return;const e=x.state==="intro"&&D.state!=="idle"?0:n.duration(x.state,W),l=lt(e,a=>{n.draw(a.time,e,x,W,L.current.reduced),S({...a,view:x,end:e})});_.current={clock:l,end:e};const c=L.current;return l.setRate(c.rate),l.setBlocked(c.blocked||document.hidden),c.reduced||e===0?l.seek(e):l.play(),()=>{l.dispose(),_.current=void 0}},[x,W,N,D.state]),J.useEffect(()=>{g||!G||G.view!==x||G.playing||G.time<G.end||(x.state==="passed"||x.state==="boss_clear")&&D.state==="result"&&D.report.source!=="trusted_fixture"&&w(D.report)},[g,G,x,D,w]);const h=G?.time??0,I=G?.end??0,A=!!G?.playing,F=g||Q||I===0,t=()=>_.current?.clock;return P.jsxs("div",{className:"logistics-stage","data-scene":o,"data-logistics-state":x.state,"data-conceal-public":x.concealPublic?"":void 0,children:[P.jsx("div",{className:"logistics-frame",children:P.jsx("div",{className:"logistics-art",ref:R})}),P.jsxs("div",{className:"logistics-status",children:[P.jsxs("p",{role:"status",children:[P.jsx("strong",{children:x.status}),x.count&&P.jsxs("span",{children:["通过 ",x.count," 组用例"]})]}),x.detail&&P.jsx("p",{children:x.detail})]}),P.jsxs("div",{className:"logistics-controls",children:[P.jsxs("div",{className:"logistics-buttons",role:"group","aria-label":"动画播放",children:[P.jsx("button",{type:"button",disabled:F,onClick:()=>A?t()?.pause():t()?.play(h>=I),children:A?"暂停":h>=I?"重播":"播放"}),P.jsx("button",{type:"button",disabled:F||h<=0,onClick:()=>t()?.seek(h-N.step),children:"后退一步"}),P.jsx("button",{type:"button",disabled:F||h>=I,onClick:()=>t()?.seek(h+N.step),children:"前进一步"}),P.jsx("button",{type:"button",disabled:F||h>=I,onClick:()=>t()?.seek(I),children:"跳至终帧"})]}),P.jsxs("div",{className:"logistics-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(n=>P.jsxs("button",{type:"button","aria-pressed":T===n&&!Q,disabled:Q||g,onClick:()=>u(n),children:[n,"×"]},n)),Q&&P.jsx("small",{children:"减少动态效果"})]}),P.jsxs("label",{className:"logistics-scrubber",children:["动画进度",P.jsx("input",{type:"range",min:0,max:I,step:"any",value:h,disabled:F,onChange:n=>t()?.seek(Number(n.currentTarget.value))}),P.jsxs("span",{children:[h.toFixed(2)," / ",I.toFixed(2)," s"]})]}),P.jsxs("div",{className:"logistics-buttons",role:"group","aria-label":"教学演示",children:[N.lessons.map(n=>P.jsxs("button",{type:"button","aria-pressed":W===n.id,disabled:g||D.state==="pending"||Q&&W===n.id,onClick:()=>W===n.id?t()?.play(!0):v({run:D,algorithm:n.id}),children:["演示",n.title]},n.id)),W&&P.jsx("button",{type:"button",disabled:g,onClick:()=>v(void 0),children:"结束演示"}),D.state!=="idle"&&P.jsx("button",{type:"button",onClick:m,children:"判题报告"})]})]}),!x.concealPublic&&P.jsxs("details",{className:"logistics-sample",open:x.publicOutput?!0:void 0,children:[P.jsx("summary",{children:x.publicOutput?"公开样例回执":"公开样例"}),P.jsxs("div",{className:"console-results",children:[P.jsxs("div",{children:[P.jsx("strong",{children:"公开样例输入"}),P.jsx("pre",{children:k.stdin})]}),x.publicOutput&&P.jsxs("div",{children:[P.jsx("strong",{children:"公开样例实际输出"}),P.jsx("pre",{children:x.publicOutput.actual||"（空）"})]}),P.jsxs("div",{children:[P.jsx("strong",{children:"公开样例预期输出"}),P.jsx("pre",{children:x.publicOutput?.expected??k.stdout})]})]})]})]})}export{St as LogisticsStage};
