import{r as st,j as C,c as Ut}from"./main-BxeYHnjk.js";import{s as Yt}from"./index-DZ_an_6q.js";const Wt={"E-A4-01":{idle_fault:"限位滑阀失锁，压力指针正在越界抖动。",demo_guide:"输入信号经挡块限位，安全输出至主回路。",compile_error:"接口铸造受阻，模块未能通过装配编译。",runtime_error:"限位机构运行异常，工位已紧急断流停机。",public_mismatch_1:"公开校准读数偏差，输出未落入预期刻度。",public_mismatch_2:"复测结果仍与目标不符，请复核区间边界。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"限位控制器锁定归位，工位仪表恢复平稳！"},"E-A4-02":{idle_fault:"电池阵列巡检失灵，低电指示灯持续闪烁。",demo_guide:"探针沿原槽位顺序扫测，回传低电计数。",compile_error:"巡检模块语法有误，探针接口无法啮合。",runtime_error:"滑轨巡检发生越界或中断，工位已停机。",public_mismatch_1:"公开巡检计数与预期不符，请核对统计逻辑。",public_mismatch_2:"复测读数仍有偏差，请检查阈值与循环范围。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"电池组巡检校准完成，低电计数精准无误！"},"E-A4-03":{idle_fault:"中央自动化核心停摆，双路总线信号中断。",demo_guide:"求和与峰值独立运算，返回值汇入核心总线。",compile_error:"核心装配编译失败，模块接口未能通过校验。",runtime_error:"联调运行触发异常保护，中央核心紧急停机。",public_mismatch_1:"公开联调读数与预期不符，请复核双模块输出。",public_mismatch_2:"联调复测仍有偏差，请核查计算与汇总流程。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",boss_clear:"双模块联调同步点火，中央自动化核心复苏！"}},Zt=["第一幕：求和与峰值模块独立验收通过！","第二幕：双模块接入主控，返回值精准汇合！","第三幕：中央自动化核心点火，全工坊复苏！"];function qt(O,R,f=!1){const i=R.state==="result"&&R.report.source!=="trusted_fixture"?R.report:void 0,g=i?.caseScope==="hidden"&&i.status!=="passed";let b="idle_fault",T="",s=!1;if(g)b="hidden_fail";else if(f)b="demo_guide";else if(i?.status==="passed")b=i.mode==="sample"?"demo_guide":O==="E-A4-03"?"boss_clear":"passed",i.mode==="sample"&&(T="公开样例通过");else if(i?.status==="compile_error"||i?.status==="compile_timeout")b="compile_error";else if(i&&["runtime_error","timeout","memory_limit","output_limit"].includes(i.status))b="runtime_error";else if(i&&(s=!0,T=i.message||"请查看判题报告",i.visible&&["wrong_answer","no_output"].includes(i.status))){const A=i.visible.stdout.trim().split(/\s+/),n=i.visible.expected.trim().split(/\s+/),e=O==="E-A4-01"?A.length===1&&A[0]==="9":O==="E-A4-02"?A.length===1&&A[0]==="1":A.length===2&&A[0]!==n[0]&&A[1]===n[1],x=O==="E-A4-01"?A.length===1&&A[0]==="0":O==="E-A4-02"?A.length===1&&A[0]==="3":A.length===2&&A[0]===n[0]&&A[1]!==n[1];s=!e&&!x,b=e?"public_mismatch_1":x?"public_mismatch_2":"idle_fault",T=s?"公开输出与期望不符":""}const o=i?i.passed+" / "+i.total:"",t=Wt[O];return{state:b,neutral:s,sealed:g,count:o,passed:i?.passed??0,total:i?.total??0,status:g?"隐藏测试未通过，回执已密封":T||t[b],visible:!g&&!f?i?.visible:void 0}}function Jt(O){const R="http://www.w3.org/2000/svg";function f(u,M,c){const h=Math.PI*2/u;let k="";for(let r=0;r<u;r++){const a=r*h,d=a+h*.18,y=a+h*.3,l=a+h*.56,L=a+h*.68,m=[[M*Math.cos(a),M*Math.sin(a)],[M*Math.cos(d),M*Math.sin(d)],[c*Math.cos(y),c*Math.sin(y)],[c*Math.cos(l),c*Math.sin(l)],[M*Math.cos(L),M*Math.sin(L)]];for(let E=0;E<m.length;E++)k+=(r===0&&E===0?"M ":" L ")+m[E][0].toFixed(2)+" "+m[E][1].toFixed(2)}return k+" Z"}function i(){O.getElementById("gear-a-path").setAttribute("d",f(12,28.5,39.5)),O.getElementById("gear-b-path").setAttribute("d",f(16,36.5,47.5)),O.getElementById("gear-c-path").setAttribute("d",f(10,26.5,36.5));const u=O.getElementById("leadscrew-threads");u.textContent="";for(let h=340;h<=796;h+=8){const k=document.createElementNS(R,"line");k.setAttribute("x1",String(h)),k.setAttribute("y1","136"),k.setAttribute("x2",String(h+3)),k.setAttribute("y2","144"),k.setAttribute("stroke","#574226"),k.setAttribute("stroke-width","1.4"),u.appendChild(k)}const M=O.getElementById("ruler-ticks");M.textContent="";for(let h=-2;h<=10;h++){const k=342+(h+2)*38,r=h===0||h===5||h===9,a=h===0?"#8ee6cd":h===5?"#edcc83":h===9?"#fb9873":"#9d7948",d=document.createElementNS(R,"line");d.setAttribute("x1",String(k)),d.setAttribute("y1","268"),d.setAttribute("x2",String(k)),d.setAttribute("y2",r?"283":"278"),d.setAttribute("stroke",a),d.setAttribute("stroke-width",r?"2.2":"1.3"),M.appendChild(d);const y=document.createElementNS(R,"text");if(y.setAttribute("x",String(k)),y.setAttribute("y","298"),y.setAttribute("text-anchor","middle"),y.setAttribute("fill",r?a:"#c9be9e"),y.setAttribute("font-size","11.5"),y.setAttribute("font-weight",r?"700":"500"),y.setAttribute("font-family","ui-monospace,Consolas,monospace"),y.textContent=String(h),M.appendChild(y),h<10){const l=document.createElementNS(R,"line");l.setAttribute("x1",String(k+19)),l.setAttribute("y1","268"),l.setAttribute("x2",String(k+19)),l.setAttribute("y2","274"),l.setAttribute("stroke","#635943"),l.setAttribute("stroke-width","1"),M.appendChild(l)}}const c=O.getElementById("shutter-slats");c.textContent="";for(let h=18;h<=342;h+=18){const k=document.createElementNS(R,"rect");k.setAttribute("x","6"),k.setAttribute("y",String(h)),k.setAttribute("width","286"),k.setAttribute("height","14"),k.setAttribute("rx","2"),k.setAttribute("fill","#202b27"),k.setAttribute("fill-opacity","1"),k.setAttribute("stroke","#36443d"),k.setAttribute("stroke-width","1"),c.appendChild(k);const r=document.createElementNS(R,"line");r.setAttribute("x1","12"),r.setAttribute("y1",String(h+3)),r.setAttribute("x2","286"),r.setAttribute("y2",String(h+3)),r.setAttribute("stroke","#2f3d37"),r.setAttribute("stroke-width","1"),c.appendChild(r)}}const g=u=>u<0?0:u>1?1:u,b=(u,M,c)=>u+(M-u)*c,T=u=>1-Math.pow(1-g(u),3),s=u=>{const M=g(u);return M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2},o=u=>{const h=g(u);return 1+2.70158*Math.pow(h-1,3)+1.70158*Math.pow(h-1,2)},t=(u,M,c)=>c<=M?u>=c?1:0:g((u-M)/(c-M)),A=u=>342+(u+2)*38,n={idle_fault:{label:"待机故障 · IDLE",duration:3200,loop:!0,badgeColor:"#edcc83",captionTitle:"限幅控制器待接入",caption1:"输入 x=9 持续过载抖动，",caption2:"请实现 clamp(x, lo, hi) 接管挡块。"},demo_guide:{label:"教学演示 · DEMO",duration:4800,loop:!1,badgeColor:"#8ee6cd",captionTitle:"教学演示：闭区间上限截断",caption1:"输入 x=9 越过上限 hi=5，",caption2:"棘爪锁止滑车，最终返回上界 5。"},compile_error:{label:"编译失败 · COLD LOCK",duration:1150,loop:!1,badgeColor:"#7f8d88",captionTitle:"编译阻断 · 冷态锁死",caption1:"主闸未能吸合，传动机构未通电，",caption2:"请先修复语法或 clamp 函数签名。"},runtime_error:{label:"运行失败 · BRAKE",duration:2800,loop:!1,badgeColor:"#fb9873",captionTitle:"运行异常 · 机械抱闸触发",caption1:"滑车推进途中突发运行异常，",caption2:"双侧铸铁抱闸瓦已紧急夹死导轨。"},public_mismatch_1:{label:"公开失配 1 · 上界漏判",duration:3400,loop:!1,badgeColor:"#fb9873",captionTitle:"上界挡块未落锁（实得 9）",caption1:"未拦截 x > hi 分支，滑车直冲 9，",caption2:"public-01 预期 5，实得 9。"},public_mismatch_2:{label:"公开失配 2 · 误返下界",duration:3600,loop:!1,badgeColor:"#fb9873",captionTitle:"边界返回反写（实得 0）",caption1:"触发 x > hi 后误拉回下界 lo=0，",caption2:"public-01 预期 5，实得 0。"},hidden_fail:{label:"隐藏未通过 · SEALED",duration:3e3,loop:!1,badgeColor:"#edcc83",captionTitle:"公开首例通过 · 隐藏区已密封",caption1:"右侧隔板已隔离隐藏测试细节，",caption2:"请复核等于边界与 lo = hi 情形。"},passed:{label:"验收通过 · PASSED",duration:4200,loop:!1,badgeColor:"#b9f6a1",captionTitle:"控制器模块校验通过",caption1:"闭区间 [0, 5] 限幅锁定精准无误，",caption2:"返回 5，模块已准予并入工坊联调。"}},e=u=>O.getElementById(u),x={viewport:e("stage-viewport"),obscuredVeil:e("obscured-veil"),hdrPowerLed:e("hdr-power-led"),hdrStateBadge:e("hdr-state-badge"),knifeBlade:e("knife-blade"),coldLockPin:e("cold-lock-pin"),switchLamp:e("switch-lamp"),switchStatusTxt:e("switch-status-txt"),powerConduit:e("power-conduit"),powerConduitPulse:e("power-conduit-pulse"),gearA:e("gear-a"),gearB:e("gear-b"),gearC:e("gear-c"),gaugeNeedle:e("gauge-needle"),gearRpmReadout:e("gear-rpm-readout"),safeBandRect:e("safe-band-rect"),public01Emblem:e("public01-ok-emblem"),loJawHead:e("lo-jaw-head"),hiJawGate:e("hi-jaw-gate"),hiLockLed:e("hi-lock-led"),clampGhostLink:e("clamp-ghost-link"),pushRodOuter:e("push-rod-outer"),pushRodInner:e("push-rod-inner"),valueCarriage:e("value-carriage"),carriageValText:e("carriage-val-text"),carriageLed:e("carriage-led"),impactRing:e("impact-ring"),brakeTop:e("brake-top"),brakeBot:e("brake-bot"),brakeLedTop:e("brake-led-top"),brakeLedBot:e("brake-led-bot"),brakeSparks:e("brake-sparks"),camLo:e("cam-lo"),camMid:e("cam-mid"),camHi:e("cam-hi"),outActualVal:e("out-actual-val"),outDiffLine:e("out-diff-line"),verifyStamp:e("verify-stamp"),verifyStampText:e("verify-stamp-text"),captionTitle:e("caption-title"),captionLine1:e("caption-line-1"),captionLine2:e("caption-line-2"),hiddenSealShutter:e("hidden-seal-shutter"),sealCountText:e("seal-count-text"),compileColdBanner:e("compile-cold-banner"),runtimeBrakeBanner:e("runtime-brake-banner"),stateButtons:e("state-buttons"),speedButtons:e("speed-buttons"),btnPlayPause:e("btn-play-pause"),btnReplay:e("btn-replay"),btnStepBack:e("btn-step-back"),btnStepFwd:e("btn-step-fwd"),btnEnd:e("btn-end"),btnObscured:e("btn-obscured"),btnDownload:e("btn-download"),slider:e("progress-slider"),timeReadout:e("time-readout"),telState:e("tel-state"),telRaf:e("tel-raf"),telSpeed:e("tel-speed"),telVis:e("tel-vis"),telIo:e("tel-io"),telObs:e("tel-obs")};function G(u,M){const c=[[x.camLo,"lo"],[x.camMid,"mid"],[x.camHi,"hi"]];for(const[h,k]of c){const r=h.querySelector("rect"),a=h.querySelector(".cam-led");k===u?(r.setAttribute("stroke",M),r.setAttribute("stroke-width","2.2"),r.setAttribute("fill","#21312a"),a.setAttribute("fill",M)):(r.setAttribute("stroke","#635943"),r.setAttribute("stroke-width","1.4"),r.setAttribute("fill","#182220"),a.setAttribute("fill","#3a4540"))}}function ct(u,M,c,h,k,r){x.verifyStamp.setAttribute("opacity",u?"1":"0.18"),x.verifyStamp.setAttribute("transform",`translate(1070, 272) rotate(${r.toFixed(1)}) scale(${k.toFixed(3)})`);const a=x.verifyStamp.querySelectorAll("rect");a[0].setAttribute("fill",h),a[0].setAttribute("stroke",c),a[1].setAttribute("stroke",c),x.verifyStampText.setAttribute("fill",c),x.verifyStampText.textContent=M}function ht(u,M,c){const h=n[u]||n.demo_guide,k=h.duration,r=Math.max(0,Math.min(k,M)),a=k>0?r/k:1;x.hdrStateBadge.textContent=h.label,x.hdrStateBadge.setAttribute("fill",h.badgeColor),x.captionTitle.textContent=h.captionTitle,x.captionLine1.textContent=h.caption1,x.captionLine2.textContent=h.caption2;let d=!0,y=24,l=0,L=-95,m=0,E="0",F="#8ee6cd",S=0,P=0,B=0,U=0,N=0,K="#edcc83",xt=0,rt=0,Y=16,_=608,D="#b9f6a1",ft=0,nt=0,Ct=-376,pt=0,q=0,j=0,H=null,ut="#edcc83",mt="--",W="result : 运行中...",dt="#c9be9e",tt=!1,ot="WAIT",it="#635943",et="#182220",yt=1,Q="联轴传动: 运转中";if(u==="idle_fault"){const Z=Math.sin(a*Math.PI*2),V=.5+.5*Math.sin(a*Math.PI*4);y=8+Z*2,l=a*45,L=28+Z*12,m=8.4+Z*.45,E="9?",F="#fb9873",B=-28+Z*4,K=V>.5?"#fb9873":"#5c392d",mt="??",W="result : 未接入限幅函数",dt="#edcc83",tt=!0,ot="FAULT",it="#edcc83",et="#2b2518",Q="怠速告警: 等待 clamp()"}else if(u==="compile_error"){d=!1;const Z=t(r,0,320),V=t(r,320,620),J=r>280&&r<560?Math.sin((r-280)*.09)*(1-(r-280)/280)*3:0;y=-42+T(Z)*10-T(V)*10+J,l=0,L=-115,m=0,E="--",F="#5d6b66",B=-18,K="#4c5652",q=T(t(r,350,720)),mt="ERR",W="result : 编译失败未执行",dt="#fb9873",tt=!0,ot="COLD",it="#8d9c96",et="#1c2321",Q="断电锁止: 0 RPM"}else if(u==="runtime_error"){const Z=t(r,0,1050),V=t(r,1050,1260),J=t(r,1050,1750),$=s(Z);if(m=b(0,3.6,$),l=$*240,r<1050)L=b(-95,18,$),E=String(Math.round(m)),Q="联轴传动: 推进中...";else{const at=Math.pow(1-J,2);S=Math.sin((r-1050)*.14)*5.5*at,P=Math.cos((r-1050)*.19)*2.2*at,ft=T(V),nt=r<1650?g(1-(r-1050)/600):0,L=b(18,-112,T(t(r,1050,1500))),E="ERR",F="#fb9873",j=T(t(r,1220,1650)),mt="ERR",W="result : 运行异常抱闸中止",dt="#fb9873",tt=!0,ot="BRAKE",it="#fb9873",et="#311b16",yt=b(1.25,1,o(t(r,1250,1600))),Q="紧急抱闸: 机构刹死"}}else if(u==="demo_guide"||u==="passed"){const Z=u==="demo_guide"?800:650,V=u==="demo_guide"?2350:2050,J=u==="demo_guide"?3050:2650,$=T(t(r,0,Z));B=b(-34,0,$);const at=t(r,Z,V),gt=t(r,V,J),Lt=t(r,J,k);if(r<Z)m=0,l=$*40,L=b(-95,-55,$),E="0",H="mid",ut="#b9f6a1",Q="挡块就位: [0, 5] 锁定";else if(r<V){const lt=s(at);m=b(0,5,lt),l=40+lt*320,L=b(-55,62,lt);const X=Math.min(9,Math.round(b(0,9,lt)));E=String(Math.min(5,Math.round(m))),H=m>4.2?"hi":"mid",ut=m>4.2?"#edcc83":"#b9f6a1",Q=`推进输入 x=${X} → 逼近上限`}else{const lt=Math.sin(gt*Math.PI)*(1-gt)*.24;if(m=5+lt,U=Math.max(0,lt*18),l=360+lt*12,L=b(62,-10,T(gt)),E="5",F="#b9f6a1",K="#b9f6a1",H="hi",ut="#edcc83",xt=T(t(r,V,V+450)),_=608,D="#b9f6a1",rt=r<V+620?g(1-(r-V)/620):0,Y=16+t(r,V,V+620)*34,mt="5",W="result : 5 == 5 (上限截断)",dt="#b9f6a1",Q="上限棘爪锁止: return 5",Lt>.1||u==="passed"){const X=o(t(r,J,J+380));tt=!0,ot=u==="passed"?"PASS":"DEMO",it=u==="passed"?"#b9f6a1":"#8ee6cd",et=u==="passed"?"#162d1f":"#152b29",yt=b(1.32,1,X),u==="passed"&&(pt=T(t(r,J,J+350)))}}}else if(u==="public_mismatch_1"){B=-44,K="#fb9873";const Z=t(r,350,2100),V=t(r,2100,2600),J=s(Z),$=r>=2100?Math.sin(V*Math.PI)*(1-V)*.2:0;m=b(0,9,J)+$,l=J*520,L=b(-90,96,J),E=String(Math.round(m)),F=m>5?"#fb9873":"#8ee6cd",H=m>5?"mid":null,ut="#fb9873",Q=m>5?"越界告警: 冲破 hi=5!":"联轴推进: 上限未锁",r>=2100&&(_=760,D="#fb9873",rt=r<2750?g(1-(r-2100)/650):0,Y=16+t(r,2100,2750)*32,mt="9",W="result : 期望 5 ≠ 实得 9",dt="#fb9873",tt=!0,ot="FAIL",it="#fb9873",et="#311b16",yt=b(1.3,1,o(t(r,2150,2550))))}else if(u==="public_mismatch_2"){const Z=t(r,300,1450),V=t(r,1550,2450),J=t(r,2450,2900);if(r<1550){const $=s(Z);m=b(0,5,$),l=$*300,L=b(-90,48,$),E=String(Math.round(m)),H=m>4.2?"hi":"mid",ut="#edcc83",Q="触碰 hi=5 传感器..."}else{const $=s(V),at=r>=2450?-Math.sin(J*Math.PI)*(1-J)*.22:0;m=b(5,0,$)+at,N=Math.max(0,-at*18),l=300-$*300,L=b(48,-68,$),E=String(Math.max(0,Math.round(m))),F="#fb9873",H="lo",ut="#fb9873",Q="反向拉杆误动作 → lo=0",r>=2450&&(_=418,D="#fb9873",rt=r<3050?g(1-(r-2450)/600):0,Y=16+t(r,2450,3050)*30,mt="0",W="result : 期望 5 ≠ 实得 0",dt="#fb9873",tt=!0,ot="FAIL",it="#fb9873",et="#311b16",yt=b(1.3,1,o(t(r,2500,2900))))}}else if(u==="hidden_fail"){m=5,E="5",F="#b9f6a1",B=0,K="#b9f6a1",l=360,L=-10,H="hi",ut="#b9f6a1",xt=1,pt=1,mt="5",W="result : public-01 已通过",dt="#b9f6a1",tt=!0,ot="PASS",it="#b9f6a1",et="#162d1f",Q="公开首例已通过 · 隐藏密封";const Z=T(t(r,220,1320)),V=r>1320&&r<1620?-Math.sin(t(r,1320,1620)*Math.PI)*5:0;Ct=b(-310,70,Z)+V}x.knifeBlade.setAttribute("transform",`translate(72, 168) rotate(${y.toFixed(2)})`),x.coldLockPin.setAttribute("opacity",d?"0":"1"),x.switchLamp.setAttribute("fill",d?"#b9f6a1":"#4a5652"),x.switchStatusTxt.textContent=d?"ON":"OFF",x.switchStatusTxt.setAttribute("fill",d?"#b9f6a1":"#7f8d88"),x.hdrPowerLed.setAttribute("fill",d?h.badgeColor:"#525e5a"),x.powerConduit.setAttribute("stroke",d?"#8ee6cd":"#3a4540"),x.powerConduit.setAttribute("opacity",d?"0.75":"0.35"),x.powerConduitPulse.setAttribute("opacity",d?"0.85":"0"),x.powerConduitPulse.setAttribute("stroke-dashoffset",String((-r*.045).toFixed(1))),x.safeBandRect.setAttribute("opacity",d?"1":"0.28");const Tt=l,St=11.25-l*(12/16),At=6+l*(12/10);x.gearA.setAttribute("transform",`translate(94, 336) rotate(${Tt.toFixed(2)})`),x.gearB.setAttribute("transform",`translate(166, 310) rotate(${St.toFixed(2)})`),x.gearC.setAttribute("transform",`translate(232, 346) rotate(${At.toFixed(2)})`),x.gaugeNeedle.setAttribute("transform",`rotate(${L.toFixed(1)})`),x.gearRpmReadout.textContent=Q,x.loJawHead.setAttribute("transform",`translate(${(-N).toFixed(2)}, 0)`),x.hiJawGate.setAttribute("transform",`translate(${U.toFixed(2)}, ${B.toFixed(2)})`),x.hiLockLed.setAttribute("fill",K);const bt=A(m)+S,Rt=224+P;x.valueCarriage.setAttribute("transform",`translate(${bt.toFixed(2)}, ${Rt.toFixed(2)})`),x.carriageValText.textContent=E,x.carriageLed.setAttribute("fill",F);const kt=Math.max(20,bt-24-306);x.pushRodInner.setAttribute("width",kt.toFixed(1)),x.pushRodOuter.setAttribute("width",Math.min(130,kt*.65).toFixed(1)),x.clampGhostLink.setAttribute("opacity",xt.toFixed(2)),x.public01Emblem.setAttribute("opacity",pt.toFixed(2)),x.impactRing.setAttribute("cx",_.toFixed(1)),x.impactRing.setAttribute("r",Y.toFixed(1)),x.impactRing.setAttribute("stroke",D),x.impactRing.setAttribute("opacity",rt.toFixed(2));const wt=b(160,188,ft),vt=b(288,260,ft);x.brakeTop.setAttribute("transform",`translate(555, ${wt.toFixed(2)})`),x.brakeBot.setAttribute("transform",`translate(555, ${vt.toFixed(2)})`),x.brakeLedTop.setAttribute("opacity",ft>.3?"1":"0.2"),x.brakeLedBot.setAttribute("opacity",ft>.3?"1":"0.2"),x.brakeSparks.setAttribute("opacity",nt.toFixed(2)),x.brakeSparks.setAttribute("transform",`translate(555, 224) scale(${(.85+nt*.35).toFixed(2)})`),G(H,ut),x.outActualVal.textContent=mt,x.outDiffLine.textContent=W,x.outDiffLine.setAttribute("fill",dt),ct(tt,ot,it,et,yt,-9),x.hiddenSealShutter.setAttribute("transform",`translate(842, ${Ct.toFixed(2)})`);const Pt=c&&Number.isFinite(c.passed)?c.passed:1,Ft=c&&Number.isFinite(c.total)?c.total:8;x.sealCountText.textContent=`${Pt} / ${Ft}`,x.compileColdBanner.setAttribute("opacity",q.toFixed(2)),x.runtimeBrakeBanner.setAttribute("opacity",j.toFixed(2))}return i(),{duration:u=>n[u].duration/1e3,draw:(u,M,c)=>ht(M,u*1e3,c)}}function $t(O){const R=(c,h,k)=>c<h?h:c>k?k:c,f=(c,h,k)=>c+(h-c)*k,i=(c,h,k)=>h===c?1:R((k-c)/(h-c),0,1),g=c=>1-Math.pow(1-R(c,0,1),3),b=c=>{const h=R(c,0,1);return h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2},T=c=>{const h=R(c,0,1),k=1.35;return 1+(k+1)*Math.pow(h-1,3)+k*Math.pow(h-1,2)},s=c=>O.getElementById(c),o={stageContainer:s("stageContainer"),playbackBadge:s("playbackBadge"),scrubber:s("scrubber"),timeReadout:s("timeReadout"),btnPlayPause:s("btnPlayPause"),btnStep:s("btnStep"),btnReplay:s("btnReplay"),btnEnd:s("btnEnd"),btnObscured:s("btnObscured"),wlamps:[0,1,2,3,4].map(c=>s("wlamp-"+c)),wlampGlows:[0,1,2,3,4].map(c=>s("wlamp-glow-"+c)),cellBars:[0,1,2,3].map(c=>s("cell-bar-"+c)),cellHalos:[0,1,2,3].map(c=>s("cell-halo-"+c)),cellDots:[0,1,2,3].map(c=>s("cell-dot-"+c)),contacts:[0,1,2,3].map(c=>s("contact-"+c)),leadscrewThreads:s("leadscrew-threads"),nRangeBracket:s("n-range-bracket"),probeCarriage:s("probe-carriage"),probeNeedle:s("probe-needle"),probeSpark:s("probe-spark"),carriageLed:s("carriage-led"),armLockPin:s("arm-lock-pin"),railBrake:s("rail-brake"),rackPortLed:s("rack-port-led"),busCore:s("bus-core"),busPulse:s("bus-pulse"),hostModeBg:s("host-mode-bg"),hostModeText:s("host-mode-text"),bayonetCollar:s("bayonet-collar"),hostPortLed:s("host-port-led"),nValText:s("n-val-text"),nGear:s("n-gear"),nLed:s("n-led"),kNeedle:s("k-needle"),kValText:s("k-val-text"),kLed:s("k-led"),cmpIdxLabel:s("cmp-idx-label"),cmpValText:s("cmp-val-text"),cmpKText:s("cmp-k-text"),cmpHalo:s("cmp-halo"),cmpRocker:s("cmp-rocker"),cmpOpText:s("cmp-op-text"),cmpResLed:s("cmp-res-led"),cmpResText:s("cmp-res-text"),driveGearL:s("drive-gear-l"),triggerCam:s("trigger-cam"),triggerRod:s("trigger-rod"),compileLockOverlay:s("compile-lock-overlay"),compileBoltBar:s("compile-bolt-bar"),runtimeBrakeOverlay:s("runtime-brake-overlay"),counterBezel:s("counter-bezel"),counterDrum:s("counter-drum"),counterLockPawl:s("counter-lock-pawl"),pubLamp:s("pub-lamp"),pubLampHalo:s("pub-lamp-halo"),pubLampLabel:s("pub-lamp-label"),returnPlaque:s("return-plaque"),returnPlaqueText:s("return-plaque-text"),returnSlotLed:s("return-slot-led"),acceptCardBg:s("accept-card-bg"),acceptHalo:s("accept-halo"),acceptLed:s("accept-led"),acceptTitle:s("accept-title"),acceptLine1:s("accept-line1"),acceptLine2:s("accept-line2"),opaqueShutter:s("opaque-shutter"),benchRightNote:s("bench-right-note")},t=new Map;function A(c,h){t.get(c)!==h&&(t.set(c,h),c.textContent=h)}const n=new Map;function e(c,h,k){const r=c.id+"|"+h;n.get(r)!==k&&(n.set(r,k),c.setAttribute(h,k))}const x=76,G=[108,200,292,384],ct=[1,5,2,7],ht=[!0,!1,!0,!1],u={idle_fault:2.4,demo_guide:6.2,compile_error:1.15,runtime_error:3.2,public_mismatch_1:4.2,public_mismatch_2:4.2,hidden_fail:4.6,passed:5};function M(c,h){const k=u[c]||5,r=R(h,0,k);let a=x,d=0,y=0,l=0,L=1,m="#3a4a43",E=.2,F=0,S=-1,P=0,B="--",U=0,N="#2c3a34",K="--",xt=-82,rt="#2c3a34",Y="a[i]",_="--",D="--",ft=0,nt="<",Ct=0,pt="url(#haloGreen)",q="#2c3a34",j="等待巡检信号输入",H=0,ut=0,mt=0,W=0,dt=-28,tt="#2a3832",ot=0,it="url(#haloGreen)",et="待检",yt=-44,Q="return 2",Tt="#2a3832",St="#2a3832",At=0,bt="url(#haloGreen)",Rt="#635943",kt="工位待检",wt="期望返回: 2 (a=[1,5,2,7], k=3)",vt="等待接入数组参数",Pt=-190,Ft=0,Z=-40,V=0,J=0,$=226,at="待检状态",gt="#8ee6cd",Lt="#635943",lt="STAGE III · 返回计数验收";const X=[0,0,0,0,0],Gt=[.35,.35,.35,.35],Ot=[0,0,0,0],Bt=["#2c3a34","#2c3a34","#2c3a34","#2c3a34"];if(c==="idle_fault"){const w=.5+.5*Math.sin(r/k*Math.PI*2);at="待检 · 未修复",gt="#fb9873",Lt="#8a523e",a=x,l=0,L=1,m="#6b4336";for(let p=0;p<4;p++)Gt[p]=.32+.06*w;j="机械臂锁定 · 比较器与计数器未通电",tt="#4a332b",et="待检",St="#fb9873",bt="url(#haloRust)",At=.18+.22*w,kt="电池组待检 · 工位未修复",wt="a[] 入口未连接 · 巡检臂锁定",vt="请进入教学示意或提交代码验收"}else if(c==="demo_guide"){at="教学示意 · 非实测",gt="#8ee6cd",Lt="#8ee6cd",lt="STAGE III · 教学示意（不发放正式奖励）";const w=i(0,.6,r);for(let v=0;v<5;v++)X[v]=r>=.08*v?R(i(.08*v,.08*v+.25,r),0,.72):0;for(let v=0;v<4;v++)Gt[v]=f(.35,.85,g(w));l=f(0,-14,g(i(.22,.58,r))),L=1-g(i(.35,.6,r)),m=w>.5?"#8ee6cd":"#edcc83";const p=i(.6,1.2,r);r>=.6&&(F=g(i(.6,.95,r)),P=f(0,-4,g(i(.6,.85,r))),E=f(.2,.95,g(i(.7,1.05,r))),B=p>.35?"4":"--",U=g(p)*120,N=p>.45?"#b9f6a1":"#edcc83",K=p>.45?"3":"--",xt=f(-82,-22,T(i(.7,1.18,r))),rt=p>.55?"#b9f6a1":"#edcc83",D=p>.45?"3":"--",j="参数接入完成: a[] 直连, n=4, k=3",q="#8ee6cd");let z=0;if(r>=1.2&&r<4.4){const v=Math.min(3,Math.floor((r-1.2)/.8)),I=r-1.2-v*.8;for(let Mt=0;Mt<v;Mt++)ht[Mt]&&(z+=1),Bt[Mt]=ht[Mt]?"#b9f6a1":"#9d7948";const zt=v===0?x:G[v-1],Vt=G[v];if(I<.24?(a=f(zt,Vt,b(I/.24)),d=0):(a=Vt,I<.38?d=f(0,15,g((I-.24)/.14)):I<.66?d=15:d=f(15,0,b((I-.66)/.14))),I>=.34){const Mt=ct[v],Et=ht[v];y=I<.64?.85:f(.85,0,(I-.64)/.16),Ot[v]=I<.68?.78:f(.78,0,(I-.68)/.12),S=R((I-.34)/.16,0,1),Y="a["+v+"]",_=String(Mt),D="3";const Ht=T(i(.38,.56,I));if(ft=Et?f(0,-14,Ht):f(0,14,Ht),nt=Et?"<":"≥",pt=Et?"url(#haloGreen)":"url(#haloGold)",Ct=.65*i(.38,.52,I),q=Et?"#b9f6a1":"#edcc83",j=Et?"a["+v+"]="+Mt+" < 3 · 触发计数 +1":"a["+v+"]="+Mt+" ≥ 3 · 不计入",Bt[v]=Et?"#b9f6a1":"#9d7948",Et){const It=b(i(.46,.72,I));W=z+It,H=v*90+It*90,ut=Math.sin(It*Math.PI)*32,mt=Math.sin(It*Math.PI)*14}else W=z,H=v*90}else W=z,H=v*90,Y="a["+v+"]",_="--",D="3",j="巡检臂移动至 a["+v+"]",q="#8ee6cd"}else if(r>=4.4){for(let I=0;I<4;I++)Bt[I]=ht[I]?"#b9f6a1":"#9d7948",ht[I]&&(Ot[I]=.32);W=2,H=360;const v=b(i(4.4,5.15,r));if(a=f(G[3],x,v),d=0,dt=f(-28,2,T(i(4.65,5.05,r))),yt=f(-44,0,T(i(4.8,5.35,r))),Q="return 2",Tt=r>=5.1?"#8ee6cd":"#2a3832",Y="完成",_="2",D="3",nt="✓",q="#8ee6cd",j="教学示意巡检完成 · 计数锁定 2",r>=5.4){const I=g(i(5.4,6,r));for(let zt=0;zt<5;zt++)X[zt]=f(.72,1,I);tt="#8ee6cd",it="url(#haloGreen)",ot=.7*I,et="示意通过",St="#8ee6cd",bt="url(#haloGreen)",At=.65*I,Rt="#8ee6cd",kt="教学示意完成 · 返回 2",wt="满足 < 3: a[0]=1, a[2]=2 (共 2 项)",vt="示意轨迹仅供教学 · 不发放正式奖励"}else kt="返回值输出中…",wt="计数器已锁定为 2",vt="正在推入返回值铭牌"}}else if(c==="compile_error"){at="冷态拒签 · 未通电",gt="#fb9873",Lt="#fb9873",lt="STAGE III · 编译失败拒签",a=x,l=0,L=1,m="#5d352a";for(let p=0;p<4;p++)Gt[p]=.25;F=0;const w=T(i(.28,.78,r));if(Ft=R(i(.22,.42,r),0,1),Z=f(-40,0,w),q="#fb9873",j="接口拒签 · 处理机构保持冷态",W=4,r>=.75){const p=g(i(.75,1.15,r));X[2]=2*p,tt="#fb9873",it="url(#haloRust)",ot=.65*p,et="拒签",St="#fb9873",bt="url(#haloRust)",At=.65*p,Rt="#fb9873",kt="冷态拒签 · 编译失败",wt="输入接口机械锁栓已闭合",vt="巡检臂与比较主机均未启动"}}else if(c==="runtime_error"){at="运行抱闸 · 中途冻结",gt="#fb9873",Lt="#fb9873",lt="STAGE III · 运行时抱闸冻结";const w=i(0,.6,r);for(let p=0;p<5;p++)X[p]=r<2?.55*w:.15;for(let p=0;p<4;p++)Gt[p]=f(.35,.75,g(w));if(l=f(0,-14,g(i(.2,.55,r))),L=1-g(i(.3,.55,r)),r>=.6&&(F=r<2?g(i(.6,.95,r)):.25,P=-4,E=.85,B="4",K="3",D="3",U=g(i(.6,1.1,r))*110,xt=f(-82,-22,g(i(.6,1.1,r))),N=r<2?"#8ee6cd":"#fb9873",rt=r<2?"#8ee6cd":"#fb9873"),r>=1.15&&r<2){const p=b((r-1.15)/.85);a=f(x,226,p),H=p*150,m="#edcc83",j="巡检运行中…",q="#edcc83"}else if(r>=2){const p=r-2;a=226+(p<.28?Math.sin(p*42)*(1-p/.28)*3.5:0),$=226,J=g(i(2,2.22,r)),m="#fb9873",H=150,W=4,dt=2,V=g(i(2.12,2.48,r)),X[1]=2,X[3]=2,q="#fb9873",j="传动抱闸 · 禁止输出正常结果",tt="#fb9873",it="url(#haloRust)",ot=.65*g(i(2.15,2.6,r)),et="中断",St="#fb9873",bt="url(#haloRust)",At=.65*g(i(2.15,2.6,r)),Rt="#fb9873",kt="运行中断 · 机械抱闸",wt="计数器已冻结 · 无有效返回值",vt="未定位具体出错位置，请检查运行安全"}}else if(c==="public_mismatch_1"||c==="public_mismatch_2"){const w=c==="public_mismatch_1",p=w?1:3;at=w?"公开差异 · 偏少":"公开差异 · 偏多",gt="#fb9873",Lt="#fb9873",lt="STAGE III · 公开结果差异预览（非源码归因）";const z=g(i(0,.8,r));for(let v=0;v<5;v++)X[v]=.55*z;for(let v=0;v<4;v++)Gt[v]=f(.35,.78,z);if(l=f(0,-14,z),L=1-z,F=g(i(.25,.8,r)),P=f(0,-4,z),E=f(.2,.9,z),B=z>.4?"4":"--",K=z>.4?"3":"--",D=z>.4?"3":"--",U=z*120,xt=f(-82,-22,z),N="#8ee6cd",rt="#8ee6cd",r>=.8&&r<2.3){const v=(r-.8)/1.5,I=v<.5?b(v*2):b((1-v)*2);a=f(x,G[3],I),H=v*270,m="#edcc83",Y="公开样例",_="...",j="正在核验公开样例返回结果…",q="#edcc83",W=f(0,p,b(i(1.2,2.25,r)))}else if(r>=2.3){a=x,H=270,W=p,dt=f(-28,2,T(i(2.3,2.68,r))),yt=f(-44,0,T(i(2.45,3.05,r))),Q="return "+p,Tt="#fb9873";const v=g(i(2.75,3.4,r));X[2]=2*v,X[4]=2*v,Y="公开输出",_=String(p),D="2",nt="≠",ft=w?12:-12,pt="url(#haloRust)",Ct=.65*v,q="#fb9873",j=w?"预览差异：实测返回 1 ≠ 期望 2（偏少）":"预览差异：实测返回 3 ≠ 期望 2（偏多）",tt="#fb9873",it="url(#haloRust)",ot=.72*v,et="差异",St="#fb9873",bt="url(#haloRust)",At=.72*v,Rt="#fb9873",kt=w?"公开验收未通过 · 计数偏少":"公开验收未通过 · 计数偏多",wt="期望: 2  |  预览实测: "+p,vt="仅反映公开输出差异，不推断具体源码行"}}else if(c==="hidden_fail"){at="公开通过 · 隐藏密封",gt="#edcc83",Lt="#edcc83",lt="STAGE III · 隐藏区已密封（离线模拟预览）";const w=g(i(0,1.4,r));for(let p=0;p<3;p++)X[p]=.85*w;for(let p=0;p<4;p++)Gt[p]=f(.35,.85,w);if(l=f(0,-14,g(i(0,.45,r))),L=1-g(i(.1,.45,r)),F=g(i(.15,.65,r)),P=-4,E=.9,B="4",K="3",D="3",U=w*140,xt=f(-82,-22,w),N="#b9f6a1",rt="#b9f6a1",r<1.5){const p=r<.75?b(r/.75):b((1.5-r)/.75);a=f(x,G[2],p),H=r/1.5*240}else a=x,H=240;if(W=f(0,2,b(i(.55,1.45,r))),dt=f(-28,2,T(i(1.4,1.75,r))),yt=f(-44,0,T(i(1.2,1.65,r))),Q="return 2",Tt="#b9f6a1",r>=1.45&&(tt="#b9f6a1",it="url(#haloGreen)",ot=.82,et="公开通过"),Y="公开首例",_="2",nt="=",q="#b9f6a1",j="公开样例 1 已通过 · 进入隐藏验收",r>=1.85){const p=b(i(1.85,3.25,r));Pt=f(-190,0,p),X[3]=2*g(i(3,3.8,r)),X[4]=2*g(i(3.15,3.9,r)),r>=3.25&&(q="#edcc83",j="公开通过 · 隐藏测例未全过（隔板密封）")}}else if(c==="passed"){at="公开验收 · 工位修复",gt="#b9f6a1",Lt="#b9f6a1",lt="STAGE III · 公开样例验收通过";const w=g(i(0,.8,r));for(let p=0;p<4;p++)Gt[p]=f(.35,.92,w);if(l=f(0,-14,w),L=1-w,F=g(i(.2,.75,r)),P=f(0,-4,w),E=f(.2,.98,w),B=w>.35?"4":"--",K=w>.35?"3":"--",D=w>.35?"3":"--",U=w*180,xt=f(-82,-22,T(i(.25,.85,r))),N="#b9f6a1",rt="#b9f6a1",m="#b9f6a1",r>=.8&&r<2.3){const p=(r-.8)/1.5,z=p<.5?b(p*2):b((1-p)*2);a=f(x,G[3],z),H=p*360,S=p*2%1,Y="公开样例",_="校验",q="#8ee6cd",j="正在验收公开样例输出与机械复位…",W=f(0,2,b(i(1.1,2.25,r)))}else if(r>=2.3){a=x,H=360,W=2,dt=f(-28,2,T(i(2.3,2.7,r))),yt=f(-44,0,T(i(2.5,3.15,r))),Q="return 2",Tt=r>=2.9?"#b9f6a1":"#8ee6cd";for(let z=0;z<4;z++)Bt[z]=ht[z]?"#b9f6a1":"#9d7948",ht[z]&&(Ot[z]=.55*g(i(3,3.8,r)));Y="验收通过",_="2",D="3",nt="✓",pt="url(#haloGreen)",Ct=.75*g(i(2.8,3.5,r)),q="#b9f6a1",j="返回值确认: 2 · 机械结构复位完成";for(let z=0;z<5;z++){const v=3.25+z*.24;X[z]=R(i(v,v+.35,r),0,1)}const p=g(i(3.3,4.2,r));tt="#b9f6a1",it="url(#haloGreen)",ot=.9*p,et="通过",St="#b9f6a1",bt="url(#haloGreen)",At=.9*p,Rt="#b9f6a1",kt="工位已修复 · 验收通过",wt="公开样例返回值: 2（锁定确认）",vt="黄铜电池巡检台恢复正常运行"}else for(let p=0;p<5;p++)X[p]=.3*w}for(let w=0;w<5;w++){const p=X[w];if(p<=.01)e(o.wlamps[w],"fill","#2a3832"),e(o.wlampGlows[w],"opacity","0");else if(p>1.01){const z=R(p-1,0,1);e(o.wlamps[w],"fill","#fb9873"),e(o.wlampGlows[w],"fill","url(#haloRust)"),e(o.wlampGlows[w],"opacity",(.65*z).toFixed(3))}else e(o.wlamps[w],"fill",p>.78?"#b9f6a1":"#8ee6cd"),e(o.wlampGlows[w],"fill","url(#haloGreen)"),e(o.wlampGlows[w],"opacity",(.82*p).toFixed(3))}for(let w=0;w<4;w++)e(o.cellBars[w],"opacity",Gt[w].toFixed(3)),e(o.cellHalos[w],"opacity",Ot[w].toFixed(3)),e(o.cellDots[w],"fill",Bt[w]);const Dt=-((a-x)%12);e(o.leadscrewThreads,"transform","translate("+Dt.toFixed(2)+",0)"),e(o.nRangeBracket,"opacity",E.toFixed(3)),e(o.probeCarriage,"transform","translate("+a.toFixed(2)+",133)"),e(o.probeNeedle,"transform","translate(0,"+d.toFixed(2)+")"),e(o.probeSpark,"opacity",y.toFixed(3)),e(o.carriageLed,"fill",m),e(o.armLockPin,"transform","translate(0,"+l.toFixed(2)+")"),e(o.armLockPin,"opacity",L.toFixed(3)),e(o.railBrake,"transform","translate("+$.toFixed(2)+",133)"),e(o.railBrake,"opacity",J.toFixed(3));const _t=F>.5?"#8ee6cd":c==="compile_error"?"#fb9873":"#2f3f38";e(o.rackPortLed,"fill",_t),e(o.hostPortLed,"fill",_t),e(o.busCore,"stroke",F>.4?"#8ee6cd":"#364a41"),e(o.bayonetCollar,"transform","translate("+P.toFixed(2)+",0)"),S>=0&&S<=1?(e(o.busPulse,"cx",f(474,494,S).toFixed(2)),e(o.busPulse,"opacity","0.95")):e(o.busPulse,"opacity","0"),A(o.hostModeText,at),e(o.hostModeText,"fill",gt),e(o.hostModeBg,"stroke",Lt),A(o.nValText,B),e(o.nGear,"transform","translate(94,38) rotate("+U.toFixed(1)+")"),e(o.nLed,"fill",N),A(o.kValText,K),e(o.kNeedle,"transform","rotate("+xt.toFixed(1)+" 0 5)"),e(o.kLed,"fill",rt),A(o.cmpIdxLabel,Y),A(o.cmpValText,_),A(o.cmpKText,D),A(o.cmpOpText,nt),e(o.cmpRocker,"transform","rotate("+ft.toFixed(2)+")"),e(o.cmpHalo,"fill",pt),e(o.cmpHalo,"opacity",Ct.toFixed(3)),e(o.cmpResLed,"fill",q),A(o.cmpResText,j),e(o.driveGearL,"transform","translate(64,34) rotate("+H.toFixed(1)+")"),e(o.triggerCam,"transform","translate(226,34) rotate("+ut.toFixed(1)+")"),e(o.triggerRod,"transform","translate("+mt.toFixed(2)+",0)"),e(o.compileLockOverlay,"opacity",Ft.toFixed(3)),e(o.compileBoltBar,"transform","translate(0,"+Z.toFixed(2)+")"),e(o.runtimeBrakeOverlay,"opacity",V.toFixed(3));const jt=-W*74;e(o.counterDrum,"transform","translate(0,"+jt.toFixed(2)+")"),e(o.counterLockPawl,"transform","translate(996,152) rotate("+dt.toFixed(1)+")"),e(o.pubLamp,"fill",tt),e(o.pubLampHalo,"fill",it),e(o.pubLampHalo,"opacity",ot.toFixed(3)),A(o.pubLampLabel,et),e(o.returnPlaque,"transform","translate(0,"+yt.toFixed(2)+")"),A(o.returnPlaqueText,Q),e(o.returnSlotLed,"fill",Tt),e(o.acceptCardBg,"stroke",Rt),e(o.acceptLed,"fill",St),e(o.acceptHalo,"fill",bt),e(o.acceptHalo,"opacity",At.toFixed(3)),A(o.acceptTitle,kt),A(o.acceptLine1,wt),A(o.acceptLine2,vt),e(o.opaqueShutter,"transform","translate(0,"+Pt.toFixed(2)+")"),A(o.benchRightNote,lt)}return{duration:c=>u[c],draw:(c,h)=>M(h,c)}}function Xt(O){function R(r,a,d){return r<a?a:r>d?d:r}function f(r,a,d){return r+(a-r)*d}function i(r,a,d){return a===r?0:R((d-r)/(a-r),0,1)}function g(r){return r=R(r,0,1),1-Math.pow(1-r,3)}function b(r){return r=R(r,0,1),r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2}function T(r){r=R(r,0,1);var a=1.70158,d=a+1;return 1+d*Math.pow(r-1,3)+a*Math.pow(r-1,2)}var s={idle_fault:{duration:4.8,loop:!0,label:"IDLE_FAULT"},demo_guide:{duration:10,loop:!1,label:"DEMO_GUIDE"},compile_error:{duration:1.15,loop:!1,label:"COMPILE_ERROR"},runtime_error:{duration:3.4,loop:!1,label:"RUNTIME_ERROR"},public_mismatch_1:{duration:4.2,loop:!1,label:"MISMATCH_SUM"},public_mismatch_2:{duration:4.2,loop:!1,label:"MISMATCH_MAX"},hidden_fail:{duration:4.8,loop:!1,label:"HIDDEN_FAIL"},boss_clear:{duration:9.6,loop:!1,label:"BOSS_CLEAR"}},o=function(r){return O.getElementById(r)},t={stageContainer:o("stage-container"),topPowerLed:o("top-power-led"),topModeLabel:o("top-mode-label"),teachingTagGroup:o("teaching-tag-group"),teachingTagText:o("teaching-tag-text"),workshopAmbientGlow:o("workshop-ambient-glow"),pipeArrSumGlow:o("pipe-arr-sum-glow"),pipeArrMaxGlow:o("pipe-arr-max-glow"),pipeSumCoreGlow:o("pipe-sum-core-glow"),pipeMaxCoreGlow:o("pipe-max-core-glow"),shaftSumCoupler:o("shaft-sum-coupler"),shaftMaxCoupler:o("shaft-max-coupler"),arrCellBgs:[o("arr-cell-bg-0"),o("arr-cell-bg-1"),o("arr-cell-bg-2"),o("arr-cell-bg-3")],arrTaps:[o("arr-tap-0"),o("arr-tap-1"),o("arr-tap-2"),o("arr-tap-3")],probeSum:o("probe-sum"),probeMax:o("probe-max"),sumStatusLed:o("sum-status-led"),sumStatusText:o("sum-status-text"),sumGearARot:o("sum-gear-a-rot"),sumGearBRot:o("sum-gear-b-rot"),sumDeltaLabel:o("sum-delta-label"),sumNeedle:o("sum-needle"),sumGaugeTint:o("sum-gauge-tint"),sumValueText:o("sum-value-text"),sumSubText:o("sum-sub-text"),maxStatusLed:o("max-status-led"),maxStatusText:o("max-status-text"),maxBalanceBeam:o("max-balance-beam"),maxCmpIn:o("max-cmp-in"),maxCmpCand:o("max-cmp-cand"),maxCmpVerdict:o("max-cmp-verdict"),maxHoldBox:o("max-hold-box"),maxHoldVal:o("max-hold-val"),maxReplaceArm:o("max-replace-arm"),maxActionLabel:o("max-action-label"),maxGaugeTint:o("max-gauge-tint"),maxValueText:o("max-value-text"),maxSubText:o("max-sub-text"),coreSegs:[o("core-seg-1"),o("core-seg-2"),o("core-seg-3"),o("core-seg-4"),o("core-seg-5")],portSumVal:o("port-sum-val"),portSumLed:o("port-sum-led"),portMaxVal:o("port-max-val"),portMaxLed:o("port-max-led"),coreHaloGreen:o("core-halo-green"),coreHaloRust:o("core-halo-rust"),coreRingOuter:o("core-ring-outer"),coreRingMid:o("core-ring-mid"),coreRingInner:o("core-ring-inner"),coreLocks:[o("core-lock-0"),o("core-lock-1"),o("core-lock-2"),o("core-lock-3")],coreLockTips:[o("core-lock-tip-0"),o("core-lock-tip-1"),o("core-lock-tip-2"),o("core-lock-tip-3")],coreCenterRing:o("core-center-ring"),coreCenterMain:o("core-center-main"),coreCenterSub:o("core-center-sub"),coreRingNodes:Array.prototype.slice.call(O.querySelectorAll(".core-ring-node")),runtimeBrakeGroup:o("runtime-brake-group"),victoryCrest:o("victory-crest"),hiddenBulkhead:o("hidden-bulkhead"),capsuleSum:o("capsule-sum"),capsuleMax:o("capsule-max"),compileRejectBanner:o("compile-reject-banner"),mismatchTagSum:o("mismatch-tag-sum"),mismatchTagMax:o("mismatch-tag-max"),broadcastAct:o("broadcast-act"),broadcastMsg:o("broadcast-msg"),broadcastTime:o("broadcast-time"),broadcastProgFill:o("broadcast-prog-fill")},A=Object.create(null);function n(r,a){if(r){var d=r.id;A[d]!==a&&(A[d]=a,r.textContent=a)}}function e(r,a,d){r&&r.setAttribute(a,d)}function x(){e(t.topPowerLed,"fill","#635943"),e(t.teachingTagGroup,"opacity","0"),e(t.workshopAmbientGlow,"opacity","0"),e(t.pipeArrSumGlow,"opacity","0.1"),e(t.pipeArrMaxGlow,"opacity","0.1"),e(t.pipeSumCoreGlow,"opacity","0.1"),e(t.pipeMaxCoreGlow,"opacity","0.1"),e(t.pipeSumCoreGlow,"stroke","#b9f6a1"),e(t.pipeMaxCoreGlow,"stroke","#8ee6cd"),e(t.shaftSumCoupler,"transform","translate(0, 0)"),e(t.shaftMaxCoupler,"transform","translate(0, 0)");for(var r=0;r<4;r++)e(t.arrCellBgs[r],"stroke","#635943"),e(t.arrCellBgs[r],"stroke-width","1.6"),e(t.arrTaps[r],"fill","#233029");e(t.probeSum,"opacity","0"),e(t.probeMax,"opacity","0"),e(t.sumStatusLed,"fill","#635943"),n(t.sumStatusText,"待机 · 未验收"),e(t.sumGearARot,"transform","rotate(0)"),e(t.sumGearBRot,"transform","rotate(0)"),n(t.sumDeltaLabel,"Δ = +0"),e(t.sumNeedle,"transform","translate(62, 76) rotate(0)"),e(t.sumGaugeTint,"opacity","0"),e(t.sumGaugeTint,"fill","#b9f6a1"),n(t.sumValueText,"--"),n(t.sumSubText,"sum = ?"),e(t.maxStatusLed,"fill","#635943"),n(t.maxStatusText,"待机 · 未验收"),e(t.maxBalanceBeam,"transform","translate(68, 56) rotate(0)"),n(t.maxCmpIn,"--"),n(t.maxCmpCand,"--"),n(t.maxCmpVerdict,"arr[i] ? cand"),e(t.maxHoldBox,"stroke","#9d7948"),n(t.maxHoldVal,"--"),e(t.maxReplaceArm,"transform","translate(0, 0)"),n(t.maxActionLabel,"保持候选值"),e(t.maxGaugeTint,"opacity","0"),e(t.maxGaugeTint,"fill","#8ee6cd"),n(t.maxValueText,"--"),n(t.maxSubText,"max = ?");for(var a=0;a<5;a++)e(t.coreSegs[a],"opacity","0.08");n(t.portSumVal,"--"),e(t.portSumLed,"fill","#635943"),n(t.portMaxVal,"--"),e(t.portMaxLed,"fill","#635943"),e(t.coreHaloGreen,"opacity","0"),e(t.coreHaloRust,"opacity","0"),e(t.coreRingOuter,"transform","rotate(0)"),e(t.coreRingMid,"transform","rotate(0)"),e(t.coreRingInner,"transform","rotate(0)");for(var d=0;d<4;d++)e(t.coreLocks[d],"transform","translate(0, 0)"),e(t.coreLockTips[d],"fill","#fb9873");for(var y=0;y<t.coreRingNodes.length;y++)e(t.coreRingNodes[y],"opacity","0.22");e(t.coreCenterRing,"stroke","#635943"),n(t.coreCenterMain,"休眠"),n(t.coreCenterSub,"CORE LOCKED"),e(t.runtimeBrakeGroup,"opacity","0"),e(t.victoryCrest,"opacity","0"),e(t.hiddenBulkhead,"transform","translate(0, -374)"),e(t.capsuleSum,"opacity","0"),e(t.capsuleMax,"opacity","0"),e(t.compileRejectBanner,"opacity","0"),e(t.mismatchTagSum,"opacity","0"),e(t.mismatchTagMax,"opacity","0")}function G(r){var a=.5+.5*Math.sin(r*Math.PI*1.25);e(t.topPowerLed,"fill",a>.55?"#fb9873":"#635943"),e(t.coreHaloRust,"opacity",(.08+.12*a).toFixed(3)),e(t.portSumLed,"fill",a>.5?"#fb9873":"#4a3d33"),e(t.portMaxLed,"fill",a>.5?"#fb9873":"#4a3d33"),e(t.sumStatusLed,"fill","#9d7948"),e(t.maxStatusLed,"fill","#9d7948"),n(t.sumStatusText,"待命 · 接口未联调"),n(t.maxStatusText,"待命 · 接口未联调"),n(t.coreCenterMain,"休眠"),n(t.coreCenterSub,"等待双模块联调"),n(t.broadcastAct,"休眠故障态"),n(t.broadcastMsg,"中央核心处于休眠状态，求和与最大值模块尚未完成联调。")}function ct(r){e(t.teachingTagGroup,"opacity","1"),n(t.teachingTagText,"教学示意 · 逐元素推演"),e(t.topPowerLed,"fill","#edcc83"),e(t.sumStatusLed,"fill","#b9f6a1"),e(t.maxStatusLed,"fill","#8ee6cd"),n(t.sumStatusText,"教学示意 · 累加中"),n(t.maxStatusText,"教学示意 · 比较中");var a=[0,60,120,180];if(r<1){var d=g(r/1);e(t.arrCellBgs[0],"stroke","#edcc83"),e(t.arrCellBgs[0],"stroke-width","2.4"),e(t.probeSum,"opacity",d.toFixed(3)),e(t.probeMax,"opacity",d.toFixed(3)),e(t.probeSum,"transform","translate(0, 0)"),e(t.probeMax,"transform","translate(0, 0)"),e(t.pipeArrSumGlow,"opacity",(.25+.5*d).toFixed(3)),e(t.pipeArrMaxGlow,"opacity",(.25+.5*d).toFixed(3)),n(t.sumValueText,"0"),n(t.sumSubText,"sum 初值 = 0"),n(t.maxHoldVal,"2"),n(t.maxValueText,"2"),n(t.maxSubText,"初值 = a[0] = 2"),n(t.maxActionLabel,"取首元素 a[0]=2"),n(t.coreCenterMain,"示意"),n(t.coreCenterSub,"双模块职责分工"),n(t.broadcastAct,"教学示意 · 0/4"),n(t.broadcastMsg,"【教学示意】总控仓只读提供 arr[4]；最大值候选槽由首元素 a[0]=2 初始化（不设 0）。");return}if(r<8.2){for(var y=[{idx:0,start:1,end:2.8,val:2,sumBefore:0,sumAfter:2,maxBefore:2,maxAfter:2,angleFrom:0,angleTo:90,needle:32,replaced:!1,msg:"【教学示意】读取 a[0]=2：求和轴正转 +2（sum=2）；最大值保持初值 2。"},{idx:1,start:2.8,end:4.6,val:-1,sumBefore:2,sumAfter:1,maxBefore:2,maxAfter:2,angleFrom:90,angleTo:45,needle:-28,replaced:!1,msg:"【教学示意】读取 a[1]=-1：求和轴反转 -1（sum=1）；比较 -1≤2，最大值保持 2。"},{idx:2,start:4.6,end:6.4,val:5,sumBefore:1,sumAfter:6,maxBefore:2,maxAfter:5,angleFrom:45,angleTo:270,needle:66,replaced:!0,msg:"【教学示意】读取 a[2]=5：求和轴正转 +5（sum=6）；5>2 触发替换臂，最大值更新为 5！"},{idx:3,start:6.4,end:8.2,val:0,sumBefore:6,sumAfter:6,maxBefore:5,maxAfter:5,angleFrom:270,angleTo:270,needle:0,replaced:!1,msg:"【教学示意】读取 a[3]=0：求和轴归零保持（sum=6）；比较 0≤5，最大值保持 5。"}],l=y[0],L=0;L<y.length;L++)if(r>=y[L].start&&r<y[L].end){l=y[L];break}var m=i(l.start,l.end,r),E=b(i(0,.28,m)),F=b(i(.28,.85,m)),S=l.idx===0?0:a[l.idx-1],P=f(S,a[l.idx],E);e(t.probeSum,"opacity","1"),e(t.probeMax,"opacity","1"),e(t.probeSum,"transform","translate(0, "+P.toFixed(1)+")"),e(t.probeMax,"transform","translate(0, "+P.toFixed(1)+")"),e(t.arrCellBgs[l.idx],"stroke","#b9f6a1"),e(t.arrCellBgs[l.idx],"stroke-width","2.4"),e(t.arrTaps[l.idx],"fill","#edcc83"),e(t.pipeArrSumGlow,"opacity",(.45+.45*Math.sin(m*Math.PI)).toFixed(3)),e(t.pipeArrMaxGlow,"opacity",(.45+.45*Math.sin(m*Math.PI)).toFixed(3));var B=f(l.angleFrom,l.angleTo,F);e(t.sumGearARot,"transform","rotate("+B.toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-B*1.35).toFixed(1)+")");var U=l.needle*Math.sin(R(F,0,1)*Math.PI);e(t.sumNeedle,"transform","translate(62, 76) rotate("+U.toFixed(1)+")"),n(t.sumDeltaLabel,"Δ = "+(l.val>=0?"+"+l.val:String(l.val)));var N=m>.55?l.sumAfter:l.sumBefore;n(t.sumValueText,String(N)),n(t.sumSubText,"sum = "+N),e(t.sumGaugeTint,"opacity",m>.55?"0.22":"0.06"),n(t.maxCmpIn,String(l.val)),n(t.maxCmpCand,String(l.maxBefore));var K=l.val>l.maxBefore?-14:l.val<l.maxBefore?12:0,xt=K*g(i(.22,.58,m))*(1-.5*i(.75,1,m));if(e(t.maxBalanceBeam,"transform","translate(68, 56) rotate("+xt.toFixed(1)+")"),l.replaced){n(t.maxCmpVerdict,l.val+" > "+l.maxBefore+" · 替换!");var rt=6*Math.sin(i(.42,.78,m)*Math.PI);e(t.maxReplaceArm,"transform","translate(0, "+(-rt).toFixed(1)+")"),e(t.maxHoldBox,"stroke",m>.55?"#8ee6cd":"#edcc83"),n(t.maxActionLabel,m>.55?"已替换为 "+l.maxAfter:"替换臂动作中")}else n(t.maxCmpVerdict,l.val+" ≤ "+l.maxBefore+" · 保持"),n(t.maxActionLabel,"候选值保持 "+l.maxAfter);var Y=m>.58?l.maxAfter:l.maxBefore;n(t.maxHoldVal,String(Y)),n(t.maxValueText,String(Y)),n(t.maxSubText,"max = "+Y),e(t.maxGaugeTint,"opacity",m>.58?"0.22":"0.06"),n(t.coreCenterMain,N+" | "+Y),n(t.coreCenterSub,"教学示意中"),n(t.broadcastAct,"教学示意 · "+(l.idx+1)+"/4"),n(t.broadcastMsg,l.msg);return}var _=g(i(8.2,9.5,r));n(t.sumValueText,"6"),n(t.sumSubText,"return 6"),n(t.maxHoldVal,"5"),n(t.maxValueText,"5"),n(t.maxSubText,"return 5"),e(t.sumGaugeTint,"opacity","0.28"),e(t.maxGaugeTint,"opacity","0.28"),e(t.sumGearARot,"transform","rotate(270)"),e(t.sumGearBRot,"transform","rotate(-364.5)");var D=f(712,780,_);e(t.capsuleSum,"opacity","1"),e(t.capsuleMax,"opacity","1"),e(t.capsuleSum,"transform","translate("+D.toFixed(1)+", 146)"),e(t.capsuleMax,"transform","translate("+D.toFixed(1)+", 316)"),e(t.pipeSumCoreGlow,"opacity",(.2+.7*_).toFixed(3)),e(t.pipeMaxCoreGlow,"opacity",(.2+.7*_).toFixed(3)),n(t.portSumVal,_>.85?"6":"--"),n(t.portMaxVal,_>.85?"5":"--"),e(t.portSumLed,"fill",_>.85?"#b9f6a1":"#635943"),e(t.portMaxLed,"fill",_>.85?"#8ee6cd":"#635943"),n(t.coreCenterMain,"6  5"),n(t.coreCenterSub,"返回值汇合示意"),n(t.broadcastAct,"教学示意 · 汇合"),n(t.broadcastMsg,"【教学示意】sum_array 返回 6、max_array 返回 5，双返回值独立汇合至中央核心。")}function ht(r){var a=R(r/1.15,0,1),d=a>.14&&a<.44?Math.sin(a*65)*4.5*(1-i(.14,.44,a)):0,y=g(i(.08,.3,a));e(t.topPowerLed,"fill","#fb9873"),e(t.compileRejectBanner,"opacity",y.toFixed(3)),e(t.compileRejectBanner,"transform","translate("+(362+d).toFixed(1)+", 198)"),e(t.sumStatusLed,"fill","#4a332d"),e(t.maxStatusLed,"fill","#4a332d"),n(t.sumStatusText,"未通电 · 冷态锁止"),n(t.maxStatusText,"未通电 · 冷态锁止"),n(t.coreCenterMain,"断电"),n(t.coreCenterSub,"COLD REJECT"),n(t.broadcastAct,"编译拒签"),n(t.broadcastMsg,"冷态校验未通过（1.15s 拒签）：全部机械机构未通电，拒绝进入联调。")}function u(r){var a=1.35;if(r<a){var d=r*140;e(t.topPowerLed,"fill","#edcc83"),e(t.sumStatusLed,"fill","#edcc83"),e(t.maxStatusLed,"fill","#edcc83"),n(t.sumStatusText,"运行中…"),n(t.maxStatusText,"运行中…"),e(t.sumGearARot,"transform","rotate("+d.toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-d*1.35).toFixed(1)+")"),e(t.coreRingInner,"transform","rotate("+(d*.45).toFixed(1)+")"),e(t.pipeArrSumGlow,"opacity","0.55"),e(t.pipeArrMaxGlow,"opacity","0.55"),n(t.coreCenterMain,"运行"),n(t.coreCenterSub,"正在校验"),n(t.broadcastAct,"运行监测"),n(t.broadcastMsg,"机械传动启动中，正在监测模块运行稳定性…")}else{var y=r-a,l=y<.35?Math.sin(y*55)*6*(1-y/.35):0,L=a*140+l,m=Math.sin(y*10)>0;e(t.topPowerLed,"fill",m?"#fb9873":"#703e31"),e(t.sumStatusLed,"fill","#fb9873"),e(t.maxStatusLed,"fill","#fb9873"),n(t.sumStatusText,"中途抱闸 · 停机"),n(t.maxStatusText,"中途抱闸 · 停机"),e(t.sumGearARot,"transform","rotate("+L.toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-L*1.35).toFixed(1)+")"),e(t.coreRingInner,"transform","rotate("+(a*63+l*.5).toFixed(1)+")"),e(t.coreHaloRust,"opacity",(.28+.14*(m?1:0)).toFixed(3)),e(t.runtimeBrakeGroup,"opacity",g(i(0,.22,y)).toFixed(3)),n(t.sumValueText,"ERR"),n(t.maxValueText,"ERR"),n(t.sumSubText,"输出已阻断"),n(t.maxSubText,"输出已阻断"),e(t.sumGaugeTint,"fill","#fb9873"),e(t.sumGaugeTint,"opacity","0.24"),e(t.maxGaugeTint,"fill","#fb9873"),e(t.maxGaugeTint,"opacity","0.24"),n(t.coreCenterMain,"抱闸"),n(t.coreCenterSub,"RUNTIME HALT"),n(t.broadcastAct,"运行中断"),n(t.broadcastMsg,"机械机构中途抱闸停机：已终止输出，不伪造未完成的计算结果。")}}function M(r,a){var d=g(i(.15,1.4,r)),y=b(i(1.5,2.35,r)),l=g(i(2.35,3,r));e(t.topPowerLed,"fill",r>2.35?"#fb9873":"#edcc83"),e(t.sumGearARot,"transform","rotate("+(180*d).toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-243*d).toFixed(1)+")");var L=a?22*y-18*l:26*y,m=a?26*y:22*y-18*l;e(t.shaftSumCoupler,"transform","translate("+L.toFixed(1)+", 0)"),e(t.shaftMaxCoupler,"transform","translate("+m.toFixed(1)+", 0)"),a?(n(t.maxValueText,d>.6?"5":"--"),n(t.maxSubText,"max 验收通过"),e(t.maxStatusLed,"fill","#8ee6cd"),n(t.maxStatusText,"验收通过 · 返回 5"),e(t.maxGaugeTint,"opacity","0.22"),e(t.pipeMaxCoreGlow,"opacity",(.2+.65*y).toFixed(3)),n(t.portMaxVal,y>.8?"5":"--"),e(t.portMaxLed,"fill",y>.8?"#8ee6cd":"#635943"),n(t.sumValueText,d>.6?"≠6":"--"),n(t.sumSubText,"预期 6 · 存在差异"),e(t.sumStatusLed,"fill",r>2.2?"#fb9873":"#edcc83"),n(t.sumStatusText,r>2.2?"结果存在差异":"正在验收…"),e(t.sumGaugeTint,"fill","#fb9873"),e(t.sumGaugeTint,"opacity",r>2.2?"0.28":"0.08"),e(t.pipeSumCoreGlow,"stroke","#fb9873"),e(t.pipeSumCoreGlow,"opacity",r>2.2?"0.75":"0.25"),n(t.portSumVal,r>2.2?"ERR":"--"),e(t.portSumLed,"fill",r>2.2?"#fb9873":"#635943"),e(t.mismatchTagSum,"opacity",l.toFixed(3)),e(t.coreHaloRust,"opacity",(.22*l).toFixed(3)),n(t.coreCenterMain,"拒接"),n(t.coreCenterSub,"SUM 验收偏差"),n(t.broadcastAct,"公开差异 · SUM"),n(t.broadcastMsg,"公开验收未通过：求和模块（sum_array）结果存在差异，中央接口拒绝闭合。")):(n(t.sumValueText,d>.6?"6":"--"),n(t.sumSubText,"sum 验收通过"),e(t.sumStatusLed,"fill","#b9f6a1"),n(t.sumStatusText,"验收通过 · 返回 6"),e(t.sumGaugeTint,"opacity","0.22"),e(t.pipeSumCoreGlow,"opacity",(.2+.65*y).toFixed(3)),n(t.portSumVal,y>.8?"6":"--"),e(t.portSumLed,"fill",y>.8?"#b9f6a1":"#635943"),n(t.maxValueText,d>.6?"≠5":"--"),n(t.maxSubText,"预期 5 · 存在差异"),e(t.maxStatusLed,"fill",r>2.2?"#fb9873":"#edcc83"),n(t.maxStatusText,r>2.2?"结果存在差异":"正在验收…"),e(t.maxGaugeTint,"fill","#fb9873"),e(t.maxGaugeTint,"opacity",r>2.2?"0.28":"0.08"),e(t.pipeMaxCoreGlow,"stroke","#fb9873"),e(t.pipeMaxCoreGlow,"opacity",r>2.2?"0.75":"0.25"),n(t.portMaxVal,r>2.2?"ERR":"--"),e(t.portMaxLed,"fill",r>2.2?"#fb9873":"#635943"),e(t.mismatchTagMax,"opacity",l.toFixed(3)),e(t.coreHaloRust,"opacity",(.22*l).toFixed(3)),n(t.coreCenterMain,"拒接"),n(t.coreCenterSub,"MAX 验收偏差"),n(t.broadcastAct,"公开差异 · MAX"),n(t.broadcastMsg,"公开验收未通过：最大值模块（max_array）结果存在差异，中央接口拒绝闭合。"))}function c(r){var a=g(i(.1,1.5,r));e(t.topPowerLed,"fill",r>2.2?"#fb9873":"#b9f6a1"),e(t.sumGearARot,"transform","rotate("+(180*a).toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-243*a).toFixed(1)+")"),n(t.sumValueText,a>.5?"6":"--"),n(t.maxValueText,a>.5?"5":"--"),n(t.maxHoldVal,a>.5?"5":"--"),n(t.sumSubText,"公开首例通过"),n(t.maxSubText,"公开首例通过"),e(t.sumStatusLed,"fill","#b9f6a1"),e(t.maxStatusLed,"fill","#8ee6cd"),n(t.sumStatusText,"公开首例 · 通过 (6)"),n(t.maxStatusText,"公开首例 · 通过 (5)"),e(t.sumGaugeTint,"opacity","0.22"),e(t.maxGaugeTint,"opacity","0.22");var d=g(i(1.7,3.05,r)),y=f(-374,0,d),l=r>3.05&&r<3.3?-4*Math.sin(i(3.05,3.3,r)*Math.PI):0;e(t.hiddenBulkhead,"transform","translate(0, "+(y+l).toFixed(1)+")"),r<1.7?(n(t.broadcastAct,"公开首例通过"),n(t.broadcastMsg,"公开首例验收通过（6 5），正在转入隐藏用例密封校验…")):(n(t.broadcastAct,"隐藏密封告警"),n(t.broadcastMsg,"公开首例通过，隐藏用例未通过：右侧密封隔板已降下（passed / total = 1 / 4）。"))}function h(r){e(t.topPowerLed,"fill","#b9f6a1"),g(i(0,.45,r));var a=b(i(.45,1.95,r)),d=b(i(.95,2.55,r));e(t.pipeArrSumGlow,"opacity",(.15+.65*a).toFixed(3)),e(t.pipeArrMaxGlow,"opacity",(.15+.65*d).toFixed(3));var y=360*a;e(t.sumGearARot,"transform","rotate("+y.toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-y*1.35).toFixed(1)+")");var l=52*Math.sin(a*Math.PI);e(t.sumNeedle,"transform","translate(62, 76) rotate("+l.toFixed(1)+")"),r>=1.55?(n(t.sumValueText,"6"),n(t.sumSubText,"验收确认 · return 6"),n(t.sumDeltaLabel,"接口就绪"),e(t.sumGaugeTint,"opacity","0.28"),e(t.sumStatusLed,"fill","#b9f6a1"),n(t.sumStatusText,"验收完成 · 输出 6")):r>=.45&&(n(t.sumValueText,".."),n(t.sumStatusText,"正在独立验收…"),e(t.sumStatusLed,"fill","#edcc83"));var L=-12*Math.sin(d*Math.PI);e(t.maxBalanceBeam,"transform","translate(68, 56) rotate("+L.toFixed(1)+")"),r>=2.15?(n(t.maxCmpIn,"5"),n(t.maxCmpCand,"5"),n(t.maxCmpVerdict,"峰值确认 = 5"),n(t.maxHoldVal,"5"),e(t.maxHoldBox,"stroke","#8ee6cd"),n(t.maxActionLabel,"峰值锁定"),n(t.maxValueText,"5"),n(t.maxSubText,"验收确认 · return 5"),e(t.maxGaugeTint,"opacity","0.28"),e(t.maxStatusLed,"fill","#8ee6cd"),n(t.maxStatusText,"验收完成 · 输出 5")):r>=.95&&(n(t.maxValueText,".."),n(t.maxStatusText,"正在独立验收…"),e(t.maxStatusLed,"fill","#edcc83"));var m=b(i(3.2,4.45,r)),E=T(i(4.25,5.05,r)),F=g(i(5.05,5.75,r));if(r>=3.2){var S=f(712,780,m),P=r<4.55?1:R(1-i(4.55,4.9,r),0,1);e(t.capsuleSum,"opacity",P.toFixed(3)),e(t.capsuleMax,"opacity",P.toFixed(3)),e(t.capsuleSum,"transform","translate("+S.toFixed(1)+", 146)"),e(t.capsuleMax,"transform","translate("+S.toFixed(1)+", 316)"),e(t.pipeSumCoreGlow,"opacity",(.2+.78*m).toFixed(3)),e(t.pipeMaxCoreGlow,"opacity",(.2+.78*m).toFixed(3));var B=R(28*E,0,31);e(t.shaftSumCoupler,"transform","translate("+B.toFixed(1)+", 0)"),e(t.shaftMaxCoupler,"transform","translate("+B.toFixed(1)+", 0)"),r>=4.4&&(n(t.portSumVal,"6"),n(t.portMaxVal,"5"),e(t.portSumLed,"fill","#b9f6a1"),e(t.portMaxLed,"fill","#8ee6cd")),r>=5&&(e(t.coreSegs[0],"opacity",(.12+.82*F).toFixed(3)),e(t.coreSegs[1],"opacity",(.12+.82*F).toFixed(3)),n(t.coreCenterMain,"6 | 5"),n(t.coreCenterSub,"联合确认完成"),e(t.coreCenterRing,"stroke","#edcc83"))}if(r>=5.85){for(var U=[5.85,6.07,6.29,6.51],N=0;N<4;N++){var K=T(i(U[N],U[N]+.36,r)),xt=-18*R(K,0,1.08);e(t.coreLocks[N],"transform","translate(0, "+xt.toFixed(1)+")"),K>.55&&e(t.coreLockTips[N],"fill","#b9f6a1")}var rt=Math.max(0,r-6.45),Y=R(rt/1.1,0,1),_=rt*(18+34*g(Y));e(t.coreRingOuter,"transform","rotate("+_.toFixed(1)+")"),e(t.coreRingMid,"transform","rotate("+(-_*1.45).toFixed(1)+")"),e(t.coreRingInner,"transform","rotate("+(_*2.1).toFixed(1)+")");var D=360+_*1.2;e(t.sumGearARot,"transform","rotate("+D.toFixed(1)+")"),e(t.sumGearBRot,"transform","rotate("+(-D*1.35).toFixed(1)+")");for(var ft=[6.65,6.95,7.25],nt=0;nt<3;nt++){var Ct=g(i(ft[nt],ft[nt]+.45,r));e(t.coreSegs[nt+2],"opacity",(.08+.88*Ct).toFixed(3))}var pt=g(i(6.7,8.15,r)),q=r>8.15?.06*Math.sin((r-8.15)*3.8):0;e(t.coreHaloGreen,"opacity",R(.68*pt+q,0,.85).toFixed(3)),e(t.workshopAmbientGlow,"opacity",R(.24*pt+q*.5,0,.32).toFixed(3));for(var j=0;j<t.coreRingNodes.length;j++)e(t.coreRingNodes[j],"opacity",(.25+.72*pt).toFixed(3));var H=g(i(7.85,8.45,r));e(t.victoryCrest,"opacity",H.toFixed(3)),e(t.coreCenterRing,"stroke","#b9f6a1"),n(t.coreCenterMain,"6  5"),n(t.coreCenterSub,r>7.6?"核心已复苏":"核心启动中")}r<.45?(n(t.broadcastAct,"预备 · 上电"),n(t.broadcastMsg,"中央自动化核心工位通电，准备启动双模块验收程序…")):r<3.15?(n(t.broadcastAct,"第一幕 · 模块验收"),n(t.broadcastMsg,r<2.25?"两套独立模块分别启动，正在验收求和与最大值运算接口…":"双模块验收完成，运算接口就绪。")):r<5.85?(n(t.broadcastAct,"第二幕 · 模块联调"),n(t.broadcastMsg,r<4.95?"求和结果 6 与最大值结果 5 沿独立通道汇入，机械接口正在闭合…":"接口联调完成，中央控制链路贯通。")):(n(t.broadcastAct,"第三幕 · 核心复苏"),n(t.broadcastMsg,r<7.5?"核心机械锁依次解除，环形传动装置启动，能源管路逐段点亮…":"自动化核心启动，工坊全面复苏。"))}function k(r,a,d){x();var y=s[r]||s.boss_clear;switch(n(t.topModeLabel,"STATE: "+y.label),r){case"idle_fault":G(a);break;case"demo_guide":ct(a);break;case"compile_error":ht(a);break;case"runtime_error":u(a);break;case"public_mismatch_1":M(a,!0);break;case"public_mismatch_2":M(a,!1);break;case"hidden_fail":c(a);break;default:h(a);break}var l=d>0?R(a/d,0,1):1;n(t.broadcastTime,a.toFixed(2)+"s / "+d.toFixed(2)+"s"),e(t.broadcastProgFill,"width",(68*l).toFixed(1))}return{duration:r=>s[r].duration,draw:(r,a)=>k(a,r,s[a].duration)}}const Kt=`<svg id="stage-svg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A4-01 控制器模块 闭区间限幅调速台机械舞台">
<style>
  :host {
    --surface: #182220;
    --raised: #233029;
    --line: #635943;
    --desk-edge: #9d7948;
    --desk-gold: #edcc83;
    --desk-ivory: #f4edda;
    --desk-green: #b9f6a1;
    --accent: #b4efa3;
    --sea: #8ee6cd;
    --rust: #fb9873;
    --shadow: #0c1210;
    --mono: ui-monospace, "Cascadia Code", Consolas, "Courier New", monospace;
    --sans: "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    min-height: 100%;
    background: radial-gradient(circle at 50% 0%, #24332d 0%, #141c1a 56%, #0d1311 100%);
    color: var(--desk-ivory);
    font-family: var(--sans);
  }

  .workshop-shell {
    max-width: 1208px;
    margin: 0 auto;
    padding: 16px 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .stage-cabinet {
    position: relative;
    background: linear-gradient(180deg, #1d2825 0%, var(--surface) 100%);
    border: 2px solid var(--desk-edge);
    border-radius: 14px;
    padding: 10px;
    box-shadow:
      0 18px 40px rgba(0, 0, 0, 0.52),
      inset 0 1px 0 rgba(237, 204, 131, 0.25);
  }

  .stage-viewport {
    position: relative;
    width: 100%;
    aspect-ratio: 1160 / 460;
    border-radius: 9px;
    overflow: hidden;
    background: var(--surface);
  }

  #stage-svg {
    display: block;
    width: 100%;
    height: 100%;
    user-select: none;
  }

  .obscured-veil {
    position: absolute;
    inset: 0;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(12, 18, 16, 0.86);
    border: 2px dashed var(--desk-gold);
    border-radius: 9px;
    color: var(--desk-ivory);
    z-index: 5;
  }

  .obscured-veil.is-active {
    display: flex;
  }

  .obscured-card {
    background: var(--raised);
    border: 1.5px solid var(--desk-edge);
    border-radius: 10px;
    padding: 14px 22px;
    text-align: center;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
  }

  .obscured-card strong {
    display: block;
    color: var(--desk-gold);
    font-size: 15px;
    margin-bottom: 4px;
  }

  .obscured-card span {
    font-size: 12.5px;
    color: #c8c4b2;
    font-family: var(--mono);
  }

  .hud-deck {
    background: linear-gradient(180deg, var(--raised) 0%, #1b2622 100%);
    border: 1.5px solid var(--line);
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.34);
  }

  .hud-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .hud-label {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--desk-gold);
    text-transform: uppercase;
    padding-right: 4px;
    font-family: var(--mono);
  }

  .btn-group {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  button {
    appearance: none;
    border: 1px solid var(--line);
    background: #1a2521;
    color: var(--desk-ivory);
    border-radius: 7px;
    padding: 6px 10px;
    font-size: 12.5px;
    font-family: var(--sans);
    cursor: pointer;
    transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.08s ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  button:hover {
    background: #273730;
    border-color: var(--desk-edge);
  }

  button:active {
    transform: translateY(1px);
  }

  button.is-active {
    background: linear-gradient(180deg, #3b3322 0%, #2a2417 100%);
    border-color: var(--desk-gold);
    color: var(--desk-gold);
    font-weight: 700;
    box-shadow: inset 0 0 0 1px rgba(237, 204, 131, 0.28);
  }

  button.is-danger {
    border-color: rgba(251, 152, 115, 0.55);
  }

  button.is-danger.is-active {
    background: linear-gradient(180deg, #42261e 0%, #2d1a15 100%);
    border-color: var(--rust);
    color: var(--rust);
  }

  button.is-ok.is-active {
    background: linear-gradient(180deg, #213829 0%, #17281e 100%);
    border-color: var(--desk-green);
    color: var(--desk-green);
  }

  button.btn-download {
    margin-left: auto;
    background: linear-gradient(180deg, #3b3322 0%, #282115 100%);
    border-color: var(--desk-gold);
    color: var(--desk-gold);
    font-weight: 700;
  }

  button.btn-download:hover {
    background: linear-gradient(180deg, #4b402a 0%, #332a1b 100%);
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--line);
    flex-shrink: 0;
  }

  .dot-gold { background: var(--desk-gold); }
  .dot-sea { background: var(--sea); }
  .dot-green { background: var(--desk-green); }
  .dot-rust { background: var(--rust); }
  .dot-cold { background: #7f8d88; }

  .divider {
    width: 1px;
    height: 22px;
    background: rgba(157, 121, 72, 0.35);
    margin: 0 2px;
  }

  .progress-row {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 12px;
  }

  .progress-track {
    width: 100%;
    accent-color: var(--desk-gold);
    cursor: pointer;
    height: 6px;
  }

  .telemetry-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-family: var(--mono);
    font-size: 11.5px;
    color: #c8c4b2;
    padding-top: 4px;
    border-top: 1px solid rgba(99, 89, 67, 0.45);
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 8px;
    border-radius: 999px;
    background: #141c1a;
    border: 1px solid #3c463d;
  }

  .pill-ok {
    color: var(--desk-green);
    border-color: rgba(185, 246, 161, 0.45);
  }

  .pill-warn {
    color: var(--rust);
    border-color: rgba(251, 152, 115, 0.45);
  }

  .pill-sea {
    color: var(--sea);
    border-color: rgba(142, 230, 205, 0.45);
  }

  .spec-footnote {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: #b4b3a3;
    padding: 0 4px;
  }

  .spec-footnote code {
    font-family: var(--mono);
    color: var(--desk-gold);
    background: rgba(35, 48, 41, 0.75);
    padding: 1px 6px;
    border-radius: 4px;
    border: 1px solid rgba(99, 89, 67, 0.45);
  }

svg { display:block; width:100%; height:auto }
:host([data-sealed]) svg text { visibility:hidden }
</style>
        <defs>
          <!-- Industrial Metallic & Workshop Gradients -->
          <linearGradient id="benchBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e2b27"/>
            <stop offset="55%" stop-color="#182220"/>
            <stop offset="100%" stop-color="#121a18"/>
          </linearGradient>
          <linearGradient id="panelRecess" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#121a18"/>
            <stop offset="100%" stop-color="#1a2623"/>
          </linearGradient>
          <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f5dc9b"/>
            <stop offset="35%" stop-color="#d5ad62"/>
            <stop offset="75%" stop-color="#9d7948"/>
            <stop offset="100%" stop-color="#6b502c"/>
          </linearGradient>
          <linearGradient id="brassVert" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2d792"/>
            <stop offset="45%" stop-color="#c39852"/>
            <stop offset="100%" stop-color="#7c5d32"/>
          </linearGradient>
          <linearGradient id="copperGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e59e72"/>
            <stop offset="50%" stop-color="#b46a42"/>
            <stop offset="100%" stop-color="#6d3a20"/>
          </linearGradient>
          <linearGradient id="steelRail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#b8c4bc"/>
            <stop offset="45%" stop-color="#6d7c74"/>
            <stop offset="100%" stop-color="#3c4741"/>
          </linearGradient>
          <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fbf6e8"/>
            <stop offset="100%" stop-color="#e6dcc0"/>
          </linearGradient>
          <linearGradient id="safeBandGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.22"/>
            <stop offset="50%" stop-color="#b9f6a1" stop-opacity="0.30"/>
            <stop offset="100%" stop-color="#edcc83" stop-opacity="0.24"/>
          </linearGradient>
          <linearGradient id="brakeIron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e5854"/>
            <stop offset="50%" stop-color="#2b3330"/>
            <stop offset="100%" stop-color="#191e1c"/>
          </linearGradient>
          <radialGradient id="glassDial" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#283933"/>
            <stop offset="75%" stop-color="#141e1b"/>
            <stop offset="100%" stop-color="#0d1412"/>
          </radialGradient>

          <!-- Blueprint Grid Pattern -->
          <pattern id="benchGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#8ee6cd" stroke-opacity="0.06" stroke-width="1"/>
          </pattern>

          <!-- Diagonal Hazard Stripe Pattern -->
          <pattern id="hazardHatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="12" height="12" fill="#231916"/>
            <rect width="5" height="12" fill="#fb9873" fill-opacity="0.22"/>
          </pattern>

          <!-- Shutter Bottom Warning Stripe -->
          <pattern id="shutterWarn" width="18" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="18" height="14" fill="#221916"/>
            <rect width="8" height="14" fill="#edcc83" fill-opacity="0.88"/>
          </pattern>

          <!-- Subtle Glow Filter -->
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <!-- Clip Paths -->
          <clipPath id="shutterClip">
            <rect x="842" y="70" width="298" height="366" rx="8"/>
          </clipPath>
          <clipPath id="centerBayClip">
            <rect x="306" y="74" width="528" height="358" rx="8"/>
          </clipPath>
        </defs>

        <!-- ==================== LAYER 0: BENCH BASE & CHASSIS ==================== -->
        <g id="layer-bench">
          <rect x="0" y="0" width="1160" height="460" fill="url(#benchBg)"/>
          <rect x="10" y="10" width="1140" height="440" rx="10" fill="url(#benchGrid)" stroke="#9d7948" stroke-width="2.5"/>
          <rect x="16" y="16" width="1128" height="428" rx="7" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="6 4" opacity="0.55"/>
          <!-- Brass Corner Gussets -->
          <path d="M 10 38 L 10 10 L 38 10 L 38 18 L 18 18 L 18 38 Z" fill="url(#brassGrad)"/>
          <path d="M 1122 10 L 1150 10 L 1150 38 L 1142 38 L 1142 18 L 1122 18 Z" fill="url(#brassGrad)"/>
          <path d="M 10 422 L 10 450 L 38 450 L 38 442 L 18 442 L 18 422 Z" fill="url(#brassGrad)"/>
          <path d="M 1122 450 L 1150 450 L 1150 422 L 1142 422 L 1142 442 L 1122 442 Z" fill="url(#brassGrad)"/>
          <!-- Slotted Brass Rivets -->
          <g transform="translate(26,26)"><circle r="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/><line x1="-3.5" y1="-1.5" x2="3.5" y2="1.5" stroke="#4c3a22" stroke-width="1.4"/></g>
          <g transform="translate(1134,26)"><circle r="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/><line x1="-3.5" y1="-1.5" x2="3.5" y2="1.5" stroke="#4c3a22" stroke-width="1.4"/></g>
          <g transform="translate(26,434)"><circle r="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/><line x1="-3.5" y1="-1.5" x2="3.5" y2="1.5" stroke="#4c3a22" stroke-width="1.4"/></g>
          <g transform="translate(1134,434)"><circle r="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/><line x1="-3.5" y1="-1.5" x2="3.5" y2="1.5" stroke="#4c3a22" stroke-width="1.4"/></g>
        </g>

        <!-- ==================== LAYER 1: TOP NAMEPLATE BAR ==================== -->
        <g id="layer-header">
          <rect x="36" y="20" width="404" height="40" rx="6" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="2"/>
          <rect x="42" y="26" width="66" height="28" rx="4" fill="#233029" stroke="#635943" stroke-width="1"/>
          <text x="75" y="44" text-anchor="middle" fill="#edcc83" font-size="12.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">E-A4-01</text>
          <text x="120" y="38" fill="#1b2622" font-size="14" font-weight="800">控制器模块 · 闭区间限幅调速台</text>
          <text x="120" y="53" fill="#524937" font-size="10.5" font-weight="600">A4 自动化工坊 · 双挡块机械限幅机构</text>

          <rect x="452" y="20" width="356" height="40" rx="6" fill="#131c1a" stroke="#9d7948" stroke-width="1.8"/>
          <circle cx="464" cy="40" r="3" fill="#9d7948"/>
          <circle cx="796" cy="40" r="3" fill="#9d7948"/>
          <text x="630" y="38" text-anchor="middle" fill="#edcc83" font-size="13.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">int clamp(int x, int lo, int hi)</text>
          <text x="630" y="53" text-anchor="middle" fill="#8ee6cd" font-size="10" font-family="ui-monospace,Consolas,monospace">闭区间约束 [lo, hi] · 边界: x=lo/hi, lo=hi</text>

          <rect x="820" y="20" width="304" height="40" rx="6" fill="#16201d" stroke="#635943" stroke-width="1.6"/>
          <circle id="hdr-power-led" cx="840" cy="40" r="6" fill="#b9f6a1" stroke="#3c4d44" stroke-width="1.5"/>
          <text id="hdr-state-badge" x="856" y="37" fill="#f4edda" font-size="12.5" font-weight="700">教学演示 · DEMO</text>
          <text id="hdr-sub-info" x="856" y="52" fill="#9bb3a8" font-size="10.5" font-family="ui-monospace,Consolas,monospace">public-01: 9 0 5 → 5</text>
        </g>

        <!-- ==================== LAYER 2: LEFT ZONE (POWER & INPUT GEARS) ==================== -->
        <g id="layer-left-tower">
          <rect x="24" y="74" width="270" height="358" rx="8" fill="url(#panelRecess)" stroke="#635943" stroke-width="1.8"/>
          <text x="38" y="94" fill="#edcc83" font-size="11.5" font-weight="700" letter-spacing="1">动力总闸与输入齿轮塔</text>
          <line x1="36" y1="101" x2="282" y2="101" stroke="#635943" stroke-width="1" opacity="0.6"/>

          <!-- Main Knife Switch Assembly -->
          <g id="power-switch-box">
            <rect x="34" y="110" width="76" height="122" rx="6" fill="#182220" stroke="#635943" stroke-width="1.4"/>
            <text x="72" y="125" text-anchor="middle" fill="#c9be9e" font-size="10" font-weight="700">主闸供电</text>
            <rect x="63" y="136" width="18" height="10" rx="2" fill="#444e4a" stroke="#635943"/>
            <rect x="61" y="192" width="22" height="12" rx="2" fill="url(#brassGrad)" stroke="#4c3a22"/>
            <path id="power-conduit" d="M 83 198 L 114 198 L 114 246 L 306 246" fill="none" stroke="#8ee6cd" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>
            <path id="power-conduit-pulse" d="M 83 198 L 114 198 L 114 246 L 306 246" fill="none" stroke="#b9f6a1" stroke-width="1.6" stroke-dasharray="10 14" opacity="0.85"/>
            <g id="knife-blade" transform="translate(72, 168) rotate(24)">
              <rect x="-4.5" y="-32" width="9" height="64" rx="2" fill="url(#copperGrad)" stroke="#4c2c1a" stroke-width="1"/>
              <rect x="-11" y="-39" width="22" height="11" rx="3" fill="#2c241b" stroke="#edcc83" stroke-width="1.2"/>
              <circle cx="0" cy="0" r="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            </g>
            <g id="cold-lock-pin" opacity="0">
              <rect x="44" y="160" width="56" height="16" rx="3" fill="#2b211d" stroke="#fb9873" stroke-width="1.3"/>
              <text x="72" y="171.5" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">COLD LOCK</text>
            </g>
            <circle id="switch-lamp" cx="72" cy="218" r="6.5" fill="#b9f6a1" stroke="#3c4d44" stroke-width="1.4"/>
            <text id="switch-status-txt" x="72" y="229" text-anchor="middle" fill="#b9f6a1" font-size="8.5" font-family="ui-monospace,Consolas,monospace">ON</text>
          </g>

          <!-- Three Parameter Cartridges (public-01: x=9, lo=0, hi=5) -->
          <g id="param-cartridges">
            <rect x="120" y="110" width="162" height="122" rx="6" fill="#182220" stroke="#635943" stroke-width="1.4"/>
            <text x="201" y="125" text-anchor="middle" fill="#c9be9e" font-size="10" font-weight="700">实参入料（public-01）</text>

            <g transform="translate(130, 134)">
              <rect width="142" height="26" rx="4" fill="#233029" stroke="#9d7948" stroke-width="1.2"/>
              <text x="10" y="17" fill="#edcc83" font-size="12" font-weight="700" font-family="ui-monospace,Consolas,monospace">x</text>
              <rect x="30" y="7" width="68" height="12" rx="3" fill="#121a18" stroke="#4d574f"/>
              <rect x="32" y="9" width="58" height="8" rx="2" fill="#fb9873"/>
              <rect x="105" y="4" width="31" height="18" rx="3" fill="#f4edda"/>
              <text x="120.5" y="17" text-anchor="middle" fill="#1b2622" font-size="12" font-weight="800" font-family="ui-monospace,Consolas,monospace">9</text>
            </g>

            <g transform="translate(130, 166)">
              <rect width="142" height="26" rx="4" fill="#233029" stroke="#635943" stroke-width="1.2"/>
              <text x="8" y="17" fill="#8ee6cd" font-size="11.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">lo</text>
              <rect x="30" y="7" width="68" height="12" rx="3" fill="#121a18" stroke="#4d574f"/>
              <rect x="32" y="9" width="12" height="8" rx="2" fill="#8ee6cd"/>
              <rect x="105" y="4" width="31" height="18" rx="3" fill="#f4edda"/>
              <text x="120.5" y="17" text-anchor="middle" fill="#1b2622" font-size="12" font-weight="800" font-family="ui-monospace,Consolas,monospace">0</text>
            </g>

            <g transform="translate(130, 198)">
              <rect width="142" height="26" rx="4" fill="#233029" stroke="#635943" stroke-width="1.2"/>
              <text x="8" y="17" fill="#edcc83" font-size="11.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">hi</text>
              <rect x="30" y="7" width="68" height="12" rx="3" fill="#121a18" stroke="#4d574f"/>
              <rect x="32" y="9" width="36" height="8" rx="2" fill="#edcc83"/>
              <rect x="105" y="4" width="31" height="18" rx="3" fill="#f4edda"/>
              <text x="120.5" y="17" text-anchor="middle" fill="#1b2622" font-size="12" font-weight="800" font-family="ui-monospace,Consolas,monospace">5</text>
            </g>
          </g>

          <!-- Meshing 3-Gear Brass Reduction Housing (True-Math Tooth Paths populated via JS on init) -->
          <g id="gear-housing">
            <rect x="34" y="242" width="248" height="178" rx="7" fill="#101816" stroke="#9d7948" stroke-width="1.6"/>
            <text x="46" y="259" fill="#9d7948" font-size="10" font-weight="700" font-family="ui-monospace,Consolas,monospace">DRIVE GEAR TRAIN · 12:16:10</text>

            <g id="gear-a" transform="translate(94, 336) rotate(0)">
              <path id="gear-a-path" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
              <circle r="19" fill="#1b2622" stroke="#9d7948" stroke-width="1.5"/>
              <line x1="-19" y1="0" x2="19" y2="0" stroke="#9d7948" stroke-width="3"/>
              <line x1="0" y1="-19" x2="0" y2="19" stroke="#9d7948" stroke-width="3"/>
              <circle r="7.5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            </g>

            <g id="gear-b" transform="translate(166, 310) rotate(11.25)">
              <path id="gear-b-path" fill="url(#copperGrad)" stroke="#4c2c1a" stroke-width="1.2"/>
              <circle r="24" fill="#182220" stroke="#c39852" stroke-width="1.5"/>
              <line x1="-24" y1="0" x2="24" y2="0" stroke="#c39852" stroke-width="3.2"/>
              <line x1="0" y1="-24" x2="0" y2="24" stroke="#c39852" stroke-width="3.2"/>
              <circle r="9" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            </g>

            <g id="gear-c" transform="translate(232, 346) rotate(6)">
              <path id="gear-c-path" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
              <circle r="16" fill="#182220" stroke="#edcc83" stroke-width="1.4"/>
              <line x1="-16" y1="0" x2="16" y2="0" stroke="#edcc83" stroke-width="2.6"/>
              <circle r="6.5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            </g>

            <!-- Analog Brass Torque Gauge -->
            <g id="pressure-gauge" transform="translate(242, 278)">
              <circle r="26" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
              <circle r="21.5" fill="url(#glassDial)" stroke="#635943" stroke-width="1"/>
              <path d="M -14 11 A 17 17 0 0 1 6 -16" fill="none" stroke="#b9f6a1" stroke-width="3" stroke-linecap="round"/>
              <path d="M 8 -15 A 17 17 0 0 1 15 10" fill="none" stroke="#fb9873" stroke-width="3" stroke-linecap="round"/>
              <g id="gauge-needle" transform="rotate(-110)">
                <line x1="0" y1="4" x2="0" y2="-16" stroke="#f4edda" stroke-width="1.8" stroke-linecap="round"/>
                <circle r="3" fill="#edcc83"/>
              </g>
              <text x="0" y="14" text-anchor="middle" fill="#c9be9e" font-size="6.8" font-family="ui-monospace,Consolas,monospace">TORQ</text>
            </g>

            <rect x="44" y="394" width="166" height="18" rx="3" fill="#182220" stroke="#3c4d44"/>
            <text id="gear-rpm-readout" x="127" y="406.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-family="ui-monospace,Consolas,monospace">联轴传动: 待命</text>
          </g>
        </g>

        <!-- ==================== LAYER 3: CENTER CLAMP RAIL STAGE ==================== -->
        <g id="layer-center-stage" clip-path="url(#centerBayClip)">
          <rect x="306" y="74" width="528" height="358" rx="8" fill="#151f1c" stroke="#9d7948" stroke-width="2"/>
          <line x1="418" y1="108" x2="418" y2="268" stroke="#8ee6cd" stroke-width="1" stroke-dasharray="4 4" opacity="0.45"/>
          <line x1="608" y1="108" x2="608" y2="268" stroke="#edcc83" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.6"/>
          <line x1="760" y1="108" x2="760" y2="268" stroke="#fb9873" stroke-width="1" stroke-dasharray="3 4" opacity="0.45"/>

          <text x="322" y="96" fill="#edcc83" font-size="12" font-weight="700" letter-spacing="0.8">闭区间限幅精密滑轨 [lo, hi]</text>
          <path d="M 418 112 L 418 104 L 608 104 L 608 112" fill="none" stroke="#b9f6a1" stroke-width="1.8"/>
          <rect x="470" y="93" width="86" height="19" rx="4" fill="#1d2d25" stroke="#b9f6a1" stroke-width="1"/>
          <text x="513" y="106" text-anchor="middle" fill="#b9f6a1" font-size="10.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">[0 , 5] 安全区</text>

          <g id="raw-x-marker" transform="translate(760, 96)">
            <rect x="-42" y="-11" width="84" height="20" rx="4" fill="#2c1d18" stroke="#fb9873" stroke-width="1.1"/>
            <text x="0" y="3" text-anchor="middle" fill="#fb9873" font-size="10" font-weight="700" font-family="ui-monospace,Consolas,monospace">原值 x = 9</text>
            <polygon points="-4,10 4,10 0,16" fill="#fb9873"/>
          </g>

          <g id="public01-ok-emblem" transform="translate(658, 84)" opacity="0">
            <rect x="0" y="0" width="156" height="24" rx="5" fill="#193122" stroke="#b9f6a1" stroke-width="1.4"/>
            <circle cx="14" cy="12" r="4.5" fill="#b9f6a1"/>
            <text x="25" y="16" fill="#b9f6a1" font-size="10.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">公开首例 PASS (5)</text>
          </g>

          <!-- Upper Threaded Leadscrew -->
          <g id="upper-leadscrew">
            <rect x="334" y="135" width="472" height="10" rx="3" fill="url(#brassVert)" stroke="#4c3a22" stroke-width="1"/>
            <g id="leadscrew-threads"></g>
            <rect x="326" y="130" width="12" height="20" rx="2" fill="url(#brassGrad)" stroke="#4c3a22"/>
            <rect x="802" y="130" width="12" height="20" rx="2" fill="url(#brassGrad)" stroke="#4c3a22"/>
          </g>

          <!-- Recessed Track Bed & Zone Bands -->
          <g id="track-bed">
            <rect x="328" y="190" width="484" height="68" rx="6" fill="#0f1715" stroke="#635943" stroke-width="1.6"/>
            <rect x="342" y="198" width="76" height="52" fill="url(#hazardHatch)"/>
            <rect id="safe-band-rect" x="418" y="198" width="190" height="52" fill="url(#safeBandGrad)" stroke="#8ee6cd" stroke-opacity="0.45" stroke-width="1"/>
            <rect x="608" y="198" width="190" height="52" fill="url(#hazardHatch)"/>
            <rect x="332" y="195" width="476" height="7" rx="3" fill="url(#steelRail)"/>
            <rect x="332" y="246" width="476" height="7" rx="3" fill="url(#steelRail)"/>
            <rect x="328" y="192" width="12" height="64" rx="2" fill="url(#brassGrad)" stroke="#4c3a22"/>
            <rect x="800" y="192" width="12" height="64" rx="2" fill="url(#brassGrad)" stroke="#4c3a22"/>
          </g>

          <!-- Lower Stop Jaw Assembly (lo = 0) -->
          <g id="lower-stop-jaw">
            <path id="lo-spring" d="M 364 222 L 366 215.5 L 368 222 L 370 228.5 L 372 222 L 374 215.5 L 376 222 L 378 228.5 L 380 222 L 382 215.5 L 384 222 L 386 228.5 L 388 222 L 390 215.5 L 392 222" fill="none" stroke="#c98557" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <g id="lo-jaw-head" transform="translate(0, 0)">
              <rect x="378" y="182" width="16" height="84" rx="3" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.3"/>
              <rect x="391" y="198" width="4.5" height="52" rx="1.5" fill="#8ee6cd"/>
              <path d="M 386 182 L 386 164 L 418 164 L 418 176" fill="none" stroke="#8ee6cd" stroke-width="1.6"/>
              <polygon points="414,175 422,175 418,182" fill="#8ee6cd"/>
              <rect x="352" y="152" width="54" height="20" rx="3.5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.2"/>
              <text x="379" y="165.5" text-anchor="middle" fill="#1b2622" font-size="10.5" font-weight="800" font-family="ui-monospace,Consolas,monospace">lo = 0</text>
            </g>
          </g>

          <!-- Upper Stop Jaw Assembly (hi = 5) -->
          <g id="upper-stop-jaw">
            <rect x="626" y="128" width="32" height="24" rx="3" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.3"/>
            <circle cx="642" cy="140" r="4" fill="#233029" stroke="#edcc83"/>
            <g id="hi-jaw-gate" transform="translate(0, 0)">
              <path id="hi-spring" d="M 636 222 L 638 215.5 L 640 222 L 642 228.5 L 644 222 L 646 215.5 L 648 222 L 650 228.5 L 652 222 L 654 215.5 L 656 222 L 658 228.5 L 660 222 L 662 215.5 L 664 222" fill="none" stroke="#e59e72" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="632" y="176" width="18" height="90" rx="3" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.3"/>
              <rect x="631" y="198" width="4.5" height="52" rx="1.5" fill="#edcc83"/>
              <path d="M 650 184 L 668 184 L 668 206 L 650 206 Z" fill="#233029" stroke="#9d7948" stroke-width="1.2"/>
              <circle id="hi-lock-led" cx="659" cy="195" r="4.5" fill="#edcc83"/>
              <path d="M 640 176 L 640 162 L 608 162 L 608 175" fill="none" stroke="#edcc83" stroke-width="1.6"/>
              <polygon points="604,174 612,174 608,181" fill="#edcc83"/>
              <rect x="650" y="152" width="56" height="20" rx="3.5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.2"/>
              <text x="678" y="165.5" text-anchor="middle" fill="#1b2622" font-size="10.5" font-weight="800" font-family="ui-monospace,Consolas,monospace">hi = 5</text>
            </g>
          </g>

          <!-- Ghost Overshoot Indicator -->
          <g id="clamp-ghost-link" opacity="0">
            <line x1="608" y1="224" x2="760" y2="224" stroke="#fb9873" stroke-width="2" stroke-dasharray="5 5"/>
            <circle cx="760" cy="224" r="14" fill="none" stroke="#fb9873" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="760" y="228" text-anchor="middle" fill="#fb9873" font-size="11" font-weight="700" font-family="ui-monospace,Consolas,monospace">9</text>
            <rect x="668" y="209" width="66" height="17" rx="3" fill="#2c1d18" stroke="#fb9873" stroke-width="1"/>
            <text x="701" y="221" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700">越界截断</text>
          </g>

          <!-- Telescoping Actuator Push Rod -->
          <rect id="push-rod-outer" x="306" y="219" width="110" height="10" rx="2" fill="url(#brassVert)" stroke="#4c3a22" stroke-width="1"/>
          <rect id="push-rod-inner" x="306" y="221.5" width="112" height="5" rx="1.5" fill="url(#steelRail)"/>

          <!-- Moving 4-Roller Brass Value Carriage -->
          <g id="value-carriage" transform="translate(418, 224)">
            <circle cx="-17" cy="-25" r="5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            <circle cx="17" cy="-25" r="5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            <circle cx="-17" cy="25" r="5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            <circle cx="17" cy="25" r="5" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.2"/>
            <rect x="-24" y="-26" width="48" height="52" rx="6" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.6"/>
            <rect x="-20" y="-22" width="40" height="44" rx="4" fill="#1d2824" stroke="#635943" stroke-width="1"/>
            <polygon points="-4,-35 4,-35 0,-26" fill="#f4edda"/>
            <polygon points="-4,38 4,38 0,27" fill="#edcc83"/>
            <rect x="-15" y="-12" width="30" height="24" rx="3" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.1"/>
            <text id="carriage-val-text" x="0" y="5.5" text-anchor="middle" fill="#1b2622" font-size="16" font-weight="800" font-family="ui-monospace,Consolas,monospace">0</text>
            <circle id="carriage-led" cx="0" cy="-17" r="3.2" fill="#8ee6cd"/>
          </g>

          <circle id="impact-ring" cx="608" cy="224" r="18" fill="none" stroke="#b9f6a1" stroke-width="2.5" opacity="0"/>

          <!-- Emergency Mechanical Brake Calipers (runtime_error 抱闸) -->
          <g id="brake-calipers">
            <g id="brake-top" transform="translate(555, 160)">
              <rect x="-24" y="-12" width="48" height="16" rx="3" fill="url(#brakeIron)" stroke="#7c8782" stroke-width="1.3"/>
              <path d="M -20 4 L 20 4 L 14 14 L -14 14 Z" fill="url(#copperGrad)" stroke="#4c2c1a" stroke-width="1.1"/>
              <line x1="-10" y1="8" x2="10" y2="8" stroke="#2c1d18" stroke-width="1.5"/>
              <circle cx="0" cy="-4" r="3.5" fill="#fb9873" id="brake-led-top" opacity="0.25"/>
            </g>
            <g id="brake-bot" transform="translate(555, 288)">
              <rect x="-24" y="-4" width="48" height="16" rx="3" fill="url(#brakeIron)" stroke="#7c8782" stroke-width="1.3"/>
              <path d="M -14 -14 L 14 -14 L 20 -4 L -20 -4 Z" fill="url(#copperGrad)" stroke="#4c2c1a" stroke-width="1.1"/>
              <line x1="-10" y1="-8" x2="10" y2="-8" stroke="#2c1d18" stroke-width="1.5"/>
              <circle cx="0" cy="4" r="3.5" fill="#fb9873" id="brake-led-bot" opacity="0.25"/>
            </g>
            <g id="brake-sparks" transform="translate(555, 224)" opacity="0" filter="url(#softGlow)">
              <line x1="-18" y1="-22" x2="-34" y2="-36" stroke="#edcc83" stroke-width="2" stroke-linecap="round"/>
              <line x1="16" y1="-24" x2="35" y2="-34" stroke="#fb9873" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="-22" y1="22" x2="-38" y2="33" stroke="#fb9873" stroke-width="2" stroke-linecap="round"/>
              <line x1="20" y1="22" x2="36" y2="37" stroke="#edcc83" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="-28" cy="-16" r="2.2" fill="#f4edda"/>
              <circle cx="30" cy="14" r="2.4" fill="#fb9873"/>
            </g>
          </g>

          <!-- Engraved Brass Vernier Ruler (-2 .. 10, populated deterministically via JS) -->
          <g id="brass-ruler">
            <rect x="328" y="266" width="484" height="40" rx="4" fill="#182220" stroke="#635943" stroke-width="1.2"/>
            <g id="ruler-ticks"></g>
          </g>

          <!-- Three-Branch Mechanical Cam Selector -->
          <g id="branch-cam-bar">
            <text x="322" y="325" fill="#c9be9e" font-size="10.5" font-weight="700">机械分支凸轮判定（clamp 三分支逻辑）</text>

            <g id="cam-lo" transform="translate(322, 333)">
              <rect width="154" height="84" rx="6" fill="#182220" stroke="#635943" stroke-width="1.5"/>
              <circle class="cam-led" cx="16" cy="18" r="5" fill="#3a4540" stroke="#635943"/>
              <text x="29" y="22" fill="#8ee6cd" font-size="12" font-weight="700" font-family="ui-monospace,Consolas,monospace">if (x &lt; lo)</text>
              <line x1="12" y1="32" x2="142" y2="32" stroke="#3c463d" stroke-width="1"/>
              <text x="14" y="51" fill="#c9be9e" font-size="11.5" font-family="ui-monospace,Consolas,monospace">return lo;</text>
              <text x="14" y="70" fill="#8a968f" font-size="10">下限挡块拦截低越界</text>
            </g>

            <g id="cam-mid" transform="translate(490, 333)">
              <rect width="160" height="84" rx="6" fill="#182220" stroke="#635943" stroke-width="1.5"/>
              <circle class="cam-led" cx="16" cy="18" r="5" fill="#3a4540" stroke="#635943"/>
              <text x="29" y="22" fill="#b9f6a1" font-size="11.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">lo &lt;= x &lt;= hi</text>
              <line x1="12" y1="32" x2="148" y2="32" stroke="#3c463d" stroke-width="1"/>
              <text x="14" y="51" fill="#c9be9e" font-size="11.5" font-family="ui-monospace,Consolas,monospace">return x;</text>
              <text x="14" y="70" fill="#8a968f" font-size="10">闭区间内原值直通</text>
            </g>

            <g id="cam-hi" transform="translate(664, 333)">
              <rect width="154" height="84" rx="6" fill="#182220" stroke="#635943" stroke-width="1.5"/>
              <circle class="cam-led" cx="16" cy="18" r="5" fill="#3a4540" stroke="#635943"/>
              <text x="29" y="22" fill="#edcc83" font-size="12" font-weight="700" font-family="ui-monospace,Consolas,monospace">if (x &gt; hi)</text>
              <line x1="12" y1="32" x2="142" y2="32" stroke="#3c463d" stroke-width="1"/>
              <text x="14" y="51" fill="#c9be9e" font-size="11.5" font-family="ui-monospace,Consolas,monospace">return hi;</text>
              <text x="14" y="70" fill="#8a968f" font-size="10">上限挡块截断至 5</text>
            </g>
          </g>
        </g>

        <!-- ==================== LAYER 4: RIGHT ZONE (OUTPUT VERIFICATION DOCK) ==================== -->
        <g id="layer-right-dock">
          <rect x="846" y="74" width="290" height="358" rx="8" fill="url(#panelRecess)" stroke="#635943" stroke-width="1.8"/>
          <text x="862" y="95" fill="#edcc83" font-size="11.5" font-weight="700" letter-spacing="1">输出验收台 · OUTPUT DOCK</text>
          <line x1="860" y1="102" x2="1122" y2="102" stroke="#635943" stroke-width="1" opacity="0.6"/>

          <rect x="860" y="112" width="262" height="92" rx="7" fill="#182220" stroke="#9d7948" stroke-width="1.5"/>
          <text x="874" y="131" fill="#c9be9e" font-size="10.5" font-weight="700">实测返回值 (stdout)</text>
          <rect x="874" y="140" width="112" height="52" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.6"/>
          <text id="out-actual-val" x="930" y="176" text-anchor="middle" fill="#1b2622" font-size="30" font-weight="800" font-family="ui-monospace,Consolas,monospace">5</text>

          <rect x="998" y="140" width="112" height="52" rx="5" fill="#121a18" stroke="#4d574f" stroke-width="1.2"/>
          <text x="1054" y="157" text-anchor="middle" fill="#8ee6cd" font-size="10" font-family="ui-monospace,Consolas,monospace">期望输出</text>
          <text x="1054" y="181" text-anchor="middle" fill="#b9f6a1" font-size="22" font-weight="800" font-family="ui-monospace,Consolas,monospace">5</text>

          <rect x="860" y="216" width="262" height="106" rx="7" fill="#182220" stroke="#635943" stroke-width="1.4"/>
          <text x="874" y="236" fill="#edcc83" font-size="11" font-weight="700">公开用例校验 · public-01</text>
          <text x="874" y="256" fill="#c9be9e" font-size="11" font-family="ui-monospace,Consolas,monospace">stdin  : 9 0 5</text>
          <text x="874" y="274" fill="#c9be9e" font-size="11" font-family="ui-monospace,Consolas,monospace">expect : 5</text>
          <text id="out-diff-line" x="874" y="292" fill="#b9f6a1" font-size="11" font-family="ui-monospace,Consolas,monospace">result : 匹配闭区间上限</text>

          <g id="verify-stamp" transform="translate(1070, 272) rotate(-10) scale(1)">
            <rect x="-42" y="-20" width="84" height="40" rx="5" fill="#182b20" stroke="#b9f6a1" stroke-width="2.2"/>
            <rect x="-38" y="-16" width="76" height="32" rx="3" fill="none" stroke="#b9f6a1" stroke-width="1" stroke-dasharray="3 2"/>
            <text id="verify-stamp-text" x="0" y="5" text-anchor="middle" fill="#b9f6a1" font-size="14" font-weight="800" font-family="ui-monospace,Consolas,monospace">PASS</text>
          </g>

          <rect x="860" y="334" width="262" height="84" rx="7" fill="#141d1b" stroke="#9d7948" stroke-width="1.4"/>
          <text id="caption-title" x="874" y="355" fill="#edcc83" font-size="11.5" font-weight="700">限幅机构就绪</text>
          <text id="caption-line-1" x="874" y="376" fill="#f4edda" font-size="11.5">输入 x=9 越过上限 hi=5，</text>
          <text id="caption-line-2" x="874" y="396" fill="#c9be9e" font-size="11.5">棘爪锁止滑车并返回闭区间上界 5。</text>
        </g>

        <!-- ==================== LAYER 5: OPAQUE SEALED SHUTTER (hidden_fail ONLY) ==================== -->
        <g id="layer-sealed-shutter" clip-path="url(#shutterClip)">
          <g id="hidden-seal-shutter" transform="translate(842, -376)">
            <rect x="0" y="0" width="298" height="366" rx="6" fill="#192320" fill-opacity="1" stroke="#9d7948" stroke-width="2.5"/>
            <g id="shutter-slats"></g>
            <rect x="0" y="0" width="10" height="366" fill="url(#brassVert)" fill-opacity="1"/>
            <rect x="288" y="0" width="10" height="366" fill="url(#brassVert)" fill-opacity="1"/>
            <rect x="10" y="348" width="278" height="16" fill="url(#shutterWarn)" fill-opacity="1" stroke="#9d7948" stroke-width="1.2"/>

            <rect x="22" y="24" width="254" height="44" rx="5" fill="#2c1d18" fill-opacity="1" stroke="#fb9873" stroke-width="1.8"/>
            <text x="149" y="43" text-anchor="middle" fill="#fb9873" font-size="13" font-weight="800" letter-spacing="0.8">密封告警 · HIDDEN SEALED</text>
            <text x="149" y="60" text-anchor="middle" fill="#f4edda" font-size="10" font-family="ui-monospace,Consolas,monospace">右侧已启用不透明密封隔板</text>

            <g transform="translate(149, 128)">
              <circle r="34" fill="#131c1a" fill-opacity="1" stroke="#9d7948" stroke-width="2"/>
              <path d="M -12 -4 L -12 -14 A 12 12 0 0 1 12 -14 L 12 -4" fill="none" stroke="#edcc83" stroke-width="4" stroke-linecap="round"/>
              <rect x="-17" y="-4" width="34" height="26" rx="4" fill="url(#brassGrad)" stroke="#4c3a22" stroke-width="1.4"/>
              <circle cx="0" cy="7" r="3.5" fill="#182220"/>
              <rect x="-1.8" y="9" width="3.6" height="7" rx="1" fill="#182220"/>
            </g>

            <rect x="44" y="182" width="210" height="84" rx="7" fill="url(#ivoryPlate)" fill-opacity="1" stroke="#9d7948" stroke-width="2"/>
            <text x="149" y="206" text-anchor="middle" fill="#524937" font-size="11.5" font-weight="700">通过用例计数（passed / total）</text>
            <text id="seal-count-text" x="149" y="248" text-anchor="middle" fill="#1b2622" font-size="34" font-weight="800" font-family="ui-monospace,Consolas,monospace">1 / 8</text>

            <rect x="24" y="282" width="250" height="52" rx="5" fill="#141d1b" fill-opacity="1" stroke="#635943" stroke-width="1.4"/>
            <text x="149" y="303" text-anchor="middle" fill="#fb9873" font-size="11.5" font-weight="700">隐藏测试未通过 · 公开首例仍保持通过</text>
            <text x="149" y="322" text-anchor="middle" fill="#c9be9e" font-size="10.5">请自查边界条件：等于边界、lo = hi</text>
          </g>
        </g>

        <!-- ==================== LAYER 6: COLD-LOCK / BRAKE OVERLAY BANNERS ==================== -->
        <g id="compile-cold-banner" transform="translate(570, 224)" opacity="0">
          <rect x="-166" y="-44" width="332" height="88" rx="8" fill="#151b1a" fill-opacity="0.96" stroke="#7f8d88" stroke-width="2"/>
          <rect x="-158" y="-36" width="316" height="72" rx="5" fill="none" stroke="#fb9873" stroke-width="1.2" stroke-dasharray="6 4"/>
          <text x="0" y="-10" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="800" letter-spacing="1">编译阻断 · 机构未通电</text>
          <text x="0" y="12" text-anchor="middle" fill="#c9be9e" font-size="11.5" font-family="ui-monospace,Consolas,monospace">COLD LOCK (1.15s) · 主闸已自动弹回</text>
          <text x="0" y="29" text-anchor="middle" fill="#8f9c96" font-size="10.5">请检查函数签名 int clamp(int x, int lo, int hi) 与语法</text>
        </g>

        <g id="runtime-brake-banner" transform="translate(570, 126)" opacity="0">
          <rect x="-148" y="-20" width="296" height="36" rx="6" fill="#2d1a15" fill-opacity="0.96" stroke="#fb9873" stroke-width="1.8"/>
          <text x="0" y="3" text-anchor="middle" fill="#fb9873" font-size="13" font-weight="800" letter-spacing="0.6">紧急抱闸锁死 · 运行异常中断</text>
        </g>
      </svg>
`,Qt=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黄铜电池阵列巡检台">
<style>
  :host {
    --surface: #182220;
    --raised: #233029;
    --line: #635943;
    --desk-edge: #9d7948;
    --desk-gold: #edcc83;
    --desk-ivory: #f4edda;
    --desk-green: #b9f6a1;
    --accent: #b4efa3;
    --sea: #8ee6cd;
    --rust: #fb9873;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    width: 100%;
    min-height: 100%;
    background: radial-gradient(circle at 50% 20%, #202d28 0%, #131b19 65%, #0d1312 100%);
    color: var(--desk-ivory);
    font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px 14px 22px;
    user-select: none;
    -webkit-font-smoothing: antialiased;
  }

  .workshop-shell {
    width: 100%;
    max-width: 1188px;
    background: linear-gradient(180deg, #1f2b27 0%, var(--surface) 100%);
    border: 2px solid var(--line);
    border-radius: 10px;
    box-shadow:
      0 22px 54px rgba(0, 0, 0, 0.62),
      inset 0 1px 0 rgba(237, 204, 131, 0.25),
      inset 0 -2px 0 rgba(0, 0, 0, 0.45);
    overflow: hidden;
  }

  .stage-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 16px;
    background: linear-gradient(180deg, #27352e 0%, #1c2723 100%);
    border-bottom: 1.5px solid var(--line);
    gap: 12px;
    flex-wrap: wrap;
  }

  .stage-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    letter-spacing: 0.06em;
    color: var(--desk-gold);
    font-weight: 700;
  }

  .stage-title .code-tag {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 12px;
    color: var(--desk-ivory);
    background: #141d1b;
    border: 1px solid var(--desk-edge);
    border-radius: 4px;
    padding: 2px 8px;
    letter-spacing: 0.02em;
  }

  .stage-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11.5px;
    color: rgba(244, 237, 218, 0.78);
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  }

  .status-pill {
    padding: 2px 8px;
    border-radius: 999px;
    background: #151e1c;
    border: 1px solid var(--line);
    color: var(--sea);
    font-size: 11px;
  }

  .status-pill.paused {
    color: var(--desk-gold);
    border-color: var(--desk-edge);
  }

  .status-pill.blocked {
    color: var(--rust);
    border-color: var(--rust);
  }

  .stage-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 1160 / 460;
    background: #121a18;
    overflow: hidden;
  }

  #stageSvg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .console-bar {
    background: linear-gradient(180deg, #1d2924 0%, #151e1c 100%);
    border-top: 2px solid var(--desk-edge);
    padding: 10px 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }

  .state-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }

  .row-label {
    font-size: 11px;
    color: var(--desk-gold);
    letter-spacing: 0.08em;
    margin-right: 4px;
    font-weight: 700;
  }

  .ctrl-btn {
    appearance: none;
    background: linear-gradient(180deg, #2a3932 0%, #1d2823 100%);
    color: var(--desk-ivory);
    border: 1px solid var(--line);
    border-radius: 5px;
    padding: 5px 9px;
    font-size: 11.5px;
    cursor: pointer;
    transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
    font-family: inherit;
    line-height: 1.2;
  }

  .ctrl-btn:hover {
    border-color: var(--desk-gold);
    color: var(--desk-gold);
  }

  .ctrl-btn.active {
    background: linear-gradient(180deg, #3c4d41 0%, #26352c 100%);
    border-color: var(--desk-gold);
    color: var(--desk-gold);
    box-shadow: inset 0 0 0 1px rgba(237, 204, 131, 0.25);
    font-weight: 700;
  }

  .ctrl-btn.state-ok.active {
    border-color: var(--desk-green);
    color: var(--desk-green);
  }

  .ctrl-btn.state-warn.active {
    border-color: var(--rust);
    color: var(--rust);
  }

  .transport-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .btn-group {
    display: flex;
    align-items: center;
    gap: 5px;
    flex-wrap: wrap;
  }

  .scrubber-wrap {
    flex: 1 1 240px;
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 210px;
  }

  .scrubber {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: 999px;
    background: #101715;
    border: 1px solid var(--line);
    outline: none;
    cursor: pointer;
  }

  .scrubber::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, var(--desk-ivory), var(--desk-gold) 55%, var(--desk-edge) 100%);
    border: 1px solid #3c2e19;
    cursor: pointer;
  }

  .scrubber::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, var(--desk-ivory), var(--desk-gold) 55%, var(--desk-edge) 100%);
    border: 1px solid #3c2e19;
    cursor: pointer;
  }

  .time-readout {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 11.5px;
    color: var(--desk-ivory);
    min-width: 86px;
    text-align: right;
  }

  .svg-mono {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  }

  .svg-sans {
    font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, sans-serif;
  }

svg { display:block; width:100%; height:auto }
:host([data-sealed]) svg text { visibility:hidden }
</style>
      <defs>
        <!-- Enamel & Steel Surfaces -->
        <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1b2623"/>
          <stop offset="55%" stop-color="#141d1b"/>
          <stop offset="100%" stop-color="#101715"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#293931"/>
          <stop offset="18%" stop-color="#212f29"/>
          <stop offset="85%" stop-color="#18231f"/>
          <stop offset="100%" stop-color="#121a17"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#101715"/>
          <stop offset="20%" stop-color="#151f1c"/>
          <stop offset="100%" stop-color="#1b2622"/>
        </linearGradient>

        <!-- Brass Gradients -->
        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7c5d33"/>
          <stop offset="22%" stop-color="#c49c5a"/>
          <stop offset="48%" stop-color="#edcc83"/>
          <stop offset="76%" stop-color="#9d7948"/>
          <stop offset="100%" stop-color="#684d29"/>
        </linearGradient>

        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#edcc83"/>
          <stop offset="25%" stop-color="#c29a58"/>
          <stop offset="72%" stop-color="#8b693b"/>
          <stop offset="100%" stop-color="#5d4626"/>
        </linearGradient>

        <linearGradient id="brassPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d7b36b"/>
          <stop offset="50%" stop-color="#a88249"/>
          <stop offset="100%" stop-color="#765930"/>
        </linearGradient>

        <!-- Dark Steel & Shaft -->
        <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5a6762"/>
          <stop offset="28%" stop-color="#3a4541"/>
          <stop offset="75%" stop-color="#222a27"/>
          <stop offset="100%" stop-color="#151b19"/>
        </linearGradient>

        <linearGradient id="steelH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#202825"/>
          <stop offset="28%" stop-color="#485450"/>
          <stop offset="52%" stop-color="#62706b"/>
          <stop offset="78%" stop-color="#2e3734"/>
          <stop offset="100%" stop-color="#1a211e"/>
        </linearGradient>

        <!-- Battery Casing & Insulator -->
        <linearGradient id="cellBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1c2723"/>
          <stop offset="18%" stop-color="#31423a"/>
          <stop offset="42%" stop-color="#25342e"/>
          <stop offset="80%" stop-color="#18221e"/>
          <stop offset="100%" stop-color="#101715"/>
        </linearGradient>

        <linearGradient id="insulatorGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#231e19"/>
          <stop offset="30%" stop-color="#473c30"/>
          <stop offset="70%" stop-color="#2f2720"/>
          <stop offset="100%" stop-color="#1b1612"/>
        </linearGradient>

        <!-- Ivory Plaque & Dial -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8f2e4"/>
          <stop offset="75%" stop-color="#ebe1c8"/>
          <stop offset="100%" stop-color="#d5c7a7"/>
        </linearGradient>

        <!-- Energy Bar Gradients -->
        <linearGradient id="energyGreen" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#589b67"/>
          <stop offset="55%" stop-color="#8ee6cd"/>
          <stop offset="100%" stop-color="#b9f6a1"/>
        </linearGradient>

        <linearGradient id="energyMuted" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#2f4a3f"/>
          <stop offset="100%" stop-color="#547a69"/>
        </linearGradient>

        <linearGradient id="energyWarn" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#9c5138"/>
          <stop offset="100%" stop-color="#fb9873"/>
        </linearGradient>

        <!-- Radial Halos (Lightweight, no dynamic blur filters) -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.72"/>
          <stop offset="45%" stop-color="#8ee6cd" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.72"/>
          <stop offset="50%" stop-color="#fb9873" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.62"/>
          <stop offset="55%" stop-color="#9d7948" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <!-- Shutter Metal Pattern -->
        <linearGradient id="shutterBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c5f36"/>
          <stop offset="12%" stop-color="#b48c4f"/>
          <stop offset="50%" stop-color="#8f6d3d"/>
          <stop offset="88%" stop-color="#6d512b"/>
          <stop offset="100%" stop-color="#4e391e"/>
        </linearGradient>

        <!-- Desk Edge -->
        <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b99153"/>
          <stop offset="16%" stop-color="#9d7948"/>
          <stop offset="35%" stop-color="#5e4728"/>
          <stop offset="100%" stop-color="#2c2216"/>
        </linearGradient>

        <!-- Clip Paths -->
        <clipPath id="leadscrewClip">
          <rect x="64" y="128" width="368" height="10" rx="2"/>
        </clipPath>
        <clipPath id="counterDrumClip">
          <rect x="920" y="138" width="66" height="74" rx="5"/>
        </clipPath>
        <clipPath id="returnSlotClip">
          <rect x="904" y="256" width="144" height="38" rx="4"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="866" y="226" width="256" height="184" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: BACKGROUND WORKSHOP ARCHITECTURE                        -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#bgWallGrad)"/>

        <!-- Subtle floating-city riveted bulkhead panels -->
        <g stroke="#293630" stroke-width="1" fill="none" opacity="0.65">
          <line x1="0" y1="54" x2="1160" y2="54"/>
          <line x1="290" y1="54" x2="290" y2="424"/>
          <line x1="580" y1="54" x2="580" y2="424"/>
          <line x1="870" y1="54" x2="870" y2="424"/>
          <!-- Architectural arch silhouettes -->
          <path d="M 40 424 L 40 130 Q 40 76 94 76 L 444 76 Q 478 76 478 110 L 478 424" stroke="#23302b" stroke-width="2"/>
          <path d="M 494 424 L 494 110 Q 494 76 528 76 L 816 76 Q 846 76 846 110 L 846 424" stroke="#23302b" stroke-width="2"/>
          <path d="M 862 424 L 862 110 Q 862 76 896 76 L 1100 76 Q 1126 76 1126 110 L 1126 424" stroke="#23302b" stroke-width="2"/>
        </g>

        <!-- Overhead Brass Conduit Beam -->
        <rect x="0" y="14" width="1160" height="10" fill="url(#steelV)"/>
        <rect x="0" y="24" width="1160" height="5" fill="url(#brassV)"/>
        <rect x="0" y="48" width="1160" height="4" fill="#2d3a34"/>

        <!-- Overhead Workshop Energy Lamps (5 Segments) -->
        <g id="workshop-lamps">
          <!-- Lamp 0..4 at x = 180, 380, 580, 780, 980 -->
          <g transform="translate(180, 36)">
            <rect x="-44" y="-8" width="88" height="16" rx="4" fill="#182220" stroke="#635943" stroke-width="1.5"/>
            <rect id="wlamp-0" x="-36" y="-4" width="72" height="8" rx="3" fill="#2c3e35"/>
            <ellipse id="wlamp-glow-0" cx="0" cy="4" rx="58" ry="22" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(380, 36)">
            <rect x="-44" y="-8" width="88" height="16" rx="4" fill="#182220" stroke="#635943" stroke-width="1.5"/>
            <rect id="wlamp-1" x="-36" y="-4" width="72" height="8" rx="3" fill="#2c3e35"/>
            <ellipse id="wlamp-glow-1" cx="0" cy="4" rx="58" ry="22" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 36)">
            <rect x="-44" y="-8" width="88" height="16" rx="4" fill="#182220" stroke="#635943" stroke-width="1.5"/>
            <rect id="wlamp-2" x="-36" y="-4" width="72" height="8" rx="3" fill="#2c3e35"/>
            <ellipse id="wlamp-glow-2" cx="0" cy="4" rx="58" ry="22" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(780, 36)">
            <rect x="-44" y="-8" width="88" height="16" rx="4" fill="#182220" stroke="#635943" stroke-width="1.5"/>
            <rect id="wlamp-3" x="-36" y="-4" width="72" height="8" rx="3" fill="#2c3e35"/>
            <ellipse id="wlamp-glow-3" cx="0" cy="4" rx="58" ry="22" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(980, 36)">
            <rect x="-44" y="-8" width="88" height="16" rx="4" fill="#182220" stroke="#635943" stroke-width="1.5"/>
            <rect id="wlamp-4" x="-36" y="-4" width="72" height="8" rx="3" fill="#2c3e35"/>
            <ellipse id="wlamp-glow-4" cx="0" cy="4" rx="58" ry="22" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Background Piping Between Cabinets -->
        <path d="M 464 366 L 494 366" stroke="url(#steelV)" stroke-width="12" stroke-linecap="butt"/>
        <path d="M 832 366 L 860 366" stroke="url(#steelV)" stroke-width="12" stroke-linecap="butt"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: LEFT ZONE — ORIGINAL BATTERY ARRAY (40%: x 26..468)     -->
      <!-- ================================================================ -->
      <g id="layer-left-rack">
        <!-- Main Enamel Master Rack Chassis -->
        <rect x="26" y="72" width="442" height="350" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="33" y="79" width="428" height="336" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets & Rivets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M26 92 L26 72 L46 72 L46 78 L32 78 L32 92 Z"/>
          <path d="M468 92 L468 72 L448 72 L448 78 L462 78 L462 92 Z"/>
          <path d="M26 402 L26 422 L46 422 L46 416 L32 416 L32 402 Z"/>
          <path d="M468 402 L468 422 L448 422 L448 416 L462 416 L462 402 Z"/>
        </g>

        <!-- Top Rack Header Plaque -->
        <rect x="44" y="84" width="224" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="47" y="87" width="218" height="18" rx="2" fill="#182220"/>
        <text x="156" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">主控电池架 · 原始数组 a[0..3]</text>

        <!-- Memory Reference Badge -->
        <rect x="282" y="85" width="170" height="22" rx="3" fill="#151e1c" stroke="#635943" stroke-width="1"/>
        <text x="367" y="99" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">原位驻留 · 地址直连</text>

        <!-- Recessed Battery Bay -->
        <rect x="44" y="114" width="406" height="292" rx="6" fill="url(#enamelRecess)" stroke="#494537" stroke-width="1.5"/>

        <!-- Horizontal Inspection Guide Rail & Leadscrew -->
        <g id="rail-assembly">
          <!-- Rail Mounting Brackets -->
          <rect x="52" y="121" width="14" height="36" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="1"/>
          <rect x="430" y="121" width="14" height="36" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="1"/>
          <!-- Upper Steel Guide Bar -->
          <rect x="66" y="122" width="364" height="5" fill="url(#steelV)"/>
          <!-- Leadscrew Shaft -->
          <rect x="66" y="129" width="364" height="8" fill="url(#brassV)"/>
          <!-- Animated Helical Thread Ticks -->
          <g clip-path="url(#leadscrewClip)">
            <g id="leadscrew-threads" stroke="#5c4322" stroke-width="1.6" opacity="0.72">
              <line x1="60" y1="128" x2="66" y2="138"/><line x1="72" y1="128" x2="78" y2="138"/>
              <line x1="84" y1="128" x2="90" y2="138"/><line x1="96" y1="128" x2="102" y2="138"/>
              <line x1="108" y1="128" x2="114" y2="138"/><line x1="120" y1="128" x2="126" y2="138"/>
              <line x1="132" y1="128" x2="138" y2="138"/><line x1="144" y1="128" x2="150" y2="138"/>
              <line x1="156" y1="128" x2="162" y2="138"/><line x1="168" y1="128" x2="174" y2="138"/>
              <line x1="180" y1="128" x2="186" y2="138"/><line x1="192" y1="128" x2="198" y2="138"/>
              <line x1="204" y1="128" x2="210" y2="138"/><line x1="216" y1="128" x2="222" y2="138"/>
              <line x1="228" y1="128" x2="234" y2="138"/><line x1="240" y1="128" x2="246" y2="138"/>
              <line x1="252" y1="128" x2="258" y2="138"/><line x1="264" y1="128" x2="270" y2="138"/>
              <line x1="276" y1="128" x2="282" y2="138"/><line x1="288" y1="128" x2="294" y2="138"/>
              <line x1="300" y1="128" x2="306" y2="138"/><line x1="312" y1="128" x2="318" y2="138"/>
              <line x1="324" y1="128" x2="330" y2="138"/><line x1="336" y1="128" x2="342" y2="138"/>
              <line x1="348" y1="128" x2="354" y2="138"/><line x1="360" y1="128" x2="366" y2="138"/>
              <line x1="372" y1="128" x2="378" y2="138"/><line x1="384" y1="128" x2="390" y2="138"/>
              <line x1="396" y1="128" x2="402" y2="138"/><line x1="408" y1="128" x2="414" y2="138"/>
              <line x1="420" y1="128" x2="426" y2="138"/><line x1="432" y1="128" x2="438" y2="138"/>
            </g>
          </g>
          <!-- Lower Steel Guide Bar -->
          <rect x="66" y="139" width="364" height="5" fill="url(#steelV)"/>

          <!-- n=4 Range Bracket Indicator -->
          <g id="n-range-bracket" opacity="0.25">
            <path d="M 76 154 L 76 148 L 418 148 L 418 154" fill="none" stroke="#8ee6cd" stroke-width="1.6"/>
            <rect x="218" y="142" width="58" height="13" rx="2" fill="#141e1b" stroke="#8ee6cd" stroke-width="1"/>
            <text x="247" y="151.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">n = 4 范围</text>
          </g>
        </g>

        <!-- Common Busbar Under Batteries -->
        <rect x="64" y="378" width="366" height="8" rx="2" fill="url(#brassV)" stroke="#4f3b20" stroke-width="1"/>
        <rect x="64" y="388" width="366" height="6" rx="2" fill="#1f2c27" stroke="#474134" stroke-width="1"/>

        <!-- FOUR INDUSTRIAL BATTERY CELLS: a[0]=1, a[1]=5, a[2]=2, a[3]=7 -->
        <!-- Centers at x = 108, 200, 292, 384 -->
        <!-- Cell 0: a[0] = 1 -->
        <g id="cell-0" transform="translate(108, 206)">
          <!-- Selection Halo -->
          <ellipse id="cell-halo-0" cx="0" cy="82" rx="44" ry="88" fill="url(#haloGreen)" opacity="0"/>
          <!-- Test Contact Pad (Top) -->
          <rect x="-12" y="-10" width="24" height="6" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="0.9"/>
          <circle id="contact-0" cx="0" cy="-11" r="4" fill="#edcc83" stroke="#533d20" stroke-width="1"/>
          <!-- Brass Terminal Post & Collar -->
          <rect x="-18" y="-4" width="36" height="10" rx="2" fill="url(#brassH)" stroke="#4a371d" stroke-width="1"/>
          <rect x="-26" y="6" width="52" height="8" rx="2" fill="url(#steelH)" stroke="#141b19" stroke-width="1"/>
          <!-- Main Metal Casing -->
          <rect x="-32" y="14" width="64" height="122" rx="5" fill="url(#cellBody)" stroke="#5b5442" stroke-width="1.5"/>
          <!-- Brass Retaining Bands -->
          <rect x="-33" y="24" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-33" y="118" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <!-- Energy Gauge Window -->
          <rect x="-20" y="36" width="40" height="76" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.4"/>
          <!-- Gauge Ticks -->
          <g stroke="#4b5a53" stroke-width="1">
            <line x1="-17" y1="45" x2="-11" y2="45"/><line x1="-17" y1="54" x2="-13" y2="54"/>
            <line x1="-17" y1="63" x2="-11" y2="63"/><line x1="-17" y1="72" x2="-13" y2="72"/>
            <line x1="-17" y1="81" x2="-11" y2="81"/><line x1="-17" y1="90" x2="-13" y2="90"/>
            <line x1="-17" y1="99" x2="-11" y2="99"/>
          </g>
          <!-- Threshold Reference Line (k=3) inside gauge -->
          <line x1="-18" y1="84" x2="18" y2="84" stroke="#edcc83" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/>
          <!-- Energy Column (max height 68px from y=108 up; value 1/8 => 11px) -->
          <rect id="cell-bar-0" x="-10" y="97" width="20" height="11" rx="2" fill="url(#energyGreen)" opacity="0.45"/>
          <!-- Value Readout Plaque -->
          <rect x="-15" y="42" width="30" height="22" rx="3" fill="#17221e" stroke="#635943" stroke-width="1"/>
          <text x="0" y="58" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="700" class="svg-mono">1</text>
          <!-- Check Result Dot -->
          <circle id="cell-dot-0" cx="22" cy="19" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <!-- Insulating Ceramic Base -->
          <rect x="-36" y="136" width="72" height="10" rx="2" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-32" y="146" width="64" height="7" rx="1" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-36" y="153" width="72" height="8" rx="2" fill="url(#steelH)"/>
          <!-- Array Index Plaque -->
          <rect x="-24" y="164" width="48" height="17" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
          <text x="0" y="176" text-anchor="middle" fill="#1b2421" font-size="11" font-weight="700" class="svg-mono">a[0]</text>
        </g>

        <!-- Cell 1: a[1] = 5 -->
        <g id="cell-1" transform="translate(200, 206)">
          <ellipse id="cell-halo-1" cx="0" cy="82" rx="44" ry="88" fill="url(#haloGold)" opacity="0"/>
          <rect x="-12" y="-10" width="24" height="6" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="0.9"/>
          <circle id="contact-1" cx="0" cy="-11" r="4" fill="#edcc83" stroke="#533d20" stroke-width="1"/>
          <rect x="-18" y="-4" width="36" height="10" rx="2" fill="url(#brassH)" stroke="#4a371d" stroke-width="1"/>
          <rect x="-26" y="6" width="52" height="8" rx="2" fill="url(#steelH)" stroke="#141b19" stroke-width="1"/>
          <rect x="-32" y="14" width="64" height="122" rx="5" fill="url(#cellBody)" stroke="#5b5442" stroke-width="1.5"/>
          <rect x="-33" y="24" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-33" y="118" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-20" y="36" width="40" height="76" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.4"/>
          <g stroke="#4b5a53" stroke-width="1">
            <line x1="-17" y1="45" x2="-11" y2="45"/><line x1="-17" y1="54" x2="-13" y2="54"/>
            <line x1="-17" y1="63" x2="-11" y2="63"/><line x1="-17" y1="72" x2="-13" y2="72"/>
            <line x1="-17" y1="81" x2="-11" y2="81"/><line x1="-17" y1="90" x2="-13" y2="90"/>
            <line x1="-17" y1="99" x2="-11" y2="99"/>
          </g>
          <line x1="-18" y1="84" x2="18" y2="84" stroke="#edcc83" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/>
          <!-- value 5/8 => 43px -->
          <rect id="cell-bar-1" x="-10" y="65" width="20" height="43" rx="2" fill="url(#energyGreen)" opacity="0.45"/>
          <rect x="-15" y="42" width="30" height="22" rx="3" fill="#17221e" stroke="#635943" stroke-width="1"/>
          <text x="0" y="58" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="700" class="svg-mono">5</text>
          <circle id="cell-dot-1" cx="22" cy="19" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <rect x="-36" y="136" width="72" height="10" rx="2" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-32" y="146" width="64" height="7" rx="1" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-36" y="153" width="72" height="8" rx="2" fill="url(#steelH)"/>
          <rect x="-24" y="164" width="48" height="17" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
          <text x="0" y="176" text-anchor="middle" fill="#1b2421" font-size="11" font-weight="700" class="svg-mono">a[1]</text>
        </g>

        <!-- Cell 2: a[2] = 2 -->
        <g id="cell-2" transform="translate(292, 206)">
          <ellipse id="cell-halo-2" cx="0" cy="82" rx="44" ry="88" fill="url(#haloGreen)" opacity="0"/>
          <rect x="-12" y="-10" width="24" height="6" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="0.9"/>
          <circle id="contact-2" cx="0" cy="-11" r="4" fill="#edcc83" stroke="#533d20" stroke-width="1"/>
          <rect x="-18" y="-4" width="36" height="10" rx="2" fill="url(#brassH)" stroke="#4a371d" stroke-width="1"/>
          <rect x="-26" y="6" width="52" height="8" rx="2" fill="url(#steelH)" stroke="#141b19" stroke-width="1"/>
          <rect x="-32" y="14" width="64" height="122" rx="5" fill="url(#cellBody)" stroke="#5b5442" stroke-width="1.5"/>
          <rect x="-33" y="24" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-33" y="118" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-20" y="36" width="40" height="76" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.4"/>
          <g stroke="#4b5a53" stroke-width="1">
            <line x1="-17" y1="45" x2="-11" y2="45"/><line x1="-17" y1="54" x2="-13" y2="54"/>
            <line x1="-17" y1="63" x2="-11" y2="63"/><line x1="-17" y1="72" x2="-13" y2="72"/>
            <line x1="-17" y1="81" x2="-11" y2="81"/><line x1="-17" y1="90" x2="-13" y2="90"/>
            <line x1="-17" y1="99" x2="-11" y2="99"/>
          </g>
          <line x1="-18" y1="84" x2="18" y2="84" stroke="#edcc83" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/>
          <!-- value 2/8 => 19px -->
          <rect id="cell-bar-2" x="-10" y="89" width="20" height="19" rx="2" fill="url(#energyGreen)" opacity="0.45"/>
          <rect x="-15" y="42" width="30" height="22" rx="3" fill="#17221e" stroke="#635943" stroke-width="1"/>
          <text x="0" y="58" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="700" class="svg-mono">2</text>
          <circle id="cell-dot-2" cx="22" cy="19" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <rect x="-36" y="136" width="72" height="10" rx="2" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-32" y="146" width="64" height="7" rx="1" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-36" y="153" width="72" height="8" rx="2" fill="url(#steelH)"/>
          <rect x="-24" y="164" width="48" height="17" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
          <text x="0" y="176" text-anchor="middle" fill="#1b2421" font-size="11" font-weight="700" class="svg-mono">a[2]</text>
        </g>

        <!-- Cell 3: a[3] = 7 -->
        <g id="cell-3" transform="translate(384, 206)">
          <ellipse id="cell-halo-3" cx="0" cy="82" rx="44" ry="88" fill="url(#haloGold)" opacity="0"/>
          <rect x="-12" y="-10" width="24" height="6" rx="2" fill="url(#brassV)" stroke="#4d3a1f" stroke-width="0.9"/>
          <circle id="contact-3" cx="0" cy="-11" r="4" fill="#edcc83" stroke="#533d20" stroke-width="1"/>
          <rect x="-18" y="-4" width="36" height="10" rx="2" fill="url(#brassH)" stroke="#4a371d" stroke-width="1"/>
          <rect x="-26" y="6" width="52" height="8" rx="2" fill="url(#steelH)" stroke="#141b19" stroke-width="1"/>
          <rect x="-32" y="14" width="64" height="122" rx="5" fill="url(#cellBody)" stroke="#5b5442" stroke-width="1.5"/>
          <rect x="-33" y="24" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-33" y="118" width="66" height="6" rx="1" fill="url(#brassH)"/>
          <rect x="-20" y="36" width="40" height="76" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.4"/>
          <g stroke="#4b5a53" stroke-width="1">
            <line x1="-17" y1="45" x2="-11" y2="45"/><line x1="-17" y1="54" x2="-13" y2="54"/>
            <line x1="-17" y1="63" x2="-11" y2="63"/><line x1="-17" y1="72" x2="-13" y2="72"/>
            <line x1="-17" y1="81" x2="-11" y2="81"/><line x1="-17" y1="90" x2="-13" y2="90"/>
            <line x1="-17" y1="99" x2="-11" y2="99"/>
          </g>
          <line x1="-18" y1="84" x2="18" y2="84" stroke="#edcc83" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/>
          <!-- value 7/8 => 59px -->
          <rect id="cell-bar-3" x="-10" y="49" width="20" height="59" rx="2" fill="url(#energyGreen)" opacity="0.45"/>
          <rect x="-15" y="42" width="30" height="22" rx="3" fill="#17221e" stroke="#635943" stroke-width="1"/>
          <text x="0" y="58" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="700" class="svg-mono">7</text>
          <circle id="cell-dot-3" cx="22" cy="19" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <rect x="-36" y="136" width="72" height="10" rx="2" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-32" y="146" width="64" height="7" rx="1" fill="url(#insulatorGrad)" stroke="#14110e" stroke-width="1"/>
          <rect x="-36" y="153" width="72" height="8" rx="2" fill="url(#steelH)"/>
          <rect x="-24" y="164" width="48" height="17" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
          <text x="0" y="176" text-anchor="middle" fill="#1b2421" font-size="11" font-weight="700" class="svg-mono">a[3]</text>
        </g>

        <!-- Moving Mechanical Inspection Arm (Carriage + Telescoping Probe) -->
        <!-- Park x = 76; cell centers x = 108, 200, 292, 384 -->
        <g id="probe-carriage" transform="translate(76, 133)">
          <!-- Telescoping Probe Rod -->
          <g id="probe-needle" transform="translate(0, 0)">
            <rect x="-4" y="12" width="8" height="28" fill="url(#steelH)" stroke="#131917" stroke-width="0.8"/>
            <rect x="-6.5" y="34" width="13" height="6" rx="1.5" fill="url(#brassH)"/>
            <polygon points="-3.5,40 3.5,40 1.2,49 -1.2,49" fill="#edcc83" stroke="#533d20" stroke-width="0.7"/>
            <circle id="probe-spark" cx="0" cy="49" r="10" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <!-- Carriage Body -->
          <rect x="-18" y="-15" width="36" height="30" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-13" y="-10" width="26" height="20" rx="2.5" fill="#1d2824" stroke="#7d643d" stroke-width="1"/>
          <circle cx="-11" cy="-9" r="1.8" fill="#edcc83"/>
          <circle cx="11" cy="-9" r="1.8" fill="#edcc83"/>
          <!-- Carriage Status Lens -->
          <circle id="carriage-led" cx="0" cy="0" r="4.5" fill="#3a4a43" stroke="#9d7948" stroke-width="1"/>
          <!-- Park Lock Pin (visible when locked) -->
          <g id="arm-lock-pin" transform="translate(0, 0)">
            <rect x="-3.5" y="-23" width="7" height="10" rx="1.5" fill="#fb9873" stroke="#5a2c1c" stroke-width="1"/>
          </g>
        </g>

        <!-- Runtime Error Rail Brake Caliper (Hidden until runtime_error) -->
        <g id="rail-brake" transform="translate(226, 133)" opacity="0">
          <rect x="-24" y="-20" width="10" height="40" rx="2" fill="#fb9873" stroke="#582919" stroke-width="1.2"/>
          <rect x="14" y="-20" width="10" height="40" rx="2" fill="#fb9873" stroke="#582919" stroke-width="1.2"/>
          <rect x="-20" y="-24" width="40" height="8" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.2"/>
        </g>

        <!-- Right-edge Address Access Junction Box (&a[0]) -->
        <g id="rack-bus-port" transform="translate(454, 210)">
          <rect x="0" y="-24" width="20" height="48" rx="3" fill="url(#brassV)" stroke="#4f3b20" stroke-width="1.2"/>
          <circle cx="10" cy="-12" r="3" fill="#1a2420" stroke="#edcc83" stroke-width="1"/>
          <circle cx="10" cy="12" r="3" fill="#1a2420" stroke="#edcc83" stroke-width="1"/>
          <circle id="rack-port-led" cx="10" cy="0" r="3.8" fill="#2f3f38"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2B: SIGNAL CONDUIT (ADDRESS REFERENCE LINK: LEFT -> CENTER)-->
      <!-- ================================================================ -->
      <g id="layer-bus-cable">
        <!-- Outer armored brass/steel conduit -->
        <path d="M 474 210 C 484 210, 484 210, 494 210" fill="none" stroke="#121a17" stroke-width="16"/>
        <path d="M 474 210 C 484 210, 484 210, 494 210" fill="none" stroke="url(#brassV)" stroke-width="10"/>
        <!-- Inner glowing reference core -->
        <path id="bus-core" d="M 474 210 L 494 210" fill="none" stroke="#364a41" stroke-width="4" stroke-linecap="round"/>
        <!-- Animated Signal Pulse Dot along bus -->
        <circle id="bus-pulse" cx="474" cy="210" r="4.5" fill="#b9f6a1" opacity="0"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: CENTER ZONE — count_low DETECTION HOST (32%: x 494..832)-->
      <!-- ================================================================ -->
      <g id="layer-center-host">
        <!-- Main Brass-Framed Enamel Cabinet -->
        <rect x="494" y="72" width="338" height="350" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="501" y="79" width="324" height="336" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M494 92 L494 72 L514 72 L514 78 L500 78 L500 92 Z"/>
          <path d="M832 92 L832 72 L812 72 L812 78 L826 78 L826 92 Z"/>
          <path d="M494 402 L494 422 L514 422 L514 416 L500 416 L500 402 Z"/>
          <path d="M832 402 L832 422 L812 422 L812 416 L826 416 L826 402 Z"/>
        </g>

        <!-- Module Nameplate: count_low -->
        <rect x="512" y="84" width="194" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="515" y="87" width="188" height="18" rx="2" fill="#182220"/>
        <text x="609" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-mono">count_low 检测主机</text>

        <!-- Dynamic Mode Badge (教学示意 / 公开验收 / 冷态拒签 etc.) -->
        <rect id="host-mode-bg" x="712" y="85" width="102" height="22" rx="3" fill="#151e1c" stroke="#635943" stroke-width="1"/>
        <text id="host-mode-text" x="763" y="99" text-anchor="middle" fill="#8ee6cd" font-size="10.5" font-weight="700" class="svg-sans">待检状态</text>

        <!-- Left Bayonet Access Port: a[] -->
        <g id="host-array-port" transform="translate(494, 210)">
          <rect x="-4" y="-26" width="22" height="52" rx="3" fill="url(#brassV)" stroke="#4f3b20" stroke-width="1.2"/>
          <rect id="bayonet-collar" x="14" y="-18" width="10" height="36" rx="2" fill="url(#steelV)" stroke="#161d1b" stroke-width="1"/>
          <rect x="26" y="-12" width="44" height="24" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1"/>
          <text x="48" y="-1" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-mono">a[]</text>
          <text x="48" y="9" text-anchor="middle" fill="#8ee6cd" font-size="8.5" class="svg-sans">地址入口</text>
          <circle id="host-port-led" cx="7" cy="0" r="4" fill="#2f3f38" stroke="#4f3b20" stroke-width="0.9"/>
        </g>

        <!-- TOP SUB-PANEL: n LENGTH CONTROLLER & k THRESHOLD REGULATOR -->
        <!-- n Length Controller (Left-top) -->
        <g id="ctrl-n" transform="translate(514, 118)">
          <rect x="0" y="0" width="140" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="16" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">n 长度控制器</text>
          <!-- Mechanical Drum Window -->
          <rect x="10" y="23" width="54" height="30" rx="4" fill="#0d1412" stroke="#9d7948" stroke-width="1.4"/>
          <text id="n-val-text" x="37" y="44" text-anchor="middle" fill="#f4edda" font-size="18" font-weight="700" class="svg-mono">--</text>
          <!-- Mini Brass Gear -->
          <g id="n-gear" transform="translate(94, 38)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#513c1f" stroke-width="1.2"/>
            <g stroke="#513c1f" stroke-width="2">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="8" fill="#1c2723" stroke="#edcc83" stroke-width="1"/>
            <circle cx="0" cy="0" r="3" fill="#edcc83"/>
          </g>
          <circle id="n-led" cx="126" cy="13" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- k Threshold Regulator (Right-top) -->
        <g id="ctrl-k" transform="translate(664, 118)">
          <rect x="0" y="0" width="150" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="16" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">k 阈值调节仪 (&lt; k)</text>
          <!-- Analog Ivory Gauge -->
          <g transform="translate(46, 44)">
            <path d="M -28 6 A 28 28 0 0 1 28 6 Z" fill="url(#ivoryPlate)" stroke="#8b693b" stroke-width="1.5"/>
            <!-- Green <k sector (0..3 of 8) -->
            <path d="M -25 5 A 25 25 0 0 1 -9 -18 L 0 5 Z" fill="#b9f6a1" opacity="0.55"/>
            <!-- Scale ticks -->
            <g stroke="#3d3425" stroke-width="1">
              <line x1="-24" y1="4" x2="-20" y2="4"/>
              <line x1="-17" y1="-12" x2="-14" y2="-9"/>
              <line x1="0" y1="-20" x2="0" y2="-16"/>
              <line x1="17" y1="-12" x2="14" y2="-9"/>
              <line x1="24" y1="4" x2="20" y2="4"/>
            </g>
            <!-- Pivoting Needle (angle -90 = 0, -22.5 = 3) -->
            <g id="k-needle" transform="rotate(-82 0 5)">
              <line x1="0" y1="5" x2="0" y2="-18" stroke="#9e3d24" stroke-width="2" stroke-linecap="round"/>
            </g>
            <circle cx="0" cy="5" r="3.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          </g>
          <!-- k Readout Window -->
          <rect x="86" y="23" width="52" height="30" rx="4" fill="#0d1412" stroke="#9d7948" stroke-width="1.4"/>
          <text id="k-val-text" x="112" y="44" text-anchor="middle" fill="#f4edda" font-size="18" font-weight="700" class="svg-mono">--</text>
          <circle id="k-led" cx="136" cy="13" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- CENTER COMPARATOR MECHANISM -->
        <g id="comparator-unit" transform="translate(514, 190)">
          <rect x="0" y="0" width="300" height="148" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.5"/>
          <text x="150" y="17" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">机械比较机构 · 严格小于判定 (a[i] &lt; k)</text>

          <!-- Internal Signal Conduit from a[] port to left comparator input -->
          <path d="M 52 20 L 52 38" stroke="#635943" stroke-width="3" fill="none"/>

          <!-- Left Input Chamber: Current Probed a[i] -->
          <rect x="18" y="34" width="76" height="58" rx="5" fill="#121a18" stroke="#8b693b" stroke-width="1.4"/>
          <text id="cmp-idx-label" x="56" y="48" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">a[i]</text>
          <text id="cmp-val-text" x="56" y="79" text-anchor="middle" fill="#f4edda" font-size="26" font-weight="700" class="svg-mono">--</text>

          <!-- Right Reference Chamber: Threshold k -->
          <rect x="206" y="34" width="76" height="58" rx="5" fill="#121a18" stroke="#8b693b" stroke-width="1.4"/>
          <text x="244" y="48" text-anchor="middle" fill="#edcc83" font-size="9.5" class="svg-mono">阈值 k</text>
          <text id="cmp-k-text" x="244" y="79" text-anchor="middle" fill="#edcc83" font-size="26" font-weight="700" class="svg-mono">--</text>

          <!-- Central Rocker Balance Mechanism -->
          <g transform="translate(150, 68)">
            <!-- Background Halo for comparator result -->
            <circle id="cmp-halo" cx="0" cy="0" r="36" fill="url(#haloGreen)" opacity="0"/>
            <!-- Rocker Beam -->
            <g id="cmp-rocker" transform="rotate(0)">
              <rect x="-44" y="-4" width="88" height="8" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              <circle cx="-36" cy="0" r="4" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
              <circle cx="36" cy="0" r="4" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
            </g>
            <!-- Central Glass Lens -->
            <circle cx="0" cy="0" r="21" fill="#141e1b" stroke="url(#brassV)" stroke-width="3"/>
            <text id="cmp-op-text" x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="18" font-weight="700" class="svg-mono">&lt;</text>
          </g>

          <!-- Comparison Result Bar -->
          <rect x="18" y="104" width="264" height="32" rx="4" fill="#141d1b" stroke="#534c3c" stroke-width="1.2"/>
          <circle id="cmp-res-led" cx="36" cy="120" r="5.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <text id="cmp-res-text" x="158" y="124" text-anchor="middle" fill="#d9d1be" font-size="11.5" font-weight="700" class="svg-sans">等待巡检信号输入</text>
        </g>

        <!-- LOWER MECHANICAL DRIVE SHAFT & TRIGGER CAM -->
        <g id="drive-assembly" transform="translate(514, 348)">
          <rect x="0" y="0" width="300" height="56" rx="5" fill="#141d1b" stroke="#564e3e" stroke-width="1.3"/>
          <text x="12" y="15" fill="#9d7948" font-size="9.5" font-weight="700" class="svg-sans">机械传动轴与计数触发机构</text>

          <!-- Drive Shaft Rod -->
          <rect x="14" y="29" width="272" height="10" rx="2" fill="url(#steelV)"/>
          <!-- Rotating Drive Gear (Left) -->
          <g id="drive-gear-l" transform="translate(64, 34)">
            <circle cx="0" cy="0" r="16" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-18" y1="0" x2="18" y2="0"/><line x1="0" y1="-18" x2="0" y2="18"/>
              <line x1="-13" y1="-13" x2="13" y2="13"/><line x1="-13" y1="13" x2="13" y2="-13"/>
            </g>
            <circle cx="0" cy="0" r="8" fill="#182220" stroke="#edcc83" stroke-width="1.2"/>
          </g>
          <!-- Trigger Cam / Plunger (Right) -->
          <g id="trigger-cam" transform="translate(226, 34)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <rect x="0" y="-4" width="22" height="8" rx="2" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
            <circle cx="0" cy="0" r="6" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <!-- Push Rod Extending Toward Right Counter -->
          <g id="trigger-rod" transform="translate(0, 0)">
            <rect x="242" y="30" width="84" height="8" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle cx="322" cy="34" r="4" fill="#edcc83"/>
          </g>
        </g>

        <!-- COMPILE ERROR LOCK BOLT & REJECTION PLAQUE (Hidden unless compile_error) -->
        <g id="compile-lock-overlay" opacity="0">
          <!-- Heavy Steel Locking Bars -->
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="498" y="182" width="330" height="14" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="498" y="324" width="330" height="14" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <!-- Cross Lock Seal -->
            <rect x="554" y="216" width="218" height="86" rx="6" fill="#1a1615" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="560" y="222" width="206" height="74" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="663" y="250" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.1em">冷态拒签 · 编译失败</text>
            <text x="663" y="272" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">输入接口机械锁止 · 主机未通电</text>
            <text x="663" y="288" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">LOCKED / COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR BRAKE BANNER (Hidden unless runtime_error) -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="546" y="220" width="234" height="78" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="663" y="249" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="663" y="270" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">巡检臂停止运动 · 计数器冻结</text>
          <text x="663" y="286" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO RESULT</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: RIGHT ZONE — COUNTER & ACCEPTANCE (28%: x 854..1134)    -->
      <!-- ================================================================ -->
      <g id="layer-right-console">
        <!-- Main Console Chassis -->
        <rect x="854" y="72" width="280" height="350" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="861" y="79" width="266" height="336" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M854 92 L854 72 L874 72 L874 78 L860 78 L860 92 Z"/>
          <path d="M1134 92 L1134 72 L1114 72 L1114 78 L1128 78 L1128 92 Z"/>
          <path d="M854 402 L854 422 L874 422 L874 416 L860 416 L860 402 Z"/>
          <path d="M1134 402 L1134 422 L1114 422 L1114 416 L1128 416 L1128 402 Z"/>
        </g>

        <!-- Console Nameplate -->
        <rect x="872" y="84" width="244" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="875" y="87" width="238" height="18" rx="2" fill="#182220"/>
        <text x="994" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">计数与结果验收台</text>

        <!-- UPPER SECTION: MECHANICAL DRUM COUNTER + PUBLIC LAMP -->
        <g id="counter-module">
          <rect x="872" y="116" width="244" height="104" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="886" y="132" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">机械滚轮计数器</text>

          <!-- Counter Bezel & Rolling Ivory Drum -->
          <rect id="counter-bezel" x="914" y="134" width="78" height="82" rx="6" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.5"/>
          <rect x="920" y="138" width="66" height="74" rx="4" fill="#0d1412"/>

          <!-- Clip-masked Vertical Digit Drum: 0, 1, 2, 3, -- (each slot 74px tall) -->
          <g clip-path="url(#counterDrumClip)">
            <g id="counter-drum" transform="translate(0, 0)">
              <!-- Slot 0: '0' at y=0 -->
              <rect x="922" y="140" width="62" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="922" y1="175" x2="984" y2="175" stroke="#c8b996" stroke-width="1"/>
              <text x="953" y="191" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">0</text>
              <!-- Slot 1: '1' at y=74 -->
              <rect x="922" y="214" width="62" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="922" y1="249" x2="984" y2="249" stroke="#c8b996" stroke-width="1"/>
              <text x="953" y="265" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">1</text>
              <!-- Slot 2: '2' at y=148 -->
              <rect x="922" y="288" width="62" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="922" y1="323" x2="984" y2="323" stroke="#c8b996" stroke-width="1"/>
              <text x="953" y="339" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">2</text>
              <!-- Slot 3: '3' at y=222 -->
              <rect x="922" y="362" width="62" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="922" y1="397" x2="984" y2="397" stroke="#c8b996" stroke-width="1"/>
              <text x="953" y="413" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">3</text>
              <!-- Slot 4: '--' at y=296 -->
              <rect x="922" y="436" width="62" height="70" rx="3" fill="#2b312d"/>
              <text x="953" y="484" text-anchor="middle" fill="#fb9873" font-size="30" font-weight="700" class="svg-mono">--</text>
            </g>
            <!-- Top/Bottom Drum Shading -->
            <rect x="920" y="138" width="66" height="12" fill="#000" opacity="0.24"/>
            <rect x="920" y="200" width="66" height="12" fill="#000" opacity="0.28"/>
          </g>

          <!-- Mechanical Lock Pawl (棘爪) -->
          <g id="counter-lock-pawl" transform="translate(996, 152) rotate(-28)">
            <rect x="-4" y="-6" width="24" height="10" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle cx="14" cy="-1" r="3" fill="#182220"/>
          </g>

          <!-- Public Sample 1 Status Indicator (Always visible above hidden shutter!) -->
          <g transform="translate(1010, 144)">
            <rect x="0" y="0" width="96" height="66" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="48" y="16" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">公开样例 1</text>
            <circle id="pub-lamp-halo" cx="48" cy="37" r="17" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="48" cy="37" r="9.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.5"/>
            <text id="pub-lamp-label" x="48" y="59" text-anchor="middle" fill="#d9d1be" font-size="9.5" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: RETURN OUTPUT SLOT & ACCEPTANCE BAY (Covered by Opaque Shutter in hidden_fail) -->
        <g id="acceptance-bay">
          <rect x="872" y="228" width="244" height="178" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Return Value Output Slot -->
          <text x="886" y="246" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">返回值输出槽</text>
          <rect x="898" y="252" width="156" height="46" rx="5" fill="#0c1210" stroke="url(#brassV)" stroke-width="2"/>
          <!-- Sliding Return Value Plaque -->
          <g clip-path="url(#returnSlotClip)">
            <g id="return-plaque" transform="translate(0, -44)">
              <rect x="908" y="259" width="136" height="32" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
              <text id="return-plaque-text" x="976" y="280" text-anchor="middle" fill="#182220" font-size="15" font-weight="700" class="svg-mono">return 2</text>
            </g>
          </g>
          <!-- Slot Side Lamp -->
          <circle id="return-slot-led" cx="1078" cy="275" r="7" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>

          <!-- Acceptance Result Plaque -->
          <rect id="accept-card-bg" x="886" y="310" width="216" height="84" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <circle id="accept-halo" cx="912" cy="336" r="18" fill="url(#haloGreen)" opacity="0"/>
          <circle id="accept-led" cx="912" cy="336" r="7.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>
          <text id="accept-title" x="930" y="340" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">工位待检</text>
          <line x1="896" y1="352" x2="1092" y2="352" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="898" y="369" fill="#8ee6cd" font-size="10.5" class="svg-mono">期望返回: 2 (a=[1,5,2,7], k=3)</text>
          <text id="accept-line2" x="898" y="385" fill="#d9d1be" font-size="10" class="svg-sans">启动巡检以核验数组参数接口</text>

          <!-- OPAQUE BRASS SEALING SHUTTER (100% Opaque Cover for hidden_fail) -->
          <g clip-path="url(#shutterBayClip)">
            <!-- y = -190 (retracted) -> y = 0 (fully closed, covering x:866..1122, y:226..410) -->
            <g id="opaque-shutter" transform="translate(0, -190)">
              <!-- 100% Opaque Backing -->
              <rect x="866" y="226" width="256" height="184" fill="#2a2115"/>
              <!-- Heavy Brass Shutter Slats -->
              <rect x="868" y="228" width="252" height="180" rx="4" fill="url(#shutterBrass)" stroke="#3e2d16" stroke-width="2"/>
              <g stroke="#4a361b" stroke-width="1.4">
                <line x1="870" y1="252" x2="1118" y2="252"/>
                <line x1="870" y1="276" x2="1118" y2="276"/>
                <line x1="870" y1="364" x2="1118" y2="364"/>
                <line x1="870" y1="388" x2="1118" y2="388"/>
              </g>
              <!-- Corner Bolts -->
              <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
                <circle cx="882" cy="240" r="3.5"/><circle cx="1106" cy="240" r="3.5"/>
                <circle cx="882" cy="396" r="3.5"/><circle cx="1106" cy="396" r="3.5"/>
              </g>
              <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
              <rect x="890" y="258" width="208" height="100" rx="5" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
              <text x="994" y="279" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans" letter-spacing="0.08em">隐藏验收区 · 密封隔板已闭合</text>
              <text x="994" y="316" text-anchor="middle" fill="#f4edda" font-size="28" font-weight="700" class="svg-mono">3 / 5</text>
              <text x="994" y="334" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">passed / total · 离线模拟预览</text>
              <!-- Sealed Alert Pill -->
              <rect x="926" y="340" width="136" height="14" rx="7" fill="#2c1c17" stroke="#fb9873" stroke-width="1"/>
              <text x="994" y="350" text-anchor="middle" fill="#fb9873" font-size="9" font-weight="700" class="svg-sans">密封态告警 · 细节不可见</text>
              <!-- Bottom Handle Lip -->
              <rect x="954" y="394" width="80" height="8" rx="3" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
            </g>
          </g>
          <!-- Top Shutter Slot Lip -->
          <rect x="866" y="222" width="256" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH DESK EDGE & FRAME                  -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskTop)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.6" opacity="0.72"/>
        <!-- Bench Front Brass Index Strip -->
        <rect x="26" y="433" width="442" height="16" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="247" y="444.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 原始数组实体 a[4] = { 1, 5, 2, 7 }</text>

        <rect x="494" y="433" width="338" height="16" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="663" y="444.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · count_low(a[], n=4, k=3)</text>

        <rect x="854" y="433" width="280" height="16" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="994" y="444.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 返回计数验收</text>
      </g>
    </svg>
`,te=`<svg id="boss-stage" viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A4-03 中央自动化核心 Boss 动画舞台">
<style>
  :host {
    --surface: #182220;
    --raised: #233029;
    --line: #635943;
    --desk-edge: #9d7948;
    --desk-gold: #edcc83;
    --desk-ivory: #f4edda;
    --desk-green: #b9f6a1;
    --accent: #b4efa3;
    --sea: #8ee6cd;
    --rust: #fb9873;
    --steel-dark: #111816;
    --steel-mid: #1d2825;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: radial-gradient(circle at 50% 18%, #22302b 0%, #141c1a 68%, #0d1312 100%);
    color: var(--desk-ivory);
    font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 18px 16px 24px;
    user-select: none;
  }

  .workshop-shell {
    width: 100%;
    max-width: 1200px;
    background: linear-gradient(180deg, #212e29 0%, #17211f 100%);
    border: 2px solid var(--desk-edge);
    border-radius: 12px;
    box-shadow:
      0 22px 54px rgba(0, 0, 0, 0.58),
      inset 0 1px 0 rgba(237, 204, 131, 0.25),
      inset 0 0 0 3px #141d1b;
    padding: 14px 16px 16px;
  }

  .shell-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0 4px 10px;
    border-bottom: 1px solid rgba(157, 121, 72, 0.35);
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .brand-block {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .brand-plate {
    background: var(--desk-ivory);
    color: #182220;
    font-weight: 800;
    font-size: 12px;
    letter-spacing: 0.08em;
    padding: 4px 10px;
    border-radius: 3px;
    border: 1px solid var(--desk-edge);
    box-shadow: inset 0 -1px 0 rgba(99, 89, 67, 0.35);
  }

  .brand-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--desk-gold);
    letter-spacing: 0.04em;
  }

  .brand-sub {
    font-size: 12px;
    color: rgba(244, 237, 218, 0.72);
    letter-spacing: 0.03em;
  }

  .spec-chips {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .chip {
    font-family: "JetBrains Mono", "Consolas", "Courier New", monospace;
    font-size: 11px;
    padding: 3px 8px;
    border-radius: 4px;
    background: rgba(17, 24, 22, 0.75);
    border: 1px solid rgba(157, 121, 72, 0.45);
    color: var(--desk-ivory);
  }

  .chip.accent {
    border-color: rgba(185, 246, 161, 0.45);
    color: var(--desk-green);
  }

  .stage-frame {
    position: relative;
    width: 100%;
    background: var(--surface);
    border: 2px solid var(--line);
    border-radius: 8px;
    overflow: hidden;
    box-shadow:
      inset 0 0 28px rgba(0, 0, 0, 0.65),
      0 6px 18px rgba(0, 0, 0, 0.42);
  }

  #boss-stage {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1160 / 475;
    background: #141c1a;
  }

  .control-deck {
    margin-top: 12px;
    background: linear-gradient(180deg, #1d2824 0%, #151e1c 100%);
    border: 1px solid rgba(157, 121, 72, 0.48);
    border-radius: 8px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .state-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .state-btn {
    appearance: none;
    background: #1a2522;
    color: rgba(244, 237, 218, 0.84);
    border: 1px solid rgba(99, 89, 67, 0.85);
    border-radius: 5px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
  }

  .state-btn:hover {
    background: #24332e;
    border-color: var(--desk-edge);
    color: var(--desk-ivory);
  }

  .state-btn.active {
    background: linear-gradient(180deg, #32443b 0%, #233029 100%);
    border-color: var(--desk-gold);
    color: var(--desk-gold);
    box-shadow: 0 0 0 1px rgba(237, 204, 131, 0.25);
  }

  .state-btn.boss-tab.active {
    border-color: var(--desk-green);
    color: var(--desk-green);
    box-shadow: 0 0 10px rgba(185, 246, 161, 0.18);
  }

  .transport-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ctrl-btn {
    appearance: none;
    background: #22302a;
    color: var(--desk-ivory);
    border: 1px solid var(--desk-edge);
    border-radius: 5px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .ctrl-btn:hover {
    background: #2c3d35;
    color: var(--desk-gold);
  }

  .ctrl-btn.active {
    background: var(--desk-edge);
    color: #141c1a;
  }

  .speed-group {
    display: inline-flex;
    border: 1px solid rgba(157, 121, 72, 0.65);
    border-radius: 5px;
    overflow: hidden;
  }

  .speed-btn {
    appearance: none;
    background: #1a2522;
    color: rgba(244, 237, 218, 0.8);
    border: none;
    border-right: 1px solid rgba(157, 121, 72, 0.35);
    padding: 5px 8px;
    font-family: "JetBrains Mono", "Consolas", monospace;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
  }

  .speed-btn:last-child {
    border-right: none;
  }

  .speed-btn.active {
    background: var(--desk-gold);
    color: #182220;
  }

  .scrubber-wrap {
    flex: 1;
    min-width: 180px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .scrubber {
    flex: 1;
    accent-color: var(--desk-gold);
    cursor: pointer;
    height: 5px;
  }

  .time-readout {
    font-family: "JetBrains Mono", "Consolas", monospace;
    font-size: 11px;
    color: var(--desk-gold);
    min-width: 86px;
    text-align: right;
  }

  .meta-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 11px;
    color: rgba(244, 237, 218, 0.62);
    padding-top: 2px;
  }

  .meta-foot strong {
    color: var(--desk-ivory);
    font-weight: 600;
  }

  .svg-mono {
    font-family: "JetBrains Mono", "Consolas", "Courier New", monospace;
  }

  .svg-sans {
    font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif;
  }

svg { display:block; width:100%; height:auto }
:host([data-sealed]) svg text { visibility:hidden }
</style>
      <defs>
        <!-- Enamel & Steel Gradients -->
        <linearGradient id="bg-enamel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1b2724" />
          <stop offset="50%" stop-color="#16201e" />
          <stop offset="100%" stop-color="#111817" />
        </linearGradient>

        <linearGradient id="chassis-green" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#283831" />
          <stop offset="45%" stop-color="#1e2c26" />
          <stop offset="100%" stop-color="#16201c" />
        </linearGradient>

        <linearGradient id="chassis-dark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#202a27" />
          <stop offset="100%" stop-color="#121917" />
        </linearGradient>

        <linearGradient id="brass-h" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7c5d34" />
          <stop offset="30%" stop-color="#cfa963" />
          <stop offset="55%" stop-color="#edcc83" />
          <stop offset="82%" stop-color="#9d7948" />
          <stop offset="100%" stop-color="#6a4f2b" />
        </linearGradient>

        <linearGradient id="brass-v" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#edcc83" />
          <stop offset="45%" stop-color="#b48d53" />
          <stop offset="100%" stop-color="#6c512c" />
        </linearGradient>

        <linearGradient id="ivory-plate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f8f3e6" />
          <stop offset="100%" stop-color="#dfd4bc" />
        </linearGradient>

        <linearGradient id="steel-beam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#35403c" />
          <stop offset="50%" stop-color="#222b28" />
          <stop offset="100%" stop-color="#151b19" />
        </linearGradient>

        <linearGradient id="bulkhead-steel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#252f2c" />
          <stop offset="50%" stop-color="#1b2320" />
          <stop offset="100%" stop-color="#131917" />
        </linearGradient>

        <radialGradient id="core-glow-green" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.9" />
          <stop offset="42%" stop-color="#8ee6cd" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#182220" stop-opacity="0" />
        </radialGradient>

        <radialGradient id="core-glow-rust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.72" />
          <stop offset="55%" stop-color="#fb9873" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#182220" stop-opacity="0" />
        </radialGradient>

        <pattern id="workshop-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#2a3833" stroke-width="0.6" opacity="0.45" />
        </pattern>

        <pattern id="hazard-stripe" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="16" fill="#232c29" />
          <rect x="8" width="8" height="16" fill="#635943" opacity="0.45" />
        </pattern>

        <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id="core-bay-clip">
          <rect x="742" y="48" width="398" height="368" rx="8" />
        </clipPath>
      </defs>

      <!-- ================= LAYER 0: WORKSHOP BULKHEAD BACKDROP ================= -->
      <g id="layer-backdrop">
        <rect x="0" y="0" width="1160" height="475" fill="url(#bg-enamel)" />
        <rect x="0" y="0" width="1160" height="475" fill="url(#workshop-grid)" />

        <!-- Top & Bottom Dark Steel Structural Girders -->
        <rect x="0" y="0" width="1160" height="40" fill="url(#steel-beam)" />
        <line x1="0" y1="40" x2="1160" y2="40" stroke="#9d7948" stroke-width="1.5" />
        <line x1="0" y1="42" x2="1160" y2="42" stroke="#0d1312" stroke-width="1.5" />

        <!-- Structural Vertical Pillars -->
        <rect x="258" y="42" width="14" height="378" fill="url(#steel-beam)" stroke="#101715" stroke-width="1" />
        <rect x="728" y="42" width="14" height="378" fill="url(#steel-beam)" stroke="#101715" stroke-width="1" />

        <!-- Top Girder Rivets & Decorative Trusses -->
        <g id="top-truss-ornaments" opacity="0.72">
          <circle cx="18" cy="20" r="3" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="36" cy="20" r="3" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="1124" cy="20" r="3" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="1142" cy="20" r="3" fill="#635943" stroke="#111816" stroke-width="1" />
        </g>

        <!-- Center Top Ivory Nameplate -->
        <g transform="translate(390, 6)">
          <rect x="0" y="0" width="380" height="28" rx="3" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.6" />
          <circle cx="10" cy="14" r="2.2" fill="#635943" />
          <circle cx="370" cy="14" r="2.2" fill="#635943" />
          <text x="190" y="18.5" text-anchor="middle" fill="#182220" font-size="13" font-weight="800" letter-spacing="1.4" class="svg-sans">A4 终章工位 · 中央自动化核心</text>
        </g>

        <!-- Left Top Status Badge -->
        <g transform="translate(56, 8)">
          <rect x="0" y="0" width="176" height="24" rx="3" fill="#151e1c" stroke="#635943" stroke-width="1.2" />
          <circle id="top-power-led" cx="14" cy="12" r="4.2" fill="#635943" />
          <text id="top-mode-label" x="26" y="16" fill="#f4edda" font-size="11" font-weight="700" class="svg-mono">STATE: BOSS_CLEAR</text>
        </g>

        <!-- Right Top Teaching / Verification Tag -->
        <g id="teaching-tag-group" transform="translate(918, 8)" opacity="0">
          <rect x="0" y="0" width="186" height="24" rx="3" fill="#233029" stroke="#edcc83" stroke-width="1.3" />
          <text id="teaching-tag-text" x="93" y="16" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">教学示意 · 逐元素推演</text>
        </g>

        <!-- Ambient Workshop Revival Glow Overlay -->
        <rect id="workshop-ambient-glow" x="0" y="42" width="1160" height="378" fill="url(#core-glow-green)" opacity="0" />
      </g>

      <!-- ================= LAYER 1: CONDUITS & TRANSMISSION PIPES ================= -->
      <g id="layer-conduits">
        <!-- Array Vault -> Upper Sum Module (Read-Only Bus A) -->
        <path d="M 244 136 L 288 136" fill="none" stroke="#101715" stroke-width="12" stroke-linecap="round" />
        <path d="M 244 136 L 288 136" fill="none" stroke="#635943" stroke-width="7" stroke-linecap="round" />
        <path id="pipe-arr-sum-glow" d="M 244 136 L 288 136" fill="none" stroke="#b9f6a1" stroke-width="3.5" stroke-linecap="round" opacity="0.15" />

        <!-- Array Vault -> Lower Max Module (Read-Only Bus B) -->
        <path d="M 244 322 L 288 322" fill="none" stroke="#101715" stroke-width="12" stroke-linecap="round" />
        <path d="M 244 322 L 288 322" fill="none" stroke="#635943" stroke-width="7" stroke-linecap="round" />
        <path id="pipe-arr-max-glow" d="M 244 322 L 288 322" fill="none" stroke="#8ee6cd" stroke-width="3.5" stroke-linecap="round" opacity="0.15" />

        <!-- Sum Module -> Central Core Upper Acceptance Channel -->
        <path d="M 712 146 L 786 146" fill="none" stroke="#101715" stroke-width="16" />
        <path d="M 712 146 L 786 146" fill="none" stroke="#4f4938" stroke-width="10" />
        <path id="pipe-sum-core-glow" d="M 712 146 L 786 146" fill="none" stroke="#b9f6a1" stroke-width="4" opacity="0.12" />

        <!-- Max Module -> Central Core Lower Acceptance Channel -->
        <path d="M 712 316 L 786 316" fill="none" stroke="#101715" stroke-width="16" />
        <path d="M 712 316 L 786 316" fill="none" stroke="#4f4938" stroke-width="10" />
        <path id="pipe-max-core-glow" d="M 712 316 L 786 316" fill="none" stroke="#8ee6cd" stroke-width="4" opacity="0.12" />

        <!-- Mechanical Drive Shafts (Slide right to couple in Act 2) -->
        <g id="shaft-sum-coupler" transform="translate(0, 0)">
          <rect x="708" y="139" width="44" height="14" rx="2" fill="url(#brass-v)" stroke="#182220" stroke-width="1.2" />
          <rect x="746" y="135" width="10" height="22" rx="1.5" fill="#edcc83" stroke="#182220" stroke-width="1.1" />
        </g>

        <g id="shaft-max-coupler" transform="translate(0, 0)">
          <rect x="708" y="309" width="44" height="14" rx="2" fill="url(#brass-v)" stroke="#182220" stroke-width="1.2" />
          <rect x="746" y="305" width="10" height="22" rx="1.5" fill="#edcc83" stroke="#182220" stroke-width="1.1" />
        </g>
      </g>

      <!-- ================= LAYER 2: LEFT ZONE - RAW ARRAY MASTER VAULT ================= -->
      <g id="zone-array-vault">
        <rect x="20" y="54" width="226" height="356" rx="8" fill="url(#chassis-green)" stroke="#9d7948" stroke-width="2" />
        <rect x="26" y="60" width="214" height="344" rx="5" fill="none" stroke="#121a18" stroke-width="1.5" />

        <!-- Corner Rivets -->
        <circle cx="32" cy="66" r="2.8" fill="#9d7948" />
        <circle cx="234" cy="66" r="2.8" fill="#9d7948" />
        <circle cx="32" cy="398" r="2.8" fill="#9d7948" />
        <circle cx="234" cy="398" r="2.8" fill="#9d7948" />

        <!-- Vault Nameplate -->
        <rect x="44" y="68" width="178" height="26" rx="3" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.2" />
        <text x="133" y="85" text-anchor="middle" fill="#182220" font-size="12.5" font-weight="800" class="svg-sans">原始数组总控仓</text>

        <!-- Metadata Strip -->
        <rect x="40" y="100" width="186" height="20" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1" />
        <text x="133" y="114" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-mono">n = 4 · arr[] 只读访问</text>

        <!-- Vertical Read-Bus Rail inside Vault -->
        <rect x="210" y="132" width="12" height="236" rx="3" fill="#121a18" stroke="#635943" stroke-width="1" />
        <line x1="216" y1="136" x2="216" y2="364" stroke="#9d7948" stroke-width="2" stroke-dasharray="4 4" opacity="0.65" />

        <!-- 4 Fixed Data Cells (Never consumed or copied away) -->
        <!-- Cell 0: 2 -->
        <g id="arr-cell-0" transform="translate(38, 134)">
          <rect id="arr-cell-bg-0" x="0" y="0" width="160" height="48" rx="5" fill="#15201d" stroke="#635943" stroke-width="1.6" />
          <rect x="6" y="7" width="38" height="34" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
          <text x="25" y="28" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">a[0]</text>
          <rect x="52" y="7" width="76" height="34" rx="3" fill="#f4edda" stroke="#635943" stroke-width="1.2" />
          <text x="90" y="31" text-anchor="middle" fill="#182220" font-size="21" font-weight="800" class="svg-mono">2</text>
          <circle id="arr-tap-0" cx="144" cy="24" r="6" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
        </g>

        <!-- Cell 1: -1 -->
        <g id="arr-cell-1" transform="translate(38, 194)">
          <rect id="arr-cell-bg-1" x="0" y="0" width="160" height="48" rx="5" fill="#15201d" stroke="#635943" stroke-width="1.6" />
          <rect x="6" y="7" width="38" height="34" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
          <text x="25" y="28" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">a[1]</text>
          <rect x="52" y="7" width="76" height="34" rx="3" fill="#f4edda" stroke="#635943" stroke-width="1.2" />
          <text x="90" y="31" text-anchor="middle" fill="#182220" font-size="21" font-weight="800" class="svg-mono">-1</text>
          <circle id="arr-tap-1" cx="144" cy="24" r="6" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
        </g>

        <!-- Cell 2: 5 -->
        <g id="arr-cell-2" transform="translate(38, 254)">
          <rect id="arr-cell-bg-2" x="0" y="0" width="160" height="48" rx="5" fill="#15201d" stroke="#635943" stroke-width="1.6" />
          <rect x="6" y="7" width="38" height="34" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
          <text x="25" y="28" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">a[2]</text>
          <rect x="52" y="7" width="76" height="34" rx="3" fill="#f4edda" stroke="#635943" stroke-width="1.2" />
          <text x="90" y="31" text-anchor="middle" fill="#182220" font-size="21" font-weight="800" class="svg-mono">5</text>
          <circle id="arr-tap-2" cx="144" cy="24" r="6" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
        </g>

        <!-- Cell 3: 0 -->
        <g id="arr-cell-3" transform="translate(38, 314)">
          <rect id="arr-cell-bg-3" x="0" y="0" width="160" height="48" rx="5" fill="#15201d" stroke="#635943" stroke-width="1.6" />
          <rect x="6" y="7" width="38" height="34" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
          <text x="25" y="28" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">a[3]</text>
          <rect x="52" y="7" width="76" height="34" rx="3" fill="#f4edda" stroke="#635943" stroke-width="1.2" />
          <text x="90" y="31" text-anchor="middle" fill="#182220" font-size="21" font-weight="800" class="svg-mono">0</text>
          <circle id="arr-tap-3" cx="144" cy="24" r="6" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
        </g>

        <!-- Moving Optical/Brass Read Probe Carriages (Sum & Max independent probes) -->
        <g id="probe-sum" transform="translate(0, 0)" opacity="0">
          <rect x="206" y="148" width="20" height="14" rx="3" fill="#b9f6a1" stroke="#182220" stroke-width="1.2" />
          <polygon points="206,155 198,150 198,160" fill="#b9f6a1" />
        </g>
        <g id="probe-max" transform="translate(0, 0)" opacity="0">
          <rect x="206" y="162" width="20" height="14" rx="3" fill="#8ee6cd" stroke="#182220" stroke-width="1.2" />
          <polygon points="206,169 198,164 198,174" fill="#8ee6cd" />
        </g>

        <!-- Vault Footer Legend -->
        <text x="133" y="388" text-anchor="middle" fill="#8ee6cd" font-size="10" opacity="0.82" class="svg-sans">独立双路读取接口 · 原始数组不消耗</text>
      </g>

      <!-- ================= LAYER 3: CENTER ZONE - TWO INDEPENDENT MODULES ================= -->
      <!-- UPPER MODULE: SUM_ARRAY -->
      <g id="module-sum">
        <rect x="284" y="54" width="430" height="168" rx="8" fill="url(#chassis-green)" stroke="#9d7948" stroke-width="2" />
        <rect x="290" y="60" width="418" height="156" rx="5" fill="none" stroke="#111816" stroke-width="1.4" />

        <!-- Nameplate -->
        <rect x="302" y="66" width="212" height="24" rx="3" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.2" />
        <text x="408" y="82" text-anchor="middle" fill="#182220" font-size="12" font-weight="800" class="svg-sans">求和模块 · sum_array</text>

        <!-- Module Status Pill -->
        <rect x="526" y="66" width="172" height="24" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1.1" />
        <circle id="sum-status-led" cx="540" cy="78" r="4.5" fill="#635943" />
        <text id="sum-status-text" x="552" y="82" fill="#f4edda" font-size="10.5" font-weight="700" class="svg-sans">待机 · 未验收</text>

        <!-- Left Sub-Mechanism: Bidirectional Drive Shaft & Interlocking Gears -->
        <g transform="translate(302, 100)">
          <rect x="0" y="0" width="136" height="106" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2" />
          <text x="68" y="15" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">双向传动轴 / 累加器</text>

          <!-- Horizontal Drive Shaft -->
          <rect x="12" y="53" width="112" height="8" rx="2" fill="url(#brass-v)" stroke="#111816" stroke-width="1" />

          <!-- Left Gear (CW/CCW) -->
          <g id="sum-gear-a" transform="translate(44, 57)">
            <g id="sum-gear-a-rot">
              <circle r="22" fill="#2a3832" stroke="#9d7948" stroke-width="2" />
              <g fill="#cfa963" stroke="#182220" stroke-width="0.8">
                <rect x="-3.5" y="-27" width="7" height="7" rx="1" />
                <rect x="-3.5" y="20" width="7" height="7" rx="1" />
                <rect x="-27" y="-3.5" width="7" height="7" rx="1" />
                <rect x="20" y="-3.5" width="7" height="7" rx="1" />
                <rect x="-3.5" y="-27" width="7" height="7" rx="1" transform="rotate(45)" />
                <rect x="-3.5" y="20" width="7" height="7" rx="1" transform="rotate(45)" />
                <rect x="-27" y="-3.5" width="7" height="7" rx="1" transform="rotate(45)" />
                <rect x="20" y="-3.5" width="7" height="7" rx="1" transform="rotate(45)" />
              </g>
              <circle r="13" fill="#182220" stroke="#edcc83" stroke-width="1.3" />
              <line x1="-11" y1="0" x2="11" y2="0" stroke="#edcc83" stroke-width="2" />
              <line x1="0" y1="-11" x2="0" y2="11" stroke="#edcc83" stroke-width="2" />
              <circle r="4.2" fill="#edcc83" />
            </g>
          </g>

          <!-- Right Pinion Gear (Counter-rotates) -->
          <g id="sum-gear-b" transform="translate(96, 57)">
            <g id="sum-gear-b-rot">
              <circle r="16" fill="#233029" stroke="#9d7948" stroke-width="1.8" />
              <g fill="#9d7948" stroke="#182220" stroke-width="0.7">
                <rect x="-2.8" y="-20" width="5.6" height="5.5" rx="0.8" />
                <rect x="-2.8" y="14.5" width="5.6" height="5.5" rx="0.8" />
                <rect x="-20" y="-2.8" width="5.5" height="5.6" rx="0.8" />
                <rect x="14.5" y="-2.8" width="5.5" height="5.6" rx="0.8" />
                <rect x="-2.8" y="-20" width="5.6" height="5.5" rx="0.8" transform="rotate(45)" />
                <rect x="-2.8" y="14.5" width="5.6" height="5.5" rx="0.8" transform="rotate(45)" />
              </g>
              <circle r="8" fill="#151e1c" stroke="#edcc83" stroke-width="1.1" />
              <circle r="3" fill="#edcc83" />
            </g>
          </g>

          <!-- Delta Readout -->
          <text id="sum-delta-label" x="68" y="98" text-anchor="middle" fill="#8ee6cd" font-size="10.5" font-weight="700" class="svg-mono">Δ = +0</text>
        </g>

        <!-- Middle Sub-Mechanism: Signed Positive/Negative Scale Gauge -->
        <g transform="translate(448, 100)">
          <rect x="0" y="0" width="124" height="106" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2" />
          <text x="62" y="15" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">正负方向刻度</text>

          <!-- Semicircular Arc -->
          <path d="M 18 76 A 44 44 0 0 1 62 32" fill="none" stroke="#fb9873" stroke-width="5" stroke-linecap="round" opacity="0.78" />
          <path d="M 62 32 A 44 44 0 0 1 106 76" fill="none" stroke="#b9f6a1" stroke-width="5" stroke-linecap="round" opacity="0.78" />
          <line x1="62" y1="26" x2="62" y2="37" stroke="#f4edda" stroke-width="1.8" />
          <text x="20" y="92" fill="#fb9873" font-size="11" font-weight="800" class="svg-mono">−</text>
          <text x="62" y="92" text-anchor="middle" fill="#f4edda" font-size="10" font-weight="700" class="svg-mono">0</text>
          <text x="100" y="92" fill="#b9f6a1" font-size="11" font-weight="800" class="svg-mono">+</text>

          <!-- Animated Needle -->
          <g id="sum-needle" transform="translate(62, 76) rotate(0)">
            <polygon points="-2.5,4 0,-38 2.5,4" fill="#edcc83" stroke="#182220" stroke-width="0.6" />
            <circle r="5.5" fill="#9d7948" stroke="#edcc83" stroke-width="1.2" />
          </g>
        </g>

        <!-- Right Sub-Mechanism: Sum Output Gauge -->
        <g transform="translate(582, 100)">
          <rect x="0" y="0" width="116" height="106" rx="5" fill="#141e1b" stroke="#9d7948" stroke-width="1.4" />
          <text x="58" y="16" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">总和仪表 · return</text>

          <!-- Illuminated Ivory Drum -->
          <rect x="14" y="26" width="88" height="46" rx="4" fill="#f4edda" stroke="#635943" stroke-width="1.5" />
          <rect id="sum-gauge-tint" x="14" y="26" width="88" height="46" rx="4" fill="#b9f6a1" opacity="0" />
          <text id="sum-value-text" x="58" y="58" text-anchor="middle" fill="#182220" font-size="27" font-weight="800" class="svg-mono">--</text>
          <text id="sum-sub-text" x="58" y="92" text-anchor="middle" fill="#b9f6a1" font-size="10" font-weight="700" class="svg-mono">sum = ?</text>
        </g>
      </g>

      <!-- LOWER MODULE: MAX_ARRAY -->
      <g id="module-max">
        <rect x="284" y="242" width="430" height="168" rx="8" fill="url(#chassis-green)" stroke="#9d7948" stroke-width="2" />
        <rect x="290" y="248" width="418" height="156" rx="5" fill="none" stroke="#111816" stroke-width="1.4" />

        <!-- Nameplate -->
        <rect x="302" y="254" width="212" height="24" rx="3" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.2" />
        <text x="408" y="270" text-anchor="middle" fill="#182220" font-size="12" font-weight="800" class="svg-sans">最大值模块 · max_array</text>

        <!-- Module Status Pill -->
        <rect x="526" y="254" width="172" height="24" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1.1" />
        <circle id="max-status-led" cx="540" cy="266" r="4.5" fill="#635943" />
        <text id="max-status-text" x="552" y="270" fill="#f4edda" font-size="10.5" font-weight="700" class="svg-sans">待机 · 未验收</text>

        <!-- Left Sub-Mechanism: Peak Comparator Balance -->
        <g transform="translate(302, 288)">
          <rect x="0" y="0" width="136" height="106" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2" />
          <text x="68" y="15" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">峰值比较机构</text>

          <!-- Fulcrum & Balance Beam -->
          <polygon points="68,58 58,82 78,82" fill="#635943" stroke="#9d7948" stroke-width="1.2" />
          <g id="max-balance-beam" transform="translate(68, 56) rotate(0)">
            <rect x="-46" y="-3.5" width="92" height="7" rx="3" fill="url(#brass-h)" stroke="#182220" stroke-width="1" />
            <!-- Left Pan: Incoming arr[i] -->
            <rect x="-52" y="-24" width="32" height="18" rx="3" fill="#233029" stroke="#8ee6cd" stroke-width="1.2" />
            <text id="max-cmp-in" x="-36" y="-11" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="800" class="svg-mono">--</text>
            <!-- Right Pan: Current Cand -->
            <rect x="20" y="-24" width="32" height="18" rx="3" fill="#233029" stroke="#edcc83" stroke-width="1.2" />
            <text id="max-cmp-cand" x="36" y="-11" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="800" class="svg-mono">--</text>
            <circle r="5" fill="#edcc83" stroke="#182220" stroke-width="1" />
          </g>
          <text id="max-cmp-verdict" x="68" y="98" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">arr[i] ? cand</text>
        </g>

        <!-- Middle Sub-Mechanism: Candidate Hold Slot & Replacement Actuator -->
        <g transform="translate(448, 288)">
          <rect x="0" y="0" width="124" height="106" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2" />
          <text x="62" y="15" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">候选保持槽 / 替换臂</text>

          <!-- Seed Badge: Emphasize a[0], NOT 0 -->
          <rect x="12" y="22" width="100" height="16" rx="2.5" fill="#233029" stroke="#8ee6cd" stroke-width="0.9" />
          <text x="62" y="33.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-sans">初值取 a[0] (非 0)</text>

          <!-- Hold Chamber -->
          <rect id="max-hold-box" x="26" y="45" width="72" height="34" rx="4" fill="#1b2724" stroke="#9d7948" stroke-width="1.6" />
          <text id="max-hold-val" x="62" y="69" text-anchor="middle" fill="#f4edda" font-size="20" font-weight="800" class="svg-mono">--</text>

          <!-- Mechanical Replacement Latch Arm -->
          <g id="max-replace-arm" transform="translate(0, 0)">
            <rect x="10" y="56" width="14" height="12" rx="2" fill="url(#brass-v)" stroke="#182220" stroke-width="1" />
            <rect x="100" y="56" width="14" height="12" rx="2" fill="url(#brass-v)" stroke="#182220" stroke-width="1" />
          </g>
          <text id="max-action-label" x="62" y="96" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">保持候选值</text>
        </g>

        <!-- Right Sub-Mechanism: Max Output Gauge -->
        <g transform="translate(582, 288)">
          <rect x="0" y="0" width="116" height="106" rx="5" fill="#141e1b" stroke="#9d7948" stroke-width="1.4" />
          <text x="58" y="16" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">最大值仪表 · return</text>

          <rect x="14" y="26" width="88" height="46" rx="4" fill="#f4edda" stroke="#635943" stroke-width="1.5" />
          <rect id="max-gauge-tint" x="14" y="26" width="88" height="46" rx="4" fill="#8ee6cd" opacity="0" />
          <text id="max-value-text" x="58" y="58" text-anchor="middle" fill="#182220" font-size="27" font-weight="800" class="svg-mono">--</text>
          <text id="max-sub-text" x="58" y="92" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">max = ?</text>
        </g>
      </g>

      <!-- ================= LAYER 4: RIGHT ZONE - CENTRAL AUTOMATION CORE (BOSS) ================= -->
      <g id="zone-central-core" clip-path="url(#core-bay-clip)">
        <!-- Outer Boss Chamber Frame -->
        <rect x="744" y="54" width="394" height="356" rx="8" fill="url(#chassis-dark)" stroke="#9d7948" stroke-width="2.2" />
        <rect x="751" y="61" width="380" height="342" rx="5" fill="none" stroke="#111816" stroke-width="1.6" />

        <!-- Chamber Corner Rivets -->
        <circle cx="758" cy="68" r="3" fill="#edcc83" />
        <circle cx="1124" cy="68" r="3" fill="#edcc83" />
        <circle cx="758" cy="396" r="3" fill="#edcc83" />
        <circle cx="1124" cy="396" r="3" fill="#edcc83" />

        <!-- Boss Nameplate -->
        <rect x="852" y="66" width="212" height="25" rx="3" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.4" />
        <text x="958" y="83" text-anchor="middle" fill="#182220" font-size="12.5" font-weight="800" letter-spacing="0.8" class="svg-sans">中央自动化核心舱</text>

        <!-- Core Energy Convergence Conduits (Segmented, light up sequentially in Act 3) -->
        <g id="core-energy-conduits">
          <!-- Upper Port to Core -->
          <path d="M 804 146 L 850 146 L 882 178" fill="none" stroke="#24302c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <path id="core-seg-1" d="M 804 146 L 850 146 L 882 178" fill="none" stroke="#b9f6a1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.1" />

          <!-- Lower Port to Core -->
          <path d="M 804 316 L 850 316 L 882 284" fill="none" stroke="#24302c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <path id="core-seg-2" d="M 804 316 L 850 316 L 882 284" fill="none" stroke="#8ee6cd" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.1" />

          <!-- Core Outbound Workshop Feeders (4 Directions) -->
          <path d="M 960 112 L 960 94" fill="none" stroke="#24302c" stroke-width="8" stroke-linecap="round" />
          <path id="core-seg-3" d="M 960 112 L 960 94" fill="none" stroke="#b9f6a1" stroke-width="4" stroke-linecap="round" opacity="0.08" />

          <path d="M 1078 232 L 1122 232" fill="none" stroke="#24302c" stroke-width="10" stroke-linecap="round" />
          <path id="core-seg-4" d="M 1078 232 L 1122 232" fill="none" stroke="#b9f6a1" stroke-width="4.5" stroke-linecap="round" opacity="0.08" />

          <path d="M 960 352 L 960 392" fill="none" stroke="#24302c" stroke-width="8" stroke-linecap="round" />
          <path id="core-seg-5" d="M 960 352 L 960 392" fill="none" stroke="#8ee6cd" stroke-width="4" stroke-linecap="round" opacity="0.08" />
        </g>

        <!-- Dual Acceptance Ports on Core Left Flank -->
        <!-- Upper Port: SUM -->
        <g id="core-port-sum" transform="translate(754, 122)">
          <rect x="0" y="0" width="54" height="48" rx="5" fill="#1b2623" stroke="#9d7948" stroke-width="1.6" />
          <text x="27" y="15" text-anchor="middle" fill="#edcc83" font-size="9" font-weight="700" class="svg-mono">SUM 口</text>
          <rect x="8" y="20" width="38" height="20" rx="3" fill="#101816" stroke="#635943" stroke-width="1" />
          <text id="port-sum-val" x="27" y="34" text-anchor="middle" fill="#b9f6a1" font-size="12" font-weight="800" class="svg-mono">--</text>
          <circle id="port-sum-led" cx="46" cy="9" r="3.5" fill="#635943" />
        </g>

        <!-- Lower Port: MAX -->
        <g id="core-port-max" transform="translate(754, 292)">
          <rect x="0" y="0" width="54" height="48" rx="5" fill="#1b2623" stroke="#9d7948" stroke-width="1.6" />
          <text x="27" y="15" text-anchor="middle" fill="#edcc83" font-size="9" font-weight="700" class="svg-mono">MAX 口</text>
          <rect x="8" y="20" width="38" height="20" rx="3" fill="#101816" stroke="#635943" stroke-width="1" />
          <text id="port-max-val" x="27" y="34" text-anchor="middle" fill="#8ee6cd" font-size="12" font-weight="800" class="svg-mono">--</text>
          <circle id="port-max-led" cx="46" cy="9" r="3.5" fill="#635943" />
        </g>

        <!-- Central Core Halo Glows -->
        <circle id="core-halo-green" cx="960" cy="232" r="136" fill="url(#core-glow-green)" opacity="0" />
        <circle id="core-halo-rust" cx="960" cy="232" r="126" fill="url(#core-glow-rust)" opacity="0" />

        <!-- Concentric Ring Transmission Assembly centered at (960, 232) -->
        <g id="core-assembly" transform="translate(960, 232)">
          <!-- Static Outer Steel Housing Ring -->
          <circle r="118" fill="#141d1b" stroke="#635943" stroke-width="3" />
          <circle r="112" fill="none" stroke="#2c3934" stroke-width="2" stroke-dasharray="6 4" />

          <!-- Outer Rotating Toothed Ring (CW) -->
          <g id="core-ring-outer">
            <circle r="102" fill="none" stroke="#9d7948" stroke-width="8" />
            <circle r="96" fill="none" stroke="#182220" stroke-width="1.5" />
            <g fill="#cfa963" stroke="#182220" stroke-width="0.9">
              <rect x="-6" y="-110" width="12" height="10" rx="1.5" />
              <rect x="-6" y="100" width="12" height="10" rx="1.5" />
              <rect x="-110" y="-6" width="10" height="12" rx="1.5" />
              <rect x="100" y="-6" width="10" height="12" rx="1.5" />
              <rect x="-6" y="-110" width="12" height="10" rx="1.5" transform="rotate(30)" />
              <rect x="-6" y="100" width="12" height="10" rx="1.5" transform="rotate(30)" />
              <rect x="-6" y="-110" width="12" height="10" rx="1.5" transform="rotate(60)" />
              <rect x="-6" y="100" width="12" height="10" rx="1.5" transform="rotate(60)" />
              <rect x="-6" y="-110" width="12" height="10" rx="1.5" transform="rotate(120)" />
              <rect x="-6" y="100" width="12" height="10" rx="1.5" transform="rotate(120)" />
              <rect x="-6" y="-110" width="12" height="10" rx="1.5" transform="rotate(150)" />
              <rect x="-6" y="100" width="12" height="10" rx="1.5" transform="rotate(150)" />
            </g>
          </g>

          <!-- Middle Planetary Brass Ring (CCW) -->
          <g id="core-ring-mid">
            <circle r="80" fill="#1a2622" stroke="#edcc83" stroke-width="3.5" />
            <circle r="70" fill="none" stroke="#635943" stroke-width="2" stroke-dasharray="14 8" />
            <!-- 6 Brass Spokes -->
            <g stroke="#9d7948" stroke-width="4" stroke-linecap="round">
              <line x1="0" y1="-78" x2="0" y2="-54" />
              <line x1="0" y1="54" x2="0" y2="78" />
              <line x1="-67" y1="-39" x2="-47" y2="-27" />
              <line x1="47" y1="27" x2="67" y2="39" />
              <line x1="-67" y1="39" x2="-47" y2="27" />
              <line x1="47" y1="-27" x2="67" y2="-39" />
            </g>
            <!-- Energy Nodes on Mid Ring -->
            <circle class="core-ring-node" cx="0" cy="-76" r="4" fill="#8ee6cd" opacity="0.35" />
            <circle class="core-ring-node" cx="66" cy="-38" r="4" fill="#b9f6a1" opacity="0.35" />
            <circle class="core-ring-node" cx="66" cy="38" r="4" fill="#8ee6cd" opacity="0.35" />
            <circle class="core-ring-node" cx="0" cy="76" r="4" fill="#b9f6a1" opacity="0.35" />
            <circle class="core-ring-node" cx="-66" cy="38" r="4" fill="#8ee6cd" opacity="0.35" />
            <circle class="core-ring-node" cx="-66" cy="-38" r="4" fill="#b9f6a1" opacity="0.35" />
          </g>

          <!-- Inner Turbine Rotor (CW) -->
          <g id="core-ring-inner">
            <circle r="54" fill="#131c1a" stroke="#8ee6cd" stroke-width="1.8" opacity="0.85" />
            <g stroke="#edcc83" stroke-width="2.2" opacity="0.7">
              <line x1="-48" y1="0" x2="-36" y2="0" />
              <line x1="36" y1="0" x2="48" y2="0" />
              <line x1="0" y1="-48" x2="0" y2="-36" />
              <line x1="0" y1="36" x2="0" y2="48" />
            </g>
          </g>

          <!-- 4 Radial Mechanical Locks (Retract outward in Act 3) -->
          <g transform="rotate(-135)">
            <g id="core-lock-0" transform="translate(0, 0)">
              <rect x="-9" y="-114" width="18" height="36" rx="2.5" fill="url(#steel-beam)" stroke="#edcc83" stroke-width="1.5" />
              <rect x="-5" y="-84" width="10" height="10" rx="1" fill="#fb9873" id="core-lock-tip-0" />
            </g>
          </g>
          <g transform="rotate(-45)">
            <g id="core-lock-1" transform="translate(0, 0)">
              <rect x="-9" y="-114" width="18" height="36" rx="2.5" fill="url(#steel-beam)" stroke="#edcc83" stroke-width="1.5" />
              <rect x="-5" y="-84" width="10" height="10" rx="1" fill="#fb9873" id="core-lock-tip-1" />
            </g>
          </g>
          <g transform="rotate(45)">
            <g id="core-lock-2" transform="translate(0, 0)">
              <rect x="-9" y="-114" width="18" height="36" rx="2.5" fill="url(#steel-beam)" stroke="#edcc83" stroke-width="1.5" />
              <rect x="-5" y="-84" width="10" height="10" rx="1" fill="#fb9873" id="core-lock-tip-2" />
            </g>
          </g>
          <g transform="rotate(135)">
            <g id="core-lock-3" transform="translate(0, 0)">
              <rect x="-9" y="-114" width="18" height="36" rx="2.5" fill="url(#steel-beam)" stroke="#edcc83" stroke-width="1.5" />
              <rect x="-5" y="-84" width="10" height="10" rx="1" fill="#fb9873" id="core-lock-tip-3" />
            </g>
          </g>

          <!-- Center Medallion / Result Convergence Readout -->
          <circle r="38" fill="#182220" stroke="#9d7948" stroke-width="2.4" />
          <circle id="core-center-ring" r="33" fill="none" stroke="#635943" stroke-width="1.6" />
          <text id="core-center-main" x="0" y="-2" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="800" class="svg-mono">休眠</text>
          <text id="core-center-sub" x="0" y="16" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">CORE LOCKED</text>
        </g>

        <!-- Emergency Brake Calipers (Visible & Clamped in runtime_error) -->
        <g id="runtime-brake-group" opacity="0">
          <rect x="816" y="216" width="32" height="32" rx="4" fill="#2b211f" stroke="#fb9873" stroke-width="2" />
          <rect x="1072" y="216" width="32" height="32" rx="4" fill="#2b211f" stroke="#fb9873" stroke-width="2" />
          <text x="960" y="388" text-anchor="middle" fill="#fb9873" font-size="11.5" font-weight="800" class="svg-sans">机械抱闸已触发 · 停止输出</text>
        </g>

        <!-- Victory Crest Plaque (Fades in during Act 3 Hold) -->
        <g id="victory-crest" transform="translate(838, 366)" opacity="0">
          <rect x="0" y="0" width="244" height="32" rx="4" fill="url(#ivory-plate)" stroke="#b9f6a1" stroke-width="1.8" />
          <text x="122" y="20.5" text-anchor="middle" fill="#182220" font-size="12.5" font-weight="800" letter-spacing="1" class="svg-sans">工坊全面复苏 · 输出 6 5</text>
        </g>

        <!-- 100% OPAQUE SEALED BULKHEAD (For hidden_fail ONLY — zero hidden I/O or trace) -->
        <g id="hidden-bulkhead" transform="translate(0, -374)" opacity="1">
          <rect x="742" y="48" width="398" height="368" fill="url(#bulkhead-steel)" stroke="#9d7948" stroke-width="2.5" />
          <!-- Solid Steel Horizontal Ribs -->
          <rect x="752" y="64" width="378" height="16" fill="url(#hazard-stripe)" stroke="#635943" stroke-width="1" />
          <rect x="752" y="384" width="378" height="16" fill="url(#hazard-stripe)" stroke="#635943" stroke-width="1" />
          <line x1="752" y1="130" x2="1130" y2="130" stroke="#111816" stroke-width="3" />
          <line x1="752" y1="334" x2="1130" y2="334" stroke="#111816" stroke-width="3" />

          <!-- Heavy Rivets -->
          <circle cx="764" cy="96" r="4" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="1118" cy="96" r="4" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="764" cy="364" r="4" fill="#635943" stroke="#111816" stroke-width="1" />
          <circle cx="1118" cy="364" r="4" fill="#635943" stroke="#111816" stroke-width="1" />

          <!-- Sealed Warning Plaque (Strictly ONLY passed/total + seal warning) -->
          <rect x="802" y="152" width="278" height="160" rx="6" fill="#131a18" stroke="#fb9873" stroke-width="2" />
          <rect x="814" y="164" width="254" height="28" rx="3" fill="#2a1f1d" stroke="#fb9873" stroke-width="1.2" />
          <text x="941" y="183" text-anchor="middle" fill="#fb9873" font-size="13" font-weight="800" letter-spacing="1.2" class="svg-sans">密封告警 · 隐藏舱已隔离</text>

          <text x="941" y="220" text-anchor="middle" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">隐藏用例验收进度 (passed / total)</text>
          <rect x="858" y="232" width="166" height="40" rx="4" fill="#1c2623" stroke="#edcc83" stroke-width="1.5" />
          <text x="941" y="259" text-anchor="middle" fill="#edcc83" font-size="22" font-weight="800" class="svg-mono">1 / 4</text>

          <text x="941" y="298" text-anchor="middle" fill="#fb9873" font-size="10.5" font-weight="700" class="svg-sans">公开首例已通过 · 隐藏输入输出严格保密</text>
        </g>
      </g>

      <!-- ================= LAYER 5: MOVING DATA CAPSULES & COLD REJECTION OVERLAY ================= -->
      <g id="layer-transients">
        <!-- Result Capsule: SUM -> Core -->
        <g id="capsule-sum" transform="translate(712, 146)" opacity="0">
          <rect x="-18" y="-11" width="36" height="22" rx="11" fill="#b9f6a1" stroke="#182220" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" fill="#182220" font-size="12" font-weight="800" class="svg-mono">6</text>
        </g>

        <!-- Result Capsule: MAX -> Core -->
        <g id="capsule-max" transform="translate(712, 316)" opacity="0">
          <rect x="-18" y="-11" width="36" height="22" rx="11" fill="#8ee6cd" stroke="#182220" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" fill="#182220" font-size="12" font-weight="800" class="svg-mono">5</text>
        </g>

        <!-- Compile Error Cold Rejection Stamp (Unpowered State) -->
        <g id="compile-reject-banner" transform="translate(362, 198)" opacity="0">
          <rect x="0" y="0" width="436" height="68" rx="6" fill="#181d1c" stroke="#fb9873" stroke-width="2.2" />
          <rect x="8" y="8" width="420" height="52" rx="4" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="6 4" />
          <text x="218" y="33" text-anchor="middle" fill="#fb9873" font-size="16" font-weight="800" letter-spacing="1.2" class="svg-sans">冷态拒签 · 编译未通过</text>
          <text x="218" y="51" text-anchor="middle" fill="#f4edda" font-size="11" opacity="0.88" class="svg-sans">机械机构保持断电锁止，未进入运行态</text>
        </g>

        <!-- Mismatch Alert Tag (Sum or Max) -->
        <g id="mismatch-tag-sum" transform="translate(658, 92)" opacity="0">
          <rect x="0" y="0" width="128" height="28" rx="4" fill="#2a1e1c" stroke="#fb9873" stroke-width="1.6" />
          <text x="64" y="18" text-anchor="middle" fill="#fb9873" font-size="11" font-weight="800" class="svg-sans">总和差异 · 拒接</text>
        </g>
        <g id="mismatch-tag-max" transform="translate(658, 262)" opacity="0">
          <rect x="0" y="0" width="128" height="28" rx="4" fill="#2a1e1c" stroke="#fb9873" stroke-width="1.6" />
          <text x="64" y="18" text-anchor="middle" fill="#fb9873" font-size="11" font-weight="800" class="svg-sans">最大值差异 · 拒接</text>
        </g>
      </g>

      <!-- ================= LAYER 6: BOTTOM BROADCAST & ACT CONSOLE ================= -->
      <g id="layer-broadcast" transform="translate(0, 422)">
        <rect x="0" y="0" width="1160" height="53" fill="url(#steel-beam)" />
        <line x1="0" y1="0" x2="1160" y2="0" stroke="#9d7948" stroke-width="1.6" />

        <!-- Act / Phase Ivory Tag -->
        <rect x="20" y="11" width="144" height="30" rx="4" fill="url(#ivory-plate)" stroke="#9d7948" stroke-width="1.3" />
        <text id="broadcast-act" x="92" y="30" text-anchor="middle" fill="#182220" font-size="12" font-weight="800" class="svg-sans">第一幕 · 模块验收</text>

        <!-- Broadcast Message Housing -->
        <rect x="176" y="11" width="760" height="30" rx="4" fill="#121a18" stroke="#635943" stroke-width="1.2" />
        <text id="broadcast-msg" x="192" y="30.5" fill="#f4edda" font-size="13" font-weight="600" class="svg-sans">双模块验收完成，运算接口就绪。</text>

        <!-- Progress Gauge Bar on Right -->
        <rect x="950" y="11" width="190" height="30" rx="4" fill="#121a18" stroke="#635943" stroke-width="1.2" />
        <text id="broadcast-time" x="962" y="30" fill="#edcc83" font-size="11" font-weight="700" class="svg-mono">0.00s / 9.60s</text>
        <rect x="1062" y="21" width="68" height="10" rx="3" fill="#233029" stroke="#635943" stroke-width="0.9" />
        <rect id="broadcast-prog-fill" x="1062" y="21" width="0" height="10" rx="3" fill="#b9f6a1" />
      </g>
    </svg>
`,ee=Yt.find(O=>O.id==="c.functions")?.chapters??[],re={"E-A4-01":{art:Kt,mount:Jt,title:"区间限位"},"E-A4-02":{art:Qt,mount:$t,title:"电池组计数"},"E-A4-03":{art:te,mount:Xt,title:"模块联调"}},Nt="(prefers-reduced-motion: reduce)";function ie({level:O,stage:R,run:f,speed:i,obscured:g,openReport:b,onFinish:T}){const s=re[O],o=st.useRef(null),t=st.useRef(void 0),A=st.useRef(void 0),[n,e]=st.useState(),x=n?.run===f?n.algorithm:void 0,G=st.useMemo(()=>qt(O,f,x!==void 0),[O,f,x]),[ct,ht]=st.useState(),[u,M]=st.useState(i===2?2:1),[c,h]=st.useState(()=>matchMedia(Nt).matches),[k,r]=st.useState(()=>document.hidden),a=i===0||c,d=g||k,y=st.useRef({rate:u,reduced:a,blocked:d,obscured:g});st.useLayoutEffect(()=>{const S=o.current;if(!S)return;const P=S.shadowRoot??S.attachShadow({mode:"open"});return P.innerHTML=s.art,t.current=s.mount(P),()=>{t.current=void 0,P.replaceChildren()}},[s]),st.useLayoutEffect(()=>{const S=matchMedia(Nt);function P(){h(S.matches)}function B(){A.current?.clock.setBlocked(document.hidden||y.current.obscured),r(document.hidden)}function U(){A.current?.clock.setBlocked(!0)}return S.addEventListener("change",P),document.addEventListener("visibilitychange",B),window.addEventListener("pagehide",U),window.addEventListener("pageshow",B),()=>{S.removeEventListener("change",P),document.removeEventListener("visibilitychange",B),window.removeEventListener("pagehide",U),window.removeEventListener("pageshow",B)}},[]),st.useLayoutEffect(()=>{(i===1||i===2)&&M(i)},[i]),st.useLayoutEffect(()=>{y.current={rate:u,reduced:a,blocked:d,obscured:g};const S=A.current;S&&(S.clock.setRate(u),S.clock.setBlocked(d),a&&!d&&S.clock.seek(S.end))},[u,a,d,g]),st.useLayoutEffect(()=>{const S=t.current;if(!S)return;const P=G.state==="idle_fault"&&f.state!=="idle"?0:S.duration(G.state),B=Ut(P,N=>{S.draw(N.time,G.state,G),ht({...N,view:G,end:P})});A.current={clock:B,end:P};const U=y.current;return B.setRate(U.rate),B.setBlocked(U.blocked||document.hidden),U.reduced||P===0?B.seek(P):B.play(),()=>{B.dispose(),A.current=void 0}},[G,x,s,f.state]),st.useEffect(()=>{d||!ct||ct.view!==G||ct.playing||ct.time<ct.end||(G.state==="passed"||G.state==="boss_clear")&&f.state==="result"&&f.report.source!=="trusted_fixture"&&T(f.report)},[d,ct,G,f,T]);const l=ct?.time??0,L=ct?.end??0,m=!!ct?.playing,E=d||a||L===0,F=()=>A.current?.clock;return C.jsxs("div",{className:"automation-stage","data-scene":O,"data-automation-state":G.state,"data-automation-art":"ready","data-conceal-public":G.sealed?"":void 0,children:[C.jsx("div",{className:"automation-frame",children:C.jsx("div",{className:"automation-art","data-sealed":G.sealed?"":void 0,hidden:G.neutral,ref:o})}),C.jsxs("div",{className:"automation-status",children:[C.jsxs("p",{role:"status",children:[C.jsx("strong",{children:G.status}),G.count&&C.jsxs("span",{children:["通过 ",G.count," 组用例"]})]}),G.state==="boss_clear"&&C.jsx("p",{children:Zt[l<3.15?0:l<5.85?1:2]})]}),C.jsxs("div",{className:"automation-controls",children:[C.jsxs("div",{className:"automation-buttons",role:"group","aria-label":"动画播放",children:[C.jsx("button",{type:"button",disabled:E,onClick:()=>m?F()?.pause():F()?.play(l>=L),children:m?"暂停":l>=L?"重播":"播放"}),C.jsx("button",{type:"button",disabled:E||l<=0,onClick:()=>F()?.seek(l-.1),children:"后退一步"}),C.jsx("button",{type:"button",disabled:E||l>=L,onClick:()=>F()?.seek(l+.1),children:"前进一步"}),C.jsx("button",{type:"button",disabled:E||l>=L,onClick:()=>F()?.seek(L),children:"跳至终帧"})]}),C.jsxs("div",{className:"automation-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(S=>C.jsxs("button",{type:"button","aria-pressed":u===S&&!a,disabled:a||d,onClick:()=>M(S),children:[S,"×"]},S)),a&&C.jsx("small",{children:"减少动态效果"})]}),C.jsxs("label",{className:"automation-scrubber",children:["动画进度",C.jsx("input",{type:"range",min:0,max:L,step:"any",value:l,disabled:E,onChange:S=>F()?.seek(Number(S.currentTarget.value))}),C.jsxs("span",{children:[l.toFixed(2)," / ",L.toFixed(2)," s"]})]}),C.jsxs("div",{className:"automation-buttons",role:"group","aria-label":"教学演示",children:[C.jsxs("button",{type:"button","aria-pressed":x===O,disabled:d||f.state==="pending"||a&&x===O,onClick:()=>x===O?F()?.play(!0):e({run:f,algorithm:O}),children:["演示",s.title]}),x&&C.jsx("button",{type:"button",disabled:d,onClick:()=>e(void 0),children:"结束演示"}),f.state!=="idle"&&C.jsx("button",{type:"button",onClick:b,children:"判题报告"})]})]}),!G.sealed&&C.jsxs("details",{className:"automation-reading",children:[C.jsx("summary",{children:"函数技能书全文"}),ee.map(S=>C.jsxs("details",{children:[C.jsx("summary",{children:S.title}),S.blocks.map((P,B)=>P.code?C.jsx("pre",{children:C.jsx("code",{children:P.text})},B):C.jsx("p",{children:P.text},B))]},S.title))]}),!G.sealed&&C.jsxs("details",{className:"automation-sample",open:G.visible?!0:void 0,children:[C.jsx("summary",{children:G.visible?"公开样例回执":"公开样例"}),C.jsxs("div",{className:"console-results",children:[C.jsxs("div",{children:[C.jsx("strong",{children:"公开样例输入"}),C.jsx("pre",{children:R.stdin})]}),G.visible&&C.jsxs("div",{children:[C.jsx("strong",{children:"公开样例实际输出"}),C.jsx("pre",{children:G.visible.stdout||"（空）"})]}),C.jsxs("div",{children:[C.jsx("strong",{children:"公开样例预期输出"}),C.jsx("pre",{children:G.visible?.expected??R.stdout})]})]})]})]})}export{ie as AutomationStage};
