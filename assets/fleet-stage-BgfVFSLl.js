import{r as Tt,j as T,c as te}from"./main-BxeYHnjk.js";import{s as ee}from"./index-DZ_an_6q.js";const ie={"E-A7-01":{idle_fault:"舰员登记港待命，编号与能源尚未封装入档。",demo_guide:"教学示意：两字段写入同一结构体并按序输出。",compile_error:"编译冷态锁定，结构体档案机未能通电。",runtime_error:"登记机构中途抱闸，档案读写已紧急中止。",public_mismatch_1:"公开登记输出与预期不符，请核对字段顺序。",public_mismatch_2:"公开复测读数仍有偏差，请核对结构体读写。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"舰员结构体登记准确，停泊港指示灯已点亮！"},"E-A7-02":{idle_fault:"舰队调度队列待检，合格舰员尚未筛选入列。",demo_guide:"教学示意：按原序筛出达标舰员并保留序列。",compile_error:"编译冷态锁定，舰队筛选闸门未通电启动。",runtime_error:"筛选传送带中途抱闸，调度执行已中断。",public_mismatch_1:"公开筛选结果与预期不符，请核对阈值条件。",public_mismatch_2:"复测队列顺序或格式有偏差，请核对输出规范。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"舰队筛选精准无误，合格舰员已按序入列！"},"E-A7-03":{idle_fault:"三舰停泊序未整编，中央指挥港待命调度。",demo_guide:"教学示意：整舰按能源降序与同分编号升序编组。",compile_error:"指挥系统编译拒签，多轨调度平台冷态锁定。",runtime_error:"舰队道岔中途抱闸，编组调度已紧急中止。",public_mismatch_1:"公开编组结果与预期不符，请核对同分次序。",public_mismatch_2:"公开编组顺序仍有偏差，请核对能源优先级。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",boss_clear:"双关键字编组校验通过，天穹舰队全舰出航！"}},re=["舰队能源优先级确认。","双关键字排序完成。","舰队编组完成，全舰出航。"];function ne(p){return p<3.1?0:p<6.2?1:2}function se(p,_,l=!1,n){const c=_.state==="result"&&_.report.source!=="trusted_fixture"?_.report:void 0,g=c?.caseScope==="hidden"&&c.status!=="passed";let E="idle_fault",i="";if(g)E="hidden_fail";else if(l)E="demo_guide",p==="E-A7-02"&&n&&n!=="public_sample"&&(i="教学示意："+{public_sample:"公开样例（10 12）",all_pass:"全部符合（21 22 23）",all_fail:"全部不符合（NO）",order_boundary:"边界与顺序（45 41）"}[n]);else if(c?.status==="passed")E=c.mode==="sample"?"demo_guide":p==="E-A7-03"?"boss_clear":"passed",c.mode==="sample"&&(i="公开样例通过");else if(c?.status==="compile_error"||c?.status==="compile_timeout")E="compile_error";else if(c&&["runtime_error","timeout","memory_limit","output_limit"].includes(c.status))E="runtime_error";else if(c)if(c.stage==="compare"&&!c.caseScope&&c.message)E="compile_error",i=c.message;else if(c.visible&&["wrong_answer","no_output"].includes(c.status)){const R=c.visible.stdout.trim().split(/\s+/).filter(Boolean).join(" ");p==="E-A7-01"?E=R==="12 12"?"public_mismatch_2":"public_mismatch_1":p==="E-A7-02"?E=R==="12 10"?"public_mismatch_2":"public_mismatch_1":E=R==="8 5 10 5 9 7"?"public_mismatch_2":"public_mismatch_1"}else E="idle_fault",i=c.message||"请查看判题报告";const r=c?.passed??0,rt=c?.total??0,B=c?r+" / "+rt:"",Lt=ie[p],s=g?Lt.hidden_fail.replace("{passed}",String(r)).replace("{total}",String(rt)):i||Lt[E];return{state:E,sealed:g,count:B,passed:r,total:rt,status:g?"隐藏测试未通过，回执已密封":s,caption:g?s:"",visible:!g&&!l?c?.visible:void 0}}function le(p){const _=(x,z,t)=>x<z?z:x>t?t:x,l=(x,z,t)=>x+(z-x)*t,n=(x,z,t)=>z===x?1:_((t-x)/(z-x),0,1),c=x=>1-Math.pow(1-_(x,0,1),3),g=x=>{const z=_(x,0,1);return z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2},E=x=>{const z=_(x,0,1),t=1.35;return 1+(t+1)*Math.pow(z-1,3)+t*Math.pow(z-1,2)},i=x=>p.getElementById(x),r={stageContainer:i("stageContainer"),obscuredVeil:i("obscuredVeil"),playbackBadge:i("playbackBadge"),scrubber:i("scrubber"),timeReadout:i("timeReadout"),btnPlayPause:i("btnPlayPause"),btnStepBack:i("btnStepBack"),btnStepFwd:i("btnStepFwd"),btnReplay:i("btnReplay"),btnEnd:i("btnEnd"),btnObscured:i("btnObscured"),telState:i("telState"),telRaf:i("telRaf"),telSpeed:i("telSpeed"),telVis:i("telVis"),telIo:i("telIo"),telObs:i("telObs"),pierBeaconL:i("pier-beacon-l"),pierBeaconR:i("pier-beacon-r"),harborAirship:i("harbor-airship"),airshipHalo:i("airship-halo"),shipLamps:[0,1,2,3].map(x=>i("ship-lamp-"+x)),shipBowBeacon:i("ship-bow-beacon"),hlamps:[0,1,2,3,4].map(x=>i("hlamp-"+x)),hlampGlows:[0,1,2,3,4].map(x=>i("hlamp-glow-"+x)),rawIdHalo:i("raw-id-halo"),rawIdLed:i("raw-id-led"),rawEnHalo:i("raw-en-halo"),rawEnLed:i("raw-en-led"),relayKnife:i("relay-knife"),relayLed:i("relay-led"),relayStatusTxt:i("relay-status-txt"),chuteIdCore:i("chute-id-core"),chuteEnCore:i("chute-en-core"),hostModeBg:i("host-mode-bg"),hostModeText:i("host-mode-text"),encapScrewThreads:i("encap-screw-threads"),structHalo:i("struct-halo"),claspTop:i("clasp-top"),claspBot:i("clasp-bot"),slotIdBg:i("slot-id-bg"),seatedIdCard:i("seated-id-card"),slotIdFoot:i("slot-id-foot"),slotIdLed:i("slot-id-led"),slotEnBg:i("slot-en-bg"),seatedEnCard:i("seated-en-card"),seatedEnBar:i("seated-en-bar"),slotEnFoot:i("slot-en-foot"),slotEnLed:i("slot-en-led"),encapCarriage:i("encap-carriage"),encapArmStem:i("encap-arm-stem"),encapJawL:i("encap-jaw-l"),encapJawR:i("encap-jaw-r"),encapLed:i("encap-led"),encapLockPin:i("encap-lock-pin"),flyFieldCard:i("fly-field-card"),flyCardLbl:i("fly-card-lbl"),flyCardVal:i("fly-card-val"),encapBrake:i("encap-brake"),brakeSparks:i("brake-sparks"),driveGearA:i("drive-gear-a"),driveGearB:i("drive-gear-b"),stepResLed:i("step-res-led"),stepResTitle:i("step-res-title"),stepResSub:i("step-res-sub"),compileLockOverlay:i("compile-lock-overlay"),compileBoltBar:i("compile-bolt-bar"),runtimeBrakeOverlay:i("runtime-brake-overlay"),busBcCore:i("bus-bc-core"),busBcPulse:i("bus-bc-pulse"),outIdBox:i("out-id-box"),outIdVal:i("out-id-val"),outEnBox:i("out-en-box"),outEnVal:i("out-en-val"),pubLamp:i("pub-lamp"),pubLampHalo:i("pub-lamp-halo"),pubLampLabel:i("pub-lamp-label"),berthNeedle:i("berth-needle"),outputSlip:i("output-slip"),outputSlipText:i("output-slip-text"),acceptCardBg:i("accept-card-bg"),acceptHalo:i("accept-halo"),acceptLed:i("accept-led"),acceptTitle:i("accept-title"),acceptLine1:i("accept-line1"),acceptLine2:i("accept-line2"),hiddenSealShutter:i("hidden-seal-shutter"),sealedCountText:i("sealed-count-text"),benchRightNote:i("bench-right-note")},rt=new Map;function B(x,z){x&&rt.get(x)!==z&&(rt.set(x,z),x.textContent=z)}const Lt=new Map;function s(x,z,t){if(!x)return;const L=x.id+"|"+z;Lt.get(L)!==t&&(Lt.set(L,t),x.setAttribute(z,t))}const R=398,G=477,b=667,Z={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.4,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let pt={passed:1,total:8};function M(x,z){const L=(Z[x]||Z.demo_guide).duration,e=_(z,0,L);let h=R,u=0,P=16,o="#2c3a34",W=0,y=1,ut=0,nt="#2c3a34",q=0,V="#2c3a34",k=0,U=0,A=-38,O="#2c3a34",j="STANDBY",st=0,yt=0,Ct="#8ee6cd",ct=8,lt=0,v=-18,ot="编号槽 · 待写入 c.id",Q="#2c3a34",K=0,gt=-18,At=0,Gt="能源槽 · 待写入 c.energy",Ot="#2c3a34",Et=0,Ht=360,Vt=188,jt="c.id",X="12",Y="#2c3a34",H="结构体封装机待命",et='scanf("%d %d", &c.id, &c.energy);',bt=0,St=-1,mt="--",kt="#635943",F="--",Ut="#635943",it="#2a3832",Dt="url(#haloGreen)",Mt=0,vt="待检",Ft=-68,Yt=-38,Pt="12 8",dt="#635943",wt="#2a3832",J="url(#haloGreen)",ht=0,$="登记港待检",D="期望输出: 12 8 (c.id, c.energy)",_t="须定义并使用 struct Crew 结构体类型",qt=-194,Kt=0,Zt=-40,Qt=0,Wt=0,It=0,I="待检状态",ft="#8ee6cd",at="#635943",tt="STAGE III · 成员访问输出与停泊港登记",zt=44,Rt=0,Nt="#465851",S="#4a5a54";const xt=[0,0,0,0,0];if(x==="idle_fault"){const f=.5+.5*Math.sin(e/L*Math.PI*2);I="待检 · 档案未封装",ft="#fb9873",at="#945640",tt="STAGE III · 舰员登记港待检",zt=44+Math.sin(e/L*Math.PI*2)*1.8,S=f>.55?"#fb9873":"#5a3428",A=-34+Math.sin(e/L*Math.PI*2)*2.5,O=f>.5?"#fb9873":"#5a3428",j="UNLINKED",o=f>.5?"#8b4b38":"#4b332b",Ft=-64+Math.sin(e/L*Math.PI*2)*5,it="#4a332b",vt="待检",dt="#7d5342",wt="#fb9873",J="url(#haloRust)",ht=.2+.24*f,$="登记港待检 · 档案空缺",D="离散数据 12, 8 尚未装入 struct Crew",_t="请观看结构体教学或提交代码登记",xt[2]=1.2+.25*f}else if(x==="demo_guide"){I="教学示意 · 非实测",ft="#8ee6cd",at="#8ee6cd",tt="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const f=c(n(0,.7,e));for(let a=0;a<5;a++)xt[a]=_(n(.06*a,.06*a+.26,e),0,.68);if(A=l(-38,16,E(n(.05,.42,e))),O=f>.45?"#8ee6cd":"#edcc83",j=f>.45?"DEMO ON":"WARMUP",W=l(0,-14,c(n(.18,.52,e))),y=1-c(n(.28,.55,e)),o="#8ee6cd",S="#8ee6cd",e<1.2){const a=c(n(.35,1.05,e));ut=.85*a,q=.85*a,nt=a>.4?"#8ee6cd":"#2c3a34",V=a>.4?"#edcc83":"#2c3a34",Y="#8ee6cd",H="阶段 1/5：接收离散输入 12 与 8",et="准备将两字段封装进同一 struct Crew c"}else if(e<2.8){const a=e-1.2;if(nt="#8ee6cd",V="#edcc83",k=1,Y="#8ee6cd",H="阶段 2/5：定位 c.id 槽并写入编号 12",et="c.id = 12;  (180ms 写入编号成员槽)",st=n(1.2,2.8,e)*140,a<.9){const m=g(a/.9);h=l(R,G,m),u=l(0,12,c(n(.45,.9,a))),P=3,Et=1,jt="c.id",X="12",Ht=l(355,G,m),Vt=l(188,224,m)}else if(a<1.08){const m=c((a-.9)/.18);h=G,u=12,P=l(3,16,m),Et=1-m,Ht=G,Vt=l(224,260,m),lt=m,v=l(-18,0,m)}else h=G,u=l(12,0,c(n(1.08,1.45,a))),P=16,lt=1,v=0,Q="#8ee6cd",ot="c.id = 12 已写入 ✓"}else if(e<4.6){const a=e-2.8;if(nt="#8ee6cd",V="#edcc83",k=1,U=1,lt=1,v=0,Q="#8ee6cd",ot="c.id = 12 已就位 ✓",Y="#edcc83",H="阶段 3/5：定位 c.energy 槽并写入能源 8",et="c.energy = 8;  (同属一个 struct Crew c)",st=140+n(2.8,4.6,e)*140,a<.92){const m=g(a/.92);h=l(G,b,m),u=l(0,12,c(n(.45,.92,a))),P=3,Et=1,jt="c.energy",X="8",Ht=l(355,b,m),Vt=l(272,224,m)}else if(a<1.1){const m=c((a-.92)/.18);h=b,u=12,P=l(3,16,m),Et=1-m,Ht=b,Vt=l(224,260,m),K=m,gt=l(-18,0,m),At=l(0,32,m)}else h=b,u=l(12,0,c(n(1.1,1.48,a))),P=16,K=1,gt=0,At=32,Ot="#edcc83",Gt="c.energy = 8 已写入 ✓",yt=.72*c(n(1.1,1.55,a)),Ct="#8ee6cd"}else if(e<6.6){const a=e-4.6;nt="#8ee6cd",V="#edcc83",k=1,U=1,lt=1,v=0,Q="#8ee6cd",ot="c.id = 12 (读取中)",K=1,gt=0,At=32,Ot="#edcc83",Gt="c.energy = 8",h=l(b,R,g(n(0,.7,a))),st=280+n(4.6,6.6,e)*80,bt=c(n(.15,.5,a)),yt=.75,Ct="#8ee6cd",a>=.5&&(St=_((a-.5)/.2,0,1),mt="12",kt="#8ee6cd",Y="#8ee6cd",H="阶段 4/5：成员访问读取 c.id → 12",et='printf("%d %d\\n", c.id, c.energy);'),a>=.9&&(St=_((a-.9)/.2,0,1),F="8",Ut="#edcc83",Gt="c.energy = 8 (读取中)",H="阶段 4/5：按序展开 c.id(12) 与 c.energy(8)")}else{const a=e-6.6;nt="#8ee6cd",V="#edcc83",k=1,U=1,lt=1,v=0,Q="#8ee6cd",ot="c.id = 12 ✓",K=1,gt=0,At=32,Ot="#edcc83",Gt="c.energy = 8 ✓",h=R,st=360,bt=1;const m=E(n(0,.55,a));ct=l(8,0,m),yt=.85,Ct="#8ee6cd",mt="12",kt="#8ee6cd",F="8",Ut="#edcc83",Yt=l(-38,0,E(n(.25,.8,a))),Pt="12 8",Ft=l(-68,36,c(n(.2,1,a)));const C=c(n(.35,1.35,a));for(let N=0;N<5;N++)xt[N]=l(.68,.92,C);Nt="#8ee6cd",Rt=.45*C,it="#8ee6cd",Dt="url(#haloSea)",Mt=.72*C,vt="示意通过",Y="#8ee6cd",H="阶段 5/5：档案机械锁闭合，登记示意完成",et="struct Crew c 完整输出 12 8 · 非真实轨迹",dt="#8ee6cd",wt="#8ee6cd",J="url(#haloSea)",ht=.65*C,$="教学示意完成 · 12 8",D="struct Crew c { id=12, energy=8 }",_t="示意轨迹仅供教学 · 不发放正式奖励"}}else if(x==="compile_error"){I="冷态锁止 · 编译失败",ft="#fb9873",at="#fb9873",tt="STAGE III · 编译未通过（冷态锁定）",W=0,y=1,o="#58352b",S="#6b382a";const f=n(0,.22,e),a=n(.22,.45,e),m=e>.2&&e<.42?Math.sin((e-.2)*68)*(1-(e-.2)/.22)*3:0;if(A=-38+c(f)*9-c(a)*9+m,O="#5e3328",j="LOCKED",Kt=_(n(.22,.4,e),0,1),Zt=l(-40,0,E(n(.26,.78,e))),Y="#fb9873",H="冷态锁止 · 编译未通过",et="请检查 struct Crew 定义与成员访问语法",e>=.72){const C=c(n(.72,1.15,e));xt[2]=1.85*C,it="#fb9873",Dt="url(#haloRust)",Mt=.65*C,vt="拒签",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.68*C,$="冷态锁止 · 编译失败",D="封装机未通电 · 未执行登记",_t="修正 struct Crew 定义后重新提交"}}else if(x==="runtime_error"){I="运行抱闸 · 中途冻结",ft="#fb9873",at="#fb9873",tt="STAGE III · 运行时机械抱闸";const f=c(n(0,.6,e));for(let a=0;a<5;a++)xt[a]=e<1.75?.55*f:.12;if(A=e<1.75?l(-38,16,f):l(16,-24,c(n(1.75,2.15,e))),O=e<1.75?"#8ee6cd":"#fb9873",j=e<1.75?"RUNNING":"TRIPPED",W=l(0,-14,c(n(.15,.5,e))),y=1-c(n(.25,.5,e)),e>=.65&&e<1.75){const a=g((e-.65)/1.1);h=l(R,556,a),st=a*150,o="#edcc83",Y="#edcc83",H="结构体封装运行中…"}else if(e>=1.75){const a=e-1.75;h=556+(a<.3?Math.sin(a*48)*(1-a/.3)*3.8:0),st=150,o="#fb9873",S="#fb9873",Wt=c(n(1.75,1.96,e)),It=e<2.38?_(1-(e-1.75)/.63,0,1):0,Qt=c(n(1.95,2.38,e)),Y="#fb9873",H="运行中断 · 机械中途抱闸",et="未定位具体源码原因，请检查输入与运行安全",xt[1]=1.95,xt[3]=1.95;const C=c(n(2,2.5,e));it="#fb9873",Dt="url(#haloRust)",Mt=.68*C,vt="中断",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.7*C,$="运行中断 · 机械抱闸冻结",D="登记输出中止 · 泊位未放行",_t="请检查输入读入与程序运行安全"}}else if(x==="public_mismatch_1"||x==="public_mismatch_2"){const f=x==="public_mismatch_1",a=f?"8":"12",m="12",C=a+" "+m;I=f?"公开差异 · 8 12":"公开差异 · 12 12",ft="#fb9873",at="#fb9873",tt="STAGE III · 公开输出差异（非源码归因）";const N=c(n(0,.75,e));for(let Bt=0;Bt<5;Bt++)xt[Bt]=.5*N;if(A=l(-38,16,N),O="#8ee6cd",j="ACTIVE",W=l(0,-14,N),y=1-N,k=N,U=N,lt=N,v=0,K=N,gt=0,At=32*N,e>=.75&&e<2.25){const Bt=(e-.75)/1.5,$t=Bt<.5?g(Bt*2):g((1-Bt)*2);h=l(R,b,$t),st=Bt*240,o="#edcc83",Y="#edcc83",H="正在核验公开样例输出顺序…"}else if(e>=2.25){h=R,st=240,bt=1,mt=a,F=m,kt=a==="12"?"#edcc83":"#fb9873",Ut="#fb9873";const Bt=c(n(2.45,3.2,e));xt[2]=1.95*Bt,xt[4]=1.95*Bt,Ft=l(-68,-48,Bt),S="#fb9873",Yt=l(-38,0,E(n(2.35,2.95,e))),Pt=C,Y="#fb9873",H=f?"公开输出差异：实测 8 12 ≠ 期望 12 8":"公开输出差异：实测 12 12 ≠ 期望 12 8",et="仅反映公开输出差异，不推断具体源码行",it="#fb9873",Dt="url(#haloRust)",Mt=.72*Bt,vt="差异",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.72*Bt,$=f?"公开验收未通过 · 顺序颠倒":"公开验收未通过 · 字段不符",D="期望: 12 8  |  预览实测: "+C,_t="仅反映公开输出差异，不推断具体源码行"}}else if(x==="hidden_fail"){I="公开通过 · 隐藏密封",ft="#edcc83",at="#edcc83",tt="STAGE III · 隐藏区已密封（离线模拟预览）";const f=c(n(0,1.35,e));for(let a=0;a<3;a++)xt[a]=.85*f;if(A=l(-38,16,c(n(0,.45,e))),O="#b9f6a1",j="PUB PASS",W=l(0,-14,c(n(0,.42,e))),y=1-c(n(.1,.42,e)),k=1,U=1,bt=1,lt=1,v=0,Q="#b9f6a1",ot="c.id = 12 ✓",K=1,gt=0,At=32,Ot="#b9f6a1",Gt="c.energy = 8 ✓",ct=l(8,0,c(n(.6,1.25,e))),e<1.3){const a=e<.65?g(e/.65):g((1.3-e)/.65);h=l(R,b,a),st=e/1.3*220}else h=R,st=220;if(e>=.9&&(mt="12",kt="#b9f6a1"),e>=1.1&&(F="8",Ut="#b9f6a1"),Yt=l(-38,0,E(n(1.15,1.58,e))),Pt="12 8",Ft=46,e>=1.32&&(it="#b9f6a1",Dt="url(#haloGreen)",Mt=.85,vt="公开通过",dt="#b9f6a1",wt="#b9f6a1",J="url(#haloGreen)",ht=.6,$="公开首例通过 · 进入隐藏区",D="public-01 (12 8 → 12 8) 已通过",_t="即将降下隐藏测例密封隔板"),Y="#b9f6a1",H="公开首例通过 · 切换隐藏密封区",et="隐藏测例受密封隔板保护",e>=1.8){const a=g(n(1.8,3.2,e)),m=e>3.2&&e<3.48?-Math.sin(n(3.2,3.48,e)*Math.PI)*3.5:0;qt=l(-194,0,a)+m,xt[3]=1.9*c(n(2.95,3.7,e)),xt[4]=1.9*c(n(3.1,3.85,e)),e>=3.2&&(Y="#edcc83",H="公开通过 · 隐藏测例未全过（密封）",et="隐藏细节不可见，请检查 0 值与边界情况",S="#edcc83")}}else if(x==="passed"){I="验收通过 · 登记放行",ft="#b9f6a1",at="#b9f6a1",tt="STAGE III · 舰员登记完成，泊位放行";const f=c(n(0,.72,e));A=l(-38,16,E(n(.05,.52,e))),O="#b9f6a1",j="ONLINE",W=l(0,-14,f),y=1-f,nt="#b9f6a1",V="#b9f6a1",k=f,U=f,o="#b9f6a1";const a=c(n(.55,1.3,e));if(lt=a,v=l(-16,0,a),K=a,gt=l(-16,0,a),At=32*a,e>=.72&&e<2){const m=(e-.72)/1.28,C=m<.5?g(m*2):g((1-m)*2);h=l(R,b,C),st=m*320,Y="#8ee6cd",H="正在验收 struct Crew 档案与输出顺序…";for(let N=0;N<5;N++)xt[N]=.35*f}else if(e>=2){h=R,st=360,bt=1,Q="#b9f6a1",ot="c.id = 12 核验通过 ✓",Ot="#b9f6a1",Gt="c.energy = 8 核验通过 ✓",ct=l(8,0,E(n(2,2.48,e))),e>=2.15&&(mt="12",kt="#b9f6a1"),e>=2.35&&(F="8",Ut="#b9f6a1"),yt=.92*c(n(2.35,3.1,e)),Ct="#b9f6a1",Yt=l(-38,0,E(n(2.5,3.08,e))),Pt="12 8",Y="#b9f6a1",H="struct Crew 登记完成 · 机械锁已闭合",et="输出 12 8 确认 · 停泊港灯组放行";for(let N=0;N<5;N++){const Bt=2.95+N*.24;xt[N]=_(n(Bt,Bt+.36,e),0,1)}const C=c(n(2.9,4.1,e));Ft=l(-68,52,E(n(2.4,3.4,e))),zt=l(44,41.5,C),Rt=.78*C,Nt="#b9f6a1",S="#b9f6a1",it="#b9f6a1",Dt="url(#haloGreen)",Mt=.92*C,vt="通过",dt="#b9f6a1",wt="#b9f6a1",J="url(#haloGreen)",ht=.92*C,$="登记完成 · 停泊港放行",D="struct Crew c 输出: 12 8 (通过)",_t="浮空城中央舰员登记港泊位灯已点亮"}else for(let m=0;m<5;m++)xt[m]=.25*f}s(r.pierBeaconL,"fill",S),s(r.pierBeaconR,"fill",S),s(r.harborAirship,"transform","translate(560,"+zt.toFixed(2)+")"),s(r.airshipHalo,"opacity",Rt.toFixed(3)),s(r.shipBowBeacon,"fill",S);for(let f=0;f<4;f++)s(r.shipLamps[f],"fill",Nt);for(let f=0;f<5;f++){const a=xt[f];if(a<=.01)s(r.hlamps[f],"fill","#2c3a34"),s(r.hlampGlows[f],"opacity","0");else if(a>1.01){const m=_(a-1,0,1);s(r.hlamps[f],"fill","#fb9873"),s(r.hlampGlows[f],"fill","url(#haloRust)"),s(r.hlampGlows[f],"opacity",(.68*m).toFixed(3))}else s(r.hlamps[f],"fill",a>.78?"#b9f6a1":"#8ee6cd"),s(r.hlampGlows[f],"fill","url(#haloGreen)"),s(r.hlampGlows[f],"opacity",(.82*a).toFixed(3))}s(r.rawIdHalo,"opacity",ut.toFixed(3)),s(r.rawIdLed,"fill",nt),s(r.rawEnHalo,"opacity",q.toFixed(3)),s(r.rawEnLed,"fill",V),s(r.relayKnife,"transform","rotate("+A.toFixed(2)+")"),s(r.relayLed,"fill",O),B(r.relayStatusTxt,j),s(r.chuteIdCore,"stroke",k>.4?"#8ee6cd":"#354840"),s(r.chuteEnCore,"stroke",U>.4?"#edcc83":"#354840"),B(r.hostModeText,I),s(r.hostModeText,"fill",ft),s(r.hostModeBg,"stroke",at);const Xt=-((h-R)%14);s(r.encapScrewThreads,"transform","translate("+Xt.toFixed(2)+",0)"),s(r.structHalo,"stroke",Ct),s(r.structHalo,"opacity",yt.toFixed(3)),s(r.claspTop,"transform","translate(0,"+(-ct).toFixed(2)+")"),s(r.claspBot,"transform","translate(0,"+ct.toFixed(2)+")"),s(r.seatedIdCard,"opacity",lt.toFixed(3)),s(r.seatedIdCard,"transform","translate(0,"+v.toFixed(2)+")"),B(r.slotIdFoot,ot),s(r.slotIdLed,"fill",Q),s(r.seatedEnCard,"opacity",K.toFixed(3)),s(r.seatedEnCard,"transform","translate(0,"+gt.toFixed(2)+")"),s(r.seatedEnBar,"width",At.toFixed(1)),B(r.slotEnFoot,Gt),s(r.slotEnLed,"fill",Ot),s(r.encapCarriage,"transform","translate("+h.toFixed(2)+",134)"),s(r.encapArmStem,"transform","translate(0,"+u.toFixed(2)+")"),s(r.encapJawL,"transform","translate(-8,32) rotate("+P.toFixed(1)+")"),s(r.encapJawR,"transform","translate(8,32) rotate("+(-P).toFixed(1)+")"),s(r.encapLed,"fill",o),s(r.encapLockPin,"transform","translate(0,"+W.toFixed(2)+")"),s(r.encapLockPin,"opacity",y.toFixed(3)),s(r.flyFieldCard,"opacity",Et.toFixed(3)),s(r.flyFieldCard,"transform","translate("+Ht.toFixed(2)+","+Vt.toFixed(2)+")"),B(r.flyCardLbl,jt),B(r.flyCardVal,X),s(r.encapBrake,"opacity",Wt.toFixed(3)),s(r.brakeSparks,"opacity",It.toFixed(3)),s(r.driveGearA,"transform","translate(32,29) rotate("+st.toFixed(1)+")"),s(r.driveGearB,"transform","translate(72,29) rotate("+(-st*1.25).toFixed(1)+")"),s(r.stepResLed,"fill",Y),B(r.stepResTitle,H),B(r.stepResSub,et),s(r.compileLockOverlay,"opacity",Kt.toFixed(3)),s(r.compileBoltBar,"transform","translate(0,"+Zt.toFixed(2)+")"),s(r.runtimeBrakeOverlay,"opacity",Qt.toFixed(3)),s(r.busBcCore,"stroke",bt>.4?"#8ee6cd":"#354840"),St>=0&&St<=1?(s(r.busBcPulse,"cx",l(794,814,St).toFixed(2)),s(r.busBcPulse,"opacity","0.95")):s(r.busBcPulse,"opacity","0"),B(r.outIdVal,mt),s(r.outIdBox,"stroke",kt),B(r.outEnVal,F),s(r.outEnBox,"stroke",Ut),s(r.pubLamp,"fill",it),s(r.pubLampHalo,"fill",Dt),s(r.pubLampHalo,"opacity",Mt.toFixed(3)),B(r.pubLampLabel,vt),s(r.berthNeedle,"transform","rotate("+Ft.toFixed(1)+")"),s(r.outputSlip,"transform","translate(0,"+Yt.toFixed(2)+")"),B(r.outputSlipText,Pt),s(r.acceptCardBg,"stroke",dt),s(r.acceptLed,"fill",wt),s(r.acceptHalo,"fill",J),s(r.acceptHalo,"opacity",ht.toFixed(3)),B(r.acceptTitle,$),B(r.acceptLine1,D),B(r.acceptLine2,_t),s(r.hiddenSealShutter,"transform","translate(0,"+qt.toFixed(2)+")");const w=Number.isFinite(pt.passed)?pt.passed:1,d=Number.isFinite(pt.total)?pt.total:8;B(r.sealedCountText,w+" / "+d),B(r.benchRightNote,tt)}return{duration(x){return(Z[x]||Z.demo_guide).duration},draw(x,z,t){t&&(pt.passed=Number.isFinite(t.passed)?t.passed:1,pt.total=Number.isFinite(t.total)&&t.total>0?t.total:8),M(z,x)}}}function oe(p){var _={public_sample:{id:"public_sample",label:"公开样例 #1",crews:[{idx:0,id:10,energy:5},{idx:1,id:11,energy:2},{idx:2,id:12,energy:8}],expected:"10 12",mismatch1Out:"12",mismatch1Desc:"模拟差异：遗漏 energy == 5 的舰员 10（仅作输出差异示意，不可仅凭此断定具体代码错误）",mismatch2Out:"12 10",mismatch2Desc:"模拟差异：输出顺序与原输入顺序不一致（仅作输出差异示意，不可仅凭此断定具体代码错误）"},all_pass:{id:"all_pass",label:"边界模拟 · 全部符合",crews:[{idx:0,id:21,energy:5},{idx:1,id:22,energy:7},{idx:2,id:23,energy:9}],expected:"21 22 23",mismatch1Out:"22 23",mismatch1Desc:"模拟差异：遗漏 energy == 5 的舰员 21（不可仅凭输出断定具体代码错误）",mismatch2Out:"23 22 21",mismatch2Desc:"模拟差异：输出顺序与原输入顺序不符（不可仅凭输出断定具体代码错误）"},all_fail:{id:"all_fail",label:"边界模拟 · 全部不符合",crews:[{idx:0,id:31,energy:1},{idx:1,id:32,energy:4},{idx:2,id:33,energy:0}],expected:"NO",mismatch1Out:"(空输出)",mismatch1Desc:"模拟差异：无合格舰员时未输出 NO（不可仅凭输出断定具体代码错误）",mismatch2Out:"32",mismatch2Desc:"模拟差异：误输出未达标舰员编号（不可仅凭输出断定具体代码错误）"},order_boundary:{id:"order_boundary",label:"边界模拟 · 保持原序",crews:[{idx:0,id:45,energy:5},{idx:1,id:42,energy:4},{idx:2,id:41,energy:6}],expected:"45 41",mismatch1Out:"41",mismatch1Desc:"模拟差异：遗漏 energy == 5 的舰员 45（不可仅凭输出断定具体代码错误）",mismatch2Out:"41 45",mismatch2Desc:"模拟差异：输出顺序发生变动，未保持原输入顺序（不可仅凭输出断定具体代码错误）"}},l={idle_fault:3200,demo_guide:7200,compile_error:1150,runtime_error:2600,public_mismatch_1:3600,public_mismatch_2:3600,hidden_fail:3e3,passed:3400},n={dock:[{x:40,y:146,s:1},{x:40,y:232,s:1},{x:40,y:318,s:1}],scan:{x:406,y:229,s:.8},divert:{x:590,y:229,s:.72},queue:[{x:866,y:112,s:.64},{x:866,y:164,s:.64},{x:866,y:216,s:.64}],standby:[{x:376,y:340,s:.44},{x:512,y:340,s:.44},{x:648,y:340,s:.44}]};function c(t,L,e){return t<L?L:t>e?e:t}function g(t,L,e){return t+(L-t)*e}function E(t){return t=c(t,0,1),1-Math.pow(1-t,3)}function i(t){return t=c(t,0,1),t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function r(t){t=c(t,0,1);var L=1.35,e=L+1;return 1+e*Math.pow(t-1,3)+L*Math.pow(t-1,2)}function rt(t,L,e){return e<=L?t>=e?1:0:c((t-L)/(e-L),0,1)}function B(t){var L=c(t,0,10);return-90+L/10*180}function Lt(){var t=Array.prototype.slice.call(p.querySelectorAll("#railRollers .roller")),L=t.map(function(h){var u=/translate\(([^,]+),\s*([^)]+)\)/.exec(h.getAttribute("transform")||"");return{el:h,x:u?parseFloat(u[1]):0,y:u?parseFloat(u[2]):0}}),e=[0,1,2].map(function(h){var u=p.getElementById("capsule"+h);return{root:u,frame:u.querySelector(".cap-frame"),tag:p.getElementById("cap"+h+"Tag"),badge:p.getElementById("cap"+h+"Badge"),idText:p.getElementById("cap"+h+"Id"),energyText:p.getElementById("cap"+h+"Energy"),bar:p.getElementById("cap"+h+"Bar"),dockGhost:p.getElementById("dockGhost"+h),queueHint:p.getElementById("queueEmptyHint"+h)}});return{stageContainer:p.getElementById("stageContainer"),simModeDot:p.getElementById("simModeDot"),simModeText:p.getElementById("simModeText"),headerStateLamp:p.getElementById("headerStateLamp"),headerStateTitle:p.getElementById("headerStateTitle"),headerStateSub:p.getElementById("headerStateSub"),headerDataKind:p.getElementById("headerDataKind"),headerLockPill:p.getElementById("headerLockPill"),headerLockText:p.getElementById("headerLockText"),compReadVal:p.getElementById("compReadVal"),compReadId:p.getElementById("compReadId"),compNeedle:p.getElementById("compNeedle"),lampPass:p.getElementById("lampPass"),lampPassText:p.getElementById("lampPassText"),lampStandby:p.getElementById("lampStandby"),lampStandbyText:p.getElementById("lampStandbyText"),diverterGate:p.getElementById("diverterGate"),scannerProbe:p.getElementById("scannerProbe"),scannerBeam:p.getElementById("scannerBeam"),scannerTipLamp:p.getElementById("scannerTipLamp"),energyConduit:p.getElementById("energyConduit"),runtimeBrakeClamps:p.getElementById("runtimeBrakeClamps"),compileLockOverlay:p.getElementById("compileLockOverlay"),publicPassStamp:p.getElementById("publicPassStamp"),hiddenSealBulkhead:p.getElementById("hiddenSealBulkhead"),hiddenRatioText:p.getElementById("hiddenRatioText"),outputDiffTag:p.getElementById("outputDiffTag"),outputValueText:p.getElementById("outputValueText"),beaconStatusText:p.getElementById("beaconStatusText"),beacons:[p.getElementById("beaconLamp0"),p.getElementById("beaconLamp1"),p.getElementById("beaconLamp2")],phaseTagText:p.getElementById("phaseTagText"),captionMainText:p.getElementById("captionMainText"),stageProgressFill:p.getElementById("stageProgressFill"),rollers:L,capsules:e}}function s(t,L,e,h,u,P){var o=t.capsules[L];o.root.setAttribute("transform","translate("+e.toFixed(2)+", "+h.toFixed(2)+") scale("+u.toFixed(4)+")"),o.root.setAttribute("opacity",P.toFixed(3))}function R(t,L){L.crews.forEach(function(e,h){var u=t.capsules[h],P=e.energy>=5;u.tag.textContent="Crew["+h+"] · struct Crew",u.idText.textContent=String(e.id),u.energyText.textContent=String(e.energy),u.energyText.setAttribute("fill",P?"#b9f6a1":"#fb9873");var o=c(e.energy/10*108,4,108);u.bar.setAttribute("width",o.toFixed(1)),u.bar.setAttribute("fill",P?"url(#energyGreenGrad)":"url(#energyRustGrad)")})}function G(t){var L=0,e=0;return t.crews.map(function(h){var u=h.energy>=5;return u?{qualified:!0,slotIdx:L++,pos:n.queue[L-1]}:{qualified:!1,slotIdx:e++,pos:n.standby[e-1]}})}function b(t,L){L==="pass"?(t.lampPass.setAttribute("fill","#b9f6a1"),t.lampPass.setAttribute("filter","url(#softGlowGreen)"),t.lampPassText.setAttribute("fill","#b9f6a1"),t.lampStandby.setAttribute("fill","#3a2a25"),t.lampStandby.removeAttribute("filter"),t.lampStandbyText.setAttribute("fill","#8b766c")):L==="standby"||L==="warn"?(t.lampPass.setAttribute("fill","#2b3a32"),t.lampPass.removeAttribute("filter"),t.lampPassText.setAttribute("fill","#7c877c"),t.lampStandby.setAttribute("fill","#fb9873"),t.lampStandby.setAttribute("filter","url(#softGlowRust)"),t.lampStandbyText.setAttribute("fill","#fb9873")):(t.lampPass.setAttribute("fill","#2b3a32"),t.lampPass.removeAttribute("filter"),t.lampPassText.setAttribute("fill","#7c877c"),t.lampStandby.setAttribute("fill","#3a2a25"),t.lampStandby.removeAttribute("filter"),t.lampStandbyText.setAttribute("fill","#8b766c"))}function Z(t,L,e,h){t.beacons.forEach(function(u,P){P<L?(u.setAttribute("fill",e),u.setAttribute("filter",e==="#fb9873"?"url(#softGlowRust)":"url(#softGlowGreen)")):(u.setAttribute("fill","#2a3830"),u.removeAttribute("filter"))}),t.beaconStatusText.textContent=h}function pt(t,L){for(var e=0;e<t.rollers.length;e++){var h=t.rollers[e];h.el.setAttribute("transform","translate("+h.x+", "+h.y+") rotate("+L.toFixed(1)+")")}}function M(t,L,e,h){t.headerLockText.textContent=e,t.headerLockText.setAttribute("fill",h),t.headerLockPill.setAttribute("stroke",h),t.headerLockPill.setAttribute("fill",L?"#241d1a":"#1c3125")}function x(t,L,e,h,u,P){var o=_[h]||_.public_sample,W=l[e]||7200,y=c(L,0,W),ut=W>0?y/W:1;R(t,o);var nt=G(o);t.runtimeBrakeClamps.setAttribute("opacity","0"),t.compileLockOverlay.setAttribute("opacity","0"),t.publicPassStamp.setAttribute("opacity","0"),t.hiddenSealBulkhead.setAttribute("opacity","0"),t.scannerBeam.setAttribute("opacity","0"),t.scannerProbe.setAttribute("transform","translate(0, 0)"),t.scannerTipLamp.setAttribute("fill","#182220"),t.energyConduit.setAttribute("opacity","0.18"),t.energyConduit.setAttribute("stroke","#8ee6cd"),t.diverterGate.setAttribute("transform","translate(662, 259) rotate(0)"),t.stageProgressFill.setAttribute("width",(ut*180).toFixed(1)),t.outputDiffTag.textContent="EXPECT: "+o.expected,t.outputDiffTag.setAttribute("fill","#8ee6cd"),t.outputValueText.setAttribute("fill","#182220");for(var q=0;q<3;q++)t.capsules[q].frame.setAttribute("stroke","#9d7948"),t.capsules[q].badge.textContent="待检",t.capsules[q].badge.setAttribute("fill","#8ee6cd"),t.capsules[q].dockGhost.setAttribute("opacity","0"),t.capsules[q].queueHint.setAttribute("opacity","1");if(e==="demo_guide"?(t.simModeDot&&(t.simModeDot.style.background="#8ee6cd"),t.simModeText&&(t.simModeText.textContent="教学预览模式 · 模拟样例数据（非真实判题报告）"),t.headerDataKind.textContent="PREVIEW SIMULATION · "+o.label):(t.simModeDot&&(t.simModeDot.style.background="#edcc83"),t.simModeText&&(t.simModeText.textContent="状态预览模拟 · 判题态可视化演示（非实时判题报告）"),t.headerDataKind.textContent="STATE PREVIEW · "+e.toUpperCase()),e==="demo_guide"){t.headerStateLamp.setAttribute("fill","#8ee6cd"),t.headerStateTitle.textContent="教学引导 · 结构体数组能源筛选",t.headerStateSub.textContent="逐项扫描属于教学示意，保持 id 与 energy 绑定且不排序";var V=[{start:1200,scan:1700,decide:2250,end:2950},{start:2950,scan:3420,decide:3920,end:4550},{start:4550,scan:5020,decide:5520,end:6200}],k=-90,U="--",A="id: --",O="off",j=0,st=0,yt=0,Ct=.18,ct=0,lt=[];y>=1200&&y<=6200?ct=(y-1200)/1e3*165:y<1200?ct=E(y/1200)*35:ct=5e3/1e3*165,pt(t,ct);for(var v=0;v<3;v++){var ot=o.crews[v],Q=V[v],K=nt[v],gt=n.dock[v];if(y<1200){var At=rt(y,v*240,v*240+520),Gt=r(At),Ot=g(-240,gt.x,Gt);s(t,v,Ot,gt.y,1,c(At*1.6,0,1))}else if(y<Q.start)s(t,v,gt.x,gt.y,1,1);else if(y<Q.scan){var Et=i(rt(y,Q.start,Q.scan)),Ht=g(gt.x,n.scan.x,Et),Vt=g(gt.y,n.scan.y,Et),jt=g(1,n.scan.s,Et);s(t,v,Ht,Vt,jt,1),t.capsules[v].dockGhost.setAttribute("opacity","0.85"),t.capsules[v].badge.textContent="传输中",t.capsules[v].frame.setAttribute("stroke","#edcc83")}else if(y<Q.decide){var X=rt(y,Q.scan,Q.decide);s(t,v,n.scan.x,n.scan.y,n.scan.s,1),t.capsules[v].dockGhost.setAttribute("opacity","0.85"),t.capsules[v].badge.textContent="扫描中",t.capsules[v].frame.setAttribute("stroke","#8ee6cd"),X<.25?st=g(0,18,E(X/.25)):X<.85?(st=18,yt=.82,Ct=.95,t.scannerTipLamp.setAttribute("fill","#8ee6cd")):(st=g(18,0,i((X-.85)/.15)),yt=g(.82,0,(X-.85)/.15),Ct=.55);var Y=r(c((X-.12)/.45,0,1));k=g(-90,B(ot.energy),Y),U=String(ot.energy),A="id: "+ot.id,X>.42&&(O=K.qualified?"pass":"standby",j=K.qualified?g(0,-10,E((X-.42)/.3)):g(0,34,E((X-.42)/.3)))}else if(y<Q.end){var H=rt(y,Q.decide,Q.end);t.capsules[v].dockGhost.setAttribute("opacity","0.85"),k=B(ot.energy),U=String(ot.energy),A="id: "+ot.id,O=K.qualified?"pass":"standby",j=K.qualified?-10:34;var et=n.divert,bt=K.pos,St,mt,kt;if(H<.35){var F=i(H/.35);St=g(n.scan.x,et.x,F),mt=g(n.scan.y,et.y,F),kt=g(n.scan.s,et.s,F)}else{var Ut=i((H-.35)/.65);St=g(et.x,bt.x,Ut),mt=g(et.y,bt.y,Ut),kt=g(et.s,bt.s,Ut)}s(t,v,St,mt,kt,1),K.qualified?(t.capsules[v].badge.textContent="合格入队",t.capsules[v].badge.setAttribute("fill","#b9f6a1"),t.capsules[v].frame.setAttribute("stroke","#b9f6a1"),H>.72&&(lt.push(ot.id),t.capsules[K.slotIdx].queueHint.setAttribute("opacity","0"))):(t.capsules[v].badge.textContent="待命保留",t.capsules[v].badge.setAttribute("fill","#fb9873"),t.capsules[v].frame.setAttribute("stroke","#fb9873"))}else s(t,v,K.pos.x,K.pos.y,K.pos.s,1),t.capsules[v].dockGhost.setAttribute("opacity","0.85"),K.qualified?(lt.push(ot.id),t.capsules[v].badge.textContent="已入列",t.capsules[v].badge.setAttribute("fill","#b9f6a1"),t.capsules[v].frame.setAttribute("stroke","#b9f6a1"),t.capsules[K.slotIdx].queueHint.setAttribute("opacity","0")):(t.capsules[v].badge.textContent="待命保留",t.capsules[v].badge.setAttribute("fill","#fb9873"),t.capsules[v].frame.setAttribute("stroke","#fb9873"))}if(y>=6200){var it=rt(y,6200,7200),Dt=it<.25?1:it<.55?2:3;Z(t,Dt,"#b9f6a1","验收通过 · 准予出航"),M(t,!1,"解除锁定","#b9f6a1"),j=g(j,0,E(it)),k=0,U="≥5",A="完成验收",O="pass"}else Z(t,0,"#b9f6a1","筛选执行中 · 调度锁定"),M(t,!0,"调度锁定","#edcc83");if(y<6200?t.outputValueText.textContent=lt.length>0?lt.join(" "):"--":t.outputValueText.textContent=lt.length>0?lt.join(" "):"NO",t.compReadVal.textContent=U,t.compReadId.textContent=A,t.compNeedle.setAttribute("transform","rotate("+k.toFixed(2)+")"),t.scannerProbe.setAttribute("transform","translate(0, "+st.toFixed(2)+")"),t.scannerBeam.setAttribute("opacity",yt.toFixed(3)),t.energyConduit.setAttribute("opacity",Ct.toFixed(3)),t.diverterGate.setAttribute("transform","translate(662, 259) rotate("+j.toFixed(2)+")"),b(t,O),y<1200)t.phaseTagText.textContent="阶段 1 · 预热",t.captionMainText.textContent="调度港预热：三个结构体档案依次进入待检阵列，能源筛选装置启动。";else if(y<2950){var Mt=o.crews[0];t.phaseTagText.textContent="阶段 2 · 扫描 #0",t.captionMainText.textContent=Mt.energy>=5?"扫描舰员 "+Mt.id+"：读取 energy="+Mt.energy+"（满足 ≥5，等于5亦合格），合格分流门开启并登记入队。":"扫描舰员 "+Mt.id+"：读取 energy="+Mt.energy+"（低于5），分流至待命泊位保留，不入输出队列。"}else if(y<4550){var vt=o.crews[1];t.phaseTagText.textContent="阶段 3 · 扫描 #1",t.captionMainText.textContent=vt.energy>=5?"扫描舰员 "+vt.id+"：读取 energy="+vt.energy+"（满足 ≥5），按原输入顺序登记入队。":"扫描舰员 "+vt.id+"：读取 energy="+vt.energy+"（低于阈值5），进入待命泊位完整保留，不销毁。"}else if(y<6200){var Ft=o.crews[2];t.phaseTagText.textContent="阶段 4 · 扫描 #2",t.captionMainText.textContent=Ft.energy>=5?"扫描舰员 "+Ft.id+"：读取 energy="+Ft.energy+"（满足 ≥5），排列于前方合格舰员之后。":"扫描舰员 "+Ft.id+"：读取 energy="+Ft.energy+"（低于5），分流至待命泊位保留。"}else t.phaseTagText.textContent="阶段 5 · 验收",t.captionMainText.textContent="出航验收：输出装置锁定为「"+o.expected+"」，调度设备解除锁定，出航指示灯依次点亮。";return}if(e==="idle_fault"){var Yt=.55+.45*Math.sin(y/3200*Math.PI*4);t.headerStateLamp.setAttribute("fill","#fb9873"),t.headerStateTitle.textContent="待机故障态 · 舰队调度港停机",t.headerStateSub.textContent="待检档案尚未完成能源筛选，请编写并提交筛选程序",M(t,!0,"停机待命","#fb9873");for(var Pt=0;Pt<3;Pt++)s(t,Pt,n.dock[Pt].x,n.dock[Pt].y,1,.86),t.capsules[Pt].badge.textContent="未筛选",t.capsules[Pt].badge.setAttribute("fill","#b7ae98");pt(t,0),t.compReadVal.textContent="--",t.compReadId.textContent="OFFLINE",t.compNeedle.setAttribute("transform","rotate(-90)"),t.outputValueText.textContent="--",b(t,"off"),Z(t,Yt>.65?1:0,"#fb9873","调度港停机 · 等待代码接入"),t.phaseTagText.textContent="停机待检",t.captionMainText.textContent="舰队调度港处于停机状态：左侧待检档案尚未筛选，出航任务队列为空。";return}if(e==="compile_error"){var dt=rt(y,0,1150),wt=dt<.35?Math.sin(dt*Math.PI*10)*(1-dt/.35)*4:0;t.headerStateLamp.setAttribute("fill","#fb9873"),t.headerStateTitle.textContent="编译错误 · 冷态拒签",t.headerStateSub.textContent="程序未能通过编译校验，筛选机械站保持冷态锁定",M(t,!0,"编译拒签","#fb9873");for(var J=0;J<3;J++)s(t,J,n.dock[J].x,n.dock[J].y,1,.72),t.capsules[J].badge.textContent="已锁定",t.capsules[J].badge.setAttribute("fill","#fb9873"),t.capsules[J].frame.setAttribute("stroke","#635943");pt(t,0),t.compReadVal.textContent="ERR",t.compReadId.textContent="LOCKED",t.compNeedle.setAttribute("transform","rotate(-90)"),t.outputValueText.textContent="COMPILE ERR",t.outputValueText.setAttribute("fill","#8c2f1b"),b(t,"warn"),Z(t,3,"#fb9873","冷态拒签 · 禁止启动"),t.compileLockOverlay.setAttribute("opacity",c(E(dt/.45),0,1).toFixed(3)),t.compileLockOverlay.setAttribute("transform","translate("+wt.toFixed(2)+", 0)"),t.phaseTagText.textContent="编译拒签",t.captionMainText.textContent="冷态拒签（1.15s）：源码编译未通过，机械筛选装置保持锁定，未执行任何档案传输。";return}if(e==="runtime_error"){var ht=1350,$=E(rt(y,0,ht)),D=y>=ht,_t=rt(y,ht,1750),qt=D?Math.sin(_t*Math.PI*4)*(1-_t)*5:0;t.headerStateLamp.setAttribute("fill","#fb9873"),t.headerStateTitle.textContent="运行异常 · 传输中途抱闸",t.headerStateSub.textContent="机械导轨触发紧急制动（仅作运行中断示意，不虚构具体出错位置）",M(t,!0,"紧急抱闸","#fb9873");var Kt=g(n.dock[0].x,386,$)+qt,Zt=g(n.dock[0].y,n.scan.y,$),Qt=g(1,.8,$);s(t,0,Kt,Zt,Qt,1),t.capsules[0].dockGhost.setAttribute("opacity",$>.15?"0.8":"0"),t.capsules[0].badge.textContent=D?"抱闸停机":"传输中",t.capsules[0].badge.setAttribute("fill","#fb9873"),t.capsules[0].frame.setAttribute("stroke","#fb9873"),s(t,1,n.dock[1].x,n.dock[1].y,1,.9),s(t,2,n.dock[2].x,n.dock[2].y,1,.9),pt(t,$*180),t.compReadVal.textContent=D?"HALT":"--",t.compReadId.textContent=D?"BRAKED":"id: --",t.compNeedle.setAttribute("transform","rotate("+(-90+$*45).toFixed(1)+")"),t.outputValueText.textContent=D?"RUNTIME HALT":"--",t.outputValueText.setAttribute("fill",D?"#8c2f1b":"#182220"),t.runtimeBrakeClamps.setAttribute("opacity",D?E(_t).toFixed(3):"0"),b(t,D?"warn":"off"),Z(t,D?2:0,"#fb9873",D?"导轨抱闸 · 运行中止":"传输启动中..."),t.phaseTagText.textContent=D?"运行抱闸":"传输启动",t.captionMainText.textContent=D?"运行异常抱闸：档案传输中途紧急制动。动画不虚构具体代码出错行，请检查数组越界或输入读取。":"档案开始沿传输导轨前进，调度港监测运行状态。";return}if(e==="public_mismatch_1"||e==="public_mismatch_2"){var Wt=e==="public_mismatch_1",It=i(rt(y,0,1400));t.headerStateLamp.setAttribute("fill","#fb9873"),t.headerStateTitle.textContent=Wt?"公开输出差异 #1 · 筛选结果不一致":"公开输出差异 #2 · 输出顺序/内容不一致",t.headerStateSub.textContent="仅展示公开输出比对差异，不得仅凭输出差异断定具体源码错误",M(t,!0,"核验未通过","#fb9873");for(var I=0;I<3;I++){var ft=nt[I].pos;if(Wt&&I===0&&o.crews[0].energy===5)ft=n.standby[2],t.capsules[I].badge.textContent="结果差异",t.capsules[I].badge.setAttribute("fill","#fb9873"),t.capsules[I].frame.setAttribute("stroke","#fb9873");else if(!Wt&&nt[I].qualified){var at=nt[I].slotIdx===0?1:nt[I].slotIdx===1?0:nt[I].slotIdx;ft=n.queue[at],t.capsules[I].badge.textContent="顺序差异",t.capsules[I].badge.setAttribute("fill","#fb9873"),t.capsules[I].frame.setAttribute("stroke","#fb9873"),t.capsules[at].queueHint.setAttribute("opacity","0")}else nt[I].qualified?(t.capsules[I].badge.textContent="已入列",t.capsules[I].frame.setAttribute("stroke","#edcc83"),t.capsules[nt[I].slotIdx].queueHint.setAttribute("opacity","0")):(t.capsules[I].badge.textContent="待命保留",t.capsules[I].badge.setAttribute("fill","#fb9873"));var tt=g(n.dock[I].x,ft.x,It),zt=g(n.dock[I].y,ft.y,It),Rt=g(1,ft.s,It);s(t,I,tt,zt,Rt,1),t.capsules[I].dockGhost.setAttribute("opacity",It>.2?"0.8":"0")}pt(t,It*210),t.compReadVal.textContent="DIFF",t.compReadId.textContent="CHECK",t.compNeedle.setAttribute("transform","rotate(0)"),t.outputDiffTag.textContent="EXPECT: "+o.expected,t.outputDiffTag.setAttribute("fill","#fb9873"),t.outputValueText.textContent=Wt?o.mismatch1Out:o.mismatch2Out,t.outputValueText.setAttribute("fill","#8c2f1b"),b(t,"warn"),Z(t,1,"#fb9873","输出存在差异 · 保持锁定"),t.phaseTagText.textContent=Wt?"差异示意 #1":"差异示意 #2",t.captionMainText.textContent=Wt?o.mismatch1Desc:o.mismatch2Desc;return}if(e==="hidden_fail"){var Nt=E(rt(y,0,850));t.headerStateLamp.setAttribute("fill","#fb9873"),t.headerStateTitle.textContent="隐藏测试未通过 · 密封隔板已闭合",t.headerStateSub.textContent="公开首例通过；右侧隐藏区完全不透明密封，仅显示 passed / total",M(t,!0,"密封告警","#fb9873");for(var S=0;S<3;S++){var xt=nt[S];xt.qualified?(s(t,S,370+xt.slotIdx*170,234,.62,1),t.capsules[S].badge.textContent="公开通过",t.capsules[S].badge.setAttribute("fill","#b9f6a1"),t.capsules[S].frame.setAttribute("stroke","#b9f6a1")):(s(t,S,n.dock[S].x,n.dock[S].y,1,.85),t.capsules[S].badge.textContent="公开待命",t.capsules[S].badge.setAttribute("fill","#edcc83"))}pt(t,0),t.compReadVal.textContent="OK",t.compReadId.textContent="PUBLIC #1",t.compNeedle.setAttribute("transform","rotate(0)"),b(t,"pass"),t.publicPassStamp.setAttribute("opacity","1");var Xt=g(-260,68,Nt);t.hiddenSealBulkhead.setAttribute("opacity","1"),t.hiddenSealBulkhead.setAttribute("transform","translate(814, "+Xt.toFixed(2)+")"),t.hiddenRatioText.textContent=u+" / "+P,t.phaseTagText.textContent="隐藏密封态",t.captionMainText.textContent="公开首例通过，但隐藏测试未全部通过（"+u+" / "+P+"）。右侧密封隔板已完全闭合，不透出隐藏用例。";return}if(e==="passed"){var w=E(rt(y,0,1200));t.headerStateLamp.setAttribute("fill","#b9f6a1"),t.headerStateTitle.textContent="验收通过 · 天穹舰队调度港恢复运行",t.headerStateSub.textContent="公开输出核验一致，舰员任务队列锁定并按原序出航",M(t,!1,"准予出航","#b9f6a1");for(var d=0;d<3;d++){var f=nt[d],a=g(n.dock[d].x,f.pos.x,w),m=g(n.dock[d].y,f.pos.y,w),C=g(1,f.pos.s,w);s(t,d,a,m,C,1),t.capsules[d].dockGhost.setAttribute("opacity",w>.2?"0.85":"0"),f.qualified?(t.capsules[d].badge.textContent="锁定出航",t.capsules[d].badge.setAttribute("fill","#b9f6a1"),t.capsules[d].frame.setAttribute("stroke","#b9f6a1"),t.capsules[f.slotIdx].queueHint.setAttribute("opacity","0")):(t.capsules[d].badge.textContent="待命保留",t.capsules[d].badge.setAttribute("fill","#edcc83"),t.capsules[d].frame.setAttribute("stroke","#9d7948"))}pt(t,w*260),t.compReadVal.textContent="PASS",t.compReadId.textContent="VERIFIED",t.compNeedle.setAttribute("transform","rotate(38)"),t.outputDiffTag.textContent="VERIFIED: "+o.expected,t.outputDiffTag.setAttribute("fill","#b9f6a1"),t.outputValueText.textContent=o.expected,b(t,"pass"),Z(t,3,"#b9f6a1","队列已锁定 · 调度港正常运行"),t.phaseTagText.textContent="出航验收通过",t.captionMainText.textContent="验收通过：输出「"+o.expected+"」核对无误，合格舰员队列按原序锁定，天穹调度港恢复出航调度。"}}const z=Lt();return{duration(t){return(l[t]||7200)/1e3},draw(t,L,e,h){const u=L==="demo_guide"&&h&&_[h]?h:"public_sample",P=e&&Number.isFinite(e.passed)?e.passed:1,o=e&&Number.isFinite(e.total)&&e.total>0?e.total:8;x(z,Math.max(0,t)*1e3,L,u,P,o)}}}function ae(p){const _=(e,h,u)=>e<h?h:e>u?u:e,l=(e,h,u)=>e+(h-e)*u,n=(e,h,u)=>h===e?1:_((u-e)/(h-e),0,1),c=e=>1-Math.pow(1-_(e,0,1),3),g=e=>{const h=_(e,0,1);return h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2},E=e=>{const h=_(e,0,1),u=1.35;return 1+(u+1)*Math.pow(h-1,3)+u*Math.pow(h-1,2)},i=e=>p.getElementById(e),r={stageContainer:i("stageContainer"),obscuredVeil:i("obscuredVeil"),playbackBadge:i("playbackBadge"),scrubber:i("scrubber"),timeReadout:i("timeReadout"),btnPlayPause:i("btnPlayPause"),btnStepBack:i("btnStepBack"),btnStepFwd:i("btnStepFwd"),btnReplay:i("btnReplay"),btnEnd:i("btnEnd"),btnObscured:i("btnObscured"),telState:i("telState"),telRaf:i("telRaf"),telSpeed:i("telSpeed"),telVis:i("telVis"),telIo:i("telIo"),telObs:i("telObs"),skySearchlights:i("sky-searchlights"),broadcastFrame:i("broadcast-frame"),broadcastLedL:i("broadcast-led-l"),broadcastLedR:i("broadcast-led-r"),broadcastActTag:i("broadcast-act-tag"),broadcastText:i("broadcast-text"),hlamps:[0,1,2,3,4].map(e=>i("hlamp-"+e)),hlampGlows:[0,1,2,3,4].map(e=>i("hlamp-glow-"+e)),relayKnife:i("relay-knife"),relayLed:i("relay-led"),hostModeBg:i("host-mode-bg"),hostModeText:i("host-mode-text"),cmpEnBg:i("cmp-en-bg"),cmpEnBeam:i("cmp-en-beam"),cmpEnLed:i("cmp-en-led"),cmpEnReadout:i("cmp-en-readout"),cmpIdBg:i("cmp-id-bg"),cmpIdBeam:i("cmp-id-beam"),cmpIdLed:i("cmp-id-led"),cmpIdReadout:i("cmp-id-readout"),rail0Core:i("rail-0-core"),rail1Core:i("rail-1-core"),rail2Core:i("rail-2-core"),dispatchTurntable:i("dispatch-turntable"),tieGroupBracket:i("tie-group-bracket"),driveGearA:i("drive-gear-a"),driveGearB:i("drive-gear-b"),stepLed:i("step-led"),stepTitle:i("step-title"),stepSub:i("step-sub"),pubOrderLine:i("pub-order-line"),pubLamp:i("pub-lamp"),pubLampHalo:i("pub-lamp-halo"),pubLampLabel:i("pub-lamp-label"),berthBgs:[0,1,2].map(e=>i("berth-bg-"+e)),clamps:[0,1,2].map(e=>i("clamp-"+e)),clampLeds:[0,1,2].map(e=>i("clamp-led-"+e)),cmdBeaconHalo:i("cmd-beacon-halo"),cmdBeacon:i("cmd-beacon"),cmdRadar:i("cmd-radar"),cmdBridgeWin:i("cmd-bridge-win"),towerPipes:[0,1,2].map(e=>i("tower-pipe-"+e)),acceptCardBg:i("accept-card-bg"),acceptHalo:i("accept-halo"),acceptLed:i("accept-led"),acceptTitle:i("accept-title"),acceptLine1:i("accept-line1"),ship10:i("ship-10"),ship10Halo:i("ship-10-halo"),thruster10:i("thruster-10"),ship8:i("ship-8"),ship8Halo:i("ship-8-halo"),thruster8:i("thruster-8"),ship9:i("ship-9"),ship9Halo:i("ship-9-halo"),thruster9:i("thruster-9"),switchBrake:i("switch-brake"),brakeSparks:i("brake-sparks"),compileLockOverlay:i("compile-lock-overlay"),compileBoltBar:i("compile-bolt-bar"),runtimeBrakeOverlay:i("runtime-brake-overlay"),hiddenSealShutter:i("hidden-seal-shutter"),sealedCountText:i("sealed-count-text"),benchRightNote:i("bench-right-note")},rt=new Map;function B(e,h){e&&rt.get(e)!==h&&(rt.set(e,h),e.textContent=h)}const Lt=new Map;function s(e,h,u){if(!e)return;const P=e.id+"|"+h;Lt.get(P)!==u&&(Lt.set(P,u),e.setAttribute(h,u))}const R=158,G=[172,252,332],b=524,Z=264,pt=334,M=886,x=[194,266,338],z={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.8,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},boss_clear:{duration:9.4,loop:!1}};let t={passed:1,total:8};function L(e,h){const P=(z[e]||z.demo_guide).duration,o=_(h,0,P);let W=R,y=G[0],ut=0,nt=0,q=R,V=G[1],k=0,U=0,A=R,O=G[2],j=0,st=0,yt=-38,Ct="#2c3a34",ct=0,lt=0,v="#635943",ot=0,Q="#2c3a34",K="e: 待比较",gt="#635943",At=0,Gt="#2c3a34",Ot="id: 待比较",Et=0,Ht="#635943",Vt="#635943",jt="#635943",X="#2c3a34",Y="双关键字调度待命",H="energy 降序优先 · 同分按 id 升序编组",et="期望: (9,7) → (8,5) → (10,5)",bt="#2a3832",St="url(#haloGreen)",mt=0,kt="待检";const F=["#635943","#635943","#635943"],Ut=[0,0,0],it=["#5a3428","#5a3428","#5a3428"];let Dt="#4a5a54",Mt=0,vt=0,Ft="#22352e";const Yt=[.12,.12,.12];let Pt=0,dt="#635943",wt="#2a3832",J="url(#haloGreen)",ht=0,$="指挥港待检",D="期望: 9 7 | 8 5 | 10 5",_t=-286,qt=0,Kt=-40,Zt=0,Qt=0,Wt=0,It="待检状态",I="#8ee6cd",ft="#635943",at="A7 BOSS",tt="天穹舰队中央指挥港 · 双关键字调度待命",zt="#9d7948",Rt="#2c3a34",Nt="STAGE III · 舰队编组与中央指挥塔 (Boss 三幕)";const S=[0,0,0,0,0];if(e==="idle_fault"){const w=.5+.5*Math.sin(o/P*Math.PI*2);It="待检 · 编组混乱",I="#fb9873",ft="#945640",Nt="STAGE III · 天穹指挥港待排序";const d=Math.sin(o/P*Math.PI*2)*2;y=G[0]+d,V=G[1]-d*.8,O=G[2]+d*.6,yt=-34+Math.sin(o/P*Math.PI*2)*2.5,Ct=w>.5?"#fb9873":"#5a3428",Dt=w>.55?"#fb9873":"#5a3428",at="STANDBY",tt="三舰处于原始停泊序 · 等待双关键字排序调度",zt="#8a523e",Rt=w>.5?"#fb9873":"#5a3428",bt="#4a332b",kt="待检",dt="#7d5342",wt="#fb9873",J="url(#haloRust)",ht=.2+.24*w,$="舰队未排序 · 指挥塔待命",D="原始序: (10,5) (8,5) (9,7)",S[2]=1.2+.25*w}else if(e==="demo_guide"){It="教学示意 · 非实测",I="#8ee6cd",ft="#8ee6cd",Nt="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const w=c(n(0,.7,o));for(let d=0;d<5;d++)S[d]=_(n(.06*d,.06*d+.26,o),0,.68);if(yt=l(-38,16,E(n(.05,.42,o))),Ct=w>.45?"#8ee6cd":"#edcc83",at="教学示意",zt="#8ee6cd",Rt="#8ee6cd",o<.7)tt="教学示意：接收 3 艘舰员结构体，准备双关键字排序",X="#8ee6cd",Y="阶段 1：接入原始舰队 (10,5) (8,5) (9,7)",H="整艘舰艇对应一个 struct Crew，id 与 energy 不拆离";else if(o<3.6){const d=o-.7;if(v="#b9f6a1",Q="#b9f6a1",ot=l(0,-14,E(n(.15,.75,d))),K="7 > 5 → 舰 9 领衔",Ht="#b9f6a1",ct=n(.7,3.6,o)*180,d<1.15){const a=g(d/1.15);A=l(R,460,a),O=l(G[2],x[0],a),j=.85}else{const a=c(n(1.15,1.45,d));A=l(460,M,a),O=x[0],j=.72,F[0]="#b9f6a1",it[0]="#b9f6a1"}const f=g(n(.75,1.95,d));W=l(R,b,f),y=l(G[0],Z,f),q=l(R,b,f),V=l(G[1],pt,f),Et=c(n(1.95,2.13,d)),Et>.2&&(ut=.55*Et,k=.55*Et),tt="教学示意：第一优先按 energy 降序，能源 7 舰艇 9 进入第 1 席",X="#b9f6a1",Y="第一优先：能源 7 > 5 → 舰艇 9 直入第 1 席",H="舰艇 10 与舰艇 8 同为能源 5，进入同分比较区"}else if(o<6.8){const d=o-3.6;if(A=M,O=x[0],j=.45,F[0]="#b9f6a1",it[0]="#b9f6a1",v="#b9f6a1",Q="#b9f6a1",ot=-14,K="e 降序完成",gt="#8ee6cd",Gt="#8ee6cd",At=l(0,14,E(n(.15,.8,d))),Ot="id: 8 < 10 → 舰 8 优先",Et=d<1.35?1:l(1,0,n(1.35,1.85,d)),Vt="#8ee6cd",jt="#edcc83",ct=180+n(3.6,6.8,o)*180,d<1.55){const f=g(n(.65,1.55,d));lt=f*180,q=b+Math.sin(f*Math.PI)*28,V=l(pt,x[1],f),W=b-Math.sin(f*Math.PI)*28,y=l(Z,x[2],f),k=.85,ut=.65}else{lt=180;const f=c(n(1.6,1.9,d)),a=c(n(2,2.3,d));q=l(b,M,f),V=x[1],W=l(b,M,a),y=x[2],f>.7&&(F[1]="#8ee6cd",it[1]="#8ee6cd"),a>.7&&(F[2]="#edcc83",it[2]="#edcc83")}tt="教学示意：同能源按 id 升序 (8 < 10)，舰艇 8 进第 2 席、舰艇 10 进第 3 席",X="#8ee6cd",Y="第二优先：energy 同为 5，id 8 < 10 优先编组",H="整个 struct Crew 舰体同步就位，不限定排序算法"}else{const d=o-6.8;A=M,O=x[0],j=.6,q=M,V=x[1],k=.55,W=M,y=x[2],ut=.5,F[0]="#8ee6cd",F[1]="#8ee6cd",F[2]="#8ee6cd",it[0]="#8ee6cd",it[1]="#8ee6cd",it[2]="#8ee6cd",Q="#8ee6cd",K="e 降序 ✓",ot=-14,Gt="#8ee6cd",Ot="id 升序 ✓",At=14,Ht="#8ee6cd",Vt="#8ee6cd",jt="#8ee6cd",lt=180,ct=360;const f=c(n(.15,1.25,d));for(let a=0;a<5;a++)S[a]=l(.68,.92,f);for(let a=0;a<3;a++)Yt[a]=l(.12,.72,f);Dt="#8ee6cd",vt=d*35,bt="#8ee6cd",St="url(#haloSea)",mt=.72*f,kt="示意通过",tt="教学示意完成：最终编组 (9,7) → (8,5) → (10,5) · 不代表玩家实际执行轨迹",X="#8ee6cd",Y="教学示意完成 · 编组顺序确认",H="示意图不冒充实际排序轨迹 · 不发放正式奖励",dt="#8ee6cd",wt="#8ee6cd",J="url(#haloSea)",ht=.65*f,$="教学示意完成",D="9 7 | 8 5 | 10 5 (非实测)"}}else if(e==="compile_error"){It="冷态锁止 · 编译失败",I="#fb9873",ft="#fb9873",Nt="STAGE III · 编译未通过（冷态锁定）";const w=n(0,.22,o),d=n(.22,.45,o),f=o>.2&&o<.42?Math.sin((o-.2)*68)*(1-(o-.2)/.22)*3:0;if(yt=-38+c(w)*9-c(d)*9+f,Ct="#5e3328",qt=_(n(.22,.4,o),0,1),Kt=l(-40,0,E(n(.26,.78,o))),at="REJECTED",tt="冷态拒签：编译未通过，舰队调度平台保持冷态",zt="#fb9873",Rt="#fb9873",X="#fb9873",Y="编译失败 · 调度未启动",o>=.72){const a=c(n(.72,1.15,o));S[2]=1.85*a,bt="#fb9873",St="url(#haloRust)",mt=.65*a,kt="拒签",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.68*a,$="冷态锁止 · 编译失败",D="请修正语法与结构体比较代码"}}else if(e==="runtime_error"){It="运行抱闸 · 中途冻结",I="#fb9873",ft="#fb9873",Nt="STAGE III · 运行时机械抱闸";const w=c(n(0,.6,o));for(let d=0;d<5;d++)S[d]=o<1.75?.55*w:.12;if(yt=o<1.75?l(-38,16,w):l(16,-24,c(n(1.75,2.15,o))),Ct=o<1.75?"#8ee6cd":"#fb9873",o>=.6&&o<1.75){const d=g((o-.6)/1.15);W=l(R,446,d),y=l(G[0],216,d),q=l(R,476,d),V=l(G[1],266,d),A=l(R,446,d),O=l(G[2],316,d),ct=d*150,at="RUNNING",tt="舰队调度轨道运行中…"}else if(o>=1.75){const d=o-1.75,f=d<.3?Math.sin(d*48)*(1-d/.3)*3.8:0;W=446+f,y=216,q=476-f,V=266,A=446+f,O=316,ct=150,Qt=c(n(1.75,1.96,o)),Wt=o<2.38?_(1-(o-1.75)/.63,0,1):0,Zt=c(n(1.95,2.38,o)),S[1]=1.95,S[3]=1.95,at="BRAKE",tt="运行异常机械抱闸 · 调度中止，未定位具体原因",zt="#fb9873",Rt="#fb9873",X="#fb9873",Y="运行中断 · 调度抱闸冻结";const a=c(n(2,2.5,o));bt="#fb9873",St="url(#haloRust)",mt=.68*a,kt="中断",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.7*a,$="运行中断 · 机械抱闸",D="请检查循环边界与数组容量"}}else if(e==="public_mismatch_1"||e==="public_mismatch_2"){const w=e==="public_mismatch_1";It=w?"公开差异 · 同分序错":"公开差异 · 能源序错",I="#fb9873",ft="#fb9873",Nt="STAGE III · 公开输出差异（模拟预览）";const d=c(n(0,.7,o));for(let N=0;N<5;N++)S[N]=.5*d;yt=l(-38,16,d),Ct="#8ee6cd";const f=w?x[0]:x[2],a=x[1],m=w?x[2]:x[0],C=g(n(.7,2.25,o));if(A=l(R,M,C),O=l(G[2],f,C),W=l(R,M,C),y=l(G[0],a,C),q=l(R,M,C),V=l(G[1],m,C),ct=C*240,o<2.25)at="CHECK",tt="正在核验公开样例排序输出（离线模拟预览）…";else{const N=c(n(2.35,3.15,o));S[2]=1.95*N,S[4]=1.95*N,w?(F[0]="#b9f6a1",F[1]="#fb9873",F[2]="#fb9873",gt="#fb9873",Gt="#fb9873",Ot="id 序不符",et="模拟实测: (9,7) → (10,5) → (8,5)",tt="公开差异（模拟预览）：同能源 id 顺序不符 (10 在 8 前)",$="未通过 · 同能源序错",D="实测: 9 7 | 10 5 | 8 5"):(F[0]="#fb9873",F[1]="#fb9873",F[2]="#fb9873",v="#fb9873",Q="#fb9873",K="e 序不符",et="模拟实测: (8,5) → (10,5) → (9,7)",tt="公开差异（模拟预览）：能源优先级顺序不符 (能源 7 未居首)",$="未通过 · 能源序错",D="实测: 8 5 | 10 5 | 9 7"),at="DIFF",zt="#fb9873",Rt="#fb9873",X="#fb9873",Y=w?"公开输出差异：同能源编号顺序偏差":"公开输出差异：能源降序顺序偏差",H="仅反映公开输出差异，不断定具体排序算法",bt="#fb9873",St="url(#haloRust)",mt=.72*N,kt="差异",dt="#fb9873",wt="#fb9873",J="url(#haloRust)",ht=.72*N}}else if(e==="hidden_fail"){It="公开通过 · 隐藏密封",I="#edcc83",ft="#edcc83",Nt="STAGE III · 隐藏区已密封（离线模拟预览）";const w=c(n(0,1.35,o));for(let f=0;f<3;f++)S[f]=.85*w;yt=l(-38,16,c(n(0,.45,o))),Ct="#b9f6a1";const d=g(n(.25,1.32,o));if(A=l(R,M,d),O=l(G[2],x[0],d),q=l(R,M,d),V=l(G[1],x[1],d),W=l(R,M,d),y=l(G[0],x[2],d),ct=d*220,o>=1.3&&(et="实测: (9,7) → (8,5) → (10,5) ✓",bt="#b9f6a1",St="url(#haloGreen)",mt=.88,kt="公开通过",F[0]="#b9f6a1",F[1]="#b9f6a1",F[2]="#b9f6a1",dt="#b9f6a1",wt="#b9f6a1",J="url(#haloGreen)",ht=.6,$="公开首例通过 · 进入隐藏区",D="即将降下隐藏测例密封隔板"),at="SEALED",tt="公开首例通过 · 隐藏测例区已由不透明密封隔板封闭",zt="#edcc83",Rt="#edcc83",X="#b9f6a1",Y="公开首例通过 · 进入隐藏验收",H="隐藏边界（全同分/逆序/单元素）受密封保护",o>=1.75){const f=g(n(1.75,3.18,o)),a=o>3.18&&o<3.46?-Math.sin(n(3.18,3.46,o)*Math.PI)*4:0;_t=l(-286,0,f)+a,S[3]=1.9*c(n(2.95,3.7,o)),S[4]=1.9*c(n(3.1,3.85,o)),o>=3.18&&(X="#edcc83",Y="公开通过 · 隐藏测例未全过（密封）",H="隐藏细节不可见，请检查全同分与逆序边界")}}else if(e==="boss_clear"){It="BOSS 通关 · 三幕出航",I="#b9f6a1",ft="#b9f6a1",Nt="STAGE III · 全舰联合出航阵列";const w=c(n(0,.65,o));if(yt=l(-38,16,E(n(.05,.45,o))),Ct="#b9f6a1",o<3.1){if(at="第一幕 · ACT I",tt="舰队能源优先级确认。",zt="#8ee6cd",Rt="#b9f6a1",v="#b9f6a1",Q="#b9f6a1",ot=l(0,-14,E(n(.35,1,o))),K="energy: 7 > 5 ✓",Ht="#b9f6a1",ct=n(0,3.1,o)*180,o<1.6){const f=g(n(.45,1.6,o));A=l(R,500,f),O=l(G[2],x[0],f),j=.88}else{const f=c(n(1.6,1.9,o));A=l(500,M,f),O=x[0],j=.82,F[0]="#b9f6a1",it[0]="#b9f6a1"}const d=g(n(.85,2.25,o));W=l(R,b,d),y=l(G[0],Z,d),q=l(R,b,d),V=l(G[1],pt,d),Et=c(n(2.25,2.43,o)),S[0]=.85*w,S[1]=.85*c(n(1.4,2.4,o)),X="#b9f6a1",Y="第一幕：能源 7 旗舰 9 号就位第 1 席",H="能源 5 双舰进入同能源比较区",$="第一幕 · 能源优先确认",D="第 1 席锁定: (9, 7)"}else if(o<6.2){const d=o-3.1;if(at="第二幕 · ACT II",tt="双关键字排序完成。",zt="#edcc83",Rt="#edcc83",A=M,O=x[0],j=.65,F[0]="#b9f6a1",it[0]="#b9f6a1",v="#b9f6a1",Q="#b9f6a1",ot=-14,K="e 降序 ✓",gt="#b9f6a1",Gt="#b9f6a1",At=l(0,14,E(n(.15,.8,d))),Ot="id: 8 < 10 ✓",Et=d<1.2?1:l(1,0,n(1.2,1.65,d)),Ht="#b9f6a1",Vt="#8ee6cd",jt="#edcc83",ct=180+n(0,3.1,d)*180,d<1.45){const a=g(n(.45,1.45,d));lt=a*180,q=b+Math.sin(a*Math.PI)*28,V=l(pt,x[1],a),W=b-Math.sin(a*Math.PI)*28,y=l(Z,x[2],a),k=.88,ut=.72}else{lt=180;const a=c(n(1.5,1.8,d)),m=c(n(1.88,2.18,d));q=l(b,M,a),V=x[1],W=l(b,M,m),y=x[2],a>.7&&(F[1]="#b9f6a1",it[1]="#b9f6a1"),m>.7&&(F[2]="#b9f6a1",it[2]="#b9f6a1")}const f=c(n(2.15,2.85,d));et=o>=5.25?"验收: (9,7) → (8,5) → (10,5) ✓":"正在确认双关键字编组…",bt=o>=5.25?"#b9f6a1":"#8ee6cd",St="url(#haloGreen)",mt=.88*f,kt=o>=5.25?"通过":"核验中",S[0]=.9,S[1]=.9,S[2]=.9*c(n(.6,1.5,d)),S[3]=.9*f,vt=d*45,X="#b9f6a1",Y="第二幕：同能源 8 < 10 完成双关键字编组",H="三舰依次锁定第 1 / 2 / 3 停泊席位",dt="#8ee6cd",wt="#8ee6cd",J="url(#haloSea)",ht=.65*f,$="第二幕 · 排序编组完成",D="9 7 | 8 5 | 10 5 ✓"}else{const d=o-6.2;at="第三幕 · ACT III",tt="舰队编组完成，全舰出航。",zt="#b9f6a1",Rt="#b9f6a1",v="#b9f6a1",Q="#b9f6a1",ot=-14,K="e 降序 ✓",gt="#b9f6a1",Gt="#b9f6a1",At=14,Ot="id 升序 ✓",Ht="#b9f6a1",Vt="#b9f6a1",jt="#b9f6a1",lt=180,ct=360,F[0]="#b9f6a1",F[1]="#b9f6a1",F[2]="#b9f6a1",et="验收: (9,7) → (8,5) → (10,5) ✓",bt="#b9f6a1",St="url(#haloGreen)",mt=.94,kt="通过";for(let C=0;C<3;C++){const N=E(n(C*.22,.55+C*.22,d));Ut[C]=l(0,11,N),it[C]="#b9f6a1"}const f=c(n(.35,1.85,d));Dt="#b9f6a1",Mt=.92*f,vt=140+g(n(0,3.1,d))*220,Ft="#63a682";for(let C=0;C<3;C++)Yt[C]=l(.12,.96,c(n(.45+C*.28,1.15+C*.28,d)));Pt=l(0,.88,c(n(.9,2.3,d)));for(let C=0;C<5;C++)S[C]=l(.85,1,c(n(.5+C*.14,1.3+C*.14,d)));const a=g(n(1,2.85,d)),m=c(n(.85,1.65,d));A=l(M,M+34,a),O=x[0]-2*a,j=.92,st=m,q=l(M,M+18,a),V=x[1]-1*a,k=.82,U=m,W=l(M,M+6,a),y=x[2],ut=.72,nt=m,X="#b9f6a1",Y="第三幕：泊位解锁 · 指挥塔激活 · 全舰出航",H="天穹舰队按 (9,7) → (8,5) → (10,5) 联合起航",dt="#b9f6a1",wt="#b9f6a1",J="url(#haloGreen)",ht=.94,$="BOSS 通关 · 全舰出航",D="9 7 | 8 5 | 10 5 (全量通过)"}}s(r.skySearchlights,"opacity",Pt.toFixed(3)),s(r.broadcastFrame,"stroke",zt),s(r.broadcastLedL,"fill",Rt),s(r.broadcastLedR,"fill",Rt),B(r.broadcastActTag,at),B(r.broadcastText,tt);for(let w=0;w<5;w++){const d=S[w];if(d<=.01)s(r.hlamps[w],"fill","#2c3a34"),s(r.hlampGlows[w],"opacity","0");else if(d>1.01){const f=_(d-1,0,1);s(r.hlamps[w],"fill","#fb9873"),s(r.hlampGlows[w],"fill","url(#haloRust)"),s(r.hlampGlows[w],"opacity",(.68*f).toFixed(3))}else s(r.hlamps[w],"fill",d>.78?"#b9f6a1":"#8ee6cd"),s(r.hlampGlows[w],"fill","url(#haloGreen)"),s(r.hlampGlows[w],"opacity",(.82*d).toFixed(3))}s(r.relayKnife,"transform","rotate("+yt.toFixed(2)+")"),s(r.relayLed,"fill",Ct),B(r.hostModeText,It),s(r.hostModeText,"fill",I),s(r.hostModeBg,"stroke",ft),s(r.cmpEnBg,"stroke",v),s(r.cmpEnBeam,"transform","rotate("+ot.toFixed(2)+")"),s(r.cmpEnLed,"fill",Q),B(r.cmpEnReadout,K),s(r.cmpIdBg,"stroke",gt),s(r.cmpIdBeam,"transform","rotate("+At.toFixed(2)+")"),s(r.cmpIdLed,"fill",Gt),B(r.cmpIdReadout,Ot),s(r.rail0Core,"stroke",Ht),s(r.rail1Core,"stroke",Vt),s(r.rail2Core,"stroke",jt),s(r.dispatchTurntable,"transform","translate(524,266) rotate("+lt.toFixed(1)+")"),s(r.tieGroupBracket,"opacity",Et.toFixed(3)),s(r.driveGearA,"transform","translate(26,24) rotate("+ct.toFixed(1)+")"),s(r.driveGearB,"transform","translate(62,24) rotate("+(-ct*1.25).toFixed(1)+")"),s(r.stepLed,"fill",X),B(r.stepTitle,Y),B(r.stepSub,H),B(r.pubOrderLine,et),s(r.pubLamp,"fill",bt),s(r.pubLampHalo,"fill",St),s(r.pubLampHalo,"opacity",mt.toFixed(3)),B(r.pubLampLabel,kt);for(let w=0;w<3;w++)s(r.berthBgs[w],"stroke",F[w]),s(r.clamps[w],"transform","translate("+Ut[w].toFixed(2)+",0)"),s(r.clampLeds[w],"fill",it[w]),s(r.towerPipes[w],"opacity",Yt[w].toFixed(3));s(r.cmdBeacon,"fill",Dt),s(r.cmdBeaconHalo,"opacity",Mt.toFixed(3)),s(r.cmdRadar,"transform","rotate("+vt.toFixed(1)+")"),s(r.cmdBridgeWin,"fill",Ft),s(r.acceptCardBg,"stroke",dt),s(r.acceptLed,"fill",wt),s(r.acceptHalo,"fill",J),s(r.acceptHalo,"opacity",ht.toFixed(3)),B(r.acceptTitle,$),B(r.acceptLine1,D),s(r.ship10,"transform","translate("+W.toFixed(2)+","+y.toFixed(2)+")"),s(r.ship10Halo,"opacity",ut.toFixed(3)),s(r.thruster10,"opacity",nt.toFixed(3)),s(r.ship8,"transform","translate("+q.toFixed(2)+","+V.toFixed(2)+")"),s(r.ship8Halo,"opacity",k.toFixed(3)),s(r.thruster8,"opacity",U.toFixed(3)),s(r.ship9,"transform","translate("+A.toFixed(2)+","+O.toFixed(2)+")"),s(r.ship9Halo,"opacity",j.toFixed(3)),s(r.thruster9,"opacity",st.toFixed(3)),s(r.switchBrake,"opacity",Qt.toFixed(3)),s(r.brakeSparks,"opacity",Wt.toFixed(3)),s(r.compileLockOverlay,"opacity",qt.toFixed(3)),s(r.compileBoltBar,"transform","translate(0,"+Kt.toFixed(2)+")"),s(r.runtimeBrakeOverlay,"opacity",Zt.toFixed(3)),s(r.hiddenSealShutter,"transform","translate(0,"+_t.toFixed(2)+")");const xt=Number.isFinite(t.passed)?t.passed:1,Xt=Number.isFinite(t.total)?t.total:8;B(r.sealedCountText,xt+" / "+Xt),B(r.benchRightNote,Nt)}return{duration(e){return(z[e]||z.demo_guide).duration},draw(e,h,u){u&&(t.passed=Number.isFinite(u.passed)?u.passed:1,t.total=Number.isFinite(u.total)&&u.total>0?u.total:8),L(h,e)}}}const ce=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A7-01 浮空城中央舰员登记港结构体动画">
      <defs>
        <!-- Harbor Sky & Bulkhead Gradients -->
        <linearGradient id="harborSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132224"/>
          <stop offset="56%" stop-color="#1c2f2d"/>
          <stop offset="100%" stop-color="#243732"/>
        </linearGradient>

        <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1b2824"/>
          <stop offset="48%" stop-color="#151f1c"/>
          <stop offset="100%" stop-color="#0f1614"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283830"/>
          <stop offset="18%" stop-color="#202e28"/>
          <stop offset="85%" stop-color="#17221e"/>
          <stop offset="100%" stop-color="#111917"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0e1513"/>
          <stop offset="22%" stop-color="#141e1b"/>
          <stop offset="100%" stop-color="#1a2521"/>
        </linearGradient>

        <!-- Struct Container Hull Gradient -->
        <linearGradient id="structHullGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#293d34"/>
          <stop offset="35%" stop-color="#1d2d27"/>
          <stop offset="100%" stop-color="#131e1a"/>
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

        <!-- Ivory Plaque & Energy Fill -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
        </linearGradient>

        <linearGradient id="energyBarGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#5ea373"/>
          <stop offset="55%" stop-color="#8ee6cd"/>
          <stop offset="100%" stop-color="#b9f6a1"/>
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
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.76"/>
          <stop offset="48%" stop-color="#8ee6cd" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.74"/>
          <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.74"/>
          <stop offset="52%" stop-color="#fb9873" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.70"/>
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
        <clipPath id="harborBayClip">
          <rect x="34" y="10" width="1092" height="72" rx="6"/>
        </clipPath>
        <clipPath id="encapScrewClip">
          <rect x="382" y="130" width="380" height="8" rx="2"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="994" y="256" width="118" height="32" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="822" y="226" width="308" height="190" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: FLOATING CITY AIRSHIP HARBOR & MOORING BAY VISTA        -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#bgWallGrad)"/>

        <!-- Wide Harbor Observation Bay Window (y: 10..82) -->
        <rect x="34" y="10" width="1092" height="72" rx="6" fill="url(#harborSkyGrad)" stroke="#5b523e" stroke-width="2"/>
        <g clip-path="url(#harborBayClip)">
          <!-- Distant Cloud Bank & Floating Pier Deck -->
          <path d="M 34 72 Q 160 56 300 68 Q 480 54 660 68 Q 860 54 1126 66 L 1126 82 L 34 82 Z" fill="#152321" opacity="0.82"/>

          <!-- Left Mooring Tower & Gangway Bridge -->
          <g stroke="#5d5744" stroke-width="1.2">
            <rect x="78" y="24" width="26" height="58" fill="#1b2a26"/>
            <line x1="78" y1="38" x2="104" y2="38"/><line x1="78" y1="54" x2="104" y2="54"/>
            <path d="M 104 42 L 220 42 L 214 50 L 104 50 Z" fill="#23322c"/>
            <line x1="126" y1="42" x2="136" y2="50"/><line x1="154" y1="42" x2="164" y2="50"/>
            <line x1="182" y1="42" x2="192" y2="50"/>
            <circle id="pier-beacon-l" cx="91" cy="20" r="3.6" fill="#4a5a54" stroke="#edcc83" stroke-width="0.9"/>
          </g>

          <!-- MOORED FLOATING CITY AIRSHIP (Cruiser Silhouette in Central Harbor Bay) -->
          <g id="harbor-airship" transform="translate(560, 44)">
            <!-- Airship Hull Halo -->
            <ellipse id="airship-halo" cx="0" cy="0" rx="140" ry="26" fill="url(#haloGreen)" opacity="0"/>
            <!-- Main Brass-Ribbed Dirigible Envelope -->
            <path d="M -118 0 C -112 -20, -48 -24, 18 -23 C 76 -22, 114 -14, 126 0 C 114 14, 76 21, 18 21 C -48 22, -112 18, -118 0 Z"
                  fill="#21322c" stroke="#8b6f42" stroke-width="1.6"/>
            <!-- Brass Longitudinal Keel & Ribs -->
            <line x1="-112" y1="0" x2="122" y2="0" stroke="#9d7948" stroke-width="1.4" opacity="0.8"/>
            <path d="M -68 -19 Q -62 0 -68 19 M -20 -22 Q -14 0 -20 21 M 30 -22 Q 36 0 30 20 M 78 -17 Q 84 0 78 16"
                  fill="none" stroke="#635943" stroke-width="1" opacity="0.72"/>
            <!-- Tail Stabilizer Fins -->
            <polygon points="-118,-2 -142,-16 -134,-2" fill="#2a3d35" stroke="#8b6f42" stroke-width="1"/>
            <polygon points="-118,2 -142,15 -134,2" fill="#2a3d35" stroke="#8b6f42" stroke-width="1"/>
            <!-- Under-Hull Brass Gondola & Porthole Lights -->
            <rect x="-36" y="18" width="76" height="11" rx="4" fill="#182420" stroke="#9d7948" stroke-width="1.2"/>
            <circle id="ship-lamp-0" cx="-22" cy="23.5" r="2.2" fill="#465851"/>
            <circle id="ship-lamp-1" cx="-7" cy="23.5" r="2.2" fill="#465851"/>
            <circle id="ship-lamp-2" cx="8" cy="23.5" r="2.2" fill="#465851"/>
            <circle id="ship-lamp-3" cx="23" cy="23.5" r="2.2" fill="#465851"/>
            <!-- Bow Navigation Beacon -->
            <circle id="ship-bow-beacon" cx="126" cy="0" r="3.4" fill="#4a5a54" stroke="#edcc83" stroke-width="0.9"/>
            <!-- Hull Emblem -->
            <text x="4" y="-5" text-anchor="middle" fill="#edcc83" font-size="8.5" font-weight="700" letter-spacing="0.12em" class="svg-mono" opacity="0.82">CREW BERTH · 01</text>
          </g>

          <!-- Right Harbor Docking Pylon & Mooring Cables -->
          <g stroke="#5d5744" stroke-width="1.2">
            <rect x="980" y="22" width="28" height="60" fill="#1b2a26"/>
            <line x1="980" y1="38" x2="1008" y2="38"/><line x1="980" y1="54" x2="1008" y2="54"/>
            <path d="M 686 44 Q 832 54 980 34" fill="none" stroke="#6d6249" stroke-width="1" stroke-dasharray="3,2"/>
            <circle id="pier-beacon-r" cx="994" cy="18" r="3.6" fill="#4a5a54" stroke="#edcc83" stroke-width="0.9"/>
          </g>

          <!-- Observation Window Vertical Brass Mullions -->
          <g stroke="#464234" stroke-width="1.6" opacity="0.72">
            <line x1="252" y1="10" x2="252" y2="82"/>
            <line x1="874" y1="10" x2="874" y2="82"/>
          </g>
        </g>

        <!-- Overhead Harbor Beam & 5 Berth Signal Lamps (y: 74) -->
        <rect x="0" y="0" width="1160" height="8" fill="url(#steelV)"/>
        <rect x="0" y="80" width="1160" height="5" fill="url(#brassV)"/>
        <g id="harbor-lamps">
          <g transform="translate(150, 74)">
            <rect x="-34" y="-6.5" width="68" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-0" x="-26" y="-3" width="52" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-0" cx="0" cy="4" rx="46" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 74)">
            <rect x="-34" y="-6.5" width="68" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-1" x="-26" y="-3" width="52" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-1" cx="0" cy="4" rx="46" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 74)">
            <rect x="-34" y="-6.5" width="68" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-2" x="-26" y="-3" width="52" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-2" cx="0" cy="4" rx="46" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 74)">
            <rect x="-34" y="-6.5" width="68" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-3" x="-26" y="-3" width="52" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-3" cx="0" cy="4" rx="46" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 74)">
            <rect x="-34" y="-6.5" width="68" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-4" x="-26" y="-3" width="52" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-4" cx="0" cy="4" rx="46" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Inter-Cabinet Structural Pipes -->
        <rect x="330" y="368" width="20" height="12" fill="url(#steelV)"/>
        <rect x="794" y="368" width="20" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: LEFT ZONE — RAW CREW INFORMATION INTAKE (x: 22..330)    -->
      <!-- Two Loose Input Plaques: ID = 12, Energy = 8                     -->
      <!-- ================================================================ -->
      <g id="layer-left-intake">
        <rect x="22" y="88" width="308" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="29" y="95" width="294" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M22 108 L22 88 L42 88 L42 94 L28 94 L28 108 Z"/>
          <path d="M330 108 L330 88 L310 88 L310 94 L324 94 L324 108 Z"/>
          <path d="M22 402 L22 422 L42 422 L42 416 L28 416 L28 402 Z"/>
          <path d="M330 402 L330 422 L310 422 L310 416 L324 416 L324 402 Z"/>
        </g>

        <!-- Title Plaque -->
        <rect x="38" y="97" width="186" height="23" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="41" y="100" width="180" height="17" rx="2" fill="#182220"/>
        <text x="131" y="112.5" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans">原始舰员信息接收台</text>

        <rect x="230" y="98" width="84" height="21" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1"/>
        <text x="272" y="111.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">stdin: 12 8</text>

        <!-- Recessed Intake Bay -->
        <rect x="36" y="126" width="280" height="284" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.5"/>
        <text x="176" y="142" text-anchor="middle" fill="#9d7948" font-size="9.2" font-weight="700" class="svg-sans">离散输入铭牌（待封装入同一结构体）</text>

        <!-- RAW PLAQUE 1: Crew ID = 12 -->
        <g id="raw-plaque-id" transform="translate(50, 152)">
          <rect id="raw-id-halo" x="-3" y="-3" width="258" height="78" rx="8" fill="none" stroke="#8ee6cd" stroke-width="2.6" opacity="0"/>
          <rect x="0" y="0" width="252" height="72" rx="6" fill="#16231f" stroke="#7d643d" stroke-width="1.5"/>
          <!-- Badge Icon -->
          <rect x="12" y="12" width="44" height="48" rx="4" fill="#101a18" stroke="#8ee6cd" stroke-width="1.2"/>
          <text x="34" y="33" text-anchor="middle" fill="#8ee6cd" font-size="14" font-weight="700" class="svg-mono">ID</text>
          <text x="34" y="49" text-anchor="middle" fill="#9fb0aa" font-size="8" class="svg-sans">身份牌</text>
          <!-- Text Description -->
          <text x="68" y="30" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">舰员编号</text>
          <text x="68" y="48" fill="#8ee6cd" font-size="9.2" class="svg-mono">int 字段 · 目标 id</text>
          <!-- Value Window -->
          <rect x="172" y="12" width="66" height="48" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
          <text x="205" y="45" text-anchor="middle" fill="#182220" font-size="27" font-weight="700" class="svg-mono">12</text>
          <circle id="raw-id-led" cx="242" cy="10" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- RAW PLAQUE 2: Crew Energy = 8 -->
        <g id="raw-plaque-energy" transform="translate(50, 236)">
          <rect id="raw-en-halo" x="-3" y="-3" width="258" height="78" rx="8" fill="none" stroke="#edcc83" stroke-width="2.6" opacity="0"/>
          <rect x="0" y="0" width="252" height="72" rx="6" fill="#16231f" stroke="#7d643d" stroke-width="1.5"/>
          <!-- Power Icon -->
          <rect x="12" y="12" width="44" height="48" rx="4" fill="#101a18" stroke="#edcc83" stroke-width="1.2"/>
          <text x="34" y="33" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-mono">PWR</text>
          <text x="34" y="49" text-anchor="middle" fill="#b7aa89" font-size="8" class="svg-sans">能源牌</text>
          <!-- Text Description -->
          <text x="68" y="30" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">舰员能源值</text>
          <text x="68" y="48" fill="#edcc83" font-size="9.2" class="svg-mono">int 字段 · 目标 energy</text>
          <!-- Value Window -->
          <rect x="172" y="12" width="66" height="48" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
          <text x="205" y="45" text-anchor="middle" fill="#182220" font-size="27" font-weight="700" class="svg-mono">8</text>
          <circle id="raw-en-led" cx="242" cy="10" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- Lower-Left: Master Harbor Relay Knife Switch & Struct Concept Note -->
        <g transform="translate(50, 322)">
          <rect x="0" y="0" width="252" height="78" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g transform="translate(36, 52)">
            <rect x="-18" y="-30" width="36" height="38" rx="3" fill="#0e1513" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.8" y="-24" width="5.6" height="24" rx="1.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-24" r="4.2" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-34" r="3.3" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          </g>
          <text id="relay-status-txt" x="36" y="71" text-anchor="middle" fill="#9fa8a3" font-size="8" class="svg-mono">STANDBY</text>
          <line x1="68" y1="10" x2="68" y2="68" stroke="#36423c" stroke-width="1"/>
          <text x="158" y="26" text-anchor="middle" fill="#edcc83" font-size="9.6" font-weight="700" class="svg-sans">为什么要用结构体？</text>
          <text x="158" y="45" text-anchor="middle" fill="#d9d1be" font-size="8.8" class="svg-sans">将舰员关联属性 id 与 energy</text>
          <text x="158" y="61" text-anchor="middle" fill="#8ee6cd" font-size="8.8" class="svg-sans">封装为同一个 struct Crew 整体</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2B: TRANSFER CHUTE (LEFT INTAKE -> CENTER ENCAPSULATOR)    -->
      <!-- ================================================================ -->
      <g id="layer-chute-ab">
        <path d="M 330 188 L 350 188" stroke="#101715" stroke-width="14"/>
        <path d="M 330 188 L 350 188" stroke="url(#brassV)" stroke-width="8"/>
        <path id="chute-id-core" d="M 330 188 L 350 188" stroke="#354840" stroke-width="3.2"/>

        <path d="M 330 272 L 350 272" stroke="#101715" stroke-width="14"/>
        <path d="M 330 272 L 350 272" stroke="url(#brassV)" stroke-width="8"/>
        <path id="chute-en-core" d="M 330 272 L 350 272" stroke="#354840" stroke-width="3.2"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: CENTER ZONE — STRUCT CREW ENCAPSULATION MACHINE         -->
      <!-- x: 350..794, y: 88..422                                          -->
      <!-- ================================================================ -->
      <g id="layer-center-struct">
        <rect x="350" y="88" width="444" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="357" y="95" width="430" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M350 108 L350 88 L370 88 L370 94 L356 94 L356 108 Z"/>
          <path d="M794 108 L794 88 L774 88 L774 94 L788 94 L788 108 Z"/>
          <path d="M350 402 L350 422 L370 422 L370 416 L356 416 L356 402 Z"/>
          <path d="M794 402 L794 422 L774 422 L774 416 L788 416 L788 402 Z"/>
        </g>

        <!-- Header Plaque & Mode Badge -->
        <rect x="366" y="97" width="256" height="23" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="369" y="100" width="250" height="17" rx="2" fill="#182220"/>
        <text x="494" y="112.5" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans">结构体档案封装机 · struct Crew</text>

        <rect id="host-mode-bg" x="630" y="98" width="148" height="21" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="704" y="111.5" text-anchor="middle" fill="#8ee6cd" font-size="9.8" font-weight="700" class="svg-sans">待检状态</text>

        <!-- Overhead Mechanical Insertion Gantry Rail (y: 124..148) -->
        <g id="encap-rail">
          <rect x="366" y="124" width="12" height="24" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="766" y="124" width="12" height="24" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="378" y="126" width="388" height="4" fill="url(#steelV)"/>
          <rect x="378" y="131" width="388" height="7" fill="url(#brassV)"/>
          <g clip-path="url(#encapScrewClip)">
            <g id="encap-screw-threads" stroke="#5c4322" stroke-width="1.5" opacity="0.72">
              <line x1="380" y1="130" x2="386" y2="139"/><line x1="394" y1="130" x2="400" y2="139"/>
              <line x1="408" y1="130" x2="414" y2="139"/><line x1="422" y1="130" x2="428" y2="139"/>
              <line x1="436" y1="130" x2="442" y2="139"/><line x1="450" y1="130" x2="456" y2="139"/>
              <line x1="464" y1="130" x2="470" y2="139"/><line x1="478" y1="130" x2="484" y2="139"/>
              <line x1="492" y1="130" x2="498" y2="139"/><line x1="506" y1="130" x2="512" y2="139"/>
              <line x1="520" y1="130" x2="526" y2="139"/><line x1="534" y1="130" x2="540" y2="139"/>
              <line x1="548" y1="130" x2="554" y2="139"/><line x1="562" y1="130" x2="568" y2="139"/>
              <line x1="576" y1="130" x2="582" y2="139"/><line x1="590" y1="130" x2="596" y2="139"/>
              <line x1="604" y1="130" x2="610" y2="139"/><line x1="618" y1="130" x2="624" y2="139"/>
              <line x1="632" y1="130" x2="638" y2="139"/><line x1="646" y1="130" x2="652" y2="139"/>
              <line x1="660" y1="130" x2="666" y2="139"/><line x1="674" y1="130" x2="680" y2="139"/>
              <line x1="688" y1="130" x2="694" y2="139"/><line x1="702" y1="130" x2="708" y2="139"/>
              <line x1="716" y1="130" x2="722" y2="139"/><line x1="730" y1="130" x2="736" y2="139"/>
              <line x1="744" y1="130" x2="750" y2="139"/><line x1="758" y1="130" x2="764" y2="139"/>
            </g>
          </g>
          <rect x="378" y="140" width="388" height="4" fill="url(#steelV)"/>
        </g>

        <!-- ============================================================ -->
        <!-- UNIFIED ARMORED STRUCT CREW CONTAINER (ONE COMPOSITE ENTITY) -->
        <!-- x: 374..770, y: 174..342 (Contains TWO distinct typed slots!)-->
        <!-- ============================================================ -->
        <g id="struct-crew-container">
          <!-- Whole-Struct Glow Halo -->
          <rect id="struct-halo" x="370" y="170" width="404" height="176" rx="12" fill="none" stroke="#8ee6cd" stroke-width="3.2" opacity="0"/>
          <!-- Unified Armored Brass-Riveted Struct Capsule -->
          <rect id="struct-frame" x="374" y="174" width="396" height="168" rx="9" fill="url(#structHullGrad)" stroke="url(#brassV)" stroke-width="2.4"/>
          <rect x="380" y="180" width="384" height="156" rx="6" fill="none" stroke="#5c523d" stroke-width="1" stroke-dasharray="4,2"/>

          <!-- Top & Bottom Mechanical Capsule Locking Clasps (Close & lock in Phase 5!) -->
          <g id="clasp-top" transform="translate(0, -8)">
            <rect x="520" y="168" width="104" height="12" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1.2"/>
            <circle cx="534" cy="174" r="2.5" fill="#182220"/><circle cx="610" cy="174" r="2.5" fill="#182220"/>
          </g>
          <g id="clasp-bot" transform="translate(0, 8)">
            <rect x="520" y="336" width="104" height="12" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1.2"/>
            <circle cx="534" cy="342" r="2.5" fill="#182220"/><circle cx="610" cy="342" r="2.5" fill="#182220"/>
          </g>

          <!-- Struct Identity Header Welded Inside Capsule -->
          <rect x="392" y="186" width="360" height="22" rx="3" fill="#111a18" stroke="#8b693b" stroke-width="1.1"/>
          <text x="572" y="200.5" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-mono">struct Crew c;   {  int id;  int energy;  }</text>

          <!-- LEFT MEMBER CHAMBER: c.id (Identity Member Slot) -->
          <g id="member-slot-id" transform="translate(392, 216)">
            <rect id="slot-id-bg" x="0" y="0" width="170" height="114" rx="6" fill="#101816" stroke="#8ee6cd" stroke-width="1.5"/>
            <rect x="8" y="8" width="154" height="20" rx="3" fill="#162522" stroke="#4f6c64" stroke-width="1"/>
            <text x="85" y="21.5" text-anchor="middle" fill="#8ee6cd" font-size="10.2" font-weight="700" class="svg-mono">成员 1 · c.id (int)</text>
            <!-- Recessed Card Socket -->
            <rect x="22" y="34" width="126" height="58" rx="4" fill="#0a100e" stroke="#46524d" stroke-width="1.2" stroke-dasharray="3,2"/>
            <!-- Seated Identity Plaque (slides in over 180ms!) -->
            <g id="seated-id-card" transform="translate(0, -18)" opacity="0">
              <rect x="26" y="38" width="118" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#8ee6cd" stroke-width="2"/>
              <text x="52" y="54" fill="#2f665a" font-size="8.5" font-weight="700" class="svg-mono">ID #</text>
              <text x="98" y="73" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">12</text>
            </g>
            <text id="slot-id-foot" x="85" y="106" text-anchor="middle" fill="#8fa09a" font-size="8.6" class="svg-sans">编号槽 · 待写入 c.id</text>
            <circle id="slot-id-led" cx="158" cy="18" r="3.4" fill="#2c3a34"/>
          </g>

          <!-- RIGHT MEMBER CHAMBER: c.energy (Energy Member Slot — Visually Distinct from id!) -->
          <g id="member-slot-energy" transform="translate(582, 216)">
            <rect id="slot-en-bg" x="0" y="0" width="170" height="114" rx="6" fill="#101816" stroke="#edcc83" stroke-width="1.5"/>
            <rect x="8" y="8" width="154" height="20" rx="3" fill="#212217" stroke="#7c6841" stroke-width="1"/>
            <text x="85" y="21.5" text-anchor="middle" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-mono">成员 2 · c.energy (int)</text>
            <!-- Recessed Card Socket -->
            <rect x="22" y="34" width="126" height="58" rx="4" fill="#0a100e" stroke="#46524d" stroke-width="1.2" stroke-dasharray="3,2"/>
            <!-- Seated Energy Plaque + Mini Energy Bar (slides in over 180ms!) -->
            <g id="seated-en-card" transform="translate(0, -18)" opacity="0">
              <rect x="26" y="38" width="118" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#edcc83" stroke-width="2"/>
              <text x="48" y="54" fill="#7a5b26" font-size="8.2" font-weight="700" class="svg-mono">PWR</text>
              <rect x="34" y="61" width="44" height="16" rx="2.5" fill="#182220" stroke="#635943" stroke-width="0.9"/>
              <rect id="seated-en-bar" x="36" y="63" width="32" height="12" rx="1.5" fill="url(#energyBarGrad)"/>
              <text x="112" y="73" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">8</text>
            </g>
            <text id="slot-en-foot" x="85" y="106" text-anchor="middle" fill="#b7aa89" font-size="8.6" class="svg-sans">能源槽 · 待写入 c.energy</text>
            <circle id="slot-en-led" cx="158" cy="18" r="3.4" fill="#2c3a34"/>
          </g>
        </g>

        <!-- SLIDING MECHANICAL ENCAPSULATION ARM ON TOP RAIL (Park x = 398; id x = 477; energy x = 667) -->
        <g id="encap-carriage" transform="translate(398, 134)">
          <g id="encap-arm-stem" transform="translate(0, 0)">
            <rect x="-4" y="10" width="8" height="20" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-12" y="26" width="24" height="6" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <g id="encap-jaw-l" transform="translate(-8, 32) rotate(16)">
              <path d="M 0 0 L -5 9 L 1 14 L 5 12 L 1 8 L 4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
            <g id="encap-jaw-r" transform="translate(8, 32) rotate(-16)">
              <path d="M 0 0 L 5 9 L -1 14 L -5 12 L -1 8 L -4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
          </g>
          <rect x="-18" y="-12" width="36" height="24" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.3"/>
          <rect x="-12" y="-8" width="24" height="16" rx="2.5" fill="#172421" stroke="#8ee6cd" stroke-width="1"/>
          <circle id="encap-led" cx="0" cy="0" r="4" fill="#2c3a34" stroke="#8b693b" stroke-width="0.9"/>
          <g id="encap-lock-pin" transform="translate(0, 0)">
            <rect x="-3" y="-20" width="6" height="9" rx="1.2" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- Flying Field Transfer Card (Carried by mechanical arm during 180ms insertion!) -->
        <g id="fly-field-card" transform="translate(360, 188)" opacity="0">
          <rect x="-28" y="-16" width="56" height="32" rx="5" fill="url(#ivoryPlate)" stroke="#8ee6cd" stroke-width="2"/>
          <text id="fly-card-lbl" x="0" y="-4" text-anchor="middle" fill="#2f665a" font-size="7.6" font-weight="700" class="svg-mono">c.id</text>
          <text id="fly-card-val" x="0" y="11" text-anchor="middle" fill="#182220" font-size="16" font-weight="700" class="svg-mono">12</text>
        </g>

        <!-- Runtime Error Rail Brake & Sparks -->
        <g id="encap-brake" transform="translate(556, 134)" opacity="0">
          <rect x="-24" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="15" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-20" y="-22" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-18" y1="14" x2="-30" y2="26"/><line x1="18" y1="14" x2="30" y2="26"/>
            <line x1="-10" y1="-22" x2="-20" y2="-34"/><line x1="10" y1="-22" x2="20" y2="-34"/>
          </g>
        </g>

        <!-- LOWER PANEL: MESHING GEARS & STEP NARRATIVE BAR -->
        <g transform="translate(366, 352)">
          <rect x="0" y="0" width="412" height="58" rx="5" fill="#131c1a" stroke="#564e3e" stroke-width="1.3"/>
          <g id="drive-gear-a" transform="translate(32, 29)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-17" y1="0" x2="17" y2="0"/><line x1="0" y1="-17" x2="0" y2="17"/>
              <line x1="-12" y1="-12" x2="12" y2="12"/><line x1="-12" y1="12" x2="12" y2="-12"/>
            </g>
            <circle cx="0" cy="0" r="7" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="drive-gear-b" transform="translate(72, 29)">
            <circle cx="0" cy="0" r="12" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-14" y1="0" x2="14" y2="0"/><line x1="0" y1="-14" x2="0" y2="14"/>
              <line x1="-10" y1="-10" x2="10" y2="10"/><line x1="-10" y1="10" x2="10" y2="-10"/>
            </g>
            <circle cx="0" cy="0" r="5.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>

          <rect x="96" y="7" width="308" height="44" rx="4" fill="#101816" stroke="#4d4839" stroke-width="1.1"/>
          <circle id="step-res-led" cx="110" cy="21" r="4.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          <text id="step-res-title" x="122" y="24.5" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans">结构体封装机待命</text>
          <text id="step-res-sub" x="106" y="42" fill="#d9d1be" font-size="9.4" class="svg-mono">scanf("%d %d", &amp;c.id, &amp;c.energy);</text>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="360" y="196" width="424" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="360" y="318" width="424" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="454" y="220" width="236" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="460" y="226" width="224" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="572" y="254" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="572" y="276" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">结构体封装机未通电 · 未登记</text>
            <text x="572" y="292" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="452" y="224" width="240" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="572" y="253" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="572" y="274" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">封装机械臂中途刹停 · 登记中止</text>
          <text x="572" y="291" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO REGISTRY</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3B: MEMBER ACCESS OUTPUT BUS (CENTER -> RIGHT REGISTRY)    -->
      <!-- ================================================================ -->
      <g id="layer-bus-bc">
        <path d="M 794 256 L 814 256" stroke="#101715" stroke-width="15"/>
        <path d="M 794 256 L 814 256" stroke="url(#brassV)" stroke-width="9"/>
        <path id="bus-bc-core" d="M 794 256 L 814 256" stroke="#354840" stroke-width="3.5" stroke-linecap="round"/>
        <circle id="bus-bc-pulse" cx="794" cy="256" r="4.5" fill="#b9f6a1" opacity="0"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: RIGHT ZONE — CREW REGISTRY & BERTH CLEARANCE CONSOLE    -->
      <!-- x: 814..1138, y: 88..422                                         -->
      <!-- ================================================================ -->
      <g id="layer-right-registry">
        <rect x="814" y="88" width="324" height="334" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="821" y="95" width="310" height="320" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M814 108 L814 88 L834 88 L834 94 L820 94 L820 108 Z"/>
          <path d="M1138 108 L1138 88 L1118 88 L1118 94 L1132 94 L1132 108 Z"/>
          <path d="M814 402 L814 422 L834 422 L834 416 L820 416 L820 402 Z"/>
          <path d="M1138 402 L1138 422 L1118 422 L1118 416 L1132 416 L1132 402 Z"/>
        </g>

        <!-- Zone C Nameplate -->
        <rect x="830" y="97" width="292" height="23" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="833" y="100" width="286" height="17" rx="2" fill="#182220"/>
        <text x="976" y="112.5" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans">舰员档案验收与停泊港登记台</text>

        <!-- UPPER SECTION (ALWAYS VISIBLE ABOVE SEALING SHUTTER): MEMBER ACCESS READOUT + PUBLIC LAMP -->
        <g id="public-member-dock">
          <rect x="830" y="126" width="292" height="94" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="842" y="142" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">成员访问输出 (c.id → c.energy)</text>

          <!-- Output Field 1: c.id -->
          <rect id="out-id-box" x="840" y="150" width="78" height="60" rx="5" fill="#101816" stroke="#635943" stroke-width="1.3"/>
          <text x="879" y="164" text-anchor="middle" fill="#8ee6cd" font-size="8.5" class="svg-mono">1. c.id</text>
          <text id="out-id-val" x="879" y="196" text-anchor="middle" fill="#f4edda" font-size="24" font-weight="700" class="svg-mono">--</text>

          <!-- Output Field 2: c.energy -->
          <rect id="out-en-box" x="926" y="150" width="78" height="60" rx="5" fill="#101816" stroke="#635943" stroke-width="1.3"/>
          <text x="965" y="164" text-anchor="middle" fill="#edcc83" font-size="8.5" class="svg-mono">2. c.energy</text>
          <text id="out-en-val" x="965" y="196" text-anchor="middle" fill="#f4edda" font-size="24" font-weight="700" class="svg-mono">--</text>

          <!-- Public Sample 1 Lamp (Stays VISIBLY GREEN throughout hidden_fail!) -->
          <g transform="translate(1014, 140)">
            <rect x="0" y="0" width="98" height="72" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="49" y="14" text-anchor="middle" fill="#edcc83" font-size="9" font-weight="700" class="svg-sans">公开首例</text>
            <circle id="pub-lamp-halo" cx="49" cy="38" r="17" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="49" cy="38" r="9" fill="#2a3832" stroke="#8b693b" stroke-width="1.4"/>
            <text id="pub-lamp-label" x="49" y="63" text-anchor="middle" fill="#d9d1be" font-size="9.2" font-weight="700" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: BERTH CLEARANCE DIAL, OUTPUT SLIP & ACCEPTANCE CARD -->
        <g id="registry-bay">
          <rect x="830" y="228" width="292" height="184" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Left-Top: Harbor Berth Clearance Gauge -->
          <g transform="translate(840, 238)">
            <text x="0" y="9" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">停泊港放行校验表</text>
            <rect x="0" y="12" width="136" height="44" rx="4" fill="#0b1210" stroke="#7d643d" stroke-width="1.3"/>
            <g transform="translate(68, 48)">
              <path d="M -38 0 A 38 38 0 0 1 38 0 Z" fill="url(#ivoryPlate)" stroke="#8b693b" stroke-width="1.3"/>
              <path d="M 10 -33 A 34 34 0 0 1 34 0 L 0 0 Z" fill="#b9f6a1" opacity="0.55"/>
              <path d="M -34 0 A 34 34 0 0 1 -10 -33 L 0 0 Z" fill="#fb9873" opacity="0.38"/>
              <g id="berth-needle" transform="rotate(-68)">
                <line x1="0" y1="0" x2="0" y2="-28" stroke="#9e3b22" stroke-width="2" stroke-linecap="round"/>
              </g>
              <circle cx="0" cy="0" r="3.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            </g>
          </g>

          <!-- Right-Top: Registry Output Slip (stdout) -->
          <g>
            <text x="990" y="247" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">登记输出纸条 (stdout)</text>
            <rect x="988" y="252" width="126" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
            <g clip-path="url(#slipSlotClip)">
              <g id="output-slip" transform="translate(0, -38)">
                <rect x="996" y="258" width="110" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
                <text id="output-slip-text" x="1051" y="277" text-anchor="middle" fill="#182220" font-size="14.5" font-weight="700" class="svg-mono">12 8</text>
              </g>
            </g>
          </g>

          <!-- Acceptance & Harbor Clearance Card -->
          <rect id="accept-card-bg" x="840" y="304" width="272" height="98" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <g transform="translate(860, 332)">
            <circle id="accept-halo" cx="0" cy="0" r="20" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-7" y="-13" width="14" height="22" rx="7" fill="url(#tubeGlass)" stroke="#8b693b" stroke-width="1.1"/>
            <circle id="accept-led" cx="0" cy="-2" r="4.8" fill="#2a3832"/>
            <rect x="-8" y="8" width="16" height="5" rx="1.5" fill="url(#brassV)"/>
          </g>
          <text id="accept-title" x="882" y="331" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">登记港待检</text>
          <line x1="850" y1="350" x2="1102" y2="350" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="852" y="370" fill="#8ee6cd" font-size="10.2" class="svg-mono">期望输出: 12 8 (c.id, c.energy)</text>
          <text id="accept-line2" x="852" y="390" fill="#d9d1be" font-size="9.6" class="svg-sans">须定义并使用 struct Crew 结构体类型</text>

          <!-- 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail -->
          <g clip-path="url(#shutterBayClip)">
            <g id="hidden-seal-shutter" transform="translate(0, -194)">
              <rect x="822" y="226" width="308" height="190" fill="#261d13"/>
              <rect x="824" y="228" width="304" height="186" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2"/>
              <g stroke="#4a361b" stroke-width="1.4">
                <line x1="826" y1="250" x2="1126" y2="250"/>
                <line x1="826" y1="272" x2="1126" y2="272"/>
                <line x1="826" y1="370" x2="1126" y2="370"/>
                <line x1="826" y1="392" x2="1126" y2="392"/>
              </g>
              <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
                <circle cx="840" cy="239" r="3.6"/><circle cx="1112" cy="239" r="3.6"/>
                <circle cx="840" cy="402" r="3.6"/><circle cx="1112" cy="402" r="3.6"/>
              </g>
              <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
              <rect x="852" y="258" width="248" height="106" rx="5" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
              <text x="976" y="280" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
              <text id="sealed-count-text" x="976" y="319" text-anchor="middle" fill="#f4edda" font-size="30" font-weight="700" class="svg-mono">1 / 8</text>
              <text x="976" y="337" text-anchor="middle" fill="#9d7948" font-size="9.4" class="svg-mono">passed / total · 离线模拟预览</text>
              <rect x="898" y="344" width="156" height="15" rx="7.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.1"/>
              <text x="976" y="354.5" text-anchor="middle" fill="#fb9873" font-size="9" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
              <rect x="936" y="399" width="80" height="8" rx="3" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
            </g>
          </g>
          <rect x="822" y="223" width="308" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS TRIM & STAGE PLAQUES         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskTop)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.6" opacity="0.75"/>

        <rect x="22" y="433" width="308" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="176" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 离散输入 12, 8</text>

        <rect x="350" y="433" width="444" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="572" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · struct Crew c { id=12, energy=8 } (整体封装)</text>

        <rect x="814" y="433" width="324" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="976" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 成员访问输出与停泊港登记</text>
      </g>
    </svg>
`,de=`<svg id="fleetStage" class="stage-svg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A7-02 舰队筛选机械调度舞台">
        <defs>
          <!-- 工业金属与搪瓷渐变 -->
          <linearGradient id="bgSkyPort" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#141e1c" />
            <stop offset="45%" stop-color="#182220" />
            <stop offset="100%" stop-color="#111917" />
          </linearGradient>

          <linearGradient id="enamelPanel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#27362e" />
            <stop offset="100%" stop-color="#1b2621" />
          </linearGradient>

          <linearGradient id="darkSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2a3531" />
            <stop offset="50%" stop-color="#1e2724" />
            <stop offset="100%" stop-color="#141b19" />
          </linearGradient>

          <linearGradient id="brassBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#edcc83" />
            <stop offset="48%" stop-color="#b2894c" />
            <stop offset="100%" stop-color="#7a5b2e" />
          </linearGradient>

          <linearGradient id="brassSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d7b26b" />
            <stop offset="100%" stop-color="#8b6939" />
          </linearGradient>

          <linearGradient id="capsuleShell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#314139" />
            <stop offset="55%" stop-color="#233029" />
            <stop offset="100%" stop-color="#1a241f" />
          </linearGradient>

          <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7f1e0" />
            <stop offset="100%" stop-color="#dfd3b6" />
          </linearGradient>

          <linearGradient id="energyGreenGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#69b88a" />
            <stop offset="100%" stop-color="#b9f6a1" />
          </linearGradient>

          <linearGradient id="energyRustGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#c46a4d" />
            <stop offset="100%" stop-color="#fb9873" />
          </linearGradient>

          <linearGradient id="seaEnergyBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.15" />
            <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#b9f6a1" stop-opacity="0.25" />
          </linearGradient>

          <linearGradient id="bulkheadMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2b3330" />
            <stop offset="25%" stop-color="#222927" />
            <stop offset="75%" stop-color="#1a201e" />
            <stop offset="100%" stop-color="#131816" />
          </linearGradient>

          <pattern id="hazardStripes" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="20" fill="#9d7948" fill-opacity="0.52" />
            <rect x="10" width="10" height="20" fill="#182220" fill-opacity="0.88" />
          </pattern>

          <pattern id="gridFine" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#635943" stroke-width="0.5" stroke-opacity="0.18" />
          </pattern>

          <filter id="softGlowGreen" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softGlowRust" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="stageClip">
            <rect x="0" y="0" width="1160" height="460" rx="4" />
          </clipPath>
        </defs>

        <g clip-path="url(#stageClip)">
          <!-- ========== 0. 背景层：天穹舰队停泊港工业氛围 ========== -->
          <rect x="0" y="0" width="1160" height="460" fill="url(#bgSkyPort)" />
          <rect x="0" y="54" width="1160" height="356" fill="url(#gridFine)" />

          <!-- 远景停泊舰艇剪影与桁架 -->
          <g id="bgPortArchitecture" opacity="0.55">
            <path d="M0 54 L1160 54 M0 62 L1160 62" stroke="#635943" stroke-width="1.2" />
            <path d="M40 54 L60 62 L80 54 L100 62 L120 54 L140 62 L160 54 M420 54 L440 62 L460 54 L480 62 L500 54 L520 62 L540 54 M920 54 L940 62 L960 54 L980 62 L1000 54 L1020 62 L1040 54" fill="none" stroke="#635943" stroke-width="0.9" />
            <g transform="translate(812, 16)" opacity="0.45">
              <path d="M22 18 Q95 2 188 12 L212 18 L188 26 Q95 34 22 18 Z" fill="#233029" stroke="#635943" stroke-width="1" />
              <path d="M58 18 L168 18" stroke="#9d7948" stroke-width="0.8" stroke-dasharray="6 4" />
              <rect x="92" y="25" width="38" height="7" rx="2" fill="#1b2621" stroke="#635943" stroke-width="0.8" />
            </g>
            <path d="M336 62 L352 406 M796 62 L780 406" stroke="#635943" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="4 6" />
          </g>

          <!-- ========== 1. 顶部铭牌与调度港总控横梁 ========== -->
          <g id="topHeaderBar">
            <rect x="0" y="0" width="1160" height="54" fill="#151f1c" />
            <line x1="0" y1="53.5" x2="1160" y2="53.5" stroke="#9d7948" stroke-width="1.5" />

            <rect x="18" y="9" width="328" height="36" rx="4" fill="url(#enamelPanel)" stroke="#9d7948" stroke-width="1.4" />
            <circle cx="26" cy="17" r="2" fill="#edcc83" />
            <circle cx="338" cy="17" r="2" fill="#edcc83" />
            <circle cx="26" cy="37" r="2" fill="#edcc83" />
            <circle cx="338" cy="37" r="2" fill="#edcc83" />
            <text x="38" y="25" class="svg-sans" font-size="13.5" font-weight="700" fill="#edcc83" letter-spacing="0.8">天穹舰队能源调度港 · E-A7-02</text>
            <text x="38" y="40" class="svg-mono" font-size="10.5" fill="#b7ae98">struct Crew { int id; int energy; }  |  energy &gt;= 5</text>

            <rect x="366" y="10" width="414" height="34" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.2" />
            <circle id="headerStateLamp" cx="384" cy="27" r="5.5" fill="#8ee6cd" />
            <text id="headerStateTitle" x="398" y="25" class="svg-sans" font-size="12.5" font-weight="700" fill="#f4edda">教学引导 · 结构体数组能源筛选</text>
            <text id="headerStateSub" x="398" y="39" class="svg-sans" font-size="10.2" fill="#b7ae98">逐项扫描仅作教学示意，保持输入顺序，不进行排序</text>

            <rect x="802" y="10" width="340" height="34" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.2" />
            <text x="816" y="25" class="svg-sans" font-size="11" fill="#c8bfa6">当前模式数据性质</text>
            <text id="headerDataKind" x="816" y="39" class="svg-mono" font-size="10.5" fill="#edcc83">PREVIEW SIMULATION · 公开样例 #1</text>
            <rect id="headerLockPill" x="1044" y="16" width="88" height="22" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1.1" />
            <text id="headerLockText" x="1088" y="31" text-anchor="middle" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">调度锁定</text>
          </g>

          <!-- ========== 2. 左侧区：舰员待检阵列 ========== -->
          <g id="leftDockZone">
            <rect x="20" y="68" width="304" height="332" rx="6" fill="url(#enamelPanel)" stroke="#635943" stroke-width="1.5" />
            <rect x="20" y="68" width="304" height="30" rx="6" fill="#1b2621" />
            <line x1="20" y1="98" x2="324" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="34" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">左侧｜舰员待检阵列</text>
            <text x="310" y="88" text-anchor="end" class="svg-mono" font-size="10.5" fill="#8ee6cd">Crew[0..2]</text>

            <rect x="32" y="106" width="280" height="22" rx="3" fill="#16201d" stroke="#635943" stroke-width="0.9" />
            <text x="172" y="121" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#d8cfb6">单舱绑定：每个舰员档案整体封装 id 与 energy</text>

            <g id="dockSlot0">
              <rect x="32" y="138" width="280" height="76" rx="5" fill="#151f1c" stroke="#635943" stroke-width="1.1" stroke-dasharray="4 3" />
              <text x="42" y="155" class="svg-mono" font-size="10" fill="#8d8267">BAY-0 · Crew[0]</text>
              <text id="dockGhost0" x="172" y="183" text-anchor="middle" class="svg-sans" font-size="11" fill="#635943">已送入能源筛选机械站</text>
            </g>

            <g id="dockSlot1">
              <rect x="32" y="224" width="280" height="76" rx="5" fill="#151f1c" stroke="#635943" stroke-width="1.1" stroke-dasharray="4 3" />
              <text x="42" y="241" class="svg-mono" font-size="10" fill="#8d8267">BAY-1 · Crew[1]</text>
              <text id="dockGhost1" x="172" y="269" text-anchor="middle" class="svg-sans" font-size="11" fill="#635943">已送入能源筛选机械站</text>
            </g>

            <g id="dockSlot2">
              <rect x="32" y="310" width="280" height="76" rx="5" fill="#151f1c" stroke="#635943" stroke-width="1.1" stroke-dasharray="4 3" />
              <text x="42" y="327" class="svg-mono" font-size="10" fill="#8d8267">BAY-2 · Crew[2]</text>
              <text id="dockGhost2" x="172" y="355" text-anchor="middle" class="svg-sans" font-size="11" fill="#635943">已送入能源筛选机械站</text>
            </g>

            <rect x="320" y="162" width="12" height="28" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
            <rect x="320" y="248" width="12" height="28" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
            <rect x="320" y="334" width="12" height="28" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
          </g>

          <!-- ========== 3. 中央区：能源筛选机械站 ========== -->
          <g id="centerStationZone">
            <rect x="342" y="68" width="456" height="332" rx="6" fill="url(#darkSteel)" stroke="#635943" stroke-width="1.5" />
            <rect x="342" y="68" width="456" height="30" rx="6" fill="#1b2621" />
            <line x1="342" y1="98" x2="798" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="356" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">中央｜能源筛选机械站</text>
            <text x="784" y="88" text-anchor="end" class="svg-mono" font-size="10.5" fill="#b9f6a1">FILTER: energy &gt;= 5</text>

            <g id="comparatorUnit" transform="translate(360, 108)">
              <rect x="0" y="0" width="420" height="90" rx="5" fill="#182220" stroke="#9d7948" stroke-width="1.4" />
              <circle cx="8" cy="8" r="2" fill="#9d7948" />
              <circle cx="412" cy="8" r="2" fill="#9d7948" />
              <circle cx="8" cy="82" r="2" fill="#9d7948" />
              <circle cx="412" cy="82" r="2" fill="#9d7948" />

              <rect x="14" y="14" width="112" height="62" rx="4" fill="#121a18" stroke="#635943" stroke-width="1.1" />
              <text x="70" y="30" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#c8bfa6">读取接口 · energy</text>
              <text id="compReadVal" x="70" y="59" text-anchor="middle" class="svg-mono" font-size="25" font-weight="700" fill="#8ee6cd">--</text>
              <text id="compReadId" x="70" y="72" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#9d7948">id: --</text>

              <g transform="translate(210, 74)">
                <path d="M -56 0 A 56 56 0 0 1 56 0" fill="#121a18" stroke="#635943" stroke-width="2" />
                <path d="M -50 0 A 50 50 0 0 1 0 -50" fill="none" stroke="#fb9873" stroke-width="5" stroke-opacity="0.45" />
                <path d="M 0 -50 A 50 50 0 0 1 50 0" fill="none" stroke="#b9f6a1" stroke-width="5" stroke-opacity="0.58" />
                <line x1="-54" y1="0" x2="-46" y2="0" stroke="#f4edda" stroke-width="1.2" />
                <line x1="0" y1="-56" x2="0" y2="-43" stroke="#edcc83" stroke-width="2.2" />
                <line x1="54" y1="0" x2="46" y2="0" stroke="#f4edda" stroke-width="1.2" />
                <text x="-50" y="-6" text-anchor="middle" class="svg-mono" font-size="8.5" fill="#b7ae98">0</text>
                <text x="0" y="-58" text-anchor="middle" class="svg-mono" font-size="9.5" font-weight="700" fill="#edcc83">5</text>
                <text x="50" y="-6" text-anchor="middle" class="svg-mono" font-size="8.5" fill="#b7ae98">10</text>

                <rect x="-44" y="-26" width="88" height="16" rx="3" fill="#233029" stroke="#9d7948" stroke-width="0.9" />
                <text x="0" y="-15" text-anchor="middle" class="svg-mono" font-size="10" font-weight="700" fill="#edcc83">energy ≥ 5</text>

                <g id="compNeedle" transform="rotate(-90)">
                  <line x1="0" y1="4" x2="0" y2="-46" stroke="#f4edda" stroke-width="2.4" stroke-linecap="round" />
                  <polygon points="0,-50 -3.2,-41 3.2,-41" fill="#edcc83" />
                </g>
                <circle cx="0" cy="0" r="5" fill="url(#brassBar)" stroke="#182220" stroke-width="1.2" />
              </g>

              <g transform="translate(294, 14)">
                <rect x="0" y="0" width="112" height="28" rx="4" fill="#131c19" stroke="#635943" stroke-width="1" />
                <circle id="lampPass" cx="16" cy="14" r="5.5" fill="#2b3a32" stroke="#635943" stroke-width="1" />
                <text id="lampPassText" x="28" y="18" class="svg-sans" font-size="11" font-weight="700" fill="#7c877c">合格 · 入队</text>

                <rect x="0" y="34" width="112" height="28" rx="4" fill="#131c19" stroke="#635943" stroke-width="1" />
                <circle id="lampStandby" cx="16" cy="48" r="5.5" fill="#3a2a25" stroke="#635943" stroke-width="1" />
                <text id="lampStandbyText" x="28" y="52" class="svg-sans" font-size="11" font-weight="700" fill="#8b766c">待命 · 保留</text>
              </g>
            </g>

            <g id="railSystem">
              <rect x="342" y="230" width="456" height="58" fill="#141c1a" stroke="#635943" stroke-width="1.1" />
              <line x1="342" y1="236" x2="798" y2="236" stroke="#9d7948" stroke-width="2" />
              <line x1="342" y1="282" x2="798" y2="282" stroke="#9d7948" stroke-width="2" />

              <g id="railRollers">
                <g class="roller" transform="translate(372, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(422, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(472, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(522, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(572, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(622, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
                <g class="roller" transform="translate(744, 259)"><circle r="8" fill="#233029" stroke="#635943" stroke-width="1.4" /><line x1="-6" y1="0" x2="6" y2="0" stroke="#9d7948" stroke-width="1.3" /><line x1="0" y1="-6" x2="0" y2="6" stroke="#9d7948" stroke-width="1.3" /></g>
              </g>

              <rect x="404" y="224" width="212" height="70" rx="4" fill="none" stroke="#8ee6cd" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.45" />
              <text x="510" y="220" text-anchor="middle" class="svg-sans" font-size="10" fill="#8ee6cd">能源扫描工位</text>

              <rect x="646" y="222" width="76" height="74" rx="4" fill="#1a2420" stroke="#9d7948" stroke-width="1.3" />
              <text x="684" y="218" text-anchor="middle" class="svg-sans" font-size="10" fill="#edcc83">分流门</text>
              <path d="M726 259 L788 259 M778 253 L788 259 L778 265" fill="none" stroke="#b9f6a1" stroke-width="1.6" stroke-opacity="0.65" />
              <path d="M684 296 L684 316 L668 316" fill="none" stroke="#fb9873" stroke-width="1.6" stroke-opacity="0.65" />

              <g id="diverterGate" transform="translate(662, 259) rotate(0)">
                <rect x="0" y="-5" width="54" height="10" rx="3" fill="url(#brassBar)" stroke="#182220" stroke-width="1.2" />
                <circle cx="0" cy="0" r="6" fill="#edcc83" stroke="#182220" stroke-width="1.4" />
                <circle cx="48" cy="0" r="2.2" fill="#182220" />
              </g>

              <g id="standbyBerth">
                <rect x="360" y="310" width="420" height="78" rx="5" fill="#171f1d" stroke="#635943" stroke-width="1.3" />
                <rect x="360" y="310" width="420" height="20" rx="5" fill="#222a27" />
                <text x="372" y="324" class="svg-sans" font-size="10.8" font-weight="700" fill="#fb9873">待命泊位（energy &lt; 5 · 完整保留，不销毁、不入出航队列）</text>
                <rect x="372" y="336" width="124" height="44" rx="4" fill="#121817" stroke="#635943" stroke-width="1" stroke-dasharray="3 3" />
                <rect x="508" y="336" width="124" height="44" rx="4" fill="#121817" stroke="#635943" stroke-width="1" stroke-dasharray="3 3" />
                <rect x="644" y="336" width="124" height="44" rx="4" fill="#121817" stroke="#635943" stroke-width="1" stroke-dasharray="3 3" />
                <text x="434" y="362" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#5b5444">STANDBY-A</text>
                <text x="570" y="362" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#5b5444">STANDBY-B</text>
                <text x="706" y="362" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#5b5444">STANDBY-C</text>
              </g>
            </g>

            <g id="scannerAssembly" transform="translate(548, 202)">
              <rect id="scannerBeam" x="-26" y="18" width="52" height="32" rx="3" fill="url(#seaEnergyBeam)" opacity="0" />
              <g id="scannerProbe" transform="translate(0, 0)">
                <rect x="-18" y="0" width="36" height="14" rx="3" fill="url(#brassBar)" stroke="#182220" stroke-width="1.2" />
                <rect x="-6" y="14" width="12" height="10" rx="1.5" fill="#8ee6cd" stroke="#182220" stroke-width="1" />
                <circle id="scannerTipLamp" cx="0" cy="7" r="3" fill="#182220" />
              </g>
            </g>

            <path id="energyConduit" d="M548 202 L548 188 L430 188 L430 176" fill="none" stroke="#8ee6cd" stroke-width="2.4" stroke-dasharray="6 4" opacity="0.2" />

            <g id="runtimeBrakeClamps" opacity="0">
              <rect x="468" y="218" width="84" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.6" />
              <rect x="468" y="282" width="84" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.6" />
              <rect x="438" y="244" width="144" height="28" rx="4" fill="#2c1916" stroke="#fb9873" stroke-width="1.6" />
              <text x="510" y="262" text-anchor="middle" class="svg-sans" font-size="12" font-weight="700" fill="#fb9873">机械抱闸 · 运行中断</text>
            </g>

            <g id="compileLockOverlay" opacity="0">
              <rect x="352" y="106" width="436" height="284" rx="5" fill="#121918" fill-opacity="0.82" stroke="#fb9873" stroke-width="1.6" />
              <rect x="412" y="208" width="316" height="78" rx="5" fill="#231917" stroke="#fb9873" stroke-width="2" />
              <text x="570" y="238" text-anchor="middle" class="svg-sans" font-size="15" font-weight="700" fill="#fb9873">编译冷态拒签 · 筛选机构锁定</text>
              <text x="570" y="262" text-anchor="middle" class="svg-sans" font-size="11.5" fill="#f4edda">源码未通过编译校验，调度港未启动任何运行时传输</text>
            </g>
          </g>

          <!-- ========== 4. 右侧区：出航任务队列 ========== -->
          <g id="rightQueueZone">
            <rect x="814" y="68" width="326" height="332" rx="6" fill="url(#enamelPanel)" stroke="#635943" stroke-width="1.5" />
            <rect x="814" y="68" width="326" height="30" rx="6" fill="#1b2621" />
            <line x1="814" y1="98" x2="1140" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="828" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">右侧｜出航任务队列</text>
            <text x="1126" y="88" text-anchor="end" class="svg-mono" font-size="10.5" fill="#b9f6a1">ORDER PRESERVED</text>

            <g id="departureSlots">
              <rect x="828" y="108" width="298" height="46" rx="4" fill="#151f1c" stroke="#635943" stroke-width="1.1" />
              <text x="838" y="135" class="svg-mono" font-size="10.5" fill="#9d7948">#1</text>
              <text id="queueEmptyHint0" x="980" y="135" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#525d56">等待首位合格舰员登记</text>

              <rect x="828" y="160" width="298" height="46" rx="4" fill="#151f1c" stroke="#635943" stroke-width="1.1" />
              <text x="838" y="187" class="svg-mono" font-size="10.5" fill="#9d7948">#2</text>
              <text id="queueEmptyHint1" x="980" y="187" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#525d56">等待次位合格舰员登记</text>

              <rect x="828" y="212" width="298" height="46" rx="4" fill="#151f1c" stroke="#635943" stroke-width="1.1" />
              <text x="838" y="239" class="svg-mono" font-size="10.5" fill="#9d7948">#3</text>
              <text id="queueEmptyHint2" x="980" y="239" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#525d56">等待第三位合格舰员登记</text>
            </g>

            <g id="outputRegister" transform="translate(828, 268)">
              <rect x="0" y="0" width="298" height="62" rx="5" fill="#131c19" stroke="#9d7948" stroke-width="1.4" />
              <text x="12" y="17" class="svg-sans" font-size="10.5" fill="#c8bfa6">编号结果输出装置 (stdout)</text>
              <text id="outputDiffTag" x="286" y="17" text-anchor="end" class="svg-mono" font-size="10" fill="#8ee6cd">EXPECT: 10 12</text>
              <rect x="12" y="23" width="274" height="30" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1.1" />
              <text id="outputValueText" x="149" y="44" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#182220" letter-spacing="2">--</text>
            </g>

            <g id="departureBeacons" transform="translate(828, 340)">
              <rect x="0" y="0" width="298" height="48" rx="5" fill="#16201d" stroke="#635943" stroke-width="1.2" />
              <text x="12" y="20" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">舰队出航指示灯</text>
              <text id="beaconStatusText" x="12" y="37" class="svg-sans" font-size="10.2" fill="#b7ae98">待验收锁定中</text>

              <g transform="translate(186, 24)">
                <circle cx="0" cy="0" r="11" fill="#1b2621" stroke="#9d7948" stroke-width="1.5" />
                <circle id="beaconLamp0" cx="0" cy="0" r="6.5" fill="#2a3830" />
              </g>
              <g transform="translate(226, 24)">
                <circle cx="0" cy="0" r="11" fill="#1b2621" stroke="#9d7948" stroke-width="1.5" />
                <circle id="beaconLamp1" cx="0" cy="0" r="6.5" fill="#2a3830" />
              </g>
              <g transform="translate(266, 24)">
                <circle cx="0" cy="0" r="11" fill="#1b2621" stroke="#9d7948" stroke-width="1.5" />
                <circle id="beaconLamp2" cx="0" cy="0" r="6.5" fill="#2a3830" />
              </g>
            </g>
          </g>

          <!-- ========== 5. 预置动态舰员结构体档案容器层 ========== -->
          <g id="capsulesLayer">
            <g id="capsule0" transform="translate(40, 146)">
              <rect class="cap-frame" x="0" y="0" width="264" height="60" rx="5" fill="url(#capsuleShell)" stroke="#9d7948" stroke-width="1.6" />
              <rect x="0" y="0" width="264" height="16" rx="4" fill="#1d2823" />
              <line x1="0" y1="16" x2="264" y2="16" stroke="#635943" stroke-width="1" />
              <circle cx="8" cy="8" r="1.8" fill="#edcc83" />
              <circle cx="256" cy="8" r="1.8" fill="#edcc83" />
              <text id="cap0Tag" x="16" y="12" class="svg-mono" font-size="9.5" font-weight="700" fill="#edcc83">Crew[0] · struct Crew</text>
              <text id="cap0Badge" x="248" y="12" text-anchor="end" class="svg-sans" font-size="9.2" fill="#8ee6cd">待检</text>

              <rect x="10" y="22" width="102" height="31" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text x="18" y="34" class="svg-mono" font-size="8.8" fill="#5e533e">id</text>
              <text id="cap0Id" x="64" y="46" text-anchor="middle" class="svg-mono" font-size="16" font-weight="700" fill="#182220">10</text>

              <rect x="112" y="33" width="16" height="9" fill="url(#brassBar)" />
              <circle cx="120" cy="37.5" r="2.2" fill="#182220" />

              <rect x="128" y="22" width="126" height="31" rx="3" fill="#131c19" stroke="#635943" stroke-width="1" />
              <text x="136" y="33" class="svg-mono" font-size="8.8" fill="#c8bfa6">energy</text>
              <text id="cap0Energy" x="246" y="35" text-anchor="end" class="svg-mono" font-size="13.5" font-weight="700" fill="#b9f6a1">5</text>
              <rect x="136" y="40" width="110" height="7" rx="2" fill="#1e2a25" stroke="#635943" stroke-width="0.7" />
              <rect id="cap0Bar" x="137" y="41" width="54" height="5" rx="1.5" fill="url(#energyGreenGrad)" />
              <line x1="191" y1="38" x2="191" y2="49" stroke="#edcc83" stroke-width="1.2" />
            </g>

            <g id="capsule1" transform="translate(40, 232)">
              <rect class="cap-frame" x="0" y="0" width="264" height="60" rx="5" fill="url(#capsuleShell)" stroke="#9d7948" stroke-width="1.6" />
              <rect x="0" y="0" width="264" height="16" rx="4" fill="#1d2823" />
              <line x1="0" y1="16" x2="264" y2="16" stroke="#635943" stroke-width="1" />
              <circle cx="8" cy="8" r="1.8" fill="#edcc83" />
              <circle cx="256" cy="8" r="1.8" fill="#edcc83" />
              <text id="cap1Tag" x="16" y="12" class="svg-mono" font-size="9.5" font-weight="700" fill="#edcc83">Crew[1] · struct Crew</text>
              <text id="cap1Badge" x="248" y="12" text-anchor="end" class="svg-sans" font-size="9.2" fill="#8ee6cd">待检</text>

              <rect x="10" y="22" width="102" height="31" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text x="18" y="34" class="svg-mono" font-size="8.8" fill="#5e533e">id</text>
              <text id="cap1Id" x="64" y="46" text-anchor="middle" class="svg-mono" font-size="16" font-weight="700" fill="#182220">11</text>

              <rect x="112" y="33" width="16" height="9" fill="url(#brassBar)" />
              <circle cx="120" cy="37.5" r="2.2" fill="#182220" />

              <rect x="128" y="22" width="126" height="31" rx="3" fill="#131c19" stroke="#635943" stroke-width="1" />
              <text x="136" y="33" class="svg-mono" font-size="8.8" fill="#c8bfa6">energy</text>
              <text id="cap1Energy" x="246" y="35" text-anchor="end" class="svg-mono" font-size="13.5" font-weight="700" fill="#fb9873">2</text>
              <rect x="136" y="40" width="110" height="7" rx="2" fill="#1e2a25" stroke="#635943" stroke-width="0.7" />
              <rect id="cap1Bar" x="137" y="41" width="22" height="5" rx="1.5" fill="url(#energyRustGrad)" />
              <line x1="191" y1="38" x2="191" y2="49" stroke="#edcc83" stroke-width="1.2" />
            </g>

            <g id="capsule2" transform="translate(40, 318)">
              <rect class="cap-frame" x="0" y="0" width="264" height="60" rx="5" fill="url(#capsuleShell)" stroke="#9d7948" stroke-width="1.6" />
              <rect x="0" y="0" width="264" height="16" rx="4" fill="#1d2823" />
              <line x1="0" y1="16" x2="264" y2="16" stroke="#635943" stroke-width="1" />
              <circle cx="8" cy="8" r="1.8" fill="#edcc83" />
              <circle cx="256" cy="8" r="1.8" fill="#edcc83" />
              <text id="cap2Tag" x="16" y="12" class="svg-mono" font-size="9.5" font-weight="700" fill="#edcc83">Crew[2] · struct Crew</text>
              <text id="cap2Badge" x="248" y="12" text-anchor="end" class="svg-sans" font-size="9.2" fill="#8ee6cd">待检</text>

              <rect x="10" y="22" width="102" height="31" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text x="18" y="34" class="svg-mono" font-size="8.8" fill="#5e533e">id</text>
              <text id="cap2Id" x="64" y="46" text-anchor="middle" class="svg-mono" font-size="16" font-weight="700" fill="#182220">12</text>

              <rect x="112" y="33" width="16" height="9" fill="url(#brassBar)" />
              <circle cx="120" cy="37.5" r="2.2" fill="#182220" />

              <rect x="128" y="22" width="126" height="31" rx="3" fill="#131c19" stroke="#635943" stroke-width="1" />
              <text x="136" y="33" class="svg-mono" font-size="8.8" fill="#c8bfa6">energy</text>
              <text id="cap2Energy" x="246" y="35" text-anchor="end" class="svg-mono" font-size="13.5" font-weight="700" fill="#b9f6a1">8</text>
              <rect x="136" y="40" width="110" height="7" rx="2" fill="#1e2a25" stroke="#635943" stroke-width="0.7" />
              <rect id="cap2Bar" x="137" y="41" width="86" height="5" rx="1.5" fill="url(#energyGreenGrad)" />
              <line x1="191" y1="38" x2="191" y2="49" stroke="#edcc83" stroke-width="1.2" />
            </g>
          </g>

          <!-- ========== 6. 右侧公开首例通过标签 + 100%不透明隐藏失败密封隔板 ========== -->
          <g id="publicPassStamp" opacity="0" transform="translate(446, 336)">
            <rect x="0" y="0" width="248" height="44" rx="4" fill="#182c22" stroke="#b9f6a1" stroke-width="1.5" />
            <text x="124" y="19" text-anchor="middle" class="svg-sans" font-size="11.5" font-weight="700" fill="#b9f6a1">公开首例已通过（输出 10 12）</text>
            <text x="124" y="35" text-anchor="middle" class="svg-sans" font-size="10" fill="#d8cfb6">右侧进入隐藏测试密封隔离区</text>
          </g>

          <g id="hiddenSealBulkhead" opacity="0" transform="translate(814, 68)">
            <rect x="0" y="0" width="326" height="332" rx="6" fill="url(#bulkheadMetal)" stroke="#9d7948" stroke-width="2.2" />
            <rect x="8" y="8" width="310" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <rect x="8" y="308" width="310" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <line x1="8" y1="74" x2="318" y2="74" stroke="#635943" stroke-width="1.5" />
            <line x1="8" y1="258" x2="318" y2="258" stroke="#635943" stroke-width="1.5" />
            <circle cx="20" cy="40" r="3" fill="#9d7948" />
            <circle cx="306" cy="40" r="3" fill="#9d7948" />
            <circle cx="20" cy="292" r="3" fill="#9d7948" />
            <circle cx="306" cy="292" r="3" fill="#9d7948" />

            <text x="163" y="54" text-anchor="middle" class="svg-sans" font-size="14" font-weight="700" fill="#fb9873" letter-spacing="1">隐藏测试密封隔板 · 已闭合</text>

            <rect x="44" y="96" width="238" height="92" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.8" />
            <text x="163" y="120" text-anchor="middle" class="svg-mono" font-size="11" fill="#c8bfa6">HIDDEN VERIFICATION RATIO</text>
            <text id="hiddenRatioText" x="163" y="160" text-anchor="middle" class="svg-mono" font-size="34" font-weight="700" fill="#edcc83">1 / 5</text>
            <text x="163" y="179" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#fb9873">passed / total（存在隐藏用例未通过）</text>

            <rect x="28" y="204" width="270" height="42" rx="4" fill="#1a2220" stroke="#635943" stroke-width="1" />
            <text x="163" y="222" text-anchor="middle" class="svg-sans" font-size="11" fill="#f4edda">密封态告警：不展示隐藏输入、输出与轨迹</text>
            <text x="163" y="238" text-anchor="middle" class="svg-sans" font-size="10" fill="#b7ae98">请核查边界条件：energy==5、全过、全否(NO)、顺序</text>

            <g transform="translate(163, 283)">
              <circle r="16" fill="#232c29" stroke="#9d7948" stroke-width="2" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#9d7948" stroke-width="2" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#9d7948" stroke-width="2" />
              <circle r="5" fill="#fb9873" />
            </g>
          </g>

          <!-- ========== 7. 底部解说与确定性进度条 ========== -->
          <g id="bottomTelemetry">
            <rect x="20" y="408" width="1120" height="42" rx="5" fill="#151f1c" stroke="#635943" stroke-width="1.2" />
            <rect x="30" y="416" width="116" height="26" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
            <text id="phaseTagText" x="88" y="433" text-anchor="middle" class="svg-sans" font-size="11.5" font-weight="700" fill="#edcc83">阶段 1 · 预热</text>

            <text id="captionMainText" x="160" y="433" class="svg-sans" font-size="12.5" fill="#f4edda">调度港预热：三个舰员结构体档案依次进入待检阵列，能源筛选站启动。</text>

            <rect x="942" y="424" width="184" height="10" rx="5" fill="#101715" stroke="#635943" stroke-width="1" />
            <rect id="stageProgressFill" x="944" y="426" width="0" height="6" rx="3" fill="url(#energyGreenGrad)" />
          </g>
        </g>
      </svg>
`,fe=`<svg id="stageSvg" viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A7-03 天穹舰队中央指挥港 Boss 机械排序动画">
      <defs>
        <!-- Sky-Fleet Command Harbor Gradients -->
        <linearGradient id="skyHarborGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111f22"/>
          <stop offset="52%" stop-color="#1a2d2b"/>
          <stop offset="100%" stop-color="#131e1c"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27372f"/>
          <stop offset="18%" stop-color="#1f2d27"/>
          <stop offset="85%" stop-color="#16211d"/>
          <stop offset="100%" stop-color="#101816"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d1412"/>
          <stop offset="22%" stop-color="#141e1b"/>
          <stop offset="100%" stop-color="#1a2521"/>
        </linearGradient>

        <!-- Airship Hull Gradients -->
        <linearGradient id="shipHullStd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#354b41"/>
          <stop offset="38%" stop-color="#22332c"/>
          <stop offset="82%" stop-color="#17231e"/>
          <stop offset="100%" stop-color="#101815"/>
        </linearGradient>

        <linearGradient id="shipHullFlag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#44543d"/>
          <stop offset="35%" stop-color="#2a3a2f"/>
          <stop offset="80%" stop-color="#1b2820"/>
          <stop offset="100%" stop-color="#111a15"/>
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

        <!-- Ivory Plaque & Energy Fill -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
        </linearGradient>

        <linearGradient id="energyGreen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#5ea373"/>
          <stop offset="55%" stop-color="#8ee6cd"/>
          <stop offset="100%" stop-color="#b9f6a1"/>
        </linearGradient>

        <linearGradient id="energyGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9d7948"/>
          <stop offset="55%" stop-color="#edcc83"/>
          <stop offset="100%" stop-color="#b9f6a1"/>
        </linearGradient>

        <!-- Thruster Plume & Searchlight Cones -->
        <linearGradient id="thrusterGrad" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.92"/>
          <stop offset="45%" stop-color="#8ee6cd" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </linearGradient>

        <linearGradient id="searchlightGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#8ee6cd" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </linearGradient>

        <!-- Lightweight Radial Halos (Zero dynamic blur filters) -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.78"/>
          <stop offset="48%" stop-color="#8ee6cd" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.74"/>
          <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.74"/>
          <stop offset="52%" stop-color="#fb9873" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#9d7948" stop-opacity="0.22"/>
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
        <clipPath id="shutterBayClip">
          <rect x="758" y="146" width="376" height="282" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: GRAND SKY-FLEET COMMAND HARBOR BACKDROP & BROADCAST     -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="475" fill="url(#skyHarborGrad)"/>

        <!-- Distant Sky-Port Searchlights (Ignite & Sweep in Act III!) -->
        <g id="sky-searchlights" opacity="0">
          <polygon id="searchlight-0" points="140,74 70,0 190,0" fill="url(#searchlightGrad)"/>
          <polygon id="searchlight-1" points="580,74 510,0 650,0" fill="url(#searchlightGrad)"/>
          <polygon id="searchlight-2" points="1030,74 960,0 1100,0" fill="url(#searchlightGrad)"/>
        </g>

        <!-- Distant Floating Citadel Spires & Harbor Silhouettes -->
        <g opacity="0.45" fill="#182725" stroke="#475953" stroke-width="1">
          <path d="M 26 74 L 26 32 Q 26 10 154 10 Q 282 10 282 32 L 282 74 Z" fill="#122021"/>
          <polygon points="74,74 86,28 98,74"/>
          <polygon points="154,74 166,22 178,74"/>
          <path d="M 878 74 L 878 32 Q 878 10 1006 10 Q 1134 10 1134 32 L 1134 74 Z" fill="#122021"/>
          <polygon points="944,74 956,26 968,74"/>
          <polygon points="1046,74 1058,20 1070,74"/>
        </g>

        <!-- Overhead Harbor Truss Beam -->
        <rect x="0" y="0" width="1160" height="8" fill="url(#steelV)"/>
        <rect x="0" y="66" width="1160" height="5" fill="url(#brassV)"/>

        <!-- BOSS CROWN THREE-ACT BROADCAST BANNER (x: 288..872, y: 10..42) -->
        <g id="boss-crown-banner">
          <rect id="broadcast-frame" x="288" y="10" width="584" height="32" rx="6" fill="#141e1b" stroke="#9d7948" stroke-width="1.8"/>
          <rect x="292" y="14" width="576" height="24" rx="4" fill="none" stroke="#635943" stroke-width="0.9" opacity="0.7"/>
          <circle id="broadcast-led-l" cx="308" cy="26" r="4.5" fill="#2c3a34" stroke="#8b693b" stroke-width="1"/>
          <circle id="broadcast-led-r" cx="852" cy="26" r="4.5" fill="#2c3a34" stroke="#8b693b" stroke-width="1"/>
          <text id="broadcast-act-tag" x="354" y="30" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-mono">A7 BOSS</text>
          <line x1="396" y1="16" x2="396" y2="36" stroke="#534a39" stroke-width="1"/>
          <text id="broadcast-text" x="616" y="30.5" text-anchor="middle" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">天穹舰队中央指挥港 · 双关键字调度待命</text>
        </g>

        <!-- 5 Overhead Sky-Port Beacon Lamps (y: 56) -->
        <g id="harbor-lamps">
          <g transform="translate(150, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-0" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-0" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-1" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-1" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-2" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-2" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-3" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-3" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="hlamp-4" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="hlamp-glow-4" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: THREE-ZONE FLEET DISPATCH DECK ARCHITECTURE (y:74..434) -->
      <!-- ================================================================ -->
      <g id="layer-deck-chassis">
        <!-- LEFT CHASSIS: Original Fleet Mooring Zone (x: 18..296) -->
        <rect x="18" y="74" width="278" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="25" y="81" width="264" height="346" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>
        <rect x="34" y="84" width="246" height="22" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="37" y="87" width="240" height="16" rx="2" fill="#182220"/>
        <text x="157" y="99" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">原始舰队停泊区 · stdin (n=3)</text>
        <rect x="32" y="112" width="250" height="258" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.4"/>

        <!-- Left Input Berth Labels (y=168, 250, 332) -->
        <g font-size="9" font-weight="700" class="svg-mono" fill="#8fa09a">
          <rect x="40" y="138" width="234" height="62" rx="5" fill="#111a18" stroke="#3c4741" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="48" y="151" fill="#9d7948">输入 #1 · (10, 5)</text>

          <rect x="40" y="218" width="234" height="62" rx="5" fill="#111a18" stroke="#3c4741" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="48" y="231" fill="#9d7948">输入 #2 · (8, 5)</text>

          <rect x="40" y="298" width="234" height="62" rx="5" fill="#111a18" stroke="#3c4741" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="48" y="311" fill="#9d7948">输入 #3 · (9, 7)</text>
        </g>

        <!-- Bottom-Left: Master Harbor Dispatch Relay Switch -->
        <g transform="translate(32, 376)">
          <rect x="0" y="0" width="250" height="48" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g transform="translate(30, 36)">
            <rect x="-16" y="-24" width="32" height="30" rx="3" fill="#0d1412" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.6" y="-20" width="5.2" height="20" rx="1.6" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-20" r="3.8" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="3.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-28" r="3" fill="#2c3a34"/>
          </g>
          <text x="150" y="20" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">整体结构体移动原则</text>
          <text x="150" y="37" text-anchor="middle" fill="#8ee6cd" font-size="8.6" class="svg-sans">id 与 energy 同舰绑定，永不拆离</text>
        </g>

        <!-- CENTER CHASSIS: Dual-Key Sorting Dispatch Yard (x: 308..738) -->
        <rect x="308" y="74" width="430" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="315" y="81" width="416" height="346" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <rect x="324" y="84" width="242" height="22" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="327" y="87" width="236" height="16" rx="2" fill="#182220"/>
        <text x="445" y="99" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">双关键字排序调度系统</text>

        <rect id="host-mode-bg" x="574" y="85" width="148" height="20" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="648" y="98.5" text-anchor="middle" fill="#8ee6cd" font-size="9.6" font-weight="700" class="svg-sans">待检状态</text>

        <!-- UPPER DUAL-KEY COMPARATOR MODULES (y: 112..154) -->
        <!-- Comparator 1: Energy Descending (Primary) -->
        <g id="cmp-energy-box" transform="translate(324, 112)">
          <rect id="cmp-en-bg" x="0" y="0" width="194" height="44" rx="5" fill="#101816" stroke="#635943" stroke-width="1.3"/>
          <text x="10" y="14" fill="#edcc83" font-size="9" font-weight="700" class="svg-sans">第一优先 · energy 降序</text>
          <g transform="translate(154, 24)">
            <g id="cmp-en-beam" transform="rotate(0)">
              <rect x="-24" y="-2.5" width="48" height="5" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
              <circle cx="-20" cy="0" r="2.8" fill="#edcc83"/><circle cx="20" cy="0" r="2.8" fill="#edcc83"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="#182220" stroke="#edcc83" stroke-width="1.2"/>
          </g>
          <circle id="cmp-en-led" cx="14" cy="30" r="4" fill="#2c3a34"/>
          <text id="cmp-en-readout" x="26" y="33.5" fill="#8ee6cd" font-size="9.2" font-weight="700" class="svg-mono">e: 待比较</text>
        </g>

        <!-- Comparator 2: Tie-Break ID Ascending (Secondary) -->
        <g id="cmp-id-box" transform="translate(526, 112)">
          <rect id="cmp-id-bg" x="0" y="0" width="196" height="44" rx="5" fill="#101816" stroke="#635943" stroke-width="1.3"/>
          <text x="10" y="14" fill="#8ee6cd" font-size="9" font-weight="700" class="svg-sans">第二优先 · 同分 id 升序</text>
          <g transform="translate(156, 24)">
            <g id="cmp-id-beam" transform="rotate(0)">
              <rect x="-24" y="-2.5" width="48" height="5" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
              <circle cx="-20" cy="0" r="2.8" fill="#8ee6cd"/><circle cx="20" cy="0" r="2.8" fill="#8ee6cd"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="#182220" stroke="#8ee6cd" stroke-width="1.2"/>
          </g>
          <circle id="cmp-id-led" cx="14" cy="30" r="4" fill="#2c3a34"/>
          <text id="cmp-id-readout" x="26" y="33.5" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-mono">id: 待比较</text>
        </g>

        <!-- CENTRAL MULTI-TRACK MECHANICAL DISPATCH PLATFORM (y: 162..368) -->
        <rect x="324" y="162" width="398" height="206" rx="6" fill="url(#enamelRecess)" stroke="#4d483a" stroke-width="1.4"/>

        <!-- Continuous Multi-Track Brass Switchyard Rails (Bridging Left -> Center -> Right!) -->
        <g id="dispatch-rails">
          <!-- Lane 0 (Rank #1, y=194) -->
          <line x1="274" y1="194" x2="770" y2="194" stroke="#2c3732" stroke-width="8"/>
          <line id="rail-0-core" x1="274" y1="194" x2="770" y2="194" stroke="#635943" stroke-width="2.4"/>
          <!-- Lane 1 (Rank #2, y=266) -->
          <line x1="274" y1="266" x2="770" y2="266" stroke="#2c3732" stroke-width="8"/>
          <line id="rail-1-core" x1="274" y1="266" x2="770" y2="266" stroke="#635943" stroke-width="2.4"/>
          <!-- Lane 2 (Rank #3, y=338) -->
          <line x1="274" y1="338" x2="770" y2="338" stroke="#2c3732" stroke-width="8"/>
          <line id="rail-2-core" x1="274" y1="338" x2="770" y2="338" stroke="#635943" stroke-width="2.4"/>

          <!-- Cross-Track Mechanical Switchyard Diagonals -->
          <path d="M 356 338 L 440 194" stroke="#454135" stroke-width="4" fill="none"/>
          <path d="M 480 194 L 580 338" stroke="#454135" stroke-width="4" fill="none"/>
          <path d="M 480 266 L 580 266" stroke="#454135" stroke-width="4" fill="none"/>

          <!-- Central Turntable Ring under Switchyard -->
          <g id="dispatch-turntable" transform="translate(524, 266)">
            <circle cx="0" cy="0" r="68" fill="none" stroke="#4b4537" stroke-width="2" stroke-dasharray="10,6"/>
            <circle cx="0" cy="0" r="56" fill="none" stroke="#36423c" stroke-width="1"/>
          </g>
        </g>

        <!-- SAME-ENERGY TIE-GROUP FINE BRACKET LINE (180ms reveal per levels.json!) -->
        <g id="tie-group-bracket" opacity="0">
          <path d="M 424 234 L 414 234 L 414 358 L 424 358" fill="none" stroke="#edcc83" stroke-width="1.8"/>
          <path d="M 624 234 L 634 234 L 634 358 L 624 358" fill="none" stroke="#edcc83" stroke-width="1.8"/>
          <rect x="462" y="214" width="124" height="16" rx="3" fill="#182220" stroke="#edcc83" stroke-width="1.1"/>
          <text x="524" y="225" text-anchor="middle" fill="#edcc83" font-size="8.8" font-weight="700" class="svg-mono">同能源组 energy = 5</text>
        </g>

        <!-- Bottom-Center: Meshing Dispatch Gears & Narrative Bar -->
        <g transform="translate(324, 376)">
          <rect x="0" y="0" width="398" height="48" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g id="drive-gear-a" transform="translate(26, 24)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="6.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="drive-gear-b" transform="translate(62, 24)">
            <circle cx="0" cy="0" r="11" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <g stroke="#4c381e" stroke-width="1.6">
              <line x1="-13" y1="0" x2="13" y2="0"/><line x1="0" y1="-13" x2="0" y2="13"/>
            </g>
            <circle cx="0" cy="0" r="5" fill="#182220" stroke="#8ee6cd" stroke-width="1"/>
          </g>
          <circle id="step-led" cx="88" cy="17" r="4" fill="#2c3a34"/>
          <text id="step-title" x="98" y="20.5" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">双关键字调度待命</text>
          <text id="step-sub" x="88" y="38" fill="#d9d1be" font-size="9.2" class="svg-sans">energy 降序优先 · 同分按 id 升序编组</text>
        </g>

        <!-- RIGHT CHASSIS: Final Fleet Formation Berths & Central Command Tower (x: 750..1142) -->
        <rect x="750" y="74" width="392" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--desk-edge)" stroke-width="2"/>
        <rect x="757" y="81" width="378" height="346" rx="6" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.45"/>

        <rect x="766" y="84" width="360" height="20" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="769" y="86.5" width="354" height="15" rx="2" fill="#182220"/>
        <text x="946" y="97.5" text-anchor="middle" fill="#edcc83" font-size="10.8" font-weight="700" class="svg-sans" letter-spacing="0.06em">最终舰队编组泊位 · 中央指挥塔</text>

        <!-- ALWAYS-VISIBLE PUBLIC SAMPLE 1 STATUS BAR (Strictly ABOVE Sealing Shutter!) -->
        <g id="public-bar" transform="translate(766, 108)">
          <rect x="0" y="0" width="360" height="34" rx="4" fill="#121b18" stroke="#635943" stroke-width="1.2"/>
          <text x="10" y="14" fill="#edcc83" font-size="8.8" font-weight="700" class="svg-sans">公开首例 public-01</text>
          <text id="pub-order-line" x="10" y="27" fill="#8ee6cd" font-size="9" class="svg-mono">期望: (9,7) → (8,5) → (10,5)</text>
          <circle id="pub-lamp-halo" cx="300" cy="17" r="15" fill="url(#haloGreen)" opacity="0"/>
          <circle id="pub-lamp" cx="300" cy="17" r="7.2" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>
          <text id="pub-lamp-label" x="333" y="20.5" text-anchor="middle" fill="#d9d1be" font-size="9" font-weight="700" class="svg-sans">待检</text>
        </g>

        <!-- FINAL RANKED BERTHS BAY (x: 766..1026, y: 148..372) -->
        <rect x="766" y="148" width="260" height="224" rx="6" fill="url(#enamelRecess)" stroke="#4d483a" stroke-width="1.4"/>

        <!-- Berth #1 (Rank 1: 9, 7) -->
        <g id="berth-0">
          <rect id="berth-bg-0" x="774" y="156" width="244" height="66" rx="5" fill="#111a18" stroke="#635943" stroke-width="1.2"/>
          <text x="782" y="169" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-mono">第 1 席 · 旗舰</text>
          <!-- Mechanical Mooring Lock Clamp (Retracts in Act III!) -->
          <g id="clamp-0" transform="translate(0, 0)">
            <rect x="1002" y="172" width="12" height="34" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle id="clamp-led-0" cx="1008" cy="189" r="3" fill="#fb9873"/>
          </g>
        </g>

        <!-- Berth #2 (Rank 2: 8, 5) -->
        <g id="berth-1">
          <rect id="berth-bg-1" x="774" y="228" width="244" height="66" rx="5" fill="#111a18" stroke="#635943" stroke-width="1.2"/>
          <text x="782" y="241" fill="#8ee6cd" font-size="8.6" font-weight="700" class="svg-mono">第 2 席 · 先锋</text>
          <g id="clamp-1" transform="translate(0, 0)">
            <rect x="1002" y="244" width="12" height="34" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle id="clamp-led-1" cx="1008" cy="261" r="3" fill="#fb9873"/>
          </g>
        </g>

        <!-- Berth #3 (Rank 3: 10, 5) -->
        <g id="berth-2">
          <rect id="berth-bg-2" x="774" y="300" width="244" height="66" rx="5" fill="#111a18" stroke="#635943" stroke-width="1.2"/>
          <text x="782" y="313" fill="#c9be9e" font-size="8.6" font-weight="700" class="svg-mono">第 3 席 · 护卫</text>
          <g id="clamp-2" transform="translate(0, 0)">
            <rect x="1002" y="316" width="12" height="34" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle id="clamp-led-2" cx="1008" cy="333" r="3" fill="#fb9873"/>
          </g>
        </g>

        <!-- FAR-RIGHT CENTRAL COMMAND TOWER SPIRE (x: 1034..1128, y: 148..424) -->
        <g id="central-command-tower">
          <rect x="1034" y="148" width="94" height="276" rx="6" fill="#111917" stroke="#7d643d" stroke-width="1.5"/>
          <!-- Tower Summit Beacon & Rotating Radar Dish -->
          <g transform="translate(1081, 178)">
            <circle id="cmd-beacon-halo" cx="0" cy="-14" r="24" fill="url(#haloGreen)" opacity="0"/>
            <line x1="0" y1="-14" x2="0" y2="12" stroke="url(#brassV)" stroke-width="3"/>
            <g id="cmd-radar" transform="rotate(0)">
              <path d="M -22 -4 Q 0 10 22 -4" fill="none" stroke="#edcc83" stroke-width="2.2"/>
              <line x1="-26" y1="2" x2="26" y2="2" stroke="#9d7948" stroke-width="1.3"/>
            </g>
            <circle id="cmd-beacon" cx="0" cy="-14" r="4.5" fill="#4a5a54" stroke="#edcc83" stroke-width="1"/>
          </g>

          <!-- Armored Command Bridge Housing -->
          <polygon points="1050,214 1112,214 1120,256 1042,256" fill="#1f2e28" stroke="#9d7948" stroke-width="1.4"/>
          <rect id="cmd-bridge-win" x="1054" y="224" width="54" height="14" rx="3" fill="#22352e" stroke="#635943" stroke-width="1"/>
          <text x="1081" y="250" text-anchor="middle" fill="#edcc83" font-size="8.2" font-weight="700" class="svg-mono">CMD TOWER</text>

          <!-- Vertical 3-Segment Energy Core Conduit inside Command Tower -->
          <rect x="1073" y="262" width="16" height="148" rx="4" fill="#0b1210" stroke="#635943" stroke-width="1.2"/>
          <rect id="tower-pipe-0" x="1076" y="268" width="10" height="40" rx="2" fill="#b9f6a1" opacity="0.12"/>
          <rect id="tower-pipe-1" x="1076" y="316" width="10" height="40" rx="2" fill="#8ee6cd" opacity="0.12"/>
          <rect id="tower-pipe-2" x="1076" y="364" width="10" height="40" rx="2" fill="#edcc83" opacity="0.12"/>
        </g>

        <!-- Lower-Right Acceptance Card (x: 766..1026, y: 378..424) -->
        <rect id="accept-card-bg" x="766" y="378" width="260" height="46" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.3"/>
        <circle id="accept-halo" cx="783" cy="401" r="14" fill="url(#haloGreen)" opacity="0"/>
        <circle id="accept-led" cx="783" cy="401" r="5.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.1"/>
        <text id="accept-title" x="796" y="396" fill="#f4edda" font-size="11" font-weight="700" class="svg-sans">指挥港待检</text>
        <text id="accept-line1" x="796" y="414" fill="#8ee6cd" font-size="9" class="svg-mono">期望: 9 7 | 8 5 | 10 5</text>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: THREE INDIVISIBLE STRUCT CREW FLOATING AIRSHIPS         -->
      <!-- Each vessel moves as ONE complete struct { id, energy } body!    -->
      <!-- ================================================================ -->
      <g id="layer-fleet-ships">
        <!-- AIRSHIP 1: id = 10, energy = 5 (Initially Input #1 at x=158, y=172) -->
        <g id="ship-10" transform="translate(158, 172)">
          <!-- Engine Thruster Plume (Ignites in Act III Launch!) -->
          <polygon id="thruster-10" points="-78,-8 -134,0 -78,8" fill="url(#thrusterGrad)" opacity="0"/>
          <ellipse id="ship-10-halo" cx="0" cy="0" rx="84" ry="28" fill="url(#haloGold)" opacity="0"/>
          <!-- Tail Stabilizer Fins -->
          <polygon points="-68,-5 -82,-18 -72,-2" fill="#2a3c34" stroke="#8b6f42" stroke-width="1"/>
          <polygon points="-68,5 -82,18 -72,2" fill="#2a3c34" stroke="#8b6f42" stroke-width="1"/>
          <!-- Main Brass-Ribbed Dirigible Hull -->
          <path d="M -72 0 C -68 -20, -28 -23, 24 -22 C 56 -21, 74 -11, 80 0 C 74 11, 56 21, 24 22 C -28 23, -68 20, -72 0 Z"
                fill="url(#shipHullStd)" stroke="url(#brassV)" stroke-width="1.8"/>
          <line x1="-66" y1="0" x2="75" y2="0" stroke="#8b693b" stroke-width="1" opacity="0.6"/>
          <!-- Welded Unified Struct Plaques: ID 10 + PWR 5 -->
          <rect x="-54" y="-13" width="48" height="26" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
          <text x="-30" y="-2" text-anchor="middle" fill="#2f665a" font-size="7.2" font-weight="700" class="svg-mono">ID</text>
          <text x="-30" y="10" text-anchor="middle" fill="#182220" font-size="13.5" font-weight="700" class="svg-mono">10</text>

          <rect x="-1" y="-13" width="60" height="26" rx="4" fill="#101816" stroke="#8b693b" stroke-width="1.1"/>
          <text x="12" y="-2" fill="#edcc83" font-size="7" font-weight="700" class="svg-mono">PWR 5</text>
          <rect x="6" y="3" width="46" height="7" rx="2" fill="#1d2b26"/>
          <rect x="7" y="4" width="32" height="5" rx="1.5" fill="url(#energyGreen)"/>
          <circle id="ship-10-led" cx="69" cy="0" r="3" fill="#edcc83"/>
        </g>

        <!-- AIRSHIP 2: id = 8, energy = 5 (Initially Input #2 at x=158, y=252) -->
        <g id="ship-8" transform="translate(158, 252)">
          <polygon id="thruster-8" points="-78,-8 -134,0 -78,8" fill="url(#thrusterGrad)" opacity="0"/>
          <ellipse id="ship-8-halo" cx="0" cy="0" rx="84" ry="28" fill="url(#haloSea)" opacity="0"/>
          <polygon points="-68,-5 -82,-18 -72,-2" fill="#2a3c34" stroke="#8b6f42" stroke-width="1"/>
          <polygon points="-68,5 -82,18 -72,2" fill="#2a3c34" stroke="#8b6f42" stroke-width="1"/>
          <path d="M -72 0 C -68 -20, -28 -23, 24 -22 C 56 -21, 74 -11, 80 0 C 74 11, 56 21, 24 22 C -28 23, -68 20, -72 0 Z"
                fill="url(#shipHullStd)" stroke="url(#brassV)" stroke-width="1.8"/>
          <line x1="-66" y1="0" x2="75" y2="0" stroke="#8b693b" stroke-width="1" opacity="0.6"/>
          <!-- Welded Unified Struct Plaques: ID 8 + PWR 5 -->
          <rect x="-54" y="-13" width="48" height="26" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
          <text x="-30" y="-2" text-anchor="middle" fill="#2f665a" font-size="7.2" font-weight="700" class="svg-mono">ID</text>
          <text x="-30" y="10" text-anchor="middle" fill="#182220" font-size="13.5" font-weight="700" class="svg-mono">8</text>

          <rect x="-1" y="-13" width="60" height="26" rx="4" fill="#101816" stroke="#8b693b" stroke-width="1.1"/>
          <text x="12" y="-2" fill="#edcc83" font-size="7" font-weight="700" class="svg-mono">PWR 5</text>
          <rect x="6" y="3" width="46" height="7" rx="2" fill="#1d2b26"/>
          <rect x="7" y="4" width="32" height="5" rx="1.5" fill="url(#energyGreen)"/>
          <circle id="ship-8-led" cx="69" cy="0" r="3" fill="#8ee6cd"/>
        </g>

        <!-- AIRSHIP 3 (HIGHEST ENERGY FLAGSHIP!): id = 9, energy = 7 (Initially Input #3 at x=158, y=332) -->
        <g id="ship-9" transform="translate(158, 332)">
          <polygon id="thruster-9" points="-78,-9 -144,0 -78,9" fill="url(#thrusterGrad)" opacity="0"/>
          <ellipse id="ship-9-halo" cx="0" cy="0" rx="88" ry="30" fill="url(#haloGreen)" opacity="0"/>
          <polygon points="-68,-6 -84,-19 -72,-2" fill="#374c3c" stroke="#edcc83" stroke-width="1.1"/>
          <polygon points="-68,6 -84,19 -72,2" fill="#374c3c" stroke="#edcc83" stroke-width="1.1"/>
          <path d="M -72 0 C -68 -21, -28 -24, 24 -23 C 56 -22, 74 -11, 82 0 C 74 11, 56 22, 24 23 C -28 24, -68 21, -72 0 Z"
                fill="url(#shipHullFlag)" stroke="#edcc83" stroke-width="2.1"/>
          <line x1="-66" y1="0" x2="77" y2="0" stroke="#edcc83" stroke-width="1.2" opacity="0.72"/>
          <!-- Welded Unified Struct Plaques: ID 9 + PWR 7 -->
          <rect x="-54" y="-13" width="48" height="26" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.3"/>
          <text x="-30" y="-2" text-anchor="middle" fill="#1b4d2e" font-size="7.2" font-weight="700" class="svg-mono">ID</text>
          <text x="-30" y="10" text-anchor="middle" fill="#182220" font-size="13.5" font-weight="700" class="svg-mono">9</text>

          <rect x="-1" y="-13" width="60" height="26" rx="4" fill="#101816" stroke="#edcc83" stroke-width="1.2"/>
          <text x="12" y="-2" fill="#b9f6a1" font-size="7.2" font-weight="700" class="svg-mono">PWR 7</text>
          <rect x="6" y="3" width="46" height="7" rx="2" fill="#1d2b26"/>
          <rect x="7" y="4" width="44" height="5" rx="1.5" fill="url(#energyGold)"/>
          <circle id="ship-9-led" cx="71" cy="0" r="3.4" fill="#b9f6a1"/>
        </g>

        <!-- Runtime Error Switchyard Brake & Sparks -->
        <g id="switch-brake" transform="translate(476, 266)" opacity="0">
          <rect x="-18" y="-86" width="36" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-18" y="76" width="36" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-22" y1="-60" x2="-38" y2="-74"/><line x1="22" y1="-60" x2="38" y2="-74"/>
            <line x1="-22" y1="60" x2="-38" y2="74"/><line x1="22" y1="60" x2="38" y2="74"/>
          </g>
        </g>

        <!-- Compile Error Cold Lockout Overlay -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="316" y="196" width="414" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="316" y="324" width="414" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="404" y="222" width="238" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="410" y="228" width="226" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="523" y="256" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="523" y="278" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">舰队调度平台未通电 · 舰艇未移动</text>
            <text x="523" y="294" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- Runtime Error Brake Banner -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="400" y="226" width="246" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="523" y="255" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="523" y="276" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">调度轨道中途刹停 · 编组中止</text>
          <text x="523" y="293" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-sans">未定位具体错误原因，请检查数组边界</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail       -->
      <!-- Placed above ships so right hidden bay is 100% opaquely sealed!  -->
      <!-- ================================================================ -->
      <g id="layer-seal-shutter">
        <g clip-path="url(#shutterBayClip)">
          <g id="hidden-seal-shutter" transform="translate(0, -286)">
            <rect x="758" y="146" width="376" height="282" fill="#261d13"/>
            <rect x="760" y="148" width="372" height="278" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2.2"/>
            <g stroke="#4a361b" stroke-width="1.5">
              <line x1="762" y1="174" x2="1130" y2="174"/>
              <line x1="762" y1="200" x2="1130" y2="200"/>
              <line x1="762" y1="374" x2="1130" y2="374"/>
              <line x1="762" y1="400" x2="1130" y2="400"/>
            </g>
            <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
              <circle cx="776" cy="161" r="4"/><circle cx="1116" cy="161" r="4"/>
              <circle cx="776" cy="413" r="4"/><circle cx="1116" cy="413" r="4"/>
            </g>
            <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
            <rect x="802" y="220" width="288" height="132" rx="6" fill="#182220" stroke="#edcc83" stroke-width="2"/>
            <text x="946" y="246" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
            <text id="sealed-count-text" x="946" y="294" text-anchor="middle" fill="#f4edda" font-size="34" font-weight="700" class="svg-mono">1 / 8</text>
            <text x="946" y="316" text-anchor="middle" fill="#9d7948" font-size="10" class="svg-mono">passed / total · 离线模拟预览</text>
            <rect x="866" y="325" width="160" height="17" rx="8.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.2"/>
            <text x="946" y="337" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
            <rect x="901" y="409" width="90" height="9" rx="3.5" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
          </g>
        </g>
        <rect x="758" y="143" width="376" height="6" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS PLINTH (y: 438..475)         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="438" width="1160" height="37" fill="url(#deskTop)"/>
        <line x1="0" y1="438" x2="1160" y2="438" stroke="#edcc83" stroke-width="1.8" opacity="0.78"/>

        <rect x="18" y="447" width="278" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="157" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 原始舰队 (10,5) (8,5) (9,7)</text>

        <rect x="308" y="447" width="430" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="523" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · energy 降序优先 · 同分 id 升序 (整舰移动)</text>

        <rect x="750" y="447" width="392" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="946" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 舰队编组与中央指挥塔 (Boss 三幕)</text>
      </g>
    </svg>
`,he=ee.find(p=>p.id==="c.structs")?.chapters??[],xe='<style>:host{display:block;width:100%;height:100%}svg{display:block;width:100%;height:100%;user-select:none}.svg-mono{font-family:"Cascadia Code","Consolas",monospace}.svg-sans{font-family:"Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif}.svg-serif{font-family:"Noto Serif SC","Songti SC","STSong",Georgia,serif}</style>',pe={"E-A7-01":{art:ce,mount:le,lessons:[{id:"public_sample",title:"结构体登记"}]},"E-A7-02":{art:de,mount:oe,lessons:[{id:"public_sample",title:"公开样例"},{id:"all_pass",title:"全部符合"},{id:"all_fail",title:"无匹配(NO)"},{id:"order_boundary",title:"边界顺序"}]},"E-A7-03":{art:fe,mount:ae,lessons:[{id:"public_sample",title:"双关键字排序"}]}},Jt="(prefers-reduced-motion: reduce)";function ue({level:p,stage:_,run:l,speed:n,obscured:c,openReport:g,onFinish:E}){const i=pe[p],r=Tt.useRef(null),rt=Tt.useRef(null),B=Tt.useRef(void 0),Lt=Tt.useRef(void 0),[s,R]=Tt.useState(),G=s?.run===l?s.mode:void 0,b=Tt.useMemo(()=>se(p,l,G!==void 0,G),[p,l,G]),[Z,pt]=Tt.useState(),[M,x]=Tt.useState(n===2?2:1),[z,t]=Tt.useState(()=>matchMedia(Jt).matches),[L,e]=Tt.useState(()=>document.hidden),[h,u]=Tt.useState(!0),P=n===0||z,o=c||L||!h,W=Tt.useRef({rate:M,reduced:P,blocked:o,obscured:c,inView:h});Tt.useLayoutEffect(()=>{const k=r.current;if(!k)return;const U=k.shadowRoot??k.attachShadow({mode:"open"});return U.innerHTML=xe+i.art,B.current=i.mount(U),()=>{B.current=void 0,U.replaceChildren()}},[i]),Tt.useLayoutEffect(()=>{const k=matchMedia(Jt);function U(){t(k.matches)}function A(){Lt.current?.clock.setBlocked(document.hidden||W.current.obscured||!W.current.inView),e(document.hidden)}function O(){Lt.current?.clock.setBlocked(!0)}k.addEventListener("change",U),document.addEventListener("visibilitychange",A),window.addEventListener("pagehide",O),window.addEventListener("pageshow",A);let j;return typeof IntersectionObserver<"u"&&rt.current&&(j=new IntersectionObserver(st=>{const yt=!!(st[0]?.isIntersecting??!0);u(yt),Lt.current?.clock.setBlocked(document.hidden||W.current.obscured||!yt)},{threshold:.05}),j.observe(rt.current)),()=>{k.removeEventListener("change",U),document.removeEventListener("visibilitychange",A),window.removeEventListener("pagehide",O),window.removeEventListener("pageshow",A),j?.disconnect()}},[]),Tt.useLayoutEffect(()=>{(n===1||n===2)&&x(n)},[n]),Tt.useLayoutEffect(()=>{W.current={rate:M,reduced:P,blocked:o,obscured:c,inView:h};const k=Lt.current;k&&(k.clock.setRate(M),k.clock.setBlocked(o),P&&!o&&k.clock.seek(k.end))},[M,P,o,c,h]),Tt.useLayoutEffect(()=>{const k=B.current;if(!k)return;const U=k.duration(b.state),A=te(U,j=>{k.draw(j.time,b.state,{passed:b.passed,total:b.total||8},G),pt({...j,view:b,end:U})});Lt.current={clock:A,end:U};const O=W.current;return A.setRate(O.rate),A.setBlocked(O.blocked||document.hidden),O.reduced||U===0?A.seek(U):A.play(),()=>{A.dispose(),Lt.current=void 0}},[b,G,i]),Tt.useEffect(()=>{o||!Z||Z.view!==b||Z.playing||Z.time<Z.end||(b.state==="passed"||b.state==="boss_clear")&&l.state==="result"&&l.report.source!=="trusted_fixture"&&E(l.report)},[o,Z,b,l,E]);const y=Z?.time??0,ut=Z?.end??0,nt=!!Z?.playing,q=o||P||ut===0,V=()=>Lt.current?.clock;return T.jsxs("div",{className:"fleet-stage","data-scene":p,"data-fleet-state":b.state,"data-fleet-art":"ready","data-conceal-public":b.sealed?"":void 0,children:[T.jsx("div",{className:"fleet-frame",ref:rt,children:T.jsx("div",{className:"fleet-art","data-sealed":b.sealed?"":void 0,ref:r})}),T.jsxs("div",{className:"fleet-status",children:[T.jsxs("p",{role:"status",children:[T.jsx("strong",{children:b.status}),b.count&&T.jsxs("span",{children:["通过 ",b.count," 组用例"]})]}),b.caption&&T.jsx("p",{children:b.caption}),b.state==="boss_clear"&&T.jsx("p",{children:re[ne(y)]})]}),T.jsxs("div",{className:"fleet-controls",children:[T.jsxs("div",{className:"fleet-buttons",role:"group","aria-label":"动画播放",children:[T.jsx("button",{type:"button",disabled:q,onClick:()=>nt?V()?.pause():V()?.play(y>=ut),children:nt?"暂停":y>=ut?"重播":"播放"}),T.jsx("button",{type:"button",disabled:q||y<=0,onClick:()=>V()?.seek(y-.1),children:"后退一步"}),T.jsx("button",{type:"button",disabled:q||y>=ut,onClick:()=>V()?.seek(y+.1),children:"前进一步"}),T.jsx("button",{type:"button",disabled:q||y>=ut,onClick:()=>V()?.seek(ut),children:"跳至终帧"})]}),T.jsxs("div",{className:"fleet-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(k=>T.jsxs("button",{type:"button","aria-pressed":M===k&&!P,disabled:P||o,onClick:()=>x(k),children:[k,"×"]},k)),P&&T.jsx("small",{children:"减少动态效果"})]}),T.jsxs("label",{className:"fleet-scrubber",children:["动画进度",T.jsx("input",{type:"range",min:0,max:ut,step:"any",value:y,disabled:q,onChange:k=>V()?.seek(Number(k.currentTarget.value))}),T.jsxs("span",{children:[y.toFixed(2)," / ",ut.toFixed(2)," s"]})]}),T.jsxs("div",{className:"fleet-buttons",role:"group","aria-label":"教学演示",children:[i.lessons.map(k=>T.jsxs("button",{type:"button","aria-pressed":G===k.id,disabled:o||l.state==="pending"||P&&G===k.id,onClick:()=>G===k.id?V()?.play(!0):R({run:l,mode:k.id}),children:["演示",k.title]},k.id)),G&&T.jsx("button",{type:"button",disabled:o,onClick:()=>R(void 0),children:"结束演示"}),l.state!=="idle"&&T.jsx("button",{type:"button",onClick:g,children:"判题报告"})]})]}),!b.sealed&&T.jsxs("details",{className:"fleet-reading",children:[T.jsx("summary",{children:"结构体技能书全文"}),he.map(k=>T.jsxs("details",{children:[T.jsx("summary",{children:k.title}),k.blocks.map((U,A)=>U.code?T.jsx("pre",{children:T.jsx("code",{children:U.text})},A):T.jsx("p",{children:U.text},A))]},k.title))]}),!b.sealed&&T.jsxs("details",{className:"fleet-sample",open:b.visible?!0:void 0,children:[T.jsx("summary",{children:b.visible?"公开样例回执":"公开样例"}),T.jsxs("div",{className:"console-results",children:[T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例输入"}),T.jsx("pre",{children:_.stdin})]}),b.visible&&T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例实际输出"}),T.jsx("pre",{children:b.visible.stdout||"（空）"})]}),T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例预期输出"}),T.jsx("pre",{children:b.visible?.expected??_.stdout})]})]})]})]})}export{ue as FleetStage};
