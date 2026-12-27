import{r as Wt,j as T,c as Re}from"./main-BxeYHnjk.js";import{s as Se}from"./index-DZ_an_6q.js";const Ee={"E-A6-01":{idle_fault:"目标内存舱初值滞留，指针坐标臂待命。",demo_guide:"教学示意：按坐标 A 定位并解引用写入新值。",compile_error:"编译冷态锁定，坐标控制器未能通电装配。",runtime_error:"坐标臂运行异常触发抱闸，请检查指针访问。",public_mismatch_1:"公开样例目标值未更新，结果与预期不符。",public_mismatch_2:"公开复测读数仍有偏差，请核对解引用写入。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"坐标写入校验一致，内存维修站恢复运行！"},"E-A6-02":{idle_fault:"左右内存舱数值错位，双臂夹爪待机中。",demo_guide:"教学示意：经临时舱三步复制完成两舱互换。",compile_error:"编译冷态锁定，双臂交换接口未通过检查。",runtime_error:"交换机械臂中途抱闸，执行已紧急中止。",public_mismatch_1:"公开交换结果与预期不符，请核对两舱数值。",public_mismatch_2:"复测结果仍有偏差，请核对值复制与同址保护。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",passed:"双舱数值交换准确，交换机械臂修复完成！"},"E-A6-03":{idle_fault:"中央内存核心停摆，连续阵列等待扫描修复。",demo_guide:"教学示意：沿合法偏移逐项解引用并累加。",compile_error:"核心程序编译拒签，扫描导轨冷态锁定。",runtime_error:"扫描臂中途机械抱闸，核心校验已中断。",public_mismatch_1:"公开阵列总和与预期不符，请核对扫描结果。",public_mismatch_2:"公开复测累计值偏差，请检查边界与空输入。",hidden_fail:"首例通过，密封校验 {passed}/{total} 触发告警。",boss_clear:"扫描与链路全数贯通，中央内存核心复苏！"}},Ce=["内存扫描验收完成。","修复数据就绪，核心链路贯通。","中央内存核心恢复运行。"];function Be(St){return St<2.8?0:St<5.8?1:2}function Ge(St,E,o=!1,r="public"){const s=E.state==="result"&&E.report.source!=="trusted_fixture"?E.report:void 0,g=s?.caseScope==="hidden"&&s.status!=="passed";let R="idle_fault",t="";if(g)R="hidden_fail";else if(o)R="demo_guide",St==="E-A6-03"&&r==="null_zero"&&(t="教学示意：n = 0 且 p = NULL 时直接返回 0（零解引用）。");else if(s?.status==="passed")R=s.mode==="sample"?"demo_guide":St==="E-A6-03"?"boss_clear":"passed",s.mode==="sample"&&(t="公开样例通过");else if(s?.status==="compile_error"||s?.status==="compile_timeout")R="compile_error";else if(s&&["runtime_error","timeout","memory_limit","output_limit"].includes(s.status))R="runtime_error";else if(s)if(s.stage==="compare"&&!s.caseScope&&s.message)R="compile_error",t=s.message;else if(s.visible&&["wrong_answer","no_output"].includes(s.status)){const C=s.visible.stdout.trim().split(/\s+/).filter(Boolean).join(" ");if(St==="E-A6-01")R=C==="9"?"public_mismatch_2":"public_mismatch_1";else if(St==="E-A6-02")R=C==="3 8"?"public_mismatch_2":"public_mismatch_1";else{const I=Number(C);R=Number.isFinite(I)&&I>5?"public_mismatch_2":"public_mismatch_1"}}else R="idle_fault",t=s.message||"请查看判题报告";const e=s?.passed??0,Kt=s?.total??0,f=s?e+" / "+Kt:"",Dt=Ee[St],l=g?Dt.hidden_fail.replace("{passed}",String(e)).replace("{total}",String(Kt)):t||Dt[R];return{state:R,sealed:g,count:f,passed:e,total:Kt,status:g?"隐藏测试未通过，回执已密封":l,caption:g?l:"",visible:!g&&!o?s?.visible:void 0}}function Te(St){const E=(b,z,y)=>b<z?z:b>y?y:b,o=(b,z,y)=>b+(z-b)*y,r=(b,z,y)=>z===b?1:E((y-b)/(z-b),0,1),s=b=>1-Math.pow(1-E(b,0,1),3),g=b=>{const z=E(b,0,1);return z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2},R=b=>{const z=E(b,0,1),y=1.35;return 1+(y+1)*Math.pow(z-1,3)+y*Math.pow(z-1,2)},t=b=>St.getElementById(b),e={stageContainer:t("stageContainer"),obscuredVeil:t("obscuredVeil"),playbackBadge:t("playbackBadge"),scrubber:t("scrubber"),timeReadout:t("timeReadout"),btnPlayPause:t("btnPlayPause"),btnStepBack:t("btnStepBack"),btnStepFwd:t("btnStepFwd"),btnReplay:t("btnReplay"),btnEnd:t("btnEnd"),btnObscured:t("btnObscured"),telState:t("telState"),telRaf:t("telRaf"),telSpeed:t("telSpeed"),telVis:t("telVis"),telIo:t("telIo"),telObs:t("telObs"),vlamps:[0,1,2,3,4].map(b=>t("vlamp-"+b)),vlampGlows:[0,1,2,3,4].map(b=>t("vlamp-glow-"+b)),bayBStatus:t("bay-b-status"),bayCStatus:t("bay-c-status"),bayAHalo:t("bay-a-halo"),bayAFrame:t("bay-a-frame"),addrABox:t("addr-a-box"),addrAHalo:t("addr-a-halo"),bayASub:t("bay-a-sub"),bayADerefTag:t("bay-a-deref-tag"),cellADrum:t("cell-a-drum"),bayALed:t("bay-a-led"),bayADockHalo:t("bay-a-dock-halo"),bayADockRing:t("bay-a-dock-ring"),addrBusCore:t("addr-bus-core"),addrTokenA:t("addr-token-a"),vscrewThreads:t("vscrew-threads"),ptrSightline:t("ptr-sightline"),locatorCarriage:t("locator-carriage"),derefArmExtend:t("deref-arm-extend"),derefArrowGlow:t("deref-arrow-glow"),armLed:t("arm-led"),armLockPin:t("arm-lock-pin"),gantryBrake:t("gantry-brake"),brakeSparks:t("brake-sparks"),hostModeBg:t("host-mode-bg"),hostModeText:t("host-mode-text"),pRegBox:t("p-reg-box"),pRegHalo:t("p-reg-halo"),pRegVal:t("p-reg-val"),pGear:t("p-gear"),pLed:t("p-led"),vRegVal:t("v-reg-val"),vPlunger:t("v-plunger"),vLed:t("v-led"),coordDialNeedle:t("coord-dial-needle"),derefConduitCore:t("deref-conduit-core"),derefExprText:t("deref-expr-text"),derefResLed:t("deref-res-led"),derefResText:t("deref-res-text"),driveRpmText:t("drive-rpm-text"),relayKnife:t("relay-knife"),relayLed:t("relay-led"),relayStatusTxt:t("relay-status-txt"),driveGearA:t("drive-gear-a"),driveGearB:t("drive-gear-b"),driveGearC:t("drive-gear-c"),valueCapsule:t("value-capsule"),compileLockOverlay:t("compile-lock-overlay"),compileBoltBar:t("compile-bolt-bar"),runtimeBrakeOverlay:t("runtime-brake-overlay"),pubActualLine:t("pub-actual-line"),pubLamp:t("pub-lamp"),pubLampHalo:t("pub-lamp-halo"),pubLampLabel:t("pub-lamp-label"),integrityNeedle:t("integrity-needle"),outputSlip:t("output-slip"),outputSlipText:t("output-slip-text"),acceptCardBg:t("accept-card-bg"),acceptHalo:t("accept-halo"),acceptLed:t("accept-led"),acceptTitle:t("accept-title"),acceptLine1:t("accept-line1"),acceptLine2:t("accept-line2"),hiddenSealShutter:t("hidden-seal-shutter"),sealedCountText:t("sealed-count-text"),benchRightNote:t("bench-right-note")},Kt=new Map;function f(b,z){b&&Kt.get(b)!==z&&(Kt.set(b,z),b.textContent=z)}const Dt=new Map;function l(b,z,y){if(!b)return;const P=b.id+"|"+z;Dt.get(P)!==y&&(Dt.set(P,y),b.setAttribute(z,y))}const C=148,I=262,A=204,ht={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.2,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let xt={passed:1,total:8};function Xt(b,z){const P=(ht[b]||ht.demo_guide).duration,n=E(z,0,P);let k=C,a=0,O=.2,B="#2c3a34",c=0,S=1,et=0,gt=0,st=0,$=410,m=0,M="#8ee6cd",_="#9d7948",lt=0,ft="初值 2 · 等待 *p 写入",qt="原调用方变量",at=0,Et="#2c3a34",It=0,oe="非目标 · 保持不变",te="非目标 · 保持不变",Pt="--",_t=0,Mt="#2c3a34",Jt=0,q="--",ct=0,X="#2c3a34",J=-105,Ht=0,mt="*p = v  (待锁定坐标)",V="#2c3a34",G="等待传入合法地址 &x 与新值 v",Qt=0,Vt=720,Z=262,U=-38,H="#2c3a34",bt="STANDBY",K=0,W="待机 · 0 RPM",zt="待检状态",Ct="#8ee6cd",Bt="#635943",Lt="当前调用方 x: 2",rt="#2a3832",pt="url(#haloGreen)",Y=0,F="待检",dt=-68,jt=-38,Yt="x = 7",Gt="#635943",Ft="#2a3832",vt="url(#haloGreen)",Tt=0,it="内存站待检",nt="期望: 调用方 x 由 2 变为 7",Nt="通过 *p 改写原变量 · p 存地址 A",N=-184,D=0,At=-40,Rt=0,kt=0,ut=0,tt="STAGE III · 写入验收与内存修复";const j=[0,0,0,0,0];if(b==="idle_fault"){const v=.5+.5*Math.sin(n/P*Math.PI*2);zt="待检 · 未接通指针",Ct="#fb9873",Bt="#945640",tt="STAGE III · 内存坐标站待修复",U=-34+Math.sin(n/P*Math.PI*2)*2.5,H=v>.5?"#fb9873":"#5a3428",bt="UNLINKED",B=v>.5?"#8b4b38":"#4b332b",J=-96+Math.sin(n/P*Math.PI*2)*4,dt=-64+Math.sin(n/P*Math.PI*2)*5,G="定位臂锁定待命 · 等待 set_value(int *p, int v)",rt="#4a332b",F="待检",Gt="#7d5342",Ft="#fb9873",vt="url(#haloRust)",Tt=.2+.25*v,it="内存站待检 · 目标仓未写入",nt="目标仓地址 A (x) 仍为初值 2",Nt="请观看指针教学示意或提交代码验收",j[2]=1.2+.25*v}else if(b==="demo_guide"){zt="教学示意 · 非实测",Ct="#8ee6cd",Bt="#8ee6cd",tt="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const v=r(0,.75,n);for(let p=0;p<5;p++)j[p]=E(r(.06*p,.06*p+.26,n),0,.68);if(U=o(-38,16,R(r(.05,.45,n))),H=v>.45?"#8ee6cd":"#edcc83",bt=v>.45?"DEMO ON":"WARMUP",c=o(0,-14,s(r(.2,.55,n))),S=1-s(r(.3,.58,n)),q=v>.45?"7":"--",X=v>.5?"#edcc83":"#2c3a34",B="#8ee6cd",W="教学示意 · 准备取址",n<.75)V="#8ee6cd",G="准备调用 set_value(&x, 7) · 参数 v=7 就绪";else if(n>=.75&&n<2.05){const p=n-.75,L=s(r(0,.45,p));lt=.88*L,m=.55*L,M="#8ee6cd",gt=s(r(.25,.75,p));const w=g(r(.35,1.15,p));st=p>=.3?1:0,$=o(410,460,w),ft="正在读取地址铭牌 &x = A",mt="&x → 坐标 A",V="#8ee6cd",G="步骤 1/5：读取目标单元地址 &x，得到符号坐标 A",K=w*60,W="步骤 1 · 读取地址 &x"}else if(n>=2.05&&n<3.35){const p=n-2.05;lt=.5,gt=1;const L=s(r(0,.65,p));Pt="A",Jt=.85*Math.sin(E(p/1.1,0,1)*Math.PI),_t=L*140,Mt="#8ee6cd",J=o(-105,0,R(r(.2,.95,p))),K=60+L*80,ft="地址 A 已传入指针 p",mt="p = A  (p 存地址，非副本)",V="#8ee6cd",G="步骤 2/5：指针 p 保存地址 A（p 存坐标，不存值 2）",W="步骤 2 · 坐标锁对齐 A"}else if(n>=3.35&&n<4.75){const p=n-3.35;gt=1,Pt="A",_t=140,Mt="#8ee6cd",J=0;const L=g(r(0,.8,p));k=o(C,I,L),K=140+L*140;const w=s(r(.8,1,p));a=o(0,-15,w),O=o(.25,1,w),et=w,It=.85*w,m=.85*w,M="#8ee6cd",Et=w>.5?"#8ee6cd":"#2c3a34",ft=w>.5?"定位臂已锁入坐标 A (*p)":"定位臂正按 p=A 寻址…",qt=w>.5?"*p 即此变量 x":"原调用方变量",mt="*p → 锁定坐标 A 的变量 x",V="#8ee6cd",G="步骤 3/5：定位臂按 p=A 锁定目标仓，*p 对应原变量 x",W=w>.5?"200ms 箭头锁定目标仓 A":"垂直导轨寻址中…"}else if(n>=4.75&&n<6.55){const p=n-4.75;if(gt=1,Pt="A",_t=140,Mt="#b9f6a1",X="#b9f6a1",J=0,k=I,a=-15,O=1,et=1,It=.85,Ht=1,ct=Math.sin(E(p/.65,0,1)*Math.PI)*9,p<.8){const L=g(p/.8);Qt=1,Vt=o(630,316,L),Z=262,at=0,m=.8,M="#edcc83",ft="正在经 *p 通道注入新值 7…",mt="*p = 7  (写入传输中)",V="#edcc83",G="步骤 4/5：解引用 *p = 7，新值 7 沿定位臂注入目标仓 A",K=280+L*80,W="解引用写入 *p = 7"}else{const L=g(r(.8,.98,p));at=L,m=.95,M="#b9f6a1",_="#b9f6a1",Et="#b9f6a1",ft="原变量 x 已由 2 翻转为 7",qt="*p = 7 已生效",Lt=L>.5?"当前调用方 x: 7":"当前调用方 x: 2",dt=o(-68,22,s(r(.9,1.5,p))),K=360,mt="*p = 7  →  x 变为 7",V="#b9f6a1",G="步骤 4/5：180ms 数值翻转完成，原调用方变量 x = 7",W="写入落位 · 180ms 翻盘"}}else{const p=n-6.55;gt=1,Pt="A",_t=140,Mt="#8ee6cd",X="#8ee6cd",J=0,k=I,a=o(-15,-4,s(r(0,.45,p))),O=.72,et=.9,Ht=1,at=1,m=.65,M="#8ee6cd",_="#8ee6cd",Et="#8ee6cd",ft="原变量 x 已更新为 7",qt="x = 7 (坐标 A)",oe="核验确认：y=9 未改变 ✓",te="核验确认：z=4 未改变 ✓",K=360,W="教学收束 · 邻仓 B/C 未变",mt="p=A (地址) | *p=7 (原变量)",V="#8ee6cd",G="步骤 5/5：原变量 x 变为 7，邻仓 B(9)、C(4) 保持不变",jt=o(-38,0,R(r(.18,.72,p))),Yt="x = 7",Lt="当前调用方 x: 7",dt=o(22,34,s(r(0,.7,p)));const L=s(r(.35,1.3,p));for(let w=0;w<5;w++)j[w]=o(.68,.92,L);rt="#8ee6cd",pt="url(#haloSea)",Y=.72*L,F="示意通过",Gt="#8ee6cd",Ft="#8ee6cd",vt="url(#haloSea)",Tt=.65*L,it="教学示意完成 · x 变为 7",nt="p 存坐标 A · *p 改写原变量 (B/C 未变)",Nt="逐拍轨迹为教学示意 · 不发放正式奖励"}}else if(b==="compile_error"){zt="冷态锁止 · 编译失败",Ct="#fb9873",Bt="#fb9873",tt="STAGE III · 编译未通过（冷态锁定）",c=0,S=1,B="#58352b",at=0;const v=r(0,.22,n),p=r(.22,.45,n),L=n>.2&&n<.42?Math.sin((n-.2)*68)*(1-(n-.2)/.22)*3:0;if(U=-38+s(v)*9-s(p)*9+L,H="#5e3328",bt="LOCKED",D=E(r(.22,.4,n),0,1),At=o(-40,0,R(r(.26,.78,n))),W="冷态锁止 · 0 RPM",V="#fb9873",G="编译拒签 · 指针控制器与定位臂未通电",n>=.72){const w=s(r(.72,1.15,n));j[2]=1.85*w,Lt="当前调用方 x: [未运行]",rt="#fb9873",pt="url(#haloRust)",Y=.65*w,F="拒签",Gt="#fb9873",Ft="#fb9873",vt="url(#haloRust)",Tt=.68*w,it="冷态锁止 · 编译失败",nt="函数签名或语法未通过 · 未执行写入",Nt="请检查 void set_value(int *p, int v)"}}else if(b==="runtime_error"){zt="运行抱闸 · 中途冻结",Ct="#fb9873",Bt="#fb9873",tt="STAGE III · 运行时机械抱闸";const v=s(r(0,.6,n));for(let p=0;p<5;p++)j[p]=n<1.75?.55*v:.12;if(U=n<1.75?o(-38,16,v):o(16,-24,s(r(1.75,2.15,n))),H=n<1.75?"#8ee6cd":"#fb9873",bt=n<1.75?"RUNNING":"TRIPPED",c=o(0,-14,s(r(.15,.5,n))),S=1-s(r(.25,.5,n)),Pt=n>=.45?"A":"--",q=n>=.45?"7":"--",Mt=n<1.75?"#8ee6cd":"#fb9873",X=n<1.75?"#edcc83":"#fb9873",J=o(-105,-24,s(r(.4,1.3,n))),n>=.65&&n<1.75){const p=g((n-.65)/1.1);k=o(C,A,p),K=p*150,B="#edcc83",V="#edcc83",G="定位臂沿坐标导轨寻址运行中…",W="垂直导轨传动中…"}else if(n>=1.75){const p=n-1.75,L=p<.3?Math.sin(p*48)*(1-p/.3)*3.8:0;k=A+L,K=150,B="#fb9873",kt=s(r(1.75,1.96,n)),ut=n<2.38?E(1-(n-1.75)/.63,0,1):0,Rt=s(r(1.95,2.38,n)),W="紧急抱闸 · 导轨锁死",V="#fb9873",G="运行异常抱闸 · 未完成有效内存写入",j[1]=1.95,j[3]=1.95;const w=s(r(2,2.5,n));Lt="当前调用方 x: [运行中断]",rt="#fb9873",pt="url(#haloRust)",Y=.68*w,F="中断",Gt="#fb9873",Ft="#fb9873",vt="url(#haloRust)",Tt=.7*w,it="运行中断 · 机械抱闸冻结",nt="定位臂中途刹停 · 写入中止",Nt="未定位具体源码行，请检查指针访问安全"}}else if(b==="public_mismatch_1"||b==="public_mismatch_2"){const v=b==="public_mismatch_1",p=v?"2":"9";zt=v?"公开差异 · 实测 2":"公开差异 · 实测 9",Ct="#fb9873",Bt="#fb9873",tt="STAGE III · 公开输出差异（非源码归因）";const L=s(r(0,.75,n));for(let w=0;w<5;w++)j[w]=.5*L;if(U=o(-38,16,L),H="#8ee6cd",bt="ACTIVE",c=o(0,-14,L),S=1-L,gt=L,Pt=L>.35?"A":"--",q=L>.35?"7":"--",Mt="#8ee6cd",X="#edcc83",J=o(-105,0,L),n>=.75&&n<2.25){const w=(n-.75)/1.5,ot=w<.5?g(w*2):g((1-w)*2);k=o(C,I,ot),K=w*220,B="#edcc83",mt="正在读取调用方 x 核验结果…",V="#edcc83",G="正在比对公开样例写入后结果…",W="公开样例汇总核验",v||(at=o(0,2,g(r(1.35,1.9,n))))}else if(n>=2.25){k=C,K=220,at=v?0:2,_="#fb9873",Et="#fb9873",ft=v?"调用方 x 仍为初值 2 (未生效)":"调用方 x 实测为 9 (≠ 期望 7)";const w=s(r(2.45,3.2,n));j[2]=1.95*w,j[4]=1.95*w,dt=o(-68,-50,w),jt=o(-38,0,R(r(2.35,2.95,n))),Yt="x = "+p,Lt="当前调用方 x: "+p,mt="实测 x = "+p+" ≠ 期望 7",V="#fb9873",G=v?"公开结果差异：调用方 x 仍为 2，未变为 7":"公开结果差异：调用方 x 为 9，不等于期望 7",W="核验不符 · 写入未达标",rt="#fb9873",pt="url(#haloRust)",Y=.72*w,F="差异",Gt="#fb9873",Ft="#fb9873",vt="url(#haloRust)",Tt=.72*w,it=v?"公开验收未通过 · 原值未改":"公开验收未通过 · 写入值不符",nt="期望: 7  |  预览实测: "+p,Nt="仅反映公开输出差异，不推断具体源码行"}}else if(b==="hidden_fail"){zt="公开通过 · 隐藏密封",Ct="#edcc83",Bt="#edcc83",tt="STAGE III · 隐藏区已密封（离线模拟预览）";const v=s(r(0,1.35,n));for(let p=0;p<3;p++)j[p]=.85*v;if(U=o(-38,16,s(r(0,.45,n))),H="#b9f6a1",bt="PUB PASS",c=o(0,-14,s(r(0,.42,n))),S=1-s(r(.1,.42,n)),gt=1,Pt="A",q="7",Mt="#b9f6a1",X="#b9f6a1",J=0,n<1.35){const p=n<.675?g(n/.675):g((1.35-n)/.675);k=o(C,I,p),K=n/1.35*220}else k=C,K=220;if(at=g(r(.85,1.03,n)),_="#b9f6a1",Et="#b9f6a1",ft="public-01: x 已变为 7",jt=o(-38,0,R(r(1.15,1.58,n))),Yt="x = 7",dt=46,n>=1.35&&(Lt="当前调用方 x: 7",rt="#b9f6a1",pt="url(#haloGreen)",Y=.85,F="公开通过",Gt="#b9f6a1",Ft="#b9f6a1",vt="url(#haloGreen)",Tt=.6,it="公开首例通过 · 进入隐藏区",nt="public-01 (2, v=7 → 7) 已通过",Nt="即将降下隐藏测例密封隔板"),mt="public-01 已通过 (x = 7)",V="#b9f6a1",G="公开首例已通过 · 切换隐藏边界密封区",W="公开通过 · 切换密封验收",n>=1.8){const p=g(r(1.8,3.2,n)),L=n>3.2&&n<3.48?-Math.sin(r(3.2,3.48,n)*Math.PI)*3.5:0;N=o(-184,0,p)+L,j[3]=1.9*s(r(2.95,3.7,n)),j[4]=1.9*s(r(3.1,3.85,n)),n>=3.2&&(V="#edcc83",G="公开通过 · 隐藏测例未全过（隔板密封）",W="密封隔板闭合 · 隐藏细节屏蔽")}}else if(b==="passed"){zt="验收通过 · 内存修复",Ct="#b9f6a1",Bt="#b9f6a1",tt="STAGE III · 全量契约核验通过";const v=s(r(0,.72,n));if(U=o(-38,16,R(r(.05,.52,n))),H="#b9f6a1",bt="ONLINE",c=o(0,-14,v),S=1-v,gt=v,Pt=v>.35?"A":"--",q=v>.35?"7":"--",_t=v*180,Mt="#b9f6a1",X="#b9f6a1",B="#b9f6a1",J=o(-105,0,R(r(.2,.8,n))),n>=.72&&n<1.95){const p=g(r(.72,1.45,n));k=o(C,I,p);const L=s(r(1.45,1.65,n));a=o(0,-15,L),O=o(.25,1,L),et=L,It=.8*L,K=p*280,Ht=L,mt="核验写入: *p = 7 → 坐标 A",V="#8ee6cd",G="正在核验调用方内存仓 A 的写入结果…",W="定位对接 · 核验写入";for(let w=0;w<5;w++)j[w]=.35*v}else if(n>=1.95){const p=g(r(1.95,2.13,n));at=p;const L=g(r(2.35,3,n));k=I,a=o(-15,-4,L),O=.85,et=1,Ht=1,K=360;const w=s(r(2.13,2.9,n));m=.9*w,M="#b9f6a1",_="#b9f6a1",Et="#b9f6a1",It=.75*w,ft="验收确认: 原变量 x = 7",qt="内存仓 A 已修复",oe="邻仓 y=9 完整无损 ✓",te="邻仓 z=4 完整无损 ✓",Lt=p>.5?"当前调用方 x: 7":"当前调用方 x: 2",jt=o(-38,0,R(r(2.38,2.98,n))),Yt="x = 7",mt="验收通过: x 由 2 更新为 7",V="#b9f6a1",G="调用方变量已精确更新 · 内存坐标站恢复",W="坐标锁定 · 修复完成";for(let Q=0;Q<5;Q++){const wt=2.95+Q*.24;j[Q]=E(r(wt,wt+.36,n),0,1)}const ot=s(r(2.9,4,n));dt=o(-68,52,R(r(2.25,3.3,n))),rt="#b9f6a1",pt="url(#haloGreen)",Y=.92*ot,F="通过",Gt="#b9f6a1",Ft="#b9f6a1",vt="url(#haloGreen)",Tt=.92*ot,it="内存修复 · 验收通过",nt="公开样例: 初值 2, v=7 → 7 (核验通过)",Nt="浮空城内存坐标维修站恢复正常运作"}else for(let p=0;p<5;p++)j[p]=.25*v}for(let v=0;v<5;v++){const p=j[v];if(p<=.01)l(e.vlamps[v],"fill","#2c3a34"),l(e.vlampGlows[v],"opacity","0");else if(p>1.01){const L=E(p-1,0,1);l(e.vlamps[v],"fill","#fb9873"),l(e.vlampGlows[v],"fill","url(#haloRust)"),l(e.vlampGlows[v],"opacity",(.68*L).toFixed(3))}else l(e.vlamps[v],"fill",p>.78?"#b9f6a1":"#8ee6cd"),l(e.vlampGlows[v],"fill","url(#haloGreen)"),l(e.vlampGlows[v],"opacity",(.82*p).toFixed(3))}f(e.bayBStatus,oe),f(e.bayCStatus,te),l(e.bayAHalo,"stroke",M),l(e.bayAHalo,"opacity",m.toFixed(3)),l(e.bayAFrame,"stroke",_),l(e.addrAHalo,"opacity",lt.toFixed(3)),f(e.bayASub,ft),f(e.bayADerefTag,qt),l(e.cellADrum,"transform","translate(0,"+(-at*60).toFixed(2)+")"),l(e.bayALed,"fill",Et),l(e.bayADockHalo,"opacity",It.toFixed(3)),l(e.addrBusCore,"stroke",gt>.4?"#8ee6cd":"#354840"),l(e.addrTokenA,"opacity",st.toFixed(3)),l(e.addrTokenA,"transform","translate("+$.toFixed(2)+",156)");const Zt=-((k-C)%14);l(e.vscrewThreads,"transform","translate(0,"+Zt.toFixed(2)+")"),l(e.ptrSightline,"opacity",et.toFixed(3)),l(e.locatorCarriage,"transform","translate(435,"+k.toFixed(2)+")"),l(e.derefArmExtend,"transform","translate("+a.toFixed(2)+",0)"),l(e.derefArrowGlow,"opacity",O.toFixed(3)),l(e.armLed,"fill",B),l(e.armLockPin,"transform","translate(0,"+c.toFixed(2)+")"),l(e.armLockPin,"opacity",S.toFixed(3)),l(e.gantryBrake,"opacity",kt.toFixed(3)),l(e.brakeSparks,"opacity",ut.toFixed(3)),f(e.hostModeText,zt),l(e.hostModeText,"fill",Ct),l(e.hostModeBg,"stroke",Bt),f(e.pRegVal,Pt),l(e.pRegHalo,"opacity",Jt.toFixed(3)),l(e.pGear,"transform","translate(106,39) rotate("+_t.toFixed(1)+")"),l(e.pLed,"fill",Mt),f(e.vRegVal,q),l(e.vPlunger,"transform","translate(108,"+(22+ct).toFixed(2)+")"),l(e.vLed,"fill",X),l(e.coordDialNeedle,"transform","rotate("+J.toFixed(1)+")"),l(e.derefConduitCore,"stroke",Ht>.4?"#b9f6a1":"#354840"),f(e.derefExprText,mt),l(e.derefResLed,"fill",V),f(e.derefResText,G),f(e.driveRpmText,W),l(e.relayKnife,"transform","rotate("+U.toFixed(2)+")"),l(e.relayLed,"fill",H),f(e.relayStatusTxt,bt),l(e.driveGearA,"transform","translate(186,36) rotate("+K.toFixed(1)+")"),l(e.driveGearB,"transform","translate(226,36) rotate("+(-K*1.25).toFixed(1)+")"),l(e.driveGearC,"transform","translate(274,36) rotate("+(K*1.05).toFixed(1)+")"),l(e.valueCapsule,"opacity",Qt.toFixed(3)),l(e.valueCapsule,"transform","translate("+Vt.toFixed(2)+","+Z.toFixed(2)+")"),l(e.compileLockOverlay,"opacity",D.toFixed(3)),l(e.compileBoltBar,"transform","translate(0,"+At.toFixed(2)+")"),l(e.runtimeBrakeOverlay,"opacity",Rt.toFixed(3)),f(e.pubActualLine,Lt),l(e.pubLamp,"fill",rt),l(e.pubLampHalo,"fill",pt),l(e.pubLampHalo,"opacity",Y.toFixed(3)),f(e.pubLampLabel,F),l(e.integrityNeedle,"transform","rotate("+dt.toFixed(1)+")"),l(e.outputSlip,"transform","translate(0,"+jt.toFixed(2)+")"),f(e.outputSlipText,Yt),l(e.acceptCardBg,"stroke",Gt),l(e.acceptLed,"fill",Ft),l(e.acceptHalo,"fill",vt),l(e.acceptHalo,"opacity",Tt.toFixed(3)),f(e.acceptTitle,it),f(e.acceptLine1,nt),f(e.acceptLine2,Nt),l(e.hiddenSealShutter,"transform","translate(0,"+N.toFixed(2)+")");const ee=Number.isFinite(xt.passed)?xt.passed:1,le=Number.isFinite(xt.total)?xt.total:8;f(e.sealedCountText,ee+" / "+le),f(e.benchRightNote,tt)}return{duration(b){return(ht[b]||ht.demo_guide).duration},draw(b,z,y){y&&(xt.passed=Number.isFinite(y.passed)?y.passed:1,xt.total=Number.isFinite(y.total)&&y.total>0?y.total:8),Xt(z,b)}}}function Oe(St){const E=(y,P,n)=>y<P?P:y>n?n:y,o=(y,P,n)=>y+(P-y)*n,r=(y,P,n)=>P===y?1:E((n-y)/(P-y),0,1),s=y=>1-Math.pow(1-E(y,0,1),3),g=y=>{const P=E(y,0,1);return P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2},R=y=>{const P=E(y,0,1),n=1.35;return 1+(n+1)*Math.pow(P-1,3)+n*Math.pow(P-1,2)},t=y=>St.getElementById(y),e={stageContainer:t("stageContainer"),obscuredVeil:t("obscuredVeil"),playbackBadge:t("playbackBadge"),scrubber:t("scrubber"),timeReadout:t("timeReadout"),btnPlayPause:t("btnPlayPause"),btnStepBack:t("btnStepBack"),btnStepFwd:t("btnStepFwd"),btnReplay:t("btnReplay"),btnEnd:t("btnEnd"),btnObscured:t("btnObscured"),telState:t("telState"),telRaf:t("telRaf"),telSpeed:t("telSpeed"),telVis:t("telVis"),telIo:t("telIo"),telObs:t("telObs"),vlamps:[0,1,2,3,4].map(y=>t("vlamp-"+y)),vlampGlows:[0,1,2,3,4].map(y=>t("vlamp-glow-"+y)),ptrInvariantPill:t("ptr-invariant-pill"),hostModeBg:t("host-mode-bg"),hostModeText:t("host-mode-text"),ptrAHalo:t("ptr-a-halo"),ptrAVal:t("ptr-a-val"),ptrALed:t("ptr-a-led"),ptrBHalo:t("ptr-b-halo"),ptrBVal:t("ptr-b-val"),ptrBLed:t("ptr-b-led"),gantryScrewThreads:t("gantry-screw-threads"),trackATmp:t("track-a-tmp"),trackTmpB:t("track-tmp-b"),trackBA:t("track-b-a"),vaultAHalo:t("vault-a-halo"),vaultAFrame:t("vault-a-frame"),vaultADockHalo:t("vault-a-dock-halo"),vaultASub:t("vault-a-sub"),vaultATag:t("vault-a-tag"),bayADrum:t("bay-a-drum"),vaultALed:t("vault-a-led"),stepCodeText:t("step-code-text"),stepNote1:t("step-note-1"),stepNote2:t("step-note-2"),vaultBHalo:t("vault-b-halo"),vaultBFrame:t("vault-b-frame"),vaultBDockHalo:t("vault-b-dock-halo"),vaultBSub:t("vault-b-sub"),vaultBTag:t("vault-b-tag"),bayBDrum:t("bay-b-drum"),vaultBLed:t("vault-b-led"),clawA:t("claw-a"),clawAStem:t("claw-a-stem"),clawAJawL:t("claw-a-jaw-l"),clawAJawR:t("claw-a-jaw-r"),clawALed:t("claw-a-led"),lockPinA:t("lock-pin-a"),clawB:t("claw-b"),clawBStem:t("claw-b-stem"),clawBJawL:t("claw-b-jaw-l"),clawBJawR:t("claw-b-jaw-r"),clawBLed:t("claw-b-led"),lockPinB:t("lock-pin-b"),gantryBrake:t("gantry-brake"),brakeSparks:t("brake-sparks"),relayKnife:t("relay-knife"),relayLed:t("relay-led"),relayStatusTxt:t("relay-status-txt"),addrLockLed:t("addr-lock-led"),tmpHalo:t("tmp-halo"),tmpFrame:t("tmp-frame"),tmpStateLine1:t("tmp-state-line1"),tmpStateLine2:t("tmp-state-line2"),tmpStateLine3:t("tmp-state-line3"),tmpDrum:t("tmp-drum"),tmpLed:t("tmp-led"),tmpBadge1:t("tmp-badge-1"),tmpBadge2:t("tmp-badge-2"),tmpBadge3:t("tmp-badge-3"),driveGearA:t("drive-gear-a"),driveGearB:t("drive-gear-b"),driveGearC:t("drive-gear-c"),driveRpmText:t("drive-rpm-text"),copyCapsule:t("copy-capsule"),copyCapHalo:t("copy-cap-halo"),copyCapTag:t("copy-cap-tag"),copyCapVal:t("copy-cap-val"),compileLockOverlay:t("compile-lock-overlay"),compileBoltBar:t("compile-bolt-bar"),runtimeBrakeOverlay:t("runtime-brake-overlay"),pubActualLine:t("pub-actual-line"),pubLamp:t("pub-lamp"),pubLampHalo:t("pub-lamp-halo"),pubLampLabel:t("pub-lamp-label"),integrityNeedle:t("integrity-needle"),outputSlip:t("output-slip"),outputSlipText:t("output-slip-text"),acceptCardBg:t("accept-card-bg"),acceptHalo:t("accept-halo"),acceptLed:t("accept-led"),acceptTitle:t("accept-title"),acceptLine1:t("accept-line1"),acceptLine2:t("accept-line2"),hiddenSealShutter:t("hidden-seal-shutter"),sealedCountText:t("sealed-count-text"),benchRightNote:t("bench-right-note")},Kt=new Map;function f(y,P){y&&Kt.get(y)!==P&&(Kt.set(y,P),y.textContent=P)}const Dt=new Map;function l(y,P,n){if(!y)return;const k=y.id+"|"+P;Dt.get(k)!==n&&(Dt.set(k,n),y.setAttribute(P,n))}const C=228,I=608,A=258,ht=418,xt=578,Xt={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.6,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},passed:{duration:5.2,loop:!1}};let b={passed:1,total:8};function z(y,P){const k=(Xt[y]||Xt.demo_guide).duration,a=E(P,0,k);let O=C,B=I,c=0,S=0,et=16,gt=16,st="#2c3a34",$="#2c3a34",m=0,M=1,_="--",lt="--",ft=0,qt=0,at="#2c3a34",Et="#2c3a34",It="#2c3a34",oe=.22,te=.22,Pt=.22,_t=0,Mt="#8ee6cd",Jt="#8ee6cd",q=0,ct="初值 3",X="等待定位",J=0,Ht="#2c3a34",mt=0,V="#edcc83",G="#edcc83",Qt=0,Vt="初值 8",Z="等待定位",U=0,H="#2c3a34",bt=0,K="#edcc83",W=0,zt="#2c3a34",Ct="暂存舱待命",Bt="先存 *a 副本 3",Lt="避免覆盖丢失",rt="tmp = --",pt="等待复制 *a",Y="swap(&x, &y)",F="等待双臂接通定位",dt="赋值是值复制，源变量不取空",jt=0,Yt=A,Gt=247,Ft="3",vt="复制副本",Tt="url(#haloSea)",it=-38,nt="#2c3a34",Nt="STANDBY",N=0,D="待机 · 0 RPM",At="待检状态",Rt="#8ee6cd",kt="#635943",ut="当前值: A=3, B=8",tt="#2a3832",j="url(#haloGreen)",Zt=0,ee="待检",le=-68,v=-38,p="8 3",L="#635943",w="#2a3832",ot="url(#haloGreen)",Q=0,wt="交换台待检",Ot="期望: (3, 8) → (8, 3)",re="借助临时变量 tmp 完成值复制交换",xe=-184,ie=0,yt=-40,de=0,se=0,ae=0,ce="STAGE III · 前后卡验收与机械修复";const Ut=[0,0,0,0,0];if(y==="idle_fault"){const d=.5+.5*Math.sin(a/k*Math.PI*2);At="待检 · 未接通交换",Rt="#fb9873",kt="#945640",ce="STAGE III · 交换维修台待修复",it=-34+Math.sin(a/k*Math.PI*2)*2.5,nt=d>.5?"#fb9873":"#5a3428",Nt="UNLINKED",st=d>.5?"#8b4b38":"#4b332b",$=d>.5?"#8b4b38":"#4b332b",le=-64+Math.sin(a/k*Math.PI*2)*5,tt="#4a332b",ee="待检",L="#7d5342",w="#fb9873",ot="url(#haloRust)",Q=.2+.25*d,wt="交换台待检 · 双舱未交换",Ot="A 舱初值 3 · B 舱初值 8",re="请查看值复制教学示意或提交代码",Ut[2]=1.2+.25*d}else if(y==="demo_guide"){At="教学示意 · 非实测",Rt="#8ee6cd",kt="#8ee6cd",ce="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const d=r(0,.65,a);for(let i=0;i<5;i++)Ut[i]=E(r(.06*i,.06*i+.26,a),0,.68);if(it=o(-38,16,R(r(.05,.42,a))),nt=d>.45?"#8ee6cd":"#edcc83",Nt=d>.45?"DEMO ON":"WARMUP",m=o(0,-14,s(r(.18,.52,a))),M=1-s(r(.28,.55,a)),st="#8ee6cd",$="#edcc83",D="教学预备 · 解锁双爪",a>=.65&&a<1.85){const i=a-.65,h=g(r(0,.65,i));_="A",lt="B",ft=.8*Math.sin(E(i/1,0,1)*Math.PI),qt=.8*Math.sin(E(i/1,0,1)*Math.PI),at="#8ee6cd",Et="#edcc83",It="#8ee6cd",O=o(C,A,h),B=o(I,xt,h);const x=s(r(.6,.95,i));c=o(0,11,x),S=o(0,11,x),q=.8*x,Qt=.8*x,_t=.72*x,mt=.72*x,Ht="#8ee6cd",H="#edcc83",X="*a 已定位",Z="*b 已定位",Y="a = A,  b = B",F="步骤 1/5：双指针分别定位地址 A 与 B",dt="*a 指向 x(3)，*b 指向 y(8)",N=h*90,D="步骤 1 · 双指针锁址"}else if(a>=1.85&&a<3.65){const i=a-1.85;if(_="A",lt="B",at="#8ee6cd",Et="#edcc83",It="#8ee6cd",B=xt,S=8,Ht="#8ee6cd",H="#edcc83",oe=.95,Y="int tmp = *a;",F="步骤 2/5：将 A 中 3 复制入 tmp",dt="值复制特性：原 A 舱仍保持 3，未被取空",ct="原值保留 3 (正在复制)",X="复制源: 3",Z="保持 8",Ct="接收 *a 副本 3",i<.6){const h=s(i/.6);O=A,c=o(11,14,h),et=o(16,3,h),_t=.88,q=.9,jt=s(r(.32,.58,i)),Yt=A,Gt=247,Ft="3",vt="复制副本",Tt="url(#haloSea)",N=90+h*35,D="从 *a 复制数值 3"}else if(i<.8){const h=g((i-.6)/.2);if(O=o(A,ht,h),c=8,et=3,jt=1,Ft="3",vt="副本 → tmp",Tt="url(#haloSea)",h<.45){const x=h/.45;Yt=A,Gt=o(247,340,x)}else{const x=(h-.45)/.55;Yt=o(A,ht,x),Gt=340}N=125+h*55,D="200ms 移入临时舱 tmp"}else{const h=g(r(.8,1.02,i));O=ht,c=o(8,2,s(r(.85,1.25,i))),et=o(3,16,s(r(.85,1.25,i))),W=h,bt=.9,K="#8ee6cd",zt="#8ee6cd",Ct="已安全保存副本 3",Bt="当前: A=3, B=8, tmp=3",rt="tmp = 3",pt="原 A 仍为 3 ✓",ct="原值仍为 3 (未取空)",X="A = 3 (完好)",N=180,D="tmp = 3 写入锁定"}}else if(a>=3.65&&a<5.55){const i=a-3.65;if(_="A",lt="B",at="#8ee6cd",Et="#edcc83",It="#8ee6cd",W=1,zt="#edcc83",rt="tmp = 3",Ct="安全守护原值 3",Bt="防止 A 被 8 覆盖丢失",pt="备份生效中",Ht="#edcc83",H="#edcc83",Pt=.95,Y="*a = *b;",F="步骤 3/5：将 B 中 8 复制写入 A",dt="此时 A=8 且 B=8，两目标变量均为 8！",Vt="原值保留 8 (复制至 A)",Z="复制源: 8",O=o(ht,A-24,g(r(0,.45,i))),i<.6){const h=s(i/.6);B=xt,S=o(8,14,h),gt=o(16,3,h),mt=.88,Qt=.9,jt=s(r(.32,.58,i)),Yt=xt,Gt=247,Ft="8",vt="复制副本",Tt="url(#haloGold)",N=180+h*35,D="从 *b 复制数值 8"}else if(i<.8){const h=g((i-.6)/.2);B=o(xt,A+24,h),S=8,gt=3,jt=1,Ft="8",vt="副本 → *a",Tt="url(#haloGold)",Yt=o(xt,A,h),Gt=247,N=215+h*55,D="200ms 写入目标舱 A"}else{const h=g(r(.8,1.02,i));J=h,B=A+24,S=o(8,2,s(r(.85,1.25,i))),gt=o(3,16,s(r(.85,1.25,i))),_t=.95,Mt="#edcc83",mt=.72,bt=.85,K="#edcc83",ct=h>.5?"已写入 8 (此时两舱均为 8)":"正在写入 8…",X=h>.5?"A = 8":"写入中",Z="B 仍为 8",ut=h>.5?"当前值: A=8, B=8":"当前值: A=3, B=8",N=270,D="A=8, B=8 · tmp=3 守护"}}else if(a>=5.55&&a<7.25){const i=a-5.55;if(_="A",lt="B",at="#b9f6a1",Et="#8ee6cd",It="#b9f6a1",J=1,W=1,zt="#b9f6a1",rt="tmp = 3",Ct="输出副本 3 至 *b",Bt="复制写入 B，tmp 保留 3",pt="写回 B 舱",Ht="#b9f6a1",ct="A 舱已就位: 8",X="A = 8 ✓",O=C,te=.95,Y="*b = tmp;",F="步骤 4/5：将 tmp 中 3 复制写入 B",dt="目标舱完成互换：A = 8, B = 3",i<.55){const h=g(i/.55);B=o(A+24,ht,h),S=o(2,12,s(r(.3,.55,i))),gt=o(16,3,s(r(.35,.55,i))),bt=.88,K="#b9f6a1",jt=s(r(.35,.55,i)),Yt=ht,Gt=340,Ft="3",vt="复制副本",Tt="url(#haloGreen)",N=270+h*35,D="从 tmp 复制原值 3"}else if(i<.75){const h=g((i-.55)/.2);if(B=o(ht,xt,h),S=8,gt=3,jt=1,Ft="3",vt="副本 → *b",Tt="url(#haloGreen)",h<.55){const x=h/.55;Yt=o(ht,xt,x),Gt=340}else{const x=(h-.55)/.45;Yt=xt,Gt=o(340,247,x)}N=305+h*55,D="200ms 写回目标舱 B"}else{const h=g(r(.75,.97,i));U=h,B=xt,S=o(8,0,s(r(.8,1.2,i))),gt=o(3,16,s(r(.8,1.2,i))),mt=.95,V="#b9f6a1",G="#b9f6a1",H="#b9f6a1",Vt=h>.5?"已写入 3 · 交换完成":"正在写入 3…",Z=h>.5?"B = 3 ✓":"写入中",ut=h>.5?"当前值: A=8, B=3":"当前值: A=8, B=8",le=o(-68,28,s(r(.85,1.45,i))),N=360,D="B = 3 写入锁定"}}else{const i=a-7.25;_="A",lt="B",at="#8ee6cd",Et="#8ee6cd",It="#8ee6cd",J=1,U=1,W=1,zt="#8ee6cd",rt="tmp = 3",Ct="暂存使命完成",Bt="A=8, B=3, tmp=3",pt="交换已收束",O=C,B=o(xt,I,g(r(0,.55,i))),N=360,D="双臂归位 · 示意完成",_t=.65,Mt="#8ee6cd",Jt="#8ee6cd",Ht="#8ee6cd",mt=.65,V="#8ee6cd",G="#8ee6cd",H="#8ee6cd",ct="终值 8 (原 3)",Vt="终值 3 (原 8)",X="A = 8 ✓",Z="B = 3 ✓",Y="结果: A=8, B=3",F="步骤 5/5：目标变量值已互换 (8, 3)",dt="指针 a≡A、b≡B 未换，交换的是内存值",v=o(-38,0,R(r(.18,.72,i))),p="8 3",ut="当前值: A=8, B=3",le=o(28,38,s(r(0,.7,i)));const h=s(r(.3,1.2,i));for(let x=0;x<5;x++)Ut[x]=o(.68,.92,h);tt="#8ee6cd",j="url(#haloSea)",Zt=.72*h,ee="示意通过",L="#8ee6cd",w="#8ee6cd",ot="url(#haloSea)",Q=.65*h,wt="教学示意完成 · (8, 3)",Ot="3 步值复制完成交换 · 原值不取空",re="示意轨迹不代表玩家程序执行 · 不发奖励"}}else if(y==="compile_error"){At="冷态锁止 · 编译失败",Rt="#fb9873",kt="#fb9873",ce="STAGE III · 编译未通过（冷态锁定）",m=0,M=1,st="#58352b",$="#58352b";const d=r(0,.22,a),i=r(.22,.45,a),h=a>.2&&a<.42?Math.sin((a-.2)*68)*(1-(a-.2)/.22)*3:0;if(it=-38+s(d)*9-s(i)*9+h,nt="#5e3328",Nt="LOCKED",ie=E(r(.22,.4,a),0,1),yt=o(-40,0,R(r(.26,.78,a))),D="冷态锁止 · 0 RPM",Y="COMPILE ERROR",F="编译拒签 · 双臂与暂存舱保持冷态",dt="未修改 A(3) 与 B(8)",a>=.72){const x=s(r(.72,1.15,a));Ut[2]=1.85*x,ut="当前值: [未运行]",tt="#fb9873",j="url(#haloRust)",Zt=.65*x,ee="拒签",L="#fb9873",w="#fb9873",ot="url(#haloRust)",Q=.68*x,wt="冷态锁止 · 编译失败",Ot="函数签名或语法未通过 · 未执行交换",re="请检查 void swap(int *a, int *b)"}}else if(y==="runtime_error"){At="运行抱闸 · 中途冻结",Rt="#fb9873",kt="#fb9873",ce="STAGE III · 运行时机械抱闸";const d=s(r(0,.6,a));for(let i=0;i<5;i++)Ut[i]=a<1.75?.55*d:.12;if(it=a<1.75?o(-38,16,d):o(16,-24,s(r(1.75,2.15,a))),nt=a<1.75?"#8ee6cd":"#fb9873",Nt=a<1.75?"RUNNING":"TRIPPED",m=o(0,-14,s(r(.15,.5,a))),M=1-s(r(.25,.5,a)),_=a>=.45?"A":"--",lt=a>=.45?"B":"--",at=a<1.75?"#8ee6cd":"#fb9873",Et=a<1.75?"#edcc83":"#fb9873",a>=.65&&a<1.75){const i=g((a-.65)/1.1);O=o(C,310,i),B=o(I,526,i),N=i*165,st="#edcc83",$="#edcc83",Y="RUNNING...",F="双臂交换机构运行中…",D="龙门导轨传动中…"}else if(a>=1.75){const i=a-1.75,h=i<.3?Math.sin(i*48)*(1-i/.3)*3.8:0;O=310+h,B=526-h,N=165,st="#fb9873",$="#fb9873",se=s(r(1.75,1.96,a)),ae=a<2.38?E(1-(a-1.75)/.63,0,1):0,de=s(r(1.95,2.38,a)),D="紧急抱闸 · 导轨锁死",Y="RUNTIME BRAKE",F="运行异常抱闸 · 交换中途冻结",dt="未完成有效交换输出",Ut[1]=1.95,Ut[3]=1.95;const x=s(r(2,2.5,a));ut="当前值: [运行中断]",tt="#fb9873",j="url(#haloRust)",Zt=.68*x,ee="中断",L="#fb9873",w="#fb9873",ot="url(#haloRust)",Q=.7*x,wt="运行中断 · 机械抱闸冻结",Ot="双臂中途刹停 · 无有效结果",re="未定位具体源码行，请检查指针判空与边界"}}else if(y==="public_mismatch_1"||y==="public_mismatch_2"){const d=y==="public_mismatch_1",i=d?"8 8":"3 8",h=d?"A=8, B=8":"A=3, B=8";At=d?"公开差异 · 实测 8 8":"公开差异 · 实测 3 8",Rt="#fb9873",kt="#fb9873",ce="STAGE III · 公开输出差异（非源码归因）";const x=s(r(0,.75,a));for(let u=0;u<5;u++)Ut[u]=.5*x;if(it=o(-38,16,x),nt="#8ee6cd",Nt="ACTIVE",m=o(0,-14,x),M=1-x,_=x>.35?"A":"--",lt=x>.35?"B":"--",at="#8ee6cd",Et="#edcc83",a>=.75&&a<2.25){const u=(a-.75)/1.5,ne=u<.5?g(u*2):g((1-u)*2);O=o(C,A+60,ne),B=o(I,xt-60,ne),N=u*220,st="#edcc83",$="#edcc83",Y="CHECK PUBLIC",F="正在读取调用后两仓数值…",dt="期望输出: 8 3",D="公开样例汇总核验",d&&(J=g(r(1.3,1.8,a)))}else if(a>=2.25){O=C,B=I,N=220,J=d?1:0,U=0,Jt=d?"#edcc83":"#fb9873",G="#fb9873",Ht=d?"#edcc83":"#fb9873",H="#fb9873",ct=d?"实测: 8":"实测: 3 (未改变)",Vt="实测: 8 (≠ 期望 3)",X=d?"A = 8":"A = 3",Z="B = 8";const u=s(r(2.45,3.2,a));Ut[2]=1.95*u,Ut[4]=1.95*u,le=o(-68,-48,u),v=o(-38,0,R(r(2.35,2.95,a))),p=i,ut="当前值: "+h,Y=i+" ≠ 8 3",F=d?"公开差异：两仓均为 8 (原值 3 丢失)":"公开差异：两仓仍为 3, 8 (未生效)",dt="仅反映公开输出差异，不推断具体源码行",D="核验不符 · 交换失败",tt="#fb9873",j="url(#haloRust)",Zt=.72*u,ee="差异",L="#fb9873",w="#fb9873",ot="url(#haloRust)",Q=.72*u,wt=d?"公开验收未通过 · 值被覆盖":"公开验收未通过 · 原值未换",Ot="期望: 8 3  |  预览实测: "+i,re="仅反映公开输出差异，不推断具体源码行"}}else if(y==="hidden_fail"){At="公开通过 · 隐藏密封",Rt="#edcc83",kt="#edcc83",ce="STAGE III · 隐藏区已密封（离线模拟预览）";const d=s(r(0,1.35,a));for(let i=0;i<3;i++)Ut[i]=.85*d;if(it=o(-38,16,s(r(0,.45,a))),nt="#b9f6a1",Nt="PUB PASS",m=o(0,-14,s(r(0,.42,a))),M=1-s(r(.1,.42,a)),_="A",lt="B",at="#b9f6a1",Et="#b9f6a1",It="#b9f6a1",a<1.35){const i=a<.675?g(a/.675):g((1.35-a)/.675);O=o(C,A+60,i),B=o(I,xt-60,i),N=a/1.35*220}else O=C,B=I,N=220;if(J=g(r(.75,.98,a)),U=g(r(.95,1.18,a)),Jt="#b9f6a1",G="#b9f6a1",Ht="#b9f6a1",H="#b9f6a1",ct="public-01: 8",Vt="public-01: 3",X="A = 8 ✓",Z="B = 3 ✓",v=o(-38,0,R(r(1.15,1.58,a))),p="8 3",le=46,a>=1.32&&(ut="当前值: A=8, B=3",tt="#b9f6a1",j="url(#haloGreen)",Zt=.85,ee="公开通过",L="#b9f6a1",w="#b9f6a1",ot="url(#haloGreen)",Q=.6,wt="公开首例通过 · 进入隐藏区",Ot="public-01 (3 8 → 8 3) 已通过",re="即将降下隐藏测例密封隔板"),Y="public-01 OK",F="公开首例已通过 · 切换隐藏边界密封区",dt="隐藏用例（含同址/负数等）受密封保护",D="公开通过 · 切换密封验收",a>=1.8){const i=g(r(1.8,3.2,a)),h=a>3.2&&a<3.48?-Math.sin(r(3.2,3.48,a)*Math.PI)*3.5:0;xe=o(-184,0,i)+h,Ut[3]=1.9*s(r(2.95,3.7,a)),Ut[4]=1.9*s(r(3.1,3.85,a)),a>=3.2&&(Y="SEALED",F="公开通过 · 隐藏测例未全过（隔板密封）",dt="隐藏细节已屏蔽，请自查边界条件",D="密封隔板闭合 · 细节屏蔽")}}else if(y==="passed"){At="验收通过 · 装置修复",Rt="#b9f6a1",kt="#b9f6a1",ce="STAGE III · 全量契约核验通过";const d=s(r(0,.72,a));if(it=o(-38,16,R(r(.05,.52,a))),nt="#b9f6a1",Nt="ONLINE",m=o(0,-14,d),M=1-d,_=d>.35?"A":"--",lt=d>.35?"B":"--",at="#b9f6a1",Et="#b9f6a1",It="#b9f6a1",st="#b9f6a1",$="#b9f6a1",a>=.72&&a<2.05){const i=(a-.72)/1.33,h=i<.5?g(i*2):g((1-i)*2);O=o(C,A+70,h),B=o(I,xt-70,h),N=i*320,Y="VERIFY SWAP",F="正在核验调用前后两舱结果…",dt="允许任意正确交换实现",D="校准运行 · 前后比对";for(let x=0;x<5;x++)Ut[x]=.35*d}else if(a>=2.05){O=C,B=I,N=360;const i=g(r(2.05,2.25,a)),h=g(r(2.25,2.45,a));J=i,U=h;const x=s(r(2.35,3.05,a));_t=.88*x,Mt="#b9f6a1",Jt="#b9f6a1",Ht="#b9f6a1",mt=.88*x,V="#b9f6a1",G="#b9f6a1",H="#b9f6a1",ct="验收确认: 8 (原 3)",Vt="验收确认: 3 (原 8)",X="A = 8 ✓",Z="B = 3 ✓",zt="#b9f6a1",Ct="机械修复完成",Bt="公开与边界用例全过",rt="PASS",pt="8 3 确认 ✓",ut=h>.5?"当前值: A=8, B=3":i>.5?"当前值: A=8, B=8":"当前值: A=3, B=8",v=o(-38,0,R(r(2.5,3.08,a))),p="8 3",Y="3 8 → 8 3 ✓",F="调用方两变量已精确互换为 8 与 3",dt="双臂内存交换维修台恢复正常运作",D="双臂锁定 · 修复完成";for(let ne=0;ne<5;ne++){const pe=2.95+ne*.24;Ut[ne]=E(r(pe,pe+.36,a),0,1)}const u=s(r(2.9,4,a));le=o(-68,52,R(r(2.35,3.35,a))),tt="#b9f6a1",j="url(#haloGreen)",Zt=.92*u,ee="通过",L="#b9f6a1",w="#b9f6a1",ot="url(#haloGreen)",Q=.92*u,wt="装置修复 · 验收通过",Ot="前后卡核验: (3, 8) → (8, 3) 通过",re="双臂内存交换维修台已恢复正常运行"}else for(let i=0;i<5;i++)Ut[i]=.25*d}for(let d=0;d<5;d++){const i=Ut[d];if(i<=.01)l(e.vlamps[d],"fill","#2c3a34"),l(e.vlampGlows[d],"opacity","0");else if(i>1.01){const h=E(i-1,0,1);l(e.vlamps[d],"fill","#fb9873"),l(e.vlampGlows[d],"fill","url(#haloRust)"),l(e.vlampGlows[d],"opacity",(.68*h).toFixed(3))}else l(e.vlamps[d],"fill",i>.78?"#b9f6a1":"#8ee6cd"),l(e.vlampGlows[d],"fill","url(#haloGreen)"),l(e.vlampGlows[d],"opacity",(.82*i).toFixed(3))}f(e.hostModeText,At),l(e.hostModeText,"fill",Rt),l(e.hostModeBg,"stroke",kt),f(e.ptrAVal,_),l(e.ptrAHalo,"opacity",ft.toFixed(3)),l(e.ptrALed,"fill",at),f(e.ptrBVal,lt),l(e.ptrBHalo,"opacity",qt.toFixed(3)),l(e.ptrBLed,"fill",Et),l(e.addrLockLed,"fill",It);const fe=-((O-C+(I-B))%14);l(e.gantryScrewThreads,"transform","translate("+fe.toFixed(2)+",0)"),l(e.trackATmp,"opacity",oe.toFixed(3)),l(e.trackTmpB,"opacity",te.toFixed(3)),l(e.trackBA,"opacity",Pt.toFixed(3)),l(e.vaultAHalo,"stroke",Mt),l(e.vaultAHalo,"opacity",_t.toFixed(3)),l(e.vaultAFrame,"stroke",Jt),l(e.vaultADockHalo,"opacity",q.toFixed(3)),f(e.vaultASub,ct),f(e.vaultATag,X),l(e.bayADrum,"transform","translate(0,"+(-J*58).toFixed(2)+")"),l(e.vaultALed,"fill",Ht),f(e.stepCodeText,Y),f(e.stepNote1,F),f(e.stepNote2,dt),l(e.vaultBHalo,"stroke",V),l(e.vaultBHalo,"opacity",mt.toFixed(3)),l(e.vaultBFrame,"stroke",G),l(e.vaultBDockHalo,"opacity",Qt.toFixed(3)),f(e.vaultBSub,Vt),f(e.vaultBTag,Z),l(e.bayBDrum,"transform","translate(0,"+(-U*58).toFixed(2)+")"),l(e.vaultBLed,"fill",H),l(e.clawA,"transform","translate("+O.toFixed(2)+",142)"),l(e.clawAStem,"transform","translate(0,"+c.toFixed(2)+")"),l(e.clawAJawL,"transform","translate(-8,32) rotate("+et.toFixed(1)+")"),l(e.clawAJawR,"transform","translate(8,32) rotate("+(-et).toFixed(1)+")"),l(e.clawALed,"fill",st),l(e.lockPinA,"transform","translate(0,"+m.toFixed(2)+")"),l(e.lockPinA,"opacity",M.toFixed(3)),l(e.clawB,"transform","translate("+B.toFixed(2)+",142)"),l(e.clawBStem,"transform","translate(0,"+S.toFixed(2)+")"),l(e.clawBJawL,"transform","translate(-8,32) rotate("+gt.toFixed(1)+")"),l(e.clawBJawR,"transform","translate(8,32) rotate("+(-gt).toFixed(1)+")"),l(e.clawBLed,"fill",$),l(e.lockPinB,"transform","translate(0,"+m.toFixed(2)+")"),l(e.lockPinB,"opacity",M.toFixed(3)),l(e.gantryBrake,"opacity",se.toFixed(3)),l(e.brakeSparks,"opacity",ae.toFixed(3)),l(e.relayKnife,"transform","rotate("+it.toFixed(2)+")"),l(e.relayLed,"fill",nt),f(e.relayStatusTxt,Nt),l(e.driveGearA,"transform","translate(48,48) rotate("+N.toFixed(1)+")"),l(e.driveGearB,"transform","translate(94,52) rotate("+(-N*1.28).toFixed(1)+")"),l(e.driveGearC,"transform","translate(140,48) rotate("+(N*1.12).toFixed(1)+")"),f(e.driveRpmText,D),l(e.tmpHalo,"stroke",K),l(e.tmpHalo,"opacity",bt.toFixed(3)),l(e.tmpDrum,"transform","translate(0,"+(-W*54).toFixed(2)+")"),l(e.tmpLed,"fill",zt),f(e.tmpStateLine1,Ct),f(e.tmpStateLine2,Bt),f(e.tmpStateLine3,Lt),f(e.tmpBadge1,rt),f(e.tmpBadge2,pt),l(e.copyCapsule,"opacity",jt.toFixed(3)),l(e.copyCapsule,"transform","translate("+Yt.toFixed(2)+","+Gt.toFixed(2)+")"),l(e.copyCapHalo,"fill",Tt),f(e.copyCapTag,vt),f(e.copyCapVal,Ft),l(e.compileLockOverlay,"opacity",ie.toFixed(3)),l(e.compileBoltBar,"transform","translate(0,"+yt.toFixed(2)+")"),l(e.runtimeBrakeOverlay,"opacity",de.toFixed(3)),f(e.pubActualLine,ut),l(e.pubLamp,"fill",tt),l(e.pubLampHalo,"fill",j),l(e.pubLampHalo,"opacity",Zt.toFixed(3)),f(e.pubLampLabel,ee),l(e.integrityNeedle,"transform","rotate("+le.toFixed(1)+")"),l(e.outputSlip,"transform","translate(0,"+v.toFixed(2)+")"),f(e.outputSlipText,p),l(e.acceptCardBg,"stroke",L),l(e.acceptLed,"fill",w),l(e.acceptHalo,"fill",ot),l(e.acceptHalo,"opacity",Q.toFixed(3)),f(e.acceptTitle,wt),f(e.acceptLine1,Ot),f(e.acceptLine2,re),l(e.hiddenSealShutter,"transform","translate(0,"+xe.toFixed(2)+")");const me=Number.isFinite(b.passed)?b.passed:1,be=Number.isFinite(b.total)?b.total:8;f(e.sealedCountText,me+" / "+be),f(e.benchRightNote,ce)}return{duration(y){return(Xt[y]||Xt.demo_guide).duration},draw(y,P,n){n&&(b.passed=Number.isFinite(n.passed)?n.passed:1,b.total=Number.isFinite(n.total)&&n.total>0?n.total:8),z(P,y)}}}function Ie(St){const E=(n,k,a)=>n<k?k:n>a?a:n,o=(n,k,a)=>n+(k-n)*a,r=(n,k,a)=>k===n?1:E((a-n)/(k-n),0,1),s=n=>1-Math.pow(1-E(n,0,1),3),g=n=>{const k=E(n,0,1);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2},R=n=>{const k=E(n,0,1),a=1.35;return 1+(a+1)*Math.pow(k-1,3)+a*Math.pow(k-1,2)},t=n=>St.getElementById(n),e={stageContainer:t("stageContainer"),obscuredVeil:t("obscuredVeil"),playbackBadge:t("playbackBadge"),scrubber:t("scrubber"),timeReadout:t("timeReadout"),btnPlayPause:t("btnPlayPause"),btnStepBack:t("btnStepBack"),btnStepFwd:t("btnStepFwd"),btnReplay:t("btnReplay"),btnEnd:t("btnEnd"),btnObscured:t("btnObscured"),telState:t("telState"),telRaf:t("telRaf"),telSpeed:t("telSpeed"),telVis:t("telVis"),telIo:t("telIo"),telObs:t("telObs"),bgGlowL:t("bg-glow-l"),bgGlowR:t("bg-glow-r"),broadcastFrame:t("broadcast-frame"),broadcastLedL:t("broadcast-led-l"),broadcastLedR:t("broadcast-led-r"),broadcastActTag:t("broadcast-act-tag"),broadcastText:t("broadcast-text"),vlamps:[0,1,2,3,4].map(n=>t("vlamp-"+n)),vlampGlows:[0,1,2,3,4].map(n=>t("vlamp-glow-"+n)),scanScrewThreads:t("scan-screw-threads"),legalRangeBracket:t("legal-range-bracket"),rangeBracketText:t("range-bracket-text"),diagOobLine:t("diag-oob-line"),cellHalos:[0,1,2,3].map(n=>t("cell-halo-"+n)),cellOutlines:[0,1,2,3].map(n=>t("cell-outline-"+n)),cellDots:[0,1,2,3].map(n=>t("cell-dot-"+n)),nullSafeVeil:t("null-safe-veil"),scanCarriage:t("scan-carriage"),scanProbe:t("scan-probe"),probeSpark:t("probe-spark"),carriageTag:t("carriage-tag"),carriageLed:t("carriage-led"),scanLockPin:t("scan-lock-pin"),scanBrake:t("scan-brake"),brakeSparks:t("brake-sparks"),arrayFoot1:t("array-foot-1"),arrayFoot2:t("array-foot-2"),busAbCore:t("bus-ab-core"),busAbPulse:t("bus-ab-pulse"),hostModeBg:t("host-mode-bg"),hostModeText:t("host-mode-text"),ctrlPVal:t("ctrl-p-val"),ctrlNVal:t("ctrl-n-val"),ctrlIVal:t("ctrl-i-val"),ctrlDerefLbl:t("ctrl-deref-lbl"),ctrlDerefVal:t("ctrl-deref-val"),accumHalo:t("accum-halo"),accumNeedle:t("accum-needle"),accumSumText:t("accum-sum-text"),dirFwdLed:t("dir-fwd-led"),dirRevLed:t("dir-rev-led"),accumGearA:t("accum-gear-a"),accumGearB:t("accum-gear-b"),accumGearC:t("accum-gear-c"),driveDirText:t("drive-dir-text"),relayKnife:t("relay-knife"),relayLed:t("relay-led"),scanResLed:t("scan-res-led"),scanResTitle:t("scan-res-title"),scanResSub:t("scan-res-sub"),compileLockOverlay:t("compile-lock-overlay"),compileBoltBar:t("compile-bolt-bar"),runtimeBrakeOverlay:t("runtime-brake-overlay"),coreBusCore1:t("core-bus-core-1"),coreBusCore2:t("core-bus-core-2"),coreBusCore3:t("core-bus-core-3"),busCouplerTop:t("bus-coupler-top"),busCouplerBot:t("bus-coupler-bot"),coreBusPacket:t("core-bus-packet"),pubSampleLine:t("pub-sample-line"),pubLamp:t("pub-lamp"),pubLampHalo:t("pub-lamp-halo"),pubLampLabel:t("pub-lamp-label"),pipes:[0,1,2,3].map(n=>t("pipe-"+n)),coreMasterHalo:t("core-master-halo"),coreRingOuter:t("core-ring-outer"),coreRingInner:t("core-ring-inner"),coreEnergyRing:t("core-energy-ring"),coreLocks:[0,1,2,3].map(n=>t("core-lock-"+n)),lockLeds:[0,1,2,3].map(n=>t("lock-led-"+n)),coreCenterVal:t("core-center-val"),coreCenterSub:t("core-center-sub"),acceptCardBg:t("accept-card-bg"),acceptHalo:t("accept-halo"),acceptLed:t("accept-led"),acceptTitle:t("accept-title"),acceptLine1:t("accept-line1"),acceptLine2:t("accept-line2"),outputSlip:t("output-slip"),outputSlipText:t("output-slip-text"),hiddenSealShutter:t("hidden-seal-shutter"),sealedCountText:t("sealed-count-text"),benchLeftNote:t("bench-left-note"),benchRightNote:t("bench-right-note")},Kt=new Map;function f(n,k){n&&Kt.get(n)!==k&&(Kt.set(n,k),n.textContent=k)}const Dt=new Map;function l(n,k,a){if(!n)return;const O=n.id+"|"+k;Dt.get(O)!==a&&(Dt.set(O,a),n.setAttribute(k,a))}const C=62,I=[94,174,254,334],A=[2,-1,4,0],ht=[0,2,1,5],xt=[2,1,5,5],Xt=[{start:1.2,end:2.75},{start:2.75,end:4.45},{start:4.45,end:6},{start:6,end:7.4}];let b="public";const z={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.8,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},boss_clear:{duration:9.2,loop:!1}};let y={passed:1,total:8};function P(n,k){const a=z[n]||z.demo_guide,O=n==="demo_guide"&&b==="null_zero",B=O?3.8:a.duration,c=E(k,0,B);let S=C,et=0,gt=0,st="p+0",$="#2c3a34",m=0,M=1,_=.35,lt="合法范围 [0 .. n-1]",ft=0,qt=0,at="基址 p = A  |  合法范围: 0 ≤ i < 4",Et="仅扫描指针游标沿导轨移动 · 原始数组元素始终原位不动",It=0,oe=-1,te="--",Pt="--",_t="--",Mt="*(p + i)",Jt="--",q=0,ct="0",X=0,J="url(#haloGreen)",Ht="#2c3a34",mt="#2c3a34",V=0,G="传动待机 0 RPM",Qt=-38,Vt="#2c3a34",Z="#2c3a34",U="等待扫描模块接入",H="通过 *(p+i) 访问合法范围，累计总和",bt="待检状态",K="#8ee6cd",W="#635943",zt=0,Ct=0,Bt=-1,Lt="n=4 [2,-1,4,0] → 期望 5 | 实测 --",rt="#2a3832",pt="url(#haloGreen)",Y=0,F="待检",dt=0,jt="url(#haloGreen)",Yt=0,Gt=0,Ft="#3c5249",vt=0,Tt="#5a3428",it="--",nt="待解锁";const Nt=[.1,.1,.1,.1];let N="#635943",D="#2a3832",At="url(#haloGreen)",Rt=0,kt="核心待检",ut="期望返回: 5",tt="等待 sum_ptr(p, n) 验收",j=-38,Zt="return 5",ee=-274,le=0,v=-40,p=0,L=0,w=0,ot="A6 BOSS",Q="浮空城中央内存修复核心 · 指针扫描待命",wt="#9d7948",Ot="#2c3a34",re=.06,xe="STAGE I · 连续内存阵列 [2, -1, 4, 0] (原位不动)",ie="STAGE III · 中央内存修复核心 (Boss 三幕)";const yt=[0,0,0,0,0],de=[0,0,0,0],se=[0,0,0,0],ae=["#2c3a34","#2c3a34","#2c3a34","#2c3a34"];if(n==="idle_fault"){const d=.5+.5*Math.sin(c/B*Math.PI*2);bt="待检 · 核心休眠",K="#fb9873",W="#945640",ie="STAGE III · 中央内存核心待修复",Qt=-34+Math.sin(c/B*Math.PI*2)*2.5,Vt=d>.5?"#fb9873":"#5a3428",$=d>.5?"#8b4b38":"#4b332b",Tt=d>.5?"#fb9873":"#5a3428",ot="STANDBY",Q="中央内存修复核心锁止 · 等待指针扫描模块接入",wt="#8a523e",Ot=d>.5?"#fb9873":"#5a3428",rt="#4a332b",F="待检",N="#7d5342",D="#fb9873",At="url(#haloRust)",Rt=.2+.24*d,kt="中央核心未解锁",ut="四层机械锁闭 · 扫描未启动",tt="请先观看教学示意再正式提交",yt[2]=1.2+.25*d}else if(n==="demo_guide"&&O){bt="教学示意 · n=0 空指针",K="#8ee6cd",W="#8ee6cd",xe="STAGE I · 空指针边界 p = NULL, n = 0 (严禁解引用)",ie="STAGE III · 空指针安全教学示意（不发奖励）";const d=s(r(0,.7,c));for(let i=0;i<5;i++)yt[i]=.65*d;Qt=o(-38,16,R(r(.05,.45,c))),Vt="#8ee6cd",S=C,m=0,M=1,st="LOCK",$="#8ee6cd",qt=s(r(.25,.85,c)),lt="n = 0 · 无合法可访单元",at="基址 p = NULL  |  长度 n = 0 (跳过循环)",Et="安全拦截激活 · 扫描臂停机保护，不发生空指针解引用",te="NULL",Pt="0",_t="--",Mt="空指针保护",Jt="禁止解引用",q=0,ct="0",J="url(#haloSea)",X=.55*s(r(1,1.8,c)),G="扫描臂停机 · 直接返回 0",Z="#8ee6cd",U="n=0 空指针安全拦截生效",H="直接返回 0，绝不执行 *(p+i) 解引用",ot="DEMO n=0",Q="教学示意：n=0 允许空指针，扫描臂停机直接返回 0",wt="#8ee6cd",Ot="#8ee6cd",c>=1.65&&(j=o(-38,0,R(r(1.65,2.25,c))),Zt="return 0",it="0",nt="空输入返回 0",Lt="教学边界: n=0, p=NULL → 返回 0",rt="#8ee6cd",pt="url(#haloSea)",Y=.72,F="安全返回",N="#8ee6cd",D="#8ee6cd",At="url(#haloSea)",Rt=.65,kt="空指针安全教学完成",ut="n=0, p=NULL → return 0",tt="教学示意 · 不冒充真实执行轨迹")}else if(n==="demo_guide"){bt="教学示意 · 非实测",K="#8ee6cd",W="#8ee6cd",ie="STAGE III · 教学示意（非实测轨迹 · 不发奖励）";const d=s(r(0,.7,c));for(let i=0;i<5;i++)yt[i]=E(r(.06*i,.06*i+.26,c),0,.68);if(Qt=o(-38,16,R(r(.05,.42,c))),Vt=d>.45?"#8ee6cd":"#edcc83",m=o(0,-14,s(r(.18,.52,c))),M=1-s(r(.28,.55,c)),_=o(.35,.95,d),$="#8ee6cd",It=s(r(.3,.75,c)),te=d>.45?"A":"--",Pt=d>.45?"4":"--",ot="教学示意",wt="#8ee6cd",Ot="#8ee6cd",c<1.2){const i=g(r(.65,1.15,c));S=o(C,I[0],i),st="p+0",_t="0",Mt="基址接入",Jt="p → A+0",se[0]=i*.7,Q="第一阶段（教学示意）：基址 p 定位至首元素 A+0",Z="#8ee6cd",U="第一阶段：基址接入 (p = A)",H="游标移动至首元素 p+0，原始数组不移动",G="基址对齐 p+0"}else if(c>=1.2&&c<7.4){let i=0;for(let $t=0;$t<4;$t++)c>=Xt[$t].start&&(i=$t);const h=Xt[i],x=c-h.start,u=h.end-h.start;for(let $t=0;$t<i;$t++)ae[$t]=A[$t]<0?"#fb9873":A[$t]===0?"#8ee6cd":"#b9f6a1";const ne=i===0?I[0]:I[i-1],pe=I[i],ge=.18,we=.34,ue=u-.18;x<ge?(S=o(ne,pe,g(x/ge)),et=0):(S=pe,x<we?et=o(0,14,s((x-ge)/(we-ge))):x<ue?et=14:et=o(14,0,g((x-ue)/.18)));const he=A[i],ye=ht[i],ke=xt[i],Le=he<0,ve=he===0;if(st="p+"+i,_t=String(i),Mt="*(p + "+i+")",x>=.32){const $t=g(r(.42,1.05,x));q=o(ye,ke,$t),ct=String(Math.round(q)),V=q*64,Jt=String(he),oe=E((x-.32)/.18,0,1),gt=x<ue?.88:0,se[i]=.92,de[i]=x<ue?.78:.25,ae[i]=Le?"#fb9873":ve?"#8ee6cd":"#b9f6a1",Le?(mt="#fb9873",J="url(#haloRust)",X=.72*$t,G="负数反转 (-1) · 逆时针回退",Z="#fb9873",U="偏移 1：读取 *(p+1) = -1，累计 2 → 1",H="负数驱动累加轴反向回退，原数组 -1 不变",Q="第二阶段（教学示意）：偏移 1 读取 -1，累加器反向回退至 1"):ve?(J="url(#haloSea)",X=.55*$t,G="零增量 (+0) · 保持累计 5",Z="#8ee6cd",U="偏移 3：读取 *(p+3) = 0，累计保持 5",H="已达末位合法单元 p+3，即将停止扫描",Q="第二阶段（教学示意）：偏移 3 读取 0，累计保持 5"):(Ht="#b9f6a1",J="url(#haloGreen)",X=.72*$t,G="正向累加 (+"+he+") · 顺时针推进",Z="#b9f6a1",U="偏移 "+i+"：读取 *(p+"+i+") = "+he+"，累计 "+ye+" → "+ke,H="指针游标前移，原始数组元素保持原位不变",Q="第二阶段（教学示意）：偏移 "+i+" 读取 "+he+"，累计升至 "+ke),Lt="n=4 [2,-1,4,0] → 期望 5 | 累计 "+Math.round(q)}else q=ye,ct=String(ye),V=ye*64,Jt="...",G="180ms 游标滑移至 p+"+i,Z="#8ee6cd",U="游标移动至合法单元 p+"+i,H="准备解引用读取 *(p+"+i+")"}else{const i=c-7.4,h=g(r(0,.65,i));S=o(I[3],C,h),st="DONE";for(let u=0;u<4;u++)ae[u]=A[u]<0?"#fb9873":A[u]===0?"#8ee6cd":"#b9f6a1",se[u]=.55;_t="4",Mt="扫描结束",Jt="sum = 5",q=5,ct="5",V=320,J="url(#haloSea)",X=.68,G="停止越界 · 锁定总和 5",zt=s(r(.1,.55,i)),it="5",nt="教学示意总和",j=o(-38,0,R(r(.2,.78,i))),Zt="return 5",Lt="n=4 [2,-1,4,0] → 期望 5 | 示意 5";const x=s(r(.3,1.15,i));for(let u=0;u<5;u++)yt[u]=o(.68,.92,x);rt="#8ee6cd",pt="url(#haloSea)",Y=.72*x,F="示意通过",Q="第三阶段（教学示意）：停止扫描确认总和 5 · 不越界访问",Z="#8ee6cd",U="第三阶段：扫描结束，确认总和 5",H="原数组 [2,-1,4,0] 完整未变 · 非真实执行轨迹",N="#8ee6cd",D="#8ee6cd",At="url(#haloSea)",Rt=.65*x,kt="教学示意完成 · 返回 5",ut="2 + (-1) + 4 + 0 = 5",tt="示意轨迹仅供教学 · 不发奖励"}}else if(n==="compile_error"){bt="冷态拒签 · 编译失败",K="#fb9873",W="#fb9873",ie="STAGE III · 编译未通过（冷态拒签）",S=C,m=0,M=1,$="#58352b",ct="--",it="--",nt="冷态锁止";const d=r(0,.22,c),i=r(.22,.45,c),h=c>.2&&c<.42?Math.sin((c-.2)*68)*(1-(c-.2)/.22)*3:0;if(Qt=-38+s(d)*9-s(i)*9+h,Vt="#5e3328",le=E(r(.22,.4,c),0,1),v=o(-40,0,R(r(.26,.78,c))),G="冷态锁止 · 0 RPM",Z="#fb9873",U="编译失败 · 扫描主机未通电",H="请检查 int sum_ptr(const int *p, int n)",ot="REJECTED",Q="冷态拒签：编译未通过，中央内存核心未接入",wt="#fb9873",Ot="#fb9873",c>=.72){const x=s(r(.72,1.15,c));yt[2]=1.85*x,Lt="n=4 [2,-1,4,0] → 编译失败未执行",rt="#fb9873",pt="url(#haloRust)",Y=.65*x,F="拒签",N="#fb9873",D="#fb9873",At="url(#haloRust)",Rt=.68*x,kt="冷态拒签 · 编译失败",ut="未执行扫描与累加",tt="修正编译错误后重新提交"}}else if(n==="runtime_error"){bt="运行抱闸 · 中途冻结",K="#fb9873",W="#fb9873",ie="STAGE III · 运行时机械抱闸";const d=s(r(0,.6,c));for(let i=0;i<5;i++)yt[i]=c<1.75?.55*d:.12;if(Qt=c<1.75?o(-38,16,d):o(16,-24,s(r(1.75,2.15,c))),Vt=c<1.75?"#8ee6cd":"#fb9873",m=o(0,-14,s(r(.15,.5,c))),M=1-s(r(.25,.5,c)),te=c>=.45?"A":"--",Pt=c>=.45?"4":"--",c>=.65&&c<1.75){const i=g((c-.65)/1.1);S=o(C,198,i),V=i*140,$="#edcc83",Z="#edcc83",U="扫描机构运行中…",G="导轨推进中…",ot="RUNNING",Q="指针扫描运行中…"}else if(c>=1.75){const i=c-1.75;S=198+(i<.3?Math.sin(i*48)*(1-i/.3)*3.8:0),V=140,$="#fb9873",ct="--",it="--",nt="抱闸中止",L=s(r(1.75,1.96,c)),w=c<2.38?E(1-(c-1.75)/.63,0,1):0,p=s(r(1.95,2.38,c)),ft=.72,G="紧急抱闸 · 机构锁死",Z="#fb9873",U="运行中断 · 机械中途抱闸",H="未凭空断定越界或空指针解引用",yt[1]=1.95,yt[3]=1.95,ot="BRAKE",Q="运行异常抱闸中止 · 未定位具体异常原因",wt="#fb9873",Ot="#fb9873";const x=s(r(2,2.5,c));Lt="n=4 [2,-1,4,0] → 运行中断无输出",rt="#fb9873",pt="url(#haloRust)",Y=.68*x,F="中断",N="#fb9873",D="#fb9873",At="url(#haloRust)",Rt=.7*x,kt="运行中断 · 机械抱闸",ut="累加冻结 · 核心未启动",tt="请检查指针安全与循环边界"}}else if(n==="public_mismatch_1"||n==="public_mismatch_2"){const d=n==="public_mismatch_1",i=d?3:7;bt=d?"公开差异 · 偏少(3)":"公开差异 · 偏多(7)",K="#fb9873",W="#fb9873",ie="STAGE III · 公开结果差异（离线模拟预览）";const h=s(r(0,.75,c));for(let x=0;x<5;x++)yt[x]=.5*h;if(Qt=o(-38,16,h),Vt="#8ee6cd",m=o(0,-14,h),M=1-h,It=h,te=h>.35?"A":"--",Pt=h>.35?"4":"--",ft=.55,c>=.75&&c<2.25){const x=(c-.75)/1.5,u=x<.5?g(x*2):g((1-x)*2);S=o(C,I[3],u),q=o(0,i,g(r(1.1,2.2,c))),ct=String(Math.round(q)),V=q*55,$="#edcc83",Z="#edcc83",U="正在核验公开样例返回值…",G="公开样例汇总核验",ot="CHECK",Q="正在比对公开样例输出（离线模拟预览）…"}else if(c>=2.25){S=C,q=i,ct=String(i),V=i*55,it=String(i),nt="核验不符";const x=s(r(2.45,3.2,c));yt[2]=1.95*x,yt[4]=1.95*x,J="url(#haloRust)",X=.65*x,j=o(-38,0,R(r(2.35,2.95,c))),Zt="return "+i,Lt="n=4 [2,-1,4,0] → 期望 5 | 实测 "+i,Z="#fb9873",U=d?"模拟预览差异：实测 3 ≠ 期望 5":"模拟预览差异：实测 7 ≠ 期望 5",H="仅表现公开输出差异，不推断具体源码行",G="结果偏差 · 核心保持锁止",ot="DIFF",Q=d?"公开输出差异（模拟预览）：实测 3 ≠ 期望 5（偏少）":"公开输出差异（模拟预览）：实测 7 ≠ 期望 5（偏多）",wt="#fb9873",Ot="#fb9873",rt="#fb9873",pt="url(#haloRust)",Y=.72*x,F="差异",N="#fb9873",D="#fb9873",At="url(#haloRust)",Rt=.72*x,kt=d?"公开未通过 · 结果偏少":"公开未通过 · 结果偏多",ut="期望 5 | 模拟实测 "+i,tt="仅表达公开差异，不归因源码行"}}else if(n==="hidden_fail"){bt="公开通过 · 隐藏密封",K="#edcc83",W="#edcc83",ie="STAGE III · 隐藏区已密封（离线模拟预览）";const d=s(r(0,1.35,c));for(let i=0;i<3;i++)yt[i]=.85*d;if(Qt=o(-38,16,s(r(0,.45,c))),Vt="#b9f6a1",m=o(0,-14,s(r(0,.42,c))),M=1-s(r(.1,.42,c)),It=1,te="A",Pt="4",c<1.35){const i=c<.675?g(c/.675):g((1.35-c)/.675);S=o(C,I[3],i)}else S=C;if(q=o(0,5,g(r(.5,1.32,c))),ct=String(Math.round(q)),V=q*64,it="5",nt="首例通过",j=o(-38,0,R(r(1.12,1.55,c))),Zt="return 5",c>=1.32&&(Lt="n=4 [2,-1,4,0] → 期望 5 | 实测 5 ✓",rt="#b9f6a1",pt="url(#haloGreen)",Y=.88,F="公开通过",N="#b9f6a1",D="#b9f6a1",At="url(#haloGreen)",Rt=.6,kt="公开首例通过 · 进入隐藏区",ut="public-01 (5) 已核验通过",tt="即将降下隐藏测例密封隔板"),ot="SEALED",Q="公开首例通过 · 隐藏测例区已由不透明密封隔板封闭",wt="#edcc83",Ot="#edcc83",Z="#b9f6a1",U="公开首例通过 · 进入隐藏验收",H="隐藏测例受密封保护，不展示细节",G="公开通过 · 密封隔板待闭合",c>=1.75){const i=g(r(1.75,3.18,c)),h=c>3.18&&c<3.46?-Math.sin(r(3.18,3.46,c)*Math.PI)*4:0;ee=o(-274,0,i)+h,yt[3]=1.9*s(r(2.95,3.7,c)),yt[4]=1.9*s(r(3.1,3.85,c)),c>=3.18&&(Z="#edcc83",U="公开通过 · 隐藏测例未全过（密封）",H="请检查 n=0 空指针、单元素及负数边界",G="密封隔板闭合 · 隐藏细节不可见")}}else if(n==="boss_clear"){bt="BOSS 通关 · 三幕复苏",K="#b9f6a1",W="#b9f6a1",ie="STAGE III · 中央内存核心复苏";const d=s(r(0,.7,c));if(Qt=o(-38,16,R(r(.05,.48,c))),Vt="#b9f6a1",m=o(0,-14,d),M=1-d,_=.98,It=s(r(.15,.65,c)),te="A",Pt="4",$="#b9f6a1",c<2.8){const i=r(.55,2.05,c),h=i<.5?g(i*2):g((1-i)*2);S=o(C,I[3],h),st=i>.05&&i<.95?"SCAN":"PASS",q=o(0,5,g(r(.85,2,c))),ct=String(Math.round(q)),V=q*64,Ht=c>=.85&&c<2.1?"#b9f6a1":"#2c3a34",J="url(#haloGreen)",X=.68*s(r(1.6,2.4,c));for(let u=0;u<4;u++){const ne=r(.75+u*.22,1.05+u*.22,c);se[u]=.8*ne,ae[u]=ne>.5?"#b9f6a1":"#2c3a34"}const x=s(r(1.85,2.6,c));Lt=c>=1.95?"n=4 [2,-1,4,0] → 期望 5 | 实测 5 ✓":"n=4 [2,-1,4,0] → 正在验收…",rt=c>=1.95?"#b9f6a1":"#8ee6cd",pt="url(#haloGreen)",Y=.85*x,F=c>=1.95?"验收通过":"核验中",yt[0]=.85*d,yt[1]=.85*x,ot="第一幕 · ACT I",Q="内存扫描验收完成。",wt="#8ee6cd",Ot="#b9f6a1",Z="#b9f6a1",U="第一幕：内存扫描验收完成",H="公开样例返回 5 确认 · 扫描模块就绪",G="第一幕 · 扫描验收锁定",kt="第一幕 · 扫描验收",ut="sum_ptr 验收结果: 5",tt="准备汇合核心修复总线"}else if(c<5.8){const i=c-2.8;S=C,st="OK",q=5,ct="5",V=320,J="url(#haloGreen)",X=.72;for(let u=0;u<4;u++)ae[u]="#b9f6a1",se[u]=.75;Lt="n=4 [2,-1,4,0] → 期望 5 | 实测 5 ✓",rt="#b9f6a1",pt="url(#haloGreen)",Y=.88,F="通过";const h=R(r(.25,1.15,i));Ct=o(0,12,h),zt=s(r(.15,.9,i)),Bt=i*1.4%1;const x=s(r(1.05,2.35,i));it="5",nt=x>.5?"链路贯通":"汇合中…",Ft=x>.4?"#8ee6cd":"#3c5249",jt="url(#haloSea)",dt=.45*x,Tt=x>.6?"#edcc83":"#fb9873",j=o(-38,0,R(r(1.45,2.15,i))),Zt="return 5",yt[0]=.9,yt[1]=.9,yt[2]=.9*s(r(.5,1.4,i)),yt[3]=.9*s(r(1.3,2.2,i)),ot="第二幕 · ACT II",Q="修复数据就绪，核心链路贯通。",wt="#edcc83",Ot="#edcc83",Z="#8ee6cd",U="第二幕：修复数据汇合核心",H="总和 5 沿三路总线进入核心，接口闭合",G="第二幕 · 总线接口闭合",N="#8ee6cd",D="#8ee6cd",At="url(#haloSea)",Rt=.65*x,kt="第二幕 · 核心链路贯通",ut="修复数据: 5 已接入核心",tt="准备解除四层机械锁"}else{const i=c-5.8;S=C,st="OK",q=5,ct="5",V=320,J="url(#haloGreen)",X=.8;for(let u=0;u<4;u++)ae[u]="#b9f6a1",se[u]=.85,de[u]=.38;Lt="n=4 [2,-1,4,0] → 期望 5 | 实测 5 ✓",rt="#b9f6a1",pt="url(#haloGreen)",Y=.94,F="通过",Ct=12,zt=1,Bt=i*1.1%1,j=0,Zt="return 5";const h=R(r(0,.85,i));vt=o(0,15,h),Tt=h>.5?"#b9f6a1":"#edcc83";const x=g(r(.5,3.3,i));Yt=x*240,Gt=-x*360,Ft="#b9f6a1",jt="url(#haloGreen)",dt=o(.45,.95,s(r(.5,2.2,i))),it="5",nt="核心运行中";for(let u=0;u<4;u++)Nt[u]=o(.1,.95,s(r(.7+u*.28,1.35+u*.28,i)));for(let u=0;u<5;u++)yt[u]=o(.85,1,s(r(.6+u*.16,1.4+u*.16,i)));re=o(.06,.82,s(r(1.2,2.8,i))),ot="第三幕 · ACT III",Q="中央内存核心恢复运行。",wt="#b9f6a1",Ot="#b9f6a1",Z="#b9f6a1",U="第三幕：中央内存核心复苏",H="机械锁解除 · 能源管路全线贯通 · 工坊恢复",G="A6 BOSS 通关 · 全核心在线",N="#b9f6a1",D="#b9f6a1",At="url(#haloGreen)",Rt=.92,kt="BOSS 通关 · 核心复苏",ut="return 5 · 全量核验通过",tt="浮空城中央内存核心恢复运行"}}l(e.bgGlowL,"opacity",re.toFixed(3)),l(e.bgGlowR,"opacity",re.toFixed(3)),l(e.broadcastFrame,"stroke",wt),l(e.broadcastLedL,"fill",Ot),l(e.broadcastLedR,"fill",Ot),f(e.broadcastActTag,ot),f(e.broadcastText,Q);for(let d=0;d<5;d++){const i=yt[d];if(i<=.01)l(e.vlamps[d],"fill","#2c3a34"),l(e.vlampGlows[d],"opacity","0");else if(i>1.01){const h=E(i-1,0,1);l(e.vlamps[d],"fill","#fb9873"),l(e.vlampGlows[d],"fill","url(#haloRust)"),l(e.vlampGlows[d],"opacity",(.68*h).toFixed(3))}else l(e.vlamps[d],"fill",i>.78?"#b9f6a1":"#8ee6cd"),l(e.vlampGlows[d],"fill","url(#haloGreen)"),l(e.vlampGlows[d],"opacity",(.82*i).toFixed(3))}const ce=-((S-C)%12);l(e.scanScrewThreads,"transform","translate("+ce.toFixed(2)+",0)"),l(e.legalRangeBracket,"opacity",_.toFixed(3)),f(e.rangeBracketText,lt),l(e.diagOobLine,"opacity",ft.toFixed(3)),l(e.nullSafeVeil,"opacity",qt.toFixed(3)),f(e.arrayFoot1,at),f(e.arrayFoot2,Et);for(let d=0;d<4;d++)l(e.cellHalos[d],"opacity",de[d].toFixed(3)),l(e.cellOutlines[d],"opacity",se[d].toFixed(3)),l(e.cellDots[d],"fill",ae[d]);l(e.scanCarriage,"transform","translate("+S.toFixed(2)+",142)"),l(e.scanProbe,"transform","translate(0,"+et.toFixed(2)+")"),l(e.probeSpark,"opacity",gt.toFixed(3)),f(e.carriageTag,st),l(e.carriageLed,"fill",$),l(e.scanLockPin,"transform","translate(0,"+m.toFixed(2)+")"),l(e.scanLockPin,"opacity",M.toFixed(3)),l(e.scanBrake,"opacity",L.toFixed(3)),l(e.brakeSparks,"opacity",w.toFixed(3)),l(e.busAbCore,"stroke",It>.4?"#8ee6cd":"#354840"),oe>=0&&oe<=1?(l(e.busAbPulse,"cx",o(404,422,oe).toFixed(2)),l(e.busAbPulse,"opacity","0.95")):l(e.busAbPulse,"opacity","0"),f(e.hostModeText,bt),l(e.hostModeText,"fill",K),l(e.hostModeBg,"stroke",W),f(e.ctrlPVal,te),f(e.ctrlNVal,Pt),f(e.ctrlIVal,_t),f(e.ctrlDerefLbl,Mt),f(e.ctrlDerefVal,Jt);const Ut=E(-54+q*18,-90,90);l(e.accumNeedle,"transform","rotate("+Ut.toFixed(2)+")"),l(e.accumHalo,"fill",J),l(e.accumHalo,"opacity",X.toFixed(3)),f(e.accumSumText,ct),l(e.dirFwdLed,"fill",Ht),l(e.dirRevLed,"fill",mt),l(e.accumGearA,"transform","translate(52,126) rotate("+V.toFixed(1)+")"),l(e.accumGearB,"transform","translate(94,126) rotate("+(-V*1.25).toFixed(1)+")"),l(e.accumGearC,"transform","translate(142,126) rotate("+(V*1.07).toFixed(1)+")"),f(e.driveDirText,G),l(e.relayKnife,"transform","rotate("+Qt.toFixed(2)+")"),l(e.relayLed,"fill",Vt),l(e.scanResLed,"fill",Z),f(e.scanResTitle,U),f(e.scanResSub,H),l(e.compileLockOverlay,"opacity",le.toFixed(3)),l(e.compileBoltBar,"transform","translate(0,"+v.toFixed(2)+")"),l(e.runtimeBrakeOverlay,"opacity",p.toFixed(3));const fe=zt>.4?"#b9f6a1":"#354840";l(e.coreBusCore1,"stroke",fe),l(e.coreBusCore2,"stroke",fe),l(e.coreBusCore3,"stroke",fe),l(e.busCouplerTop,"transform","translate(0,"+Ct.toFixed(2)+")"),l(e.busCouplerBot,"transform","translate(0,"+(-Ct).toFixed(2)+")"),Bt>=0&&Bt<=1?(l(e.coreBusPacket,"cx",o(758,778,Bt).toFixed(2)),l(e.coreBusPacket,"opacity","0.95")):l(e.coreBusPacket,"opacity","0"),f(e.pubSampleLine,Lt),l(e.pubLamp,"fill",rt),l(e.pubLampHalo,"fill",pt),l(e.pubLampHalo,"opacity",Y.toFixed(3)),f(e.pubLampLabel,F);for(let d=0;d<4;d++)l(e.pipes[d],"opacity",Nt[d].toFixed(3)),l(e.lockLeds[d],"fill",Tt);l(e.coreMasterHalo,"fill",jt),l(e.coreMasterHalo,"opacity",dt.toFixed(3)),l(e.coreRingOuter,"transform","rotate("+Yt.toFixed(2)+")"),l(e.coreRingInner,"transform","rotate("+Gt.toFixed(2)+")"),l(e.coreEnergyRing,"stroke",Ft),l(e.coreLocks[0],"transform","translate(0,"+(-vt).toFixed(2)+")"),l(e.coreLocks[1],"transform","translate("+vt.toFixed(2)+",0)"),l(e.coreLocks[2],"transform","translate(0,"+vt.toFixed(2)+")"),l(e.coreLocks[3],"transform","translate("+(-vt).toFixed(2)+",0)"),f(e.coreCenterVal,it),f(e.coreCenterSub,nt),l(e.acceptCardBg,"stroke",N),l(e.acceptLed,"fill",D),l(e.acceptHalo,"fill",At),l(e.acceptHalo,"opacity",Rt.toFixed(3)),f(e.acceptTitle,kt),f(e.acceptLine1,ut),f(e.acceptLine2,tt),l(e.outputSlip,"transform","translate(0,"+j.toFixed(2)+")"),f(e.outputSlipText,Zt),l(e.hiddenSealShutter,"transform","translate(0,"+ee.toFixed(2)+")");const me=Number.isFinite(y.passed)?y.passed:1,be=Number.isFinite(y.total)?y.total:8;f(e.sealedCountText,me+" / "+be),f(e.benchLeftNote,xe),f(e.benchRightNote,ie)}return{duration(n,k){return n==="demo_guide"&&k==="null_zero"?3.8:(z[n]||z.demo_guide).duration},draw(n,k,a,O){b=O==="null_zero"?"null_zero":"public",a&&(y.passed=Number.isFinite(a.passed)?a.passed:1,y.total=Number.isFinite(a.total)&&a.total>0?a.total:8),P(k,n)}}}const Pe=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A6-01 浮空城内存坐标维修站机械动画">
      <defs>
        <!-- Vault Architecture Gradients -->
        <linearGradient id="vaultBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172320"/>
          <stop offset="46%" stop-color="#131c1a"/>
          <stop offset="100%" stop-color="#0d1412"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27372f"/>
          <stop offset="18%" stop-color="#1f2d27"/>
          <stop offset="85%" stop-color="#17221e"/>
          <stop offset="100%" stop-color="#111917"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0e1513"/>
          <stop offset="22%" stop-color="#141e1b"/>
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

        <!-- Ivory Plaques & Value Drum -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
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

        <!-- Precision Coordinate Grid Pattern -->
        <pattern id="coordGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#25342e" stroke-width="0.75" opacity="0.6"/>
        </pattern>

        <!-- Clip Paths -->
        <clipPath id="cellADrumClip">
          <rect x="260" y="232" width="76" height="60" rx="4"/>
        </clipPath>
        <clipPath id="vRailClip">
          <rect x="431" y="122" width="8" height="268" rx="2"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="990" y="264" width="116" height="32" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="844" y="236" width="282" height="178" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: CORE MEMORY VAULT HALL & COORDINATE CORNICE BACKDROP    -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#vaultBgGrad)"/>
        <rect x="0" y="0" width="1160" height="424" fill="url(#coordGrid)"/>

        <!-- Architectural Vault Ribs & Recessed Coordinate Arches -->
        <g stroke="#293832" stroke-width="2" fill="none" opacity="0.75">
          <path d="M 28 424 L 28 84 Q 28 48 64 48 L 384 48 Q 416 48 416 84 L 416 424"/>
          <path d="M 454 424 L 454 84 Q 454 48 490 48 L 778 48 Q 814 48 814 84 L 814 424"/>
          <path d="M 832 424 L 832 84 Q 832 48 868 48 L 1102 48 Q 1138 48 1138 84 L 1138 424"/>
        </g>

        <!-- Overhead Coordinate Bus Beam & Engraved Ruler Scale -->
        <rect x="0" y="0" width="1160" height="12" fill="url(#steelV)"/>
        <rect x="0" y="12" width="1160" height="5" fill="url(#brassV)"/>
        <rect x="0" y="54" width="1160" height="5" fill="url(#brassV)"/>
        <g stroke="#635943" stroke-width="1" opacity="0.6">
          <line x1="80" y1="17" x2="80" y2="26"/><line x1="160" y1="17" x2="160" y2="23"/>
          <line x1="240" y1="17" x2="240" y2="26"/><line x1="320" y1="17" x2="320" y2="23"/>
          <line x1="400" y1="17" x2="400" y2="26"/><line x1="480" y1="17" x2="480" y2="23"/>
          <line x1="560" y1="17" x2="560" y2="26"/><line x1="640" y1="17" x2="640" y2="23"/>
          <line x1="720" y1="17" x2="720" y2="26"/><line x1="800" y1="17" x2="800" y2="23"/>
          <line x1="880" y1="17" x2="880" y2="26"/><line x1="960" y1="17" x2="960" y2="23"/>
          <line x1="1040" y1="17" x2="1040" y2="26"/>
        </g>
        <text x="580" y="31" text-anchor="middle" fill="#8b7d5f" font-size="9.5" letter-spacing="0.2em" class="svg-mono">FLOATING CITADEL · CORE MEMORY COORDINATE STATION · SEC-A6</text>

        <!-- 5 Overhead Vault Sector Status Lamps (x: 150, 365, 580, 795, 1010) -->
        <g id="vault-lamps">
          <g transform="translate(150, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-0" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-0" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-1" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-1" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-2" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-2" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-3" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-3" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-4" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-4" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Inter-Cabinet Structural Pipes -->
        <rect x="812" y="176" width="22" height="12" fill="url(#brassV)"/>
        <rect x="812" y="368" width="22" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: LEFT ZONE — CALLER MEMORY VAULT (x: 22..410, y: 74..422)-->
      <!-- Stacked Independent Cells: B (9), A (x: 2->7), C (4)             -->
      <!-- ================================================================ -->
      <g id="layer-left-vault">
        <!-- Main Armored Enamel Cabinet -->
        <rect x="22" y="74" width="388" height="348" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="29" y="81" width="374" height="334" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M22 94 L22 74 L42 74 L42 80 L28 80 L28 94 Z"/>
          <path d="M410 94 L410 74 L390 74 L390 80 L404 80 L404 94 Z"/>
          <path d="M22 402 L22 422 L42 422 L42 416 L28 416 L28 402 Z"/>
          <path d="M410 402 L410 422 L390 422 L390 416 L404 416 L404 402 Z"/>
        </g>

        <!-- Header Nameplate -->
        <rect x="38" y="84" width="214" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="41" y="87" width="208" height="18" rx="2" fill="#182220"/>
        <text x="145" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">调用方内存仓 · main() 存储区</text>

        <!-- Address vs Value Legend Pill -->
        <rect x="260" y="85" width="134" height="22" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1"/>
        <text x="327" y="99.5" text-anchor="middle" fill="#8ee6cd" font-size="9.8" class="svg-mono">左:地址坐标 | 右:变量值</text>

        <!-- Recessed Vault Interior -->
        <rect x="36" y="114" width="358" height="296" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.5"/>

        <!-- Column Headers inside Vault -->
        <text x="90" y="128" text-anchor="middle" fill="#9d7948" font-size="9" font-weight="700" class="svg-sans">符号地址 (&amp;)</text>
        <text x="186" y="128" text-anchor="middle" fill="#9d7948" font-size="9" font-weight="700" class="svg-sans">变量身份</text>
        <text x="298" y="128" text-anchor="middle" fill="#9d7948" font-size="9" font-weight="700" class="svg-sans">单元数值</text>

        <!-- VAULT BAY 1 (TOP): Address B, Neighboring Variable y = 9 (UNCHANGED) -->
        <g id="vault-bay-b" transform="translate(48, 136)">
          <rect x="0" y="0" width="334" height="74" rx="6" fill="#16211e" stroke="#4f4a3b" stroke-width="1.4"/>
          <!-- Address Plaque B -->
          <rect x="10" y="12" width="66" height="50" rx="4" fill="#101816" stroke="#7d643d" stroke-width="1.3"/>
          <text x="43" y="25" text-anchor="middle" fill="#9d7948" font-size="8.2" class="svg-sans">地址坐标</text>
          <text x="43" y="51" text-anchor="middle" fill="#edcc83" font-size="24" font-weight="700" class="svg-mono">B</text>
          <!-- Bulkhead Divider -->
          <line x1="88" y1="10" x2="88" y2="64" stroke="#3c4741" stroke-width="1.2"/>
          <!-- Variable Name -->
          <text x="138" y="33" text-anchor="middle" fill="#c5c0ae" font-size="11.5" font-weight="700" class="svg-mono">邻仓变量 y</text>
          <text id="bay-b-status" x="138" y="51" text-anchor="middle" fill="#82918b" font-size="9.5" class="svg-sans">非目标 · 保持不变</text>
          <!-- Value Window -->
          <rect x="212" y="12" width="76" height="50" rx="4" fill="#0d1412" stroke="#5b5442" stroke-width="1.3"/>
          <text x="250" y="45" text-anchor="middle" fill="#c9c3b0" font-size="26" font-weight="700" class="svg-mono">9</text>
          <!-- Inactive Socket on Right Edge -->
          <rect x="322" y="26" width="14" height="22" rx="2" fill="url(#steelV)" stroke="#4c4638" stroke-width="1"/>
          <circle cx="305" cy="37" r="4" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
        </g>

        <!-- VAULT BAY 2 (MIDDLE, TARGET!): Address A, Caller Variable x (init 2 -> 7) -->
        <g id="vault-bay-a">
          <!-- Target Bay Glow Halo -->
          <rect id="bay-a-halo" x="44" y="216" width="342" height="92" rx="9" fill="none" stroke="#8ee6cd" stroke-width="3.5" opacity="0"/>
          <rect id="bay-a-frame" x="48" y="220" width="334" height="84" rx="6" fill="#1a2823" stroke="#9d7948" stroke-width="1.8"/>

          <!-- Left: Address Plaque A (&x) -->
          <rect id="addr-a-box" x="58" y="232" width="66" height="60" rx="4" fill="#101a18" stroke="#8ee6cd" stroke-width="1.6"/>
          <circle id="addr-a-halo" cx="91" cy="262" r="30" fill="url(#haloSea)" opacity="0"/>
          <text x="91" y="246" text-anchor="middle" fill="#8ee6cd" font-size="8.5" font-weight="700" class="svg-mono">&amp;x 地址</text>
          <text x="91" y="278" text-anchor="middle" fill="#f4edda" font-size="28" font-weight="700" class="svg-mono">A</text>

          <!-- Brass Bulkhead Divider -->
          <line x1="136" y1="230" x2="136" y2="294" stroke="#635943" stroke-width="1.4"/>

          <!-- Center: Variable Identity -->
          <text x="190" y="250" text-anchor="middle" fill="#f4edda" font-size="13" font-weight="700" class="svg-mono">目标变量 x</text>
          <text id="bay-a-sub" x="190" y="268" text-anchor="middle" fill="#edcc83" font-size="9.6" class="svg-sans">初值 2 · 等待 *p 写入</text>
          <rect x="150" y="276" width="80" height="17" rx="3" fill="#121c19" stroke="#635943" stroke-width="1"/>
          <text id="bay-a-deref-tag" x="190" y="288" text-anchor="middle" fill="#8ee6cd" font-size="9" font-weight="700" class="svg-mono">原调用方变量</text>

          <!-- Right: Clip-Masked 180ms Flip-Drum Value Window (Slots: 2, 7, 9) -->
          <rect x="256" y="228" width="84" height="68" rx="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="260" y="232" width="76" height="60" rx="4" fill="#0d1412"/>
          <g clip-path="url(#cellADrumClip)">
            <g id="cell-a-drum" transform="translate(0, 0)">
              <!-- Slot 0 (y=0): value 2 -->
              <rect x="262" y="234" width="72" height="56" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="262" y1="262" x2="334" y2="262" stroke="#c8b996" stroke-width="1"/>
              <text x="298" y="275" text-anchor="middle" fill="#182220" font-size="36" font-weight="700" class="svg-mono">2</text>
              <!-- Slot 1 (y=60): value 7 -->
              <rect x="262" y="294" width="72" height="56" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="262" y1="322" x2="334" y2="322" stroke="#c8b996" stroke-width="1"/>
              <text x="298" y="335" text-anchor="middle" fill="#143321" font-size="36" font-weight="700" class="svg-mono">7</text>
              <!-- Slot 2 (y=120): value 9 (for public_mismatch_2) -->
              <rect x="262" y="354" width="72" height="56" rx="3" fill="#321e19"/>
              <line x1="262" y1="382" x2="334" y2="382" stroke="#5a3428" stroke-width="1"/>
              <text x="298" y="395" text-anchor="middle" fill="#fb9873" font-size="36" font-weight="700" class="svg-mono">9</text>
            </g>
            <rect x="260" y="232" width="76" height="9" fill="#000" opacity="0.22"/>
            <rect x="260" y="283" width="76" height="9" fill="#000" opacity="0.25"/>
          </g>

          <!-- Target Bay Status LED & Right-Edge Dereference Docking Socket -->
          <circle id="bay-a-led" cx="354" cy="262" r="5" fill="#2c3a34" stroke="#8b693b" stroke-width="1.1"/>
          <rect x="370" y="246" width="16" height="32" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
          <circle id="bay-a-dock-halo" cx="384" cy="262" r="18" fill="url(#haloGreen)" opacity="0"/>
          <circle id="bay-a-dock-ring" cx="378" cy="262" r="4.5" fill="#131c1a" stroke="#8ee6cd" stroke-width="1.4"/>
        </g>

        <!-- VAULT BAY 3 (BOTTOM): Address C, Neighboring Variable z = 4 (UNCHANGED) -->
        <g id="vault-bay-c" transform="translate(48, 314)">
          <rect x="0" y="0" width="334" height="74" rx="6" fill="#16211e" stroke="#4f4a3b" stroke-width="1.4"/>
          <!-- Address Plaque C -->
          <rect x="10" y="12" width="66" height="50" rx="4" fill="#101816" stroke="#7d643d" stroke-width="1.3"/>
          <text x="43" y="25" text-anchor="middle" fill="#9d7948" font-size="8.2" class="svg-sans">地址坐标</text>
          <text x="43" y="51" text-anchor="middle" fill="#edcc83" font-size="24" font-weight="700" class="svg-mono">C</text>
          <line x1="88" y1="10" x2="88" y2="64" stroke="#3c4741" stroke-width="1.2"/>
          <text x="138" y="33" text-anchor="middle" fill="#c5c0ae" font-size="11.5" font-weight="700" class="svg-mono">邻仓变量 z</text>
          <text id="bay-c-status" x="138" y="51" text-anchor="middle" fill="#82918b" font-size="9.5" class="svg-sans">非目标 · 保持不变</text>
          <rect x="212" y="12" width="76" height="50" rx="4" fill="#0d1412" stroke="#5b5442" stroke-width="1.3"/>
          <text x="250" y="45" text-anchor="middle" fill="#c9c3b0" font-size="26" font-weight="700" class="svg-mono">4</text>
          <rect x="322" y="26" width="14" height="22" rx="2" fill="url(#steelV)" stroke="#4c4638" stroke-width="1"/>
          <circle cx="305" cy="37" r="4" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2B: COORDINATE BRIDGE CHANNEL & VERTICAL POINTER GANTRY    -->
      <!-- Open mechanical shaft between Left Vault (410) & Center (460)    -->
      <!-- ================================================================ -->
      <g id="layer-coord-gantry">
        <!-- Upper Address Pickup Conduit (&x -> p) -->
        <path d="M 410 156 L 460 156" stroke="#111917" stroke-width="12"/>
        <path d="M 410 156 L 460 156" stroke="url(#brassV)" stroke-width="7"/>
        <path id="addr-bus-core" d="M 410 156 L 460 156" stroke="#354840" stroke-width="3" stroke-linecap="round"/>
        <!-- Animated Address Token 'A' Traveling Left -> Right into p -->
        <g id="addr-token-a" transform="translate(410, 156)" opacity="0">
          <circle cx="0" cy="0" r="10" fill="#132220" stroke="#8ee6cd" stroke-width="1.8"/>
          <text x="0" y="4" text-anchor="middle" fill="#8ee6cd" font-size="11" font-weight="700" class="svg-mono">A</text>
        </g>

        <!-- Vertical Steel & Brass Leadscrew Column (x = 435, y = 112..396) -->
        <rect x="421" y="110" width="28" height="12" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="421" y="390" width="28" height="12" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="424" y="122" width="4" height="268" fill="url(#steelH)"/>
        <rect x="442" y="122" width="4" height="268" fill="url(#steelH)"/>
        <rect x="431" y="122" width="8" height="268" fill="url(#brassH)"/>
        <!-- Animated Vertical Leadscrew Threads -->
        <g clip-path="url(#vRailClip)">
          <g id="vscrew-threads" stroke="#5c4322" stroke-width="1.5" opacity="0.72">
            <line x1="430" y1="120" x2="440" y2="126"/><line x1="430" y1="134" x2="440" y2="140"/>
            <line x1="430" y1="148" x2="440" y2="154"/><line x1="430" y1="162" x2="440" y2="168"/>
            <line x1="430" y1="176" x2="440" y2="182"/><line x1="430" y1="190" x2="440" y2="196"/>
            <line x1="430" y1="204" x2="440" y2="210"/><line x1="430" y1="218" x2="440" y2="224"/>
            <line x1="430" y1="232" x2="440" y2="238"/><line x1="430" y1="246" x2="440" y2="252"/>
            <line x1="430" y1="260" x2="440" y2="266"/><line x1="430" y1="274" x2="440" y2="280"/>
            <line x1="430" y1="288" x2="440" y2="294"/><line x1="430" y1="302" x2="440" y2="308"/>
            <line x1="430" y1="316" x2="440" y2="322"/><line x1="430" y1="330" x2="440" y2="336"/>
            <line x1="430" y1="344" x2="440" y2="350"/><line x1="430" y1="358" x2="440" y2="364"/>
            <line x1="430" y1="372" x2="440" y2="378"/><line x1="430" y1="386" x2="440" y2="392"/>
          </g>
        </g>

        <!-- Sightline Dashed Pointer Arrow from p=A to Vault Bay A (subtle guide) -->
        <path id="ptr-sightline" d="M 460 262 L 392 262" fill="none" stroke="#8ee6cd" stroke-width="2" stroke-dasharray="4,3" opacity="0"/>

        <!-- ARTICULATED MECHANICAL POINTER LOCATOR ARM (Moves vertically along x=435; Park y=148, Target A y=262) -->
        <g id="locator-carriage" transform="translate(435, 148)">
          <!-- Telescoping Leftward Dereference Arm + Pointer Arrowhead (*p) -->
          <g id="deref-arm-extend" transform="translate(0, 0)">
            <!-- Arm Beam -->
            <rect x="-26" y="-6" width="26" height="12" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <!-- Pointed Brass Dereference Probe Arrowhead pointing LEFT into Vault Bay -->
            <polygon points="-24,-10 -44,0 -24,10" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <polygon id="deref-arrow-glow" points="-26,-6 -40,0 -26,6" fill="#8ee6cd" opacity="0.25"/>
          </g>
          <!-- Right Feed Tube Connecting to Center Controller -->
          <rect x="12" y="-5" width="18" height="10" rx="2" fill="url(#steelV)" stroke="#141a18" stroke-width="0.9"/>
          <!-- Carriage Brass Turret -->
          <rect x="-15" y="-17" width="30" height="34" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-10" y="-11" width="20" height="22" rx="2.5" fill="#17221e" stroke="#7d643d" stroke-width="1"/>
          <text x="0" y="3.5" text-anchor="middle" fill="#8ee6cd" font-size="10.5" font-weight="700" class="svg-mono">*p</text>
          <circle id="arm-led" cx="0" cy="-14" r="3" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <!-- Park Lock Pin -->
          <g id="arm-lock-pin" transform="translate(0, 0)">
            <rect x="-3.5" y="-26" width="7" height="10" rx="1.5" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- Emergency Vertical Rail Brake Caliper & Sparks (runtime_error) -->
        <g id="gantry-brake" transform="translate(435, 204)" opacity="0">
          <rect x="-22" y="-22" width="44" height="9" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-22" y="13" width="44" height="9" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-18" y1="-10" x2="-31" y2="-22"/><line x1="18" y1="-10" x2="31" y2="-22"/>
            <line x1="-18" y1="10" x2="-30" y2="24"/><line x1="18" y1="10" x2="30" y2="24"/>
          </g>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: CENTER ZONE — POINTER COORDINATE CONTROLLER (x:460..814)-->
      <!-- Parameters p (address), v (value), Address Lock & *p=v Writer    -->
      <!-- ================================================================ -->
      <g id="layer-center-ctrl">
        <!-- Main Enamel Cabinet -->
        <rect x="460" y="74" width="354" height="348" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="467" y="81" width="340" height="334" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M460 94 L460 74 L480 74 L480 80 L466 80 L466 94 Z"/>
          <path d="M814 94 L814 74 L794 74 L794 80 L808 80 L808 94 Z"/>
          <path d="M460 402 L460 422 L480 422 L480 416 L466 416 L466 402 Z"/>
          <path d="M814 402 L814 422 L794 422 L794 416 L808 416 L808 402 Z"/>
        </g>

        <!-- Header Plaque & Dynamic Mode Badge -->
        <rect x="476" y="84" width="194" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="479" y="87" width="188" height="18" rx="2" fill="#182220"/>
        <text x="573" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">指针坐标控制器 · set_value</text>

        <rect id="host-mode-bg" x="676" y="85" width="122" height="22" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="737" y="99.5" text-anchor="middle" fill="#8ee6cd" font-size="10.2" font-weight="700" class="svg-sans">待检状态</text>

        <!-- UPPER SUB-PANEL: PARAMETER p (HOLDS ADDRESS A) & PARAMETER v (VALUE 7) -->
        <!-- Left: Pointer Parameter p Register -->
        <g transform="translate(476, 116)">
          <rect x="0" y="0" width="158" height="72" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="15" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-sans">指针参数 int *p (存地址)</text>
          <!-- Address Register Window -->
          <rect id="p-reg-box" x="10" y="22" width="60" height="40" rx="4" fill="#0d1412" stroke="#8ee6cd" stroke-width="1.4"/>
          <circle id="p-reg-halo" cx="40" cy="42" r="24" fill="url(#haloSea)" opacity="0"/>
          <text id="p-reg-val" x="40" y="49" text-anchor="middle" fill="#8ee6cd" font-size="22" font-weight="700" class="svg-mono">--</text>
          <!-- Indexing Gear & Non-Copy Callout -->
          <g id="p-gear" transform="translate(106, 39)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#513c1f" stroke-width="1.2"/>
            <g stroke="#513c1f" stroke-width="2">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <text x="114" y="65" text-anchor="middle" fill="#b7aa89" font-size="8.4" class="svg-sans">存坐标，非值副本</text>
          <circle id="p-led" cx="145" cy="12" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- Right: Value Parameter v Injector -->
        <g transform="translate(642, 116)">
          <rect x="0" y="0" width="156" height="72" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">新值参数 int v (待写入)</text>
          <rect x="10" y="22" width="60" height="40" rx="4" fill="#0d1412" stroke="#9d7948" stroke-width="1.4"/>
          <text id="v-reg-val" x="40" y="49" text-anchor="middle" fill="#edcc83" font-size="22" font-weight="700" class="svg-mono">--</text>
          <!-- Mechanical Value Plunger -->
          <g id="v-plunger" transform="translate(108, 22)">
            <rect x="-14" y="0" width="28" height="7" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.9"/>
            <rect x="-5" y="7" width="10" height="24" fill="url(#steelH)" stroke="#141a18" stroke-width="0.9"/>
            <rect x="-12" y="29" width="24" height="6" rx="1.5" fill="url(#brassH)"/>
          </g>
          <text x="112" y="65" text-anchor="middle" fill="#b7aa89" font-size="8.4" class="svg-sans">经 *p 注入目标仓</text>
          <circle id="v-led" cx="143" cy="12" r="3.5" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- CENTER DEREFERENCE & ADDRESS LOCK CHAMBER (*p = v) -->
        <g id="deref-chamber" transform="translate(476, 196)">
          <rect x="0" y="0" width="322" height="148" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.5"/>
          <text x="161" y="16" text-anchor="middle" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans" letter-spacing="0.05em">地址锁定与解引用写入机构 (*p = v)</text>

          <!-- Left: Analog Coordinate Selector Dial (B / A / C) -->
          <g transform="translate(74, 68)">
            <circle cx="0" cy="0" r="36" fill="url(#ivoryPlate)" stroke="url(#brassV)" stroke-width="3.2"/>
            <circle cx="0" cy="0" r="29" fill="none" stroke="#b5a480" stroke-width="1"/>
            <!-- Symbolic Coordinates B (top-left), A (top), C (top-right) -->
            <text x="-21" y="-6" text-anchor="middle" fill="#4f4635" font-size="10.5" font-weight="700" class="svg-mono">B</text>
            <text x="0" y="-17" text-anchor="middle" fill="#182220" font-size="12" font-weight="700" class="svg-mono">A</text>
            <text x="21" y="-6" text-anchor="middle" fill="#4f4635" font-size="10.5" font-weight="700" class="svg-mono">C</text>
            <text x="0" y="21" text-anchor="middle" fill="#5e523d" font-size="8" font-weight="700" class="svg-sans">坐标锁</text>
            <!-- Pivoting Brass Needle (-55 deg = B, 0 deg = A, +55 deg = C, -110 deg = off) -->
            <g id="coord-dial-needle" transform="rotate(-105)">
              <line x1="0" y1="6" x2="0" y2="-23" stroke="#a63c22" stroke-width="2.4" stroke-linecap="round"/>
            </g>
            <circle cx="0" cy="0" r="4.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          </g>

          <!-- Right: Dereference Execution Gate (*p = v) -->
          <g transform="translate(132, 30)">
            <rect x="0" y="0" width="174" height="68" rx="5" fill="#111917" stroke="#7d643d" stroke-width="1.3"/>
            <text x="87" y="16" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-mono">解引用写入通道</text>
            <!-- Horizontal Conduit Track inside Gate -->
            <rect x="14" y="28" width="146" height="16" rx="4" fill="#0b1210" stroke="#534a39" stroke-width="1"/>
            <line id="deref-conduit-core" x1="18" y1="36" x2="156" y2="36" stroke="#354840" stroke-width="4" stroke-linecap="round"/>
            <text id="deref-expr-text" x="87" y="60" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-mono">*p = v  (待锁定坐标)</text>
          </g>

          <!-- Bottom Step Narrative Strip -->
          <rect x="14" y="108" width="294" height="30" rx="4" fill="#141d1b" stroke="#534c3c" stroke-width="1.2"/>
          <circle id="deref-res-led" cx="29" cy="123" r="5" fill="#2c3a34" stroke="#635943" stroke-width="1"/>
          <text id="deref-res-text" x="166" y="127" text-anchor="middle" fill="#d9d1be" font-size="10.6" font-weight="700" class="svg-sans">等待传入合法地址 &amp;x 与新值 v</text>
        </g>

        <!-- LOWER PANEL: MASTER RELAY SWITCH & MESHING COORDINATE GEARS -->
        <g id="drive-assembly" transform="translate(476, 352)">
          <rect x="0" y="0" width="322" height="58" rx="5" fill="#131c1a" stroke="#564e3e" stroke-width="1.3"/>
          <text x="12" y="14" fill="#9d7948" font-size="9.2" font-weight="700" class="svg-sans">主供电刀闸与坐标传动齿轮</text>
          <text id="drive-rpm-text" x="310" y="14" text-anchor="end" fill="#8ee6cd" font-size="9.2" class="svg-mono">待机 · 0 RPM</text>

          <!-- Master Relay Knife Lever -->
          <g transform="translate(46, 46)">
            <rect x="-18" y="-26" width="36" height="32" rx="3" fill="#0f1614" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.8" y="-22" width="5.6" height="22" rx="1.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-22" r="4.2" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="26" cy="-16" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <text id="relay-status-txt" x="52" y="-13" fill="#9fa8a3" font-size="8.5" class="svg-mono">STANDBY</text>
          </g>

          <!-- Meshing Brass Gears -->
          <g id="drive-gear-a" transform="translate(186, 36)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-17" y1="0" x2="17" y2="0"/><line x1="0" y1="-17" x2="0" y2="17"/>
              <line x1="-12" y1="-12" x2="12" y2="12"/><line x1="-12" y1="12" x2="12" y2="-12"/>
            </g>
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="drive-gear-b" transform="translate(226, 36)">
            <circle cx="0" cy="0" r="12" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-14" y1="0" x2="14" y2="0"/><line x1="0" y1="-14" x2="0" y2="14"/>
              <line x1="-10" y1="-10" x2="10" y2="10"/><line x1="-10" y1="10" x2="10" y2="-10"/>
            </g>
            <circle cx="0" cy="0" r="5.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="drive-gear-c" transform="translate(274, 36)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
            </g>
            <circle cx="0" cy="0" r="7" fill="#182220" stroke="#8ee6cd" stroke-width="1"/>
          </g>
        </g>

        <!-- MOVING VALUE CAPSULE '7' (Flies from v Injector through *p Arm into Vault Bay A!) -->
        <g id="value-capsule" transform="translate(740, 262)" opacity="0">
          <circle cx="0" cy="0" r="18" fill="url(#haloGreen)" opacity="0.85"/>
          <rect x="-15" y="-12" width="30" height="24" rx="12" fill="url(#ivoryPlate)" stroke="#b9f6a1" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" fill="#142e1d" font-size="15" font-weight="700" class="svg-mono">7</text>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="466" y="186" width="342" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="466" y="330" width="342" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="524" y="218" width="226" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="530" y="224" width="214" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="637" y="252" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="637" y="274" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">指针控制器未通电 · 未写入内存</text>
            <text x="637" y="290" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="518" y="222" width="238" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="637" y="251" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="637" y="272" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">定位臂导轨刹停 · 写入中止</text>
          <text x="637" y="289" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO VALID WRITE</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: RIGHT ZONE — WRITE VERIFICATION & SEAL BAY (x:832..1138)-->
      <!-- ================================================================ -->
      <g id="layer-right-accept">
        <!-- Main Enamel Cabinet -->
        <rect x="832" y="74" width="306" height="348" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="839" y="81" width="292" height="334" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M832 94 L832 74 L852 74 L852 80 L838 80 L838 94 Z"/>
          <path d="M1138 94 L1138 74 L1118 74 L1118 80 L1132 80 L1132 94 Z"/>
          <path d="M832 402 L832 422 L852 422 L852 416 L838 416 L838 402 Z"/>
          <path d="M1138 402 L1138 422 L1118 422 L1118 416 L1132 416 L1132 402 Z"/>
        </g>

        <!-- Zone C Nameplate -->
        <rect x="848" y="84" width="274" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="851" y="87" width="268" height="18" rx="2" fill="#182220"/>
        <text x="985" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">写入验收与内存修复控制台</text>

        <!-- UPPER SECTION (ALWAYS VISIBLE ABOVE SEALING SHUTTER): PUBLIC SAMPLE 1 -->
        <g id="public-status-module">
          <rect x="848" y="116" width="274" height="112" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="862" y="133" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">公开首例核验 · public-01</text>

          <rect x="860" y="142" width="144" height="74" rx="5" fill="#101816" stroke="#7d643d" stroke-width="1.2"/>
          <text x="870" y="159" fill="#8ee6cd" font-size="9" class="svg-mono">初值 x = 2, v = 7</text>
          <text x="870" y="177" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">期望修改后: 7</text>
          <text id="pub-actual-line" x="870" y="196" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-mono">当前调用方 x: 2</text>
          <text x="870" y="210" fill="#8fa09a" font-size="8.2" class="svg-sans">驱动传入合法地址 &amp;x</text>

          <!-- Public Sample 1 Indicator Lamp (ALWAYS VISIBLY GREEN in hidden_fail!) -->
          <g transform="translate(1014, 142)">
            <rect x="0" y="0" width="96" height="74" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="48" y="15" text-anchor="middle" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">首例状态</text>
            <circle id="pub-lamp-halo" cx="48" cy="39" r="18" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="48" cy="39" r="9.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.5"/>
            <text id="pub-lamp-label" x="48" y="64" text-anchor="middle" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: MEMORY INTEGRITY GAUGE, OUTPUT TICKET & ACCEPTANCE CARD -->
        <g id="restoration-bay">
          <rect x="848" y="238" width="274" height="172" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Left-Top: Analog Memory Repair Integrity Gauge -->
          <g transform="translate(858, 246)">
            <text x="0" y="9" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">内存修复校验表</text>
            <rect x="0" y="12" width="118" height="44" rx="4" fill="#0b1210" stroke="#7d643d" stroke-width="1.3"/>
            <g transform="translate(59, 48)">
              <path d="M -36 0 A 36 36 0 0 1 36 0 Z" fill="url(#ivoryPlate)" stroke="#8b693b" stroke-width="1.3"/>
              <!-- Green right sector -->
              <path d="M 10 -31 A 32 32 0 0 1 32 0 L 0 0 Z" fill="#b9f6a1" opacity="0.55"/>
              <!-- Rust left sector -->
              <path d="M -32 0 A 32 32 0 0 1 -10 -31 L 0 0 Z" fill="#fb9873" opacity="0.38"/>
              <g id="integrity-needle" transform="rotate(-68)">
                <line x1="0" y1="0" x2="0" y2="-27" stroke="#9e3b22" stroke-width="2" stroke-linecap="round"/>
              </g>
              <circle cx="0" cy="0" r="3.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            </g>
          </g>

          <!-- Right-Top: Verification Output Slip Slot -->
          <g>
            <text x="988" y="255" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">验收读数纸条 (stdout)</text>
            <rect x="986" y="260" width="124" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
            <g clip-path="url(#slipSlotClip)">
              <g id="output-slip" transform="translate(0, -38)">
                <rect x="994" y="266" width="108" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
                <text id="output-slip-text" x="1048" y="285" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">x = 7</text>
              </g>
            </g>
          </g>

          <!-- Acceptance & Repair Status Card -->
          <rect id="accept-card-bg" x="858" y="310" width="254" height="90" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <g transform="translate(877, 336)">
            <circle id="accept-halo" cx="0" cy="0" r="20" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-7" y="-13" width="14" height="22" rx="7" fill="url(#tubeGlass)" stroke="#8b693b" stroke-width="1.1"/>
            <circle id="accept-led" cx="0" cy="-2" r="4.8" fill="#2a3832"/>
            <rect x="-8" y="8" width="16" height="5" rx="1.5" fill="url(#brassV)"/>
          </g>
          <text id="accept-title" x="898" y="335" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">内存站待检</text>
          <line x1="868" y1="354" x2="1102" y2="354" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="870" y="372" fill="#8ee6cd" font-size="10.2" class="svg-mono">期望: 调用方 x 由 2 变为 7</text>
          <text id="accept-line2" x="870" y="390" fill="#d9d1be" font-size="9.8" class="svg-sans">通过 *p 改写原变量 · p 存地址 A</text>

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
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS TRIM & STAGE PLAQUES         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskTop)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.6" opacity="0.75"/>

        <rect x="22" y="433" width="388" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="216" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 调用方内存仓 (B:9 | A:x | C:4)</text>

        <rect x="460" y="433" width="354" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="637" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · p 存地址 A，*p 指向目标变量 x</text>

        <rect x="832" y="433" width="306" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="985" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 写入验收与内存修复</text>
      </g>
    </svg>
`,Me=`<svg id="stageSvg" viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A6-02 双臂内存交换维修台机械动画">
      <defs>
        <!-- Vault Hall Gradients -->
        <linearGradient id="vaultBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172320"/>
          <stop offset="46%" stop-color="#131c1a"/>
          <stop offset="100%" stop-color="#0d1412"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27372f"/>
          <stop offset="18%" stop-color="#1f2d27"/>
          <stop offset="85%" stop-color="#17221e"/>
          <stop offset="100%" stop-color="#111917"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0e1513"/>
          <stop offset="22%" stop-color="#141e1b"/>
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

        <!-- Ivory Plaques & Drum -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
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

        <!-- Coordinate Grid Pattern -->
        <pattern id="coordGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#25342e" stroke-width="0.75" opacity="0.6"/>
        </pattern>

        <!-- Clip Paths -->
        <clipPath id="gantryScrewClip">
          <rect x="200" y="138" width="436" height="8" rx="2"/>
        </clipPath>
        <clipPath id="bayADrumClip">
          <rect x="220" y="218" width="76" height="58" rx="4"/>
        </clipPath>
        <clipPath id="bayBDrumClip">
          <rect x="686" y="218" width="76" height="58" rx="4"/>
        </clipPath>
        <clipPath id="tmpDrumClip">
          <rect x="380" y="338" width="76" height="54" rx="4"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="990" y="264" width="116" height="32" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="844" y="236" width="282" height="178" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: CORE MEMORY VAULT GALLERY BACKDROP                      -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#vaultBgGrad)"/>
        <rect x="0" y="0" width="1160" height="424" fill="url(#coordGrid)"/>

        <!-- Vault Architectural Arches -->
        <g stroke="#293832" stroke-width="2" fill="none" opacity="0.75">
          <path d="M 28 424 L 28 84 Q 28 48 64 48 L 778 48 Q 814 48 814 84 L 814 424"/>
          <path d="M 832 424 L 832 84 Q 832 48 868 48 L 1102 48 Q 1138 48 1138 84 L 1138 424"/>
        </g>

        <!-- Overhead Coordinate Cornice & Scale -->
        <rect x="0" y="0" width="1160" height="12" fill="url(#steelV)"/>
        <rect x="0" y="12" width="1160" height="5" fill="url(#brassV)"/>
        <rect x="0" y="54" width="1160" height="5" fill="url(#brassV)"/>
        <g stroke="#635943" stroke-width="1" opacity="0.6">
          <line x1="80" y1="17" x2="80" y2="26"/><line x1="160" y1="17" x2="160" y2="23"/>
          <line x1="240" y1="17" x2="240" y2="26"/><line x1="320" y1="17" x2="320" y2="23"/>
          <line x1="400" y1="17" x2="400" y2="26"/><line x1="480" y1="17" x2="480" y2="23"/>
          <line x1="560" y1="17" x2="560" y2="26"/><line x1="640" y1="17" x2="640" y2="23"/>
          <line x1="720" y1="17" x2="720" y2="26"/><line x1="800" y1="17" x2="800" y2="23"/>
          <line x1="880" y1="17" x2="880" y2="26"/><line x1="960" y1="17" x2="960" y2="23"/>
          <line x1="1040" y1="17" x2="1040" y2="26"/>
        </g>
        <text x="580" y="31" text-anchor="middle" fill="#8b7d5f" font-size="9.5" letter-spacing="0.2em" class="svg-mono">FLOATING CITADEL · DUAL-ARM MEMORY SWAP BAY · SEC-A6</text>

        <!-- 5 Overhead Vault Sector Status Lamps -->
        <g id="vault-lamps">
          <g transform="translate(150, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-0" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-0" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-1" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-1" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-2" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-2" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-3" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-3" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 44)">
            <rect x="-36" y="-7" width="72" height="14" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.3"/>
            <rect id="vlamp-4" x="-28" y="-3.5" width="56" height="7" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-4" cx="0" cy="4" rx="48" ry="18" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Inter-Cabinet Structural Pipes -->
        <rect x="812" y="176" width="22" height="12" fill="url(#brassV)"/>
        <rect x="812" y="368" width="22" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: WIDE DUAL-ARM MEMORY SWAP BENCH (x: 22..814, y: 74..422)-->
      <!-- ================================================================ -->
      <g id="layer-swap-bench">
        <!-- Main Enamel Chassis -->
        <rect x="22" y="74" width="792" height="348" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="29" y="81" width="778" height="334" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M22 94 L22 74 L42 74 L42 80 L28 80 L28 94 Z"/>
          <path d="M814 94 L814 74 L794 74 L794 80 L808 80 L808 94 Z"/>
          <path d="M22 402 L22 422 L42 422 L42 416 L28 416 L28 402 Z"/>
          <path d="M814 402 L814 422 L794 422 L794 416 L808 416 L808 402 Z"/>
        </g>

        <!-- Top Header Plaque -->
        <rect x="38" y="84" width="246" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="41" y="87" width="240" height="18" rx="2" fill="#182220"/>
        <text x="161" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">双臂内存交换维修台 · swap(*a, *b)</text>

        <!-- Pointer Address Integrity Pill -->
        <rect x="294" y="85" width="276" height="22" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1.1"/>
        <text id="ptr-invariant-pill" x="432" y="99.5" text-anchor="middle" fill="#8ee6cd" font-size="10.2" font-weight="700" class="svg-mono">a 固定指向 A | b 固定指向 B · 仅复制数值</text>

        <!-- Dynamic Mode Badge -->
        <rect id="host-mode-bg" x="580" y="85" width="218" height="22" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="689" y="99.5" text-anchor="middle" fill="#8ee6cd" font-size="10.2" font-weight="700" class="svg-sans">待检状态</text>

        <!-- ============================================================ -->
        <!-- UPPER ROW: TWO POINTER ADDRESS INTERFACES + GANTRY RAIL      -->
        <!-- ============================================================ -->
        <!-- Left Pointer Interface: int *a (holds address A) -->
        <g id="ptr-interface-a" transform="translate(38, 114)">
          <rect x="0" y="0" width="144" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="14" fill="#8ee6cd" font-size="9.2" font-weight="700" class="svg-sans">指针接口 int *a</text>
          <rect x="10" y="20" width="46" height="34" rx="4" fill="#0d1412" stroke="#8ee6cd" stroke-width="1.4"/>
          <circle id="ptr-a-halo" cx="33" cy="37" r="20" fill="url(#haloSea)" opacity="0"/>
          <text id="ptr-a-val" x="33" y="44" text-anchor="middle" fill="#8ee6cd" font-size="21" font-weight="700" class="svg-mono">--</text>
          <text x="98" y="34" text-anchor="middle" fill="#f4edda" font-size="9.2" font-weight="700" class="svg-mono">存地址 A</text>
          <text x="98" y="48" text-anchor="middle" fill="#9fb0aa" font-size="8.2" class="svg-sans">地址锁死不换</text>
          <circle id="ptr-a-led" cx="132" cy="11" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- Right Pointer Interface: int *b (holds address B) -->
        <g id="ptr-interface-b" transform="translate(654, 114)">
          <rect x="0" y="0" width="144" height="62" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="14" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">指针接口 int *b</text>
          <rect x="10" y="20" width="46" height="34" rx="4" fill="#0d1412" stroke="#edcc83" stroke-width="1.4"/>
          <circle id="ptr-b-halo" cx="33" cy="37" r="20" fill="url(#haloGold)" opacity="0"/>
          <text id="ptr-b-val" x="33" y="44" text-anchor="middle" fill="#edcc83" font-size="21" font-weight="700" class="svg-mono">--</text>
          <text x="98" y="34" text-anchor="middle" fill="#f4edda" font-size="9.2" font-weight="700" class="svg-mono">存地址 B</text>
          <text x="98" y="48" text-anchor="middle" fill="#b7aa89" font-size="8.2" class="svg-sans">地址锁死不换</text>
          <circle id="ptr-b-led" cx="132" cy="11" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- Overhead Horizontal Gantry Track & Leadscrew (x: 188..648) -->
        <g id="gantry-rail">
          <rect x="188" y="114" width="460" height="62" rx="5" fill="#101816" stroke="#4a4638" stroke-width="1.3"/>
          <rect x="192" y="128" width="12" height="30" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="632" y="128" width="12" height="30" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <!-- Upper & Lower Steel Slide Rails -->
          <rect x="204" y="130" width="428" height="5" fill="url(#steelV)"/>
          <rect x="204" y="149" width="428" height="5" fill="url(#steelV)"/>
          <!-- Brass Leadscrew -->
          <rect x="204" y="138" width="428" height="8" fill="url(#brassV)"/>
          <g clip-path="url(#gantryScrewClip)">
            <g id="gantry-screw-threads" stroke="#5c4322" stroke-width="1.5" opacity="0.72">
              <line x1="196" y1="137" x2="202" y2="147"/><line x1="210" y1="137" x2="216" y2="147"/>
              <line x1="224" y1="137" x2="230" y2="147"/><line x1="238" y1="137" x2="244" y2="147"/>
              <line x1="252" y1="137" x2="258" y2="147"/><line x1="266" y1="137" x2="272" y2="147"/>
              <line x1="280" y1="137" x2="286" y2="147"/><line x1="294" y1="137" x2="300" y2="147"/>
              <line x1="308" y1="137" x2="314" y2="147"/><line x1="322" y1="137" x2="328" y2="147"/>
              <line x1="336" y1="137" x2="342" y2="147"/><line x1="350" y1="137" x2="356" y2="147"/>
              <line x1="364" y1="137" x2="370" y2="147"/><line x1="378" y1="137" x2="384" y2="147"/>
              <line x1="392" y1="137" x2="398" y2="147"/><line x1="406" y1="137" x2="412" y2="147"/>
              <line x1="420" y1="137" x2="426" y2="147"/><line x1="434" y1="137" x2="440" y2="147"/>
              <line x1="448" y1="137" x2="454" y2="147"/><line x1="462" y1="137" x2="468" y2="147"/>
              <line x1="476" y1="137" x2="482" y2="147"/><line x1="490" y1="137" x2="496" y2="147"/>
              <line x1="504" y1="137" x2="510" y2="147"/><line x1="518" y1="137" x2="524" y2="147"/>
              <line x1="532" y1="137" x2="538" y2="147"/><line x1="546" y1="137" x2="552" y2="147"/>
              <line x1="560" y1="137" x2="566" y2="147"/><line x1="574" y1="137" x2="580" y2="147"/>
              <line x1="588" y1="137" x2="594" y2="147"/><line x1="602" y1="137" x2="608" y2="147"/>
              <line x1="616" y1="137" x2="622" y2="147"/><line x1="630" y1="137" x2="636" y2="147"/>
            </g>
          </g>
        </g>

        <!-- ============================================================ -->
        <!-- MID ROW: TWO INDEPENDENT MEMORY VAULTS A & B + COPY CONDUIT  -->
        <!-- ============================================================ -->
        <!-- Armored Value-Copy Routing Conduits Behind Vaults & Bridge -->
        <g id="copy-routing-tracks">
          <!-- Left Vault A (x=258) to Central tmp (x=418, y=332) -->
          <path d="M 258 298 L 258 340 L 368 340" fill="none" stroke="#36423c" stroke-width="6"/>
          <path id="track-a-tmp" d="M 258 298 L 258 340 L 368 340" fill="none" stroke="#8ee6cd" stroke-width="2.2" opacity="0.25"/>
          <!-- Central tmp (x=418, y=340) to Right Vault B (x=578) -->
          <path d="M 468 340 L 578 340 L 578 298" fill="none" stroke="#36423c" stroke-width="6"/>
          <path id="track-tmp-b" d="M 468 340 L 578 340 L 578 298" fill="none" stroke="#b9f6a1" stroke-width="2.2" opacity="0.25"/>
          <!-- Direct Bridge Bay B -> Bay A (*a = *b) -->
          <path d="M 518 247 L 318 247" fill="none" stroke="#36423c" stroke-width="6"/>
          <path id="track-b-a" d="M 518 247 L 318 247" fill="none" stroke="#edcc83" stroke-width="2.2" opacity="0.25"/>
        </g>

        <!-- LEFT INDEPENDENT MEMORY VAULT: Address A, Caller Variable x (init 3 -> 8) -->
        <g id="vault-a">
          <rect id="vault-a-halo" x="34" y="188" width="286" height="114" rx="9" fill="none" stroke="#8ee6cd" stroke-width="3.2" opacity="0"/>
          <rect id="vault-a-frame" x="38" y="192" width="278" height="106" rx="6" fill="#192722" stroke="#8ee6cd" stroke-width="1.6"/>

          <!-- Top Pointer Docking Port (*a) -->
          <rect x="234" y="184" width="48" height="10" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <circle id="vault-a-dock-halo" cx="258" cy="190" r="16" fill="url(#haloSea)" opacity="0"/>

          <!-- Address Plaque A (&x) -->
          <rect x="48" y="204" width="60" height="80" rx="4" fill="#101a18" stroke="#8ee6cd" stroke-width="1.5"/>
          <text x="78" y="220" text-anchor="middle" fill="#8ee6cd" font-size="8.5" font-weight="700" class="svg-mono">地址 &amp;x</text>
          <text x="78" y="256" text-anchor="middle" fill="#f4edda" font-size="30" font-weight="700" class="svg-mono">A</text>
          <text x="78" y="275" text-anchor="middle" fill="#8ee6cd" font-size="8.2" class="svg-mono">*a 目标</text>

          <!-- Identity Column -->
          <line x1="118" y1="202" x2="118" y2="286" stroke="#47544d" stroke-width="1.2"/>
          <text x="164" y="224" text-anchor="middle" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-mono">变量 x</text>
          <text id="vault-a-sub" x="164" y="244" text-anchor="middle" fill="#edcc83" font-size="9.2" class="svg-sans">初值 3</text>
          <rect x="125" y="256" width="78" height="22" rx="3" fill="#121b18" stroke="#534c3c" stroke-width="1"/>
          <text id="vault-a-tag" x="164" y="270" text-anchor="middle" fill="#8ee6cd" font-size="8.5" font-weight="700" class="svg-sans">等待定位</text>

          <!-- Clip-Masked Flip-Drum Value Window for Vault A (0: 3, 1: 8) -->
          <rect x="216" y="214" width="84" height="66" rx="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="220" y="218" width="76" height="58" rx="4" fill="#0d1412"/>
          <g clip-path="url(#bayADrumClip)">
            <g id="bay-a-drum" transform="translate(0, 0)">
              <!-- Slot 0: 3 -->
              <rect x="222" y="220" width="72" height="54" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="222" y1="247" x2="294" y2="247" stroke="#c8b996" stroke-width="1"/>
              <text x="258" y="260" text-anchor="middle" fill="#182220" font-size="34" font-weight="700" class="svg-mono">3</text>
              <!-- Slot 1: 8 -->
              <rect x="222" y="278" width="72" height="54" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="222" y1="305" x2="294" y2="305" stroke="#c8b996" stroke-width="1"/>
              <text x="258" y="318" text-anchor="middle" fill="#143321" font-size="34" font-weight="700" class="svg-mono">8</text>
            </g>
            <rect x="220" y="218" width="76" height="8" fill="#000" opacity="0.22"/>
            <rect x="220" y="268" width="76" height="8" fill="#000" opacity="0.25"/>
          </g>
          <circle id="vault-a-led" cx="306" cy="204" r="4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- CENTER COPY-SEMANTICS BRIDGE & STEP CONSOLE (x: 326..510, y: 192..298) -->
        <g id="center-bridge-card" transform="translate(326, 192)">
          <rect x="0" y="0" width="184" height="106" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="92" y="16" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">解引用值复制中枢</text>
          <rect x="10" y="23" width="164" height="32" rx="4" fill="#101816" stroke="#7d643d" stroke-width="1.2"/>
          <text id="step-code-text" x="92" y="43" text-anchor="middle" fill="#8ee6cd" font-size="13.5" font-weight="700" class="svg-mono">swap(&amp;x, &amp;y)</text>
          <text id="step-note-1" x="92" y="70" text-anchor="middle" fill="#f4edda" font-size="9.5" font-weight="700" class="svg-sans">等待双臂接通定位</text>
          <text id="step-note-2" x="92" y="85" text-anchor="middle" fill="#b7aa89" font-size="8.6" class="svg-sans">赋值是值复制，源变量不取空</text>
          <text x="92" y="99" text-anchor="middle" fill="#6f807a" font-size="8" class="svg-mono">同址保护: if (a == b) return;</text>
        </g>

        <!-- RIGHT INDEPENDENT MEMORY VAULT: Address B, Caller Variable y (init 8 -> 3) -->
        <g id="vault-b">
          <rect id="vault-b-halo" x="516" y="188" width="286" height="114" rx="9" fill="none" stroke="#edcc83" stroke-width="3.2" opacity="0"/>
          <rect id="vault-b-frame" x="520" y="192" width="278" height="106" rx="6" fill="#192722" stroke="#edcc83" stroke-width="1.6"/>

          <!-- Top Pointer Docking Port (*b) -->
          <rect x="554" y="184" width="48" height="10" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <circle id="vault-b-dock-halo" cx="578" cy="190" r="16" fill="url(#haloGold)" opacity="0"/>

          <!-- Address Plaque B (&y) -->
          <rect x="530" y="204" width="60" height="80" rx="4" fill="#101a18" stroke="#edcc83" stroke-width="1.5"/>
          <text x="560" y="220" text-anchor="middle" fill="#edcc83" font-size="8.5" font-weight="700" class="svg-mono">地址 &amp;y</text>
          <text x="560" y="256" text-anchor="middle" fill="#f4edda" font-size="30" font-weight="700" class="svg-mono">B</text>
          <text x="560" y="275" text-anchor="middle" fill="#edcc83" font-size="8.2" class="svg-mono">*b 目标</text>

          <!-- Identity Column -->
          <line x1="600" y1="202" x2="600" y2="286" stroke="#47544d" stroke-width="1.2"/>
          <text x="640" y="224" text-anchor="middle" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-mono">变量 y</text>
          <text id="vault-b-sub" x="640" y="244" text-anchor="middle" fill="#edcc83" font-size="9.2" class="svg-sans">初值 8</text>
          <rect x="605" y="256" width="70" height="22" rx="3" fill="#121b18" stroke="#534c3c" stroke-width="1"/>
          <text id="vault-b-tag" x="640" y="270" text-anchor="middle" fill="#edcc83" font-size="8.5" font-weight="700" class="svg-sans">等待定位</text>

          <!-- Clip-Masked Flip-Drum Value Window for Vault B (0: 8, 1: 3) -->
          <rect x="682" y="214" width="84" height="66" rx="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="686" y="218" width="76" height="58" rx="4" fill="#0d1412"/>
          <g clip-path="url(#bayBDrumClip)">
            <g id="bay-b-drum" transform="translate(0, 0)">
              <!-- Slot 0: 8 -->
              <rect x="688" y="220" width="72" height="54" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="688" y1="247" x2="760" y2="247" stroke="#c8b996" stroke-width="1"/>
              <text x="724" y="260" text-anchor="middle" fill="#182220" font-size="34" font-weight="700" class="svg-mono">8</text>
              <!-- Slot 1: 3 -->
              <rect x="688" y="278" width="72" height="54" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="688" y1="305" x2="760" y2="305" stroke="#c8b996" stroke-width="1"/>
              <text x="724" y="318" text-anchor="middle" fill="#143321" font-size="34" font-weight="700" class="svg-mono">3</text>
            </g>
            <rect x="686" y="218" width="76" height="8" fill="#000" opacity="0.22"/>
            <rect x="686" y="268" width="76" height="8" fill="#000" opacity="0.25"/>
          </g>
          <circle id="vault-b-led" cx="786" cy="204" r="4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
        </g>

        <!-- ============================================================ -->
        <!-- TWIN MECHANICAL CLAWS ON UPPER GANTRY RAIL (*a and *b)       -->
        <!-- Park A = 228, Park B = 608                                   -->
        <!-- ============================================================ -->
        <g id="claw-a" transform="translate(228, 142)">
          <g id="claw-a-stem" transform="translate(0, 0)">
            <rect x="-4" y="10" width="8" height="20" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-12" y="26" width="24" height="6" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <g id="claw-a-jaw-l" transform="translate(-8, 32) rotate(16)">
              <path d="M 0 0 L -5 9 L 1 15 L 5 13 L 1 8 L 4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
            <g id="claw-a-jaw-r" transform="translate(8, 32) rotate(-16)">
              <path d="M 0 0 L 5 9 L -1 15 L -5 13 L -1 8 L -4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
          </g>
          <rect x="-18" y="-13" width="36" height="26" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.3"/>
          <rect x="-12" y="-8" width="24" height="16" rx="2.5" fill="#162421" stroke="#8ee6cd" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" fill="#8ee6cd" font-size="11" font-weight="700" class="svg-mono">*a</text>
          <circle id="claw-a-led" cx="12" cy="-8" r="2.8" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <g id="lock-pin-a" transform="translate(0, 0)">
            <rect x="-3" y="-21" width="6" height="9" rx="1.2" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <g id="claw-b" transform="translate(608, 142)">
          <g id="claw-b-stem" transform="translate(0, 0)">
            <rect x="-4" y="10" width="8" height="20" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-12" y="26" width="24" height="6" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="0.8"/>
            <g id="claw-b-jaw-l" transform="translate(-8, 32) rotate(16)">
              <path d="M 0 0 L -5 9 L 1 15 L 5 13 L 1 8 L 4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
            <g id="claw-b-jaw-r" transform="translate(8, 32) rotate(-16)">
              <path d="M 0 0 L 5 9 L -1 15 L -5 13 L -1 8 L -4 0 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
            </g>
          </g>
          <rect x="-18" y="-13" width="36" height="26" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.3"/>
          <rect x="-12" y="-8" width="24" height="16" rx="2.5" fill="#1f2318" stroke="#edcc83" stroke-width="1"/>
          <text x="0" y="4" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-mono">*b</text>
          <circle id="claw-b-led" cx="-12" cy="-8" r="2.8" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <g id="lock-pin-b" transform="translate(0, 0)">
            <rect x="-3" y="-21" width="6" height="9" rx="1.2" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- Runtime Error Twin Rail Brake Clamps & Sparks -->
        <g id="gantry-brake" opacity="0">
          <g transform="translate(310, 142)">
            <rect x="-24" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="15" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="-20" y="-22" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          </g>
          <g transform="translate(526, 142)">
            <rect x="-24" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="15" y="-18" width="9" height="36" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
            <rect x="-20" y="-22" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          </g>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="292" y1="156" x2="278" y2="170"/><line x1="324" y1="156" x2="338" y2="170"/>
            <line x1="508" y1="156" x2="494" y2="170"/><line x1="540" y1="156" x2="554" y2="170"/>
          </g>
        </g>

        <!-- ============================================================ -->
        <!-- LOWER ROW: POWER RELAY (L) | tmp CHAMBER (C) | GEARS (R)     -->
        <!-- ============================================================ -->
        <!-- Lower-Left: Master Relay Switch & Pointer Address Lock Lamp -->
        <g id="power-relay-panel" transform="translate(38, 310)">
          <rect x="0" y="0" width="184" height="100" rx="6" fill="url(#enamelRecess)" stroke="#5c533f" stroke-width="1.4"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">供电刀闸与指针锁定</text>

          <g transform="translate(42, 62)">
            <rect x="-20" y="-30" width="40" height="38" rx="4" fill="#0f1614" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.8" y="-24" width="5.6" height="24" rx="1.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-24" r="4.4" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="4.2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-34" r="3.4" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
            <text id="relay-status-txt" x="0" y="22" text-anchor="middle" fill="#9fa8a3" font-size="8.4" class="svg-mono">STANDBY</text>
          </g>

          <!-- Pointer Non-Swap Confirmation Indicator -->
          <rect x="80" y="24" width="94" height="66" rx="4" fill="#111a18" stroke="#4d4839" stroke-width="1.1"/>
          <circle id="addr-lock-led" cx="95" cy="40" r="4.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          <text x="135" y="43" text-anchor="middle" fill="#8ee6cd" font-size="9" font-weight="700" class="svg-sans">地址未互换</text>
          <text x="127" y="61" text-anchor="middle" fill="#d9d1be" font-size="8.6" class="svg-mono">a≡A  b≡B</text>
          <text x="127" y="77" text-anchor="middle" fill="#9fa8a3" font-size="8" class="svg-sans">交换的是 *a, *b</text>
        </g>

        <!-- Lower-Center: TEMPORARY VARIABLE STORAGE CHAMBER (int tmp) -->
        <g id="tmp-chamber">
          <rect id="tmp-halo" x="230" y="306" width="376" height="108" rx="9" fill="none" stroke="#edcc83" stroke-width="3" opacity="0"/>
          <rect id="tmp-frame" x="234" y="310" width="368" height="100" rx="6" fill="url(#enamelRecess)" stroke="#9d7948" stroke-width="1.6"/>
          <text x="248" y="326" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">临时变量存储舱 · int tmp (安全暂存副本)</text>

          <!-- Left Info Block inside tmp Chamber -->
          <rect x="246" y="336" width="122" height="62" rx="4" fill="#111a18" stroke="#534a39" stroke-width="1.1"/>
          <text id="tmp-state-line1" x="307" y="357" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-sans">暂存舱待命</text>
          <text id="tmp-state-line2" x="307" y="374" text-anchor="middle" fill="#b7aa89" font-size="8.5" class="svg-sans">先存 *a 副本 3</text>
          <text id="tmp-state-line3" x="307" y="390" text-anchor="middle" fill="#7d8f88" font-size="8.2" class="svg-mono">避免覆盖丢失</text>

          <!-- Center Flip-Drum for tmp (Slot 0: empty, Slot 1: 3) -->
          <rect x="376" y="334" width="84" height="62" rx="5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="380" y="338" width="76" height="54" rx="4" fill="#0d1412"/>
          <g clip-path="url(#tmpDrumClip)">
            <g id="tmp-drum" transform="translate(0, 0)">
              <!-- Slot 0: empty placeholder -->
              <rect x="382" y="340" width="72" height="50" rx="3" fill="#1e2724"/>
              <text x="418" y="373" text-anchor="middle" fill="#6f8079" font-size="24" font-weight="700" class="svg-mono">--</text>
              <!-- Slot 1: value 3 -->
              <rect x="382" y="394" width="72" height="50" rx="3" fill="url(#ivoryPlate)"/>
              <line x1="382" y1="419" x2="454" y2="419" stroke="#c8b996" stroke-width="1"/>
              <text x="418" y="431" text-anchor="middle" fill="#182220" font-size="32" font-weight="700" class="svg-mono">3</text>
            </g>
            <rect x="380" y="338" width="76" height="7" fill="#000" opacity="0.22"/>
            <rect x="380" y="385" width="76" height="7" fill="#000" opacity="0.25"/>
          </g>

          <!-- Right Status Block inside tmp Chamber -->
          <rect x="468" y="336" width="122" height="62" rx="4" fill="#111a18" stroke="#534a39" stroke-width="1.1"/>
          <circle id="tmp-led" cx="484" cy="353" r="4.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          <text id="tmp-badge-1" x="538" y="356" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">tmp = --</text>
          <text id="tmp-badge-2" x="529" y="374" text-anchor="middle" fill="#d9d1be" font-size="8.6" class="svg-sans">等待复制 *a</text>
          <text id="tmp-badge-3" x="529" y="390" text-anchor="middle" fill="#8ee6cd" font-size="8.2" class="svg-mono">200ms 移入/移出</text>
        </g>

        <!-- Lower-Right: Meshing Brass Drive Gear Box -->
        <g id="gear-box" transform="translate(614, 310)">
          <rect x="0" y="0" width="184" height="100" rx="6" fill="url(#enamelRecess)" stroke="#5c533f" stroke-width="1.4"/>
          <text x="10" y="15" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">双臂传动齿轮箱</text>

          <g id="drive-gear-a" transform="translate(48, 48)">
            <circle cx="0" cy="0" r="18" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-20" y1="0" x2="20" y2="0"/><line x1="0" y1="-20" x2="0" y2="20"/>
              <line x1="-14" y1="-14" x2="14" y2="14"/><line x1="-14" y1="14" x2="14" y2="-14"/>
            </g>
            <circle cx="0" cy="0" r="9" fill="#182220" stroke="#edcc83" stroke-width="1.1"/>
          </g>
          <g id="drive-gear-b" transform="translate(94, 52)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="6.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="drive-gear-c" transform="translate(140, 48)">
            <circle cx="0" cy="0" r="16" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.9">
              <line x1="-18" y1="0" x2="18" y2="0"/><line x1="0" y1="-18" x2="0" y2="18"/>
            </g>
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#8ee6cd" stroke-width="1"/>
          </g>

          <rect x="10" y="72" width="164" height="20" rx="3.5" fill="#121b18" stroke="#4c4638" stroke-width="1"/>
          <text id="drive-rpm-text" x="92" y="85.5" text-anchor="middle" fill="#8ee6cd" font-size="9" class="svg-mono">待机 · 0 RPM</text>
        </g>

        <!-- MOVING VALUE-COPY CAPSULE (Emphasizes VALUE COPY, never emptying source!) -->
        <g id="copy-capsule" transform="translate(258, 247)" opacity="0">
          <circle id="copy-cap-halo" cx="0" cy="0" r="24" fill="url(#haloSea)" opacity="0.85"/>
          <rect x="-24" y="-17" width="48" height="34" rx="8" fill="url(#ivoryPlate)" stroke="#8ee6cd" stroke-width="2.2"/>
          <text id="copy-cap-tag" x="0" y="-5" text-anchor="middle" fill="#2a5d52" font-size="7.5" font-weight="700" class="svg-sans">复制副本</text>
          <text id="copy-cap-val" x="0" y="11" text-anchor="middle" fill="#182220" font-size="16" font-weight="700" class="svg-mono">3</text>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="196" y="186" width="440" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="196" y="324" width="440" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="296" y="216" width="240" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="302" y="222" width="228" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="416" y="250" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="416" y="272" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">交换机械臂未通电 · 未修改内存</text>
            <text x="416" y="288" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="294" y="220" width="244" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="416" y="249" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="416" y="270" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">双臂导轨中途刹停 · 交换中止</text>
          <text x="416" y="287" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">BRAKE ENGAGED · NO VALID SWAP</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: RIGHT ZONE — BEFORE/AFTER VERIFICATION & SEAL BAY       -->
      <!-- ================================================================ -->
      <g id="layer-right-accept">
        <!-- Main Enamel Cabinet -->
        <rect x="832" y="74" width="306" height="348" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="839" y="81" width="292" height="334" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M832 94 L832 74 L852 74 L852 80 L838 80 L838 94 Z"/>
          <path d="M1138 94 L1138 74 L1118 74 L1118 80 L1132 80 L1132 94 Z"/>
          <path d="M832 402 L832 422 L852 422 L852 416 L838 416 L838 402 Z"/>
          <path d="M1138 402 L1138 422 L1118 422 L1118 416 L1132 416 L1132 402 Z"/>
        </g>

        <!-- Zone C Nameplate -->
        <rect x="848" y="84" width="274" height="24" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="851" y="87" width="268" height="18" rx="2" fill="#182220"/>
        <text x="985" y="100" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">调用前后结果验收控制台</text>

        <!-- UPPER SECTION (ALWAYS VISIBLE ABOVE SEALING SHUTTER): BEFORE/AFTER PUBLIC CARD -->
        <g id="public-status-module">
          <rect x="848" y="116" width="274" height="112" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="862" y="133" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">公开首例前后卡 · public-01</text>

          <rect x="860" y="142" width="144" height="74" rx="5" fill="#101816" stroke="#7d643d" stroke-width="1.2"/>
          <text x="870" y="159" fill="#8ee6cd" font-size="9" class="svg-mono">调用前: A=3, B=8</text>
          <text x="870" y="177" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">期望后: A=8, B=3</text>
          <text id="pub-actual-line" x="870" y="196" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-mono">当前值: A=3, B=8</text>
          <text x="870" y="210" fill="#8fa09a" font-size="8.2" class="svg-sans">含同址/负数/相等边界</text>

          <!-- Public Sample 1 Indicator Lamp (ALWAYS VISIBLY GREEN in hidden_fail!) -->
          <g transform="translate(1014, 142)">
            <rect x="0" y="0" width="96" height="74" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.2"/>
            <text x="48" y="15" text-anchor="middle" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">首例状态</text>
            <circle id="pub-lamp-halo" cx="48" cy="39" r="18" fill="url(#haloGreen)" opacity="0"/>
            <circle id="pub-lamp" cx="48" cy="39" r="9.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.5"/>
            <text id="pub-lamp-label" x="48" y="64" text-anchor="middle" fill="#d9d1be" font-size="9.5" font-weight="700" class="svg-sans">待检</text>
          </g>
        </g>

        <!-- LOWER SECTION: BALANCE GAUGE, OUTPUT SLIP & ACCEPTANCE CARD -->
        <g id="restoration-bay">
          <rect x="848" y="238" width="274" height="172" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Left-Top: Analog Swap Repair Gauge -->
          <g transform="translate(858, 246)">
            <text x="0" y="9" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">交换修复校验表</text>
            <rect x="0" y="12" width="118" height="44" rx="4" fill="#0b1210" stroke="#7d643d" stroke-width="1.3"/>
            <g transform="translate(59, 48)">
              <path d="M -36 0 A 36 36 0 0 1 36 0 Z" fill="url(#ivoryPlate)" stroke="#8b693b" stroke-width="1.3"/>
              <path d="M 10 -31 A 32 32 0 0 1 32 0 L 0 0 Z" fill="#b9f6a1" opacity="0.55"/>
              <path d="M -32 0 A 32 32 0 0 1 -10 -31 L 0 0 Z" fill="#fb9873" opacity="0.38"/>
              <g id="integrity-needle" transform="rotate(-68)">
                <line x1="0" y1="0" x2="0" y2="-27" stroke="#9e3b22" stroke-width="2" stroke-linecap="round"/>
              </g>
              <circle cx="0" cy="0" r="3.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            </g>
          </g>

          <!-- Right-Top: Output Slip Slot (stdout) -->
          <g>
            <text x="988" y="255" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">验收输出纸条 (stdout)</text>
            <rect x="986" y="260" width="124" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
            <g clip-path="url(#slipSlotClip)">
              <g id="output-slip" transform="translate(0, -38)">
                <rect x="994" y="266" width="108" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
                <text id="output-slip-text" x="1048" y="285" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">8 3</text>
              </g>
            </g>
          </g>

          <!-- Acceptance & Station Repair Plaque -->
          <rect id="accept-card-bg" x="858" y="310" width="254" height="90" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.4"/>
          <g transform="translate(877, 336)">
            <circle id="accept-halo" cx="0" cy="0" r="20" fill="url(#haloGreen)" opacity="0"/>
            <rect x="-7" y="-13" width="14" height="22" rx="7" fill="url(#tubeGlass)" stroke="#8b693b" stroke-width="1.1"/>
            <circle id="accept-led" cx="0" cy="-2" r="4.8" fill="#2a3832"/>
            <rect x="-8" y="8" width="16" height="5" rx="1.5" fill="url(#brassV)"/>
          </g>
          <text id="accept-title" x="898" y="335" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans">交换台待检</text>
          <line x1="868" y1="354" x2="1102" y2="354" stroke="#36423c" stroke-width="1"/>
          <text id="accept-line1" x="870" y="372" fill="#8ee6cd" font-size="10.2" class="svg-mono">期望: (3, 8) → (8, 3)</text>
          <text id="accept-line2" x="870" y="390" fill="#d9d1be" font-size="9.8" class="svg-sans">借助临时变量 tmp 完成值复制交换</text>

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
        <text x="216" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 内存舱 A(3→8) &amp; 内存舱 B(8→3)</text>

        <rect x="422" y="433" width="392" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="618" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · int tmp=*a; *a=*b; *b=tmp; (值复制)</text>

        <rect x="832" y="433" width="306" height="17" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="985" y="445" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 前后卡验收与机械修复</text>
      </g>
    </svg>
`,Ve=`<svg id="stageSvg" viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A6-03 浮空城中央内存修复核心 Boss 机械动画">
      <defs>
        <!-- Grand Boss Vault Hall Gradients -->
        <linearGradient id="vaultBgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172421"/>
          <stop offset="48%" stop-color="#121c1a"/>
          <stop offset="100%" stop-color="#0b1110"/>
        </linearGradient>

        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283830"/>
          <stop offset="18%" stop-color="#1f2d27"/>
          <stop offset="85%" stop-color="#16211d"/>
          <stop offset="100%" stop-color="#101816"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d1412"/>
          <stop offset="22%" stop-color="#141e1b"/>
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

        <!-- Ivory Plaques & Dial -->
        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e8"/>
          <stop offset="74%" stop-color="#ece2c9"/>
          <stop offset="100%" stop-color="#d4c6a5"/>
        </linearGradient>

        <!-- Core Energy Well -->
        <radialGradient id="coreWellGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#264036"/>
          <stop offset="55%" stop-color="#14211d"/>
          <stop offset="100%" stop-color="#0b1210"/>
        </radialGradient>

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
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.70"/>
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

        <!-- Coordinate Vault Grid -->
        <pattern id="coordGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#24332d" stroke-width="0.75" opacity="0.58"/>
        </pattern>

        <!-- Clip Paths -->
        <clipPath id="scanScrewClip">
          <rect x="52" y="138" width="320" height="8" rx="2"/>
        </clipPath>
        <clipPath id="slipSlotClip">
          <rect x="1004" y="366" width="116" height="32" rx="3"/>
        </clipPath>
        <clipPath id="shutterBayClip">
          <rect x="786" y="156" width="346" height="270" rx="6"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 1: GRAND BOSS MEMORY VAULT CATHEDRAL & DISTANT WORKSHOPS   -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="475" fill="url(#vaultBgGrad)"/>
        <rect x="0" y="0" width="1160" height="438" fill="url(#coordGrid)"/>

        <!-- Distant Memory Workshop Monoliths visible in upper clerestory arches -->
        <g id="distant-workshops" opacity="0.48">
          <!-- Left Clerestory Arch -->
          <path d="M 32 76 L 32 34 Q 32 10 156 10 Q 280 10 280 34 L 280 76 Z" fill="#131f1d" stroke="#454133" stroke-width="1.6"/>
          <g id="bg-monolith-l">
            <rect x="64" y="34" width="18" height="40" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <rect x="94" y="24" width="22" height="50" fill="#1f2f2a" stroke="#5c533f" stroke-width="1"/>
            <rect x="128" y="30" width="18" height="44" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <rect x="168" y="22" width="26" height="52" fill="#21322c" stroke="#635943" stroke-width="1"/>
            <rect x="208" y="32" width="20" height="42" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <!-- Monolith Awakening Lights -->
            <rect id="bg-glow-l" x="68" y="42" width="154" height="6" rx="3" fill="#b9f6a1" opacity="0.06"/>
          </g>

          <!-- Right Clerestory Arch -->
          <path d="M 880 76 L 880 34 Q 880 10 1004 10 Q 1128 10 1128 34 L 1128 76 Z" fill="#131f1d" stroke="#454133" stroke-width="1.6"/>
          <g id="bg-monolith-r">
            <rect x="912" y="32" width="20" height="42" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <rect x="946" y="22" width="26" height="52" fill="#21322c" stroke="#635943" stroke-width="1"/>
            <rect x="986" y="30" width="18" height="44" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <rect x="1018" y="24" width="22" height="50" fill="#1f2f2a" stroke="#5c533f" stroke-width="1"/>
            <rect x="1054" y="34" width="18" height="40" fill="#1c2a26" stroke="#534d3d" stroke-width="1"/>
            <rect id="bg-glow-r" x="916" y="42" width="150" height="6" rx="3" fill="#b9f6a1" opacity="0.06"/>
          </g>
        </g>

        <!-- Overhead Structural Beam -->
        <rect x="0" y="0" width="1160" height="8" fill="url(#steelV)"/>
        <rect x="0" y="66" width="1160" height="5" fill="url(#brassV)"/>

        <!-- BOSS CROWN THREE-ACT BROADCAST BANNER (Center Summit, x: 294..866, y: 10..42) -->
        <g id="boss-crown-banner">
          <rect id="broadcast-frame" x="294" y="10" width="572" height="32" rx="6" fill="#141e1b" stroke="#9d7948" stroke-width="1.8"/>
          <rect x="298" y="14" width="564" height="24" rx="4" fill="none" stroke="#635943" stroke-width="0.9" opacity="0.7"/>
          <circle id="broadcast-led-l" cx="314" cy="26" r="4.5" fill="#2c3a34" stroke="#8b693b" stroke-width="1"/>
          <circle id="broadcast-led-r" cx="846" cy="26" r="4.5" fill="#2c3a34" stroke="#8b693b" stroke-width="1"/>
          <text id="broadcast-act-tag" x="358" y="30" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-mono">A6 BOSS</text>
          <line x1="398" y1="16" x2="398" y2="36" stroke="#534a39" stroke-width="1"/>
          <text id="broadcast-text" x="614" y="30.5" text-anchor="middle" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">浮空城中央内存修复核心 · 指针扫描待命</text>
        </g>

        <!-- 5 Overhead Core Vault Status Lamps (y: 56) -->
        <g id="vault-lamps">
          <g transform="translate(150, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="vlamp-0" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-0" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(365, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="vlamp-1" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-1" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(580, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="vlamp-2" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-2" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(795, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="vlamp-3" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-3" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1010, 56)">
            <rect x="-36" y="-6.5" width="72" height="13" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.2"/>
            <rect id="vlamp-4" x="-28" y="-3" width="56" height="6" rx="2.5" fill="#2c3a34"/>
            <ellipse id="vlamp-glow-4" cx="0" cy="4" rx="48" ry="16" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Structural Lower Pipes -->
        <rect x="404" y="384" width="18" height="12" fill="url(#steelV)"/>
        <rect x="758" y="384" width="20" height="12" fill="url(#steelV)"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: LEFT ZONE — CONTIGUOUS MEMORY ARRAY (x: 20..404)        -->
      <!-- 4 Contiguous Cells: [2, -1, 4, 0] with Symbolic Addresses A+0..3 -->
      <!-- ================================================================ -->
      <g id="layer-left-array">
        <rect x="20" y="76" width="384" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="27" y="83" width="370" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Brass Corner Gussets -->
        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M20 96 L20 76 L40 76 L40 82 L26 82 L26 96 Z"/>
          <path d="M404 96 L404 76 L384 76 L384 82 L398 82 L398 96 Z"/>
          <path d="M20 414 L20 434 L40 434 L40 428 L26 428 L26 414 Z"/>
          <path d="M404 414 L404 434 L384 434 L384 428 L398 428 L398 414 Z"/>
        </g>

        <!-- Header Nameplate -->
        <rect x="36" y="86" width="212" height="23" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="39" y="89" width="206" height="17" rx="2" fill="#182220"/>
        <text x="142" y="101.5" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans" letter-spacing="0.04em">连续内存阵列 · const int *p</text>

        <rect x="256" y="87" width="132" height="21" rx="3" fill="#131c1a" stroke="#635943" stroke-width="1"/>
        <text x="322" y="100.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" class="svg-mono">数组原位不动 · 只读</text>

        <!-- Recessed Memory Array Bay -->
        <rect x="34" y="116" width="356" height="304" rx="6" fill="url(#enamelRecess)" stroke="#4a4638" stroke-width="1.5"/>

        <!-- Horizontal Scanning Guide Rail & Leadscrew (y: 128..154) -->
        <g id="scan-rail-assembly">
          <rect x="42" y="128" width="12" height="28" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="370" y="128" width="12" height="28" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <rect x="54" y="130" width="316" height="5" fill="url(#steelV)"/>
          <rect x="54" y="138" width="316" height="8" fill="url(#brassV)"/>
          <g clip-path="url(#scanScrewClip)">
            <g id="scan-screw-threads" stroke="#5c4322" stroke-width="1.5" opacity="0.72">
              <line x1="48" y1="137" x2="54" y2="147"/><line x1="60" y1="137" x2="66" y2="147"/>
              <line x1="72" y1="137" x2="78" y2="147"/><line x1="84" y1="137" x2="90" y2="147"/>
              <line x1="96" y1="137" x2="102" y2="147"/><line x1="108" y1="137" x2="114" y2="147"/>
              <line x1="120" y1="137" x2="126" y2="147"/><line x1="132" y1="137" x2="138" y2="147"/>
              <line x1="144" y1="137" x2="150" y2="147"/><line x1="156" y1="137" x2="162" y2="147"/>
              <line x1="168" y1="137" x2="174" y2="147"/><line x1="180" y1="137" x2="186" y2="147"/>
              <line x1="192" y1="137" x2="198" y2="147"/><line x1="204" y1="137" x2="210" y2="147"/>
              <line x1="216" y1="137" x2="222" y2="147"/><line x1="228" y1="137" x2="234" y2="147"/>
              <line x1="240" y1="137" x2="246" y2="147"/><line x1="252" y1="137" x2="258" y2="147"/>
              <line x1="264" y1="137" x2="270" y2="147"/><line x1="276" y1="137" x2="282" y2="147"/>
              <line x1="288" y1="137" x2="294" y2="147"/><line x1="300" y1="137" x2="306" y2="147"/>
              <line x1="312" y1="137" x2="318" y2="147"/><line x1="324" y1="137" x2="330" y2="147"/>
              <line x1="336" y1="137" x2="342" y2="147"/><line x1="348" y1="137" x2="354" y2="147"/>
              <line x1="360" y1="137" x2="366" y2="147"/>
            </g>
          </g>
          <rect x="54" y="149" width="316" height="5" fill="url(#steelV)"/>

          <!-- Legal Range Bracket [0 .. n-1] -->
          <g id="legal-range-bracket" opacity="0.35">
            <path d="M 60 168 L 60 161 L 368 161 L 368 168" fill="none" stroke="#8ee6cd" stroke-width="1.5"/>
            <rect x="160" y="155" width="108" height="13" rx="2" fill="#131c1a" stroke="#8ee6cd" stroke-width="1"/>
            <text id="range-bracket-text" x="214" y="164.5" text-anchor="middle" fill="#8ee6cd" font-size="8.8" font-weight="700" class="svg-mono">合法范围 [0 .. n-1]</text>
          </g>

          <!-- Diagnostic Out-of-Bounds Barrier (Only shown during diagnostic states, per levels.json) -->
          <line id="diag-oob-line" x1="378" y1="168" x2="378" y2="338" stroke="#fb9873" stroke-width="2" stroke-dasharray="4,3" opacity="0"/>
        </g>

        <!-- Contiguous Memory Brass Base Busbar Connecting All 4 Cells -->
        <rect x="56" y="256" width="312" height="14" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>

        <!-- FOUR CONTIGUOUS MEMORY CELLS: 2, -1, 4, 0 (Centers: 94, 174, 254, 334) -->
        <!-- Cell 0: A+0, value 2 -->
        <g id="mem-cell-0" transform="translate(94, 260)">
          <ellipse id="cell-halo-0" cx="0" cy="0" rx="40" ry="66" fill="url(#haloGreen)" opacity="0"/>
          <rect x="-12" y="-64" width="24" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          <circle cx="0" cy="-65" r="3.5" fill="#edcc83" stroke="#4c381e" stroke-width="0.9"/>
          <rect x="-34" y="-57" width="68" height="114" rx="5" fill="#17231f" stroke="#6d6146" stroke-width="1.5"/>
          <rect id="cell-outline-0" x="-35.5" y="-58.5" width="71" height="117" rx="6" fill="none" stroke="#b9f6a1" stroke-width="2.4" opacity="0"/>
          <!-- Symbolic Address Tag -->
          <rect x="-26" y="-50" width="52" height="18" rx="3" fill="#101a18" stroke="#8ee6cd" stroke-width="1"/>
          <text x="0" y="-38" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">A + 0</text>
          <!-- Value Window -->
          <rect x="-26" y="-26" width="52" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
          <text x="0" y="9" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">2</text>
          <!-- Pointer Offset Label -->
          <rect x="-26" y="31" width="52" height="18" rx="2.5" fill="#121c19" stroke="#635943" stroke-width="1"/>
          <text x="0" y="43" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">p+0 [0]</text>
          <circle id="cell-dot-0" cx="25" cy="-48" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.8"/>
        </g>

        <!-- Cell 1: A+1, value -1 (NEGATIVE -> REVERSE ACCUMULATOR MOTION!) -->
        <g id="mem-cell-1" transform="translate(174, 260)">
          <ellipse id="cell-halo-1" cx="0" cy="0" rx="40" ry="66" fill="url(#haloRust)" opacity="0"/>
          <rect x="-12" y="-64" width="24" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          <circle cx="0" cy="-65" r="3.5" fill="#edcc83" stroke="#4c381e" stroke-width="0.9"/>
          <rect x="-34" y="-57" width="68" height="114" rx="5" fill="#17231f" stroke="#6d6146" stroke-width="1.5"/>
          <rect id="cell-outline-1" x="-35.5" y="-58.5" width="71" height="117" rx="6" fill="none" stroke="#fb9873" stroke-width="2.4" opacity="0"/>
          <rect x="-26" y="-50" width="52" height="18" rx="3" fill="#101a18" stroke="#8ee6cd" stroke-width="1"/>
          <text x="0" y="-38" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">A + 1</text>
          <rect x="-26" y="-26" width="52" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#8c4e38" stroke-width="1.3"/>
          <text x="0" y="9" text-anchor="middle" fill="#8f2f1c" font-size="26" font-weight="700" class="svg-mono">-1</text>
          <rect x="-26" y="31" width="52" height="18" rx="2.5" fill="#121c19" stroke="#635943" stroke-width="1"/>
          <text x="0" y="43" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">p+1 [1]</text>
          <circle id="cell-dot-1" cx="25" cy="-48" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.8"/>
        </g>

        <!-- Cell 2: A+2, value 4 -->
        <g id="mem-cell-2" transform="translate(254, 260)">
          <ellipse id="cell-halo-2" cx="0" cy="0" rx="40" ry="66" fill="url(#haloGreen)" opacity="0"/>
          <rect x="-12" y="-64" width="24" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          <circle cx="0" cy="-65" r="3.5" fill="#edcc83" stroke="#4c381e" stroke-width="0.9"/>
          <rect x="-34" y="-57" width="68" height="114" rx="5" fill="#17231f" stroke="#6d6146" stroke-width="1.5"/>
          <rect id="cell-outline-2" x="-35.5" y="-58.5" width="71" height="117" rx="6" fill="none" stroke="#b9f6a1" stroke-width="2.4" opacity="0"/>
          <rect x="-26" y="-50" width="52" height="18" rx="3" fill="#101a18" stroke="#8ee6cd" stroke-width="1"/>
          <text x="0" y="-38" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">A + 2</text>
          <rect x="-26" y="-26" width="52" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
          <text x="0" y="9" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">4</text>
          <rect x="-26" y="31" width="52" height="18" rx="2.5" fill="#121c19" stroke="#635943" stroke-width="1"/>
          <text x="0" y="43" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">p+2 [2]</text>
          <circle id="cell-dot-2" cx="25" cy="-48" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.8"/>
        </g>

        <!-- Cell 3: A+3, value 0 -->
        <g id="mem-cell-3" transform="translate(334, 260)">
          <ellipse id="cell-halo-3" cx="0" cy="0" rx="40" ry="66" fill="url(#haloSea)" opacity="0"/>
          <rect x="-12" y="-64" width="24" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
          <circle cx="0" cy="-65" r="3.5" fill="#edcc83" stroke="#4c381e" stroke-width="0.9"/>
          <rect x="-34" y="-57" width="68" height="114" rx="5" fill="#17231f" stroke="#6d6146" stroke-width="1.5"/>
          <rect id="cell-outline-3" x="-35.5" y="-58.5" width="71" height="117" rx="6" fill="none" stroke="#8ee6cd" stroke-width="2.4" opacity="0"/>
          <rect x="-26" y="-50" width="52" height="18" rx="3" fill="#101a18" stroke="#8ee6cd" stroke-width="1"/>
          <text x="0" y="-38" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">A + 3</text>
          <rect x="-26" y="-26" width="52" height="50" rx="4" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.2"/>
          <text x="0" y="9" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">0</text>
          <rect x="-26" y="31" width="52" height="18" rx="2.5" fill="#121c19" stroke="#635943" stroke-width="1"/>
          <text x="0" y="43" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">p+3 [3]</text>
          <circle id="cell-dot-3" cx="25" cy="-48" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.8"/>
        </g>

        <!-- NULL-POINTER SAFE OVERLAY VEIL OVER ARRAY (Only shown in optional n=0 demo mode!) -->
        <g id="null-safe-veil" opacity="0">
          <rect x="46" y="190" width="332" height="136" rx="6" fill="#111a18" stroke="#8ee6cd" stroke-width="1.8" stroke-dasharray="5,3"/>
          <text x="212" y="242" text-anchor="middle" fill="#8ee6cd" font-size="15" font-weight="700" class="svg-mono">p = NULL  |  n = 0</text>
          <text x="212" y="268" text-anchor="middle" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">空指针禁止解引用 · 扫描臂停机保护</text>
          <text x="212" y="290" text-anchor="middle" fill="#edcc83" font-size="10.2" class="svg-mono">if (n &lt;= 0 || p == NULL) return 0;</text>
        </g>

        <!-- SLIDING POINTER SCANNING CARRIAGE & DEREFERENCE PROBE -->
        <!-- Park x = 62; Cell centers x = 94, 174, 254, 334 -->
        <g id="scan-carriage" transform="translate(62, 142)">
          <g id="scan-probe" transform="translate(0, 0)">
            <rect x="-4" y="12" width="8" height="24" fill="url(#steelH)" stroke="#141a18" stroke-width="0.8"/>
            <rect x="-7" y="32" width="14" height="6" rx="1.5" fill="url(#brassH)"/>
            <polygon points="-3.5,38 3.5,38 1.2,46 -1.2,46" fill="#edcc83" stroke="#533d20" stroke-width="0.7"/>
            <circle id="probe-spark" cx="0" cy="46" r="11" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <rect x="-18" y="-14" width="36" height="28" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
          <rect x="-13" y="-9" width="26" height="18" rx="2.5" fill="#172421" stroke="#8ee6cd" stroke-width="1"/>
          <text id="carriage-tag" x="0" y="3.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-mono">p+0</text>
          <circle id="carriage-led" cx="12" cy="-9" r="2.8" fill="#2c3a34" stroke="#4c381e" stroke-width="0.8"/>
          <g id="scan-lock-pin" transform="translate(0, 0)">
            <rect x="-3.5" y="-23" width="7" height="10" rx="1.4" fill="#fb9873" stroke="#5a2c1c" stroke-width="0.9"/>
          </g>
        </g>

        <!-- Runtime Error Emergency Rail Brake & Sparks -->
        <g id="scan-brake" transform="translate(198, 142)" opacity="0">
          <rect x="-24" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="15" y="-19" width="9" height="38" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-20" y="-23" width="40" height="7" rx="2" fill="#233029" stroke="#fb9873" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-18" y1="14" x2="-30" y2="28"/><line x1="18" y1="14" x2="30" y2="28"/>
            <line x1="-10" y1="-22" x2="-20" y2="-34"/><line x1="10" y1="-22" x2="20" y2="-34"/>
          </g>
        </g>

        <!-- Lower Array Invariant Footer Plaque -->
        <rect x="46" y="336" width="332" height="74" rx="5" fill="#121b18" stroke="#534c3c" stroke-width="1.2"/>
        <text id="array-foot-1" x="212" y="357" text-anchor="middle" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-mono">基址 p = A  |  合法范围: 0 ≤ i &lt; 4</text>
        <text id="array-foot-2" x="212" y="378" text-anchor="middle" fill="#8ee6cd" font-size="9.6" class="svg-sans">仅扫描指针游标沿导轨移动 · 原始数组元素始终原位不动</text>
        <text id="array-foot-3" x="212" y="397" text-anchor="middle" fill="#b7aa89" font-size="8.8" class="svg-mono">不虚构数组长度上限 · 遇 n=0 严禁解引用空指针</text>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2B: SIGNAL CONDUIT (LEFT ARRAY -> CENTER SCANNER)          -->
      <!-- ================================================================ -->
      <g id="layer-bus-ab">
        <path d="M 404 220 L 422 220" stroke="#101715" stroke-width="15"/>
        <path d="M 404 220 L 422 220" stroke="url(#brassV)" stroke-width="9"/>
        <path id="bus-ab-core" d="M 404 220 L 422 220" stroke="#354840" stroke-width="3.5" stroke-linecap="round"/>
        <circle id="bus-ab-pulse" cx="404" cy="220" r="4.5" fill="#b9f6a1" opacity="0"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: CENTER ZONE — POINTER SCANNER & BIDIRECTIONAL ACCUMULATOR-->
      <!-- x: 422..758, y: 76..434                                          -->
      <!-- ================================================================ -->
      <g id="layer-center-scanner">
        <rect x="422" y="76" width="336" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="429" y="83" width="322" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M422 96 L422 76 L442 76 L442 82 L428 82 L428 96 Z"/>
          <path d="M758 96 L758 76 L738 76 L738 82 L752 82 L752 96 Z"/>
          <path d="M422 414 L422 434 L442 434 L442 428 L428 428 L428 414 Z"/>
          <path d="M758 414 L758 434 L738 434 L738 428 L752 428 L752 414 Z"/>
        </g>

        <!-- Header Plaque & Dynamic Mode Badge -->
        <rect x="438" y="86" width="184" height="23" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="441" y="89" width="178" height="17" rx="2" fill="#182220"/>
        <text x="530" y="101.5" text-anchor="middle" fill="#edcc83" font-size="11.2" font-weight="700" class="svg-sans">指针扫描与双向累加主机</text>

        <rect id="host-mode-bg" x="628" y="87" width="114" height="21" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="685" y="100.5" text-anchor="middle" fill="#8ee6cd" font-size="9.8" font-weight="700" class="svg-sans">待检状态</text>

        <!-- UPPER SUB-PANEL: BASE/OFFSET CONTROLLER & *(p+i) READOUT -->
        <g transform="translate(438, 116)">
          <rect x="0" y="0" width="304" height="64" rx="5" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>
          <text x="10" y="14" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">基址与偏移控制器 · p + i / *(p + i)</text>

          <!-- p, n, i Readouts -->
          <rect x="10" y="21" width="60" height="34" rx="4" fill="#0d1412" stroke="#8ee6cd" stroke-width="1.2"/>
          <text x="40" y="32" text-anchor="middle" fill="#8ee6cd" font-size="8" class="svg-mono">基址 p</text>
          <text id="ctrl-p-val" x="40" y="49" text-anchor="middle" fill="#f4edda" font-size="13.5" font-weight="700" class="svg-mono">--</text>

          <rect x="76" y="21" width="46" height="34" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.2"/>
          <text x="99" y="32" text-anchor="middle" fill="#edcc83" font-size="8" class="svg-mono">长度 n</text>
          <text id="ctrl-n-val" x="99" y="49" text-anchor="middle" fill="#edcc83" font-size="14" font-weight="700" class="svg-mono">--</text>

          <rect x="128" y="21" width="46" height="34" rx="4" fill="#0d1412" stroke="#7d643d" stroke-width="1.2"/>
          <text x="151" y="32" text-anchor="middle" fill="#8ee6cd" font-size="8" class="svg-mono">偏移 i</text>
          <text id="ctrl-i-val" x="151" y="49" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">--</text>

          <!-- Current *(p+i) Value Box -->
          <rect x="180" y="21" width="114" height="34" rx="4" fill="#0d1412" stroke="#9d7948" stroke-width="1.3"/>
          <text id="ctrl-deref-lbl" x="237" y="32" text-anchor="middle" fill="#edcc83" font-size="8.2" class="svg-mono">*(p + i)</text>
          <text id="ctrl-deref-val" x="237" y="49" text-anchor="middle" fill="#f4edda" font-size="14.5" font-weight="700" class="svg-mono">--</text>
        </g>

        <!-- MID PANEL: BIDIRECTIONAL ACCUMULATOR DIAL & REVERSING GEAR SHAFT -->
        <g transform="translate(438, 188)">
          <rect x="0" y="0" width="304" height="154" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.5"/>
          <text x="152" y="15" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">双向机械累加仪 · 负数触发反向回退</text>

          <!-- Large Semicircular Ivory Accumulator Dial (-2 .. +8, 0 at -54 deg, 5 at +36 deg) -->
          <g transform="translate(114, 92)">
            <circle id="accum-halo" cx="0" cy="-16" r="56" fill="url(#haloGreen)" opacity="0"/>
            <path d="M -72 0 A 72 72 0 0 1 72 0 Z" fill="url(#ivoryPlate)" stroke="url(#brassV)" stroke-width="3.2"/>
            <!-- Negative zone sector (left) -->
            <path d="M -66 0 A 66 66 0 0 1 -53 -39 L 0 0 Z" fill="#fb9873" opacity="0.28"/>
            <!-- Positive target sector -->
            <path d="M 14 -64 A 66 66 0 0 1 58 -31 L 0 0 Z" fill="#b9f6a1" opacity="0.32"/>
            <!-- Scale Labels -->
            <g fill="#3a3224" font-size="9" font-weight="700" class="svg-mono">
              <text x="-56" y="-8" text-anchor="middle">-2</text>
              <text x="-44" y="-36" text-anchor="middle">0</text>
              <text x="-16" y="-54" text-anchor="middle">2</text>
              <text x="18" y="-54" text-anchor="middle">4</text>
              <text x="38" y="-42" text-anchor="middle" fill="#17522b">5</text>
              <text x="56" y="-12" text-anchor="middle">8</text>
            </g>
            <!-- Pivoting Brass Accumulator Needle (angle = -54 + val * 18 deg) -->
            <g id="accum-needle" transform="rotate(-54)">
              <line x1="0" y1="6" x2="0" y2="-56" stroke="#a63c22" stroke-width="2.6" stroke-linecap="round"/>
              <polygon points="0,-60 -3.5,-50 3.5,-50" fill="#a63c22"/>
            </g>
            <circle cx="0" cy="0" r="6" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
          </g>

          <!-- Right Side: Digital Sum Window + Forward/Reverse Direction Lamps -->
          <g transform="translate(198, 24)">
            <rect x="0" y="0" width="94" height="50" rx="5" fill="#0d1412" stroke="url(#brassV)" stroke-width="1.8"/>
            <text x="47" y="14" text-anchor="middle" fill="#edcc83" font-size="8.5" class="svg-mono">累计 sum</text>
            <text id="accum-sum-text" x="47" y="42" text-anchor="middle" fill="#f4edda" font-size="28" font-weight="700" class="svg-mono">0</text>

            <!-- Direction Lamps: +CW (Forward) vs -CCW (Reverse!) -->
            <rect x="0" y="56" width="94" height="20" rx="3" fill="#131c1a" stroke="#4d4839" stroke-width="1"/>
            <circle id="dir-fwd-led" cx="12" cy="66" r="3.8" fill="#2c3a34"/>
            <text x="54" y="69.5" text-anchor="middle" fill="#b9f6a1" font-size="8.8" font-weight="700" class="svg-sans">正向累加 (+)</text>

            <rect x="0" y="80" width="94" height="20" rx="3" fill="#131c1a" stroke="#4d4839" stroke-width="1"/>
            <circle id="dir-rev-led" cx="12" cy="90" r="3.8" fill="#2c3a34"/>
            <text x="54" y="93.5" text-anchor="middle" fill="#fb9873" font-size="8.8" font-weight="700" class="svg-sans">负数反转 (-)</text>
          </g>

          <!-- Bidirectional Drive Shaft & 3 Meshing Reversing Gears (y: 126) -->
          <rect x="14" y="122" width="276" height="8" rx="2" fill="url(#steelV)"/>
          <g id="accum-gear-a" transform="translate(52, 126)">
            <circle cx="0" cy="0" r="15" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="2">
              <line x1="-17" y1="0" x2="17" y2="0"/><line x1="0" y1="-17" x2="0" y2="17"/>
              <line x1="-12" y1="-12" x2="12" y2="12"/><line x1="-12" y1="12" x2="12" y2="-12"/>
            </g>
            <circle cx="0" cy="0" r="7" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="accum-gear-b" transform="translate(94, 126)">
            <circle cx="0" cy="0" r="12" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-14" y1="0" x2="14" y2="0"/><line x1="0" y1="-14" x2="0" y2="14"/>
              <line x1="-10" y1="-10" x2="10" y2="10"/><line x1="-10" y1="10" x2="10" y2="-10"/>
            </g>
            <circle cx="0" cy="0" r="5.5" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="accum-gear-c" transform="translate(142, 126)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <g stroke="#4c381e" stroke-width="1.9">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
            </g>
            <circle cx="0" cy="0" r="6.5" fill="#182220" stroke="#8ee6cd" stroke-width="1"/>
          </g>
          <text id="drive-dir-text" x="288" y="146" text-anchor="end" fill="#8ee6cd" font-size="8.6" class="svg-mono">传动待机 0 RPM</text>
        </g>

        <!-- LOWER PANEL: MASTER KNIFE SWITCH & STEP NARRATIVE -->
        <g transform="translate(438, 350)">
          <rect x="0" y="0" width="304" height="70" rx="5" fill="#131c1a" stroke="#564e3e" stroke-width="1.3"/>
          <!-- Relay Knife Switch -->
          <g transform="translate(32, 46)">
            <rect x="-18" y="-28" width="36" height="36" rx="3" fill="#0e1513" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.8" y="-23" width="5.6" height="23" rx="1.8" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-23" r="4.2" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-32" r="3.2" fill="#2c3a34" stroke="#635943" stroke-width="0.8"/>
          </g>

          <!-- Narrative Readout Box -->
          <rect x="60" y="8" width="236" height="54" rx="4" fill="#101816" stroke="#4d4839" stroke-width="1.1"/>
          <circle id="scan-res-led" cx="74" cy="24" r="4.2" fill="#2c3a34" stroke="#635943" stroke-width="0.9"/>
          <text id="scan-res-title" x="86" y="27.5" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans">等待扫描模块接入</text>
          <text id="scan-res-sub" x="68" y="48" fill="#d9d1be" font-size="9.5" class="svg-sans">通过 *(p+i) 访问合法范围，累计总和</text>
        </g>

        <!-- COMPILE ERROR COLD LOCKOUT OVERLAY -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -40)">
            <rect x="428" y="190" width="324" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="428" y="330" width="324" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="478" y="220" width="224" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="484" y="226" width="212" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="590" y="254" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态拒签 · 编译失败</text>
            <text x="590" y="276" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">扫描主机与累加仪保持冷态</text>
            <text x="590" y="292" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- RUNTIME ERROR MECHANICAL BRAKE OVERLAY (No fabricated cause claim!) -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="470" y="224" width="240" height="84" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="590" y="252" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="590" y="273" text-anchor="middle" fill="#f4edda" font-size="10.5" class="svg-sans">扫描臂中途刹停 · 累加仪冻结</text>
          <text x="590" y="291" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-sans">未定位具体错误类型，请检查访问安全</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3B: BOSS 3-CHANNEL REPAIR DATA BUS & COUPLERS (x: 758..778)-->
      <!-- ================================================================ -->
      <g id="layer-core-bus">
        <line x1="758" y1="226" x2="778" y2="226" stroke="#101715" stroke-width="11"/>
        <line x1="758" y1="252" x2="778" y2="252" stroke="#101715" stroke-width="13"/>
        <line x1="758" y1="278" x2="778" y2="278" stroke="#101715" stroke-width="11"/>
        <line x1="758" y1="226" x2="778" y2="226" stroke="url(#brassV)" stroke-width="6"/>
        <line x1="758" y1="252" x2="778" y2="252" stroke="url(#brassV)" stroke-width="8"/>
        <line x1="758" y1="278" x2="778" y2="278" stroke="url(#brassV)" stroke-width="6"/>
        <line id="core-bus-core-1" x1="758" y1="226" x2="778" y2="226" stroke="#354840" stroke-width="2.5"/>
        <line id="core-bus-core-2" x1="758" y1="252" x2="778" y2="252" stroke="#354840" stroke-width="3.5"/>
        <line id="core-bus-core-3" x1="758" y1="278" x2="778" y2="278" stroke="#354840" stroke-width="2.5"/>
        <!-- Animated Bus Coupler Jaws (Close tightly in Act II!) -->
        <rect id="bus-coupler-top" x="762" y="204" width="12" height="16" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect id="bus-coupler-bot" x="762" y="284" width="12" height="16" rx="2" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <!-- Flowing Repair Data Packet -->
        <circle id="core-bus-packet" cx="758" cy="252" r="4.5" fill="#b9f6a1" opacity="0"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: RIGHT ZONE — CENTRAL MEMORY REPAIR CORE (x: 778..1140)  -->
      <!-- Boss Reactor, Multi-Layer Locks, Energy Pipes & Opaque Shutter   -->
      <!-- ================================================================ -->
      <g id="layer-boss-core">
        <rect x="778" y="76" width="362" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--desk-edge)" stroke-width="2"/>
        <rect x="785" y="83" width="348" height="344" rx="6" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.45"/>

        <g fill="url(#brassV)" stroke="#533d20" stroke-width="0.8">
          <path d="M778 96 L778 76 L798 76 L798 82 L784 82 L784 96 Z"/>
          <path d="M1140 96 L1140 76 L1120 76 L1120 82 L1134 82 L1134 96 Z"/>
          <path d="M778 414 L778 434 L798 434 L798 428 L784 428 L784 414 Z"/>
          <path d="M1140 414 L1140 434 L1120 434 L1120 428 L1134 428 L1134 414 Z"/>
        </g>

        <!-- Boss Core Header Nameplate -->
        <rect x="794" y="86" width="330" height="22" rx="3" fill="url(#brassPlate)" stroke="#4c381e" stroke-width="1"/>
        <rect x="797" y="89" width="324" height="16" rx="2" fill="#182220"/>
        <text x="959" y="100.5" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans" letter-spacing="0.06em">中央内存修复核心 · CORE-A6</text>

        <!-- ALWAYS-VISIBLE PUBLIC SAMPLE 1 STATUS BAR (Strictly above Sealing Shutter!) -->
        <g id="public-bar" transform="translate(794, 112)">
          <rect x="0" y="0" width="330" height="40" rx="5" fill="#121b18" stroke="#635943" stroke-width="1.3"/>
          <text x="12" y="16" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">公开首例 public-01</text>
          <text id="pub-sample-line" x="12" y="32" fill="#8ee6cd" font-size="9.5" class="svg-mono">n=4 [2,-1,4,0] → 期望 5 | 实测 --</text>
          <!-- Public Lamp (Stays VISIBLY GREEN throughout hidden_fail!) -->
          <circle id="pub-lamp-halo" cx="272" cy="20" r="16" fill="url(#haloGreen)" opacity="0"/>
          <circle id="pub-lamp" cx="272" cy="20" r="7.8" fill="#2a3832" stroke="#8b693b" stroke-width="1.4"/>
          <text id="pub-lamp-label" x="304" y="23.5" text-anchor="middle" fill="#d9d1be" font-size="9.2" font-weight="700" class="svg-sans">待检</text>
        </g>

        <!-- BOSS REACTOR CHAMBER & ACCEPTANCE BAY (Covered by Opaque Shutter in hidden_fail) -->
        <g id="boss-core-bay">
          <rect x="794" y="158" width="330" height="264" rx="6" fill="url(#enamelRecess)" stroke="#635943" stroke-width="1.4"/>

          <!-- Four Radiating Energy Pipes from Central Core to Corners -->
          <g id="core-pipes" stroke-linecap="round">
            <path d="M 959 246 L 826 174" stroke="#2c3934" stroke-width="6"/>
            <path d="M 959 246 L 1092 174" stroke="#2c3934" stroke-width="6"/>
            <path d="M 959 246 L 826 318" stroke="#2c3934" stroke-width="6"/>
            <path d="M 959 246 L 1092 318" stroke="#2c3934" stroke-width="6"/>

            <path id="pipe-0" d="M 959 246 L 826 174" stroke="#b9f6a1" stroke-width="3" opacity="0.1"/>
            <path id="pipe-1" d="M 959 246 L 1092 174" stroke="#b9f6a1" stroke-width="3" opacity="0.1"/>
            <path id="pipe-2" d="M 959 246 L 826 318" stroke="#8ee6cd" stroke-width="3" opacity="0.1"/>
            <path id="pipe-3" d="M 959 246 L 1092 318" stroke="#8ee6cd" stroke-width="3" opacity="0.1"/>
          </g>

          <!-- CENTRAL RING ENERGY CORE & MULTI-LAYER MECHANICAL LOCKS (cx=959, cy=246) -->
          <g transform="translate(959, 246)">
            <!-- Core Awakening Radial Halo -->
            <circle id="core-master-halo" cx="0" cy="0" r="88" fill="url(#haloGreen)" opacity="0"/>
            <!-- Recessed Core Reactor Well -->
            <circle cx="0" cy="0" r="76" fill="url(#coreWellGrad)" stroke="#5b513d" stroke-width="2"/>

            <!-- Outer Rotating Brass Rotor Ring -->
            <g id="core-ring-outer" transform="rotate(0)">
              <circle cx="0" cy="0" r="68" fill="none" stroke="url(#brassV)" stroke-width="8" stroke-dasharray="28,14.7"/>
              <circle cx="0" cy="0" r="61" fill="none" stroke="#8b693b" stroke-width="1.4"/>
              <g fill="#edcc83" stroke="#4c381e" stroke-width="0.9">
                <circle cx="0" cy="-68" r="3.5"/><circle cx="68" cy="0" r="3.5"/>
                <circle cx="0" cy="68" r="3.5"/><circle cx="-68" cy="0" r="3.5"/>
              </g>
            </g>

            <!-- Inner Counter-Rotating Harmonic Energy Ring -->
            <g id="core-ring-inner" transform="rotate(0)">
              <circle id="core-energy-ring" cx="0" cy="0" r="50" fill="none" stroke="#3c5249" stroke-width="6" stroke-dasharray="18,13.4"/>
              <circle cx="0" cy="0" r="42" fill="none" stroke="#8ee6cd" stroke-width="1.2" opacity="0.45"/>
            </g>

            <!-- 4 Multi-Layer Radial Mechanical Lock Clamps (Retract outward in Act III!) -->
            <g id="core-lock-0" transform="translate(0, 0)">
              <rect x="-11" y="-79" width="22" height="22" rx="3" fill="url(#steelV)" stroke="#edcc83" stroke-width="1.2"/>
              <circle id="lock-led-0" cx="0" cy="-68" r="3.2" fill="#fb9873"/>
            </g>
            <g id="core-lock-1" transform="translate(0, 0)">
              <rect x="57" y="-11" width="22" height="22" rx="3" fill="url(#steelH)" stroke="#edcc83" stroke-width="1.2"/>
              <circle id="lock-led-1" cx="68" cy="0" r="3.2" fill="#fb9873"/>
            </g>
            <g id="core-lock-2" transform="translate(0, 0)">
              <rect x="-11" y="57" width="22" height="22" rx="3" fill="url(#steelV)" stroke="#edcc83" stroke-width="1.2"/>
              <circle id="lock-led-2" cx="0" cy="68" r="3.2" fill="#fb9873"/>
            </g>
            <g id="core-lock-3" transform="translate(0, 0)">
              <rect x="-79" y="-11" width="22" height="22" rx="3" fill="url(#steelH)" stroke="#edcc83" stroke-width="1.2"/>
              <circle id="lock-led-3" cx="-68" cy="0" r="3.2" fill="#fb9873"/>
            </g>

            <!-- Central Core Medallion Readout -->
            <circle cx="0" cy="0" r="34" fill="#111a18" stroke="url(#brassV)" stroke-width="3"/>
            <text x="0" y="-12" text-anchor="middle" fill="#8ee6cd" font-size="8.2" class="svg-mono">CORE SUM</text>
            <text id="core-center-val" x="0" y="13" text-anchor="middle" fill="#f4edda" font-size="27" font-weight="700" class="svg-mono">--</text>
            <text id="core-center-sub" x="0" y="25" text-anchor="middle" fill="#9d7948" font-size="7.8" class="svg-sans">待解锁</text>
          </g>

          <!-- Lower Acceptance Dock: Status Card (Left) + Output Ticket Slot (Right) -->
          <rect id="accept-card-bg" x="802" y="342" width="192" height="72" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.3"/>
          <circle id="accept-halo" cx="818" cy="360" r="14" fill="url(#haloGreen)" opacity="0"/>
          <circle id="accept-led" cx="818" cy="360" r="5.5" fill="#2a3832" stroke="#8b693b" stroke-width="1.1"/>
          <text id="accept-title" x="831" y="364" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">核心待检</text>
          <line x1="810" y1="373" x2="986" y2="373" stroke="#33403a" stroke-width="1"/>
          <text id="accept-line1" x="810" y="389" fill="#8ee6cd" font-size="9.4" class="svg-mono">期望返回: 5</text>
          <text id="accept-line2" x="810" y="405" fill="#d9d1be" font-size="8.8" class="svg-sans">等待 sum_ptr(p, n) 验收</text>

          <!-- Output Return Slip Slot -->
          <text x="1062" y="355" text-anchor="middle" fill="#edcc83" font-size="9" font-weight="700" class="svg-sans">返回值输出槽</text>
          <rect x="1000" y="362" width="124" height="40" rx="5" fill="#0b1210" stroke="url(#brassV)" stroke-width="1.8"/>
          <g clip-path="url(#slipSlotClip)">
            <g id="output-slip" transform="translate(0, -38)">
              <rect x="1008" y="368" width="108" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#5b4626" stroke-width="1.1"/>
              <text id="output-slip-text" x="1062" y="387" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">return 5</text>
            </g>
          </g>

          <!-- 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail (Covers y:156..426) -->
          <g clip-path="url(#shutterBayClip)">
            <g id="hidden-seal-shutter" transform="translate(0, -274)">
              <!-- 100% Opaque Solid Backing -->
              <rect x="786" y="156" width="346" height="270" fill="#261d13"/>
              <!-- Heavy Ribbed Brass Bulkhead Plate -->
              <rect x="788" y="158" width="342" height="266" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2.2"/>
              <g stroke="#4a361b" stroke-width="1.5">
                <line x1="790" y1="184" x2="1128" y2="184"/>
                <line x1="790" y1="210" x2="1128" y2="210"/>
                <line x1="790" y1="368" x2="1128" y2="368"/>
                <line x1="790" y1="394" x2="1128" y2="394"/>
              </g>
              <!-- Corner Bolts -->
              <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
                <circle cx="804" cy="171" r="4"/><circle cx="1114" cy="171" r="4"/>
                <circle cx="804" cy="409" r="4"/><circle cx="1114" cy="409" r="4"/>
              </g>
              <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
              <rect x="822" y="226" width="274" height="126" rx="6" fill="#182220" stroke="#edcc83" stroke-width="2"/>
              <text x="959" y="252" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
              <text id="sealed-count-text" x="959" y="298" text-anchor="middle" fill="#f4edda" font-size="34" font-weight="700" class="svg-mono">1 / 8</text>
              <text x="959" y="319" text-anchor="middle" fill="#9d7948" font-size="10" class="svg-mono">passed / total · 离线模拟预览</text>
              <rect x="879" y="328" width="160" height="17" rx="8.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.2"/>
              <text x="959" y="340" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
              <!-- Bottom Brass Handle Lip -->
              <rect x="914" y="405" width="90" height="9" rx="3.5" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
            </g>
          </g>
          <!-- Top Shutter Slot Lip -->
          <rect x="786" y="153" width="346" height="7" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS PLINTH (y: 438..475)         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="438" width="1160" height="37" fill="url(#deskTop)"/>
        <line x1="0" y1="438" x2="1160" y2="438" stroke="#edcc83" stroke-width="1.8" opacity="0.78"/>

        <rect x="20" y="447" width="384" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-left-note" x="212" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 连续内存阵列 [2, -1, 4, 0] (原位不动)</text>

        <rect x="422" y="447" width="336" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="590" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · *(p+i) 指针扫描与双向累加</text>

        <rect x="778" y="447" width="362" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="959" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · 中央内存修复核心 (Boss 三幕)</text>
      </g>
    </svg>
`,ze=Se.find(St=>St.id==="c.pointers")?.chapters??[],Fe='<style>:host{display:block;width:100%;height:100%}svg{display:block;width:100%;height:100%;user-select:none}.svg-mono{font-family:"Cascadia Code","Consolas",monospace}.svg-sans{font-family:"Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif}.svg-serif{font-family:"Noto Serif SC","Songti SC","STSong",Georgia,serif}</style>',Ne={"E-A6-01":{art:Pe,mount:Te,lessons:[{id:"public",title:"坐标写入"}]},"E-A6-02":{art:Me,mount:Oe,lessons:[{id:"public",title:"三步交换"}]},"E-A6-03":{art:Ve,mount:Ie,lessons:[{id:"public",title:"扫描求和"},{id:"null_zero",title:"n=0 空指针"}]}},Ae="(prefers-reduced-motion: reduce)";function He({level:St,stage:E,run:o,speed:r,obscured:s,openReport:g,onFinish:R}){const t=Ne[St],e=Wt.useRef(null),Kt=Wt.useRef(null),f=Wt.useRef(void 0),Dt=Wt.useRef(void 0),[l,C]=Wt.useState(),I=l?.run===o?l.mode:void 0,A=Wt.useMemo(()=>Ge(St,o,I!==void 0,I??"public"),[St,o,I]),[ht,xt]=Wt.useState(),[Xt,b]=Wt.useState(r===2?2:1),[z,y]=Wt.useState(()=>matchMedia(Ae).matches),[P,n]=Wt.useState(()=>document.hidden),[k,a]=Wt.useState(!0),O=r===0||z,B=s||P||!k,c=Wt.useRef({rate:Xt,reduced:O,blocked:B,obscured:s,inView:k});Wt.useLayoutEffect(()=>{const m=e.current;if(!m)return;const M=m.shadowRoot??m.attachShadow({mode:"open"});return M.innerHTML=Fe+t.art,f.current=t.mount(M),()=>{f.current=void 0,M.replaceChildren()}},[t]),Wt.useLayoutEffect(()=>{const m=matchMedia(Ae);function M(){y(m.matches)}function _(){Dt.current?.clock.setBlocked(document.hidden||c.current.obscured||!c.current.inView),n(document.hidden)}function lt(){Dt.current?.clock.setBlocked(!0)}m.addEventListener("change",M),document.addEventListener("visibilitychange",_),window.addEventListener("pagehide",lt),window.addEventListener("pageshow",_);let ft;return typeof IntersectionObserver<"u"&&Kt.current&&(ft=new IntersectionObserver(qt=>{const at=!!(qt[0]?.isIntersecting??!0);a(at),Dt.current?.clock.setBlocked(document.hidden||c.current.obscured||!at)},{threshold:.05}),ft.observe(Kt.current)),()=>{m.removeEventListener("change",M),document.removeEventListener("visibilitychange",_),window.removeEventListener("pagehide",lt),window.removeEventListener("pageshow",_),ft?.disconnect()}},[]),Wt.useLayoutEffect(()=>{(r===1||r===2)&&b(r)},[r]),Wt.useLayoutEffect(()=>{c.current={rate:Xt,reduced:O,blocked:B,obscured:s,inView:k};const m=Dt.current;m&&(m.clock.setRate(Xt),m.clock.setBlocked(B),O&&!B&&m.clock.seek(m.end))},[Xt,O,B,s,k]),Wt.useLayoutEffect(()=>{const m=f.current;if(!m)return;const M=I??"public",_=m.duration(A.state,M),lt=Re(_,qt=>{m.draw(qt.time,A.state,{passed:A.passed,total:A.total||8},M),xt({...qt,view:A,end:_})});Dt.current={clock:lt,end:_};const ft=c.current;return lt.setRate(ft.rate),lt.setBlocked(ft.blocked||document.hidden),ft.reduced||_===0?lt.seek(_):lt.play(),()=>{lt.dispose(),Dt.current=void 0}},[A,I,t]),Wt.useEffect(()=>{B||!ht||ht.view!==A||ht.playing||ht.time<ht.end||(A.state==="passed"||A.state==="boss_clear")&&o.state==="result"&&o.report.source!=="trusted_fixture"&&R(o.report)},[B,ht,A,o,R]);const S=ht?.time??0,et=ht?.end??0,gt=!!ht?.playing,st=B||O||et===0,$=()=>Dt.current?.clock;return T.jsxs("div",{className:"pointer-stage","data-scene":St,"data-pointer-state":A.state,"data-pointer-art":"ready","data-conceal-public":A.sealed?"":void 0,children:[T.jsx("div",{className:"pointer-frame",ref:Kt,children:T.jsx("div",{className:"pointer-art","data-sealed":A.sealed?"":void 0,ref:e})}),T.jsxs("div",{className:"pointer-status",children:[T.jsxs("p",{role:"status",children:[T.jsx("strong",{children:A.status}),A.count&&T.jsxs("span",{children:["通过 ",A.count," 组用例"]})]}),A.caption&&T.jsx("p",{children:A.caption}),A.state==="boss_clear"&&T.jsx("p",{children:Ce[Be(S)]})]}),T.jsxs("div",{className:"pointer-controls",children:[T.jsxs("div",{className:"pointer-buttons",role:"group","aria-label":"动画播放",children:[T.jsx("button",{type:"button",disabled:st,onClick:()=>gt?$()?.pause():$()?.play(S>=et),children:gt?"暂停":S>=et?"重播":"播放"}),T.jsx("button",{type:"button",disabled:st||S<=0,onClick:()=>$()?.seek(S-.1),children:"后退一步"}),T.jsx("button",{type:"button",disabled:st||S>=et,onClick:()=>$()?.seek(S+.1),children:"前进一步"}),T.jsx("button",{type:"button",disabled:st||S>=et,onClick:()=>$()?.seek(et),children:"跳至终帧"})]}),T.jsxs("div",{className:"pointer-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(m=>T.jsxs("button",{type:"button","aria-pressed":Xt===m&&!O,disabled:O||B,onClick:()=>b(m),children:[m,"×"]},m)),O&&T.jsx("small",{children:"减少动态效果"})]}),T.jsxs("label",{className:"pointer-scrubber",children:["动画进度",T.jsx("input",{type:"range",min:0,max:et,step:"any",value:S,disabled:st,onChange:m=>$()?.seek(Number(m.currentTarget.value))}),T.jsxs("span",{children:[S.toFixed(2)," / ",et.toFixed(2)," s"]})]}),T.jsxs("div",{className:"pointer-buttons",role:"group","aria-label":"教学演示",children:[t.lessons.map(m=>T.jsxs("button",{type:"button","aria-pressed":I===m.id,disabled:B||o.state==="pending"||O&&I===m.id,onClick:()=>I===m.id?$()?.play(!0):C({run:o,mode:m.id}),children:["演示",m.title]},m.id)),I&&T.jsx("button",{type:"button",disabled:B,onClick:()=>C(void 0),children:"结束演示"}),o.state!=="idle"&&T.jsx("button",{type:"button",onClick:g,children:"判题报告"})]})]}),!A.sealed&&T.jsxs("details",{className:"pointer-reading",children:[T.jsx("summary",{children:"指针技能书全文"}),ze.map(m=>T.jsxs("details",{children:[T.jsx("summary",{children:m.title}),m.blocks.map((M,_)=>M.code?T.jsx("pre",{children:T.jsx("code",{children:M.text})},_):T.jsx("p",{children:M.text},_))]},m.title))]}),!A.sealed&&T.jsxs("details",{className:"pointer-sample",open:A.visible?!0:void 0,children:[T.jsx("summary",{children:A.visible?"公开样例回执":"公开样例"}),T.jsxs("div",{className:"console-results",children:[T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例输入"}),T.jsx("pre",{children:E.stdin})]}),A.visible&&T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例实际输出"}),T.jsx("pre",{children:A.visible.stdout||"（空）"})]}),T.jsxs("div",{children:[T.jsx("strong",{children:"公开样例预期输出"}),T.jsx("pre",{children:A.visible?.expected??E.stdout})]})]})]})]})}export{He as PointerStage};
