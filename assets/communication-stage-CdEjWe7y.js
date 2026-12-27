import{a as ve,b as Ee,r as ft,j as z,c as Ie}from"./main-BxeYHnjk.js";import"./index-DZ_an_6q.js";const Oe={"E-A5-01":{idle_fault:"通讯塔频段工位就绪，等待信号词与目标字符接入。",demo_guide:"教学示意：逐位读取字符槽，区分大小写比对目标字符并计次，遇终止符停带。",compile_error:"编译未通过，译码站保持冷态锁定（约 1.15 秒），请检查语法与数组声明。",runtime_error:"程序运行中途发生异常中断，通讯纸带机构触发机械抱闸。",public_mismatch_1:"公开样例计数与预期不符（期望 2）。请核对是否严格区分大小写比较。",public_mismatch_2:"公开样例输出偏差（期望 2）。请检查缓冲区长度、计数器初值与字符读入。",public_difference:"公开样例输出与期望值（2）不符，请检查字符比对与输出格式。",hidden_fail:"公开首例通过，隐藏测例密封隔板已闭合。当前通过进度：{count}（隐藏数据已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"频段计数器校准完成！通讯字符统计全部校验通过，通道恢复稳定。"},"E-A5-02":{idle_fault:"黄铜双向通讯倒带机待机，等待输入待反转信号词。",demo_guide:"教学示意：按对称下标双向夹取交换，首尾互换并保留末尾终止符。",compile_error:"编译未通过，双向倒带机保持冷态锁定（约 1.15 秒），请修正语法错误。",runtime_error:"程序运行异常中断，倒带夹爪与导轨触发机械抱闸。",public_mismatch_1:"公开样例序列未反转（期望 TOBOR）。请检查交换循环是否执行或交换了两次。",public_mismatch_2:"公开样例输出序列与预期不符（期望 TOBOR）。请核对有效长度与末尾终止符。",public_difference:"公开样例输出与期望反转串（TOBOR）不符，请核对下标边界。",hidden_fail:"公开首例通过，隐藏测例密封隔板已闭合。当前通过进度：{count}（隐藏数据已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"反向中继修复完成！逆向通讯全部校验通过，双工链路恢复畅通。"},"E-A5-03":{idle_fault:"通讯核心静默待启，三路字符分拣闸门与天穹天线已锁定待命。",demo_guide:"教学示意：逐字分流至大写、小写、数字三条机械通道，遇终止符停机定格 2 2 2。",compile_error:"核心主控程序编译拒签，机构维持冷态锁定（约 1.15 秒），禁止通电启机。",runtime_error:"运行期异常中断，三路分拣卷带触发紧急机械抱闸。",public_mismatch_1:"公开样例三项计数偏差（期望 2 2 2）。请核对 ASCII 区间条件与逻辑与写法。",public_mismatch_2:"公开样例输出顺序或格式偏差（期望 2 2 2）。请按大写、小写、数字依次输出。",public_difference:"公开样例输出与期望三路计数（2 2 2）不符。",hidden_fail:"公开首例校验通过，右侧隐藏测例舱已完全密封。当前通过进度：{count}（密封态告警）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",boss_clear:"三幕复苏演出全数完成！天穹通讯塔启动，全城加密通讯链路全面恢复。"}},Ge=["三路字符识别模块验收完成。","分类数据汇合，通讯链路贯通。","天穹通讯塔启动，全城信号恢复。"];function ue(F,g,v){return(Oe[F][g]??"").replace("{count}",v||"--")}const Be={"E-A5-01":{intro:"黄铜通讯译码站待检，等待按区分大小写规则统计目标字符次数。",compile:"编译未通过，黄铜通讯译码站冷态拒签。",runtime:"运行异常或超时，通讯纸带读取机构急停抱闸。"},"E-A5-02":{intro:"黄铜双向通讯倒带机待检，等待将无空格 ASCII 信号词完整反转。",compile:"编译未通过，双向通讯倒带机冷态拒签。",runtime:"运行异常或超时，倒带交换机械臂紧急抱闸。"},"E-A5-03":{intro:"天穹通讯塔核心处于停摆锁定态，等待完成三路字符分类统计。",compile:"编译未通过，通讯塔核心校验阵列冷态拒签。",runtime:"运行异常或超时，三路分拣卷带触发紧急抱闸。"}},Me=new Set(["runtime_error","timeout","memory_limit","output_limit"]),Ae=F=>F.match(/[^\x09-\x0d\x20]+/g)??[];function Pe(F,g,v,l){const i=Ae(v),c=Ae(l);if(F==="E-A5-01"){const[p="",S=""]=Ae(g);let r=0;const e=S.toLowerCase();for(const Z of p)Z.toLowerCase()===e&&r++;return i.length===1&&i[0]===String(r)&&i[0]!==c[0]?{state:"public_mismatch_1",status:"公开差异：输出计数与区分大小写期望不符。",actualTokens:i}:{state:"public_mismatch_2",status:"公开差异：输出计数与公开样例期望不符。",actualTokens:i}}if(F==="E-A5-02"){const[p=""]=Ae(g);return i.length===1&&i[0]===p&&i[0]!==c[0]?{state:"public_mismatch_1",status:"公开差异：输出与原词相同，尚未完成反转。",actualTokens:i}:{state:"public_mismatch_2",status:"公开差异：输出字符串与预期反转结果不符。",actualTokens:i}}if(F==="E-A5-03"){if(i.length===3&&c.length===3){const p=i.reduce((e,Z)=>e+Number(Z),0),S=c.reduce((e,Z)=>e+Number(Z),0);return[...i].sort().join(",")===[...c].sort().join(",")&&i.join(" ")!==c.join(" ")?{state:"public_mismatch_2",status:"公开差异：三路输出顺序与“大写 小写 数字”期望不符。",actualTokens:i}:Number.isFinite(p)&&p===S?{state:"public_mismatch_1",status:"公开差异：三路分类计数分布与期望不符。",actualTokens:i}:{state:"public_mismatch_1",status:"公开差异：三路分类计数与公开样例期望不符。",actualTokens:i}}return{state:"public_mismatch_2",status:"公开差异：输出项数或格式与预期三项计数不符。",actualTokens:i}}return{state:"public_difference",status:"公开样例差异",actualTokens:i}}function _e(F){const g=F.settlement;if(g)return g.awarded?"首通结算：+"+g.xp+" XP · +"+g.parts+" 零件"+(g.next==="E-A6-01"?" · 下一章：A6 指针与内存坐标区 (E-A6-01)":""):"本关奖励已入账"}function Ne(F,g,v,l=!1){const i=Be[F],c={state:"idle_fault",status:i.intro,caption:ue(F,"idle_fault",""),detail:"",count:"",ratio:0,concealPublic:!1};if(l)return{...c,state:"demo_guide",status:"教学示意（示例推演，非你的代码运行轨迹）",caption:ue(F,"demo_guide","")};if(v.state!=="result"){if(v.state==="idle")return c;const s=ve(v,!1);return{...c,status:s.label,detail:v.state==="error"?v.message:s.direction}}const p=v.report;if(p.source==="trusted_fixture")return c;const S=p.caseScope==="hidden",e=p.total!==void 0&&p.passed!==void 0?p.passed+" / "+p.total:"",Z={...c,status:Ee(p).label,concealPublic:S,count:e,ratio:p.total&&p.passed!==void 0?p.passed/p.total:0,passed:p.passed};if(p.status==="compile_error"||p.status==="compile_timeout"){const s=S?"":p.diagnostics?.split(/\r?\n/).find(t=>t.trim())||p.message||Z.status;return{...Z,state:"compile_error",status:i.compile,caption:ue(F,"compile_error",e),detail:s}}if(Me.has(p.status))return{...Z,state:"runtime_error",status:i.runtime,caption:ue(F,"runtime_error",e),detail:S?"":Z.status};if(p.status==="wrong_answer"||p.status==="no_output"){if(S)return{...Z,state:"hidden_fail",status:"公开样例通过，隐藏用例未全部通过。",caption:ue(F,"hidden_fail",e)};if(p.caseScope!=="public"||!p.visible)return Z;const s={actual:p.visible.stdout,expected:p.visible.expected},t=Pe(F,g,s.actual,s.expected),n=t.state??"public_difference";return{...Z,...t,caption:ue(F,n,e),publicOutput:s}}if(p.status==="passed"){const s=!S&&p.visible?{actual:p.visible.stdout,expected:p.visible.expected}:void 0;if(p.mode==="sample")return{...Z,state:"sample_pass",status:"公开样例通过",caption:ue(F,"sample_pass",e),publicOutput:s};const t=F==="E-A5-03"?"boss_clear":"passed";return{...Z,state:t,status:F==="E-A5-03"?"全部校验通过，天穹通讯塔复苏。":"全部校验通过",caption:ue(F,t,e),publicOutput:s,settlementText:F==="E-A5-03"?_e(p):void 0,bossActs:F==="E-A5-03"?Ge:void 0}}return Z}function Fe(F,g,v){const l=S=>v+S,i=document.createElement("template");i.innerHTML=g.replace(/\bid="([\w-]+)"/g,(S,r)=>'id="'+l(r)+'"').replace(/\bhref="#([\w-]+)"/g,(S,r)=>'href="#'+l(r)+'"').replace(/\bxlink:href="#([\w-]+)"/g,(S,r)=>'xlink:href="#'+l(r)+'"').replace(/url\(#([\w-]+)\)/g,(S,r)=>"url(#"+l(r)+")");const c=i.content.firstElementChild;if(!(c instanceof SVGSVGElement))throw new Error("通讯塔工位缺少 SVG 图层。");const p=S=>c.querySelector("#"+l(S));return F.replaceChildren(c),{get:p,paint:S=>"url(#"+l(S)+")"}}function ze({get:F,paint:g}){const v=(y,I,C)=>y<I?I:y>C?C:y,l=(y,I,C)=>y+(I-y)*C,i=(y,I,C)=>I===y?1:v((C-y)/(I-y),0,1),c=y=>1-Math.pow(1-v(y,0,1),3),p=y=>{const I=v(y,0,1);return I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2},S=y=>{const I=v(y,0,1),C=1.35;return 1+(C+1)*Math.pow(I-1,3)+C*Math.pow(I-1,2)},r=y=>F(y),e={stageContainer:r("stageContainer"),obscuredVeil:r("obscuredVeil"),playbackBadge:r("playbackBadge"),scrubber:r("scrubber"),timeReadout:r("timeReadout"),btnPlayPause:r("btnPlayPause"),btnStepBack:r("btnStepBack"),btnStepFwd:r("btnStepFwd"),btnReplay:r("btnReplay"),btnEnd:r("btnEnd"),btnObscured:r("btnObscured"),telState:r("telState"),telRaf:r("telRaf"),telSpeed:r("telSpeed"),telVis:r("telVis"),telIo:r("telIo"),telObs:r("telObs"),towerWaves:r("tower-waves"),towerWave1:r("tower-wave-1"),towerWave2:r("tower-wave-2"),towerWave3:r("tower-wave-3"),towerDish:r("tower-dish"),towerBeacon:r("tower-beacon"),towerBeaconHalo:r("tower-beacon-halo"),tlamps:[0,1,2,3,4].map(y=>r("tlamp-"+y)),tlampGlows:[0,1,2,3,4].map(y=>r("tlamp-glow-"+y)),coilHalo:r("coil-halo"),relayKnife:r("relay-knife"),relayLed:r("relay-led"),relayStatusTxt:r("relay-status-txt"),leadscrewThreads:r("leadscrew-threads"),reelLeft:r("reel-left"),reelRight:r("reel-right"),slotHalos:[0,1,2,3,4].map(y=>r("slot-halo-"+y)),slotOutlines:[0,1,2,3,4].map(y=>r("slot-outline-"+y)),slotDots:[0,1,2,3,4].map(y=>r("slot-dot-"+y)),nullTripLatch:r("null-trip-latch"),readHeadCarriage:r("read-head-carriage"),readProbe:r("read-probe"),scanCone:r("scan-cone"),probeSpark:r("probe-spark"),carriageLed:r("carriage-led"),headLockPin:r("head-lock-pin"),tapeBrake:r("tape-brake"),brakeSparks:r("brake-sparks"),zoneAPortLed:r("zone-a-port-led"),busAbCore:r("bus-ab-core"),busAbPulse:r("bus-ab-pulse"),zoneBPortLed:r("zone-b-port-led"),hostModeBg:r("host-mode-bg"),hostModeText:r("host-mode-text"),targetDrumVal:r("target-drum-val"),targetGear:r("target-gear"),targetLed:r("target-led"),caseLockKnob:r("case-lock-knob"),caseLed:r("case-led"),cmpIdxLabel:r("cmp-idx-label"),cmpCharVal:r("cmp-char-val"),cmpCharAsc:r("cmp-char-asc"),cmpTargetVal:r("cmp-target-val"),cmpTargetAsc:r("cmp-target-asc"),cmpHalo:r("cmp-halo"),cmpRocker:r("cmp-rocker"),cmpOpText:r("cmp-op-text"),cmpResLed:r("cmp-res-led"),cmpResText:r("cmp-res-text"),driveRpmText:r("drive-rpm-text"),driveGearA:r("drive-gear-a"),driveGearB:r("drive-gear-b"),triggerCam:r("trigger-cam"),triggerRod:r("trigger-rod"),compileLockOverlay:r("compile-lock-overlay"),compileBoltBar:r("compile-bolt-bar"),runtimeBrakeOverlay:r("runtime-brake-overlay"),busBcCore:r("bus-bc-core"),counterDrum:r("counter-drum"),counterLockPawl:r("counter-lock-pawl"),pubLamp:r("pub-lamp"),pubLampHalo:r("pub-lamp-halo"),pubLampLabel:r("pub-lamp-label"),waveFault:r("wave-fault"),waveClean:r("wave-clean"),waveFlat:r("wave-flat"),outputSlip:r("output-slip"),outputSlipText:r("output-slip-text"),acceptCardBg:r("accept-card-bg"),acceptHalo:r("accept-halo"),acceptLed:r("accept-led"),acceptTitle:r("accept-title"),acceptLine1:r("accept-line1"),acceptLine2:r("accept-line2"),hiddenSealShutter:r("hidden-seal-shutter"),sealedCountText:r("sealed-count-text"),benchRightNote:r("bench-right-note")},Z=new Map;function s(y,I){y&&Z.get(y)!==I&&(Z.set(y,I),y.textContent=I)}const t=new Map;function n(y,I,C){if(!y)return;const d=y.id+"|"+I;t.get(d)!==C&&(t.set(d,C),y.setAttribute(I,C))}const V=74,Y=[120,180,240,300,360],b=["a","A","a","B","\\0"],m=["ASCII 97","ASCII 65","ASCII 97","ASCII 66","ASCII 00"],w=["match","case_diff","match","diff","null"],G=[{start:.65,end:1.85},{start:1.85,end:3},{start:3,end:4.2},{start:4.2,end:5.3},{start:5.3,end:6.4}],N={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:7.6,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let K={levelId:"E-A5-01",passed:1,total:8};function xt(y,I){const d=(N[y]||N.demo_guide).duration,o=v(I,0,d);let R=V,J=0,a=0,H=0,T=0,O=1,k="#3a4a43",P=-38,Q="#2c3a34",nt="STANDBY",lt=0,rt=0,wt=0,re=-1,zt=0,Dt="--",Et=0,It="#2c3a34",ct="#2c3a34",xe=48,Jt="s[i]",pt="--",yt="ASCII --",mt="--",ot="ASCII --",D="==",ie=0,j=0,Vt=g("haloGreen"),st="#2c3a34",U="等待卷带字符信号输入",W=0,q=0,$=0,_="待机 0 RPM",ce=0,at=0,Zt=-28,Ot="#2a3832",Ht=g("haloGreen"),Ut=0,Gt="待检",Xt=0,jt=0,ne=0,qt=0,oe=-38,Yt="stdout: 2",bt="#635943",kt="#2a3832",le=g("haloGreen"),Bt=0,Lt="译码站待检",Mt="期望输出: 2  (aAaB 中 'a' 出现 2 次)",Pt="等待载波接通与字符统计程序验收",se=-184,pe=0,fe=-40,me=0,we=0,ye=0,Kt="待检状态",Tt="#8ee6cd",At="#635943",Ct="STAGE III · 独立计数与信号恢复",St="#4a5a54",_t=g("haloGreen"),Nt=0,te=0,ge=0,be=0;const dt=[0,0,0,0,0],ae=[0,0,0,0,0],Wt=[0,0,0,0,0],ht=["#2c3a34","#2c3a34","#2c3a34","#2c3a34","#2c3a34"];if(y==="idle_fault"){const L=.5+.5*Math.sin(o/d*Math.PI*2);Kt="待检 · 信号失谐",Tt="#fb9873",At="#945640",Ct="STAGE III · 译码站待修复",R=V,T=0,O=1,k=L>.5?"#8b4b38":"#4b332b",P=-34+Math.sin(o/d*Math.PI*2)*2.5,Q=L>.5?"#fb9873":"#5a3428",nt="UNLINKED",Xt=.72+.2*L,U="读头驻停锁定 · 等待字符统计程序接入",Ot="#4a332b",Gt="待检",kt="#fb9873",le=g("haloRust"),Bt=.2+.25*L,bt="#7d5342",Lt="通讯站待检 · 载波未锁定",Mt=`字符卷带已装载 "aAaB\\0" · 目标 'a'`,Pt="请查看教学示意或提交代码恢复通讯",St=L>.55?"#fb9873":"#5c392d",_t=g("haloRust"),Nt=.22+.22*L,be=Math.sin(o/d*Math.PI*2)*3.5,dt[2]=1.2+.25*L}else if(y==="demo_guide"){Kt="教学示意 · 非实测",Tt="#8ee6cd",At="#8ee6cd",Ct="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const L=i(0,.65,o);for(let h=0;h<5;h++)dt[h]=v(i(.06*h,.06*h+.26,o),0,.68);if(P=l(-38,16,S(i(.05,.42,o))),Q=L>.45?"#8ee6cd":"#edcc83",nt=L>.45?"DEMO ON":"WARMUP",lt=.55*c(L),T=l(0,-14,c(i(.18,.52,o))),O=1-c(i(.28,.55,o)),k=L>.5?"#8ee6cd":"#edcc83",wt=c(i(.24,.62,o)),zt=c(i(.32,.65,o)),Dt=L>.45?"'a'":"--",Et=c(L)*120,It=L>.5?"#8ee6cd":"#edcc83",ct=L>.55?"#b9f6a1":"#edcc83",mt=L>.45?"'a'":"--",ot=L>.45?"ASCII 97":"ASCII --",_="教学步进准备就绪",St="#8ee6cd",_t=g("haloSea"),Nt=.35*L,jt=.35*L,qt=-(o*28%28),o>=.65&&o<6.4){let h=0;for(let it=0;it<5;it++)o>=G[it].start&&(h=it);const B=G[h],u=o-B.start,X=B.end-B.start;let Qt=0;for(let it=0;it<h;it++)w[it]==="match"?(Qt+=1,ht[it]="#b9f6a1",Wt[it]=.42):(w[it]==="case_diff"||w[it]==="diff")&&(ht[it]="#9d7948");const $t=h===0?V:Y[h-1],Rt=Y[h],gt=.27,Ft=.39,tt=X-.18;if(u<gt){const it=p(u/gt);R=l($t,Rt,it),rt=h*42+it*42,J=0,at=Qt,W=h*72+it*30,_="步进定位 s["+h+"]...",Jt="s["+h+"]",pt="--",yt="读取中...",st="#8ee6cd",U="教学示意：读头移动至 s["+h+"]"}else{R=Rt,rt=(h+1)*42,u<Ft?J=l(0,17,c((u-gt)/(Ft-gt))):u<tt?J=17:J=l(17,0,p((u-tt)/.18));const it=w[h],Ce=b[h],Se=m[h];if(a=u<tt?.85:l(.85,0,(u-tt)/.18),H=u>=.35&&u<tt?.88:0,re=v((u-.34)/.16,0,1),Jt="s["+h+"]",pt="'"+Ce+"'",yt=Se,it==="match"){const vt=c(i(.35,.49,u));Wt[h]=vt,ae[h]=u<tt?.85*vt:l(.85,.2,(u-tt)/.18),ht[h]="#b9f6a1",D="==",ie=Math.sin(v(i(.4,.62,u),0,1)*Math.PI)*-4,Vt=g("haloGreen"),j=.72*vt,st="#b9f6a1",U="s["+h+"]='a' == 'a' · 精确匹配，计数 +1";const A=p(i(.52,.72,u));at=Qt+A;const f=v(i(.48,.74,u),0,1);q=Math.sin(f*Math.PI)*34,$=Math.sin(f*Math.PI)*14,W=h*72+30+A*60,_="匹配触发 · 计数轮 +1"}else if(it==="case_diff"){const vt=c(i(.36,.54,u));Wt[h]=.75*vt*(u<tt?1:.3),ae[h]=u<tt?.65*vt:0,ht[h]="#edcc83",D="≠",ie=l(0,15,S(i(.38,.6,u))),Vt=g("haloGold"),j=.62*vt,st="#edcc83",U="s[1]='A'(65) ≠ 'a'(97) · 大小写不符，不计入",at=Qt,W=h*72+30,_="大小写滤除 · 计数不变"}else if(it==="diff"){const vt=c(i(.36,.54,u));Wt[h]=.65*vt*(u<tt?1:.2),ae[h]=u<tt?.55*vt:0,ht[h]="#9d7948",D="≠",ie=l(0,14,S(i(.38,.6,u))),Vt=g("haloGold"),j=.5*vt,st="#edcc83",U="s[3]='B'(66) ≠ 'a'(97) · 字符不符，不计入",at=Qt,W=h*72+30,_="非目标字符 · 计数不变"}else if(it==="null"){const vt=c(i(.35,.52,u));Wt[h]=vt,ae[h]=.85*vt,ht[h]="#8ee6cd",ce=l(0,22,S(i(.38,.6,u))),D="\\0",ie=l(0,-10,S(i(.38,.6,u))),Vt=g("haloSea"),j=.72*vt,st="#8ee6cd",U="s[4]='\\0' · 触及字符串终止符，停止循环",at=Qt,W=h*72+30,_="终止符触停 · 脱离驱动"}}}else if(o>=6.4){const h=p(i(6.4,7.05,o));R=l(Y[4],V,h),rt=210,ht[0]="#b9f6a1",ht[1]="#9d7948",ht[2]="#b9f6a1",ht[3]="#9d7948",ht[4]="#8ee6cd",Wt[0]=.65,Wt[2]=.65,Wt[4]=.85,ce=22,at=2,W=360,_="扫描收束 · 计数锁定 2",Zt=l(-28,2,S(i(6.55,6.95,o))),oe=l(-38,0,S(i(6.72,7.25,o))),Yt="stdout: 2",Jt="终止完成",pt="2",yt="匹配总数",D="✓",Vt=g("haloSea"),j=.55,st="#8ee6cd",U="教学示意完成 · 统计结果锁定为 2";const B=c(i(6.95,7.5,o));for(let u=0;u<5;u++)dt[u]=l(.68,.92,B);jt=l(.35,.82,B),Ot="#8ee6cd",Ht=g("haloSea"),Ut=.72*B,Gt="示意通过",bt="#8ee6cd",kt="#8ee6cd",le=g("haloSea"),Bt=.65*B,Lt="教学示意完成 · 输出 2",Mt="匹配: s[0]='a', s[2]='a' · 遇 s[4]='\\0' 停止",Pt="逐字符过程为教学示意 · 不发放正式奖励"}}else if(y==="compile_error"){Kt="冷态锁止 · 编译失败",Tt="#fb9873",At="#fb9873",Ct="STAGE III · 编译未通过（冷态锁定）",R=V,T=0,O=1,k="#58352b",wt=0,zt=0;const L=i(0,.22,o),h=i(.22,.45,o),B=o>.2&&o<.42?Math.sin((o-.2)*68)*(1-(o-.2)/.22)*3:0;if(P=-38+c(L)*9-c(h)*9+B,Q="#5e3328",nt="LOCKED",pe=v(i(.22,.4,o),0,1),fe=l(-40,0,S(i(.26,.78,o))),at=4,ne=.85,st="#fb9873",U="编译拒签 · 接收与译码主机保持冷态",_="冷态锁止 · 0 RPM",o>=.72){const u=c(i(.72,1.15,o));dt[2]=1.85*u,Ot="#fb9873",Ht=g("haloRust"),Ut=.65*u,Gt="拒签",bt="#fb9873",kt="#fb9873",le=g("haloRust"),Bt=.68*u,Lt="冷态锁止 · 编译失败",Mt="载波继电器未接通 · 未执行代码",Pt="请先修正语法或声明错误后再运行",St="#6b382a"}}else if(y==="runtime_error"){Kt="运行抱闸 · 中途冻结",Tt="#fb9873",At="#fb9873",Ct="STAGE III · 运行时机械抱闸";const L=c(i(0,.6,o));for(let h=0;h<5;h++)dt[h]=o<1.75?.55*L:.12;if(P=o<1.75?l(-38,16,L):l(16,-24,c(i(1.75,2.15,o))),Q=o<1.75?"#8ee6cd":"#fb9873",nt=o<1.75?"RUNNING":"TRIPPED",lt=o<1.75?.45*L:.1,T=l(0,-14,c(i(.15,.5,o))),O=1-c(i(.25,.5,o)),wt=o<1.75?c(i(.3,.65,o)):.2,Dt=o>=.45?"'a'":"--",Et=c(i(.35,.9,o))*95,It=o<1.75?"#8ee6cd":"#fb9873",ct=o<1.75?"#8ee6cd":"#fb9873",mt=o>=.45?"'a'":"--",ot=o>=.45?"ASCII 97":"ASCII --",o>=.65&&o<1.75){const h=p((o-.65)/1.1);R=l(V,216,h),rt=h*110,W=h*165,k="#edcc83",st="#edcc83",U="字符卷带扫描推进中…",_="扫描传动中…",Xt=.45}else if(o>=1.75){const h=o-1.75;R=216+(h<.3?Math.sin(h*48)*(1-h/.3)*3.8:0),rt=110,W=165,k="#fb9873",we=c(i(1.75,1.96,o)),ye=o<2.38?v(1-(o-1.75)/.63,0,1):0,me=c(i(1.95,2.38,o)),at=4,Zt=2,ne=.92,_="紧急抱闸 · 机构锁死",dt[1]=1.95,dt[3]=1.95,st="#fb9873",U="传动紧急抱闸 · 禁止输出有效结果";const u=c(i(2,2.5,o));Ot="#fb9873",Ht=g("haloRust"),Ut=.68*u,Gt="中断",bt="#fb9873",kt="#fb9873",le=g("haloRust"),Bt=.7*u,Lt="运行中断 · 机械抱闸冻结",Mt="计数器冻结 (--) · 无有效输出",Pt="未定位具体源码行，请检查边界与运行安全",St="#fb9873",_t=g("haloRust"),Nt=.45*u}}else if(y==="public_mismatch_1"||y==="public_mismatch_2"){const L=y==="public_mismatch_1",h=L?3:1;Kt=L?"公开差异 · 偏多(3)":"公开差异 · 偏少(1)",Tt="#fb9873",At="#fb9873",Ct="STAGE III · 公开输出差异（非源码归因）";const B=c(i(0,.75,o));for(let u=0;u<5;u++)dt[u]=.5*B;if(P=l(-38,16,B),Q="#8ee6cd",nt="ACTIVE",lt=.45*B,T=l(0,-14,B),O=1-B,wt=c(i(.22,.75,o)),zt=c(i(.3,.75,o)),Dt=B>.4?"'a'":"--",Et=B*120,It="#8ee6cd",ct="#8ee6cd",mt=B>.4?"2":"--",ot=B>.4?"公开期望":"ASCII --",o>=.75&&o<2.25){const u=(o-.75)/1.5,X=u<.5?p(u*2):p((1-u)*2);R=l(V,Y[4],X),rt=u*180,W=u*240,k="#edcc83",Jt="公开样例",pt="...",yt="汇总核验",st="#edcc83",U="正在核验公开样例输出结果…",_="汇总核验运行中",at=l(0,h,p(i(1.15,2.2,o))),Xt=.4}else if(o>=2.25){R=V,rt=180,W=240,at=h,Zt=l(-28,2,S(i(2.25,2.65,o))),oe=l(-38,0,S(i(2.42,3,o))),Yt="stdout: "+h;const u=c(i(2.7,3.35,o));dt[2]=1.95*u,dt[4]=1.95*u,Xt=.92,Jt="实测输出",pt=String(h),yt=L?"结果偏多":"结果偏少",mt="2",ot="公开期望",D="≠",ie=L?-13:13,Vt=g("haloRust"),j=.68*u,st="#fb9873",U=L?"公开输出差异：实测 3 ≠ 期望 2（计数偏多）":"公开输出差异：实测 1 ≠ 期望 2（计数偏少）",_="核验不符 · 载波失谐",Ot="#fb9873",Ht=g("haloRust"),Ut=.72*u,Gt="差异",bt="#fb9873",kt="#fb9873",le=g("haloRust"),Bt=.72*u,Lt=L?"公开验收未通过 · 计数偏多":"公开验收未通过 · 计数偏少",Mt="期望输出: 2  |  预览实测: "+h,Pt="仅反映公开输出差异，不推断具体源码行",St="#fb9873",_t=g("haloRust"),Nt=.42*u}}else if(y==="hidden_fail"){Kt="公开通过 · 隐藏密封",Tt="#edcc83",At="#edcc83",Ct="STAGE III · 隐藏区已密封（离线模拟预览）";const L=c(i(0,1.35,o));for(let h=0;h<3;h++)dt[h]=.85*L;if(P=l(-38,16,c(i(0,.45,o))),Q="#b9f6a1",nt="PUB PASS",lt=.55*L,T=l(0,-14,c(i(0,.42,o))),O=1-c(i(.1,.42,o)),wt=c(i(.15,.62,o)),zt=c(i(.22,.65,o)),Dt="'a'",Et=L*140,It="#b9f6a1",ct="#b9f6a1",mt="2",ot="公开期望",o<1.45){const h=o<.725?p(o/.725):p((1.45-o)/.725);R=l(V,Y[3],h),rt=o/1.45*160,W=o/1.45*220}else R=V,rt=160,W=220;if(at=l(0,2,p(i(.5,1.4,o))),Zt=l(-28,2,S(i(1.38,1.72,o))),oe=l(-38,0,S(i(1.18,1.62,o))),Yt="stdout: 2",jt=.65,o>=1.42&&(Ot="#b9f6a1",Ht=g("haloGreen"),Ut=.85,Gt="公开通过",bt="#b9f6a1",kt="#b9f6a1",le=g("haloGreen"),Bt=.6,Lt="公开首例通过 · 进入隐藏区",Mt="public-01 (aAaB a → 2) 已核验通过",Pt="即将降下隐藏测例密封隔板"),Jt="公开首例",pt="2",yt="已通过",D="==",Vt=g("haloGreen"),j=.55,st="#b9f6a1",U="公开首例已通过 · 正在切换隐藏测例密封区",_="公开首例通过 · 进入密封验收",o>=1.8){const h=p(i(1.8,3.2,o)),B=o>3.2&&o<3.48?-Math.sin(i(3.2,3.48,o)*Math.PI)*3.5:0;se=l(-184,0,h)+B,dt[3]=1.9*c(i(2.95,3.7,o)),dt[4]=1.9*c(i(3.1,3.85,o)),o>=3.2&&(st="#edcc83",U="公开通过 · 隐藏测例未全过（隔板密封）",_="密封隔板闭合 · 隐藏细节屏蔽",St="#edcc83",_t=g("haloGold"),Nt=.45)}}else if(y==="passed"){Kt="验收通过 · 通讯恢复",Tt="#b9f6a1",At="#b9f6a1",Ct="STAGE III · 全量契约核验通过";const L=c(i(0,.75,o));if(P=l(-38,16,S(i(.05,.55,o))),Q="#b9f6a1",nt="ONLINE",lt=.65*L,T=l(0,-14,L),O=1-L,wt=c(i(.18,.7,o)),zt=c(i(.24,.75,o)),Dt=L>.35?"'a'":"--",Et=L*180,It="#b9f6a1",ct="#b9f6a1",k="#b9f6a1",mt=L>.35?"'a'":"--",ot=L>.35?"ASCII 97":"ASCII --",o>=.75&&o<2.2){const h=(o-.75)/1.45,B=h<.5?p(h*2):p((1-h)*2);R=l(V,Y[4],B),rt=h*220,W=h*360,re=h*2%1,Jt="公开样例",pt="校验",yt="信号对齐",st="#8ee6cd",U="正在核验字符统计输出与载波相位…",_="校准运行 · 相位同步",at=l(0,2,p(i(1.05,2.15,o)));for(let u=0;u<5;u++)dt[u]=.35*L;jt=.45,qt=-(o*36%28)}else if(o>=2.2){R=V,rt=220,W=360,at=2,Zt=l(-28,2,S(i(2.2,2.62,o))),oe=l(-38,0,S(i(2.4,3.05,o))),Yt="stdout: 2";const h=c(i(2.55,3.25,o));ht[0]="#b9f6a1",ht[1]="#9d7948",ht[2]="#b9f6a1",ht[3]="#9d7948",ht[4]="#8ee6cd",Wt[0]=.85*h,Wt[2]=.85*h,Wt[4]=.9*h,ae[0]=.45*h,ae[2]=.45*h,ae[4]=.45*h,ce=22*h,Jt="核验通过",pt="2",yt="精确计数",mt="2",ot="公开期望",D="✓",Vt=g("haloGreen"),j=.78*h,st="#b9f6a1",U="输出确认: 2 · 载波解调通道完全恢复",_="通讯锁定 · 载波稳定";for(let u=0;u<5;u++){const X=3.1+u*.24;dt[u]=v(i(X,X+.36,o),0,1)}const B=c(i(3.15,4.15,o));jt=l(.45,1,B),qt=-(o*42%28),Ot="#b9f6a1",Ht=g("haloGreen"),Ut=.92*B,Gt="通过",bt="#b9f6a1",kt="#b9f6a1",le=g("haloGreen"),Bt=.92*B,Lt="通讯恢复 · 验收通过",Mt="公开样例输出: 2（区分大小写核验通过）",Pt="浮空城黄铜通讯塔已恢复正常载波广播",St="#b9f6a1",_t=g("haloGreen"),Nt=.92*B,te=.88*B,ge=i(3.2,5.2,o),be=Math.sin(ge*Math.PI)*6}else for(let h=0;h<5;h++)dt[h]=.25*L}if(n(e.towerBeacon,"fill",St),n(e.towerBeaconHalo,"fill",_t),n(e.towerBeaconHalo,"opacity",Nt.toFixed(3)),n(e.towerDish,"transform","translate(0,20) rotate("+be.toFixed(2)+")"),n(e.towerWaves,"opacity",te.toFixed(3)),te>.01){const L=12+ge*42%42,h=12+(ge*42+14)%42,B=12+(ge*42+28)%42;n(e.towerWave1,"r",L.toFixed(1)),n(e.towerWave2,"r",h.toFixed(1)),n(e.towerWave3,"r",B.toFixed(1))}for(let L=0;L<5;L++){const h=dt[L];if(h<=.01)n(e.tlamps[L],"fill","#2c3a34"),n(e.tlampGlows[L],"opacity","0");else if(h>1.01){const B=v(h-1,0,1);n(e.tlamps[L],"fill","#fb9873"),n(e.tlampGlows[L],"fill",g("haloRust")),n(e.tlampGlows[L],"opacity",(.68*B).toFixed(3))}else n(e.tlamps[L],"fill",h>.78?"#b9f6a1":"#8ee6cd"),n(e.tlampGlows[L],"fill",g("haloGreen")),n(e.tlampGlows[L],"opacity",(.82*h).toFixed(3))}n(e.coilHalo,"opacity",lt.toFixed(3)),n(e.relayKnife,"transform","rotate("+P.toFixed(2)+")"),n(e.relayLed,"fill",Q),s(e.relayStatusTxt,nt);const ke=-((R-V)%12);n(e.leadscrewThreads,"transform","translate("+ke.toFixed(2)+",0)"),n(e.reelLeft,"transform","translate(66,336) rotate("+rt.toFixed(1)+")"),n(e.reelRight,"transform","translate(404,336) rotate("+(rt*1.25).toFixed(1)+")");for(let L=0;L<5;L++)n(e.slotHalos[L],"opacity",ae[L].toFixed(3)),n(e.slotOutlines[L],"opacity",Wt[L].toFixed(3)),n(e.slotDots[L],"fill",ht[L]);n(e.nullTripLatch,"transform","translate(0,-44) rotate("+ce.toFixed(1)+")"),n(e.readHeadCarriage,"transform","translate("+R.toFixed(2)+",240)"),n(e.readProbe,"transform","translate(0,"+J.toFixed(2)+")"),n(e.scanCone,"opacity",a.toFixed(3)),n(e.probeSpark,"opacity",H.toFixed(3)),n(e.carriageLed,"fill",k),n(e.headLockPin,"transform","translate(0,"+T.toFixed(2)+")"),n(e.headLockPin,"opacity",O.toFixed(3)),n(e.tapeBrake,"opacity",we.toFixed(3)),n(e.brakeSparks,"opacity",ye.toFixed(3));const ee=wt>.5?"#8ee6cd":y==="compile_error"?"#fb9873":"#2c3a34";n(e.zoneAPortLed,"fill",ee),n(e.zoneBPortLed,"fill",ee),n(e.busAbCore,"stroke",wt>.4?"#8ee6cd":"#354840"),n(e.busBcCore,"stroke",zt>.4?"#8ee6cd":"#354840"),re>=0&&re<=1?(n(e.busAbPulse,"cx",l(444,460,re).toFixed(2)),n(e.busAbPulse,"opacity","0.95")):n(e.busAbPulse,"opacity","0"),s(e.hostModeText,Kt),n(e.hostModeText,"fill",Tt),n(e.hostModeBg,"stroke",At),s(e.targetDrumVal,Dt),n(e.targetGear,"transform","translate(106,38) rotate("+Et.toFixed(1)+")"),n(e.targetLed,"fill",It),n(e.caseLockKnob,"cx",String(xe)),n(e.caseLed,"fill",ct),s(e.cmpIdxLabel,Jt),s(e.cmpCharVal,pt),s(e.cmpCharAsc,yt),s(e.cmpTargetVal,mt),s(e.cmpTargetAsc,ot),s(e.cmpOpText,D),n(e.cmpRocker,"transform","rotate("+ie.toFixed(2)+")"),n(e.cmpHalo,"fill",Vt),n(e.cmpHalo,"opacity",j.toFixed(3)),n(e.cmpResLed,"fill",st),s(e.cmpResText,U),s(e.driveRpmText,_),n(e.driveGearA,"transform","translate(56,37) rotate("+W.toFixed(1)+")"),n(e.driveGearB,"transform","translate(102,37) rotate("+(-W*1.25).toFixed(1)+")"),n(e.triggerCam,"transform","translate(232,37) rotate("+q.toFixed(1)+")"),n(e.triggerRod,"transform","translate("+$.toFixed(2)+",0)"),n(e.compileLockOverlay,"opacity",pe.toFixed(3)),n(e.compileBoltBar,"transform","translate(0,"+fe.toFixed(2)+")"),n(e.runtimeBrakeOverlay,"opacity",me.toFixed(3));const de=-at*74;n(e.counterDrum,"transform","translate(0,"+de.toFixed(2)+")"),n(e.counterLockPawl,"transform","translate(974,162) rotate("+Zt.toFixed(1)+")"),n(e.pubLamp,"fill",Ot),n(e.pubLampHalo,"fill",Ht),n(e.pubLampHalo,"opacity",Ut.toFixed(3)),s(e.pubLampLabel,Gt),n(e.waveFault,"opacity",Xt.toFixed(3)),n(e.waveClean,"opacity",jt.toFixed(3)),n(e.waveClean,"transform","translate("+(-858+qt).toFixed(2)+",-246)"),n(e.waveFlat,"opacity",ne.toFixed(3)),n(e.outputSlip,"transform","translate(0,"+oe.toFixed(2)+")"),s(e.outputSlipText,Yt),n(e.acceptCardBg,"stroke",bt),n(e.acceptLed,"fill",kt),n(e.acceptHalo,"fill",le),n(e.acceptHalo,"opacity",Bt.toFixed(3)),s(e.acceptTitle,Lt),s(e.acceptLine1,Mt),s(e.acceptLine2,Pt),n(e.hiddenSealShutter,"transform","translate(0,"+se.toFixed(2)+")");const he=Number.isFinite(K.passed)?K.passed:1,Le=Number.isFinite(K.total)?K.total:8;s(e.sealedCountText,he+" / "+Le),s(e.benchRightNote,Ct)}const et=y=>y==="sample_pass"?"passed":y==="public_difference"?"public_mismatch_2":N[y]?y:"idle_fault";return{duration(y){const I=et(y);return N[I]?.duration??2.6},draw(y,I,C){const d=et(C.state);if(C.count&&C.count.includes("/")){const o=C.count.split("/").map(R=>Number(R.trim()));Number.isFinite(o[0])&&Number.isFinite(o[1])&&(K={...K,passed:o[0],total:o[1]})}if(xt(d,y),C.state==="sample_pass"&&s(e.pubLampLabel,"样例通过"),(C.state==="public_mismatch_1"||C.state==="public_mismatch_2"||C.state==="public_difference")&&C.publicOutput&&y>=Math.min(2.4,I*.6)){const o=C.publicOutput.actual.trim()||"(空)";s(e.acceptLine1,"实测: "+o+" | 期望: "+C.publicOutput.expected.trim())}}}}function De({get:F,paint:g}){const v=(d,o,R)=>d<o?o:d>R?R:d,l=(d,o,R)=>d+(o-d)*R,i=(d,o,R)=>o===d?1:v((R-d)/(o-d),0,1),c=d=>1-Math.pow(1-v(d,0,1),3),p=d=>{const o=v(d,0,1);return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2},S=d=>{const o=v(d,0,1),R=1.35;return 1+(R+1)*Math.pow(o-1,3)+R*Math.pow(o-1,2)},r=d=>F(d),e={stageContainer:r("stageContainer"),obscuredVeil:r("obscuredVeil"),playbackBadge:r("playbackBadge"),scrubber:r("scrubber"),timeReadout:r("timeReadout"),btnPlayPause:r("btnPlayPause"),btnStepBack:r("btnStepBack"),btnStepFwd:r("btnStepFwd"),btnReplay:r("btnReplay"),btnEnd:r("btnEnd"),btnObscured:r("btnObscured"),telState:r("telState"),telRaf:r("telRaf"),telSpeed:r("telSpeed"),telVis:r("telVis"),telIo:r("telIo"),telObs:r("telObs"),towerLinkArc:r("tower-link-arc"),towerWaves:r("tower-waves"),towerWave1:r("tower-wave-1"),towerWave2:r("tower-wave-2"),towerWave3:r("tower-wave-3"),towerBeaconL:r("tower-beacon-l"),towerBeaconR:r("tower-beacon-r"),towerBeaconLHalo:r("tower-beacon-l-halo"),towerBeaconRHalo:r("tower-beacon-r-halo"),tlamps:[0,1,2,3,4].map(d=>r("tlamp-"+d)),tlampGlows:[0,1,2,3,4].map(d=>r("tlamp-glow-"+d)),indexReadoutTop:r("index-readout-top"),hostModeBg:r("host-mode-bg"),hostModeText:r("host-mode-text"),screwThreadsL:r("screw-threads-l"),screwThreadsR:r("screw-threads-r"),reelLeft:r("reel-left"),reelRight:r("reel-right"),lenBracket:r("len-bracket"),slotChars:[0,1,2,3,4].map(d=>r("slot-char-"+d)),slotHalos:[0,1,2,3,4].map(d=>r("slot-halo-"+d)),slotOutlines:[0,1,2,3,4].map(d=>r("slot-outline-"+d)),slotDots:[0,1,2,3,4].map(d=>r("slot-dot-"+d)),slotNullHalo:r("slot-null-halo"),clawL:r("claw-l"),clawLStem:r("claw-l-stem"),clawLJawA:r("claw-l-jaw-a"),clawLJawB:r("claw-l-jaw-b"),clawLLabel:r("claw-l-label"),clawLLed:r("claw-l-led"),lockPinL:r("lock-pin-l"),clawR:r("claw-r"),clawRStem:r("claw-r-stem"),clawRJawA:r("claw-r-jaw-a"),clawRJawB:r("claw-r-jaw-b"),clawRLabel:r("claw-r-label"),clawRLed:r("claw-r-led"),lockPinR:r("lock-pin-r"),rewindBrake:r("rewind-brake"),brakeSparks:r("brake-sparks"),transferRailL:r("transfer-rail-l"),transferRailR:r("transfer-rail-r"),swapRoundTag:r("swap-round-tag"),swapDescTag:r("swap-desc-tag"),swapHalo:r("swap-halo"),swapTurntable:r("swap-turntable"),tmpCapText:r("tmp-cap-text"),swapLed:r("swap-led"),swapStatusLine1:r("swap-status-line1"),swapStatusLine2:r("swap-status-line2"),carrierL:r("carrier-l"),carrierLChar:r("carrier-l-char"),carrierLTag:r("carrier-l-tag"),carrierR:r("carrier-r"),carrierRChar:r("carrier-r-char"),carrierRTag:r("carrier-r-tag"),outTapeSub:r("out-tape-sub"),outBoxes:[0,1,2,3,4].map(d=>r("out-box-"+d)),outChars:[0,1,2,3,4].map(d=>r("out-char-"+d)),relayKnife:r("relay-knife"),relayLed:r("relay-led"),relayStatusTxt:r("relay-status-txt"),driveGearA:r("drive-gear-a"),driveGearB:r("drive-gear-b"),driveRpmText:r("drive-rpm-text"),compileLockOverlay:r("compile-lock-overlay"),compileBoltBar:r("compile-bolt-bar"),runtimeBrakeOverlay:r("runtime-brake-overlay"),pubActualLine:r("pub-actual-line"),pubLamp:r("pub-lamp"),pubLampHalo:r("pub-lamp-halo"),pubLampLabel:r("pub-lamp-label"),waveFault:r("wave-fault"),waveClean:r("wave-clean"),waveFlat:r("wave-flat"),outputSlip:r("output-slip"),outputSlipText:r("output-slip-text"),acceptCardBg:r("accept-card-bg"),acceptHalo:r("accept-halo"),acceptLed:r("accept-led"),acceptTitle:r("accept-title"),acceptLine1:r("accept-line1"),acceptLine2:r("accept-line2"),hiddenSealShutter:r("hidden-seal-shutter"),sealedCountText:r("sealed-count-text"),benchLeftNote:r("bench-left-note"),benchRightNote:r("bench-right-note")},Z=new Map;function s(d,o){d&&Z.get(d)!==o&&(Z.set(d,o),d.textContent=o)}const t=new Map;function n(d,o,R){if(!d)return;const J=d.id+"|"+o;t.get(J)!==R&&(t.set(J,R),d.setAttribute(o,R))}const V=96,Y=708,b=[158,250,342,434,526],m=342,w=312,G=40,N=["T","O","B","O","R"],K={public:{word:["R","O","B","O","T"],rev:["T","O","B","O","R"],label:"ROBOT",revLabel:"TOBOR",isAsym:!1},asym:{word:["P","U","L","S","E"],rev:["E","S","L","U","P"],label:"PULSE",revLabel:"ESLUP",isAsym:!0}};let xt="public";const et={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let y={levelId:"E-A5-02",passed:1,total:8};function I(d,o){const J=(et[d]||et.demo_guide).duration,a=v(o,0,J),H=d==="demo_guide"&&K[xt]||K.public,T=H.word,O=H.rev;let k=V,P=Y,Q=0,nt=0,lt=16,rt=16,wt="l=0",re="r=4",zt="#2c3a34",Dt="#2c3a34",Et=0,It=1,ct=0,xe=.25,Jt=0,pt=-38,yt="#2c3a34",mt="STANDBY",ot=0,D="待机 · 0 RPM",ie=.25,j=0,Vt=0,st=g("haloGreen"),U="WAIT",W="等待交换指令",q="#2c3a34",$="双端下标交换待命",_="while (l < r) swap",ce="tmp",at=0,Zt=b[0],Ot=225,Ht=T[0],Ut="s[0]",Gt=0,Xt=b[4],jt=225,ne=T[4],qt="s[4]",oe="n = 5  |  l = 0,  r = 4  (s[l] ↔ s[r])",Yt="待检状态",bt="#8ee6cd",kt="#635943",le="stdout 序列",Bt="输出: -----",Lt="#2a3832",Mt=g("haloGreen"),Pt=0,se="待检",pe=0,fe=0,me=0,we=0,ye=-38,Kt="TOBOR",Tt="#635943",At="#2a3832",Ct=g("haloGreen"),St=0,_t="倒带机待检",Nt="期望输出: TOBOR (ROBOT 逆向反转)",te="不限反转算法 · 验收正确输出即通过",ge=-184,be=0,dt=-40,ae=0,Wt=0,ht=0,ke="#4c625b",ee="#4a5a54",de=g("haloGreen"),he=0,Le=0,L=0,h='STAGE I · 原始字符卷带 s[85] = "'+H.label+'\\0"',B="STAGE III · 逆向输出与通讯恢复";const u=[0,0,0,0,0],X=T.slice(),Qt=[0,0,0,0,0],$t=[0,0,0,0,0],Rt=["#2c3a34","#2c3a34","#2c3a34","#2c3a34","#2c3a34"],gt=["-","-","-","-","-"],Ft=["#687570","#687570","#687570","#687570","#687570"],tt=["#534a39","#534a39","#534a39","#534a39","#534a39"];if(d==="idle_fault"){const A=.5+.5*Math.sin(a/J*Math.PI*2);Yt="待检 · 倒带未接入",bt="#fb9873",kt="#945640",B="STAGE III · 逆向通道待修复",Et=0,It=1,pt=-34+Math.sin(a/J*Math.PI*2)*2.5,yt=A>.5?"#fb9873":"#5a3428",mt="UNLINKED",zt=A>.5?"#8b4b38":"#4b332b",Dt=A>.5?"#8b4b38":"#4b332b",pe=.72+.2*A,Lt="#4a332b",se="待检",Tt="#7d5342",At="#fb9873",Ct=g("haloRust"),St=.2+.25*A,_t="倒带机待检 · 相位倒置",Nt='原始卷带已装载 "ROBOT\\0" (n=5)',te="请查看下标交换示意或提交代码恢复",ee=A>.55?"#fb9873":"#5c392d",de=g("haloRust"),he=.22+.22*A,u[2]=1.2+.25*A}else if(d==="demo_guide"){Yt=H.isAsym?"非对称教学示意 · 非公开样例":"教学示意 · 仅用下标 (非实测)",bt="#8ee6cd",kt="#8ee6cd",B=H.isAsym?"STAGE III · 非对称教学示意（不替代公开样例）":"STAGE III · 教学示意（非实测轨迹 · 不发奖励）",le=H.isAsym?"非对称示意":"教学示意序列";const A=i(0,.7,a);for(let f=0;f<5;f++)u[f]=v(i(.06*f,.06*f+.26,a),0,.68);if(pt=l(-38,16,S(i(.05,.42,a))),yt=A>.45?"#8ee6cd":"#edcc83",mt=A>.45?"DEMO ON":"WARMUP",Et=l(0,-14,c(i(.18,.52,a))),It=1-c(i(.28,.55,a)),xe=l(.25,.95,c(i(.22,.65,a))),Jt=a<.75?.75*c(i(.35,.65,a)):.25,zt="#8ee6cd",Dt="#edcc83",ee="#8ee6cd",de=g("haloSea"),he=.35*A,ke="#8ee6cd",fe=.35*A,we=-(a*28%28),a<.7)D="测长扫描 s[0..4] → n = 5",U="LEN n=5",W="定位 r = n - 1 = 4",$="遇 '\\0' 测得长度 n = 5",_="初始化下标 l = 0, r = 4";else if(a>=.7&&a<2.9){const f=a-.7;if(oe="第 1 轮  |  l = 0,  r = 4  (s[0]='"+T[0]+"' ↔ s[4]='"+T[4]+"')",wt="l=0",re="r=4",U="ROUND 1",W="s[0] ↔ s[4]",ie=.92,ot=i(.7,2.9,a)*180,ct=i(.7,2.9,a)*90,f<.48){const x=p(f/.48);k=l(V,b[0],x),P=l(Y,b[4],x),$="双爪定位至 l=0 与 r=4",_="准备夹取 '"+T[0]+"' 与 '"+T[4]+"'",q="#8ee6cd",D="双向丝杠进给 l=0, r=4"}else if(f<.8){const x=c((f-.48)/.32);k=b[0],P=b[4],Q=l(0,14,x),nt=l(0,14,x),lt=l(16,2,x),rt=l(16,2,x),$t[0]=x,$t[4]=x,Qt[0]=.7*x,Qt[4]=.7*x,$="夹取 s[0]='"+T[0]+"' 与 s[4]='"+T[4]+"'",_="tmp = s[0] 准备送入交换舱",q="#edcc83",D="夹爪锁紧首尾字符"}else if(f<1.22){const x=p((f-.8)/.42);k=b[0],P=b[4],Q=l(14,4,x),nt=l(14,4,x),lt=2,rt=2,X[0]="",X[4]="",at=1,Gt=1,Ht=T[0],ne=T[4],Ut="s[0]",qt="s[4]",Zt=l(b[0],m-G,x),Ot=l(225,w,x),Xt=l(b[4],m+G,x),jt=l(225,w,x),ce=T[0],$="字符送入 tmp 交换转盘",_="tmp='"+T[0]+"', 待互换 '"+T[4]+"'",q="#edcc83",D="字符传送至交换舱"}else if(f<1.5){const x=p((f-1.22)/.28),E=x*Math.PI;k=b[0],P=b[4],X[0]="",X[4]="",j=x*180,Vt=.82*Math.sin(x*Math.PI),st=g("haloGreen"),at=1,Gt=1,Ht=T[0],ne=T[4],Ut="s[0]→4",qt="s[4]→0",Zt=m-Math.cos(E)*G,Ot=w-Math.sin(E)*26,Xt=m+Math.cos(E)*G,jt=w+Math.sin(E)*26,ce=T[0],$="280ms 转盘互换: '"+T[0]+"' ↔ '"+T[4]+"'",_="s[0] = s[4];  s[4] = tmp;",q="#b9f6a1",D="转盘 180° 交换 (280ms)"}else if(f<1.92){const x=p((f-1.5)/.42);k=b[0],P=b[4],j=180,X[0]="",X[4]="",at=1,Gt=1,Ht=T[0],ne=T[4],Ut="→s[4]",qt="→s[0]",Zt=l(m+G,b[4],x),Ot=l(w,225,x),Xt=l(m-G,b[0],x),jt=l(w,225,x),$="回位落槽: '"+T[4]+"'→s[0], '"+T[0]+"'→s[4]",_="第一轮交换写入完成",q="#b9f6a1",D="逆向写回首尾槽位"}else{const x=c((f-1.92)/.28);k=b[0],P=b[4],Q=l(8,0,x),nt=l(8,0,x),lt=l(2,16,x),rt=l(2,16,x),j=180,X[0]=O[0],X[4]=O[4],Rt[0]="#b9f6a1",Rt[4]="#b9f6a1",$t[0]=.85,$t[4]=.85,gt[0]=O[0],gt[4]=O[4],Ft[0]="#b9f6a1",Ft[4]="#b9f6a1",tt[0]="#b9f6a1",tt[4]="#b9f6a1",$="第 1 轮完成: s[0]='"+O[0]+"', s[4]='"+O[4]+"'",_="下标内收: l++ (→1), r-- (→3)",q="#b9f6a1",D="首尾锁定 · 准备内收"}}else if(a>=2.9&&a<5.1){const f=a-2.9;if(X[0]=O[0],X[4]=O[4],Rt[0]="#b9f6a1",Rt[4]="#b9f6a1",gt[0]=O[0],gt[4]=O[4],Ft[0]="#b9f6a1",Ft[4]="#b9f6a1",tt[0]="#b9f6a1",tt[4]="#b9f6a1",oe="第 2 轮  |  l = 1,  r = 3  (s[1]='"+T[1]+"' ↔ s[3]='"+T[3]+"')",wt="l=1",re="r=3",U="ROUND 2",W="s[1] ↔ s[3]",ie=.92,ot=180+i(2.9,5.1,a)*180,ct=90+i(2.9,5.1,a)*90,f<.45){const x=p(f/.45);k=l(b[0],b[1],x),P=l(b[4],b[3],x),j=180,$="双爪向内步进至 l=1 与 r=3",_=T[1]===T[3]?"两侧均为 'O'，仍按规则完整交换":"准备互换 '"+T[1]+"' 与 '"+T[3]+"'",q="#8ee6cd",D="双向丝杠步进 l=1, r=3"}else if(f<.78){const x=c((f-.45)/.33);k=b[1],P=b[3],Q=l(0,14,x),nt=l(0,14,x),lt=l(16,2,x),rt=l(16,2,x),j=180,$t[1]=x,$t[3]=x,Qt[1]=.7*x,Qt[3]=.7*x,$="夹取 s[1]='"+T[1]+"' 与 s[3]='"+T[3]+"'",_="tmp = s[1] 准备进入交换舱",q="#edcc83",D="夹爪锁紧次外层字符"}else if(f<1.2){const x=p((f-.78)/.42);k=b[1],P=b[3],Q=l(14,4,x),nt=l(14,4,x),lt=2,rt=2,j=180,X[1]="",X[3]="",at=1,Gt=1,Ht=T[1],ne=T[3],Ut="s[1]",qt="s[3]",Zt=l(b[1],m-G,x),Ot=l(225,w,x),Xt=l(b[3],m+G,x),jt=l(225,w,x),ce=T[1],$="次外层字符送入交换转盘",_="tmp='"+T[1]+"' (青标 s[1] / 金标 s[3])",q="#edcc83",D="字符传送至交换舱"}else if(f<1.48){const x=p((f-1.2)/.28),E=x*Math.PI;k=b[1],P=b[3],X[1]="",X[3]="",j=180+x*180,Vt=.85*Math.sin(x*Math.PI),st=g("haloGreen"),at=1,Gt=1,Ht=T[1],ne=T[3],Ut="s[1]→3",qt="s[3]→1",Zt=m-Math.cos(E)*G,Ot=w-Math.sin(E)*26,Xt=m+Math.cos(E)*G,jt=w+Math.sin(E)*26,ce=T[1],$="280ms 转盘互换: '"+T[1]+"' ↔ '"+T[3]+"'",_="s[1] = s[3];  s[3] = tmp;",q="#b9f6a1",D="转盘 180° 交换 (280ms)"}else if(f<1.9){const x=p((f-1.48)/.42);k=b[1],P=b[3],j=360,X[1]="",X[3]="",at=1,Gt=1,Ht=T[1],ne=T[3],Ut="→s[3]",qt="→s[1]",Zt=l(m+G,b[3],x),Ot=l(w,225,x),Xt=l(m-G,b[1],x),jt=l(w,225,x),$="回位落槽: '"+T[3]+"'→s[1], '"+T[1]+"'→s[3]",_=T[1]===T[3]?"两侧 'O' 完成互换并回槽":"第二轮非对称字符交换完成",q="#b9f6a1",D="写回 s[1] 与 s[3]"}else{const x=c((f-1.9)/.3);k=b[1],P=b[3],Q=l(8,0,x),nt=l(8,0,x),lt=l(2,16,x),rt=l(2,16,x),j=360,X[1]=O[1],X[3]=O[3],Rt[1]="#b9f6a1",Rt[3]="#b9f6a1",$t[1]=.85,$t[3]=.85,gt[1]=O[1],gt[3]=O[3],Ft[1]="#b9f6a1",Ft[3]="#b9f6a1",tt[1]="#b9f6a1",tt[3]="#b9f6a1",$="第 2 轮完成: s[1]='"+O[1]+"', s[3]='"+O[3]+"'",_="下标内收: l++ (→2), r-- (→2)",q="#b9f6a1",D="次外层锁定 · 会合中央"}}else if(a>=5.1&&a<6.5){const f=a-5.1;for(let M=0;M<5;M++)X[M]=O[M];Rt[0]="#b9f6a1",Rt[1]="#b9f6a1",Rt[3]="#b9f6a1",Rt[4]="#b9f6a1";for(const M of[0,1,3,4])gt[M]=O[M],Ft[M]="#b9f6a1",tt[M]="#b9f6a1";const x=p(i(0,.5,f));k=l(b[1],b[2]-24,x),P=l(b[3],b[2]+24,x),wt="l=2",re="r=2",j=360,ot=360,ct=180;const E=c(i(.45,.95,f));$t[2]=E,Qt[2]=.88*E,Rt[2]="#8ee6cd",gt[2]=O[2],Ft[2]="#8ee6cd",tt[2]="#8ee6cd",oe="循环终止  |  l = 2,  r = 2  (l < r 不成立 · 中央原位)",U="STOP l==r",W="中央 '"+O[2]+"' 不动",q="#8ee6cd",$="中央字符 s[2]='"+O[2]+"' 保持原位",_="l == r 循环结束 · 反转完成",D="中央会合 · 交换停机"}else{const f=p(i(6.5,7.2,a));k=l(b[2]-24,V,f),P=l(b[2]+24,Y,f),wt="l=2",re="r=2",j=360,ot=360,ct=180;for(let E=0;E<5;E++)X[E]=O[E],Rt[E]=E===2?"#8ee6cd":"#b9f6a1",$t[E]=.55,gt[E]=O[E],Ft[E]="#b9f6a1",tt[E]="#b9f6a1";ye=l(-38,0,S(i(6.72,7.3,a))),Kt=H.revLabel,oe="教学完成  |  "+H.label+" → "+H.revLabel+" (仅用下标)",U="DONE",W=H.label+"→"+H.revLabel,q="#8ee6cd",$="双端下标交换示意完成",_="输出序列: "+H.revLabel+" (不限算法)",D="双爪归位 · 示意完成";const x=c(i(7,7.85,a));for(let E=0;E<5;E++)u[E]=l(.68,.92,x);fe=l(.35,.85,x),Bt=H.isAsym?"示意: "+H.revLabel:"输出: TOBOR",Lt="#8ee6cd",Mt=g("haloSea"),Pt=.72*x,se="示意通过",Tt="#8ee6cd",At="#8ee6cd",Ct=g("haloSea"),St=.65*x,_t="教学示意完成 · "+H.revLabel,Nt=H.isAsym?"非对称示例: PULSE → ESLUP (第2轮 U↔S)":"公开样例: ROBOT → TOBOR (中央 B 原位)",te="示意轨迹不代表玩家代码执行 · 不发奖励"}}else if(d==="compile_error"){Yt="冷态锁止 · 编译失败",bt="#fb9873",kt="#fb9873",B="STAGE III · 编译未通过（冷态锁定）",Et=0,It=1,zt="#58352b",Dt="#58352b";const A=i(0,.22,a),f=i(.22,.45,a),x=a>.2&&a<.42?Math.sin((a-.2)*68)*(1-(a-.2)/.22)*3:0;if(pt=-38+c(A)*9-c(f)*9+x,yt="#5e3328",mt="LOCKED",be=v(i(.22,.4,a),0,1),dt=l(-40,0,S(i(.26,.78,a))),me=.88,D="冷态锁止 · 0 RPM",U="LOCKED",W="主机未通电",q="#fb9873",$="编译拒签 · 倒带机构保持冷态",_="未执行任何反转步骤",a>=.72){const E=c(i(.72,1.15,a));u[2]=1.85*E,Bt="输出: [编译失败]",Lt="#fb9873",Mt=g("haloRust"),Pt=.65*E,se="拒签",Tt="#fb9873",At="#fb9873",Ct=g("haloRust"),St=.68*E,_t="冷态锁止 · 编译失败",Nt="倒带继电器未闭合 · 未运行代码",te="请修正语法或类型错误后重新提交",ee="#6b382a"}}else if(d==="runtime_error"){Yt="运行抱闸 · 中途冻结",bt="#fb9873",kt="#fb9873",B="STAGE III · 运行时机械抱闸";const A=c(i(0,.6,a));for(let f=0;f<5;f++)u[f]=a<1.75?.55*A:.12;if(pt=a<1.75?l(-38,16,A):l(16,-24,c(i(1.75,2.15,a))),yt=a<1.75?"#8ee6cd":"#fb9873",mt=a<1.75?"RUNNING":"TRIPPED",Et=l(0,-14,c(i(.15,.5,a))),It=1-c(i(.25,.5,a)),xe=.75,a>=.65&&a<1.75){const f=p((a-.65)/1.1);k=l(V,212,f),P=l(Y,472,f),ct=f*110,ot=f*170,j=f*48,zt="#edcc83",Dt="#edcc83",U="RUN...",W="倒带运行中",q="#edcc83",$="双向倒带机构运行中…",_="等待反转输出结果",D="倒带传动中…",pe=.45}else if(a>=1.75){const f=a-1.75,x=f<.3?Math.sin(f*48)*(1-f/.3)*3.8:0;k=212+x,P=472-x,ct=110,ot=170,j=48,zt="#fb9873",Dt="#fb9873",Wt=c(i(1.75,1.96,a)),ht=a<2.38?v(1-(a-1.75)/.63,0,1):0,ae=c(i(1.95,2.38,a)),me=.92,D="紧急抱闸 · 机构锁死",U="BRAKE",W="抱闸中止",q="#fb9873",$="运行异常抱闸 · 输出已冻结",_="未输出有效逆向字符串",u[1]=1.95,u[3]=1.95;const E=c(i(2,2.5,a));Bt="输出: [运行中断]",Lt="#fb9873",Mt=g("haloRust"),Pt=.68*E,se="中断",Tt="#fb9873",At="#fb9873",Ct=g("haloRust"),St=.7*E,_t="运行中断 · 机械抱闸冻结",Nt="输出卷带冻结 · 无有效结果",te="未定位具体源码行，请检查数组越界",ee="#fb9873",de=g("haloRust"),he=.45*E}}else if(d==="public_mismatch_1"||d==="public_mismatch_2"){const A=d==="public_mismatch_1",f=A?["R","O","B","O","T"]:["T","O","B","O","_"],x=A?"ROBOT":"TOBO";Yt=A?"公开差异 · 实测 ROBOT":"公开差异 · 实测 TOBO",bt="#fb9873",kt="#fb9873",B="STAGE III · 公开输出差异（非源码归因）";const E=c(i(0,.75,a));for(let M=0;M<5;M++)u[M]=.5*E;if(pt=l(-38,16,E),yt="#8ee6cd",mt="ACTIVE",Et=l(0,-14,E),It=1-E,xe=.85,a>=.75&&a<2.25){const M=(a-.75)/1.5,ut=M<.5?p(M*2):p((1-M)*2);k=l(V,b[1],ut),P=l(Y,b[3],ut),ct=M*180,ot=M*240,j=M*180,zt="#edcc83",Dt="#edcc83",U="CHECK",W="汇总核验",q="#edcc83",$="正在比对公开样例输出结果…",_="期望: TOBOR (长度 5)",D="公开样例汇总核验",pe=.42}else if(a>=2.25){k=V,P=Y,ct=180,ot=240,j=180;const M=c(i(2.45,3.2,a));u[2]=1.95*M,u[4]=1.95*M,pe=.92;for(let ut=0;ut<5;ut++){gt[ut]=f[ut];const Te=f[ut]===N[ut];Ft[ut]=Te?"#edcc83":"#fb9873",tt[ut]=Te?"#7d643d":"#fb9873"}ye=l(-38,0,S(i(2.35,2.95,a))),Kt=x,Bt="输出: "+x,U="DIFF",W=x+" ≠ TOBOR",q="#fb9873",st=g("haloRust"),Vt=.65*M,$="公开输出不符: 实测 "+x,_="期望 TOBOR · 不推断具体源码行",D="核验不符 · 载波失谐",Lt="#fb9873",Mt=g("haloRust"),Pt=.72*M,se="差异",Tt="#fb9873",At="#fb9873",Ct=g("haloRust"),St=.72*M,_t=A?"公开验收未通过 · 输出未反转":"公开验收未通过 · 输出长度缺位",Nt="期望: TOBOR  |  预览实测: "+x,te="仅反映公开输出差异，不推断具体源码行",ee="#fb9873",de=g("haloRust"),he=.42*M}}else if(d==="hidden_fail"){Yt="公开通过 · 隐藏密封",bt="#edcc83",kt="#edcc83",B="STAGE III · 隐藏区已密封（离线模拟预览）";const A=c(i(0,1.35,a));for(let f=0;f<3;f++)u[f]=.85*A;if(pt=l(-38,16,c(i(0,.45,a))),yt="#b9f6a1",mt="PUB PASS",Et=l(0,-14,c(i(0,.42,a))),It=1-c(i(.1,.42,a)),xe=.88,a<1.35){const f=a<.675?p(a/.675):p((1.35-a)/.675);k=l(V,b[1],f),P=l(Y,b[3],f),ct=a/1.35*160,ot=a/1.35*220,j=a/1.35*180}else k=V,P=Y,ct=160,ot=220,j=180;for(let f=0;f<5;f++)a>=.85+f*.1&&(gt[f]=N[f],Ft[f]="#b9f6a1",tt[f]="#b9f6a1");if(ye=l(-38,0,S(i(1.15,1.58,a))),Kt="TOBOR",fe=.65,a>=1.38&&(Bt="输出: TOBOR",Lt="#b9f6a1",Mt=g("haloGreen"),Pt=.85,se="公开通过",Tt="#b9f6a1",At="#b9f6a1",Ct=g("haloGreen"),St=.6,_t="公开首例通过 · 进入隐藏区",Nt="public-01 (ROBOT → TOBOR) 已通过",te="即将降下隐藏测例密封隔板"),U="PUB OK",W="TOBOR 已核验",q="#b9f6a1",$="公开首例已通过 · 进入隐藏验收",_="隐藏测例受密封隔板保护",D="公开通过 · 切换密封验收",a>=1.8){const f=p(i(1.8,3.2,a)),x=a>3.2&&a<3.48?-Math.sin(i(3.2,3.48,a)*Math.PI)*3.5:0;ge=l(-184,0,f)+x,u[3]=1.9*c(i(2.95,3.7,a)),u[4]=1.9*c(i(3.1,3.85,a)),a>=3.2&&(U="SEALED",W="隐藏区密封",q="#edcc83",$="公开通过 · 隐藏测例未全过",_="隔板已闭合 · 隐藏细节不可见",D="密封隔板闭合 · 细节屏蔽",ee="#edcc83",de=g("haloGold"),he=.45)}}else if(d==="passed"){Yt="验收通过 · 通讯恢复",bt="#b9f6a1",kt="#b9f6a1",B="STAGE III · 全量契约核验通过";const A=c(i(0,.72,a));if(pt=l(-38,16,S(i(.05,.52,a))),yt="#b9f6a1",mt="ONLINE",Et=l(0,-14,A),It=1-A,xe=.95,zt="#b9f6a1",Dt="#b9f6a1",a>=.72&&a<2.05){const f=(a-.72)/1.33,x=f<.5?p(f*2):p((1-f)*2);k=l(V,b[1],x),P=l(Y,b[3],x),ct=f*240,ot=f*360,j=f*360,U="SYNC",W="相位倒带校准",q="#8ee6cd",$="正在接收逆向输出序列…",_="允许任意正确反转实现",D="倒带同步 · 准备揭示输出";for(let E=0;E<5;E++)u[E]=.35*A;fe=.45,we=-(a*36%28)}else if(a>=2.05){k=V,P=Y,ct=240,ot=360,j=360;let f="";for(let M=0;M<5;M++){const ut=2.1+M*.1;if(a>=ut){const Te=c(i(ut,ut+.1,a));gt[M]=N[M],Ft[M]="#b9f6a1",tt[M]="#b9f6a1",Rt[M]="#b9f6a1",$t[M]=.75*Te,Qt[M]=.42*Te,f+=N[M]}else f+="-"}Bt="输出: "+f,ye=l(-38,0,S(i(2.62,3.18,a))),Kt="TOBOR";const x=c(i(2.6,3.3,a));U="PASS",W="ROBOT→TOBOR",q="#b9f6a1",st=g("haloGreen"),Vt=.75*x,$="逆向序列揭示完成: TOBOR",_="双向载波通道已恢复正常",D="通讯锁定 · 相位稳定";for(let M=0;M<5;M++){const ut=3.05+M*.24;u[M]=v(i(ut,ut+.36,a),0,1)}const E=c(i(3.1,4.1,a));fe=l(.45,1,E),we=-(a*42%28),Lt="#b9f6a1",Mt=g("haloGreen"),Pt=.92*E,se="通过",Tt="#b9f6a1",At="#b9f6a1",Ct=g("haloGreen"),St=.92*E,_t="通讯恢复 · 验收通过",Nt="公开样例输出: TOBOR (全量核验通过)",te="浮空城黄铜双向倒带机恢复通讯",ke="#b9f6a1",ee="#b9f6a1",de=g("haloGreen"),he=.92*E,Le=.88*E,L=i(3.15,5.2,a)}else for(let f=0;f<5;f++)u[f]=.25*A}if(n(e.towerLinkArc,"stroke",ke),n(e.towerBeaconL,"fill",ee),n(e.towerBeaconR,"fill",ee),n(e.towerBeaconLHalo,"fill",de),n(e.towerBeaconRHalo,"fill",de),n(e.towerBeaconLHalo,"opacity",he.toFixed(3)),n(e.towerBeaconRHalo,"opacity",he.toFixed(3)),n(e.towerWaves,"opacity",Le.toFixed(3)),Le>.01){const A=10+L*40%40,f=10+(L*40+13.3)%40,x=10+(L*40+26.6)%40;n(e.towerWave1,"r",A.toFixed(1)),n(e.towerWave2,"r",f.toFixed(1)),n(e.towerWave3,"r",x.toFixed(1))}for(let A=0;A<5;A++){const f=u[A];if(f<=.01)n(e.tlamps[A],"fill","#2c3a34"),n(e.tlampGlows[A],"opacity","0");else if(f>1.01){const x=v(f-1,0,1);n(e.tlamps[A],"fill","#fb9873"),n(e.tlampGlows[A],"fill",g("haloRust")),n(e.tlampGlows[A],"opacity",(.68*x).toFixed(3))}else n(e.tlamps[A],"fill",f>.78?"#b9f6a1":"#8ee6cd"),n(e.tlampGlows[A],"fill",g("haloGreen")),n(e.tlampGlows[A],"opacity",(.82*f).toFixed(3))}s(e.indexReadoutTop,oe),s(e.hostModeText,Yt),n(e.hostModeText,"fill",bt),n(e.hostModeBg,"stroke",kt);const it=-((k-V)%14),Ce=-((P-Y)%14);n(e.screwThreadsL,"transform","translate("+it.toFixed(2)+",0)"),n(e.screwThreadsR,"transform","translate("+Ce.toFixed(2)+",0)"),n(e.reelLeft,"transform","translate(76,225) rotate("+ct.toFixed(1)+")"),n(e.reelRight,"transform","translate(756,225) rotate("+(-ct).toFixed(1)+")"),n(e.lenBracket,"opacity",xe.toFixed(3)),n(e.slotNullHalo,"opacity",Jt.toFixed(3));for(let A=0;A<5;A++)s(e.slotChars[A],X[A]),n(e.slotHalos[A],"opacity",Qt[A].toFixed(3)),n(e.slotOutlines[A],"opacity",$t[A].toFixed(3)),n(e.slotDots[A],"fill",Rt[A]);n(e.clawL,"transform","translate("+k.toFixed(2)+",148)"),n(e.clawLStem,"transform","translate(0,"+Q.toFixed(2)+")"),n(e.clawLJawA,"transform","translate(-8,36) rotate("+lt.toFixed(1)+")"),n(e.clawLJawB,"transform","translate(8,36) rotate("+(-lt).toFixed(1)+")"),s(e.clawLLabel,wt),n(e.clawLLed,"fill",zt),n(e.lockPinL,"transform","translate(0,"+Et.toFixed(2)+")"),n(e.lockPinL,"opacity",It.toFixed(3)),n(e.clawR,"transform","translate("+P.toFixed(2)+",148)"),n(e.clawRStem,"transform","translate(0,"+nt.toFixed(2)+")"),n(e.clawRJawA,"transform","translate(-8,36) rotate("+rt.toFixed(1)+")"),n(e.clawRJawB,"transform","translate(8,36) rotate("+(-rt).toFixed(1)+")"),s(e.clawRLabel,re),n(e.clawRLed,"fill",Dt),n(e.lockPinR,"transform","translate(0,"+Et.toFixed(2)+")"),n(e.lockPinR,"opacity",It.toFixed(3)),n(e.rewindBrake,"opacity",Wt.toFixed(3)),n(e.brakeSparks,"opacity",ht.toFixed(3)),n(e.transferRailL,"opacity",ie.toFixed(3)),n(e.transferRailR,"opacity",ie.toFixed(3)),s(e.swapRoundTag,U),s(e.swapDescTag,W),n(e.swapHalo,"fill",st),n(e.swapHalo,"opacity",Vt.toFixed(3)),n(e.swapTurntable,"transform","rotate("+j.toFixed(2)+")"),s(e.tmpCapText,ce),n(e.swapLed,"fill",q),s(e.swapStatusLine1,$),s(e.swapStatusLine2,_),n(e.carrierL,"opacity",at.toFixed(3)),n(e.carrierL,"transform","translate("+Zt.toFixed(2)+","+Ot.toFixed(2)+")"),s(e.carrierLChar,Ht),s(e.carrierLTag,Ut),n(e.carrierR,"opacity",Gt.toFixed(3)),n(e.carrierR,"transform","translate("+Xt.toFixed(2)+","+jt.toFixed(2)+")"),s(e.carrierRChar,ne),s(e.carrierRTag,qt),s(e.outTapeSub,le);for(let A=0;A<5;A++)s(e.outChars[A],gt[A]),n(e.outChars[A],"fill",Ft[A]),n(e.outBoxes[A],"stroke",tt[A]);n(e.relayKnife,"transform","rotate("+pt.toFixed(2)+")"),n(e.relayLed,"fill",yt),s(e.relayStatusTxt,mt),n(e.driveGearA,"transform","translate(120,56) rotate("+ot.toFixed(1)+")"),n(e.driveGearB,"transform","translate(166,74) rotate("+(-ot*1.33).toFixed(1)+")"),s(e.driveRpmText,D),n(e.compileLockOverlay,"opacity",be.toFixed(3)),n(e.compileBoltBar,"transform","translate(0,"+dt.toFixed(2)+")"),n(e.runtimeBrakeOverlay,"opacity",ae.toFixed(3)),s(e.pubActualLine,Bt),n(e.pubLamp,"fill",Lt),n(e.pubLampHalo,"fill",Mt),n(e.pubLampHalo,"opacity",Pt.toFixed(3)),s(e.pubLampLabel,se),n(e.waveFault,"opacity",pe.toFixed(3)),n(e.waveClean,"opacity",fe.toFixed(3)),n(e.waveClean,"transform","translate("+(-858+we).toFixed(2)+",-246)"),n(e.waveFlat,"opacity",me.toFixed(3)),n(e.outputSlip,"transform","translate(0,"+ye.toFixed(2)+")"),s(e.outputSlipText,Kt),n(e.acceptCardBg,"stroke",Tt),n(e.acceptLed,"fill",At),n(e.acceptHalo,"fill",Ct),n(e.acceptHalo,"opacity",St.toFixed(3)),s(e.acceptTitle,_t),s(e.acceptLine1,Nt),s(e.acceptLine2,te),n(e.hiddenSealShutter,"transform","translate(0,"+ge.toFixed(2)+")");const Se=Number.isFinite(y.passed)?y.passed:1,vt=Number.isFinite(y.total)?y.total:8;s(e.sealedCountText,Se+" / "+vt),s(e.benchLeftNote,h),s(e.benchRightNote,B)}const C=d=>d==="sample_pass"?"passed":d==="public_difference"?"public_mismatch_2":et[d]?d:"idle_fault";return{duration(d){const o=C(d);return et[o]?.duration??2.6},draw(d,o,R,J){const a=C(R.state);if(typeof demoPresetKey<"u"&&(demoPresetKey=J==="asym"?"asym":"public"),R.count&&R.count.includes("/")){const H=R.count.split("/").map(T=>Number(T.trim()));Number.isFinite(H[0])&&Number.isFinite(H[1])&&(y={...y,passed:H[0],total:H[1]})}if(I(a,d),R.state==="sample_pass"&&s(e.pubLampLabel,"样例通过"),(R.state==="public_mismatch_1"||R.state==="public_mismatch_2"||R.state==="public_difference")&&R.publicOutput&&d>=Math.min(2.4,o*.6)){const H=R.publicOutput.actual.trim()||"(空)";s(e.pubActualLine,"输出: "+H.slice(0,14))}}}}function Ve({get:F,paint:g}){let v="1 / 8";const l=(m,w,G)=>Math.max(w,Math.min(G,m)),i=(m,w,G)=>m+(w-m)*G,c=(m,w,G)=>l((m-w)/(G-w),0,1),p=m=>1-Math.pow(1-l(m,0,1),3),S=m=>{const w=l(m,0,1);return w<.5?4*w*w*w:1-Math.pow(-2*w+2,3)/2},r=m=>{const w=l(m,0,1),G=1.70158;return 1+(G+1)*Math.pow(w-1,3)+G*Math.pow(w-1,2)},e=[{ch:"A",track:"upper",angle:-36,endY:132,color:"#edcc83"},{ch:"b",track:"lower",angle:0,endY:214,color:"#8ee6cd"},{ch:"C",track:"upper",angle:-36,endY:132,color:"#edcc83"},{ch:"1",track:"digit",angle:36,endY:296,color:"#b4efa3"},{ch:"2",track:"digit",angle:36,endY:296,color:"#b4efa3"},{ch:"z",track:"lower",angle:0,endY:214,color:"#8ee6cd"}],Z={idle_fault:{duration:3,loop:!0,label:"IDLE_FAULT"},demo_guide:{duration:5.2,loop:!1,label:"DEMO_GUIDE"},compile_error:{duration:1.15,loop:!1,label:"COMPILE_ERROR"},runtime_error:{duration:3.2,loop:!1,label:"RUNTIME_ERROR"},public_mismatch_1:{duration:4.6,loop:!1,label:"MISMATCH_1"},public_mismatch_2:{duration:4.6,loop:!1,label:"MISMATCH_2"},hidden_fail:{duration:5,loop:!1,label:"HIDDEN_FAIL"},boss_clear:{duration:9.2,loop:!1,label:"BOSS_CLEAR"}},s=m=>F(m),t={stateTagText:s("stateTagText"),broadcastLamp:s("broadcastLamp"),broadcastText:s("broadcastText"),actIndicatorText:s("actIndicatorText"),tapeStripGroup:s("tapeStripGroup"),leftSprocketA:s("leftSprocketA"),leftSprocketB:s("leftSprocketB"),leftSprocketC:s("leftSprocketC"),leftSprocketD:s("leftSprocketD"),readGateBeam:s("readGateBeam"),brakeCalipers:s("brakeCalipers"),brakeTop:s("brakeTop"),brakeBottom:s("brakeBottom"),leftStatusNote:s("leftStatusNote"),tapeToks:[0,1,2,3,4,5].map(m=>s("tapeTok"+m)),turretCoreLamp:s("turretCoreLamp"),diverterVane:s("diverterVane"),upperGear:s("upperGear"),lowerCam:s("lowerCam"),digitRatchet:s("digitRatchet"),lampUpper:s("lampUpper"),lampLower:s("lampLower"),lampDigit:s("lampDigit"),hammerUpper:s("hammerUpper"),hammerLower:s("hammerLower"),hammerDigit:s("hammerDigit"),activeToken:s("activeToken"),activeTokenChar:s("activeTokenChar"),centerNoticeBg:s("centerNoticeBg"),centerNoticeTitle:s("centerNoticeTitle"),centerNoticeSub:s("centerNoticeSub"),compileLockoutLatch:s("compileLockoutLatch"),countUpperText:s("countUpperText"),countLowerText:s("countLowerText"),countDigitText:s("countDigitText"),clampUpper:s("clampUpper"),clampLower:s("clampLower"),clampDigit:s("clampDigit"),busPulseUpper:s("busPulseUpper"),busPulseLower:s("busPulseLower"),busPulseDigit:s("busPulseDigit"),orderCrossFault:s("orderCrossFault"),mismatchCountTag:s("mismatchCountTag"),sealedShutter:s("sealedShutter"),sealedCountText:s("sealedCountText"),coreEnergyOrb:s("coreEnergyOrb"),irisBlades:s("irisBlades"),antennaMast:s("antennaMast"),antennaTip:s("antennaTip"),antennaWingL:s("antennaWingL"),antennaWingR:s("antennaWingR"),signalRings:s("signalRings"),sigRing1:s("sigRing1"),sigRing2:s("sigRing2"),sigRing3:s("sigRing3"),farTowers:[1,2,3,4].map(m=>({lamp:s("farTowerLamp"+m),ring:s("farTowerRing"+m)}))};function n(){t.tapeStripGroup.setAttribute("transform","translate(0, 0)"),t.leftSprocketA.setAttribute("transform","translate(64, 146) rotate(0)"),t.leftSprocketB.setAttribute("transform","translate(226, 146) rotate(0)"),t.leftSprocketC.setAttribute("transform","translate(64, 282) rotate(0)"),t.leftSprocketD.setAttribute("transform","translate(226, 282) rotate(0)"),t.readGateBeam.setAttribute("opacity","0.15"),t.readGateBeam.setAttribute("fill","#8ee6cd"),t.brakeCalipers.setAttribute("opacity","0"),t.leftStatusNote.textContent="终止符 \\0 触发止挡，不计入三路统计",t.leftStatusNote.setAttribute("fill","#8ee6cd"),t.tapeToks.forEach(m=>m.setAttribute("opacity","1")),t.turretCoreLamp.setAttribute("fill","#233029"),t.diverterVane.setAttribute("transform","rotate(0)"),t.upperGear.setAttribute("transform","translate(530, 114) scale(0.55) rotate(0)"),t.lowerCam.setAttribute("transform","translate(596, 234) rotate(0)"),t.digitRatchet.setAttribute("transform","translate(596, 316) scale(0.5) rotate(0)"),t.lampUpper.setAttribute("fill","#233029"),t.lampLower.setAttribute("fill","#233029"),t.lampDigit.setAttribute("fill","#233029"),t.hammerUpper.setAttribute("transform","translate(718, 132)"),t.hammerLower.setAttribute("transform","translate(718, 214)"),t.hammerDigit.setAttribute("transform","translate(718, 296)"),t.activeToken.setAttribute("opacity","0"),t.compileLockoutLatch.setAttribute("opacity","0"),t.centerNoticeBg.setAttribute("stroke","#635943"),t.centerNoticeTitle.setAttribute("fill","#edcc83"),t.centerNoticeTitle.textContent="三路识别机构就绪",t.centerNoticeSub.textContent="顺序契约：1. 大写 A–Z → 2. 小写 a–z → 3. 数字 0–9",t.countUpperText.textContent="0",t.countLowerText.textContent="0",t.countDigitText.textContent="0",t.countUpperText.setAttribute("fill","#edcc83"),t.countLowerText.setAttribute("fill","#8ee6cd"),t.countDigitText.setAttribute("fill","#b4efa3"),t.clampUpper.setAttribute("transform","translate(0, 0)"),t.clampLower.setAttribute("transform","translate(0, 0)"),t.clampDigit.setAttribute("transform","translate(0, 0)"),t.clampUpper.setAttribute("fill","#635943"),t.clampLower.setAttribute("fill","#635943"),t.clampDigit.setAttribute("fill","#635943"),t.busPulseUpper.setAttribute("opacity","0"),t.busPulseLower.setAttribute("opacity","0"),t.busPulseDigit.setAttribute("opacity","0"),t.orderCrossFault.setAttribute("opacity","0"),t.mismatchCountTag.setAttribute("opacity","0"),t.sealedShutter.setAttribute("transform","translate(0, -370)"),t.coreEnergyOrb.setAttribute("opacity","0.1"),t.irisBlades.setAttribute("transform","rotate(0) scale(1)"),t.antennaMast.setAttribute("transform","translate(0, 0)"),t.antennaTip.setAttribute("fill","#2b3833"),t.antennaWingL.setAttribute("transform","translate(-5, -48) rotate(58)"),t.antennaWingR.setAttribute("transform","translate(5, -48) rotate(-58)"),t.signalRings.setAttribute("opacity","0"),t.farTowers.forEach(m=>{m.lamp.setAttribute("fill","#2a3532"),m.ring.setAttribute("opacity","0")})}function V(m,w){const N=(w||{}).countOverride||null;let K=0;if(m<.8){const C=p(c(m,0,.8));K=i(0,48,C),t.readGateBeam.setAttribute("opacity",String(i(.15,.72,C))),t.turretCoreLamp.setAttribute("fill","#8ee6cd")}else if(m<4.4){const C=Math.min(5,Math.floor((m-.8)/.6)),d=(m-.8-C*.6)/.6,o=p(c(d,0,.22));K=48+C*46+(C<5?o*46*(d>.78?1:0):0),K=48+C*46,t.readGateBeam.setAttribute("opacity","0.85"),t.turretCoreLamp.setAttribute("fill",e[C].color);for(let k=0;k<=C;k++)(k<C||d>.18)&&t.tapeToks[k].setAttribute("opacity","0.18");const R=e[C],J=r(c(d,.05,.28));t.diverterVane.setAttribute("transform",`rotate(${(R.angle*J).toFixed(1)})`);const a=S(c(d,.16,.78));let H=258,T=214;if(a<.35){const k=a/.35;H=i(258,362,k),T=214}else if(a<.6){const k=(a-.35)/.25;H=i(362,462,k),T=i(214,R.endY,k)}else{const k=(a-.6)/.4;H=i(462,704,k),T=R.endY}t.activeToken.setAttribute("opacity",d>.14&&d<.88?"1":"0"),t.activeToken.setAttribute("transform",`translate(${H.toFixed(1)}, ${T.toFixed(1)})`),t.activeTokenChar.textContent=R.ch;const O=d>.72&&d<.96?Math.sin(c(d,.72,.96)*Math.PI):0;R.track==="upper"?(t.hammerUpper.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 132)`),t.upperGear.setAttribute("transform",`translate(530, 114) scale(0.55) rotate(${(a*120).toFixed(1)})`),O>.2&&t.lampUpper.setAttribute("fill","#edcc83")):R.track==="lower"?(t.hammerLower.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 214)`),t.lowerCam.setAttribute("transform",`translate(596, 234) rotate(${(a*180).toFixed(1)})`),O>.2&&t.lampLower.setAttribute("fill","#8ee6cd")):(t.hammerDigit.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 296)`),t.digitRatchet.setAttribute("transform",`translate(596, 316) scale(0.5) rotate(${(a*150).toFixed(1)})`),O>.2&&t.lampDigit.setAttribute("fill","#b4efa3"))}else{const C=p(c(m,4.4,4.9));K=i(278,324,C),t.tapeToks.forEach(d=>d.setAttribute("opacity","0.18")),t.readGateBeam.setAttribute("opacity","0.35"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),t.lampUpper.setAttribute("fill","#edcc83"),t.lampLower.setAttribute("fill","#8ee6cd"),t.lampDigit.setAttribute("fill","#b4efa3")}t.tapeStripGroup.setAttribute("transform",`translate(${K.toFixed(1)}, 0)`);const xt=K*2.4;t.leftSprocketA.setAttribute("transform",`translate(64, 146) rotate(${xt.toFixed(1)})`),t.leftSprocketB.setAttribute("transform",`translate(226, 146) rotate(${xt.toFixed(1)})`),t.leftSprocketC.setAttribute("transform",`translate(64, 282) rotate(${xt.toFixed(1)})`),t.leftSprocketD.setAttribute("transform",`translate(226, 282) rotate(${xt.toFixed(1)})`);let et=0,y=0,I=0;for(let C=0;C<e.length;C++)m>=.8+C*.6+.45&&(e[C].track==="upper"?et++:e[C].track==="lower"?y++:I++);N&&m>=4&&(et=N[0],y=N[1],I=N[2]),t.countUpperText.textContent=String(et),t.countLowerText.textContent=String(y),t.countDigitText.textContent=String(I)}function Y(m,w){n();const G=Z[m]||Z.demo_guide;if(t.stateTagText.textContent=G.label,m==="idle_fault"){const N=.35+.35*Math.sin(w*Math.PI*1.33);t.broadcastLamp.setAttribute("fill","#fb9873"),t.broadcastLamp.setAttribute("opacity",N.toFixed(2)),t.broadcastText.textContent="通讯系统停摆，分流机构与中央天线已机械锁定。",t.actIndicatorText.textContent="SYSTEM LOCKED · FAULT STANDBY",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="停摆待机态（断电锁定）",t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeSub.textContent="等待有效源码编译与信号注入……";return}if(m==="demo_guide"){if(t.broadcastLamp.setAttribute("fill","#8ee6cd"),t.broadcastLamp.setAttribute("opacity","1"),V(w),w<.8)t.broadcastText.textContent="0.0–0.8s 工位预热：原始通讯卷带推进至读取闸门。",t.actIndicatorText.textContent="WARM-UP · 0.0–0.8s";else if(w<4.4){const N=Math.min(5,Math.floor((w-.8)/.6)),K=e[N].ch;t.broadcastText.textContent=`教学示意：正在识别字符 '${K}'，机械分流并驱动对应计数轮。`,t.actIndicatorText.textContent=`SCANNING [${N+1}/6] · '${K}'`}else t.broadcastText.textContent="终止符 '\\0' 触发机械止挡不计入统计，最终计数定格：2 2 2。",t.actIndicatorText.textContent="COMPLETE · OUTPUT: 2 2 2";t.actIndicatorText.setAttribute("fill","#8ee6cd");return}if(m==="compile_error"){const N=r(c(w,.08,.36));t.broadcastLamp.setAttribute("fill","#fb9873"),t.broadcastLamp.setAttribute("opacity","1"),t.broadcastText.textContent="冷态拒签：编译未通过，机械机构维持断电锁定状态。",t.actIndicatorText.textContent="COLD REJECTION · NO POWER",t.actIndicatorText.setAttribute("fill","#fb9873"),t.readGateBeam.setAttribute("opacity","0"),t.compileLockoutLatch.setAttribute("opacity",String(l(c(w,.05,.2),0,1))),t.compileLockoutLatch.setAttribute("transform",`translate(530, ${i(72,214,N).toFixed(1)})`),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="冷态拒签 · 编译阶段拦截",t.centerNoticeSub.textContent="零通电 · 卷带、转塔与天线均禁止启机";return}if(m==="runtime_error"){const K=Math.min(w,1.65);if(V(K),t.broadcastLamp.setAttribute("fill","#fb9873"),w<1.65)t.broadcastText.textContent="通讯卷带传输运行中……",t.actIndicatorText.textContent="RUNNING...",t.actIndicatorText.setAttribute("fill","#edcc83");else{const xt=p(c(w,1.65,1.8699999999999999)),et=w<1.65+.45?Math.sin((w-1.65)*75)*2.5:0;t.brakeCalipers.setAttribute("opacity","1"),t.brakeTop.setAttribute("transform",`translate(${(156+et).toFixed(1)}, ${i(130,152,xt).toFixed(1)})`),t.brakeBottom.setAttribute("transform",`translate(${(156-et).toFixed(1)}, ${i(298,276,xt).toFixed(1)})`),t.readGateBeam.setAttribute("fill","#fb9873"),t.readGateBeam.setAttribute("opacity","0.7"),t.broadcastText.textContent="运行态机械抱闸：传送机构紧急锁死，信号传输中断。",t.actIndicatorText.textContent="EMERGENCY BRAKE · HALTED",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="运行态机械抱闸 · 传输中断",t.centerNoticeSub.textContent="保护制动已触发（不虚构具体代码出错位置）"}return}if(m==="public_mismatch_1"){V(Math.min(w*1.15,4.6),{countOverride:[3,1,2]});const N=w>=3.5;t.broadcastLamp.setAttribute("fill",N?"#fb9873":"#edcc83"),N?(t.mismatchCountTag.setAttribute("opacity",String(p(c(w,3.5,3.9)))),t.countUpperText.setAttribute("fill","#fb9873"),t.countLowerText.setAttribute("fill","#fb9873"),t.broadcastText.textContent="模拟公开差异：分类计数存在偏差（期望 2 2 2，模拟实测 3 1 2）。",t.actIndicatorText.textContent="SIMULATED MISMATCH · COUNT",t.actIndicatorText.setAttribute("fill","#fb9873")):(t.broadcastText.textContent="正在比对公开样例分类计数……",t.actIndicatorText.textContent="COMPARING COUNTS...",t.actIndicatorText.setAttribute("fill","#edcc83"));return}if(m==="public_mismatch_2"){V(Math.min(w*1.15,4.6));const N=w>=3.4;t.broadcastLamp.setAttribute("fill",N?"#fb9873":"#edcc83"),N?(t.orderCrossFault.setAttribute("opacity",String(p(c(w,3.4,3.85)))),t.broadcastText.textContent="模拟公开差异：分类输出顺序不符（应严格按 大写 → 小写 → 数字）。",t.actIndicatorText.textContent="SIMULATED MISMATCH · ORDER",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="模拟公开差异 · 分类顺序不符",t.centerNoticeSub.textContent="黄铜信号总线在验收接口处发生交叉错位"):(t.broadcastText.textContent="正在校验三路输出汇合顺序……",t.actIndicatorText.textContent="CHECKING BUS ORDER...",t.actIndicatorText.setAttribute("fill","#edcc83"));return}if(m==="hidden_fail"){V(Math.min(w*2.2,4.8));const N=2.3;if(w<N)t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="公开首例校验通过（2 2 2），即将切入密封隐藏校验舱……",t.actIndicatorText.textContent="PUBLIC SAMPLE PASSED · 2 2 2",t.actIndicatorText.setAttribute("fill","#b9f6a1");else{const K=p(c(w,N,N+.95)),xt=i(-370,0,K);t.sealedShutter.setAttribute("transform",`translate(0, ${xt.toFixed(1)})`),t.broadcastLamp.setAttribute("fill","#fb9873");const et=v||"1 / 8";t.sealedCountText&&(t.sealedCountText.textContent=et),t.broadcastText.textContent="密封态告警：隐藏测试未通过（PASSED / TOTAL: "+et+"）。",t.actIndicatorText.textContent="SEALED ALERT · "+et+" PASSED",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="公开首例已通过（2 2 2）",t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeSub.textContent="右侧隐藏测试舱已降下完全不透明密封隔板"}return}if(m==="boss_clear"){if(t.tapeStripGroup.setAttribute("transform","translate(324, 0)"),t.tapeToks.forEach(y=>y.setAttribute("opacity","0.2")),t.countUpperText.textContent="2",t.countLowerText.textContent="2",t.countDigitText.textContent="2",t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastLamp.setAttribute("opacity","1"),w<3){t.broadcastText.textContent="三路字符识别模块验收完成。",t.actIndicatorText.textContent="ACT I · 三路识别系统验收",t.actIndicatorText.setAttribute("fill","#edcc83"),w>=.4&&t.lampUpper.setAttribute("fill","#edcc83"),w>=1.2&&t.lampLower.setAttribute("fill","#8ee6cd"),w>=2&&t.lampDigit.setAttribute("fill","#b9f6a1"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),t.centerNoticeBg.setAttribute("stroke","#b9f6a1"),t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeTitle.textContent="第一幕：三路识别模块逐一验收锁定",t.centerNoticeSub.textContent="大写(2) ✓  ·  小写(2) ✓  ·  数字(2) ✓";return}if(t.lampUpper.setAttribute("fill","#edcc83"),t.lampLower.setAttribute("fill","#8ee6cd"),t.lampDigit.setAttribute("fill","#b9f6a1"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),w<5.8){t.broadcastText.textContent="分类数据汇合，通讯链路贯通。",t.actIndicatorText.textContent="ACT II · 通讯数据汇合",t.actIndicatorText.setAttribute("fill","#8ee6cd"),t.centerNoticeBg.setAttribute("stroke","#8ee6cd"),t.centerNoticeTitle.setAttribute("fill","#8ee6cd"),t.centerNoticeTitle.textContent="第二幕：黄铜信号总线按序汇合",t.centerNoticeSub.textContent="机械验收卡箍逐一闭合 · 链路贯通";const y=S(c(w,3,3.85));y>0&&y<1&&(t.busPulseUpper.setAttribute("opacity","1"),t.busPulseUpper.setAttribute("cx",String(i(776,832,y))),t.busPulseUpper.setAttribute("cy",String(i(132,286,y)))),w>=3.8&&(t.clampUpper.setAttribute("transform","translate(0, 6)"),t.clampUpper.setAttribute("fill","#edcc83"));const I=S(c(w,3.9,4.75));I>0&&I<1&&(t.busPulseLower.setAttribute("opacity","1"),t.busPulseLower.setAttribute("cx",String(i(786,952,I))),t.busPulseLower.setAttribute("cy",String(i(214,298,I)))),w>=4.7&&(t.clampLower.setAttribute("transform","translate(0, 6)"),t.clampLower.setAttribute("fill","#8ee6cd"));const C=S(c(w,4.8,5.65));C>0&&C<1&&(t.busPulseDigit.setAttribute("opacity","1"),t.busPulseDigit.setAttribute("cx",String(i(796,1072,C))),t.busPulseDigit.setAttribute("cy",String(i(296,310,C)))),w>=5.55&&(t.clampDigit.setAttribute("transform","translate(0, 6)"),t.clampDigit.setAttribute("fill","#b9f6a1"));return}t.clampUpper.setAttribute("transform","translate(0, 6)"),t.clampUpper.setAttribute("fill","#edcc83"),t.clampLower.setAttribute("transform","translate(0, 6)"),t.clampLower.setAttribute("fill","#8ee6cd"),t.clampDigit.setAttribute("transform","translate(0, 6)"),t.clampDigit.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="天穹通讯塔启动，全城信号恢复。",t.actIndicatorText.textContent="ACT III · 天穹通讯塔复苏",t.actIndicatorText.setAttribute("fill","#b9f6a1"),t.centerNoticeBg.setAttribute("stroke","#b9f6a1"),t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeTitle.textContent="第三幕：天穹通讯塔全面复苏",t.centerNoticeSub.textContent="核心锁开启 · 天线展开 · 远景中继塔依次点亮";const N=p(c(w,5.8,6.8));t.irisBlades.setAttribute("transform",`rotate(${(N*52).toFixed(1)}) scale(${i(1,1.18,N).toFixed(3)})`),t.coreEnergyOrb.setAttribute("opacity",i(.15,.95,N).toFixed(2));const K=r(c(w,6.3,7.6)),xt=p(c(w,6.9,7.9));t.antennaMast.setAttribute("transform",`translate(0, ${i(0,-34,K).toFixed(1)})`),t.antennaWingL.setAttribute("transform",`translate(-5, -48) rotate(${i(58,0,xt).toFixed(1)})`),t.antennaWingR.setAttribute("transform",`translate(5, -48) rotate(${i(-58,0,xt).toFixed(1)})`),w>=7.2&&t.antennaTip.setAttribute("fill","#b9f6a1");const et=c(w,7.2,9.2);if(et>0){t.signalRings.setAttribute("opacity",String(Math.min(1,et*2.5)));const y=et*1.4%1;t.sigRing1.setAttribute("r",(18+y*26).toFixed(1)),t.sigRing2.setAttribute("r",(36+y*34).toFixed(1)),t.sigRing3.setAttribute("r",(58+y*42).toFixed(1))}t.farTowers.forEach((y,I)=>{const C=7.4+I*.35;if(w>=C){const d=p(c(w,C,C+.45));y.lamp.setAttribute("fill",I%2===0?"#8ee6cd":"#b9f6a1"),y.ring.setAttribute("opacity",(d*.85).toFixed(2)),y.ring.setAttribute("r",(6+d*12).toFixed(1))}})}}const b=m=>m==="sample_pass"?"demo_guide":m==="public_difference"?"public_mismatch_1":m==="passed"?"boss_clear":Z[m]?m:"idle_fault";return{duration(m){const w=b(m);return Z[w]?.duration??3},draw(m,w,G){const N=b(G.state);v=G.count||"1 / 8",Y(N,m),G.state==="sample_pass"&&m>=w*.85&&(t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="公开首例校验通过（2 2 2），正式通关需提交全部 8 组用例。",t.actIndicatorText.textContent="PUBLIC SAMPLE PASSED · 2 2 2",t.actIndicatorText.setAttribute("fill","#b9f6a1")),(G.state==="public_mismatch_1"||G.state==="public_mismatch_2"||G.state==="public_difference")&&G.actualTokens&&G.actualTokens.length>=3&&m>=Math.min(3.5,w*.72)&&(t.countUpperText.textContent=G.actualTokens[0].slice(0,4),t.countLowerText.textContent=G.actualTokens[1].slice(0,4),t.countDigitText.textContent=G.actualTokens[2].slice(0,4),t.broadcastText.textContent="公开样例差异：期望 2 2 2，实际输出 "+G.actualTokens.slice(0,3).join(" ")+"。")}}}const He=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A5-01 浮空城黄铜通讯译码站机械动画">
      <defs>
        <!-- Sky & Tower Wall Gradients -->
        <linearGradient id="towerSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132122"/>
          <stop offset="52%" stop-color="#1a2c2b"/>
          <stop offset="100%" stop-color="#223430"/>
        </linearGradient>

        <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1b2724"/>
          <stop offset="48%" stop-color="#151e1c"/>
          <stop offset="100%" stop-color="#0f1614"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283830"/>
          <stop offset="18%" stop-color="#202e28"/>
          <stop offset="85%" stop-color="#17221e"/>
          <stop offset="100%" stop-color="#111917"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1614"/>
          <stop offset="22%" stop-color="#151f1c"/>
          <stop offset="100%" stop-color="#1a2521"/>
        </linearGradient>

        <!-- Brass Gradients -->
        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#74562e"/>
          <stop offset="22%" stop-color="#c39a57"/>
          <stop offset="50%" stop-color="#edcc83"/>
          <stop offset="78%" stop-color="#9d7948"/>
          <stop offset="100%" stop-color="#644a27"/>
        </linearGradient>

        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#edcc83"/>
          <stop offset="26%" stop-color="#c09855"/>
          <stop offset="74%" stop-color="#896739"/>
          <stop offset="100%" stop-color="#5a4324"/>
        </linearGradient>

        <linearGradient id="brassPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d8b46d"/>
          <stop offset="52%" stop-color="#a47f47"/>
          <stop offset="100%" stop-color="#71552d"/>
        </linearGradient>

        <!-- Copper Coil Gradient -->
        <linearGradient id="copperH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#5c3523"/>
          <stop offset="28%" stop-color="#a86240"/>
          <stop offset="52%" stop-color="#d9946b"/>
          <stop offset="78%" stop-color="#8b4f33"/>
          <stop offset="100%" stop-color="#4e2c1d"/>
        </linearGradient>

        <!-- Dark Steel -->
        <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#596661"/>
          <stop offset="30%" stop-color="#38443f"/>
          <stop offset="76%" stop-color="#212926"/>
          <stop offset="100%" stop-color="#141a18"/>
        </linearGradient>

        <linearGradient id="steelH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e2623"/>
          <stop offset="30%" stop-color="#46524e"/>
          <stop offset="52%" stop-color="#606e69"/>
          <stop offset="78%" stop-color="#2b3532"/>
          <stop offset="100%" stop-color="#18201d"/>
        </linearGradient>

        <!-- Ivory Tape & Nameplates -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
        </linearGradient>

        <linearGradient id="tapeStripGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e9dec4"/>
          <stop offset="14%" stop-color="#f5eedb"/>
          <stop offset="86%" stop-color="#e5d9bc"/>
          <stop offset="100%" stop-color="#c4b390"/>
        </linearGradient>

        <!-- Glass Vacuum Tube -->
        <linearGradient id="tubeGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#96d6c6" stop-opacity="0.28"/>
          <stop offset="28%" stop-color="#f4edda" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#1c2a26" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0.25"/>
        </linearGradient>

        <!-- Optical Reading Cone -->
        <linearGradient id="scanConeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.52"/>
          <stop offset="65%" stop-color="#b9f6a1" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#b9f6a1" stop-opacity="0"/>
        </linearGradient>

        <!-- Lightweight Radial Halos (No expensive dynamic blur filters) -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.74"/>
          <stop offset="48%" stop-color="#8ee6cd" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.7"/>
          <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.74"/>
          <stop offset="52%" stop-color="#fb9873" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.65"/>
          <stop offset="55%" stop-color="#9d7948" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <!-- Opaque Sealing Shutter Metal -->
        <linearGradient id="shutterBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c5e35"/>
          <stop offset="14%" stop-color="#b58d50"/>
          <stop offset="50%" stop-color="#8e6c3c"/>
          <stop offset="86%" stop-color="#6b4f2a"/>
          <stop offset="100%" stop-color="#4d381d"/>
        </linearGradient>

        <!-- Desk Trim -->
        <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ba9254"/>
          <stop offset="18%" stop-color="#9d7948"/>
          <stop offset="38%" stop-color="#5d4628"/>
          <stop offset="100%" stop-color="#2a2015"/>
        </linearGradient>

        <!-- Clip Paths -->
        <clipPath id="leadscrewClip">
          <rect x="64" y="237" width="346" height="8" rx="2"/>
        </clipPath>
        <clipPath id="counterDrumClip">
          <rect x="896" y="146" width="68" height="74" rx="5"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="990" y="264" width="116" height="32" rx="3"/>
        </clipPath>
        <clipPath id="scopeClip">
          <rect x="862" y="258" width="110" height="40" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="844" y="236" width="282" height="178" rx="6"/>
        </clipPath>
        <clipPath id="centerArchClip">
          <path d="M 412 88 L 412 36 Q 412 10 580 10 Q 748 10 748 36 L 748 88 Z"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: FAR BACKGROUND — FLOATING CITY COMMUNICATIONS TOWER     -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#bgWallGrad)"/>

        <!-- Three Arched Observation Windows Looking Out Over Floating City -->
        <!-- Left Arch Window -->
        <path d="M 42 88 L 42 40 Q 42 14 210 14 Q 378 14 378 40 L 378 88 Z" fill="url(#towerSkyGrad)" stroke="#4c4637" stroke-width="2"/>
        <g opacity="0.48" stroke="#47605a" stroke-width="1.2" fill="none">
          <!-- Distant floating islet & relay pole -->
          <path d="M 66 78 Q 116 64 166 78 L 146 86 L 86 86 Z" fill="#182725" stroke="none"/>
          <line x1="116" y1="38" x2="116" y2="74" stroke="#6d7b74" stroke-width="1.5"/>
          <line x1="104" y1="46" x2="128" y2="46"/>
          <line x1="108" y1="54" x2="124" y2="54"/>
          <path d="M 116 46 Q 230 62 356 44" stroke="#536862" stroke-width="1" stroke-dasharray="3,2"/>
          <path d="M 116 54 Q 230 70 356 52" stroke="#455852" stroke-width="0.9"/>
        </g>

        <!-- Center Arch Window: Main Distant Brass Communications Spire & Mechanical Antenna -->
        <path d="M 412 88 L 412 36 Q 412 10 580 10 Q 748 10 748 36 L 748 88 Z" fill="url(#towerSkyGrad)" stroke="#5b523e" stroke-width="2"/>
        <g clip-path="url(#centerArchClip)">
          <!-- Horizon cloud shelf -->
          <path d="M 412 76 Q 474 64 532 72 Q 592 60 658 72 Q 708 64 748 74 L 748 88 L 412 88 Z" fill="#152220" opacity="0.8"/>
          <!-- Distant Communications Tower Lattice Spire -->
          <g id="distant-tower" transform="translate(580, 14)">
            <!-- Broadcast Signal Rings (Expand & glow when communications restored) -->
            <g id="tower-waves" opacity="0.2">
              <circle id="tower-wave-1" cx="0" cy="14" r="18" fill="none" stroke="#8ee6cd" stroke-width="1.6"/>
              <circle id="tower-wave-2" cx="0" cy="14" r="34" fill="none" stroke="#b9f6a1" stroke-width="1.3"/>
              <circle id="tower-wave-3" cx="0" cy="14" r="52" fill="none" stroke="#edcc83" stroke-width="1.1"/>
            </g>
            <!-- Spire Mast & Lattice -->
            <polygon points="-16,74 -6,28 6,28 16,74" fill="#1e2d29" stroke="#706246" stroke-width="1.2"/>
            <line x1="-11" y1="54" x2="11" y2="54" stroke="#635943" stroke-width="1"/>
            <line x1="-8" y1="40" x2="8" y2="40" stroke="#635943" stroke-width="1"/>
            <line x1="-12" y1="68" x2="8" y2="40" stroke="#534a39" stroke-width="0.9"/>
            <line x1="12" y1="68" x2="-8" y2="40" stroke="#534a39" stroke-width="0.9"/>
            <!-- Mechanical Cross-Arms & Parabolic Antenna -->
            <line x1="0" y1="14" x2="0" y2="28" stroke="#edcc83" stroke-width="2"/>
            <g id="tower-dish" transform="translate(0, 20) rotate(0)">
              <path d="M -18 -4 Q 0 6 18 -4" fill="none" stroke="#edcc83" stroke-width="2"/>
              <line x1="-22" y1="2" x2="22" y2="2" stroke="#9d7948" stroke-width="1.2"/>
              <circle cx="-22" cy="2" r="2" fill="#edcc83"/>
              <circle cx="22" cy="2" r="2" fill="#edcc83"/>
            </g>
            <!-- Spire Beacon Glow -->
            <circle id="tower-beacon-halo" cx="0" cy="14" r="18" fill="url(#haloGreen)" opacity="0"/>
            <circle id="tower-beacon" cx="0" cy="14" r="3.8" fill="#4c5b55" stroke="#edcc83" stroke-width="1"/>
          </g>
          <!-- Distant flank pylons -->
          <g stroke="#4f5f58" stroke-width="1.1" opacity="0.55">
            <line x1="468" y1="42" x2="468" y2="86"/>
            <line x1="460" y1="50" x2="476" y2="50"/>
            <line x1="692" y1="42" x2="692" y2="86"/>
            <line x1="684" y1="50" x2="700" y2="50"/>
            <path d="M 468 50 Q 524 62 572 44" fill="none"/>
            <path d="M 588 44 Q 638 62 692 50" fill="none"/>
          </g>
        </g>

        <!-- Right Arch Window -->
        <path d="M 782 88 L 782 40 Q 782 14 950 14 Q 1118 14 1118 40 L 1118 88 Z" fill="url(#towerSkyGrad)" stroke="#4c4637" stroke-width="2"/>
        <g opacity="0.48" stroke="#47605a" stroke-width="1.2" fill="none">
          <path d="M 976 78 Q 1030 64 1094 78 L 1076 86 L 994 86 Z" fill="#182725" stroke="none"/>
          <line x1="1038" y1="36" x2="1038" y2="74" stroke="#6d7b74" stroke-width="1.5"/>
          <line x1="1028" y1="45" x2="1048" y2="45"/>
          <path d="M 804 46 Q 920 62 1038 45" stroke="#536862" stroke-width="1" stroke-dasharray="3,2"/>
        </g>

        <!-- Window Brass Mullions & Overhead Carrier Beam -->
        <rect x="0" y="0" width="1160" height="9" fill="url(#steelV)"/>
        <rect x="0" y="80" width="1160" height="6" fill="url(#brassV)"/>
        <g stroke="#39443e" stroke-width="1.2">
          <line x1="126" y1="20" x2="126" y2="80"/>
          <line x1="294" y1="20" x2="294" y2="80"/>
          <line x1="866" y1="20" x2="866" y2="80"/>
          <line x1="1034" y1="20" x2="1034" y2="80"/>
        </g>

        <!-- 5 Overhead Tower Carrier Relay Lamps (x: 150, 365, 580, 795, 1010) -->
        <g id="tower-lamps">
          <g transform="translate(150, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-0" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-0" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-1" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-1" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-2" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-2" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-3" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-3" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-4" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-4" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Aerial Telegraph Feed Conduit descending into Left Receiver -->
        <path d="M 88 9 L 88 104" stroke="url(#brassH)" stroke-width="7"/>
        <circle cx="88" cy="24" r="5" fill="url(#steelV)" stroke="#edcc83" stroke-width="1"/>
        <circle cx="88" cy="52" r="5" fill="url(#steelV)" stroke="#edcc83" stroke-width="1"/>

        <!-- Lower Structural Inter-Cabinet Pipes -->
        <rect x="440" y="366" width="22" height="12" fill="url(#steelV)"/>
        <rect x="812" y="366" width="22" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: ZONE A — TELEGRAPH RECEIVER & CHARACTER TAPE DECK       -->
      <!-- x: 22..442, y: 88..422                                           -->
      <!-- ================================================================ -->
      <g id="layer-zone-a">
        <!-- Main Enamel Cabinet -->
        <rect x="22" y="88" width="420" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="29" y="95" width="406" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M22 108 L22 88 L42 88 L42 94 L28 94 L28 108 Z"/>
          <path d="M442 108 L442 88 L422 88 L422 94 L436 94 L436 108 Z"/>
          <path d="M22 402 L22 422 L42 422 L42 416 L28 416 L28 402 Z"/>
          <path d="M442 402 L442 422 L422 422 L422 416 L436 416 L436 402 Z"/>
        </g>

        <!-- Zone A Title Plaque -->
        <rect x="38" y="98" width="226" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="41" y="101" width="220" height="18" rx="2" fill="#182220"/>
        <text x="151" y="114" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">通讯接收器 · 字符信号输入卷带</text>

        <!-- Bounded Input Format Badge -->
        <rect x="274" y="99" width="152" height="22" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1"/>
        <text x="350" y="113" text-anchor="middle" fill="#8ee6cd" font-size="10.2" class="svg-mono">scanf("%80s %1s")</text>

        <!-- Recessed Mechanical Bay -->
        <rect x="36" y="128" width="392" height="282" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.5"/>

        <!-- UPPER-LEFT: Telegraph Coil & Master Relay Knife Switch -->
        <g id="telegraph-receiver" transform="translate(44, 136)">
          <rect x="0" y="0" width="106" height="80" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2"/>
          <text x="53" y="14" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">载波接收线圈</text>

          <!-- Copper Reception Coil -->
          <rect x="12" y="22" width="32" height="44" rx="4" fill="url(#copperH)" stroke="#422618" stroke-width="1.1"/>
          <g stroke="#3d2215" stroke-width="1.2" opacity="0.72">
            <line x1="13" y1="29" x2="43" y2="29"/><line x1="13" y1="36" x2="43" y2="36"/>
            <line x1="13" y1="43" x2="43" y2="43"/><line x1="13" y1="50" x2="43" y2="50"/>
            <line x1="13" y1="57" x2="43" y2="57"/>
          </g>
          <rect x="10" y="19" width="36" height="5" rx="1.5" fill="url(#brassH)"/>
          <rect x="10" y="64" width="36" height="5" rx="1.5" fill="url(#brassH)"/>
          <circle id="coil-halo" cx="28" cy="44" r="22" fill="url(#haloSea)" opacity="0"/>

          <!-- Master Relay Knife Lever -->
          <g transform="translate(76, 58)">
            <rect x="-14" y="-30" width="28" height="36" rx="3" fill="#0f1614" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-3" y="-26" width="6" height="26" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-26" r="4.5" fill="#fb9873" stroke="#4d2417" stroke-width="1"/>
            </g>
            <circle cx="0" cy="0" r="4.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle id="relay-led" cx="0" cy="-34" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          </g>
          <text id="relay-status-txt" x="76" y="75" text-anchor="middle" fill="#9fa8a3" font-size="8.5" class="svg-mono">STANDBY</text>
        </g>

        <!-- UPPER-RIGHT: Input Signal Contract Plate (Public Sample: aAaB a) -->
        <g id="input-contract-card" transform="translate(158, 136)">
          <rect x="0" y="0" width="262" height="80" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">公开样例电文载荷（无空格 ASCII · 1..80）</text>

          <!-- Word Readout Box -->
          <rect x="10" y="22" width="128" height="34" rx="4" fill="#0d1412" stroke="#8b693b" stroke-width="1.2"/>
          <text x="18" y="34" fill="#8ee6cd" font-size="8.5" class="svg-mono">char s[85]</text>
          <text x="18" y="50" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">"aAaB\\0"</text>

          <!-- Target Char Box -->
          <rect x="146" y="22" width="106" height="34" rx="4" fill="#0d1412" stroke="#8b693b" stroke-width="1.2"/>
          <text x="154" y="34" fill="#edcc83" font-size="8.5" class="svg-mono">target[0]</text>
          <text x="154" y="50" fill="#edcc83" font-size="14" font-weight="700" class="svg-mono">'a' (97)</text>

          <!-- Bottom Legend Strip -->
          <text x="10" y="71" fill="#c2bca8" font-size="9.5" class="svg-sans">规则：遇 '\\0' 停止 · 'a'≠'A' 严格区分大小写 · 期望输出 2</text>
        </g>

        <!-- HORIZONTAL READING HEAD RAIL & LEADSCREW (y: 228..252) -->
        <g id="tape-rail-assembly">
          <rect x="46" y="226" width="14" height="30" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="404" y="226" width="14" height="30" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="60" y="228" width="344" height="5" fill="url(#steelV)"/>
          <rect x="60" y="237" width="344" height="7" fill="url(#brassV)"/>
          <!-- Animated Helical Leadscrew Threads -->
          <g clip-path="url(#leadscrewClip)">
            <g id="leadscrew-threads" stroke="#5c4322" stroke-width="1.5" opacity="0.72">
              <line x1="56" y1="236" x2="62" y2="245"/><line x1="68" y1="236" x2="74" y2="245"/>
              <line x1="80" y1="236" x2="86" y2="245"/><line x1="92" y1="236" x2="98" y2="245"/>
              <line x1="104" y1="236" x2="110" y2="245"/><line x1="116" y1="236" x2="122" y2="245"/>
              <line x1="128" y1="236" x2="134" y2="245"/><line x1="140" y1="236" x2="146" y2="245"/>
              <line x1="152" y1="236" x2="158" y2="245"/><line x1="164" y1="236" x2="170" y2="245"/>
              <line x1="176" y1="236" x2="182" y2="245"/><line x1="188" y1="236" x2="194" y2="245"/>
              <line x1="200" y1="236" x2="206" y2="245"/><line x1="212" y1="236" x2="218" y2="245"/>
              <line x1="224" y1="236" x2="230" y2="245"/><line x1="236" y1="236" x2="242" y2="245"/>
              <line x1="248" y1="236" x2="254" y2="245"/><line x1="260" y1="236" x2="266" y2="245"/>
              <line x1="272" y1="236" x2="278" y2="245"/><line x1="284" y1="236" x2="290" y2="245"/>
              <line x1="296" y1="236" x2="302" y2="245"/><line x1="308" y1="236" x2="314" y2="245"/>
              <line x1="320" y1="236" x2="326" y2="245"/><line x1="332" y1="236" x2="338" y2="245"/>
              <line x1="344" y1="236" x2="350" y2="245"/><line x1="356" y1="236" x2="362" y2="245"/>
              <line x1="368" y1="236" x2="374" y2="245"/><line x1="380" y1="236" x2="386" y2="245"/>
              <line x1="392" y1="236" x2="398" y2="245"/><line x1="404" y1="236" x2="410" y2="245"/>
            </g>
          </g>
          <rect x="60" y="247" width="344" height="5" fill="url(#steelV)"/>
        </g>

        <!-- PERFORATED CHARACTER SIGNAL TAPE & SPROCKET REELS (y: 294..378) -->
        <g id="character-tape-deck">
          <!-- Tape Guide Bed -->
          <rect x="46" y="290" width="372" height="92" rx="6" fill="#0d1412" stroke="#574e3d" stroke-width="1.4"/>

          <!-- Left Feed Sprocket Reel (center x=66, y=336) -->
          <g id="reel-left" transform="translate(66, 336)">
            <circle cx="0" cy="0" r="21" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="14" fill="#182220" stroke="#9d7948" stroke-width="1.2"/>
            <g stroke="#edcc83" stroke-width="1.6">
              <line x1="-13" y1="0" x2="13" y2="0"/>
              <line x1="0" y1="-13" x2="0" y2="13"/>
              <line x1="-9" y1="-9" x2="9" y2="9"/>
              <line x1="-9" y1="9" x2="9" y2="-9"/>
            </g>
            <circle cx="0" cy="0" r="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          </g>

          <!-- Right Take-up Sprocket Reel (center x=404, y=336) -->
          <g id="reel-right" transform="translate(404, 336)">
            <circle cx="0" cy="0" r="16" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="10" fill="#182220" stroke="#9d7948" stroke-width="1.1"/>
            <g stroke="#edcc83" stroke-width="1.5">
              <line x1="-9" y1="0" x2="9" y2="0"/>
              <line x1="0" y1="-9" x2="0" y2="9"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          </g>

          <!-- Continuous Perforated Telegraph Character Tape Ribbon -->
          <rect x="86" y="297" width="308" height="78" rx="3" fill="url(#tapeStripGrad)" stroke="#7c633c" stroke-width="1.4"/>
          <!-- Sprocket Perforation Holes (Top & Bottom edges) -->
          <g fill="#141d1b" stroke="#8b7349" stroke-width="0.6">
            <rect x="94" y="300" width="6" height="4" rx="1"/><rect x="114" y="300" width="6" height="4" rx="1"/>
            <rect x="134" y="300" width="6" height="4" rx="1"/><rect x="154" y="300" width="6" height="4" rx="1"/>
            <rect x="174" y="300" width="6" height="4" rx="1"/><rect x="194" y="300" width="6" height="4" rx="1"/>
            <rect x="214" y="300" width="6" height="4" rx="1"/><rect x="234" y="300" width="6" height="4" rx="1"/>
            <rect x="254" y="300" width="6" height="4" rx="1"/><rect x="274" y="300" width="6" height="4" rx="1"/>
            <rect x="294" y="300" width="6" height="4" rx="1"/><rect x="314" y="300" width="6" height="4" rx="1"/>
            <rect x="334" y="300" width="6" height="4" rx="1"/><rect x="354" y="300" width="6" height="4" rx="1"/>
            <rect x="374" y="300" width="6" height="4" rx="1"/>

            <rect x="94" y="368" width="6" height="4" rx="1"/><rect x="114" y="368" width="6" height="4" rx="1"/>
            <rect x="134" y="368" width="6" height="4" rx="1"/><rect x="154" y="368" width="6" height="4" rx="1"/>
            <rect x="174" y="368" width="6" height="4" rx="1"/><rect x="194" y="368" width="6" height="4" rx="1"/>
            <rect x="214" y="368" width="6" height="4" rx="1"/><rect x="234" y="368" width="6" height="4" rx="1"/>
            <rect x="254" y="368" width="6" height="4" rx="1"/><rect x="274" y="368" width="6" height="4" rx="1"/>
            <rect x="294" y="368" width="6" height="4" rx="1"/><rect x="314" y="368" width="6" height="4" rx="1"/>
            <rect x="334" y="368" width="6" height="4" rx="1"/><rect x="354" y="368" width="6" height="4" rx="1"/>
            <rect x="374" y="368" width="6" height="4" rx="1"/>
          </g>

          <!-- FIVE CHARACTER SLOTS: s[0]='a', s[1]='A', s[2]='a', s[3]='B', s[4]='\\0' -->
          <!-- Centers: x = 120, 180, 240, 300, 360 -->

          <!-- Slot 0: s[0] = 'a' (ASCII 97, MATCH) -->
          <g id="slot-0" transform="translate(120, 336)">
            <ellipse id="slot-halo-0" cx="0" cy="0" rx="34" ry="36" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-25" y="-28" width="50" height="56" rx="4" fill="#182220" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-0" x="-26.5" y="-29.5" width="53" height="59" rx="5" fill="none" stroke="#b9f6a1" stroke-width="2.6" opacity="0"/>
            <text x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">a</text>
            <text x="0" y="21" text-anchor="middle" fill="#8ee6cd" font-size="8.5" class="svg-mono">ASC 97</text>
            <circle id="slot-dot-0" cx="17" cy="-20" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-21" y="50" width="42" height="16" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
            <text x="0" y="61.5" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700" class="svg-mono">s[0]</text>
          </g>

          <!-- Slot 1: s[1] = 'A' (ASCII 65, CASE MISMATCH) -->
          <g id="slot-1" transform="translate(180, 336)">
            <ellipse id="slot-halo-1" cx="0" cy="0" rx="34" ry="36" fill="url(#haloGold)" opacity="0"/>
            <rect x="-25" y="-28" width="50" height="56" rx="4" fill="#182220" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-1" x="-26.5" y="-29.5" width="53" height="59" rx="5" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0"/>
            <text x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">A</text>
            <text x="0" y="21" text-anchor="middle" fill="#edcc83" font-size="8.5" class="svg-mono">ASC 65</text>
            <circle id="slot-dot-1" cx="17" cy="-20" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-21" y="50" width="42" height="16" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
            <text x="0" y="61.5" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700" class="svg-mono">s[1]</text>
          </g>

          <!-- Slot 2: s[2] = 'a' (ASCII 97, MATCH) -->
          <g id="slot-2" transform="translate(240, 336)">
            <ellipse id="slot-halo-2" cx="0" cy="0" rx="34" ry="36" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-25" y="-28" width="50" height="56" rx="4" fill="#182220" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-2" x="-26.5" y="-29.5" width="53" height="59" rx="5" fill="none" stroke="#b9f6a1" stroke-width="2.6" opacity="0"/>
            <text x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">a</text>
            <text x="0" y="21" text-anchor="middle" fill="#8ee6cd" font-size="8.5" class="svg-mono">ASC 97</text>
            <circle id="slot-dot-2" cx="17" cy="-20" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-21" y="50" width="42" height="16" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
            <text x="0" y="61.5" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700" class="svg-mono">s[2]</text>
          </g>

          <!-- Slot 3: s[3] = 'B' (ASCII 66, NOT MATCH) -->
          <g id="slot-3" transform="translate(300, 336)">
            <ellipse id="slot-halo-3" cx="0" cy="0" rx="34" ry="36" fill="url(#haloGold)" opacity="0"/>
            <rect x="-25" y="-28" width="50" height="56" rx="4" fill="#182220" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-3" x="-26.5" y="-29.5" width="53" height="59" rx="5" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0"/>
            <text x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">B</text>
            <text x="0" y="21" text-anchor="middle" fill="#c2bca8" font-size="8.5" class="svg-mono">ASC 66</text>
            <circle id="slot-dot-3" cx="17" cy="-20" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-21" y="50" width="42" height="16" rx="2.5" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1"/>
            <text x="0" y="61.5" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700" class="svg-mono">s[3]</text>
          </g>

          <!-- Slot 4: s[4] = '\\0' (DISTINCT NULL TERMINATOR STOP MARKER) -->
          <g id="slot-4" transform="translate(360, 336)">
            <ellipse id="slot-halo-4" cx="0" cy="0" rx="34" ry="36" fill="url(#haloSea)" opacity="0"/>
            <!-- Beveled Dark Steel Terminator Housing (visually distinct from data slots) -->
            <rect x="-25" y="-28" width="50" height="56" rx="4" fill="#131c1a" stroke="#8ee6cd" stroke-width="1.6" stroke-dasharray="4,2"/>
            <rect x="-21" y="-24" width="42" height="48" rx="3" fill="#1c2724" stroke="#9d7948" stroke-width="1"/>
            <rect id="slot-outline-4" x="-26.5" y="-29.5" width="53" height="59" rx="5" fill="none" stroke="#8ee6cd" stroke-width="2.6" opacity="0"/>
            <text x="0" y="4" text-anchor="middle" fill="#8ee6cd" font-size="20" font-weight="700" class="svg-mono">\\0</text>
            <text x="0" y="19" text-anchor="middle" fill="#edcc83" font-size="8.2" font-weight="700" class="svg-sans">终止符</text>
            <circle id="slot-dot-4" cx="17" cy="-20" r="3.4" fill="#2c3a34" stroke="#8ee6cd" stroke-width="0.9"/>
            <!-- End-Stop Mechanical Trip Latch above s[4] -->
            <g id="null-trip-latch" transform="translate(0, -44) rotate(0)">
              <rect x="-18" y="-8" width="36" height="11" rx="2.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              <text x="0" y="0" text-anchor="middle" fill="#182220" font-size="7.5" font-weight="700" class="svg-mono">STOP</text>
            </g>
            <!-- Distinct Terminator Index Plaque -->
            <rect x="-23" y="50" width="46" height="16" rx="2.5" fill="#162422" stroke="#8ee6cd" stroke-width="1.1"/>
            <text x="0" y="61.5" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">s[4]</text>
          </g>
        </g>

        <!-- SLIDING OPTICAL / MECHANICAL READING HEAD CARRIAGE -->
        <!-- Park x = 74; slots x = 120, 180, 240, 300, 360 -->
        <g id="read-head-carriage" transform="translate(74, 240)">
          <!-- Optical Reading Beam Cone (visible when probing a slot) -->
          <polygon id="scan-cone" points="-8,38 8,38 22,68 -22,68" fill="url(#scanConeGrad)" opacity="0"/>
          <!-- Telescoping Optical Reader Probe -->
          <g id="read-probe" transform="translate(0, 0)">
            <rect x="-5" y="12" width="10" height="22" fill="url(#steelH)" stroke="#141a18" stroke-width="0.9"/>
            <rect x="-9" y="30" width="18" height="7" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <ellipse cx="0" cy="39" rx="6" ry="3" fill="#8ee6cd" stroke="#4c381e" stroke-width="0.8"/>
            <circle id="probe-spark" cx="0" cy="40" r="10" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <!-- Carriage Brass Turret Body -->
          <rect x="-19" y="-15" width="38" height="30" rx="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-13" y="-10" width="26" height="20" rx="3" fill="#1b2622" stroke="#7d643d" stroke-width="1"/>
          <circle cx="-11" cy="-9" r="1.7" fill="#edcc83"/>
          <circle cx="11" cy="-9" r="1.7" fill="#edcc83"/>
          <circle id="carriage-led" cx="0" cy="0" r="4.8" fill="#3a4a43" stroke="#9d7948" stroke-width="1"/>
          <!-- Park Lock Pin (engaged in idle_fault & compile_error) -->
          <g id="head-lock-pin" transform="translate(0, 0)">
            <rect x="-3.5" y="-24" width="7" height="11" rx="1.5" fill="#fb9873" stroke="#5a2c1c" stroke-width="1"/>
          </g>
        </g>

        <!-- Runtime Error Emergency Rail Brake Caliper & Sparks -->
        <g id="tape-brake" transform="translate(216, 240)" opacity="0">
          <rect x="-25" y="-21" width="10" height="42" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.2"/>
          <rect x="15" y="-21" width="10" height="42" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.2"/>
          <rect x="-21" y="-25" width="42" height="8" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.2"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-18" y1="12" x2="-30" y2="24"/>
            <line x1="-12" y1="16" x2="-18" y2="31"/>
            <line x1="16" y1="12" x2="29" y2="22"/>
            <line x1="10" y1="16" x2="18" y2="30"/>
            <line x1="0" y1="-26" x2="8" y2="-38" stroke="#fb9873"/>
          </g>
        </g>

        <!-- Right-edge Signal Bus Junction Box -->
        <g transform="translate(426, 232)">
          <rect x="0" y="-22" width="18" height="44" rx="3" fill="url(#brassV)" stroke="#4f3b20" stroke-width="1.2"/>
          <circle id="zone-a-port-led" cx="9" cy="0" r="4" fill="#2c3a34" stroke="#4f3b20" stroke-width="0.9"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2B: SIGNAL CONDUIT (ZONE A -> ZONE B)                      -->
      <!-- ================================================================ -->
      <g id="layer-bus-ab">
        <path d="M 444 232 L 460 232" stroke="#111917" stroke-width="16"/>
        <path d="M 444 232 L 460 232" stroke="url(#brassV)" stroke-width="10"/>
        <path id="bus-ab-core" d="M 444 232 L 460 232" stroke="#354840" stroke-width="4" stroke-linecap="round"/>
        <circle id="bus-ab-pulse" cx="444" cy="232" r="4.5" fill="#b9f6a1" opacity="0"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: ZONE B — CASE-SENSITIVE COMPARATOR & CLASSIFIER TURRET  -->
      <!-- x: 460..814, y: 88..422                                          -->
      <!-- ================================================================ -->
      <g id="layer-zone-b">
        <!-- Main Enamel Cabinet -->
        <rect x="460" y="88" width="354" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="467" y="95" width="340" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M460 108 L460 88 L480 88 L480 94 L466 94 L466 108 Z"/>
          <path d="M814 108 L814 88 L794 88 L794 94 L808 94 L808 108 Z"/>
          <path d="M460 402 L460 422 L480 422 L480 416 L466 416 L466 402 Z"/>
          <path d="M814 402 L814 422 L794 422 L794 416 L808 416 L808 402 Z"/>
        </g>

        <!-- Zone B Header Plaque & Dynamic Mode Badge -->
        <rect x="476" y="98" width="196" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="479" y="101" width="190" height="18" rx="2" fill="#182220"/>
        <text x="574" y="114" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">字符识别与大小写比对主机</text>

        <rect id="host-mode-bg" x="680" y="99" width="118" height="22" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="739" y="113" text-anchor="middle" fill="#8ee6cd" font-size="10.2" font-weight="700" class="svg-sans">待检状态</text>

        <!-- Left Bayonet Input Port -->
        <g transform="translate(460, 232)">
          <rect x="-4" y="-22" width="18" height="44" rx="3" fill="url(#brassV)" stroke="#4f3b20" stroke-width="1.2"/>
          <circle id="zone-b-port-led" cx="5" cy="0" r="4" fill="#2c3a34" stroke="#4f3b20" stroke-width="0.9"/>
        </g>

        <!-- UPPER SUB-PANEL: TARGET CHARACTER DRUM + CASE-SENSITIVE INTERLOCK -->
        <!-- Left: Target Character Reference Drum -->
        <g transform="translate(476, 130)">
          <rect x="0" y="0" width="154" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">目标字符基准筒</text>
          <rect x="10" y="22" width="58" height="32" rx="4" fill="#0d1412" stroke="#9d7948" stroke-width="1.4"/>
          <text id="target-drum-val" x="39" y="44" text-anchor="middle" fill="#edcc83" font-size="18" font-weight="700" class="svg-mono">--</text>
          <!-- Indexing Gear -->
          <g id="target-gear" transform="translate(106, 38)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#513c1f" stroke-width="1.2"/>
            <g stroke="#513c1f" stroke-width="2">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
            <circle cx="0" cy="0" r="2.8" fill="#edcc83"/>
          </g>
          <circle id="target-led" cx="140" cy="12" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- Right: Case-Sensitive Mechanical Interlock -->
        <g transform="translate(638, 130)">
          <rect x="0" y="0" width="160" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">大小写精密校验闸</text>
          <rect x="10" y="23" width="140" height="30" rx="4" fill="#131c1a" stroke="#5b523e" stroke-width="1.2"/>
          <!-- Toggle Pill -->
          <rect x="16" y="29" width="44" height="18" rx="9" fill="#1b2e26" stroke="#8ee6cd" stroke-width="1.1"/>
          <circle id="case-lock-knob" cx="48" cy="38" r="6.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <text x="68" y="37" fill="#f4edda" font-size="9.5" font-weight="700" class="svg-sans">区分大小写</text>
          <text x="68" y="48" fill="#8ee6cd" font-size="8.5" class="svg-mono">'a'(97) ≠ 'A'(65)</text>
          <circle id="case-led" cx="146" cy="12" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- CENTER COMPARATOR CHAMBER: s[i] == target & '\\0' STOP DETECTOR -->
        <g id="comparator-chamber" transform="translate(476, 200)">
          <rect x="0" y="0" width="322" height="142" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.5"/>
          <text x="161" y="16" text-anchor="middle" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans" letter-spacing="0.05em">机械精确比对机构 · s[i] == target[0]</text>

          <!-- Left Chamber: Current Character s[i] -->
          <rect x="16" y="26" width="84" height="64" rx="5" fill="#111917" stroke="#8b693b" stroke-width="1.4"/>
          <text id="cmp-idx-label" x="58" y="40" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">s[i]</text>
          <text id="cmp-char-val" x="58" y="69" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">--</text>
          <text id="cmp-char-asc" x="58" y="84" text-anchor="middle" fill="#9fa8a3" font-size="8.5" class="svg-mono">ASCII --</text>

          <!-- Right Chamber: Target Reference -->
          <rect x="222" y="26" width="84" height="64" rx="5" fill="#111917" stroke="#8b693b" stroke-width="1.4"/>
          <text x="264" y="40" text-anchor="middle" fill="#edcc83" font-size="9.5" class="svg-mono">target</text>
          <text id="cmp-target-val" x="264" y="69" text-anchor="middle" fill="#edcc83" font-size="25" font-weight="700" class="svg-mono">--</text>
          <text id="cmp-target-asc" x="264" y="84" text-anchor="middle" fill="#b7aa89" font-size="8.5" class="svg-mono">ASCII --</text>

          <!-- Central Mechanical Escapement Rocker & Optical Lens -->
          <g transform="translate(161, 58)">
            <circle id="cmp-halo" cx="0" cy="0" r="36" fill="url(#haloGreen)" opacity="0"/>
            <!-- Rocker Arm -->
            <g id="cmp-rocker" transform="rotate(0)">
              <rect x="-48" y="-4" width="96" height="8" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              <circle cx="-40" cy="0" r="4" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
              <circle cx="40" cy="0" r="4" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
            </g>
            <!-- Central Lens -->
            <circle cx="0" cy="0" r="22" fill="#131c1a" stroke="url(#brassV)" stroke-width="3"/>
            <text id="cmp-op-text" x="0" y="6" text-anchor="middle" fill="#f4edda" font-size="16" font-weight="700" class="svg-mono">==</text>
          </g>

          <!-- Bottom Verdict & Reject Vane Readout Bar -->
          <rect x="16" y="100" width="290" height="32" rx="4" fill="#141d1b" stroke="#534c3c" stroke-width="1.2"/>
          <circle id="cmp-res-led" cx="32" cy="116" r="5.5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <text id="cmp-res-text" x="168" y="120" text-anchor="middle" fill="#d9d1be" font-size="11" font-weight="700" class="svg-sans">等待卷带字符信号输入</text>
        </g>

        <!-- LOWER MESHING GEAR TRAIN & COUNT IMPULSE LINKAGE -->
        <g id="drive-assembly" transform="translate(476, 350)">
          <rect x="0" y="0" width="322" height="60" rx="5" fill="#131c1a" stroke="#564e3e" stroke-width="1.3"/>
          <text x="12" y="15" fill="#9d7948" font-size="9.5" font-weight="700" class="svg-sans">传动齿轮组与匹配计数推杆</text>
          <text id="drive-rpm-text" x="310" y="15" text-anchor="end" fill="#8ee6cd" font-size="9.2" class="svg-mono">待机 0 RPM</text>

          <!-- Steel Shaft -->
          <rect x="14" y="33" width="292" height="9" rx="2" fill="url(#steelV)"/>

          <!-- Gear A (Left) -->
          <g id="drive-gear-a" transform="translate(56, 37)">
            <circle cx="0" cy="0" r="16" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-18" y1="0" x2="18" y2="0"/><line x1="0" y1="-18" x2="0" y2="18"/>
              <line x1="-13" y1="-13" x2="13" y2="13"/><line x1="-13" y1="13" x2="13" y2="-13"/>
            </g>
            <circle cx="0" cy="0" r="8" fill="#182220" stroke="#edcc83" stroke-width="1.2"/>
          </g>

          <!-- Gear B (Middle, counter-rotating) -->
          <g id="drive-gear-b" transform="translate(102, 37)">
            <circle cx="0" cy="0" r="13" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-15" y1="0" x2="15" y2="0"/><line x1="0" y1="-15" x2="0" y2="15"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="6" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>

          <!-- Impulse Trigger Cam (Right) -->
          <g id="trigger-cam" transform="translate(232, 37)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <rect x="0" y="-4" width="22" height="8" rx="2" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
            <circle cx="0" cy="0" r="6" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>

          <!-- Horizontal Push Rod Driving Zone C's Counter -->
          <g id="trigger-rod" transform="translate(0, 0)">
            <rect x="248" y="33" width="102" height="8" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle cx="348" cy="37" r="4" fill="#edcc83"/>
          </g>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="466" y="196" width="342" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="466" y="334" width="342" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="524" y="226" width="226" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="530" y="232" width="214" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="637" y="260" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="637" y="282" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">载波继电器未闭合 · 译码主机未启动</text>
            <text x="637" y="298" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="518" y="230" width="238" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="637" y="259" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="637" y="280" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">读头中途刹停 · 计数器已冻结</text>
          <text x="637" y="297" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO VALID OUTPUT</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3B: SIGNAL CONDUIT (ZONE B -> ZONE C)                      -->
      <!-- ================================================================ -->
      <g id="layer-bus-bc">
        <path d="M 814 182 L 832 182" stroke="#111917" stroke-width="14"/>
        <path d="M 814 182 L 832 182" stroke="url(#brassV)" stroke-width="8"/>
        <path id="bus-bc-core" d="M 814 182 L 832 182" stroke="#354840" stroke-width="3.5" stroke-linecap="round"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: ZONE C — DRUM COUNTER & SIGNAL RESTORATION BAY          -->
      <!-- x: 832..1138, y: 88..422                                         -->
      <!-- ================================================================ -->
      <g id="layer-zone-c">
        <!-- Main Enamel Cabinet -->
        <rect x="832" y="88" width="306" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="839" y="95" width="292" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M832 108 L832 88 L852 88 L852 94 L838 94 L838 108 Z"/>
          <path d="M1138 108 L1138 88 L1118 88 L1118 94 L1132 94 L1132 108 Z"/>
          <path d="M832 402 L832 422 L852 422 L852 416 L838 416 L838 402 Z"/>
          <path d="M1138 402 L1138 422 L1118 422 L1118 416 L1132 416 L1132 402 Z"/>
        </g>

        <!-- Zone C Nameplate -->
        <rect x="848" y="98" width="274" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="851" y="101" width="268" height="18" rx="2" fill="#182220"/>
        <text x="985" y="114" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">独立统计计数仪与通讯恢复台</text>

        <!-- UPPER SECTION (ALWAYS VISIBLE ABOVE SEALING SHUTTER): COUNTER + PUBLIC SAMPLE 1 -->
        <g id="counter-and-public">
          <rect x="848" y="128" width="274" height="102" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="860" y="142" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">独立计数滚轮 (cnt)</text>

          <!-- Vertical Brass Counter Bezel -->
          <rect x="890" y="142" width="80" height="82" rx="6" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.5"/>
          <rect x="896" y="146" width="68" height="74" rx="4" fill="#0d1412"/>

          <!-- Clip-Masked Vertical Rolling Ivory Drum: 0, 1, 2, 3, blank (74px per slot) -->
          <g clip-path="url(#counterDrumClip)">
            <g id="counter-drum" transform="translate(0, 0)">
              <!-- Slot 0: 0 -->
              <rect x="898" y="148" width="64" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="898" y1="183" x2="962" y2="183" stroke="#c8b996" stroke-width="1"/>
              <text x="930" y="199" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">0</text>
              <!-- Slot 1: 1 -->
              <rect x="898" y="222" width="64" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="898" y1="257" x2="962" y2="257" stroke="#c8b996" stroke-width="1"/>
              <text x="930" y="273" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">1</text>
              <!-- Slot 2: 2 -->
              <rect x="898" y="296" width="64" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="898" y1="331" x2="962" y2="331" stroke="#c8b996" stroke-width="1"/>
              <text x="930" y="347" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">2</text>
              <!-- Slot 3: 3 -->
              <rect x="898" y="370" width="64" height="70" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="898" y1="405" x2="962" y2="405" stroke="#c8b996" stroke-width="1"/>
              <text x="930" y="421" text-anchor="middle" fill="#182220" font-size="44" font-weight="700" class="svg-mono">3</text>
              <!-- Slot 4: blank -->
              <rect x="898" y="444" width="64" height="70" rx="3" fill="#2a312d"/>
              <text x="930" y="492" text-anchor="middle" fill="#fb9873" font-size="30" font-weight="700" class="svg-mono">--</text>
            </g>
            <rect x="896" y="146" width="68" height="11" fill="#000" opacity="0.25"/>
            <rect x="896" y="209" width="68" height="11" fill="#000" opacity="0.28"/>
          </g>

          <!-- Counter Side Brass Label -->
          <text x="872" y="176" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">CNT</text>
          <text x="872" y="191" text-anchor="middle" fill="#b7aa89" font-size="9" class="svg-mono">=='a'</text>

          <!-- Mechanical Lock Pawl (棘爪) -->
          <g id="counter-lock-pawl" transform="translate(974, 162) rotate(-28)">
            <rect x="-4" y="-5" width="22" height="10" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle cx="13" cy="0" r="2.8" fill="#182220"/>
          </g>

          <!-- Public Sample 1 Indicator (Remains GREEN & UNCOVERED in hidden_fail!) -->
          <g transform="translate(1002, 138)">
            <rect x="0" y="0" width="110" height="84" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="55" y="16" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">公开首例 public-01</text>
            <text x="55" y="29" text-anchor="middle" fill="#b7aa89" font-size="8.8" class="svg-mono">aAaB a → 2</text>
            <circle id="pub-lamp-halo" cx="55" cy="51" r="18" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="55" cy="51" r="9.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.5"/>
            <text id="pub-lamp-label" x="55" y="75" text-anchor="middle" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: SIGNAL RESTORATION BAY (Covered by Opaque Shutter in hidden_fail) -->
        <g id="restoration-bay">
          <rect x="848" y="238" width="274" height="172" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Left-Top: Carrier Signal Restoration Oscilloscope & Triode Vacuum Tubes -->
          <g transform="translate(858, 246)">
            <text x="0" y="9" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">载波信号恢复仪</text>
            <rect x="0" y="12" width="118" height="44" rx="4" fill="#0b1210" stroke="#7d643d" stroke-width="1.3"/>
            <!-- Subtle Grid -->
            <g stroke="#1e2f29" stroke-width="0.8">
              <line x1="4" y1="34" x2="114" y2="34"/>
              <line x1="30" y1="14" x2="30" y2="54"/>
              <line x1="59" y1="14" x2="59" y2="54"/>
              <line x1="88" y1="14" x2="88" y2="54"/>
            </g>
            <!-- Pre-allocated Signal Waveforms (toggled via opacity & transform) -->
            <g clip-path="url(#scopeClip)">
              <!-- Fault / Static Jagged Wave -->
              <polyline id="wave-fault" points="862,278 874,274 882,285 894,269 904,288 916,275 926,283 938,270 950,286 962,276 972,279"
                        transform="translate(-858, -246)" fill="none" stroke="#fb9873" stroke-width="1.8" opacity="0.85"/>
              <!-- Clean Restored Harmonic Carrier Wave -->
              <path id="wave-clean" d="M 852 278 Q 866 260 880 278 T 908 278 T 936 278 T 964 278 T 992 278"
                    transform="translate(-858, -246)" fill="none" stroke="#b9f6a1" stroke-width="2.2" opacity="0"/>
              <!-- Cold Flatline (compile_error / runtime brake) -->
              <line id="wave-flat" x1="4" y1="34" x2="114" y2="34" stroke="#6c7873" stroke-width="1.6" opacity="0"/>
            </g>
          </g>

          <!-- Right-Top: Telegraph Output Slip Slot & Vacuum Tube Lamp -->
          <g>
            <text x="988" y="255" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">译码输出纸条 (stdout)</text>
            <rect x="986" y="260" width="124" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
            <g clip-path="url(#slipSlotClip)">
              <g id="output-slip" transform="translate(0, -38)">
                <rect x="994" y="266" width="108" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
                <text id="output-slip-text" x="1048" y="285" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">stdout: 2</text>
              </g>
            </g>
          </g>

          <!-- Acceptance & Station Status Card -->
          <rect id="accept-card-bg" x="858" y="310" width="254" height="90" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <!-- Miniature Twin Glass Vacuum Tubes on left side of card -->
          <g transform="translate(877, 336)">
            <circle id="accept-halo" cx="0" cy="0" r="20" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-7" y="-13" width="14" height="22" rx="7" fill="url(#tubeGlass)" stroke="#8b693b" stroke-width="1.1"/>
            <circle id="accept-led" cx="0" cy="-2" r="4.8" fill="#2a3832"/>
            <rect x="-8" y="8" width="16" height="5" rx="1.5" fill="url(#brassV)"/>
          </g>
          <text id="accept-title" x="898" y="335" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">译码站待检</text>
          <line x1="868" y1="354" x2="1102" y2="354" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="870" y="372" fill="#8ee6cd" font-size="10.2" class="svg-mono">期望输出: 2  (aAaB 中 'a' 出现 2 次)</text>
          <text id="accept-line2" x="870" y="390" fill="#d9d1be" font-size="9.8" class="svg-sans">等待载波接通与字符统计程序验收</text>

          <!-- 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail -->
          <g clip-path="url(#shutterBayClip)">
            <!-- y = -184 (retracted) -> y = 0 (fully sealed over x:844..1126, y:236..414) -->
            <g id="hidden-seal-shutter" transform="translate(0, -184)">
              <!-- 100% Opaque Solid Backing -->
              <rect x="844" y="236" width="282" height="178" fill="#261d13"/>
              <!-- Heavy Ribbed Brass Bulkhead Plate -->
              <rect x="846" y="238" width="278" height="174" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2"/>
              <g stroke="#4a361b" stroke-width="1.4">
                <line x1="848" y1="258" x2="1122" y2="258"/>
                <line x1="848" y1="278" x2="1122" y2="278"/>
                <line x1="848" y1="370" x2="1122" y2="370"/>
                <line x1="848" y1="390" x2="1122" y2="390"/>
              </g>
              <!-- Corner Locking Bolts -->
              <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
                <circle cx="860" cy="249" r="3.5"/><circle cx="1110" cy="249" r="3.5"/>
                <circle cx="860" cy="400" r="3.5"/><circle cx="1110" cy="400" r="3.5"/>
              </g>
              <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
              <rect x="870" y="264" width="230" height="100" rx="5" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
              <text x="985" y="284" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
              <text id="sealed-count-text" x="985" y="321" text-anchor="middle" fill="#f4edda" font-size="28" font-weight="700" class="svg-mono">1 / 8</text>
              <text x="985" y="338" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-mono">passed / total · 离线模拟预览</text>
              <rect x="912" y="344" width="146" height="15" rx="7.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.1"/>
              <text x="985" y="354.5" text-anchor="middle" fill="#fb9873" font-size="9" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
              <!-- Bottom Brass Pull Lip -->
              <rect x="945" y="397" width="80" height="8" rx="3" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
            </g>
          </g>
          <!-- Top Shutter Housing Slot Lip -->
          <rect x="844" y="233" width="282" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS TRIM & STAGE PLAQUES         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskTop)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.6" opacity="0.75"/>

        <rect x="22" y="433" width="420" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="232" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 字符卷带 s[85] = {'a','A','a','B','\\0'}</text>

        <rect x="460" y="433" width="354" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="637" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · 大小写精确比对 target = 'a'</text>

        <rect x="832" y="433" width="306" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="985" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 独立计数与信号恢复</text>
      </g>
    </svg>
`,Ue=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A5-02 黄铜双向通讯倒带机机械动画">
      <defs>
        <!-- Sky & Tower Wall Gradients -->
        <linearGradient id="towerSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132122"/>
          <stop offset="52%" stop-color="#1a2c2b"/>
          <stop offset="100%" stop-color="#223430"/>
        </linearGradient>

        <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1b2724"/>
          <stop offset="48%" stop-color="#151e1c"/>
          <stop offset="100%" stop-color="#0f1614"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283830"/>
          <stop offset="18%" stop-color="#202e28"/>
          <stop offset="85%" stop-color="#17221e"/>
          <stop offset="100%" stop-color="#111917"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1614"/>
          <stop offset="22%" stop-color="#151f1c"/>
          <stop offset="100%" stop-color="#1a2521"/>
        </linearGradient>

        <!-- Brass Gradients -->
        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#74562e"/>
          <stop offset="22%" stop-color="#c39a57"/>
          <stop offset="50%" stop-color="#edcc83"/>
          <stop offset="78%" stop-color="#9d7948"/>
          <stop offset="100%" stop-color="#644a27"/>
        </linearGradient>

        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#edcc83"/>
          <stop offset="26%" stop-color="#c09855"/>
          <stop offset="74%" stop-color="#896739"/>
          <stop offset="100%" stop-color="#5a4324"/>
        </linearGradient>

        <linearGradient id="brassPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d8b46d"/>
          <stop offset="52%" stop-color="#a47f47"/>
          <stop offset="100%" stop-color="#71552d"/>
        </linearGradient>

        <!-- Dark Steel -->
        <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#596661"/>
          <stop offset="30%" stop-color="#38443f"/>
          <stop offset="76%" stop-color="#212926"/>
          <stop offset="100%" stop-color="#141a18"/>
        </linearGradient>

        <linearGradient id="steelH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e2623"/>
          <stop offset="30%" stop-color="#46524e"/>
          <stop offset="52%" stop-color="#606e69"/>
          <stop offset="78%" stop-color="#2b3532"/>
          <stop offset="100%" stop-color="#18201d"/>
        </linearGradient>

        <!-- Ivory Tape & Output Ribbon -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
        </linearGradient>

        <linearGradient id="tapeStripGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e8ddc2"/>
          <stop offset="14%" stop-color="#f5eedb"/>
          <stop offset="86%" stop-color="#e3d7ba"/>
          <stop offset="100%" stop-color="#c2b18d"/>
        </linearGradient>

        <linearGradient id="outTapeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#182522"/>
          <stop offset="50%" stop-color="#1e2f2a"/>
          <stop offset="100%" stop-color="#141f1c"/>
        </linearGradient>

        <!-- Glass Vacuum Tube -->
        <linearGradient id="tubeGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#96d6c6" stop-opacity="0.28"/>
          <stop offset="28%" stop-color="#f4edda" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#1c2a26" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0.25"/>
        </linearGradient>

        <!-- Lightweight Radial Halos (Zero dynamic blur filters) -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.74"/>
          <stop offset="48%" stop-color="#8ee6cd" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.72"/>
          <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.74"/>
          <stop offset="52%" stop-color="#fb9873" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.68"/>
          <stop offset="55%" stop-color="#9d7948" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <!-- Opaque Sealing Shutter Metal -->
        <linearGradient id="shutterBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7c5e35"/>
          <stop offset="14%" stop-color="#b58d50"/>
          <stop offset="50%" stop-color="#8e6c3c"/>
          <stop offset="86%" stop-color="#6b4f2a"/>
          <stop offset="100%" stop-color="#4d381d"/>
        </linearGradient>

        <!-- Desk Trim -->
        <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ba9254"/>
          <stop offset="18%" stop-color="#9d7948"/>
          <stop offset="38%" stop-color="#5d4628"/>
          <stop offset="100%" stop-color="#2a2015"/>
        </linearGradient>

        <!-- Clip Paths -->
        <clipPath id="centerArchClip">
          <path d="M 412 88 L 412 36 Q 412 10 580 10 Q 748 10 748 36 L 748 88 Z"/>
        </clipPath>
        <clipPath id="leadscrewLClip">
          <rect x="64" y="144" width="268" height="8" rx="2"/>
        </clipPath>
        <clipPath id="leadscrewRClip">
          <rect x="352" y="144" width="386" height="8" rx="2"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="990" y="264" width="116" height="32" rx="3"/>
        </clipPath>
        <clipPath id="scopeClip">
          <rect x="862" y="258" width="110" height="40" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="844" y="236" width="282" height="178" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: BACKGROUND COMMUNICATIONS TOWER VISTA & ARCH WINDOWS    -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#bgWallGrad)"/>

        <!-- Left Arch Window -->
        <path d="M 42 88 L 42 40 Q 42 14 210 14 Q 378 14 378 40 L 378 88 Z" fill="url(#towerSkyGrad)" stroke="#4c4637" stroke-width="2"/>
        <g opacity="0.48" stroke="#47605a" stroke-width="1.2" fill="none">
          <path d="M 64 78 Q 120 62 178 78 L 154 86 L 86 86 Z" fill="#182725" stroke="none"/>
          <line x1="122" y1="36" x2="122" y2="74" stroke="#6d7b74" stroke-width="1.5"/>
          <line x1="110" y1="45" x2="134" y2="45"/>
          <path d="M 122 45 Q 238 62 356 44" stroke="#536862" stroke-width="1" stroke-dasharray="3,2"/>
        </g>

        <!-- Center Arch Window: Twin Bidirectional Relay Masts & Carrier Arc -->
        <path d="M 412 88 L 412 36 Q 412 10 580 10 Q 748 10 748 36 L 748 88 Z" fill="url(#towerSkyGrad)" stroke="#5b523e" stroke-width="2"/>
        <g clip-path="url(#centerArchClip)">
          <path d="M 412 76 Q 478 63 540 72 Q 600 60 666 72 Q 710 64 748 74 L 748 88 L 412 88 Z" fill="#152220" opacity="0.82"/>
          <!-- Twin Opposing Brass Relay Spires symbolizing Bidirectional Rewind -->
          <g id="tower-relay-pair">
            <!-- Left Spire (x=520) -->
            <polygon points="508,86 516,38 524,38 532,86" fill="#1e2d29" stroke="#706246" stroke-width="1.1"/>
            <line x1="513" y1="62" x2="527" y2="62" stroke="#635943" stroke-width="1"/>
            <line x1="520" y1="24" x2="520" y2="38" stroke="#edcc83" stroke-width="1.8"/>
            <path d="M 526 24 Q 533 30 526 36" fill="none" stroke="#edcc83" stroke-width="1.8"/>
            <!-- Right Spire (x=640) -->
            <polygon points="628,86 636,38 644,38 652,86" fill="#1e2d29" stroke="#706246" stroke-width="1.1"/>
            <line x1="633" y1="62" x2="647" y2="62" stroke="#635943" stroke-width="1"/>
            <line x1="640" y1="24" x2="640" y2="38" stroke="#edcc83" stroke-width="1.8"/>
            <path d="M 634 24 Q 627 30 634 36" fill="none" stroke="#edcc83" stroke-width="1.8"/>

            <!-- Bidirectional Carrier Wave Link Between Twin Spires -->
            <path id="tower-link-arc" d="M 530 30 Q 580 14 630 30" fill="none" stroke="#4c625b" stroke-width="1.8" stroke-dasharray="5,3"/>
            <g id="tower-waves" opacity="0">
              <circle id="tower-wave-1" cx="580" cy="24" r="14" fill="none" stroke="#8ee6cd" stroke-width="1.5"/>
              <circle id="tower-wave-2" cx="580" cy="24" r="28" fill="none" stroke="#b9f6a1" stroke-width="1.3"/>
              <circle id="tower-wave-3" cx="580" cy="24" r="44" fill="none" stroke="#edcc83" stroke-width="1.1"/>
            </g>
            <!-- Twin Beacons -->
            <circle id="tower-beacon-l-halo" cx="520" cy="24" r="15" fill="url(#haloGreen)" opacity="0"/>
            <circle id="tower-beacon-r-halo" cx="640" cy="24" r="15" fill="url(#haloGreen)" opacity="0"/>
            <circle id="tower-beacon-l" cx="520" cy="24" r="3.4" fill="#4a5a54" stroke="#edcc83" stroke-width="1"/>
            <circle id="tower-beacon-r" cx="640" cy="24" r="3.4" fill="#4a5a54" stroke="#edcc83" stroke-width="1"/>
          </g>
        </g>

        <!-- Right Arch Window -->
        <path d="M 782 88 L 782 40 Q 782 14 950 14 Q 1118 14 1118 40 L 1118 88 Z" fill="url(#towerSkyGrad)" stroke="#4c4637" stroke-width="2"/>
        <g opacity="0.48" stroke="#47605a" stroke-width="1.2" fill="none">
          <path d="M 976 78 Q 1030 64 1094 78 L 1076 86 L 994 86 Z" fill="#182725" stroke="none"/>
          <line x1="1038" y1="36" x2="1038" y2="74" stroke="#6d7b74" stroke-width="1.5"/>
          <line x1="1028" y1="45" x2="1048" y2="45"/>
          <path d="M 804 46 Q 920 62 1038 45" stroke="#536862" stroke-width="1" stroke-dasharray="3,2"/>
        </g>

        <!-- Overhead Beam & Mullions -->
        <rect x="0" y="0" width="1160" height="9" fill="url(#steelV)"/>
        <rect x="0" y="80" width="1160" height="6" fill="url(#brassV)"/>
        <g stroke="#39443e" stroke-width="1.2">
          <line x1="126" y1="20" x2="126" y2="80"/>
          <line x1="294" y1="20" x2="294" y2="80"/>
          <line x1="866" y1="20" x2="866" y2="80"/>
          <line x1="1034" y1="20" x2="1034" y2="80"/>
        </g>

        <!-- 5 Overhead Tower Carrier Relay Lamps -->
        <g id="tower-lamps">
          <g transform="translate(150, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-0" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-0" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-1" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-1" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-2" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-2" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-3" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-3" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 72)">
            <rect x="-34" y="-7" width="68" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="tlamp-4" x="-26" y="-3.5" width="52" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="tlamp-glow-4" cx="0" cy="4" rx="46" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Inter-Cabinet Structural Bridge Pipes -->
        <rect x="812" y="180" width="22" height="12" fill="url(#brassV)"/>
        <rect x="812" y="366" width="22" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: MAIN WIDE BIDIRECTIONAL REWIND MACHINE (x: 22..814)     -->
      <!-- ================================================================ -->
      <g id="layer-rewind-machine">
        <!-- Wide Main Enamel Chassis -->
        <rect x="22" y="88" width="792" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="29" y="95" width="778" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M22 108 L22 88 L42 88 L42 94 L28 94 L28 108 Z"/>
          <path d="M814 108 L814 88 L794 88 L794 94 L808 94 L808 108 Z"/>
          <path d="M22 402 L22 422 L42 422 L42 416 L28 416 L28 402 Z"/>
          <path d="M814 402 L814 422 L794 422 L794 416 L808 416 L808 402 Z"/>
        </g>

        <!-- Header Nameplate -->
        <rect x="38" y="97" width="256" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="41" y="100" width="250" height="18" rx="2" fill="#182220"/>
        <text x="166" y="113" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">黄铜双向通讯倒带机 · 双端下标机构</text>

        <!-- Live Index Telemetry Pill (Strictly Index Notation, NO Pointer Syntax) -->
        <rect x="304" y="98" width="246" height="22" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1.1"/>
        <text id="index-readout-top" x="427" y="112.5" text-anchor="middle" fill="#8ee6cd" font-size="10.5" font-weight="700" class="svg-mono">n = 5  |  l = 0,  r = 4  (s[l] ↔ s[r])</text>

        <!-- Dynamic Mode Badge -->
        <rect id="host-mode-bg" x="560" y="98" width="238" height="22" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="679" y="112.5" text-anchor="middle" fill="#8ee6cd" font-size="10.4" font-weight="700" class="svg-sans">待检状态</text>

        <!-- UPPER RECESSED BAY: CLAW GUIDE RAIL & ORIGINAL CHARACTER TAPE (y: 126..270) -->
        <rect x="36" y="126" width="762" height="144" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.5"/>

        <!-- Opposing-Thread Bidirectional Leadscrew & Dual Guide Rail -->
        <g id="claw-rail-assembly">
          <rect x="46" y="134" width="16" height="28" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="772" y="134" width="16" height="28" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <!-- Upper & Lower Steel Slide Bars -->
          <rect x="62" y="136" width="710" height="5" fill="url(#steelV)"/>
          <rect x="62" y="155" width="710" height="5" fill="url(#steelV)"/>
          <!-- Center Brass Leadscrew -->
          <rect x="62" y="144" width="710" height="8" fill="url(#brassV)"/>
          <!-- Left Opposing Helix Threads -->
          <g clip-path="url(#leadscrewLClip)">
            <g id="screw-threads-l" stroke="#5c4322" stroke-width="1.5" opacity="0.74">
              <line x1="60" y1="143" x2="66" y2="153"/><line x1="74" y1="143" x2="80" y2="153"/>
              <line x1="88" y1="143" x2="94" y2="153"/><line x1="102" y1="143" x2="108" y2="153"/>
              <line x1="116" y1="143" x2="122" y2="153"/><line x1="130" y1="143" x2="136" y2="153"/>
              <line x1="144" y1="143" x2="150" y2="153"/><line x1="158" y1="143" x2="164" y2="153"/>
              <line x1="172" y1="143" x2="178" y2="153"/><line x1="186" y1="143" x2="192" y2="153"/>
              <line x1="200" y1="143" x2="206" y2="153"/><line x1="214" y1="143" x2="220" y2="153"/>
              <line x1="228" y1="143" x2="234" y2="153"/><line x1="242" y1="143" x2="248" y2="153"/>
              <line x1="256" y1="143" x2="262" y2="153"/><line x1="270" y1="143" x2="276" y2="153"/>
              <line x1="284" y1="143" x2="290" y2="153"/><line x1="298" y1="143" x2="304" y2="153"/>
              <line x1="312" y1="143" x2="318" y2="153"/><line x1="326" y1="143" x2="332" y2="153"/>
            </g>
          </g>
          <!-- Right Opposing Helix Threads -->
          <g clip-path="url(#leadscrewRClip)">
            <g id="screw-threads-r" stroke="#5c4322" stroke-width="1.5" opacity="0.74">
              <line x1="358" y1="153" x2="364" y2="143"/><line x1="372" y1="153" x2="378" y2="143"/>
              <line x1="386" y1="153" x2="392" y2="143"/><line x1="400" y1="153" x2="406" y2="143"/>
              <line x1="414" y1="153" x2="420" y2="143"/><line x1="428" y1="153" x2="434" y2="143"/>
              <line x1="442" y1="153" x2="448" y2="143"/><line x1="456" y1="153" x2="462" y2="143"/>
              <line x1="470" y1="153" x2="476" y2="143"/><line x1="484" y1="153" x2="490" y2="143"/>
              <line x1="498" y1="153" x2="504" y2="143"/><line x1="512" y1="153" x2="518" y2="143"/>
              <line x1="526" y1="153" x2="532" y2="143"/><line x1="540" y1="153" x2="546" y2="143"/>
              <line x1="554" y1="153" x2="560" y2="143"/><line x1="568" y1="153" x2="574" y2="143"/>
              <line x1="582" y1="153" x2="588" y2="143"/><line x1="596" y1="153" x2="602" y2="143"/>
              <line x1="610" y1="153" x2="616" y2="143"/><line x1="624" y1="153" x2="630" y2="143"/>
              <line x1="638" y1="153" x2="644" y2="143"/><line x1="652" y1="153" x2="658" y2="143"/>
              <line x1="666" y1="153" x2="672" y2="143"/><line x1="680" y1="153" x2="686" y2="143"/>
              <line x1="694" y1="153" x2="700" y2="143"/><line x1="708" y1="153" x2="714" y2="143"/>
              <line x1="722" y1="153" x2="728" y2="143"/><line x1="736" y1="153" x2="742" y2="143"/>
            </g>
          </g>
          <!-- Center Symmetry Coupler Block aligned at s[2] x = 342 -->
          <rect x="331" y="139" width="22" height="18" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
          <circle cx="342" cy="148" r="4" fill="#182220" stroke="#edcc83" stroke-width="1"/>
        </g>

        <!-- ORIGINAL CHARACTER TAPE & DUAL SPROCKET REELS (y: 184..264) -->
        <g id="original-tape-deck">
          <!-- Tape Channel Bed -->
          <rect x="48" y="186" width="738" height="78" rx="6" fill="#0d1412" stroke="#574e3d" stroke-width="1.3"/>

          <!-- Left Feed Sprocket Reel (center x=76, y=225) -->
          <g id="reel-left" transform="translate(76, 225)">
            <circle cx="0" cy="0" r="22" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="14.5" fill="#182220" stroke="#9d7948" stroke-width="1.2"/>
            <g stroke="#edcc83" stroke-width="1.6">
              <line x1="-13" y1="0" x2="13" y2="0"/><line x1="0" y1="-13" x2="0" y2="13"/>
              <line x1="-9" y1="-9" x2="9" y2="9"/><line x1="-9" y1="9" x2="9" y2="-9"/>
            </g>
            <circle cx="0" cy="0" r="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          </g>

          <!-- Right Rewind Sprocket Reel (center x=756, y=225) -->
          <g id="reel-right" transform="translate(756, 225)">
            <circle cx="0" cy="0" r="22" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="14.5" fill="#182220" stroke="#9d7948" stroke-width="1.2"/>
            <g stroke="#edcc83" stroke-width="1.6">
              <line x1="-13" y1="0" x2="13" y2="0"/><line x1="0" y1="-13" x2="0" y2="13"/>
              <line x1="-9" y1="-9" x2="9" y2="9"/><line x1="-9" y1="9" x2="9" y2="-9"/>
            </g>
            <circle cx="0" cy="0" r="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          </g>

          <!-- Continuous Perforated Ivory Telegraph Tape Ribbon -->
          <rect x="102" y="191" width="628" height="68" rx="3" fill="url(#tapeStripGrad)" stroke="#7c633c" stroke-width="1.4"/>
          <!-- Sprocket Perforation Strip (Top & Bottom) -->
          <g fill="#141d1b" stroke="#8b7349" stroke-width="0.6">
            <rect x="112" y="194" width="6" height="3.5" rx="1"/><rect x="136" y="194" width="6" height="3.5" rx="1"/>
            <rect x="160" y="194" width="6" height="3.5" rx="1"/><rect x="184" y="194" width="6" height="3.5" rx="1"/>
            <rect x="208" y="194" width="6" height="3.5" rx="1"/><rect x="232" y="194" width="6" height="3.5" rx="1"/>
            <rect x="256" y="194" width="6" height="3.5" rx="1"/><rect x="280" y="194" width="6" height="3.5" rx="1"/>
            <rect x="304" y="194" width="6" height="3.5" rx="1"/><rect x="328" y="194" width="6" height="3.5" rx="1"/>
            <rect x="352" y="194" width="6" height="3.5" rx="1"/><rect x="376" y="194" width="6" height="3.5" rx="1"/>
            <rect x="400" y="194" width="6" height="3.5" rx="1"/><rect x="424" y="194" width="6" height="3.5" rx="1"/>
            <rect x="448" y="194" width="6" height="3.5" rx="1"/><rect x="472" y="194" width="6" height="3.5" rx="1"/>
            <rect x="496" y="194" width="6" height="3.5" rx="1"/><rect x="520" y="194" width="6" height="3.5" rx="1"/>
            <rect x="544" y="194" width="6" height="3.5" rx="1"/><rect x="568" y="194" width="6" height="3.5" rx="1"/>
            <rect x="592" y="194" width="6" height="3.5" rx="1"/><rect x="616" y="194" width="6" height="3.5" rx="1"/>
            <rect x="640" y="194" width="6" height="3.5" rx="1"/><rect x="664" y="194" width="6" height="3.5" rx="1"/>
            <rect x="688" y="194" width="6" height="3.5" rx="1"/><rect x="712" y="194" width="6" height="3.5" rx="1"/>

            <rect x="112" y="252.5" width="6" height="3.5" rx="1"/><rect x="136" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="160" y="252.5" width="6" height="3.5" rx="1"/><rect x="184" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="208" y="252.5" width="6" height="3.5" rx="1"/><rect x="232" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="256" y="252.5" width="6" height="3.5" rx="1"/><rect x="280" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="304" y="252.5" width="6" height="3.5" rx="1"/><rect x="328" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="352" y="252.5" width="6" height="3.5" rx="1"/><rect x="376" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="400" y="252.5" width="6" height="3.5" rx="1"/><rect x="424" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="448" y="252.5" width="6" height="3.5" rx="1"/><rect x="472" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="496" y="252.5" width="6" height="3.5" rx="1"/><rect x="520" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="544" y="252.5" width="6" height="3.5" rx="1"/><rect x="568" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="592" y="252.5" width="6" height="3.5" rx="1"/><rect x="616" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="640" y="252.5" width="6" height="3.5" rx="1"/><rect x="664" y="252.5" width="6" height="3.5" rx="1"/>
            <rect x="688" y="252.5" width="6" height="3.5" rx="1"/><rect x="712" y="252.5" width="6" height="3.5" rx="1"/>
          </g>

          <!-- Length Range Bracket (n = 5 over s[0..4]) -->
          <g id="len-bracket" opacity="0.3">
            <path d="M 126 184 L 126 177 L 558 177 L 558 184" fill="none" stroke="#8ee6cd" stroke-width="1.5"/>
            <rect x="312" y="170" width="60" height="13" rx="2" fill="#131c1a" stroke="#8ee6cd" stroke-width="1"/>
            <text x="342" y="179.5" text-anchor="middle" fill="#8ee6cd" font-size="9" font-weight="700" class="svg-mono">长度 n = 5</text>
          </g>

          <!-- FIVE INDEPENDENT CHARACTER SLOTS s[0..4] (Centers: 158, 250, 342, 434, 526) + s[5]='\\0' (648) -->
          <!-- Slot 0: x=158 -->
          <g id="slot-0" transform="translate(158, 225)">
            <ellipse id="slot-halo-0" cx="0" cy="0" rx="38" ry="32" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#17221e" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-0" x="-31.5" y="-25.5" width="63" height="51" rx="5" fill="none" stroke="#8ee6cd" stroke-width="2.4" opacity="0"/>
            <text id="slot-char-0" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">R</text>
            <circle id="slot-dot-0" cx="22" cy="-16" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-20" y="29" width="40" height="14" rx="2" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#182220" font-size="9.5" font-weight="700" class="svg-mono">s[0]</text>
          </g>

          <!-- Slot 1: x=250 -->
          <g id="slot-1" transform="translate(250, 225)">
            <ellipse id="slot-halo-1" cx="0" cy="0" rx="38" ry="32" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#17221e" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-1" x="-31.5" y="-25.5" width="63" height="51" rx="5" fill="none" stroke="#8ee6cd" stroke-width="2.4" opacity="0"/>
            <text id="slot-char-1" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">O</text>
            <circle id="slot-dot-1" cx="22" cy="-16" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-20" y="29" width="40" height="14" rx="2" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#182220" font-size="9.5" font-weight="700" class="svg-mono">s[1]</text>
          </g>

          <!-- Slot 2 (Center Pivot): x=342 -->
          <g id="slot-2" transform="translate(342, 225)">
            <ellipse id="slot-halo-2" cx="0" cy="0" rx="38" ry="32" fill="url(#haloSea)" opacity="0"/>
            <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#17221e" stroke="#9d7948" stroke-width="1.6"/>
            <rect id="slot-outline-2" x="-31.5" y="-25.5" width="63" height="51" rx="5" fill="none" stroke="#8ee6cd" stroke-width="2.5" opacity="0"/>
            <text id="slot-char-2" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">B</text>
            <circle id="slot-dot-2" cx="22" cy="-16" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-24" y="29" width="48" height="14" rx="2" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#182220" font-size="9.5" font-weight="700" class="svg-mono">s[2]中</text>
          </g>

          <!-- Slot 3: x=434 -->
          <g id="slot-3" transform="translate(434, 225)">
            <ellipse id="slot-halo-3" cx="0" cy="0" rx="38" ry="32" fill="url(#haloGold)" opacity="0"/>
            <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#17221e" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-3" x="-31.5" y="-25.5" width="63" height="51" rx="5" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0"/>
            <text id="slot-char-3" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">O</text>
            <circle id="slot-dot-3" cx="22" cy="-16" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-20" y="29" width="40" height="14" rx="2" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#182220" font-size="9.5" font-weight="700" class="svg-mono">s[3]</text>
          </g>

          <!-- Slot 4: x=526 -->
          <g id="slot-4" transform="translate(526, 225)">
            <ellipse id="slot-halo-4" cx="0" cy="0" rx="38" ry="32" fill="url(#haloGold)" opacity="0"/>
            <rect x="-30" y="-24" width="60" height="48" rx="4" fill="#17221e" stroke="#7d643d" stroke-width="1.5"/>
            <rect id="slot-outline-4" x="-31.5" y="-25.5" width="63" height="51" rx="5" fill="none" stroke="#edcc83" stroke-width="2.4" opacity="0"/>
            <text id="slot-char-4" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="25" font-weight="700" class="svg-mono">T</text>
            <circle id="slot-dot-4" cx="22" cy="-16" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <rect x="-20" y="29" width="40" height="14" rx="2" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#182220" font-size="9.5" font-weight="700" class="svg-mono">s[4]</text>
          </g>

          <!-- Slot 5: '\\0' Null Terminator Boundary Marker (Never Swapped) -->
          <g id="slot-null" transform="translate(650, 225)">
            <ellipse id="slot-null-halo" cx="0" cy="0" rx="34" ry="30" fill="url(#haloSea)" opacity="0"/>
            <rect x="-28" y="-24" width="56" height="48" rx="4" fill="#131c1a" stroke="#8ee6cd" stroke-width="1.5" stroke-dasharray="4,2"/>
            <text x="0" y="3" text-anchor="middle" fill="#8ee6cd" font-size="18" font-weight="700" class="svg-mono">\\0</text>
            <text x="0" y="17" text-anchor="middle" fill="#edcc83" font-size="8" font-weight="700" class="svg-sans">不动终止符</text>
            <rect x="-22" y="29" width="44" height="14" rx="2" fill="#162422" stroke="#8ee6cd" stroke-width="0.9"/>
            <text x="0" y="39" text-anchor="middle" fill="#8ee6cd" font-size="9.2" font-weight="700" class="svg-mono">s[5]</text>
          </g>
        </g>

        <!-- LEFT MECHANICAL CLAW CARRIAGE (Index l, park x = 96) -->
        <g id="claw-l" transform="translate(96, 148)">
          <g id="claw-l-stem" transform="translate(0, 0)">
            <rect x="-4" y="12" width="8" height="22" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-12" y="30" width="24" height="6" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <g id="claw-l-jaw-a" transform="translate(-8, 36) rotate(16)">
              <path d="M 0 0 L -5 10 L 1 16 L 5 14 L 1 9 L 4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
            <g id="claw-l-jaw-b" transform="translate(8, 36) rotate(-16)">
              <path d="M 0 0 L 5 10 L -1 16 L -5 14 L -1 9 L -4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
          </g>
          <rect x="-18" y="-14" width="36" height="28" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-12" y="-9" width="24" height="18" rx="2.5" fill="#172421" stroke="#8ee6cd" stroke-width="1"/>
          <text id="claw-l-label" x="0" y="4" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="700" class="svg-mono">l=0</text>
          <circle id="claw-l-led" cx="12" cy="-9" r="3" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <g id="lock-pin-l" transform="translate(0, 0)">
            <rect x="-3" y="-22" width="6" height="9" rx="1.2" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- RIGHT MECHANICAL CLAW CARRIAGE (Index r, park x = 708) -->
        <g id="claw-r" transform="translate(708, 148)">
          <g id="claw-r-stem" transform="translate(0, 0)">
            <rect x="-4" y="12" width="8" height="22" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-12" y="30" width="24" height="6" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <g id="claw-r-jaw-a" transform="translate(-8, 36) rotate(16)">
              <path d="M 0 0 L -5 10 L 1 16 L 5 14 L 1 9 L 4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
            <g id="claw-r-jaw-b" transform="translate(8, 36) rotate(-16)">
              <path d="M 0 0 L 5 10 L -1 16 L -5 14 L -1 9 L -4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
          </g>
          <rect x="-18" y="-14" width="36" height="28" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-12" y="-9" width="24" height="18" rx="2.5" fill="#1f2318" stroke="#edcc83" stroke-width="1"/>
          <text id="claw-r-label" x="0" y="4" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-mono">r=4</text>
          <circle id="claw-r-led" cx="-12" cy="-9" r="3" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <g id="lock-pin-r" transform="translate(0, 0)">
            <rect x="-3" y="-22" width="6" height="9" rx="1.2" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- Runtime Error Twin Rail Brake Clamps & Sparks -->
        <g id="rewind-brake" opacity="0">
          <g transform="translate(212, 148)">
            <rect x="-24" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="15" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="-20" y="-23" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          </g>
          <g transform="translate(472, 148)">
            <rect x="-24" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="15" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="-20" y="-23" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          </g>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="194" y1="162" x2="180" y2="176"/><line x1="226" y1="162" x2="238" y2="176"/>
            <line x1="454" y1="162" x2="442" y2="176"/><line x1="486" y1="162" x2="500" y2="176"/>
          </g>
        </g>

        <!-- LOWER-LEFT & CENTER: CHARACTER SWAP CHAMBER (tmp) + REVERSED OUTPUT TAPE -->
        <g id="swap-and-output-bay">
          <!-- Swap Chamber Housing (x: 36..584, y: 276..346) -->
          <rect x="36" y="276" width="548" height="70" rx="6" fill="url(#enamelRecess)" stroke="#5c533f" stroke-width="1.4"/>
          <text x="48" y="291" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">字符交换舱 (tmp 暂存转盘 · 280ms 互换)</text>

          <!-- Brass Transfer Rails Connecting Left & Right to Center Swap Turntable (cx=342, cy=312) -->
          <path d="M 158 276 L 158 312 L 292 312" fill="none" stroke="#5c513c" stroke-width="4"/>
          <path d="M 526 276 L 526 312 L 392 312" fill="none" stroke="#5c513c" stroke-width="4"/>
          <path id="transfer-rail-l" d="M 158 276 L 158 312 L 292 312" fill="none" stroke="#8ee6cd" stroke-width="1.8" opacity="0.28"/>
          <path id="transfer-rail-r" d="M 526 276 L 526 312 L 392 312" fill="none" stroke="#edcc83" stroke-width="1.8" opacity="0.28"/>

          <!-- Left & Right Swap Step Readout Tags inside Chamber -->
          <rect x="46" y="298" width="102" height="38" rx="4" fill="#121b18" stroke="#4d4839" stroke-width="1.1"/>
          <text id="swap-round-tag" x="97" y="313" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-mono">WAIT</text>
          <text id="swap-desc-tag" x="97" y="328" text-anchor="middle" fill="#d9d1be" font-size="9.2" class="svg-sans">等待交换指令</text>

          <!-- Central Rotary Brass Swap Turntable (cx=342, cy=312) -->
          <g transform="translate(342, 312)">
            <circle id="swap-halo" cx="0" cy="0" r="40" fill="url(#haloGreen)" opacity="0"/>
            <!-- Outer Brass Ring -->
            <circle cx="0" cy="0" r="30" fill="#131c1a" stroke="url(#brassV)" stroke-width="3"/>
            <circle cx="0" cy="0" r="23" fill="none" stroke="#524a39" stroke-width="1" stroke-dasharray="3,2"/>
            <!-- Rotating Turntable Rotor Arm (0 -> 180 -> 360 deg) -->
            <g id="swap-turntable" transform="rotate(0)">
              <rect x="-46" y="-4.5" width="92" height="9" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              <circle cx="-40" cy="0" r="6" fill="#182220" stroke="#8ee6cd" stroke-width="1.4"/>
              <circle cx="40" cy="0" r="6" fill="#182220" stroke="#edcc83" stroke-width="1.4"/>
            </g>
            <!-- Central tmp Buffer Cap -->
            <circle cx="0" cy="0" r="13" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="9.5" fill="#17221e"/>
            <text id="tmp-cap-text" x="0" y="3.5" text-anchor="middle" fill="#edcc83" font-size="9" font-weight="700" class="svg-mono">tmp</text>
          </g>

          <!-- Right Side of Swap Chamber: Live Status Pill -->
          <rect x="404" y="298" width="168" height="38" rx="4" fill="#121b18" stroke="#4d4839" stroke-width="1.1"/>
          <circle id="swap-led" cx="418" cy="317" r="4.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          <text id="swap-status-line1" x="498" y="313" text-anchor="middle" fill="#f4edda" font-size="9.8" font-weight="700" class="svg-sans">双端下标交换待命</text>
          <text id="swap-status-line2" x="498" y="328" text-anchor="middle" fill="#8ee6cd" font-size="8.8" class="svg-mono">while (l &lt; r) swap</text>

          <!-- TWO MOVING CHARACTER CARRIER SHUTTLES (Visible during physical transport & 280ms swap!) -->
          <g id="carrier-l" transform="translate(158, 225)" opacity="0">
            <rect x="-20" y="-17" width="40" height="34" rx="4" fill="url(#ivoryPlate)" stroke="#8ee6cd" stroke-width="2.2"/>
            <text id="carrier-l-char" x="0" y="6" text-anchor="middle" fill="#182220" font-size="20" font-weight="700" class="svg-mono">R</text>
            <text id="carrier-l-tag" x="0" y="-7" text-anchor="middle" fill="#2f665a" font-size="7.2" font-weight="700" class="svg-mono">s[0]</text>
          </g>
          <g id="carrier-r" transform="translate(526, 225)" opacity="0">
            <rect x="-20" y="-17" width="40" height="34" rx="4" fill="url(#ivoryPlate)" stroke="#edcc83" stroke-width="2.2"/>
            <text id="carrier-r-char" x="0" y="6" text-anchor="middle" fill="#182220" font-size="20" font-weight="700" class="svg-mono">T</text>
            <text id="carrier-r-tag" x="0" y="-7" text-anchor="middle" fill="#7a5b26" font-size="7.2" font-weight="700" class="svg-mono">s[4]</text>
          </g>

          <!-- REVERSED OUTPUT TAPE STRIP (x: 36..584, y: 354..410) -->
          <rect x="36" y="354" width="548" height="56" rx="6" fill="url(#outTapeGrad)" stroke="#635943" stroke-width="1.4"/>
          <text x="48" y="376" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">逆向输出卷带</text>
          <text id="out-tape-sub" x="48" y="393" fill="#8ee6cd" font-size="8.6" class="svg-mono">stdout 序列</text>

          <!-- Five Output Cells Aligned Directly Under s[0..4] (x = 158, 250, 342, 434, 526) -->
          <g id="out-cell-0" transform="translate(158, 382)">
            <rect id="out-box-0" x="-26" y="-19" width="52" height="38" rx="4" fill="#101816" stroke="#534a39" stroke-width="1.4"/>
            <text id="out-char-0" x="0" y="7" text-anchor="middle" fill="#88948f" font-size="22" font-weight="700" class="svg-mono">-</text>
          </g>
          <g id="out-cell-1" transform="translate(250, 382)">
            <rect id="out-box-1" x="-26" y="-19" width="52" height="38" rx="4" fill="#101816" stroke="#534a39" stroke-width="1.4"/>
            <text id="out-char-1" x="0" y="7" text-anchor="middle" fill="#88948f" font-size="22" font-weight="700" class="svg-mono">-</text>
          </g>
          <g id="out-cell-2" transform="translate(342, 382)">
            <rect id="out-box-2" x="-26" y="-19" width="52" height="38" rx="4" fill="#101816" stroke="#534a39" stroke-width="1.4"/>
            <text id="out-char-2" x="0" y="7" text-anchor="middle" fill="#88948f" font-size="22" font-weight="700" class="svg-mono">-</text>
          </g>
          <g id="out-cell-3" transform="translate(434, 382)">
            <rect id="out-box-3" x="-26" y="-19" width="52" height="38" rx="4" fill="#101816" stroke="#534a39" stroke-width="1.4"/>
            <text id="out-char-3" x="0" y="7" text-anchor="middle" fill="#88948f" font-size="22" font-weight="700" class="svg-mono">-</text>
          </g>
          <g id="out-cell-4" transform="translate(526, 382)">
            <rect id="out-box-4" x="-26" y="-19" width="52" height="38" rx="4" fill="#101816" stroke="#534a39" stroke-width="1.4"/>
            <text id="out-char-4" x="0" y="7" text-anchor="middle" fill="#88948f" font-size="22" font-weight="700" class="svg-mono">-</text>
          </g>
        </g>

        <!-- LOWER-RIGHT OF MAIN CHASSIS: RELAY SWITCH & MESHING REWIND GEARS (x: 594..798, y: 276..410) -->
        <g id="rewind-drive-panel" transform="translate(594, 276)">
          <rect x="0" y="0" width="204" height="134" rx="6" fill="url(#enamelRecess)" stroke="#5c533f" stroke-width="1.4"/>
          <text x="10" y="16" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">倒带驱动与下标传动箱</text>

          <!-- Master Rewind Relay Knife Switch -->
          <g transform="translate(42, 66)">
            <rect x="-24" y="-34" width="48" height="44" rx="4" fill="#0f1614" stroke="#534a39" stroke-width="1.1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-3" y="-28" width="6" height="28" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-28" r="4.8" fill="#fb9873" stroke="#4d2417" stroke-width="1"/>
            </g>
            <circle cx="0" cy="0" r="4.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle id="relay-led" cx="0" cy="-38" r="3.6" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <text id="relay-status-txt" x="0" y="21" text-anchor="middle" fill="#9fa8a3" font-size="8.5" class="svg-mono">STANDBY</text>
          </g>

          <!-- Meshing Brass Rewind Gears -->
          <g id="drive-gear-a" transform="translate(120, 56)">
            <circle cx="0" cy="0" r="20" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.3"/>
            <g stroke="#4c381e" stroke-width="2.1">
              <line x1="-22" y1="0" x2="22" y2="0"/><line x1="0" y1="-22" x2="0" y2="22"/>
              <line x1="-15.5" y1="-15.5" x2="15.5" y2="15.5"/><line x1="-15.5" y1="15.5" x2="15.5" y2="-15.5"/>
            </g>
            <circle cx="0" cy="0" r="10" fill="#182220" stroke="#edcc83" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="3.5" fill="#edcc83"/>
          </g>
          <g id="drive-gear-b" transform="translate(166, 74)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-17" y1="0" x2="17" y2="0"/><line x1="0" y1="-17" x2="0" y2="17"/>
              <line x1="-12" y1="-12" x2="12" y2="12"/><line x1="-12" y1="12" x2="12" y2="-12"/>
            </g>
            <circle cx="0" cy="0" r="7" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>

          <!-- Bottom Telemetry Readout -->
          <rect x="10" y="100" width="184" height="24" rx="4" fill="#121b18" stroke="#4c4638" stroke-width="1"/>
          <text id="drive-rpm-text" x="102" y="115.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">待机 · 0 RPM</text>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="196" y="180" width="440" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="196" y="316" width="440" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="296" y="210" width="240" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="302" y="216" width="228" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="416" y="244" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="416" y="266" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">双向夹爪与倒带转盘均未通电</text>
            <text x="416" y="282" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="294" y="214" width="244" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="416" y="243" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="416" y="264" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">双端夹爪中途刹死 · 输出冻结</text>
          <text x="416" y="281" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO VALID OUTPUT</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: RIGHT ZONE — SIGNAL RESTORATION & SEAL BAY (x:832..1138)-->
      <!-- ================================================================ -->
      <g id="layer-zone-c">
        <!-- Main Enamel Cabinet -->
        <rect x="832" y="88" width="306" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="839" y="95" width="292" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M832 108 L832 88 L852 88 L852 94 L838 94 L838 108 Z"/>
          <path d="M1138 108 L1138 88 L1118 88 L1118 94 L1132 94 L1132 108 Z"/>
          <path d="M832 402 L832 422 L852 422 L852 416 L838 416 L838 402 Z"/>
          <path d="M1138 402 L1138 422 L1118 422 L1118 416 L1132 416 L1132 402 Z"/>
        </g>

        <!-- Zone C Nameplate -->
        <rect x="848" y="97" width="274" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="851" y="100" width="268" height="18" rx="2" fill="#182220"/>
        <text x="985" y="113" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">通讯信号恢复与验收控制台</text>

        <!-- UPPER SECTION (ALWAYS VISIBLE ABOVE SEALING SHUTTER): PUBLIC SAMPLE 1 -->
        <g id="public-status-module">
          <rect x="848" y="128" width="274" height="100" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="862" y="145" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">公开首例核验 · public-01</text>

          <!-- Public Sample Contract Mini Plate -->
          <rect x="860" y="154" width="144" height="62" rx="5" fill="#101816" stroke="#7d643d" stroke-width="1.2"/>
          <text x="870" y="170" fill="#8ee6cd" font-size="9" class="svg-mono">输入: ROBOT</text>
          <text x="870" y="187" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">期望: TOBOR</text>
          <text id="pub-actual-line" x="870" y="205" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-mono">输出: -----</text>

          <!-- Public Sample 1 Indicator Lamp (Stays VISIBLY GREEN in hidden_fail!) -->
          <g transform="translate(1014, 144)">
            <rect x="0" y="0" width="96" height="74" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="48" y="15" text-anchor="middle" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">首例状态</text>
            <circle id="pub-lamp-halo" cx="48" cy="39" r="18" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="48" cy="39" r="9.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.5"/>
            <text id="pub-lamp-label" x="48" y="64" text-anchor="middle" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: CARRIER SIGNAL RESTORATION & ACCEPTANCE BAY (Covered in hidden_fail) -->
        <g id="restoration-bay">
          <rect x="848" y="238" width="274" height="172" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Left-Top: Carrier Signal Oscilloscope -->
          <g transform="translate(858, 246)">
            <text x="0" y="9" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">双向载波相位示波</text>
            <rect x="0" y="12" width="118" height="44" rx="4" fill="#0b1210" stroke="#7d643d" stroke-width="1.3"/>
            <g stroke="#1e2f29" stroke-width="0.8">
              <line x1="4" y1="34" x2="114" y2="34"/>
              <line x1="30" y1="14" x2="30" y2="54"/>
              <line x1="59" y1="14" x2="59" y2="54"/>
              <line x1="88" y1="14" x2="88" y2="54"/>
            </g>
            <g clip-path="url(#scopeClip)">
              <polyline id="wave-fault" points="862,278 874,288 884,268 895,286 906,271 918,287 930,270 942,285 954,273 966,282 972,277"
                        transform="translate(-858, -246)" fill="none" stroke="#fb9873" stroke-width="1.8" opacity="0.85"/>
              <path id="wave-clean" d="M 852 278 Q 866 260 880 278 T 908 278 T 936 278 T 964 278 T 992 278"
                    transform="translate(-858, -246)" fill="none" stroke="#b9f6a1" stroke-width="2.2" opacity="0"/>
              <line id="wave-flat" x1="4" y1="34" x2="114" y2="34" stroke="#6c7873" stroke-width="1.6" opacity="0"/>
            </g>
          </g>

          <!-- Right-Top: Telegraph Output Slip Slot -->
          <g>
            <text x="988" y="255" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">逆向电文纸条 (stdout)</text>
            <rect x="986" y="260" width="124" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
            <g clip-path="url(#slipSlotClip)">
              <g id="output-slip" transform="translate(0, -38)">
                <rect x="994" y="266" width="108" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
                <text id="output-slip-text" x="1048" y="285" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">TOBOR</text>
              </g>
            </g>
          </g>

          <!-- Acceptance & Restoration Status Card -->
          <rect id="accept-card-bg" x="858" y="310" width="254" height="90" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <g transform="translate(877, 336)">
            <circle id="accept-halo" cx="0" cy="0" r="20" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-7" y="-13" width="14" height="22" rx="7" fill="url(#tubeGlass)" stroke="#8b693b" stroke-width="1.1"/>
            <circle id="accept-led" cx="0" cy="-2" r="4.8" fill="#2a3832"/>
            <rect x="-8" y="8" width="16" height="5" rx="1.5" fill="url(#brassV)"/>
          </g>
          <text id="accept-title" x="898" y="335" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">倒带机待检</text>
          <line x1="868" y1="354" x2="1102" y2="354" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="870" y="372" fill="#8ee6cd" font-size="10.2" class="svg-mono">期望输出: TOBOR (ROBOT 逆向反转)</text>
          <text id="accept-line2" x="870" y="390" fill="#d9d1be" font-size="9.8" class="svg-sans">不限反转算法 · 验收正确输出即通过</text>

          <!-- 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail -->
          <g clip-path="url(#shutterBayClip)">
            <g id="hidden-seal-shutter" transform="translate(0, -184)">
              <rect x="844" y="236" width="282" height="178" fill="#261d13"/>
              <rect x="846" y="238" width="278" height="174" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2"/>
              <g stroke="#4a361b" stroke-width="1.4">
                <line x1="848" y1="258" x2="1122" y2="258"/>
                <line x1="848" y1="278" x2="1122" y2="278"/>
                <line x1="848" y1="370" x2="1122" y2="370"/>
                <line x1="848" y1="390" x2="1122" y2="390"/>
              </g>
              <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
                <circle cx="860" cy="249" r="3.5"/><circle cx="1110" cy="249" r="3.5"/>
                <circle cx="860" cy="400" r="3.5"/><circle cx="1110" cy="400" r="3.5"/>
              </g>
              <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
              <rect x="870" y="264" width="230" height="100" rx="5" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
              <text x="985" y="284" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
              <text id="sealed-count-text" x="985" y="321" text-anchor="middle" fill="#f4edda" font-size="28" font-weight="700" class="svg-mono">1 / 8</text>
              <text x="985" y="338" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-mono">passed / total · 离线模拟预览</text>
              <rect x="912" y="344" width="146" height="15" rx="7.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.1"/>
              <text x="985" y="354.5" text-anchor="middle" fill="#fb9873" font-size="9" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
              <rect x="945" y="397" width="80" height="8" rx="3" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
            </g>
          </g>
          <!-- Top Shutter Slot Lip -->
          <rect x="844" y="233" width="282" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: FOREGROUND WORKBENCH BRASS TRIM & STAGE PLAQUES         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskTop)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.6" opacity="0.75"/>

        <rect x="22" y="433" width="388" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-left-note" x="216" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 原始字符卷带 s[85] = "ROBOT\\0"</text>

        <rect x="422" y="433" width="392" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="618" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · 双向夹爪与 tmp 交换舱 (仅下标 l / r)</text>

        <rect x="832" y="433" width="306" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="985" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 逆向输出与通讯恢复</text>
      </g>
    </svg>
`,We=`<svg id="bossStageSvg" viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="天穹密码译码中枢机械舞台">
        <defs>
          <!-- 深绿搪瓷与金属渐变 -->
          <linearGradient id="bgEnamel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1d2926" />
            <stop offset="50%" stop-color="#182220" />
            <stop offset="100%" stop-color="#111817" />
          </linearGradient>

          <linearGradient id="panelEnamel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#283730" />
            <stop offset="100%" stop-color="#1b2622" />
          </linearGradient>

          <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7c5d33" />
            <stop offset="28%" stop-color="#edcc83" />
            <stop offset="55%" stop-color="#9d7948" />
            <stop offset="82%" stop-color="#edcc83" />
            <stop offset="100%" stop-color="#6b4f2a" />
          </linearGradient>

          <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#edcc83" />
            <stop offset="45%" stop-color="#9d7948" />
            <stop offset="100%" stop-color="#5e4625" />
          </linearGradient>

          <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#313d3a" />
            <stop offset="50%" stop-color="#212b28" />
            <stop offset="100%" stop-color="#151d1b" />
          </linearGradient>

          <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7f2e3" />
            <stop offset="100%" stop-color="#dfd4b7" />
          </linearGradient>

          <linearGradient id="skyViewportGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#132224" />
            <stop offset="55%" stop-color="#1c2f2d" />
            <stop offset="100%" stop-color="#263832" />
          </linearGradient>

          <linearGradient id="shutterArmor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#26312e" />
            <stop offset="50%" stop-color="#1a2220" />
            <stop offset="100%" stop-color="#121817" />
          </linearGradient>

          <radialGradient id="coreGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#8ee6cd" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0" />
          </radialGradient>

          <!-- 柔和能源辉光滤镜 -->
          <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowRust" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <!-- 裁剪区域 -->
          <clipPath id="tapeWindowClip">
            <rect x="28" y="128" width="256" height="172" rx="8" />
          </clipPath>

          <clipPath id="skyArchClip">
            <path d="M 786 250 L 786 112 A 164 115 0 0 1 1114 112 L 1114 250 Z" />
          </clipPath>

          <clipPath id="rightShutterClip">
            <rect x="762" y="54" width="380" height="364" rx="10" />
          </clipPath>

          <!-- 机械齿轮预置符号 -->
          <g id="gearUnit">
            <circle cx="0" cy="0" r="18" fill="url(#brassV)" stroke="#4c391e" stroke-width="1.5" />
            <path d="M-3,-22 L3,-22 L4,-17 L-4,-17 Z M-3,17 L3,17 L4,22 L-4,22 Z M-22,-3 L-17,-4 L-17,4 L-22,3 Z M17,-4 L22,-3 L22,3 L17,4 Z M-16,-16 L-11,-19 L-9,-14 L-14,-9 Z M11,19 L16,16 L14,9 L9,14 Z M16,-16 L19,-11 L14,-9 L9,-14 Z M-19,11 L-16,16 L-9,14 L-14,9 Z" fill="#edcc83" stroke="#5e4625" stroke-width="0.8" />
            <circle cx="0" cy="0" r="9" fill="#1b2622" stroke="#9d7948" stroke-width="1.5" />
            <circle cx="0" cy="0" r="3.5" fill="#edcc83" />
          </g>

          <!-- 铆钉符号 -->
          <circle id="rivet" r="2.6" fill="#9d7948" stroke="#3c2d17" stroke-width="0.9" />
        </defs>

        <!-- =================================================================
             LAYER 0: 底层深绿搪瓷背板与暗钢骨架
             ================================================================= -->
        <rect x="0" y="0" width="1160" height="475" fill="url(#bgEnamel)" />
        <!-- 暗钢桁架纹理 -->
        <g stroke="#2a3833" stroke-width="1.2" opacity="0.55">
          <line x1="0" y1="52" x2="1160" y2="52" />
          <line x1="0" y1="422" x2="1160" y2="422" />
          <line x1="300" y1="52" x2="300" y2="422" />
          <line x1="760" y1="52" x2="760" y2="422" />
          <path d="M 300 52 L 340 92 M 760 52 L 720 92 M 300 422 L 340 382 M 760 422 L 720 382" />
        </g>

        <!-- =================================================================
             顶部电报播报铭牌条（集成于黄铜边框）
             ================================================================= -->
        <g id="topBezel">
          <rect x="14" y="10" width="1132" height="36" rx="7" fill="url(#panelEnamel)" stroke="url(#brassH)" stroke-width="1.8" />
          <rect x="24" y="15" width="142" height="26" rx="4" fill="#131b19" stroke="#635943" stroke-width="1" />
          <text id="stateTagText" x="95" y="32" text-anchor="middle" fill="#edcc83" font-family="var(--font-mono)" font-size="12" font-weight="700">DEMO_GUIDE</text>

          <!-- 中央播报窗 -->
          <rect x="176" y="15" width="760" height="26" rx="4" fill="#101816" stroke="#635943" stroke-width="1" />
          <circle id="broadcastLamp" cx="192" cy="28" r="4.5" fill="#b4efa3" filter="url(#glowSoft)" />
          <text id="broadcastText" x="206" y="32" fill="#f4edda" font-size="13" font-weight="600" letter-spacing="0.03em">工位预热中，原始通讯卷带进入读取闸门……</text>

          <!-- 右侧样例契约铭牌 -->
          <rect x="946" y="15" width="190" height="26" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1" />
          <text x="1041" y="32" text-anchor="middle" fill="#1b2622" font-family="var(--font-mono)" font-size="11.5" font-weight="700">样例: "AbC12z" → 2 2 2</text>
        </g>

        <!-- =================================================================
             ZONE 1 (LEFT x:20–300): 原始通讯卷带与打孔电报传送机构
             ================================================================= -->
        <g id="zoneLeft">
          <rect x="18" y="56" width="276" height="360" rx="10" fill="url(#panelEnamel)" stroke="#635943" stroke-width="1.6" />
          <!-- 区域黄铜铭牌 -->
          <rect x="34" y="66" width="244" height="24" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.2" />
          <text x="156" y="82" text-anchor="middle" fill="#182220" font-size="12" font-weight="700" letter-spacing="0.06em">原始通讯卷带 · INPUT TAPE</text>

          <!-- 上下卷带导轨暗槽 -->
          <rect x="28" y="124" width="256" height="180" rx="8" fill="#111817" stroke="#635943" stroke-width="1.5" />
          <!-- 传送带导轨条 -->
          <rect x="32" y="162" width="248" height="104" fill="#182220" stroke="#4d4432" stroke-width="1" />

          <!-- 左侧上下传动链轮（随卷带同步旋转） -->
          <g id="leftSprocketA" transform="translate(64, 146)">
            <use href="#gearUnit" transform="scale(0.68)" />
          </g>
          <g id="leftSprocketB" transform="translate(226, 146)">
            <use href="#gearUnit" transform="scale(0.68)" />
          </g>
          <g id="leftSprocketC" transform="translate(64, 282)">
            <use href="#gearUnit" transform="scale(0.68)" />
          </g>
          <g id="leftSprocketD" transform="translate(226, 282)">
            <use href="#gearUnit" transform="scale(0.68)" />
          </g>

          <!-- 裁剪内的打孔电报卷带与 6 个字符铭牌 + \\0 终止符 -->
          <g clip-path="url(#tapeWindowClip)">
            <g id="tapeStripGroup" transform="translate(0, 0)">
              <!-- 卷带本体 -->
              <rect x="-240" y="176" width="600" height="76" rx="4" fill="#2c3531" stroke="#9d7948" stroke-width="1.6" />
              <!-- 打孔齿孔 -->
              <g fill="#121817" stroke="#635943" stroke-width="0.8">
                <circle cx="-210" cy="184" r="3" /><circle cx="-170" cy="184" r="3" /><circle cx="-130" cy="184" r="3" />
                <circle cx="-90" cy="184" r="3" /><circle cx="-50" cy="184" r="3" /><circle cx="-10" cy="184" r="3" />
                <circle cx="30" cy="184" r="3" /><circle cx="70" cy="184" r="3" /><circle cx="110" cy="184" r="3" />
                <circle cx="150" cy="184" r="3" /><circle cx="190" cy="184" r="3" /><circle cx="230" cy="184" r="3" />
                <circle cx="270" cy="184" r="3" /><circle cx="310" cy="184" r="3" />

                <circle cx="-210" cy="244" r="3" /><circle cx="-170" cy="244" r="3" /><circle cx="-130" cy="244" r="3" />
                <circle cx="-90" cy="244" r="3" /><circle cx="-50" cy="244" r="3" /><circle cx="-10" cy="244" r="3" />
                <circle cx="30" cy="244" r="3" /><circle cx="70" cy="244" r="3" /><circle cx="110" cy="244" r="3" />
                <circle cx="150" cy="244" r="3" /><circle cx="190" cy="244" r="3" /><circle cx="230" cy="244" r="3" />
                <circle cx="270" cy="244" r="3" /><circle cx="310" cy="244" r="3" />
              </g>

              <!-- 6 个象牙黄铜字符槽位 + \\0 终止符（从右向左进入读取闸门，间距 46px） -->
              <!-- 字符顺序：A, b, C, 1, 2, z, \\0 -->
              <g id="tapeTok0" transform="translate(210, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">A</text>
              </g>
              <g id="tapeTok1" transform="translate(164, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">b</text>
              </g>
              <g id="tapeTok2" transform="translate(118, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">C</text>
              </g>
              <g id="tapeTok3" transform="translate(72, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">1</text>
              </g>
              <g id="tapeTok4" transform="translate(26, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">2</text>
              </g>
              <g id="tapeTok5" transform="translate(-20, 214)">
                <rect x="-18" y="-20" width="36" height="40" rx="5" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.8" />
                <text x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="21" font-weight="800">z</text>
              </g>
              <!-- 终止符 \\0 独立暗钢止挡块（不参与计数） -->
              <g id="tapeTokNull" transform="translate(-68, 214)">
                <rect x="-20" y="-20" width="40" height="40" rx="5" fill="#1c2422" stroke="#635943" stroke-width="1.8" stroke-dasharray="3 2" />
                <text x="0" y="6" text-anchor="middle" fill="#9d7948" font-family="var(--font-mono)" font-size="16" font-weight="700">\\0</text>
              </g>
            </g>
          </g>

          <!-- 右侧黄铜读取闸门 (x=254) -->
          <g id="readGate">
            <rect x="234" y="156" width="48" height="116" rx="6" fill="none" stroke="url(#brassV)" stroke-width="3" />
            <rect id="readGateBeam" x="255" y="162" width="6" height="104" fill="#8ee6cd" opacity="0.2" filter="url(#glowSoft)" />
            <text x="258" y="148" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700">读取闸门</text>
          </g>

          <!-- 紧急抱闸卡钳（runtime_error 激活） -->
          <g id="brakeCalipers" opacity="0">
            <g id="brakeTop" transform="translate(156, 130)">
              <path d="M-36,0 L36,0 L26,28 L-26,28 Z" fill="#3a2824" stroke="#fb9873" stroke-width="2" />
              <line x1="-20" y1="14" x2="20" y2="14" stroke="#fb9873" stroke-width="2.5" stroke-dasharray="6 4" />
            </g>
            <g id="brakeBottom" transform="translate(156, 298)">
              <path d="M-26,-28 L26,-28 L36,0 L-36,0 Z" fill="#3a2824" stroke="#fb9873" stroke-width="2" />
              <line x1="-20" y1="-14" x2="20" y2="-14" stroke="#fb9873" stroke-width="2.5" stroke-dasharray="6 4" />
            </g>
          </g>

          <!-- 左侧底部机械状态说明铭牌 -->
          <rect x="30" y="318" width="252" height="84" rx="6" fill="#141d1b" stroke="#635943" stroke-width="1.2" />
          <text x="42" y="338" fill="#edcc83" font-size="11.5" font-weight="700">当前输入序列（ASCII 1–80）</text>
          <text x="42" y="358" fill="#f4edda" font-family="var(--font-mono)" font-size="13" font-weight="700">A · b · C · 1 · 2 · z  [\\0 止挡]</text>
          <text id="leftStatusNote" x="42" y="382" fill="#8ee6cd" font-size="11">终止符 \\0 触发止挡，不计入三路统计</text>

          <!-- 角落铆钉 -->
          <use href="#rivet" x="28" y="66" /><use href="#rivet" x="284" y="66" />
          <use href="#rivet" x="28" y="406" /><use href="#rivet" x="284" y="406" />
        </g>

        <!-- =================================================================
             ZONE 2 (CENTER x:300–760): 三路字符识别与机械分流装置
             ================================================================= -->
        <g id="zoneCenter">
          <rect x="306" y="56" width="448" height="360" rx="10" fill="url(#panelEnamel)" stroke="#635943" stroke-width="1.6" />
          <rect x="322" y="66" width="416" height="24" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.2" />
          <text x="530" y="82" text-anchor="middle" fill="#182220" font-size="12" font-weight="700" letter-spacing="0.06em">三路字符识别与机械分流装置 · 3-WAY CLASSIFIER</text>

          <!-- 中央识别转塔底座 -->
          <g id="scannerTurret" transform="translate(362, 214)">
            <circle cx="0" cy="0" r="42" fill="#151e1c" stroke="url(#brassV)" stroke-width="3.5" />
            <circle cx="0" cy="0" r="30" fill="#1e2a26" stroke="#635943" stroke-width="1.5" />
            <circle id="turretCoreLamp" cx="0" cy="0" r="14" fill="#233029" stroke="#edcc83" stroke-width="1.8" />
            <!-- 识别光栅十字 -->
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#9d7948" stroke-width="1" opacity="0.6" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#9d7948" stroke-width="1" opacity="0.6" />
            <!-- 摆动分流拨片（随目标通道旋转：-36deg / 0deg / +36deg） -->
            <g id="diverterVane" transform="rotate(0)">
              <path d="M -8,-5 L 48,-7 L 56,0 L 48,7 L -8,5 Z" fill="url(#brassH)" stroke="#4c391e" stroke-width="1.2" />
              <circle cx="0" cy="0" r="5" fill="#f4edda" stroke="#5e4625" stroke-width="1.2" />
            </g>
          </g>

          <!-- 通道 1（上）：大写字母 A–Z · 齿轮齿条擒纵机构 -->
          <g id="trackUpper">
            <path d="M 412 184 L 462 132 L 732 132" fill="none" stroke="#121a18" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 412 184 L 462 132 L 732 132" fill="none" stroke="#9d7948" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            <!-- 齿条纹理 -->
            <path d="M 472 117 L 700 117" stroke="#edcc83" stroke-width="3" stroke-dasharray="5 5" opacity="0.65" />
            <g id="upperGear" transform="translate(530, 114) scale(0.55)">
              <use href="#gearUnit" />
            </g>
            <!-- 标签铭牌 -->
            <rect x="466" y="100" width="118" height="20" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1" />
            <text x="525" y="114" text-anchor="middle" fill="#182220" font-size="11" font-weight="700">大写字母 A–Z</text>
            <!-- 验收灯与撞锤 -->
            <circle id="lampUpper" cx="696" cy="112" r="6" fill="#233029" stroke="#9d7948" stroke-width="1.5" />
            <g id="hammerUpper" transform="translate(718, 132)">
              <rect x="-8" y="-12" width="16" height="24" rx="3" fill="url(#brassV)" stroke="#4c391e" stroke-width="1.2" />
            </g>
          </g>

          <!-- 通道 2（中）：小写字母 a–z · 凸轮杠杆中继通道 -->
          <g id="trackLower">
            <path d="M 418 214 L 732 214" fill="none" stroke="#121a18" stroke-width="34" stroke-linecap="round" />
            <path d="M 418 214 L 732 214" fill="none" stroke="#8ee6cd" stroke-width="2" stroke-linecap="round" opacity="0.8" />
            <!-- 凸轮连杆 -->
            <line x1="480" y1="234" x2="680" y2="234" stroke="#8ee6cd" stroke-width="2" stroke-dasharray="10 6" opacity="0.55" />
            <g id="lowerCam" transform="translate(596, 234)">
              <ellipse cx="0" cy="0" rx="11" ry="7" fill="url(#brassV)" stroke="#4c391e" stroke-width="1.2" />
              <circle cx="3" cy="0" r="2.5" fill="#8ee6cd" />
            </g>
            <rect x="466" y="182" width="118" height="20" rx="4" fill="url(#ivoryPlate)" stroke="#8ee6cd" stroke-width="1" />
            <text x="525" y="196" text-anchor="middle" fill="#182220" font-size="11" font-weight="700">小写字母 a–z</text>
            <circle id="lampLower" cx="696" cy="194" r="6" fill="#233029" stroke="#8ee6cd" stroke-width="1.5" />
            <g id="hammerLower" transform="translate(718, 214)">
              <rect x="-8" y="-12" width="16" height="24" rx="3" fill="url(#brassV)" stroke="#4c391e" stroke-width="1.2" />
            </g>
          </g>

          <!-- 通道 3（下）：数字 0–9 · 棘轮活塞电磁通道 -->
          <g id="trackDigit">
            <path d="M 412 244 L 462 296 L 732 296" fill="none" stroke="#121a18" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 412 244 L 462 296 L 732 296" fill="none" stroke="#b4efa3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8" />
            <!-- 棘轮与活塞杆 -->
            <g id="digitRatchet" transform="translate(596, 316) scale(0.5)">
              <use href="#gearUnit" />
            </g>
            <rect x="466" y="264" width="118" height="20" rx="4" fill="url(#ivoryPlate)" stroke="#b4efa3" stroke-width="1" />
            <text x="525" y="278" text-anchor="middle" fill="#182220" font-size="11" font-weight="700">数字字符 0–9</text>
            <circle id="lampDigit" cx="696" cy="276" r="6" fill="#233029" stroke="#b4efa3" stroke-width="1.5" />
            <g id="hammerDigit" transform="translate(718, 296)">
              <rect x="-8" y="-12" width="16" height="24" rx="3" fill="url(#brassV)" stroke="#4c391e" stroke-width="1.2" />
            </g>
          </g>

          <!-- 飞行中的单个字符令牌（纯预置元件，按时间确定性移动，身份不变） -->
          <g id="activeToken" transform="translate(258, 214)" opacity="0">
            <rect x="-17" y="-17" width="34" height="34" rx="6" fill="url(#ivoryPlate)" stroke="#edcc83" stroke-width="2.2" filter="url(#glowSoft)" />
            <text id="activeTokenChar" x="0" y="7" text-anchor="middle" fill="#182220" font-family="var(--font-mono)" font-size="20" font-weight="800">A</text>
          </g>

          <!-- 中央底部状态条（用于展示冷态拒签 / 公开差异标注） -->
          <g id="centerNoticeGroup" transform="translate(322, 344)">
            <rect id="centerNoticeBg" x="0" y="0" width="416" height="58" rx="6" fill="#131b19" stroke="#635943" stroke-width="1.3" />
            <text id="centerNoticeTitle" x="14" y="23" fill="#edcc83" font-size="12" font-weight="700">三路识别机构就绪</text>
            <text id="centerNoticeSub" x="14" y="44" fill="#f4edda" font-family="var(--font-mono)" font-size="11.5" opacity="0.9">顺序契约：1. 大写 A–Z → 2. 小写 a–z → 3. 数字 0–9</text>
          </g>

          <!-- 冷态机械锁闩（compile_error 砸下锁定） -->
          <g id="compileLockoutLatch" transform="translate(530, 120)" opacity="0">
            <rect x="-150" y="-34" width="300" height="68" rx="8" fill="#1a1413" stroke="#fb9873" stroke-width="2.5" />
            <text x="0" y="-4" text-anchor="middle" fill="#fb9873" font-size="16" font-weight="800" letter-spacing="0.08em">冷态拒签 · 编译未通过</text>
            <text x="0" y="18" text-anchor="middle" fill="#f4edda" font-size="11.5" opacity="0.85">机械机构保持断电锁定，禁止通电启机</text>
          </g>

          <use href="#rivet" x="316" y="66" /><use href="#rivet" x="744" y="66" />
          <use href="#rivet" x="316" y="406" /><use href="#rivet" x="744" y="406" />
        </g>

        <!-- =================================================================
             ZONE 3 (RIGHT x:760–1140): 中央通讯塔总控、天穹视窗与可展开天线
             ================================================================= -->
        <g id="zoneRight">
          <rect x="762" y="56" width="380" height="360" rx="10" fill="url(#panelEnamel)" stroke="#635943" stroke-width="1.6" />

          <!-- 拱形天穹视窗：远景浮空城天际线与 4 座中继通讯塔 -->
          <g clip-path="url(#skyArchClip)">
            <rect x="782" y="58" width="336" height="196" fill="url(#skyViewportGrad)" />
            <!-- 远景云层与浮空岛剪影 -->
            <path d="M 782 224 Q 830 202 885 216 T 990 210 T 1118 220 L 1118 254 L 782 254 Z" fill="#172321" />
            <path d="M 805 218 L 830 236 L 855 218 Z" fill="#1f2e2b" />
            <path d="M 1038 214 L 1068 238 L 1098 214 Z" fill="#1f2e2b" />

            <!-- 4 座远景中继通讯塔（Boss 第三幕依次点亮） -->
            <g id="farTower1" transform="translate(822, 214)">
              <path d="M -8,0 L -2,-46 L 2,-46 L 8,0 Z" fill="#22302d" stroke="#4f5a52" stroke-width="1" />
              <line x1="0" y1="-46" x2="0" y2="-62" stroke="#635943" stroke-width="1.5" />
              <circle id="farTowerLamp1" cx="0" cy="-64" r="3.5" fill="#2a3532" />
              <circle id="farTowerRing1" cx="0" cy="-64" r="10" fill="none" stroke="#8ee6cd" stroke-width="1.2" opacity="0" />
            </g>
            <g id="farTower2" transform="translate(874, 210)">
              <path d="M -7,0 L -2,-36 L 2,-36 L 7,0 Z" fill="#22302d" stroke="#4f5a52" stroke-width="1" />
              <line x1="0" y1="-36" x2="0" y2="-50" stroke="#635943" stroke-width="1.5" />
              <circle id="farTowerLamp2" cx="0" cy="-52" r="3.5" fill="#2a3532" />
              <circle id="farTowerRing2" cx="0" cy="-52" r="10" fill="none" stroke="#b9f6a1" stroke-width="1.2" opacity="0" />
            </g>
            <g id="farTower3" transform="translate(1030, 212)">
              <path d="M -7,0 L -2,-38 L 2,-38 L 7,0 Z" fill="#22302d" stroke="#4f5a52" stroke-width="1" />
              <line x1="0" y1="-38" x2="0" y2="-52" stroke="#635943" stroke-width="1.5" />
              <circle id="farTowerLamp3" cx="0" cy="-54" r="3.5" fill="#2a3532" />
              <circle id="farTowerRing3" cx="0" cy="-54" r="10" fill="none" stroke="#b9f6a1" stroke-width="1.2" opacity="0" />
            </g>
            <g id="farTower4" transform="translate(1082, 216)">
              <path d="M -8,0 L -2,-48 L 2,-48 L 8,0 Z" fill="#22302d" stroke="#4f5a52" stroke-width="1" />
              <line x1="0" y1="-48" x2="0" y2="-64" stroke="#635943" stroke-width="1.5" />
              <circle id="farTowerLamp4" cx="0" cy="-66" r="3.5" fill="#2a3532" />
              <circle id="farTowerRing4" cx="0" cy="-66" r="10" fill="none" stroke="#8ee6cd" stroke-width="1.2" opacity="0" />
            </g>

            <!-- 天穹信号波纹环（Boss 第三幕展开） -->
            <g id="signalRings" transform="translate(952, 118)" opacity="0">
              <circle id="sigRing1" cx="0" cy="0" r="24" fill="none" stroke="#b9f6a1" stroke-width="2" />
              <circle id="sigRing2" cx="0" cy="0" r="48" fill="none" stroke="#8ee6cd" stroke-width="1.6" />
              <circle id="sigRing3" cx="0" cy="0" r="76" fill="none" stroke="#edcc83" stroke-width="1.2" stroke-dasharray="6 5" />
            </g>

            <!-- 中央可展开机械天线（多级伸缩 + 折叠黄铜翼） -->
            <g id="towerAntenna" transform="translate(952, 232)">
              <!-- 天线主桅杆（向上伸缩） -->
              <g id="antennaMast" transform="translate(0, 0)">
                <rect x="-5" y="-56" width="10" height="58" fill="url(#brassH)" stroke="#4c391e" stroke-width="1.2" />
                <line x1="0" y1="-56" x2="0" y2="-84" stroke="#edcc83" stroke-width="2.5" />
                <circle id="antennaTip" cx="0" cy="-86" r="6" fill="#2b3833" stroke="#edcc83" stroke-width="1.8" />
                <!-- 左右可展开天线翼 -->
                <g id="antennaWingL" transform="translate(-5, -48) rotate(58)">
                  <path d="M 0,0 L -36,-10 L -30,4 L 0,6 Z" fill="url(#brassV)" stroke="#4c391e" stroke-width="1" />
                </g>
                <g id="antennaWingR" transform="translate(5, -48) rotate(-58)">
                  <path d="M 0,0 L 36,-10 L 30,4 L 0,6 Z" fill="url(#brassV)" stroke="#4c391e" stroke-width="1" />
                </g>
              </g>
              <!-- 通讯塔基座 -->
              <path d="M -32,20 L -18,-18 L 18,-18 L 32,20 Z" fill="url(#steelV)" stroke="#9d7948" stroke-width="1.6" />
            </g>
          </g>

          <!-- 拱形天穹黄铜窗框 -->
          <path d="M 786 250 L 786 112 A 164 115 0 0 1 1114 112 L 1114 250 Z" fill="none" stroke="url(#brassH)" stroke-width="2.6" />

          <!-- 中央通讯核心机械虹膜锁 (x=952, y=224) -->
          <g id="coreIrisLock" transform="translate(952, 224)">
            <circle cx="0" cy="0" r="32" fill="#141d1b" stroke="url(#brassV)" stroke-width="3" />
            <circle id="coreEnergyOrb" cx="0" cy="0" r="22" fill="url(#coreGlowGrad)" opacity="0.12" />
            <!-- 6 片虹膜锁叶片（Boss 第三幕旋转张开） -->
            <g id="irisBlades">
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(0)" />
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(60)" />
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(120)" />
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(180)" />
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(240)" />
              <path d="M 0,0 L 22,-6 L 16,14 Z" fill="#283530" stroke="#9d7948" stroke-width="1.2" transform="rotate(300)" />
            </g>
            <circle cx="0" cy="0" r="6" fill="#edcc83" stroke="#4c391e" stroke-width="1.2" />
          </g>

          <!-- 三路黄铜信号总线（严格按 大写 → 小写 → 数字 汇入中央控制台） -->
          <g id="signalBuses">
            <path id="busPathUpper" d="M 762 132 L 776 132 L 776 286 L 832 286" fill="none" stroke="#9d7948" stroke-width="4" stroke-linejoin="round" />
            <path id="busPathLower" d="M 762 214 L 786 214 L 786 298 L 952 298" fill="none" stroke="#8ee6cd" stroke-width="3.5" stroke-linejoin="round" opacity="0.7" />
            <path id="busPathDigit" d="M 762 296 L 796 296 L 796 310 L 1072 310" fill="none" stroke="#b4efa3" stroke-width="3.5" stroke-linejoin="round" opacity="0.7" />

            <!-- Boss 第二幕：沿总线汇入的光脉冲 -->
            <circle id="busPulseUpper" cx="762" cy="132" r="5" fill="#edcc83" opacity="0" filter="url(#glowSoft)" />
            <circle id="busPulseLower" cx="762" cy="214" r="5" fill="#8ee6cd" opacity="0" filter="url(#glowSoft)" />
            <circle id="busPulseDigit" cx="762" cy="296" r="5" fill="#b9f6a1" opacity="0" filter="url(#glowSoft)" />

            <!-- public_mismatch_2 交叉错序故障电弧 -->
            <g id="orderCrossFault" opacity="0">
              <path d="M 832 286 C 885 266, 900 318, 952 298" fill="none" stroke="#fb9873" stroke-width="3" stroke-dasharray="5 3" filter="url(#glowRust)" />
              <path d="M 952 286 C 900 266, 885 318, 832 298" fill="none" stroke="#fb9873" stroke-width="3" stroke-dasharray="5 3" filter="url(#glowRust)" />
              <text x="892" y="276" text-anchor="middle" fill="#fb9873" font-size="11" font-weight="800">顺序错位!</text>
            </g>
          </g>

          <!-- 三个机械计数轮与验收卡箍 (大写 / 小写 / 数字) -->
          <g id="counterBay" transform="translate(778, 322)">
            <!-- 计数轮 1: 大写 -->
            <g id="wheelBoxUpper" transform="translate(0, 0)">
              <rect x="0" y="0" width="108" height="78" rx="7" fill="#141c1a" stroke="#9d7948" stroke-width="1.8" />
              <rect x="8" y="6" width="92" height="18" rx="3" fill="url(#ivoryPlate)" />
              <text x="54" y="19" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700">1. 大写 A–Z</text>
              <rect x="26" y="29" width="56" height="36" rx="4" fill="#0d1312" stroke="#635943" stroke-width="1.4" />
              <text id="countUpperText" x="54" y="55" text-anchor="middle" fill="#edcc83" font-family="var(--font-mono)" font-size="25" font-weight="800">0</text>
              <!-- 验收卡箍 -->
              <rect id="clampUpper" x="34" y="-8" width="40" height="8" rx="2" fill="#635943" stroke="#edcc83" stroke-width="1" />
            </g>

            <!-- 计数轮 2: 小写 -->
            <g id="wheelBoxLower" transform="translate(120, 0)">
              <rect x="0" y="0" width="108" height="78" rx="7" fill="#141c1a" stroke="#8ee6cd" stroke-width="1.6" />
              <rect x="8" y="6" width="92" height="18" rx="3" fill="url(#ivoryPlate)" />
              <text x="54" y="19" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700">2. 小写 a–z</text>
              <rect x="26" y="29" width="56" height="36" rx="4" fill="#0d1312" stroke="#635943" stroke-width="1.4" />
              <text id="countLowerText" x="54" y="55" text-anchor="middle" fill="#8ee6cd" font-family="var(--font-mono)" font-size="25" font-weight="800">0</text>
              <rect id="clampLower" x="34" y="-8" width="40" height="8" rx="2" fill="#635943" stroke="#8ee6cd" stroke-width="1" />
            </g>

            <!-- 计数轮 3: 数字 -->
            <g id="wheelBoxDigit" transform="translate(240, 0)">
              <rect x="0" y="0" width="108" height="78" rx="7" fill="#141c1a" stroke="#b4efa3" stroke-width="1.6" />
              <rect x="8" y="6" width="92" height="18" rx="3" fill="url(#ivoryPlate)" />
              <text x="54" y="19" text-anchor="middle" fill="#182220" font-size="10.5" font-weight="700">3. 数字 0–9</text>
              <rect x="26" y="29" width="56" height="36" rx="4" fill="#0d1312" stroke="#635943" stroke-width="1.4" />
              <text id="countDigitText" x="54" y="55" text-anchor="middle" fill="#b4efa3" font-family="var(--font-mono)" font-size="25" font-weight="800">0</text>
              <rect id="clampDigit" x="34" y="-8" width="40" height="8" rx="2" fill="#635943" stroke="#b4efa3" stroke-width="1" />
            </g>
          </g>

          <!-- public_mismatch_1 模拟公开差异比对卡钳标注 -->
          <g id="mismatchCountTag" transform="translate(788, 256)" opacity="0">
            <rect x="0" y="0" width="328" height="44" rx="6" fill="#261816" stroke="#fb9873" stroke-width="1.8" />
            <text x="164" y="18" text-anchor="middle" fill="#fb9873" font-size="11.5" font-weight="800">模拟公开差异 · 计数偏差（期望 2 2 2 / 模拟实测 3 1 2）</text>
            <text x="164" y="35" text-anchor="middle" fill="#f4edda" font-size="10.5" opacity="0.88">教学示意数值，非玩家真实程序输出</text>
          </g>

          <!-- =================================================================
               完全不透明密封隔板（hidden_fail 专用，严禁透出任何隐藏数据）
               ================================================================= -->
          <g clip-path="url(#rightShutterClip)">
            <g id="sealedShutter" transform="translate(0, -370)">
              <rect x="762" y="54" width="380" height="364" fill="url(#shutterArmor)" stroke="#9d7948" stroke-width="2.5" />
              <!-- 装甲加强筋与铆钉 -->
              <g stroke="#394641" stroke-width="2">
                <line x1="774" y1="96" x2="1130" y2="96" />
                <line x1="774" y1="376" x2="1130" y2="376" />
                <line x1="774" y1="392" x2="1130" y2="392" />
              </g>
              <use href="#rivet" x="782" y="74" /><use href="#rivet" x="1122" y="74" />
              <use href="#rivet" x="782" y="398" /><use href="#rivet" x="1122" y="398" />

              <!-- 密封态告警铭牌（仅显示 passed / total 与密封态告警） -->
              <rect x="802" y="142" width="300" height="176" rx="10" fill="#141a19" stroke="#fb9873" stroke-width="2.2" />
              <text x="952" y="176" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="800" letter-spacing="0.08em">密封态告警 · 隐藏测试未通过</text>
              <line x1="826" y1="192" x2="1078" y2="192" stroke="#635943" stroke-width="1.2" />
              <text x="952" y="232" text-anchor="middle" fill="#edcc83" font-family="var(--font-mono)" font-size="13" font-weight="700">PASSED / TOTAL</text>
              <text id="sealedCountText" x="952" y="268" text-anchor="middle" fill="#f4edda" font-family="var(--font-mono)" font-size="30" font-weight="800">1 / 8</text>
              <text x="952" y="300" text-anchor="middle" fill="#9d7948" font-size="11">右侧总控舱已完全密封 · 不展示任何隐藏用例数据</text>
            </g>
          </g>

          <use href="#rivet" x="772" y="66" /><use href="#rivet" x="1132" y="66" />
          <use href="#rivet" x="772" y="406" /><use href="#rivet" x="1132" y="406" />
        </g>

        <!-- 底部黄铜状态底条 -->
        <g id="bottomBezel">
          <rect x="14" y="428" width="1132" height="36" rx="7" fill="url(#panelEnamel)" stroke="#635943" stroke-width="1.4" />
          <text x="28" y="450" fill="#edcc83" font-size="11.5" font-weight="700">天穹密码译码中枢 · A5-03 BOSS STAGE</text>
          <text id="actIndicatorText" x="580" y="450" text-anchor="middle" fill="#8ee6cd" font-family="var(--font-mono)" font-size="12" font-weight="700">READY</text>
          <text x="1132" y="450" text-anchor="end" fill="#f4edda" opacity="0.72" font-size="11">教学示意（非真实程序执行轨迹）</text>
        </g>
      </svg>
`,Ze={"E-A5-01":{art:He,mount:ze,step:.25,lessons:[{id:"count",title:"字符统计"}]},"E-A5-02":{art:Ue,mount:De,step:.25,lessons:[{id:"public",title:"倒带反转"},{id:"asym",title:"非对称交换"}]},"E-A5-03":{art:We,mount:Ve,step:.25,lessons:[{id:"cipher",title:"三路分类"}]}},Re="(prefers-reduced-motion: reduce)";function Ke({level:F,stage:g,run:v,speed:l,obscured:i,openReport:c,onFinish:p}){const S=Ze[F],r="comm-"+ft.useId().replace(/[^\w-]/g,"")+"-",e=ft.useRef(null),Z=ft.useRef(null),s=ft.useRef(void 0),t=ft.useRef(void 0),[n,V]=ft.useState(),Y=n?.run===v?n.algorithm:void 0,b=ft.useMemo(()=>Ne(F,g.stdin,v,Y!==void 0),[F,g.stdin,v,Y]),[m,w]=ft.useState(),[G,N]=ft.useState(l===2?2:1),[K,xt]=ft.useState(()=>matchMedia(Re).matches),[et,y]=ft.useState(()=>document.hidden),[I,C]=ft.useState(!0),d=l===0||K,o=i||et||!I,R=ft.useRef({rate:G,reduced:d,blocked:o,obscured:i,inView:I});ft.useLayoutEffect(()=>{const k=e.current;if(k)return s.current=S.mount(Fe(k,S.art,r)),()=>{s.current=void 0,k.replaceChildren()}},[S,r]),ft.useLayoutEffect(()=>{const k=matchMedia(Re);function P(){xt(k.matches)}function Q(){t.current?.clock.setBlocked(document.hidden||R.current.obscured||!R.current.inView),y(document.hidden)}function nt(){t.current?.clock.setBlocked(!0)}k.addEventListener("change",P),document.addEventListener("visibilitychange",Q),window.addEventListener("pagehide",nt),window.addEventListener("pageshow",Q);let lt;return typeof IntersectionObserver<"u"&&Z.current&&(lt=new IntersectionObserver(rt=>{const wt=!!(rt[0]?.isIntersecting??!0);C(wt),t.current?.clock.setBlocked(document.hidden||R.current.obscured||!wt)},{threshold:.05}),lt.observe(Z.current)),()=>{k.removeEventListener("change",P),document.removeEventListener("visibilitychange",Q),window.removeEventListener("pagehide",nt),window.removeEventListener("pageshow",Q),lt?.disconnect()}},[]),ft.useLayoutEffect(()=>{(l===1||l===2)&&N(l)},[l]),ft.useLayoutEffect(()=>{R.current={rate:G,reduced:d,blocked:o,obscured:i,inView:I};const k=t.current;k&&(k.clock.setRate(G),k.clock.setBlocked(o),d&&!o&&k.clock.seek(k.end))},[G,d,o,i,I]),ft.useLayoutEffect(()=>{const k=s.current;if(!k)return;const P=b.state==="idle_fault"&&v.state!=="idle"?0:k.duration(b.state),Q=Ie(P,lt=>{k.draw(lt.time,P,b,Y),w({...lt,view:b,end:P})});t.current={clock:Q,end:P};const nt=R.current;return Q.setRate(nt.rate),Q.setBlocked(nt.blocked||document.hidden),nt.reduced||P===0?Q.seek(P):Q.play(),()=>{Q.dispose(),t.current=void 0}},[b,Y,S,v.state]),ft.useEffect(()=>{o||!m||m.view!==b||m.playing||m.time<m.end||(b.state==="passed"||b.state==="boss_clear")&&v.state==="result"&&v.report.source!=="trusted_fixture"&&p(v.report)},[o,m,b,v,p]);const J=m?.time??0,a=m?.end??0,H=!!m?.playing,T=o||d||a===0,O=()=>t.current?.clock;return z.jsxs("div",{className:"communication-stage","data-scene":F,"data-communication-state":b.state,"data-communication-art":"ready","data-conceal-public":b.concealPublic?"":void 0,children:[z.jsx("div",{className:"communication-frame",ref:Z,children:z.jsx("div",{className:"communication-art",ref:e})}),z.jsxs("div",{className:"communication-status",children:[z.jsxs("p",{role:"status",children:[z.jsx("strong",{children:b.status}),b.count&&z.jsxs("span",{children:["通过 ",b.count," 组用例"]})]}),b.caption&&z.jsx("p",{className:"communication-caption",children:b.caption}),b.detail&&z.jsx("p",{children:b.detail})]}),z.jsxs("div",{className:"communication-controls",children:[z.jsxs("div",{className:"communication-buttons",role:"group","aria-label":"动画播放",children:[z.jsx("button",{type:"button",disabled:T,onClick:()=>H?O()?.pause():O()?.play(J>=a),children:H?"暂停":J>=a?"重播":"播放"}),z.jsx("button",{type:"button",disabled:T||J<=0,onClick:()=>O()?.seek(J-S.step),children:"后退一步"}),z.jsx("button",{type:"button",disabled:T||J>=a,onClick:()=>O()?.seek(J+S.step),children:"前进一步"}),z.jsx("button",{type:"button",disabled:T||J>=a,onClick:()=>O()?.seek(a),children:"跳至终帧"})]}),z.jsxs("div",{className:"communication-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(k=>z.jsxs("button",{type:"button","aria-pressed":G===k&&!d,disabled:d||o,onClick:()=>N(k),children:[k,"×"]},k)),d&&z.jsx("small",{children:"减少动态效果"})]}),z.jsxs("label",{className:"communication-scrubber",children:["动画进度",z.jsx("input",{type:"range",min:0,max:a,step:"any",value:J,disabled:T,onChange:k=>O()?.seek(Number(k.currentTarget.value))}),z.jsxs("span",{children:[J.toFixed(2)," / ",a.toFixed(2)," s"]})]}),z.jsxs("div",{className:"communication-buttons",role:"group","aria-label":"教学演示",children:[S.lessons.map(k=>z.jsxs("button",{type:"button","aria-pressed":Y===k.id,disabled:o||v.state==="pending"||d&&Y===k.id,onClick:()=>Y===k.id?O()?.play(!0):V({run:v,algorithm:k.id}),children:["演示",k.title]},k.id)),Y&&z.jsx("button",{type:"button",disabled:o,onClick:()=>V(void 0),children:"结束演示"}),v.state!=="idle"&&z.jsx("button",{type:"button",onClick:c,children:"判题报告"})]})]}),!b.concealPublic&&z.jsxs("details",{className:"communication-sample",open:b.publicOutput?!0:void 0,children:[z.jsx("summary",{children:b.publicOutput?"公开样例回执":"公开样例"}),z.jsxs("div",{className:"console-results",children:[z.jsxs("div",{children:[z.jsx("strong",{children:"公开样例输入"}),z.jsx("pre",{children:g.stdin})]}),b.publicOutput&&z.jsxs("div",{children:[z.jsx("strong",{children:"公开样例实际输出"}),z.jsx("pre",{children:b.publicOutput.actual||"（空）"})]}),z.jsxs("div",{children:[z.jsx("strong",{children:"公开样例预期输出"}),z.jsx("pre",{children:b.publicOutput?.expected??g.stdout})]})]})]})]})}export{Ke as CommunicationStage};
