import{a as ve,b as Ee,r as _t,j as q,c as Ie}from"./main-D1oljtH2.js";import"./index-O8fHQnf4.js";const Oe={"E-A5-01":{idle_fault:"通讯塔频段工位就绪，等待信号词与目标字符接入。",demo_guide:"教学示意：逐位读取字符槽，区分大小写比对目标字符并计次，遇终止符停带。",compile_error:"编译未通过，译码站保持冷态锁定（约 1.15 秒），请检查语法与数组声明。",runtime_error:"程序运行中途发生异常中断，通讯纸带机构触发机械抱闸。",public_mismatch_1:"公开样例计数与预期不符（期望 2）。请核对是否严格区分大小写比较。",public_mismatch_2:"公开样例输出偏差（期望 2）。请检查缓冲区长度、计数器初值与字符读入。",public_difference:"公开样例输出与期望值（2）不符，请检查字符比对与输出格式。",hidden_fail:"公开首例通过，隐藏测例密封隔板已闭合。当前通过进度：{count}（隐藏数据已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"频段计数器校准完成！通讯字符统计全部校验通过，通道恢复稳定。"},"E-A5-02":{idle_fault:"黄铜双向通讯倒带机待机，等待输入待反转信号词。",demo_guide:"教学示意：按对称下标双向夹取交换，首尾互换并保留末尾终止符。",compile_error:"编译未通过，双向倒带机保持冷态锁定（约 1.15 秒），请修正语法错误。",runtime_error:"程序运行异常中断，倒带夹爪与导轨触发机械抱闸。",public_mismatch_1:"公开样例序列未反转（期望 TOBOR）。请检查交换循环是否执行或交换了两次。",public_mismatch_2:"公开样例输出序列与预期不符（期望 TOBOR）。请核对有效长度与末尾终止符。",public_difference:"公开样例输出与期望反转串（TOBOR）不符，请核对下标边界。",hidden_fail:"公开首例通过，隐藏测例密封隔板已闭合。当前通过进度：{count}（隐藏数据已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"反向中继修复完成！逆向通讯全部校验通过，双工链路恢复畅通。"},"E-A5-03":{idle_fault:"通讯核心静默待启，三路字符分拣闸门与天穹天线已锁定待命。",demo_guide:"教学示意：逐字分流至大写、小写、数字三条机械通道，遇终止符停机定格 2 2 2。",compile_error:"核心主控程序编译拒签，机构维持冷态锁定（约 1.15 秒），禁止通电启机。",runtime_error:"运行期异常中断，三路分拣卷带触发紧急机械抱闸。",public_mismatch_1:"公开样例三项计数偏差（期望 2 2 2）。请核对 ASCII 区间条件与逻辑与写法。",public_mismatch_2:"公开样例输出顺序或格式偏差（期望 2 2 2）。请按大写、小写、数字依次输出。",public_difference:"公开样例输出与期望三路计数（2 2 2）不符。",hidden_fail:"公开首例校验通过，右侧隐藏测例舱已完全密封。当前通过进度：{count}（密封态告警）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",boss_clear:"三幕复苏演出全数完成！天穹通讯塔启动，全城加密通讯链路全面恢复。"}},Ge=["三路字符识别模块验收完成。","分类数据汇合，通讯链路贯通。","天穹通讯塔启动，全城信号恢复。"];function ue(F,g,v){return(Oe[F][g]??"").replace("{count}",v||"--")}const Be={"E-A5-01":{intro:"黄铜通讯译码站待检，等待按区分大小写规则统计目标字符次数。",compile:"编译未通过，黄铜通讯译码站冷态拒签。",runtime:"运行异常或超时，通讯纸带读取机构急停抱闸。"},"E-A5-02":{intro:"黄铜双向通讯倒带机待检，等待将无空格 ASCII 信号词完整反转。",compile:"编译未通过，双向通讯倒带机冷态拒签。",runtime:"运行异常或超时，倒带交换机械臂紧急抱闸。"},"E-A5-03":{intro:"天穹通讯塔核心处于停摆锁定态，等待完成三路字符分类统计。",compile:"编译未通过，通讯塔核心校验阵列冷态拒签。",runtime:"运行异常或超时，三路分拣卷带触发紧急抱闸。"}},Pe=new Set(["runtime_error","timeout","memory_limit","output_limit"]),Ae=F=>F.match(/[^\x09-\x0d\x20]+/g)??[];function Me(F,g,v,l){const i=Ae(v),c=Ae(l);if(F==="E-A5-01"){const[y="",R=""]=Ae(g);let r=0;const e=R.toLowerCase();for(const W of y)W.toLowerCase()===e&&r++;return i.length===1&&i[0]===String(r)&&i[0]!==c[0]?{state:"public_mismatch_1",status:"公开差异：输出计数与区分大小写期望不符。",actualTokens:i}:{state:"public_mismatch_2",status:"公开差异：输出计数与公开样例期望不符。",actualTokens:i}}if(F==="E-A5-02"){const[y=""]=Ae(g);return i.length===1&&i[0]===y&&i[0]!==c[0]?{state:"public_mismatch_1",status:"公开差异：输出与原词相同，尚未完成反转。",actualTokens:i}:{state:"public_mismatch_2",status:"公开差异：输出字符串与预期反转结果不符。",actualTokens:i}}if(F==="E-A5-03"){if(i.length===3&&c.length===3){const y=i.reduce((e,W)=>e+Number(W),0),R=c.reduce((e,W)=>e+Number(W),0);return[...i].sort().join(",")===[...c].sort().join(",")&&i.join(" ")!==c.join(" ")?{state:"public_mismatch_2",status:"公开差异：三路输出顺序与“大写 小写 数字”期望不符。",actualTokens:i}:Number.isFinite(y)&&y===R?{state:"public_mismatch_1",status:"公开差异：三路分类计数分布与期望不符。",actualTokens:i}:{state:"public_mismatch_1",status:"公开差异：三路分类计数与公开样例期望不符。",actualTokens:i}}return{state:"public_mismatch_2",status:"公开差异：输出项数或格式与预期三项计数不符。",actualTokens:i}}return{state:"public_difference",status:"公开样例差异",actualTokens:i}}function _e(F){const g=F.settlement;if(g)return g.awarded?"首通结算：+"+g.xp+" XP · +"+g.parts+" 零件"+(g.next==="E-A6-01"?" · 下一章：A6 指针与内存坐标区 (E-A6-01)":""):"本关奖励已领取"}function Ne(F,g,v,l=!1){const i=Be[F],c={state:"idle_fault",status:i.intro,caption:ue(F,"idle_fault",""),detail:"",count:"",ratio:0,concealPublic:!1};if(l)return{...c,state:"demo_guide",status:"教学示意（示例推演，非你的代码运行轨迹）",caption:ue(F,"demo_guide","")};if(v.state!=="result"){if(v.state==="idle")return c;const s=ve(v,!1);return{...c,status:s.label,detail:v.state==="error"?v.message:s.direction}}const y=v.report;if(y.source==="trusted_fixture")return c;const R=y.caseScope==="hidden",e=y.total!==void 0&&y.passed!==void 0?y.passed+" / "+y.total:"",W={...c,status:Ee(y).label,concealPublic:R,count:e,ratio:y.total&&y.passed!==void 0?y.passed/y.total:0,passed:y.passed};if(y.status==="compile_error"||y.status==="compile_timeout"){const s=R?"":y.diagnostics?.split(/\r?\n/).find(t=>t.trim())||y.message||W.status;return{...W,state:"compile_error",status:i.compile,caption:ue(F,"compile_error",e),detail:s}}if(Pe.has(y.status))return{...W,state:"runtime_error",status:i.runtime,caption:ue(F,"runtime_error",e),detail:R?"":W.status};if(y.status==="wrong_answer"||y.status==="no_output"){if(R)return{...W,state:"hidden_fail",status:"公开样例通过，隐藏用例未全部通过。",caption:ue(F,"hidden_fail",e)};if(y.caseScope!=="public"||!y.visible)return W;const s={actual:y.visible.stdout,expected:y.visible.expected},t=Me(F,g,s.actual,s.expected),n=t.state??"public_difference";return{...W,...t,caption:ue(F,n,e),publicOutput:s}}if(y.status==="passed"){const s=!R&&y.visible?{actual:y.visible.stdout,expected:y.visible.expected}:void 0;if(y.mode==="sample")return{...W,state:"sample_pass",status:"公开样例通过",caption:ue(F,"sample_pass",e),publicOutput:s};const t=F==="E-A5-03"?"boss_clear":"passed";return{...W,state:t,status:F==="E-A5-03"?"全部校验通过，天穹通讯塔复苏。":"全部校验通过",caption:ue(F,t,e),publicOutput:s,settlementText:F==="E-A5-03"?_e(y):void 0,bossActs:F==="E-A5-03"?Ge:void 0}}return W}function Fe(F,g,v){const l=R=>v+R,i=document.createElement("template");i.innerHTML=g.replace(/\bid="([\w-]+)"/g,(R,r)=>'id="'+l(r)+'"').replace(/\bhref="#([\w-]+)"/g,(R,r)=>'href="#'+l(r)+'"').replace(/\bxlink:href="#([\w-]+)"/g,(R,r)=>'xlink:href="#'+l(r)+'"').replace(/url\(#([\w-]+)\)/g,(R,r)=>"url(#"+l(r)+")");const c=i.content.firstElementChild;if(!(c instanceof SVGSVGElement))throw new Error("通讯塔工位缺少 SVG 图层。");const y=R=>c.querySelector("#"+l(R));return F.replaceChildren(c),{get:y,paint:R=>"url(#"+l(R)+")"}}function ze({get:F,paint:g}){const v=(p,E,C)=>p<E?E:p>C?C:p,l=(p,E,C)=>p+(E-p)*C,i=(p,E,C)=>E===p?1:v((C-p)/(E-p),0,1),c=p=>1-Math.pow(1-v(p,0,1),3),y=p=>{const E=v(p,0,1);return E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2},R=p=>{const E=v(p,0,1),C=1.35;return 1+(C+1)*Math.pow(E-1,3)+C*Math.pow(E-1,2)},r=p=>F(p),e={stageContainer:r("stageContainer"),obscuredVeil:r("obscuredVeil"),playbackBadge:r("playbackBadge"),scrubber:r("scrubber"),timeReadout:r("timeReadout"),btnPlayPause:r("btnPlayPause"),btnStepBack:r("btnStepBack"),btnStepFwd:r("btnStepFwd"),btnReplay:r("btnReplay"),btnEnd:r("btnEnd"),btnObscured:r("btnObscured"),telState:r("telState"),telRaf:r("telRaf"),telSpeed:r("telSpeed"),telVis:r("telVis"),telIo:r("telIo"),telObs:r("telObs"),towerWaves:r("tower-waves"),towerWave1:r("tower-wave-1"),towerWave2:r("tower-wave-2"),towerWave3:r("tower-wave-3"),towerDish:r("tower-dish"),towerBeacon:r("tower-beacon"),towerBeaconHalo:r("tower-beacon-halo"),tlamps:[0,1,2,3,4].map(p=>r("tlamp-"+p)),tlampGlows:[0,1,2,3,4].map(p=>r("tlamp-glow-"+p)),coilHalo:r("coil-halo"),relayKnife:r("relay-knife"),relayLed:r("relay-led"),relayStatusTxt:r("relay-status-txt"),leadscrewThreads:r("leadscrew-threads"),reelLeft:r("reel-left"),reelRight:r("reel-right"),slotHalos:[0,1,2,3,4].map(p=>r("slot-halo-"+p)),slotOutlines:[0,1,2,3,4].map(p=>r("slot-outline-"+p)),slotDots:[0,1,2,3,4].map(p=>r("slot-dot-"+p)),nullTripLatch:r("null-trip-latch"),readHeadCarriage:r("read-head-carriage"),readProbe:r("read-probe"),scanCone:r("scan-cone"),probeSpark:r("probe-spark"),carriageLed:r("carriage-led"),headLockPin:r("head-lock-pin"),tapeBrake:r("tape-brake"),brakeSparks:r("brake-sparks"),zoneAPortLed:r("zone-a-port-led"),busAbCore:r("bus-ab-core"),busAbPulse:r("bus-ab-pulse"),zoneBPortLed:r("zone-b-port-led"),hostModeBg:r("host-mode-bg"),hostModeText:r("host-mode-text"),targetDrumVal:r("target-drum-val"),targetGear:r("target-gear"),targetLed:r("target-led"),caseLockKnob:r("case-lock-knob"),caseLed:r("case-led"),cmpIdxLabel:r("cmp-idx-label"),cmpCharVal:r("cmp-char-val"),cmpCharAsc:r("cmp-char-asc"),cmpTargetVal:r("cmp-target-val"),cmpTargetAsc:r("cmp-target-asc"),cmpHalo:r("cmp-halo"),cmpRocker:r("cmp-rocker"),cmpOpText:r("cmp-op-text"),cmpResLed:r("cmp-res-led"),cmpResText:r("cmp-res-text"),driveRpmText:r("drive-rpm-text"),driveGearA:r("drive-gear-a"),driveGearB:r("drive-gear-b"),triggerCam:r("trigger-cam"),triggerRod:r("trigger-rod"),compileLockOverlay:r("compile-lock-overlay"),compileBoltBar:r("compile-bolt-bar"),runtimeBrakeOverlay:r("runtime-brake-overlay"),busBcCore:r("bus-bc-core"),counterDrum:r("counter-drum"),counterLockPawl:r("counter-lock-pawl"),pubLamp:r("pub-lamp"),pubLampHalo:r("pub-lamp-halo"),pubLampLabel:r("pub-lamp-label"),waveFault:r("wave-fault"),waveClean:r("wave-clean"),waveFlat:r("wave-flat"),outputSlip:r("output-slip"),outputSlipText:r("output-slip-text"),acceptCardBg:r("accept-card-bg"),acceptHalo:r("accept-halo"),acceptLed:r("accept-led"),acceptTitle:r("accept-title"),acceptLine1:r("accept-line1"),acceptLine2:r("accept-line2"),hiddenSealShutter:r("hidden-seal-shutter"),sealedCountText:r("sealed-count-text"),benchRightNote:r("bench-right-note")},W=new Map;function s(p,E){p&&W.get(p)!==E&&(W.set(p,E),p.textContent=E)}const t=new Map;function n(p,E,C){if(!p)return;const f=p.id+"|"+E;t.get(f)!==C&&(t.set(f,C),p.setAttribute(E,C))}const D=74,j=[120,180,240,300,360],m=["a","A","a","B","\\0"],L=["ASCII 97","ASCII 65","ASCII 97","ASCII 66","ASCII 00"],w=["match","case_diff","match","diff","null"],M=[{start:.65,end:1.85},{start:1.85,end:3},{start:3,end:4.2},{start:4.2,end:5.3},{start:5.3,end:6.4}],_={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:7.6,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let Z={levelId:"E-A5-01",passed:1,total:8};function ct(p,E){const f=(_[p]||_.demo_guide).duration,o=v(E,0,f);let b=D,X=0,a=0,N=0,T=0,O=1,S="#3a4a43",V=-38,At="#2c3a34",Ct="STANDBY",Nt=0,it=0,Wt=0,re=-1,Ft=0,zt="--",Rt=0,St="#2c3a34",lt="#2c3a34",xe=48,Jt="s[i]",dt="--",ht="ASCII --",pt="--",rt="ASCII --",z="==",ie=0,Y=0,Dt=g("haloGreen"),nt="#2c3a34",H="等待卷带字符信号输入",U=0,J=0,K=0,P="待机 0 RPM",ce=0,ot=0,Zt=-28,vt="#2a3832",Vt=g("haloGreen"),Ht=0,Et="待检",Xt=0,Yt=0,ne=0,qt=0,oe=-38,jt="stdout: 2",yt="#635943",gt="#2a3832",le=g("haloGreen"),It=0,ut="译码站待检",Ot="期望输出: 2  (aAaB 中 'a' 出现 2 次)",Gt="等待载波接通与字符统计程序验收",se=-184,pe=0,fe=-40,me=0,we=0,ye=0,Kt="待检状态",wt="#8ee6cd",mt="#635943",bt="STAGE III · 独立计数与信号恢复",kt="#4a5a54",Bt=g("haloGreen"),Pt=0,te=0,ge=0,be=0;const st=[0,0,0,0,0],ae=[0,0,0,0,0],Ut=[0,0,0,0,0],at=["#2c3a34","#2c3a34","#2c3a34","#2c3a34","#2c3a34"];if(p==="idle_fault"){const k=.5+.5*Math.sin(o/f*Math.PI*2);Kt="待检 · 信号失谐",wt="#fb9873",mt="#945640",bt="STAGE III · 译码站待修复",b=D,T=0,O=1,S=k>.5?"#8b4b38":"#4b332b",V=-34+Math.sin(o/f*Math.PI*2)*2.5,At=k>.5?"#fb9873":"#5a3428",Ct="UNLINKED",Xt=.72+.2*k,H="读头驻停锁定 · 等待字符统计程序接入",vt="#4a332b",Et="待检",gt="#fb9873",le=g("haloRust"),It=.2+.25*k,yt="#7d5342",ut="通讯站待检 · 载波未锁定",Ot=`字符卷带已装载 "aAaB\\0" · 目标 'a'`,Gt="请查看教学示意或提交代码恢复通讯",kt=k>.55?"#fb9873":"#5c392d",Bt=g("haloRust"),Pt=.22+.22*k,be=Math.sin(o/f*Math.PI*2)*3.5,st[2]=1.2+.25*k}else if(p==="demo_guide"){Kt="教学示意 · 非实测",wt="#8ee6cd",mt="#8ee6cd",bt="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const k=i(0,.65,o);for(let d=0;d<5;d++)st[d]=v(i(.06*d,.06*d+.26,o),0,.68);if(V=l(-38,16,R(i(.05,.42,o))),At=k>.45?"#8ee6cd":"#edcc83",Ct=k>.45?"DEMO ON":"WARMUP",Nt=.55*c(k),T=l(0,-14,c(i(.18,.52,o))),O=1-c(i(.28,.55,o)),S=k>.5?"#8ee6cd":"#edcc83",Wt=c(i(.24,.62,o)),Ft=c(i(.32,.65,o)),zt=k>.45?"'a'":"--",Rt=c(k)*120,St=k>.5?"#8ee6cd":"#edcc83",lt=k>.55?"#b9f6a1":"#edcc83",pt=k>.45?"'a'":"--",rt=k>.45?"ASCII 97":"ASCII --",P="教学步进准备就绪",kt="#8ee6cd",Bt=g("haloSea"),Pt=.35*k,Yt=.35*k,qt=-(o*28%28),o>=.65&&o<6.4){let d=0;for(let et=0;et<5;et++)o>=M[et].start&&(d=et);const G=M[d],u=o-G.start,Q=G.end-G.start;let Qt=0;for(let et=0;et<d;et++)w[et]==="match"?(Qt+=1,at[et]="#b9f6a1",Ut[et]=.42):(w[et]==="case_diff"||w[et]==="diff")&&(at[et]="#9d7948");const $t=d===0?D:j[d-1],Lt=j[d],ft=.27,Mt=.39,tt=Q-.18;if(u<ft){const et=y(u/ft);b=l($t,Lt,et),it=d*42+et*42,X=0,ot=Qt,U=d*72+et*30,P="步进定位 s["+d+"]...",Jt="s["+d+"]",dt="--",ht="读取中...",nt="#8ee6cd",H="教学示意：读头移动至 s["+d+"]"}else{b=Lt,it=(d+1)*42,u<Mt?X=l(0,17,c((u-ft)/(Mt-ft))):u<tt?X=17:X=l(17,0,y((u-tt)/.18));const et=w[d],Ce=m[d],Re=L[d];if(a=u<tt?.85:l(.85,0,(u-tt)/.18),N=u>=.35&&u<tt?.88:0,re=v((u-.34)/.16,0,1),Jt="s["+d+"]",dt="'"+Ce+"'",ht=Re,et==="match"){const Tt=c(i(.35,.49,u));Ut[d]=Tt,ae[d]=u<tt?.85*Tt:l(.85,.2,(u-tt)/.18),at[d]="#b9f6a1",z="==",ie=Math.sin(v(i(.4,.62,u),0,1)*Math.PI)*-4,Dt=g("haloGreen"),Y=.72*Tt,nt="#b9f6a1",H="s["+d+"]='a' == 'a' · 精确匹配，计数 +1";const A=y(i(.52,.72,u));ot=Qt+A;const h=v(i(.48,.74,u),0,1);J=Math.sin(h*Math.PI)*34,K=Math.sin(h*Math.PI)*14,U=d*72+30+A*60,P="匹配触发 · 计数轮 +1"}else if(et==="case_diff"){const Tt=c(i(.36,.54,u));Ut[d]=.75*Tt*(u<tt?1:.3),ae[d]=u<tt?.65*Tt:0,at[d]="#edcc83",z="≠",ie=l(0,15,R(i(.38,.6,u))),Dt=g("haloGold"),Y=.62*Tt,nt="#edcc83",H="s[1]='A'(65) ≠ 'a'(97) · 大小写不符，不计入",ot=Qt,U=d*72+30,P="大小写滤除 · 计数不变"}else if(et==="diff"){const Tt=c(i(.36,.54,u));Ut[d]=.65*Tt*(u<tt?1:.2),ae[d]=u<tt?.55*Tt:0,at[d]="#9d7948",z="≠",ie=l(0,14,R(i(.38,.6,u))),Dt=g("haloGold"),Y=.5*Tt,nt="#edcc83",H="s[3]='B'(66) ≠ 'a'(97) · 字符不符，不计入",ot=Qt,U=d*72+30,P="非目标字符 · 计数不变"}else if(et==="null"){const Tt=c(i(.35,.52,u));Ut[d]=Tt,ae[d]=.85*Tt,at[d]="#8ee6cd",ce=l(0,22,R(i(.38,.6,u))),z="\\0",ie=l(0,-10,R(i(.38,.6,u))),Dt=g("haloSea"),Y=.72*Tt,nt="#8ee6cd",H="s[4]='\\0' · 触及字符串终止符，停止循环",ot=Qt,U=d*72+30,P="终止符触停 · 脱离驱动"}}}else if(o>=6.4){const d=y(i(6.4,7.05,o));b=l(j[4],D,d),it=210,at[0]="#b9f6a1",at[1]="#9d7948",at[2]="#b9f6a1",at[3]="#9d7948",at[4]="#8ee6cd",Ut[0]=.65,Ut[2]=.65,Ut[4]=.85,ce=22,ot=2,U=360,P="扫描收束 · 计数锁定 2",Zt=l(-28,2,R(i(6.55,6.95,o))),oe=l(-38,0,R(i(6.72,7.25,o))),jt="stdout: 2",Jt="终止完成",dt="2",ht="匹配总数",z="✓",Dt=g("haloSea"),Y=.55,nt="#8ee6cd",H="教学示意完成 · 统计结果锁定为 2";const G=c(i(6.95,7.5,o));for(let u=0;u<5;u++)st[u]=l(.68,.92,G);Yt=l(.35,.82,G),vt="#8ee6cd",Vt=g("haloSea"),Ht=.72*G,Et="示意通过",yt="#8ee6cd",gt="#8ee6cd",le=g("haloSea"),It=.65*G,ut="教学示意完成 · 输出 2",Ot="匹配: s[0]='a', s[2]='a' · 遇 s[4]='\\0' 停止",Gt="逐字符过程为教学示意 · 不发放正式奖励"}}else if(p==="compile_error"){Kt="冷态锁止 · 编译失败",wt="#fb9873",mt="#fb9873",bt="STAGE III · 编译未通过（冷态锁定）",b=D,T=0,O=1,S="#58352b",Wt=0,Ft=0;const k=i(0,.22,o),d=i(.22,.45,o),G=o>.2&&o<.42?Math.sin((o-.2)*68)*(1-(o-.2)/.22)*3:0;if(V=-38+c(k)*9-c(d)*9+G,At="#5e3328",Ct="LOCKED",pe=v(i(.22,.4,o),0,1),fe=l(-40,0,R(i(.26,.78,o))),ot=4,ne=.85,nt="#fb9873",H="编译拒签 · 接收与译码主机保持冷态",P="冷态锁止 · 0 RPM",o>=.72){const u=c(i(.72,1.15,o));st[2]=1.85*u,vt="#fb9873",Vt=g("haloRust"),Ht=.65*u,Et="拒签",yt="#fb9873",gt="#fb9873",le=g("haloRust"),It=.68*u,ut="冷态锁止 · 编译失败",Ot="载波继电器未接通 · 未执行代码",Gt="请先修正语法或声明错误后再运行",kt="#6b382a"}}else if(p==="runtime_error"){Kt="运行抱闸 · 中途冻结",wt="#fb9873",mt="#fb9873",bt="STAGE III · 运行时机械抱闸";const k=c(i(0,.6,o));for(let d=0;d<5;d++)st[d]=o<1.75?.55*k:.12;if(V=o<1.75?l(-38,16,k):l(16,-24,c(i(1.75,2.15,o))),At=o<1.75?"#8ee6cd":"#fb9873",Ct=o<1.75?"RUNNING":"TRIPPED",Nt=o<1.75?.45*k:.1,T=l(0,-14,c(i(.15,.5,o))),O=1-c(i(.25,.5,o)),Wt=o<1.75?c(i(.3,.65,o)):.2,zt=o>=.45?"'a'":"--",Rt=c(i(.35,.9,o))*95,St=o<1.75?"#8ee6cd":"#fb9873",lt=o<1.75?"#8ee6cd":"#fb9873",pt=o>=.45?"'a'":"--",rt=o>=.45?"ASCII 97":"ASCII --",o>=.65&&o<1.75){const d=y((o-.65)/1.1);b=l(D,216,d),it=d*110,U=d*165,S="#edcc83",nt="#edcc83",H="字符卷带扫描推进中…",P="扫描传动中…",Xt=.45}else if(o>=1.75){const d=o-1.75;b=216+(d<.3?Math.sin(d*48)*(1-d/.3)*3.8:0),it=110,U=165,S="#fb9873",we=c(i(1.75,1.96,o)),ye=o<2.38?v(1-(o-1.75)/.63,0,1):0,me=c(i(1.95,2.38,o)),ot=4,Zt=2,ne=.92,P="紧急抱闸 · 机构锁死",st[1]=1.95,st[3]=1.95,nt="#fb9873",H="传动紧急抱闸 · 禁止输出有效结果";const u=c(i(2,2.5,o));vt="#fb9873",Vt=g("haloRust"),Ht=.68*u,Et="中断",yt="#fb9873",gt="#fb9873",le=g("haloRust"),It=.7*u,ut="运行中断 · 机械抱闸冻结",Ot="计数器冻结 (--) · 无有效输出",Gt="未定位具体源码行，请检查边界与运行安全",kt="#fb9873",Bt=g("haloRust"),Pt=.45*u}}else if(p==="public_mismatch_1"||p==="public_mismatch_2"){const k=p==="public_mismatch_1",d=k?3:1;Kt=k?"公开差异 · 偏多(3)":"公开差异 · 偏少(1)",wt="#fb9873",mt="#fb9873",bt="STAGE III · 公开输出差异（非源码归因）";const G=c(i(0,.75,o));for(let u=0;u<5;u++)st[u]=.5*G;if(V=l(-38,16,G),At="#8ee6cd",Ct="ACTIVE",Nt=.45*G,T=l(0,-14,G),O=1-G,Wt=c(i(.22,.75,o)),Ft=c(i(.3,.75,o)),zt=G>.4?"'a'":"--",Rt=G*120,St="#8ee6cd",lt="#8ee6cd",pt=G>.4?"2":"--",rt=G>.4?"公开期望":"ASCII --",o>=.75&&o<2.25){const u=(o-.75)/1.5,Q=u<.5?y(u*2):y((1-u)*2);b=l(D,j[4],Q),it=u*180,U=u*240,S="#edcc83",Jt="公开样例",dt="...",ht="汇总核验",nt="#edcc83",H="正在核验公开样例输出结果…",P="汇总核验运行中",ot=l(0,d,y(i(1.15,2.2,o))),Xt=.4}else if(o>=2.25){b=D,it=180,U=240,ot=d,Zt=l(-28,2,R(i(2.25,2.65,o))),oe=l(-38,0,R(i(2.42,3,o))),jt="stdout: "+d;const u=c(i(2.7,3.35,o));st[2]=1.95*u,st[4]=1.95*u,Xt=.92,Jt="实测输出",dt=String(d),ht=k?"结果偏多":"结果偏少",pt="2",rt="公开期望",z="≠",ie=k?-13:13,Dt=g("haloRust"),Y=.68*u,nt="#fb9873",H=k?"公开输出差异：实测 3 ≠ 期望 2（计数偏多）":"公开输出差异：实测 1 ≠ 期望 2（计数偏少）",P="核验不符 · 载波失谐",vt="#fb9873",Vt=g("haloRust"),Ht=.72*u,Et="差异",yt="#fb9873",gt="#fb9873",le=g("haloRust"),It=.72*u,ut=k?"公开验收未通过 · 计数偏多":"公开验收未通过 · 计数偏少",Ot="期望输出: 2  |  预览实测: "+d,Gt="仅反映公开输出差异，不推断具体源码行",kt="#fb9873",Bt=g("haloRust"),Pt=.42*u}}else if(p==="hidden_fail"){Kt="公开通过 · 隐藏密封",wt="#edcc83",mt="#edcc83",bt="STAGE III · 隐藏区已密封（离线模拟预览）";const k=c(i(0,1.35,o));for(let d=0;d<3;d++)st[d]=.85*k;if(V=l(-38,16,c(i(0,.45,o))),At="#b9f6a1",Ct="PUB PASS",Nt=.55*k,T=l(0,-14,c(i(0,.42,o))),O=1-c(i(.1,.42,o)),Wt=c(i(.15,.62,o)),Ft=c(i(.22,.65,o)),zt="'a'",Rt=k*140,St="#b9f6a1",lt="#b9f6a1",pt="2",rt="公开期望",o<1.45){const d=o<.725?y(o/.725):y((1.45-o)/.725);b=l(D,j[3],d),it=o/1.45*160,U=o/1.45*220}else b=D,it=160,U=220;if(ot=l(0,2,y(i(.5,1.4,o))),Zt=l(-28,2,R(i(1.38,1.72,o))),oe=l(-38,0,R(i(1.18,1.62,o))),jt="stdout: 2",Yt=.65,o>=1.42&&(vt="#b9f6a1",Vt=g("haloGreen"),Ht=.85,Et="公开通过",yt="#b9f6a1",gt="#b9f6a1",le=g("haloGreen"),It=.6,ut="公开首例通过 · 进入隐藏区",Ot="public-01 (aAaB a → 2) 已核验通过",Gt="即将降下隐藏测例密封隔板"),Jt="公开首例",dt="2",ht="已通过",z="==",Dt=g("haloGreen"),Y=.55,nt="#b9f6a1",H="公开首例已通过 · 正在切换隐藏测例密封区",P="公开首例通过 · 进入密封验收",o>=1.8){const d=y(i(1.8,3.2,o)),G=o>3.2&&o<3.48?-Math.sin(i(3.2,3.48,o)*Math.PI)*3.5:0;se=l(-184,0,d)+G,st[3]=1.9*c(i(2.95,3.7,o)),st[4]=1.9*c(i(3.1,3.85,o)),o>=3.2&&(nt="#edcc83",H="公开通过 · 隐藏测例未全过（隔板密封）",P="密封隔板闭合 · 隐藏细节屏蔽",kt="#edcc83",Bt=g("haloGold"),Pt=.45)}}else if(p==="passed"){Kt="验收通过 · 通讯恢复",wt="#b9f6a1",mt="#b9f6a1",bt="STAGE III · 全量契约核验通过";const k=c(i(0,.75,o));if(V=l(-38,16,R(i(.05,.55,o))),At="#b9f6a1",Ct="ONLINE",Nt=.65*k,T=l(0,-14,k),O=1-k,Wt=c(i(.18,.7,o)),Ft=c(i(.24,.75,o)),zt=k>.35?"'a'":"--",Rt=k*180,St="#b9f6a1",lt="#b9f6a1",S="#b9f6a1",pt=k>.35?"'a'":"--",rt=k>.35?"ASCII 97":"ASCII --",o>=.75&&o<2.2){const d=(o-.75)/1.45,G=d<.5?y(d*2):y((1-d)*2);b=l(D,j[4],G),it=d*220,U=d*360,re=d*2%1,Jt="公开样例",dt="校验",ht="信号对齐",nt="#8ee6cd",H="正在核验字符统计输出与载波相位…",P="校准运行 · 相位同步",ot=l(0,2,y(i(1.05,2.15,o)));for(let u=0;u<5;u++)st[u]=.35*k;Yt=.45,qt=-(o*36%28)}else if(o>=2.2){b=D,it=220,U=360,ot=2,Zt=l(-28,2,R(i(2.2,2.62,o))),oe=l(-38,0,R(i(2.4,3.05,o))),jt="stdout: 2";const d=c(i(2.55,3.25,o));at[0]="#b9f6a1",at[1]="#9d7948",at[2]="#b9f6a1",at[3]="#9d7948",at[4]="#8ee6cd",Ut[0]=.85*d,Ut[2]=.85*d,Ut[4]=.9*d,ae[0]=.45*d,ae[2]=.45*d,ae[4]=.45*d,ce=22*d,Jt="核验通过",dt="2",ht="精确计数",pt="2",rt="公开期望",z="✓",Dt=g("haloGreen"),Y=.78*d,nt="#b9f6a1",H="输出确认: 2 · 载波解调通道完全恢复",P="通讯锁定 · 载波稳定";for(let u=0;u<5;u++){const Q=3.1+u*.24;st[u]=v(i(Q,Q+.36,o),0,1)}const G=c(i(3.15,4.15,o));Yt=l(.45,1,G),qt=-(o*42%28),vt="#b9f6a1",Vt=g("haloGreen"),Ht=.92*G,Et="通过",yt="#b9f6a1",gt="#b9f6a1",le=g("haloGreen"),It=.92*G,ut="通讯恢复 · 验收通过",Ot="公开样例输出: 2（区分大小写核验通过）",Gt="浮空城黄铜通讯塔已恢复正常载波广播",kt="#b9f6a1",Bt=g("haloGreen"),Pt=.92*G,te=.88*G,ge=i(3.2,5.2,o),be=Math.sin(ge*Math.PI)*6}else for(let d=0;d<5;d++)st[d]=.25*k}if(n(e.towerBeacon,"fill",kt),n(e.towerBeaconHalo,"fill",Bt),n(e.towerBeaconHalo,"opacity",Pt.toFixed(3)),n(e.towerDish,"transform","translate(0,20) rotate("+be.toFixed(2)+")"),n(e.towerWaves,"opacity",te.toFixed(3)),te>.01){const k=12+ge*42%42,d=12+(ge*42+14)%42,G=12+(ge*42+28)%42;n(e.towerWave1,"r",k.toFixed(1)),n(e.towerWave2,"r",d.toFixed(1)),n(e.towerWave3,"r",G.toFixed(1))}for(let k=0;k<5;k++){const d=st[k];if(d<=.01)n(e.tlamps[k],"fill","#2c3a34"),n(e.tlampGlows[k],"opacity","0");else if(d>1.01){const G=v(d-1,0,1);n(e.tlamps[k],"fill","#fb9873"),n(e.tlampGlows[k],"fill",g("haloRust")),n(e.tlampGlows[k],"opacity",(.68*G).toFixed(3))}else n(e.tlamps[k],"fill",d>.78?"#b9f6a1":"#8ee6cd"),n(e.tlampGlows[k],"fill",g("haloGreen")),n(e.tlampGlows[k],"opacity",(.82*d).toFixed(3))}n(e.coilHalo,"opacity",Nt.toFixed(3)),n(e.relayKnife,"transform","rotate("+V.toFixed(2)+")"),n(e.relayLed,"fill",At),s(e.relayStatusTxt,Ct);const ke=-((b-D)%12);n(e.leadscrewThreads,"transform","translate("+ke.toFixed(2)+",0)"),n(e.reelLeft,"transform","translate(66,336) rotate("+it.toFixed(1)+")"),n(e.reelRight,"transform","translate(404,336) rotate("+(it*1.25).toFixed(1)+")");for(let k=0;k<5;k++)n(e.slotHalos[k],"opacity",ae[k].toFixed(3)),n(e.slotOutlines[k],"opacity",Ut[k].toFixed(3)),n(e.slotDots[k],"fill",at[k]);n(e.nullTripLatch,"transform","translate(0,-44) rotate("+ce.toFixed(1)+")"),n(e.readHeadCarriage,"transform","translate("+b.toFixed(2)+",240)"),n(e.readProbe,"transform","translate(0,"+X.toFixed(2)+")"),n(e.scanCone,"opacity",a.toFixed(3)),n(e.probeSpark,"opacity",N.toFixed(3)),n(e.carriageLed,"fill",S),n(e.headLockPin,"transform","translate(0,"+T.toFixed(2)+")"),n(e.headLockPin,"opacity",O.toFixed(3)),n(e.tapeBrake,"opacity",we.toFixed(3)),n(e.brakeSparks,"opacity",ye.toFixed(3));const ee=Wt>.5?"#8ee6cd":p==="compile_error"?"#fb9873":"#2c3a34";n(e.zoneAPortLed,"fill",ee),n(e.zoneBPortLed,"fill",ee),n(e.busAbCore,"stroke",Wt>.4?"#8ee6cd":"#354840"),n(e.busBcCore,"stroke",Ft>.4?"#8ee6cd":"#354840"),re>=0&&re<=1?(n(e.busAbPulse,"cx",l(444,460,re).toFixed(2)),n(e.busAbPulse,"opacity","0.95")):n(e.busAbPulse,"opacity","0"),s(e.hostModeText,Kt),n(e.hostModeText,"fill",wt),n(e.hostModeBg,"stroke",mt),s(e.targetDrumVal,zt),n(e.targetGear,"transform","translate(106,38) rotate("+Rt.toFixed(1)+")"),n(e.targetLed,"fill",St),n(e.caseLockKnob,"cx",String(xe)),n(e.caseLed,"fill",lt),s(e.cmpIdxLabel,Jt),s(e.cmpCharVal,dt),s(e.cmpCharAsc,ht),s(e.cmpTargetVal,pt),s(e.cmpTargetAsc,rt),s(e.cmpOpText,z),n(e.cmpRocker,"transform","rotate("+ie.toFixed(2)+")"),n(e.cmpHalo,"fill",Dt),n(e.cmpHalo,"opacity",Y.toFixed(3)),n(e.cmpResLed,"fill",nt),s(e.cmpResText,H),s(e.driveRpmText,P),n(e.driveGearA,"transform","translate(56,37) rotate("+U.toFixed(1)+")"),n(e.driveGearB,"transform","translate(102,37) rotate("+(-U*1.25).toFixed(1)+")"),n(e.triggerCam,"transform","translate(232,37) rotate("+J.toFixed(1)+")"),n(e.triggerRod,"transform","translate("+K.toFixed(2)+",0)"),n(e.compileLockOverlay,"opacity",pe.toFixed(3)),n(e.compileBoltBar,"transform","translate(0,"+fe.toFixed(2)+")"),n(e.runtimeBrakeOverlay,"opacity",me.toFixed(3));const de=-ot*74;n(e.counterDrum,"transform","translate(0,"+de.toFixed(2)+")"),n(e.counterLockPawl,"transform","translate(974,162) rotate("+Zt.toFixed(1)+")"),n(e.pubLamp,"fill",vt),n(e.pubLampHalo,"fill",Vt),n(e.pubLampHalo,"opacity",Ht.toFixed(3)),s(e.pubLampLabel,Et),n(e.waveFault,"opacity",Xt.toFixed(3)),n(e.waveClean,"opacity",Yt.toFixed(3)),n(e.waveClean,"transform","translate("+(-858+qt).toFixed(2)+",-246)"),n(e.waveFlat,"opacity",ne.toFixed(3)),n(e.outputSlip,"transform","translate(0,"+oe.toFixed(2)+")"),s(e.outputSlipText,jt),n(e.acceptCardBg,"stroke",yt),n(e.acceptLed,"fill",gt),n(e.acceptHalo,"fill",le),n(e.acceptHalo,"opacity",It.toFixed(3)),s(e.acceptTitle,ut),s(e.acceptLine1,Ot),s(e.acceptLine2,Gt),n(e.hiddenSealShutter,"transform","translate(0,"+se.toFixed(2)+")");const he=Number.isFinite(Z.passed)?Z.passed:1,Le=Number.isFinite(Z.total)?Z.total:8;s(e.sealedCountText,he+" / "+Le),s(e.benchRightNote,bt)}const $=p=>p==="sample_pass"?"passed":p==="public_difference"?"public_mismatch_2":_[p]?p:"idle_fault";return{duration(p){const E=$(p);return _[E]?.duration??2.6},draw(p,E,C){const f=$(C.state);if(C.count&&C.count.includes("/")){const o=C.count.split("/").map(b=>Number(b.trim()));Number.isFinite(o[0])&&Number.isFinite(o[1])&&(Z={...Z,passed:o[0],total:o[1]})}if(ct(f,p),C.state==="sample_pass"&&s(e.pubLampLabel,"样例通过"),(C.state==="public_mismatch_1"||C.state==="public_mismatch_2"||C.state==="public_difference")&&C.publicOutput&&p>=Math.min(2.4,E*.6)){const o=C.publicOutput.actual.trim()||"(空)";s(e.acceptLine1,"实测: "+o+" | 期望: "+C.publicOutput.expected.trim())}}}}function De({get:F,paint:g}){const v=(f,o,b)=>f<o?o:f>b?b:f,l=(f,o,b)=>f+(o-f)*b,i=(f,o,b)=>o===f?1:v((b-f)/(o-f),0,1),c=f=>1-Math.pow(1-v(f,0,1),3),y=f=>{const o=v(f,0,1);return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2},R=f=>{const o=v(f,0,1),b=1.35;return 1+(b+1)*Math.pow(o-1,3)+b*Math.pow(o-1,2)},r=f=>F(f),e={stageContainer:r("stageContainer"),obscuredVeil:r("obscuredVeil"),playbackBadge:r("playbackBadge"),scrubber:r("scrubber"),timeReadout:r("timeReadout"),btnPlayPause:r("btnPlayPause"),btnStepBack:r("btnStepBack"),btnStepFwd:r("btnStepFwd"),btnReplay:r("btnReplay"),btnEnd:r("btnEnd"),btnObscured:r("btnObscured"),telState:r("telState"),telRaf:r("telRaf"),telSpeed:r("telSpeed"),telVis:r("telVis"),telIo:r("telIo"),telObs:r("telObs"),towerLinkArc:r("tower-link-arc"),towerWaves:r("tower-waves"),towerWave1:r("tower-wave-1"),towerWave2:r("tower-wave-2"),towerWave3:r("tower-wave-3"),towerBeaconL:r("tower-beacon-l"),towerBeaconR:r("tower-beacon-r"),towerBeaconLHalo:r("tower-beacon-l-halo"),towerBeaconRHalo:r("tower-beacon-r-halo"),tlamps:[0,1,2,3,4].map(f=>r("tlamp-"+f)),tlampGlows:[0,1,2,3,4].map(f=>r("tlamp-glow-"+f)),indexReadoutTop:r("index-readout-top"),hostModeBg:r("host-mode-bg"),hostModeText:r("host-mode-text"),screwThreadsL:r("screw-threads-l"),screwThreadsR:r("screw-threads-r"),reelLeft:r("reel-left"),reelRight:r("reel-right"),lenBracket:r("len-bracket"),slotChars:[0,1,2,3,4].map(f=>r("slot-char-"+f)),slotHalos:[0,1,2,3,4].map(f=>r("slot-halo-"+f)),slotOutlines:[0,1,2,3,4].map(f=>r("slot-outline-"+f)),slotDots:[0,1,2,3,4].map(f=>r("slot-dot-"+f)),slotNullHalo:r("slot-null-halo"),clawL:r("claw-l"),clawLStem:r("claw-l-stem"),clawLJawA:r("claw-l-jaw-a"),clawLJawB:r("claw-l-jaw-b"),clawLLabel:r("claw-l-label"),clawLLed:r("claw-l-led"),lockPinL:r("lock-pin-l"),clawR:r("claw-r"),clawRStem:r("claw-r-stem"),clawRJawA:r("claw-r-jaw-a"),clawRJawB:r("claw-r-jaw-b"),clawRLabel:r("claw-r-label"),clawRLed:r("claw-r-led"),lockPinR:r("lock-pin-r"),rewindBrake:r("rewind-brake"),brakeSparks:r("brake-sparks"),transferRailL:r("transfer-rail-l"),transferRailR:r("transfer-rail-r"),swapRoundTag:r("swap-round-tag"),swapDescTag:r("swap-desc-tag"),swapHalo:r("swap-halo"),swapTurntable:r("swap-turntable"),tmpCapText:r("tmp-cap-text"),swapLed:r("swap-led"),swapStatusLine1:r("swap-status-line1"),swapStatusLine2:r("swap-status-line2"),carrierL:r("carrier-l"),carrierLChar:r("carrier-l-char"),carrierLTag:r("carrier-l-tag"),carrierR:r("carrier-r"),carrierRChar:r("carrier-r-char"),carrierRTag:r("carrier-r-tag"),outTapeSub:r("out-tape-sub"),outBoxes:[0,1,2,3,4].map(f=>r("out-box-"+f)),outChars:[0,1,2,3,4].map(f=>r("out-char-"+f)),relayKnife:r("relay-knife"),relayLed:r("relay-led"),relayStatusTxt:r("relay-status-txt"),driveGearA:r("drive-gear-a"),driveGearB:r("drive-gear-b"),driveRpmText:r("drive-rpm-text"),compileLockOverlay:r("compile-lock-overlay"),compileBoltBar:r("compile-bolt-bar"),runtimeBrakeOverlay:r("runtime-brake-overlay"),pubActualLine:r("pub-actual-line"),pubLamp:r("pub-lamp"),pubLampHalo:r("pub-lamp-halo"),pubLampLabel:r("pub-lamp-label"),waveFault:r("wave-fault"),waveClean:r("wave-clean"),waveFlat:r("wave-flat"),outputSlip:r("output-slip"),outputSlipText:r("output-slip-text"),acceptCardBg:r("accept-card-bg"),acceptHalo:r("accept-halo"),acceptLed:r("accept-led"),acceptTitle:r("accept-title"),acceptLine1:r("accept-line1"),acceptLine2:r("accept-line2"),hiddenSealShutter:r("hidden-seal-shutter"),sealedCountText:r("sealed-count-text"),benchLeftNote:r("bench-left-note"),benchRightNote:r("bench-right-note")},W=new Map;function s(f,o){f&&W.get(f)!==o&&(W.set(f,o),f.textContent=o)}const t=new Map;function n(f,o,b){if(!f)return;const X=f.id+"|"+o;t.get(X)!==b&&(t.set(X,b),f.setAttribute(o,b))}const D=96,j=708,m=[158,250,342,434,526],L=342,w=312,M=40,_=["T","O","B","O","R"],Z={public:{word:["R","O","B","O","T"],rev:["T","O","B","O","R"],label:"ROBOT",revLabel:"TOBOR",isAsym:!1},asym:{word:["P","U","L","S","E"],rev:["E","S","L","U","P"],label:"PULSE",revLabel:"ESLUP",isAsym:!0}};let ct="public";const $={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let p={levelId:"E-A5-02",passed:1,total:8};function E(f,o){const X=($[f]||$.demo_guide).duration,a=v(o,0,X),N=f==="demo_guide"&&Z[ct]||Z.public,T=N.word,O=N.rev;let S=D,V=j,At=0,Ct=0,Nt=16,it=16,Wt="l=0",re="r=4",Ft="#2c3a34",zt="#2c3a34",Rt=0,St=1,lt=0,xe=.25,Jt=0,dt=-38,ht="#2c3a34",pt="STANDBY",rt=0,z="待机 · 0 RPM",ie=.25,Y=0,Dt=0,nt=g("haloGreen"),H="WAIT",U="等待交换指令",J="#2c3a34",K="双端下标交换待命",P="while (l < r) swap",ce="tmp",ot=0,Zt=m[0],vt=225,Vt=T[0],Ht="s[0]",Et=0,Xt=m[4],Yt=225,ne=T[4],qt="s[4]",oe="n = 5  |  l = 0,  r = 4  (s[l] ↔ s[r])",jt="待检状态",yt="#8ee6cd",gt="#635943",le="stdout 序列",It="输出: -----",ut="#2a3832",Ot=g("haloGreen"),Gt=0,se="待检",pe=0,fe=0,me=0,we=0,ye=-38,Kt="TOBOR",wt="#635943",mt="#2a3832",bt=g("haloGreen"),kt=0,Bt="倒带机待检",Pt="期望输出: TOBOR (ROBOT 逆向反转)",te="不限反转算法 · 验收正确输出即通过",ge=-184,be=0,st=-40,ae=0,Ut=0,at=0,ke="#4c625b",ee="#4a5a54",de=g("haloGreen"),he=0,Le=0,k=0,d='STAGE I · 原始字符卷带 s[85] = "'+N.label+'\\0"',G="STAGE III · 逆向输出与通讯恢复";const u=[0,0,0,0,0],Q=T.slice(),Qt=[0,0,0,0,0],$t=[0,0,0,0,0],Lt=["#2c3a34","#2c3a34","#2c3a34","#2c3a34","#2c3a34"],ft=["-","-","-","-","-"],Mt=["#687570","#687570","#687570","#687570","#687570"],tt=["#534a39","#534a39","#534a39","#534a39","#534a39"];if(f==="idle_fault"){const A=.5+.5*Math.sin(a/X*Math.PI*2);jt="待检 · 倒带未接入",yt="#fb9873",gt="#945640",G="STAGE III · 逆向通道待修复",Rt=0,St=1,dt=-34+Math.sin(a/X*Math.PI*2)*2.5,ht=A>.5?"#fb9873":"#5a3428",pt="UNLINKED",Ft=A>.5?"#8b4b38":"#4b332b",zt=A>.5?"#8b4b38":"#4b332b",pe=.72+.2*A,ut="#4a332b",se="待检",wt="#7d5342",mt="#fb9873",bt=g("haloRust"),kt=.2+.25*A,Bt="倒带机待检 · 相位倒置",Pt='原始卷带已装载 "ROBOT\\0" (n=5)',te="请查看下标交换示意或提交代码恢复",ee=A>.55?"#fb9873":"#5c392d",de=g("haloRust"),he=.22+.22*A,u[2]=1.2+.25*A}else if(f==="demo_guide"){jt=N.isAsym?"非对称教学示意 · 非公开样例":"教学示意 · 仅用下标 (非实测)",yt="#8ee6cd",gt="#8ee6cd",G=N.isAsym?"STAGE III · 非对称教学示意（不替代公开样例）":"STAGE III · 教学示意（非实测轨迹 · 不发奖励）",le=N.isAsym?"非对称示意":"教学示意序列";const A=i(0,.7,a);for(let h=0;h<5;h++)u[h]=v(i(.06*h,.06*h+.26,a),0,.68);if(dt=l(-38,16,R(i(.05,.42,a))),ht=A>.45?"#8ee6cd":"#edcc83",pt=A>.45?"DEMO ON":"WARMUP",Rt=l(0,-14,c(i(.18,.52,a))),St=1-c(i(.28,.55,a)),xe=l(.25,.95,c(i(.22,.65,a))),Jt=a<.75?.75*c(i(.35,.65,a)):.25,Ft="#8ee6cd",zt="#edcc83",ee="#8ee6cd",de=g("haloSea"),he=.35*A,ke="#8ee6cd",fe=.35*A,we=-(a*28%28),a<.7)z="测长扫描 s[0..4] → n = 5",H="LEN n=5",U="定位 r = n - 1 = 4",K="遇 '\\0' 测得长度 n = 5",P="初始化下标 l = 0, r = 4";else if(a>=.7&&a<2.9){const h=a-.7;if(oe="第 1 轮  |  l = 0,  r = 4  (s[0]='"+T[0]+"' ↔ s[4]='"+T[4]+"')",Wt="l=0",re="r=4",H="ROUND 1",U="s[0] ↔ s[4]",ie=.92,rt=i(.7,2.9,a)*180,lt=i(.7,2.9,a)*90,h<.48){const x=y(h/.48);S=l(D,m[0],x),V=l(j,m[4],x),K="双爪定位至 l=0 与 r=4",P="准备夹取 '"+T[0]+"' 与 '"+T[4]+"'",J="#8ee6cd",z="双向丝杠进给 l=0, r=4"}else if(h<.8){const x=c((h-.48)/.32);S=m[0],V=m[4],At=l(0,14,x),Ct=l(0,14,x),Nt=l(16,2,x),it=l(16,2,x),$t[0]=x,$t[4]=x,Qt[0]=.7*x,Qt[4]=.7*x,K="夹取 s[0]='"+T[0]+"' 与 s[4]='"+T[4]+"'",P="tmp = s[0] 准备送入交换舱",J="#edcc83",z="夹爪锁紧首尾字符"}else if(h<1.22){const x=y((h-.8)/.42);S=m[0],V=m[4],At=l(14,4,x),Ct=l(14,4,x),Nt=2,it=2,Q[0]="",Q[4]="",ot=1,Et=1,Vt=T[0],ne=T[4],Ht="s[0]",qt="s[4]",Zt=l(m[0],L-M,x),vt=l(225,w,x),Xt=l(m[4],L+M,x),Yt=l(225,w,x),ce=T[0],K="字符送入 tmp 交换转盘",P="tmp='"+T[0]+"', 待互换 '"+T[4]+"'",J="#edcc83",z="字符传送至交换舱"}else if(h<1.5){const x=y((h-1.22)/.28),I=x*Math.PI;S=m[0],V=m[4],Q[0]="",Q[4]="",Y=x*180,Dt=.82*Math.sin(x*Math.PI),nt=g("haloGreen"),ot=1,Et=1,Vt=T[0],ne=T[4],Ht="s[0]→4",qt="s[4]→0",Zt=L-Math.cos(I)*M,vt=w-Math.sin(I)*26,Xt=L+Math.cos(I)*M,Yt=w+Math.sin(I)*26,ce=T[0],K="280ms 转盘互换: '"+T[0]+"' ↔ '"+T[4]+"'",P="s[0] = s[4];  s[4] = tmp;",J="#b9f6a1",z="转盘 180° 交换 (280ms)"}else if(h<1.92){const x=y((h-1.5)/.42);S=m[0],V=m[4],Y=180,Q[0]="",Q[4]="",ot=1,Et=1,Vt=T[0],ne=T[4],Ht="→s[4]",qt="→s[0]",Zt=l(L+M,m[4],x),vt=l(w,225,x),Xt=l(L-M,m[0],x),Yt=l(w,225,x),K="回位落槽: '"+T[4]+"'→s[0], '"+T[0]+"'→s[4]",P="第一轮交换写入完成",J="#b9f6a1",z="逆向写回首尾槽位"}else{const x=c((h-1.92)/.28);S=m[0],V=m[4],At=l(8,0,x),Ct=l(8,0,x),Nt=l(2,16,x),it=l(2,16,x),Y=180,Q[0]=O[0],Q[4]=O[4],Lt[0]="#b9f6a1",Lt[4]="#b9f6a1",$t[0]=.85,$t[4]=.85,ft[0]=O[0],ft[4]=O[4],Mt[0]="#b9f6a1",Mt[4]="#b9f6a1",tt[0]="#b9f6a1",tt[4]="#b9f6a1",K="第 1 轮完成: s[0]='"+O[0]+"', s[4]='"+O[4]+"'",P="下标内收: l++ (→1), r-- (→3)",J="#b9f6a1",z="首尾锁定 · 准备内收"}}else if(a>=2.9&&a<5.1){const h=a-2.9;if(Q[0]=O[0],Q[4]=O[4],Lt[0]="#b9f6a1",Lt[4]="#b9f6a1",ft[0]=O[0],ft[4]=O[4],Mt[0]="#b9f6a1",Mt[4]="#b9f6a1",tt[0]="#b9f6a1",tt[4]="#b9f6a1",oe="第 2 轮  |  l = 1,  r = 3  (s[1]='"+T[1]+"' ↔ s[3]='"+T[3]+"')",Wt="l=1",re="r=3",H="ROUND 2",U="s[1] ↔ s[3]",ie=.92,rt=180+i(2.9,5.1,a)*180,lt=90+i(2.9,5.1,a)*90,h<.45){const x=y(h/.45);S=l(m[0],m[1],x),V=l(m[4],m[3],x),Y=180,K="双爪向内步进至 l=1 与 r=3",P=T[1]===T[3]?"两侧均为 'O'，仍按规则完整交换":"准备互换 '"+T[1]+"' 与 '"+T[3]+"'",J="#8ee6cd",z="双向丝杠步进 l=1, r=3"}else if(h<.78){const x=c((h-.45)/.33);S=m[1],V=m[3],At=l(0,14,x),Ct=l(0,14,x),Nt=l(16,2,x),it=l(16,2,x),Y=180,$t[1]=x,$t[3]=x,Qt[1]=.7*x,Qt[3]=.7*x,K="夹取 s[1]='"+T[1]+"' 与 s[3]='"+T[3]+"'",P="tmp = s[1] 准备进入交换舱",J="#edcc83",z="夹爪锁紧次外层字符"}else if(h<1.2){const x=y((h-.78)/.42);S=m[1],V=m[3],At=l(14,4,x),Ct=l(14,4,x),Nt=2,it=2,Y=180,Q[1]="",Q[3]="",ot=1,Et=1,Vt=T[1],ne=T[3],Ht="s[1]",qt="s[3]",Zt=l(m[1],L-M,x),vt=l(225,w,x),Xt=l(m[3],L+M,x),Yt=l(225,w,x),ce=T[1],K="次外层字符送入交换转盘",P="tmp='"+T[1]+"' (青标 s[1] / 金标 s[3])",J="#edcc83",z="字符传送至交换舱"}else if(h<1.48){const x=y((h-1.2)/.28),I=x*Math.PI;S=m[1],V=m[3],Q[1]="",Q[3]="",Y=180+x*180,Dt=.85*Math.sin(x*Math.PI),nt=g("haloGreen"),ot=1,Et=1,Vt=T[1],ne=T[3],Ht="s[1]→3",qt="s[3]→1",Zt=L-Math.cos(I)*M,vt=w-Math.sin(I)*26,Xt=L+Math.cos(I)*M,Yt=w+Math.sin(I)*26,ce=T[1],K="280ms 转盘互换: '"+T[1]+"' ↔ '"+T[3]+"'",P="s[1] = s[3];  s[3] = tmp;",J="#b9f6a1",z="转盘 180° 交换 (280ms)"}else if(h<1.9){const x=y((h-1.48)/.42);S=m[1],V=m[3],Y=360,Q[1]="",Q[3]="",ot=1,Et=1,Vt=T[1],ne=T[3],Ht="→s[3]",qt="→s[1]",Zt=l(L+M,m[3],x),vt=l(w,225,x),Xt=l(L-M,m[1],x),Yt=l(w,225,x),K="回位落槽: '"+T[3]+"'→s[1], '"+T[1]+"'→s[3]",P=T[1]===T[3]?"两侧 'O' 完成互换并回槽":"第二轮非对称字符交换完成",J="#b9f6a1",z="写回 s[1] 与 s[3]"}else{const x=c((h-1.9)/.3);S=m[1],V=m[3],At=l(8,0,x),Ct=l(8,0,x),Nt=l(2,16,x),it=l(2,16,x),Y=360,Q[1]=O[1],Q[3]=O[3],Lt[1]="#b9f6a1",Lt[3]="#b9f6a1",$t[1]=.85,$t[3]=.85,ft[1]=O[1],ft[3]=O[3],Mt[1]="#b9f6a1",Mt[3]="#b9f6a1",tt[1]="#b9f6a1",tt[3]="#b9f6a1",K="第 2 轮完成: s[1]='"+O[1]+"', s[3]='"+O[3]+"'",P="下标内收: l++ (→2), r-- (→2)",J="#b9f6a1",z="次外层锁定 · 会合中央"}}else if(a>=5.1&&a<6.5){const h=a-5.1;for(let B=0;B<5;B++)Q[B]=O[B];Lt[0]="#b9f6a1",Lt[1]="#b9f6a1",Lt[3]="#b9f6a1",Lt[4]="#b9f6a1";for(const B of[0,1,3,4])ft[B]=O[B],Mt[B]="#b9f6a1",tt[B]="#b9f6a1";const x=y(i(0,.5,h));S=l(m[1],m[2]-24,x),V=l(m[3],m[2]+24,x),Wt="l=2",re="r=2",Y=360,rt=360,lt=180;const I=c(i(.45,.95,h));$t[2]=I,Qt[2]=.88*I,Lt[2]="#8ee6cd",ft[2]=O[2],Mt[2]="#8ee6cd",tt[2]="#8ee6cd",oe="循环终止  |  l = 2,  r = 2  (l < r 不成立 · 中央原位)",H="STOP l==r",U="中央 '"+O[2]+"' 不动",J="#8ee6cd",K="中央字符 s[2]='"+O[2]+"' 保持原位",P="l == r 循环结束 · 反转完成",z="中央会合 · 交换停机"}else{const h=y(i(6.5,7.2,a));S=l(m[2]-24,D,h),V=l(m[2]+24,j,h),Wt="l=2",re="r=2",Y=360,rt=360,lt=180;for(let I=0;I<5;I++)Q[I]=O[I],Lt[I]=I===2?"#8ee6cd":"#b9f6a1",$t[I]=.55,ft[I]=O[I],Mt[I]="#b9f6a1",tt[I]="#b9f6a1";ye=l(-38,0,R(i(6.72,7.3,a))),Kt=N.revLabel,oe="教学完成  |  "+N.label+" → "+N.revLabel+" (仅用下标)",H="DONE",U=N.label+"→"+N.revLabel,J="#8ee6cd",K="双端下标交换示意完成",P="输出序列: "+N.revLabel+" (不限算法)",z="双爪归位 · 示意完成";const x=c(i(7,7.85,a));for(let I=0;I<5;I++)u[I]=l(.68,.92,x);fe=l(.35,.85,x),It=N.isAsym?"示意: "+N.revLabel:"输出: TOBOR",ut="#8ee6cd",Ot=g("haloSea"),Gt=.72*x,se="示意通过",wt="#8ee6cd",mt="#8ee6cd",bt=g("haloSea"),kt=.65*x,Bt="教学示意完成 · "+N.revLabel,Pt=N.isAsym?"非对称示例: PULSE → ESLUP (第2轮 U↔S)":"公开样例: ROBOT → TOBOR (中央 B 原位)",te="示意轨迹不代表玩家代码执行 · 不发奖励"}}else if(f==="compile_error"){jt="冷态锁止 · 编译失败",yt="#fb9873",gt="#fb9873",G="STAGE III · 编译未通过（冷态锁定）",Rt=0,St=1,Ft="#58352b",zt="#58352b";const A=i(0,.22,a),h=i(.22,.45,a),x=a>.2&&a<.42?Math.sin((a-.2)*68)*(1-(a-.2)/.22)*3:0;if(dt=-38+c(A)*9-c(h)*9+x,ht="#5e3328",pt="LOCKED",be=v(i(.22,.4,a),0,1),st=l(-40,0,R(i(.26,.78,a))),me=.88,z="冷态锁止 · 0 RPM",H="LOCKED",U="主机未通电",J="#fb9873",K="编译拒签 · 倒带机构保持冷态",P="未执行任何反转步骤",a>=.72){const I=c(i(.72,1.15,a));u[2]=1.85*I,It="输出: [编译失败]",ut="#fb9873",Ot=g("haloRust"),Gt=.65*I,se="拒签",wt="#fb9873",mt="#fb9873",bt=g("haloRust"),kt=.68*I,Bt="冷态锁止 · 编译失败",Pt="倒带继电器未闭合 · 未运行代码",te="请修正语法或类型错误后重新提交",ee="#6b382a"}}else if(f==="runtime_error"){jt="运行抱闸 · 中途冻结",yt="#fb9873",gt="#fb9873",G="STAGE III · 运行时机械抱闸";const A=c(i(0,.6,a));for(let h=0;h<5;h++)u[h]=a<1.75?.55*A:.12;if(dt=a<1.75?l(-38,16,A):l(16,-24,c(i(1.75,2.15,a))),ht=a<1.75?"#8ee6cd":"#fb9873",pt=a<1.75?"RUNNING":"TRIPPED",Rt=l(0,-14,c(i(.15,.5,a))),St=1-c(i(.25,.5,a)),xe=.75,a>=.65&&a<1.75){const h=y((a-.65)/1.1);S=l(D,212,h),V=l(j,472,h),lt=h*110,rt=h*170,Y=h*48,Ft="#edcc83",zt="#edcc83",H="RUN...",U="倒带运行中",J="#edcc83",K="双向倒带机构运行中…",P="等待反转输出结果",z="倒带传动中…",pe=.45}else if(a>=1.75){const h=a-1.75,x=h<.3?Math.sin(h*48)*(1-h/.3)*3.8:0;S=212+x,V=472-x,lt=110,rt=170,Y=48,Ft="#fb9873",zt="#fb9873",Ut=c(i(1.75,1.96,a)),at=a<2.38?v(1-(a-1.75)/.63,0,1):0,ae=c(i(1.95,2.38,a)),me=.92,z="紧急抱闸 · 机构锁死",H="BRAKE",U="抱闸中止",J="#fb9873",K="运行异常抱闸 · 输出已冻结",P="未输出有效逆向字符串",u[1]=1.95,u[3]=1.95;const I=c(i(2,2.5,a));It="输出: [运行中断]",ut="#fb9873",Ot=g("haloRust"),Gt=.68*I,se="中断",wt="#fb9873",mt="#fb9873",bt=g("haloRust"),kt=.7*I,Bt="运行中断 · 机械抱闸冻结",Pt="输出卷带冻结 · 无有效结果",te="未定位具体源码行，请检查数组越界",ee="#fb9873",de=g("haloRust"),he=.45*I}}else if(f==="public_mismatch_1"||f==="public_mismatch_2"){const A=f==="public_mismatch_1",h=A?["R","O","B","O","T"]:["T","O","B","O","_"],x=A?"ROBOT":"TOBO";jt=A?"公开差异 · 实测 ROBOT":"公开差异 · 实测 TOBO",yt="#fb9873",gt="#fb9873",G="STAGE III · 公开输出差异（非源码归因）";const I=c(i(0,.75,a));for(let B=0;B<5;B++)u[B]=.5*I;if(dt=l(-38,16,I),ht="#8ee6cd",pt="ACTIVE",Rt=l(0,-14,I),St=1-I,xe=.85,a>=.75&&a<2.25){const B=(a-.75)/1.5,xt=B<.5?y(B*2):y((1-B)*2);S=l(D,m[1],xt),V=l(j,m[3],xt),lt=B*180,rt=B*240,Y=B*180,Ft="#edcc83",zt="#edcc83",H="CHECK",U="汇总核验",J="#edcc83",K="正在比对公开样例输出结果…",P="期望: TOBOR (长度 5)",z="公开样例汇总核验",pe=.42}else if(a>=2.25){S=D,V=j,lt=180,rt=240,Y=180;const B=c(i(2.45,3.2,a));u[2]=1.95*B,u[4]=1.95*B,pe=.92;for(let xt=0;xt<5;xt++){ft[xt]=h[xt];const Te=h[xt]===_[xt];Mt[xt]=Te?"#edcc83":"#fb9873",tt[xt]=Te?"#7d643d":"#fb9873"}ye=l(-38,0,R(i(2.35,2.95,a))),Kt=x,It="输出: "+x,H="DIFF",U=x+" ≠ TOBOR",J="#fb9873",nt=g("haloRust"),Dt=.65*B,K="公开输出不符: 实测 "+x,P="期望 TOBOR · 不推断具体源码行",z="核验不符 · 载波失谐",ut="#fb9873",Ot=g("haloRust"),Gt=.72*B,se="差异",wt="#fb9873",mt="#fb9873",bt=g("haloRust"),kt=.72*B,Bt=A?"公开验收未通过 · 输出未反转":"公开验收未通过 · 输出长度缺位",Pt="期望: TOBOR  |  预览实测: "+x,te="仅反映公开输出差异，不推断具体源码行",ee="#fb9873",de=g("haloRust"),he=.42*B}}else if(f==="hidden_fail"){jt="公开通过 · 隐藏密封",yt="#edcc83",gt="#edcc83",G="STAGE III · 隐藏区已密封（离线模拟预览）";const A=c(i(0,1.35,a));for(let h=0;h<3;h++)u[h]=.85*A;if(dt=l(-38,16,c(i(0,.45,a))),ht="#b9f6a1",pt="PUB PASS",Rt=l(0,-14,c(i(0,.42,a))),St=1-c(i(.1,.42,a)),xe=.88,a<1.35){const h=a<.675?y(a/.675):y((1.35-a)/.675);S=l(D,m[1],h),V=l(j,m[3],h),lt=a/1.35*160,rt=a/1.35*220,Y=a/1.35*180}else S=D,V=j,lt=160,rt=220,Y=180;for(let h=0;h<5;h++)a>=.85+h*.1&&(ft[h]=_[h],Mt[h]="#b9f6a1",tt[h]="#b9f6a1");if(ye=l(-38,0,R(i(1.15,1.58,a))),Kt="TOBOR",fe=.65,a>=1.38&&(It="输出: TOBOR",ut="#b9f6a1",Ot=g("haloGreen"),Gt=.85,se="公开通过",wt="#b9f6a1",mt="#b9f6a1",bt=g("haloGreen"),kt=.6,Bt="公开首例通过 · 进入隐藏区",Pt="public-01 (ROBOT → TOBOR) 已通过",te="即将降下隐藏测例密封隔板"),H="PUB OK",U="TOBOR 已核验",J="#b9f6a1",K="公开首例已通过 · 进入隐藏验收",P="隐藏测例受密封隔板保护",z="公开通过 · 切换密封验收",a>=1.8){const h=y(i(1.8,3.2,a)),x=a>3.2&&a<3.48?-Math.sin(i(3.2,3.48,a)*Math.PI)*3.5:0;ge=l(-184,0,h)+x,u[3]=1.9*c(i(2.95,3.7,a)),u[4]=1.9*c(i(3.1,3.85,a)),a>=3.2&&(H="SEALED",U="隐藏区密封",J="#edcc83",K="公开通过 · 隐藏测例未全过",P="隔板已闭合 · 隐藏细节不可见",z="密封隔板闭合 · 细节屏蔽",ee="#edcc83",de=g("haloGold"),he=.45)}}else if(f==="passed"){jt="验收通过 · 通讯恢复",yt="#b9f6a1",gt="#b9f6a1",G="STAGE III · 全量契约核验通过";const A=c(i(0,.72,a));if(dt=l(-38,16,R(i(.05,.52,a))),ht="#b9f6a1",pt="ONLINE",Rt=l(0,-14,A),St=1-A,xe=.95,Ft="#b9f6a1",zt="#b9f6a1",a>=.72&&a<2.05){const h=(a-.72)/1.33,x=h<.5?y(h*2):y((1-h)*2);S=l(D,m[1],x),V=l(j,m[3],x),lt=h*240,rt=h*360,Y=h*360,H="SYNC",U="相位倒带校准",J="#8ee6cd",K="正在接收逆向输出序列…",P="允许任意正确反转实现",z="倒带同步 · 准备揭示输出";for(let I=0;I<5;I++)u[I]=.35*A;fe=.45,we=-(a*36%28)}else if(a>=2.05){S=D,V=j,lt=240,rt=360,Y=360;let h="";for(let B=0;B<5;B++){const xt=2.1+B*.1;if(a>=xt){const Te=c(i(xt,xt+.1,a));ft[B]=_[B],Mt[B]="#b9f6a1",tt[B]="#b9f6a1",Lt[B]="#b9f6a1",$t[B]=.75*Te,Qt[B]=.42*Te,h+=_[B]}else h+="-"}It="输出: "+h,ye=l(-38,0,R(i(2.62,3.18,a))),Kt="TOBOR";const x=c(i(2.6,3.3,a));H="PASS",U="ROBOT→TOBOR",J="#b9f6a1",nt=g("haloGreen"),Dt=.75*x,K="逆向序列揭示完成: TOBOR",P="双向载波通道已恢复正常",z="通讯锁定 · 相位稳定";for(let B=0;B<5;B++){const xt=3.05+B*.24;u[B]=v(i(xt,xt+.36,a),0,1)}const I=c(i(3.1,4.1,a));fe=l(.45,1,I),we=-(a*42%28),ut="#b9f6a1",Ot=g("haloGreen"),Gt=.92*I,se="通过",wt="#b9f6a1",mt="#b9f6a1",bt=g("haloGreen"),kt=.92*I,Bt="通讯恢复 · 验收通过",Pt="公开样例输出: TOBOR (全量核验通过)",te="浮空城黄铜双向倒带机恢复通讯",ke="#b9f6a1",ee="#b9f6a1",de=g("haloGreen"),he=.92*I,Le=.88*I,k=i(3.15,5.2,a)}else for(let h=0;h<5;h++)u[h]=.25*A}if(n(e.towerLinkArc,"stroke",ke),n(e.towerBeaconL,"fill",ee),n(e.towerBeaconR,"fill",ee),n(e.towerBeaconLHalo,"fill",de),n(e.towerBeaconRHalo,"fill",de),n(e.towerBeaconLHalo,"opacity",he.toFixed(3)),n(e.towerBeaconRHalo,"opacity",he.toFixed(3)),n(e.towerWaves,"opacity",Le.toFixed(3)),Le>.01){const A=10+k*40%40,h=10+(k*40+13.3)%40,x=10+(k*40+26.6)%40;n(e.towerWave1,"r",A.toFixed(1)),n(e.towerWave2,"r",h.toFixed(1)),n(e.towerWave3,"r",x.toFixed(1))}for(let A=0;A<5;A++){const h=u[A];if(h<=.01)n(e.tlamps[A],"fill","#2c3a34"),n(e.tlampGlows[A],"opacity","0");else if(h>1.01){const x=v(h-1,0,1);n(e.tlamps[A],"fill","#fb9873"),n(e.tlampGlows[A],"fill",g("haloRust")),n(e.tlampGlows[A],"opacity",(.68*x).toFixed(3))}else n(e.tlamps[A],"fill",h>.78?"#b9f6a1":"#8ee6cd"),n(e.tlampGlows[A],"fill",g("haloGreen")),n(e.tlampGlows[A],"opacity",(.82*h).toFixed(3))}s(e.indexReadoutTop,oe),s(e.hostModeText,jt),n(e.hostModeText,"fill",yt),n(e.hostModeBg,"stroke",gt);const et=-((S-D)%14),Ce=-((V-j)%14);n(e.screwThreadsL,"transform","translate("+et.toFixed(2)+",0)"),n(e.screwThreadsR,"transform","translate("+Ce.toFixed(2)+",0)"),n(e.reelLeft,"transform","translate(76,225) rotate("+lt.toFixed(1)+")"),n(e.reelRight,"transform","translate(756,225) rotate("+(-lt).toFixed(1)+")"),n(e.lenBracket,"opacity",xe.toFixed(3)),n(e.slotNullHalo,"opacity",Jt.toFixed(3));for(let A=0;A<5;A++)s(e.slotChars[A],Q[A]),n(e.slotHalos[A],"opacity",Qt[A].toFixed(3)),n(e.slotOutlines[A],"opacity",$t[A].toFixed(3)),n(e.slotDots[A],"fill",Lt[A]);n(e.clawL,"transform","translate("+S.toFixed(2)+",148)"),n(e.clawLStem,"transform","translate(0,"+At.toFixed(2)+")"),n(e.clawLJawA,"transform","translate(-8,36) rotate("+Nt.toFixed(1)+")"),n(e.clawLJawB,"transform","translate(8,36) rotate("+(-Nt).toFixed(1)+")"),s(e.clawLLabel,Wt),n(e.clawLLed,"fill",Ft),n(e.lockPinL,"transform","translate(0,"+Rt.toFixed(2)+")"),n(e.lockPinL,"opacity",St.toFixed(3)),n(e.clawR,"transform","translate("+V.toFixed(2)+",148)"),n(e.clawRStem,"transform","translate(0,"+Ct.toFixed(2)+")"),n(e.clawRJawA,"transform","translate(-8,36) rotate("+it.toFixed(1)+")"),n(e.clawRJawB,"transform","translate(8,36) rotate("+(-it).toFixed(1)+")"),s(e.clawRLabel,re),n(e.clawRLed,"fill",zt),n(e.lockPinR,"transform","translate(0,"+Rt.toFixed(2)+")"),n(e.lockPinR,"opacity",St.toFixed(3)),n(e.rewindBrake,"opacity",Ut.toFixed(3)),n(e.brakeSparks,"opacity",at.toFixed(3)),n(e.transferRailL,"opacity",ie.toFixed(3)),n(e.transferRailR,"opacity",ie.toFixed(3)),s(e.swapRoundTag,H),s(e.swapDescTag,U),n(e.swapHalo,"fill",nt),n(e.swapHalo,"opacity",Dt.toFixed(3)),n(e.swapTurntable,"transform","rotate("+Y.toFixed(2)+")"),s(e.tmpCapText,ce),n(e.swapLed,"fill",J),s(e.swapStatusLine1,K),s(e.swapStatusLine2,P),n(e.carrierL,"opacity",ot.toFixed(3)),n(e.carrierL,"transform","translate("+Zt.toFixed(2)+","+vt.toFixed(2)+")"),s(e.carrierLChar,Vt),s(e.carrierLTag,Ht),n(e.carrierR,"opacity",Et.toFixed(3)),n(e.carrierR,"transform","translate("+Xt.toFixed(2)+","+Yt.toFixed(2)+")"),s(e.carrierRChar,ne),s(e.carrierRTag,qt),s(e.outTapeSub,le);for(let A=0;A<5;A++)s(e.outChars[A],ft[A]),n(e.outChars[A],"fill",Mt[A]),n(e.outBoxes[A],"stroke",tt[A]);n(e.relayKnife,"transform","rotate("+dt.toFixed(2)+")"),n(e.relayLed,"fill",ht),s(e.relayStatusTxt,pt),n(e.driveGearA,"transform","translate(120,56) rotate("+rt.toFixed(1)+")"),n(e.driveGearB,"transform","translate(166,74) rotate("+(-rt*1.33).toFixed(1)+")"),s(e.driveRpmText,z),n(e.compileLockOverlay,"opacity",be.toFixed(3)),n(e.compileBoltBar,"transform","translate(0,"+st.toFixed(2)+")"),n(e.runtimeBrakeOverlay,"opacity",ae.toFixed(3)),s(e.pubActualLine,It),n(e.pubLamp,"fill",ut),n(e.pubLampHalo,"fill",Ot),n(e.pubLampHalo,"opacity",Gt.toFixed(3)),s(e.pubLampLabel,se),n(e.waveFault,"opacity",pe.toFixed(3)),n(e.waveClean,"opacity",fe.toFixed(3)),n(e.waveClean,"transform","translate("+(-858+we).toFixed(2)+",-246)"),n(e.waveFlat,"opacity",me.toFixed(3)),n(e.outputSlip,"transform","translate(0,"+ye.toFixed(2)+")"),s(e.outputSlipText,Kt),n(e.acceptCardBg,"stroke",wt),n(e.acceptLed,"fill",mt),n(e.acceptHalo,"fill",bt),n(e.acceptHalo,"opacity",kt.toFixed(3)),s(e.acceptTitle,Bt),s(e.acceptLine1,Pt),s(e.acceptLine2,te),n(e.hiddenSealShutter,"transform","translate(0,"+ge.toFixed(2)+")");const Re=Number.isFinite(p.passed)?p.passed:1,Tt=Number.isFinite(p.total)?p.total:8;s(e.sealedCountText,Re+" / "+Tt),s(e.benchLeftNote,d),s(e.benchRightNote,G)}const C=f=>f==="sample_pass"?"passed":f==="public_difference"?"public_mismatch_2":$[f]?f:"idle_fault";return{duration(f){const o=C(f);return $[o]?.duration??2.6},draw(f,o,b,X){const a=C(b.state);if(typeof demoPresetKey<"u"&&(demoPresetKey=X==="asym"?"asym":"public"),b.count&&b.count.includes("/")){const N=b.count.split("/").map(T=>Number(T.trim()));Number.isFinite(N[0])&&Number.isFinite(N[1])&&(p={...p,passed:N[0],total:N[1]})}if(E(a,f),b.state==="sample_pass"&&s(e.pubLampLabel,"样例通过"),(b.state==="public_mismatch_1"||b.state==="public_mismatch_2"||b.state==="public_difference")&&b.publicOutput&&f>=Math.min(2.4,o*.6)){const N=b.publicOutput.actual.trim()||"(空)";s(e.pubActualLine,"输出: "+N.slice(0,14))}}}}function Ve({get:F,paint:g}){let v="1 / 8";const l=(L,w,M)=>Math.max(w,Math.min(M,L)),i=(L,w,M)=>L+(w-L)*M,c=(L,w,M)=>l((L-w)/(M-w),0,1),y=L=>1-Math.pow(1-l(L,0,1),3),R=L=>{const w=l(L,0,1);return w<.5?4*w*w*w:1-Math.pow(-2*w+2,3)/2},r=L=>{const w=l(L,0,1),M=1.70158;return 1+(M+1)*Math.pow(w-1,3)+M*Math.pow(w-1,2)},e=[{ch:"A",track:"upper",angle:-36,endY:132,color:"#edcc83"},{ch:"b",track:"lower",angle:0,endY:214,color:"#8ee6cd"},{ch:"C",track:"upper",angle:-36,endY:132,color:"#edcc83"},{ch:"1",track:"digit",angle:36,endY:296,color:"#b4efa3"},{ch:"2",track:"digit",angle:36,endY:296,color:"#b4efa3"},{ch:"z",track:"lower",angle:0,endY:214,color:"#8ee6cd"}],W={idle_fault:{duration:3,loop:!0,label:"IDLE_FAULT"},demo_guide:{duration:5.2,loop:!1,label:"DEMO_GUIDE"},compile_error:{duration:1.15,loop:!1,label:"COMPILE_ERROR"},runtime_error:{duration:3.2,loop:!1,label:"RUNTIME_ERROR"},public_mismatch_1:{duration:4.6,loop:!1,label:"MISMATCH_1"},public_mismatch_2:{duration:4.6,loop:!1,label:"MISMATCH_2"},hidden_fail:{duration:5,loop:!1,label:"HIDDEN_FAIL"},boss_clear:{duration:9.2,loop:!1,label:"BOSS_CLEAR"}},s=L=>F(L),t={stateTagText:s("stateTagText"),broadcastLamp:s("broadcastLamp"),broadcastText:s("broadcastText"),actIndicatorText:s("actIndicatorText"),tapeStripGroup:s("tapeStripGroup"),leftSprocketA:s("leftSprocketA"),leftSprocketB:s("leftSprocketB"),leftSprocketC:s("leftSprocketC"),leftSprocketD:s("leftSprocketD"),readGateBeam:s("readGateBeam"),brakeCalipers:s("brakeCalipers"),brakeTop:s("brakeTop"),brakeBottom:s("brakeBottom"),leftStatusNote:s("leftStatusNote"),tapeToks:[0,1,2,3,4,5].map(L=>s("tapeTok"+L)),turretCoreLamp:s("turretCoreLamp"),diverterVane:s("diverterVane"),upperGear:s("upperGear"),lowerCam:s("lowerCam"),digitRatchet:s("digitRatchet"),lampUpper:s("lampUpper"),lampLower:s("lampLower"),lampDigit:s("lampDigit"),hammerUpper:s("hammerUpper"),hammerLower:s("hammerLower"),hammerDigit:s("hammerDigit"),activeToken:s("activeToken"),activeTokenChar:s("activeTokenChar"),centerNoticeBg:s("centerNoticeBg"),centerNoticeTitle:s("centerNoticeTitle"),centerNoticeSub:s("centerNoticeSub"),compileLockoutLatch:s("compileLockoutLatch"),countUpperText:s("countUpperText"),countLowerText:s("countLowerText"),countDigitText:s("countDigitText"),clampUpper:s("clampUpper"),clampLower:s("clampLower"),clampDigit:s("clampDigit"),busPulseUpper:s("busPulseUpper"),busPulseLower:s("busPulseLower"),busPulseDigit:s("busPulseDigit"),orderCrossFault:s("orderCrossFault"),mismatchCountTag:s("mismatchCountTag"),sealedShutter:s("sealedShutter"),sealedCountText:s("sealedCountText"),coreEnergyOrb:s("coreEnergyOrb"),irisBlades:s("irisBlades"),antennaMast:s("antennaMast"),antennaTip:s("antennaTip"),antennaWingL:s("antennaWingL"),antennaWingR:s("antennaWingR"),signalRings:s("signalRings"),sigRing1:s("sigRing1"),sigRing2:s("sigRing2"),sigRing3:s("sigRing3"),farTowers:[1,2,3,4].map(L=>({lamp:s("farTowerLamp"+L),ring:s("farTowerRing"+L)}))};function n(){t.tapeStripGroup.setAttribute("transform","translate(0, 0)"),t.leftSprocketA.setAttribute("transform","translate(64, 146) rotate(0)"),t.leftSprocketB.setAttribute("transform","translate(226, 146) rotate(0)"),t.leftSprocketC.setAttribute("transform","translate(64, 282) rotate(0)"),t.leftSprocketD.setAttribute("transform","translate(226, 282) rotate(0)"),t.readGateBeam.setAttribute("opacity","0.15"),t.readGateBeam.setAttribute("fill","#8ee6cd"),t.brakeCalipers.setAttribute("opacity","0"),t.leftStatusNote.textContent="终止符 \\0 触发止挡，不计入三路统计",t.leftStatusNote.setAttribute("fill","#8ee6cd"),t.tapeToks.forEach(L=>L.setAttribute("opacity","1")),t.turretCoreLamp.setAttribute("fill","#233029"),t.diverterVane.setAttribute("transform","rotate(0)"),t.upperGear.setAttribute("transform","translate(530, 114) scale(0.55) rotate(0)"),t.lowerCam.setAttribute("transform","translate(596, 234) rotate(0)"),t.digitRatchet.setAttribute("transform","translate(596, 316) scale(0.5) rotate(0)"),t.lampUpper.setAttribute("fill","#233029"),t.lampLower.setAttribute("fill","#233029"),t.lampDigit.setAttribute("fill","#233029"),t.hammerUpper.setAttribute("transform","translate(718, 132)"),t.hammerLower.setAttribute("transform","translate(718, 214)"),t.hammerDigit.setAttribute("transform","translate(718, 296)"),t.activeToken.setAttribute("opacity","0"),t.compileLockoutLatch.setAttribute("opacity","0"),t.centerNoticeBg.setAttribute("stroke","#635943"),t.centerNoticeTitle.setAttribute("fill","#edcc83"),t.centerNoticeTitle.textContent="三路识别机构就绪",t.centerNoticeSub.textContent="顺序契约：1. 大写 A–Z → 2. 小写 a–z → 3. 数字 0–9",t.countUpperText.textContent="0",t.countLowerText.textContent="0",t.countDigitText.textContent="0",t.countUpperText.setAttribute("fill","#edcc83"),t.countLowerText.setAttribute("fill","#8ee6cd"),t.countDigitText.setAttribute("fill","#b4efa3"),t.clampUpper.setAttribute("transform","translate(0, 0)"),t.clampLower.setAttribute("transform","translate(0, 0)"),t.clampDigit.setAttribute("transform","translate(0, 0)"),t.clampUpper.setAttribute("fill","#635943"),t.clampLower.setAttribute("fill","#635943"),t.clampDigit.setAttribute("fill","#635943"),t.busPulseUpper.setAttribute("opacity","0"),t.busPulseLower.setAttribute("opacity","0"),t.busPulseDigit.setAttribute("opacity","0"),t.orderCrossFault.setAttribute("opacity","0"),t.mismatchCountTag.setAttribute("opacity","0"),t.sealedShutter.setAttribute("transform","translate(0, -370)"),t.coreEnergyOrb.setAttribute("opacity","0.1"),t.irisBlades.setAttribute("transform","rotate(0) scale(1)"),t.antennaMast.setAttribute("transform","translate(0, 0)"),t.antennaTip.setAttribute("fill","#2b3833"),t.antennaWingL.setAttribute("transform","translate(-5, -48) rotate(58)"),t.antennaWingR.setAttribute("transform","translate(5, -48) rotate(-58)"),t.signalRings.setAttribute("opacity","0"),t.farTowers.forEach(L=>{L.lamp.setAttribute("fill","#2a3532"),L.ring.setAttribute("opacity","0")})}function D(L,w){const _=(w||{}).countOverride||null;let Z=0;if(L<.8){const C=y(c(L,0,.8));Z=i(0,48,C),t.readGateBeam.setAttribute("opacity",String(i(.15,.72,C))),t.turretCoreLamp.setAttribute("fill","#8ee6cd")}else if(L<4.4){const C=Math.min(5,Math.floor((L-.8)/.6)),f=(L-.8-C*.6)/.6,o=y(c(f,0,.22));Z=48+C*46+(C<5?o*46*(f>.78?1:0):0),Z=48+C*46,t.readGateBeam.setAttribute("opacity","0.85"),t.turretCoreLamp.setAttribute("fill",e[C].color);for(let S=0;S<=C;S++)(S<C||f>.18)&&t.tapeToks[S].setAttribute("opacity","0.18");const b=e[C],X=r(c(f,.05,.28));t.diverterVane.setAttribute("transform",`rotate(${(b.angle*X).toFixed(1)})`);const a=R(c(f,.16,.78));let N=258,T=214;if(a<.35){const S=a/.35;N=i(258,362,S),T=214}else if(a<.6){const S=(a-.35)/.25;N=i(362,462,S),T=i(214,b.endY,S)}else{const S=(a-.6)/.4;N=i(462,704,S),T=b.endY}t.activeToken.setAttribute("opacity",f>.14&&f<.88?"1":"0"),t.activeToken.setAttribute("transform",`translate(${N.toFixed(1)}, ${T.toFixed(1)})`),t.activeTokenChar.textContent=b.ch;const O=f>.72&&f<.96?Math.sin(c(f,.72,.96)*Math.PI):0;b.track==="upper"?(t.hammerUpper.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 132)`),t.upperGear.setAttribute("transform",`translate(530, 114) scale(0.55) rotate(${(a*120).toFixed(1)})`),O>.2&&t.lampUpper.setAttribute("fill","#edcc83")):b.track==="lower"?(t.hammerLower.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 214)`),t.lowerCam.setAttribute("transform",`translate(596, 234) rotate(${(a*180).toFixed(1)})`),O>.2&&t.lampLower.setAttribute("fill","#8ee6cd")):(t.hammerDigit.setAttribute("transform",`translate(${(718+O*10).toFixed(1)}, 296)`),t.digitRatchet.setAttribute("transform",`translate(596, 316) scale(0.5) rotate(${(a*150).toFixed(1)})`),O>.2&&t.lampDigit.setAttribute("fill","#b4efa3"))}else{const C=y(c(L,4.4,4.9));Z=i(278,324,C),t.tapeToks.forEach(f=>f.setAttribute("opacity","0.18")),t.readGateBeam.setAttribute("opacity","0.35"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),t.lampUpper.setAttribute("fill","#edcc83"),t.lampLower.setAttribute("fill","#8ee6cd"),t.lampDigit.setAttribute("fill","#b4efa3")}t.tapeStripGroup.setAttribute("transform",`translate(${Z.toFixed(1)}, 0)`);const ct=Z*2.4;t.leftSprocketA.setAttribute("transform",`translate(64, 146) rotate(${ct.toFixed(1)})`),t.leftSprocketB.setAttribute("transform",`translate(226, 146) rotate(${ct.toFixed(1)})`),t.leftSprocketC.setAttribute("transform",`translate(64, 282) rotate(${ct.toFixed(1)})`),t.leftSprocketD.setAttribute("transform",`translate(226, 282) rotate(${ct.toFixed(1)})`);let $=0,p=0,E=0;for(let C=0;C<e.length;C++)L>=.8+C*.6+.45&&(e[C].track==="upper"?$++:e[C].track==="lower"?p++:E++);_&&L>=4&&($=_[0],p=_[1],E=_[2]),t.countUpperText.textContent=String($),t.countLowerText.textContent=String(p),t.countDigitText.textContent=String(E)}function j(L,w){n();const M=W[L]||W.demo_guide;if(t.stateTagText.textContent=M.label,L==="idle_fault"){const _=.35+.35*Math.sin(w*Math.PI*1.33);t.broadcastLamp.setAttribute("fill","#fb9873"),t.broadcastLamp.setAttribute("opacity",_.toFixed(2)),t.broadcastText.textContent="通讯系统停摆，分流机构与中央天线已机械锁定。",t.actIndicatorText.textContent="SYSTEM LOCKED · FAULT STANDBY",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="停摆待机态（断电锁定）",t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeSub.textContent="等待有效源码编译与信号注入……";return}if(L==="demo_guide"){if(t.broadcastLamp.setAttribute("fill","#8ee6cd"),t.broadcastLamp.setAttribute("opacity","1"),D(w),w<.8)t.broadcastText.textContent="0.0–0.8s 工位预热：原始通讯卷带推进至读取闸门。",t.actIndicatorText.textContent="WARM-UP · 0.0–0.8s";else if(w<4.4){const _=Math.min(5,Math.floor((w-.8)/.6)),Z=e[_].ch;t.broadcastText.textContent=`教学示意：正在识别字符 '${Z}'，机械分流并驱动对应计数轮。`,t.actIndicatorText.textContent=`SCANNING [${_+1}/6] · '${Z}'`}else t.broadcastText.textContent="终止符 '\\0' 触发机械止挡不计入统计，最终计数定格：2 2 2。",t.actIndicatorText.textContent="COMPLETE · OUTPUT: 2 2 2";t.actIndicatorText.setAttribute("fill","#8ee6cd");return}if(L==="compile_error"){const _=r(c(w,.08,.36));t.broadcastLamp.setAttribute("fill","#fb9873"),t.broadcastLamp.setAttribute("opacity","1"),t.broadcastText.textContent="冷态拒签：编译未通过，机械机构维持断电锁定状态。",t.actIndicatorText.textContent="COLD REJECTION · NO POWER",t.actIndicatorText.setAttribute("fill","#fb9873"),t.readGateBeam.setAttribute("opacity","0"),t.compileLockoutLatch.setAttribute("opacity",String(l(c(w,.05,.2),0,1))),t.compileLockoutLatch.setAttribute("transform",`translate(530, ${i(72,214,_).toFixed(1)})`),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="冷态拒签 · 编译阶段拦截",t.centerNoticeSub.textContent="零通电 · 卷带、转塔与天线均禁止启机";return}if(L==="runtime_error"){const Z=Math.min(w,1.65);if(D(Z),t.broadcastLamp.setAttribute("fill","#fb9873"),w<1.65)t.broadcastText.textContent="通讯卷带传输运行中……",t.actIndicatorText.textContent="RUNNING...",t.actIndicatorText.setAttribute("fill","#edcc83");else{const ct=y(c(w,1.65,1.8699999999999999)),$=w<1.65+.45?Math.sin((w-1.65)*75)*2.5:0;t.brakeCalipers.setAttribute("opacity","1"),t.brakeTop.setAttribute("transform",`translate(${(156+$).toFixed(1)}, ${i(130,152,ct).toFixed(1)})`),t.brakeBottom.setAttribute("transform",`translate(${(156-$).toFixed(1)}, ${i(298,276,ct).toFixed(1)})`),t.readGateBeam.setAttribute("fill","#fb9873"),t.readGateBeam.setAttribute("opacity","0.7"),t.broadcastText.textContent="运行态机械抱闸：传送机构紧急锁死，信号传输中断。",t.actIndicatorText.textContent="EMERGENCY BRAKE · HALTED",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="运行态机械抱闸 · 传输中断",t.centerNoticeSub.textContent="保护制动已触发（不虚构具体代码出错位置）"}return}if(L==="public_mismatch_1"){D(Math.min(w*1.15,4.6),{countOverride:[3,1,2]});const _=w>=3.5;t.broadcastLamp.setAttribute("fill",_?"#fb9873":"#edcc83"),_?(t.mismatchCountTag.setAttribute("opacity",String(y(c(w,3.5,3.9)))),t.countUpperText.setAttribute("fill","#fb9873"),t.countLowerText.setAttribute("fill","#fb9873"),t.broadcastText.textContent="模拟公开差异：分类计数存在偏差（期望 2 2 2，模拟实测 3 1 2）。",t.actIndicatorText.textContent="SIMULATED MISMATCH · COUNT",t.actIndicatorText.setAttribute("fill","#fb9873")):(t.broadcastText.textContent="正在比对公开样例分类计数……",t.actIndicatorText.textContent="COMPARING COUNTS...",t.actIndicatorText.setAttribute("fill","#edcc83"));return}if(L==="public_mismatch_2"){D(Math.min(w*1.15,4.6));const _=w>=3.4;t.broadcastLamp.setAttribute("fill",_?"#fb9873":"#edcc83"),_?(t.orderCrossFault.setAttribute("opacity",String(y(c(w,3.4,3.85)))),t.broadcastText.textContent="模拟公开差异：分类输出顺序不符（应严格按 大写 → 小写 → 数字）。",t.actIndicatorText.textContent="SIMULATED MISMATCH · ORDER",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeBg.setAttribute("stroke","#fb9873"),t.centerNoticeTitle.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="模拟公开差异 · 分类顺序不符",t.centerNoticeSub.textContent="黄铜信号总线在验收接口处发生交叉错位"):(t.broadcastText.textContent="正在校验三路输出汇合顺序……",t.actIndicatorText.textContent="CHECKING BUS ORDER...",t.actIndicatorText.setAttribute("fill","#edcc83"));return}if(L==="hidden_fail"){D(Math.min(w*2.2,4.8));const _=2.3;if(w<_)t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="公开首例校验通过（2 2 2），即将切入密封隐藏校验舱……",t.actIndicatorText.textContent="PUBLIC SAMPLE PASSED · 2 2 2",t.actIndicatorText.setAttribute("fill","#b9f6a1");else{const Z=y(c(w,_,_+.95)),ct=i(-370,0,Z);t.sealedShutter.setAttribute("transform",`translate(0, ${ct.toFixed(1)})`),t.broadcastLamp.setAttribute("fill","#fb9873");const $=v||"1 / 8";t.sealedCountText&&(t.sealedCountText.textContent=$),t.broadcastText.textContent="密封态告警：隐藏测试未通过（PASSED / TOTAL: "+$+"）。",t.actIndicatorText.textContent="SEALED ALERT · "+$+" PASSED",t.actIndicatorText.setAttribute("fill","#fb9873"),t.centerNoticeTitle.textContent="公开首例已通过（2 2 2）",t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeSub.textContent="右侧隐藏测试舱已降下完全不透明密封隔板"}return}if(L==="boss_clear"){if(t.tapeStripGroup.setAttribute("transform","translate(324, 0)"),t.tapeToks.forEach(p=>p.setAttribute("opacity","0.2")),t.countUpperText.textContent="2",t.countLowerText.textContent="2",t.countDigitText.textContent="2",t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastLamp.setAttribute("opacity","1"),w<3){t.broadcastText.textContent="三路字符识别模块验收完成。",t.actIndicatorText.textContent="ACT I · 三路识别系统验收",t.actIndicatorText.setAttribute("fill","#edcc83"),w>=.4&&t.lampUpper.setAttribute("fill","#edcc83"),w>=1.2&&t.lampLower.setAttribute("fill","#8ee6cd"),w>=2&&t.lampDigit.setAttribute("fill","#b9f6a1"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),t.centerNoticeBg.setAttribute("stroke","#b9f6a1"),t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeTitle.textContent="第一幕：三路识别模块逐一验收锁定",t.centerNoticeSub.textContent="大写(2) ✓  ·  小写(2) ✓  ·  数字(2) ✓";return}if(t.lampUpper.setAttribute("fill","#edcc83"),t.lampLower.setAttribute("fill","#8ee6cd"),t.lampDigit.setAttribute("fill","#b9f6a1"),t.turretCoreLamp.setAttribute("fill","#b9f6a1"),w<5.8){t.broadcastText.textContent="分类数据汇合，通讯链路贯通。",t.actIndicatorText.textContent="ACT II · 通讯数据汇合",t.actIndicatorText.setAttribute("fill","#8ee6cd"),t.centerNoticeBg.setAttribute("stroke","#8ee6cd"),t.centerNoticeTitle.setAttribute("fill","#8ee6cd"),t.centerNoticeTitle.textContent="第二幕：黄铜信号总线按序汇合",t.centerNoticeSub.textContent="机械验收卡箍逐一闭合 · 链路贯通";const p=R(c(w,3,3.85));p>0&&p<1&&(t.busPulseUpper.setAttribute("opacity","1"),t.busPulseUpper.setAttribute("cx",String(i(776,832,p))),t.busPulseUpper.setAttribute("cy",String(i(132,286,p)))),w>=3.8&&(t.clampUpper.setAttribute("transform","translate(0, 6)"),t.clampUpper.setAttribute("fill","#edcc83"));const E=R(c(w,3.9,4.75));E>0&&E<1&&(t.busPulseLower.setAttribute("opacity","1"),t.busPulseLower.setAttribute("cx",String(i(786,952,E))),t.busPulseLower.setAttribute("cy",String(i(214,298,E)))),w>=4.7&&(t.clampLower.setAttribute("transform","translate(0, 6)"),t.clampLower.setAttribute("fill","#8ee6cd"));const C=R(c(w,4.8,5.65));C>0&&C<1&&(t.busPulseDigit.setAttribute("opacity","1"),t.busPulseDigit.setAttribute("cx",String(i(796,1072,C))),t.busPulseDigit.setAttribute("cy",String(i(296,310,C)))),w>=5.55&&(t.clampDigit.setAttribute("transform","translate(0, 6)"),t.clampDigit.setAttribute("fill","#b9f6a1"));return}t.clampUpper.setAttribute("transform","translate(0, 6)"),t.clampUpper.setAttribute("fill","#edcc83"),t.clampLower.setAttribute("transform","translate(0, 6)"),t.clampLower.setAttribute("fill","#8ee6cd"),t.clampDigit.setAttribute("transform","translate(0, 6)"),t.clampDigit.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="天穹通讯塔启动，全城信号恢复。",t.actIndicatorText.textContent="ACT III · 天穹通讯塔复苏",t.actIndicatorText.setAttribute("fill","#b9f6a1"),t.centerNoticeBg.setAttribute("stroke","#b9f6a1"),t.centerNoticeTitle.setAttribute("fill","#b9f6a1"),t.centerNoticeTitle.textContent="第三幕：天穹通讯塔全面复苏",t.centerNoticeSub.textContent="核心锁开启 · 天线展开 · 远景中继塔依次点亮";const _=y(c(w,5.8,6.8));t.irisBlades.setAttribute("transform",`rotate(${(_*52).toFixed(1)}) scale(${i(1,1.18,_).toFixed(3)})`),t.coreEnergyOrb.setAttribute("opacity",i(.15,.95,_).toFixed(2));const Z=r(c(w,6.3,7.6)),ct=y(c(w,6.9,7.9));t.antennaMast.setAttribute("transform",`translate(0, ${i(0,-34,Z).toFixed(1)})`),t.antennaWingL.setAttribute("transform",`translate(-5, -48) rotate(${i(58,0,ct).toFixed(1)})`),t.antennaWingR.setAttribute("transform",`translate(5, -48) rotate(${i(-58,0,ct).toFixed(1)})`),w>=7.2&&t.antennaTip.setAttribute("fill","#b9f6a1");const $=c(w,7.2,9.2);if($>0){t.signalRings.setAttribute("opacity",String(Math.min(1,$*2.5)));const p=$*1.4%1;t.sigRing1.setAttribute("r",(18+p*26).toFixed(1)),t.sigRing2.setAttribute("r",(36+p*34).toFixed(1)),t.sigRing3.setAttribute("r",(58+p*42).toFixed(1))}t.farTowers.forEach((p,E)=>{const C=7.4+E*.35;if(w>=C){const f=y(c(w,C,C+.45));p.lamp.setAttribute("fill",E%2===0?"#8ee6cd":"#b9f6a1"),p.ring.setAttribute("opacity",(f*.85).toFixed(2)),p.ring.setAttribute("r",(6+f*12).toFixed(1))}})}}const m=L=>L==="sample_pass"?"demo_guide":L==="public_difference"?"public_mismatch_1":L==="passed"?"boss_clear":W[L]?L:"idle_fault";return{duration(L){const w=m(L);return W[w]?.duration??3},draw(L,w,M){const _=m(M.state);v=M.count||"1 / 8",j(_,L),M.state==="sample_pass"&&L>=w*.85&&(t.broadcastLamp.setAttribute("fill","#b9f6a1"),t.broadcastText.textContent="公开首例校验通过（2 2 2），正式通关需提交全部 8 组用例。",t.actIndicatorText.textContent="PUBLIC SAMPLE PASSED · 2 2 2",t.actIndicatorText.setAttribute("fill","#b9f6a1")),(M.state==="public_mismatch_1"||M.state==="public_mismatch_2"||M.state==="public_difference")&&M.actualTokens&&M.actualTokens.length>=3&&L>=Math.min(3.5,w*.72)&&(t.countUpperText.textContent=M.actualTokens[0].slice(0,4),t.countLowerText.textContent=M.actualTokens[1].slice(0,4),t.countDigitText.textContent=M.actualTokens[2].slice(0,4),t.broadcastText.textContent="公开样例差异：期望 2 2 2，实际输出 "+M.actualTokens.slice(0,3).join(" ")+"。")}}}const He=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A5-01 浮空城黄铜通讯译码站机械动画">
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
          <circle id="broadcastLamp" cx="192" cy="28" r="4.5" fill="#b4efa3" />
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
            <rect id="readGateBeam" x="255" y="162" width="6" height="104" fill="#8ee6cd" opacity="0.2" />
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
            <rect x="-17" y="-17" width="34" height="34" rx="6" fill="url(#ivoryPlate)" stroke="#edcc83" stroke-width="2.2" />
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
            <circle id="busPulseUpper" cx="762" cy="132" r="5" fill="#edcc83" opacity="0" />
            <circle id="busPulseLower" cx="762" cy="214" r="5" fill="#8ee6cd" opacity="0" />
            <circle id="busPulseDigit" cx="762" cy="296" r="5" fill="#b9f6a1" opacity="0" />

            <!-- public_mismatch_2 交叉错序故障电弧 -->
            <g id="orderCrossFault" opacity="0">
              <path d="M 832 286 C 885 266, 900 318, 952 298" fill="none" stroke="#fb9873" stroke-width="3" stroke-dasharray="5 3" />
              <path d="M 952 286 C 900 266, 885 318, 832 298" fill="none" stroke="#fb9873" stroke-width="3" stroke-dasharray="5 3" />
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
`,Ze={"E-A5-01":{art:He,mount:ze,lessons:[{id:"count",title:"字符统计"}]},"E-A5-02":{art:Ue,mount:De,lessons:[{id:"public",title:"倒带反转"},{id:"asym",title:"非对称交换"}]},"E-A5-03":{art:We,mount:Ve,lessons:[{id:"cipher",title:"三路分类"}]}},Se="(prefers-reduced-motion: reduce)";function Ke({level:F,stage:g,run:v,speed:l,obscured:i,openReport:c,onFinish:y}){const R=Ze[F],r="comm-"+_t.useId().replace(/[^\w-]/g,"")+"-",e=_t.useRef(null),W=_t.useRef(null),s=_t.useRef(void 0),t=_t.useRef(void 0),[n,D]=_t.useState(),j=n?.run===v?n.algorithm:void 0,m=_t.useMemo(()=>Ne(F,g.stdin,v,j!==void 0),[F,g.stdin,v,j]),[L,w]=_t.useState(()=>matchMedia(Se).matches),[M,_]=_t.useState(()=>document.hidden),[Z,ct]=_t.useState(!0),$=l===2?2:1,p=l===0||L,E=i||M||!Z,C=_t.useRef({rate:$,reduced:p,blocked:E,obscured:i,inView:Z}),f=_t.useRef({onFinish:y,run:v});f.current={onFinish:y,run:v},_t.useLayoutEffect(()=>{const b=e.current;if(b)return s.current=R.mount(Fe(b,R.art,r)),()=>{s.current=void 0,b.replaceChildren()}},[R,r]),_t.useLayoutEffect(()=>{const b=matchMedia(Se);function X(){w(b.matches)}function a(){t.current?.clock.setBlocked(document.hidden||C.current.obscured||!C.current.inView),_(document.hidden)}function N(){t.current?.clock.setBlocked(!0)}b.addEventListener("change",X),document.addEventListener("visibilitychange",a),window.addEventListener("pagehide",N),window.addEventListener("pageshow",a);let T;return typeof IntersectionObserver<"u"&&W.current&&(T=new IntersectionObserver(O=>{const S=!!(O[0]?.isIntersecting??!0);ct(S),t.current?.clock.setBlocked(document.hidden||C.current.obscured||!S)},{threshold:.05}),T.observe(W.current)),()=>{b.removeEventListener("change",X),document.removeEventListener("visibilitychange",a),window.removeEventListener("pagehide",N),window.removeEventListener("pageshow",a),T?.disconnect()}},[]),_t.useLayoutEffect(()=>{C.current={rate:$,reduced:p,blocked:E,obscured:i,inView:Z};const b=t.current;b&&(b.clock.setRate($),b.clock.setBlocked(E),p&&!E&&b.clock.seek(b.end))},[$,p,E,i,Z]),_t.useLayoutEffect(()=>{const b=s.current;if(!b)return;const X=m.state==="idle_fault"&&v.state!=="idle"?0:b.duration(m.state);let a=!1;const N=Ie(X,O=>{if(b.draw(O.time,X,m,j),!a&&!C.current.blocked&&!O.playing&&O.time>=X){const S=f.current.run;(m.state==="passed"||m.state==="boss_clear")&&S.state==="result"&&S.report.source!=="trusted_fixture"&&(a=!0,f.current.onFinish(S.report))}});t.current={clock:N,end:X};const T=C.current;return N.setRate(T.rate),N.setBlocked(T.blocked||document.hidden),T.reduced||X===0?N.seek(X):N.play(),()=>{N.dispose(),t.current=void 0}},[m,j,R,v.state]);const o=()=>t.current?.clock;return q.jsxs("div",{className:"communication-stage","data-scene":F,"data-communication-state":m.state,"data-communication-art":"ready","data-conceal-public":m.concealPublic?"":void 0,children:[q.jsx("div",{className:"communication-frame",ref:W,children:q.jsx("div",{className:"communication-art",ref:e})}),q.jsxs("div",{className:"communication-status",children:[q.jsxs("p",{role:"status",children:[q.jsx("strong",{children:m.status}),m.count&&q.jsxs("span",{children:["通过 ",m.count," 组用例"]})]}),m.caption&&q.jsx("p",{className:"communication-caption",children:m.caption}),m.detail&&q.jsx("p",{children:m.detail})]}),q.jsx("div",{className:"communication-controls",children:q.jsxs("div",{className:"communication-buttons",role:"group","aria-label":"教学演示",children:[R.lessons.map(b=>q.jsxs("button",{type:"button","aria-pressed":j===b.id,disabled:E||v.state==="pending"||p&&j===b.id,onClick:()=>j===b.id?o()?.play(!0):D({run:v,algorithm:b.id}),children:["演示",b.title]},b.id)),j&&q.jsx("button",{type:"button",disabled:E,onClick:()=>D(void 0),children:"结束演示"}),v.state!=="idle"&&q.jsx("button",{type:"button",onClick:c,children:"判题报告"})]})}),!m.concealPublic&&q.jsxs("details",{className:"communication-sample",open:m.publicOutput?!0:void 0,children:[q.jsx("summary",{children:m.publicOutput?"公开样例回执":"公开样例"}),q.jsxs("div",{className:"console-results",children:[q.jsxs("div",{children:[q.jsx("strong",{children:"公开样例输入"}),q.jsx("pre",{children:g.stdin})]}),m.publicOutput&&q.jsxs("div",{children:[q.jsx("strong",{children:"公开样例实际输出"}),q.jsx("pre",{children:m.publicOutput.actual||"（空）"})]}),q.jsxs("div",{children:[q.jsx("strong",{children:"公开样例预期输出"}),q.jsx("pre",{children:m.publicOutput?.expected??g.stdout})]})]})]})]})}export{Ke as CommunicationStage};
