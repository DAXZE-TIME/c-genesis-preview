import{r as xt,d as be,j as v,c as ke,e as we}from"./main-BxeYHnjk.js";import"./index-DZ_an_6q.js";function me(Nt,C,z){const r=n=>z+n,a=document.createElement("template");a.innerHTML=C.replace(/\bid="([\w-]+)"/g,(n,e)=>'id="'+r(e)+'"').replace(/\bhref="#([\w-]+)"/g,(n,e)=>'href="#'+r(e)+'"').replace(/\bxlink:href="#([\w-]+)"/g,(n,e)=>'xlink:href="#'+r(e)+'"').replace(/url\(#([\w-]+)\)/g,(n,e)=>"url(#"+r(e)+")");const x=a.content.firstElementChild;if(!(x instanceof SVGSVGElement))throw new Error("档案中心工位缺少 SVG 图层。");const m=n=>x.querySelector("#"+r(n));return Nt.replaceChildren(x),{get:m,paint:n=>"url(#"+r(n)+")"}}function ve({get:Nt,paint:C}){const z=(s,g,k)=>s<g?g:s>k?k:s,r=(s,g,k)=>s+(g-s)*k,a=(s,g,k)=>g===s?1:z((k-s)/(g-s),0,1),x=s=>1-Math.pow(1-z(s,0,1),3),m=s=>{const g=z(s,0,1);return g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2},n=s=>Nt(s),e={stageContainer:n("stageContainer"),obscuredVeil:n("obscuredVeil"),playbackBadge:n("playbackBadge"),scrubber:n("scrubber"),timeReadout:n("timeReadout"),btnPlayPause:n("btnPlayPause"),btnStepBack:n("btnStepBack"),btnStepFwd:n("btnStepFwd"),btnReplay:n("btnReplay"),btnEnd:n("btnEnd"),btnMissingToggle:n("btnMissingToggle"),btnObscured:n("btnObscured"),telState:n("telState"),telRaf:n("telRaf"),telSpeed:n("telSpeed"),telVis:n("telVis"),telIo:n("telIo"),telObs:n("telObs"),hallAmbientBeam:n("hall-ambient-beam"),sandboxLed:n("sandbox-led"),topStatusBg:n("top-status-bg"),topLedL:n("top-led-l"),topLedR:n("top-led-r"),topTag:n("top-tag"),topBannerText:n("top-banner-text"),alamps:[0,1,2,3,4].map(s=>n("alamp-"+s)),alampGlows:[0,1,2,3,4].map(s=>n("alamp-glow-"+s)),filePresentGroup:n("file-present-group"),fileMissingGroup:n("file-missing-group"),fileGlowHalo:n("file-glow-halo"),fileStateLed:n("file-state-led"),fileStateText:n("file-state-text"),cabinetDoor:n("cabinet-door"),doorStatusLabel:n("door-status-label"),fileRelayLever:n("file-relay-lever"),fileRelayLed:n("file-relay-led"),vaultFootNote:n("vault-foot-note"),centerModeBg:n("center-mode-bg"),centerModeText:n("center-mode-text"),countBoxBg:n("count-box-bg"),countNVal:n("count-n-val"),countProgressText:n("count-progress-text"),pips:[0,1,2].map(s=>n("pip-"+s)),tapeRollerL:n("tape-roller-l"),tapeRollerR:n("tape-roller-r"),paperTape:n("paper-tape"),cellBgs:[0,1,2,3].map(s=>n("cell-bg-"+s)),readHead:n("read-head"),scanBeam:n("scan-beam"),headLed:n("head-led"),accumBg:n("accum-bg"),accumWheel:n("accum-wheel"),accumWheelHalo:n("accum-wheel-halo"),dirFwdTag:n("dir-fwd-tag"),dirRevTag:n("dir-rev-tag"),accumDirPill:n("accum-dir-pill"),accumDirText:n("accum-dir-text"),sumDrumVal:n("sum-drum-val"),sumNeedle:n("sum-needle"),accumStepLed:n("accum-step-led"),accumStepText:n("accum-step-text"),pubIoLine:n("pub-io-line"),pubLamp:n("pub-lamp"),pubLampHalo:n("pub-lamp-halo"),pubLampLabel:n("pub-lamp-label"),busOutLine:n("bus-out-line"),stdoutFrame:n("stdout-frame"),stdoutExpectTag:n("stdout-expect-tag"),stdoutValue:n("stdout-value"),stdoutLed:n("stdout-led"),stdoutSub:n("stdout-sub"),fcloseBg:n("fclose-bg"),fpValveWheel:n("fp-valve-wheel"),fpPortLed:n("fp-port-led"),fpPortTitle:n("fp-port-title"),fpPortSub:n("fp-port-sub"),acceptCardBg:n("accept-card-bg"),acceptHalo:n("accept-halo"),acceptLed:n("accept-led"),acceptTitle:n("accept-title"),acceptLine1:n("accept-line1"),dataCapsule:n("data-capsule"),capsuleHalo:n("capsule-halo"),capsuleText:n("capsule-text"),readerBrake:n("reader-brake"),brakeSparks:n("brake-sparks"),compileLockOverlay:n("compile-lock-overlay"),compileBoltBar:n("compile-bolt-bar"),runtimeBrakeOverlay:n("runtime-brake-overlay"),hiddenSealShutter:n("hidden-seal-shutter"),sealedCountText:n("sealed-count-text"),benchRightNote:n("bench-right-note")},Yt=new Map;function f(s,g){s&&Yt.get(s)!==g&&(Yt.set(s,g),s.textContent=g)}const Wt=new Map;function l(s,g,k){if(!s)return;const c=s.id+"|"+g;Wt.get(c)!==k&&(Wt.set(c,k),s.setAttribute(g,k))}const b=[413,497,581,665],Ot={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.4,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.1,loop:!1},public_mismatch_1:{duration:4,loop:!1},public_mismatch_2:{duration:4,loop:!1},hidden_fail:{duration:4.4,loop:!1},passed:{duration:5.4,loop:!1}};let Kt=!1,ft={passed:1,total:8};function S(s){const g=z((s- -2)/12,0,1);return r(-90,90,g)}function t(s,g){const c=(Ot[s]||Ot.demo_guide).duration,i=z(g,0,c);let U=.05,w="#635943",Y="#2c3a34",R="STANDBY",y="浮空城中央档案管理站 · 待命",rt=!1,W=0,P=0,vt="档案仓闭合 · 待开启",E="#4e5c56",V="文件未打开 · 待访问",h=-38,T="#2c3a34",G="待检状态",K="#8ee6cd",L="#635943",ut="#635943",j="--",st="已读: 0 / 3 个数据项";const H=["#25322d","#25322d","#25322d"];let yt=-390,I=0;const _=["#e8d29c","#f7f0de","#f7f0de","#f7f0de"],Ct=["#7c5d2d","#857452","#857452","#857452"];let ht=b[0],$=0,M="#2c3a34",N="#534a39",O=0,$t=0,bt=C("haloGreen"),Xt="#4f6159",Qt="#4f6159",Tt="#635943",X="待机归零",Z="#8ee6cd",ct=0,Ft="0",pt="#b9f6a1",Bt="#2c3a34",et="sum = 0 (等待读取输入)",Lt="input.txt: 3 2 5 -1 → stdout: 6",gt="#2a3832",kt=C("haloGreen"),it=0,nt="待检",Jt="#635943",wt="#635943",te="期望: 6",St="--",At="#182220",Gt="#2c3a34",Et="等待读取并汇总后输出到标准输出",Vt="#534a39",Ht=0,Rt="#4a5852",Pt="fp: IDLE (未接入)",Ut="读取完毕须关闭接口，保持原档案完好",_t="#635943",jt="#2a3832",qt=C("haloGreen"),mt=0,J="档案读取工位待检",tt="stdout 期望: 6 (缺文件时期望: NO)",Dt=0,Zt=b[0],It=222,Mt="3",zt="#edcc83",ee=0,oe=0,ne=0,re=0,ce=-36,ie=-286,le="STAGE III · stdout=6 · fclose 关闭访问接口";const Q=[0,0,0,0,0];if(s==="idle_fault"){const u=.5+.5*Math.sin(i/c*Math.PI*2);R="STANDBY",y="档案读取工位待检 · 等待从隔离目录读取 input.txt",w="#8a523e",Y=u>.5?"#fb9873":"#5a3428",G="待检 · 未通电",K="#fb9873",L="#945640",h=-35+Math.sin(i/c*Math.PI*2)*2.4,T=u>.5?"#fb9873":"#5a3428",gt="#4a332b",nt="待检",_t="#7d5342",jt="#fb9873",qt=C("haloRust"),mt=.22+.24*u,J="日志未读取 · 档案工位待修复",tt="需在隔离目录读取 input.txt 并输出总和",Q[2]=1.15+.25*u}else if(s==="demo_guide")if(G="教学示意 · 非实机追踪",K="#8ee6cd",L="#4c8a7a",R="DEMO GUIDE",w="#4c8a7a",Y="#8ee6cd",Kt){rt=!0,y="教学示意（缺文件边界）· fopen 返回 NULL → 输出 NO 并合法通过",Lt="边界示意: 缺 input.txt → stdout: NO (合法通过)",te="期望: NO",le="STAGE III · 缺文件合法分支 → stdout=NO";const u=x(a(.35,.7,i));if(P=r(0,-268,u),h=r(-38,12,x(a(.15,.55,i))),T=i>.35?"#edcc83":"#2c3a34",i<1.3)Pt="fp: 检测 input.txt ...",Rt="#edcc83",Ht=r(0,35,u),et="正在检查隔离工作目录中的 input.txt ...";else if(i<4.5)Pt="fp == NULL (档案不存在)",Rt="#edcc83",Ut="不调用 fscanf / fclose(NULL)，转入缺文件分支",Vt="#9d7948",Ht=r(35,0,x(a(1.3,1.9,i))),j="SKIP",st="未打开文件 · 跳过读取与累加",X="安全停机",Bt="#8ee6cd",et='if (fp == NULL) { printf("NO\\n"); return 0; }',M="#4e5c56",Q[1]=.85,Q[2]=.85;else{const B=m(a(6.2,7,i));P=r(-268,0,B),vt=B>.6?"空仓已闭合 · 合法处理":"档案仓开启",h=r(12,-16,B),T="#b9f6a1",j="SKIP",st="缺文件不参与累加 · 正常返回 0",X="安全停机",Bt="#b9f6a1",et="缺文件属合法边界，输出 NO 即通过！",Jt="#8ee6cd",wt="#b9f6a1",St="NO",At="#1b4d2e",Gt="#b9f6a1",Et="已向 stdout 输出 NO（合法边界通过，非运行失败）",Vt="#b9f6a1",Rt="#b9f6a1",Pt="fp == NULL · 无需 fclose",Ut="安全退出 return 0，未触发运行失败",gt="#b9f6a1",it=.65,nt="合法通过",_t="#b9f6a1",jt="#b9f6a1",mt=.65,J="缺文件分支教学完成（合法通过）",tt="stdout: NO · 教学示意，非实机轨迹",U=.14;for(let at=0;at<5;at++)Q[at]=1}}else{y="教学示意 · 打开 input.txt → 先读 n=3 → 依次读 2, 5, -1 → 输出 6 并关闭（非实机追踪）";const u=x(a(.1,.45,i)),B=x(a(.35,.6,i)),at=x(a(.55,1.35,i)),ot=m(a(7.1,7.9,i));if(h=i<7.1?r(-38,34,u):r(34,-22,ot),T=i<7.1?i>.35?"#8ee6cd":"#2c3a34":"#b9f6a1",P=i<7.1?r(0,-268,B):r(-268,0,ot),i>=7.6&&(vt="已关闭 · 原件完好"),yt=i<7.1?r(-390,0,at):r(0,-390,m(a(7,7.6,i))),I=i<7.1?at*320:320-m(a(7,7.6,i))*320,i>=.45&&i<7.15?(W=.42,E="#8ee6cd",V="已打开 (r) · 正在只读复制，原件保留",Rt="#8ee6cd",Pt='fp: OPEN ("input.txt", "r")',Ut="只读通道已开启，原档案不受损",Ht=r(0,90,B),Vt="#5d9988"):i>=7.15&&(W=.18,E="#b9f6a1",V="已关闭 · input.txt 原件完好未删",Rt="#b9f6a1",Pt="fp: CLOSED (fclose 已执行)",Ut="文件句柄已安全释放，原文件保持不变",Ht=r(90,0,ot),Vt="#b9f6a1"),i>=1.35&&i<2.55){ht=b[0],$=.72,M="#edcc83",_[0]="#f5dc93",Ct[0]="#edcc83",ut="#edcc83",Q[0]=1;const A=m(a(1.6,2.3,i));A>0&&A<1&&(Dt=1,Zt=r(b[0],450,A),It=r(222,134,A),Mt="n=3",zt="#edcc83"),i>=2.25&&(j="3",st="已读: 0 / 3（n 仅计次，不入总和）"),Bt="#edcc83",et="先读取数量 n = 3 · sum 仍为 0"}else if(i>=2.55&&i<3.85){j="3";const A=m(a(2.55,2.95,i));ht=r(b[0],b[1],A),$=A>.7?.72:.25,M="#b9f6a1",_[0]="#d8c89c",_[1]="#d7f5cb",Ct[1]="#5ca666",Q[0]=1,Q[1]=1;const D=m(a(2.95,3.35,i));D>0&&D<1&&(Dt=1,Zt=r(b[1],414,D),It=r(222,344,D),Mt="+2",zt="#b9f6a1");const lt=x(a(3.25,3.8,i));O=r(0,72,lt),ct=r(0,2,lt),Ft=lt>.5?"2":"0",$t=.45*Math.sin(lt*Math.PI),Xt="#b9f6a1",X="正向累加 +2",Tt="#b9f6a1",Z="#b9f6a1",N="#6aa876",H[0]="#b9f6a1",st="已读: 1 / 3（读取第 1 个整数: 2）",Bt="#b9f6a1",et="0 + 2 = 2（正向顺时针累加）"}else if(i>=3.85&&i<5.15){j="3",H[0]="#b9f6a1";const A=m(a(3.85,4.22,i));ht=r(b[1],b[2],A),$=A>.7?.72:.25,M="#b9f6a1",_[0]="#d8c89c",_[1]="#dce8d6",_[2]="#d7f5cb",Ct[2]="#5ca666",Q[0]=1,Q[1]=1,Q[2]=1;const D=m(a(4.22,4.62,i));D>0&&D<1&&(Dt=1,Zt=r(b[2],414,D),It=r(222,344,D),Mt="+5",zt="#b9f6a1");const lt=x(a(4.52,5.1,i));O=r(72,252,lt),ct=r(2,7,lt),Ft=lt>.5?"7":"2",$t=.52*Math.sin(lt*Math.PI),Xt="#b9f6a1",X="正向累加 +5",Tt="#b9f6a1",Z="#b9f6a1",N="#6aa876",H[1]="#b9f6a1",st="已读: 2 / 3（读取第 2 个整数: 5）",Bt="#b9f6a1",et="2 + 5 = 7（正向顺时针累加）"}else if(i>=5.15&&i<6.45){j="3",H[0]="#b9f6a1",H[1]="#b9f6a1";const A=m(a(5.15,5.52,i));ht=r(b[2],b[3],A),$=A>.7?.72:.25,M="#fb9873",_[0]="#d8c89c",_[1]="#dce8d6",_[2]="#dce8d6",_[3]="#fad8cc",Ct[3]="#fb9873",Q[0]=1,Q[1]=1,Q[2]=1,Q[3]=1;const D=m(a(5.52,5.9,i));D>0&&D<1&&(Dt=1,Zt=r(b[3],414,D),It=r(222,344,D),Mt="-1",zt="#fb9873");const lt=x(a(5.82,6.4,i));O=r(252,204,lt),ct=r(7,6,lt),Ft=lt>.5?"6":"7",bt=C("haloRust"),$t=.58*Math.sin(lt*Math.PI),Qt="#fb9873",X="负数反向 -1",Tt="#fb9873",Z="#fb9873",N="#b86b51",pt="#edcc83",H[2]="#fb9873",st="已读: 3 / 3（读取负数 -1 · 反向回退）",Bt="#fb9873",et="7 + (-1) = 6（负数驱动机构反向回转）"}else if(i>=6.45){j="3",H[0]="#b9f6a1",H[1]="#b9f6a1",H[2]="#b9f6a1",ht=b[3],M="#b9f6a1",O=204,ct=6,Ft="6",pt="#b9f6a1",X="求和完成",Tt="#b9f6a1",Z="#b9f6a1",N="#79b583",st="已读: 3 / 3（读取完成）",Bt="#b9f6a1",et="sum = 6 → 送入 stdout 并关闭 input.txt";const A=x(a(6.45,7.05,i));if(Jt="#b9f6a1",A>.35&&(wt="#b9f6a1",St="6",At="#1b4d2e",Gt="#b9f6a1",Et="已输出总和 6 · 等待关闭文件句柄"),i>=7.35){Et="stdout 输出 6 · input.txt 已关闭且原件完好",gt="#b9f6a1",it=.65,nt="样例一致",_t="#b9f6a1",jt="#b9f6a1",mt=.62,J="教学演示完成（原档案完好未删）",tt="stdout: 6 · 教学示意，非实机轨迹",U=.14;for(let D=0;D<5;D++)Q[D]=1}else for(let D=0;D<4;D++)Q[D]=1}}else if(s==="compile_error"){const u=x(a(0,.55,i));R="COMPILE ERR",y="编译失败 · 档案管理站冷态拒签，未进入运行",w="#fb9873",Y="#fb9873",G="冷态锁止 · 拒绝通电",K="#fb9873",L="#fb9873",P=0,vt="冷态锁闭 · 未打开",h=-38,T="#fb9873",re=z(a(.05,.32,i),0,1),ce=r(-36,0,u),gt="#fb9873",kt=C("haloRust"),it=.45*u,nt="未运行",St="--",wt="#945640",Gt="#fb9873",Et="编译未通过 · 未访问 input.txt，无 stdout",_t="#fb9873",jt="#fb9873",qt=C("haloRust"),mt=.5*u,J="编译拒签 · 请先修复语法错误",tt="1.15s 冷态锁定 · 未触发任何文件操作"}else if(s==="runtime_error"){R="RUNTIME ERR",y="运行中断 · 纸带读取机构中途抱闸（未归因具体错误）",w="#fb9873",Y="#fb9873",G="机械抱闸 · 中途中断",K="#fb9873",L="#fb9873";const u=x(a(.1,.45,i)),B=x(a(.35,1.05,i));P=r(0,-268,u),yt=r(-390,-140,B),I=B*140,h=r(-38,22,u),T=i<1.35?"#edcc83":"#fb9873";const at=x(a(.85,1.45,i));if(ht=r(b[0],538,at),j=i>1.05?"3":"--",i>=1.45){const ot=i-1.45;ht=538+Math.exp(-ot*7)*Math.sin(ot*42)*4,ee=1,oe=ot<.45?z(1-ot/.45,0,1):0,ne=x(a(1.6,2.05,i)),M="#fb9873",E="#fb9873",V="读取中断 · 异常终止",Rt="#fb9873",Pt="fp: ABORTED (进程异常中止)",Ut="程序在中途非正常退出",Ht=55,gt="#fb9873",kt=C("haloRust"),it=.55,nt="中断",St="ERR",At="#9c2f14",wt="#fb9873",Gt="#fb9873",Et="运行中途异常终止，未完成有效输出",_t="#fb9873",jt="#fb9873",qt=C("haloRust"),mt=.55,J="运行失败 · 机械抱闸已触发",tt="未断定具体原因，请检查返回码与文件读写"}else M="#edcc83",$=.45,E="#edcc83",V="已打开 · 正在读取...",Rt="#edcc83",Pt="fp: OPEN (读取中...)",Ht=r(0,90,u)}else if(s==="public_mismatch_1"||s==="public_mismatch_2"){const u=s==="public_mismatch_1",B=u?"9":"7",at=u?9:7;R=u?"MISMATCH A":"MISMATCH B",y="公开样例差异（离线模拟预览）· 期望 6，实际输出 "+B+"（不臆断源码原因）",w="#fb9873",Y="#fb9873",G="公开差异 · 离线模拟",K="#fb9873",L="#fb9873";const ot=x(a(.1,.4,i)),A=m(a(2.4,3,i));P=i<2.4?r(0,-268,ot):r(-268,0,A),vt=A>.6?"档案仓已闭合":"档案仓开启",yt=i<2.3?r(-390,0,x(a(.3,.9,i))):r(0,-390,m(a(2.3,2.85,i))),h=i<2.4?r(-38,28,ot):r(28,-22,A),T="#fb9873";const D=m(a(.9,2.1,i));ht=r(b[0],b[3],D),O=r(0,at*32,D),ct=r(0,at,D),Ft=i>=1.95?B:"--",pt="#fb9873",j=i>=1?"3":"--",X="结果偏离",Tt="#fb9873",Z="#fb9873",N="#b86b51",Bt="#fb9873",et="模拟输出 "+B+" ≠ 期望 6（不虚构具体错误原因）",Ht=i<2.4?r(0,90,ot):r(90,0,A),Rt="#edcc83",Pt=i<2.7?"fp: OPEN":"fp: CLOSED",Ut="程序已正常结束，但输出值与公开样例不符",i>=2&&(Jt="#fb9873",wt="#fb9873",St=B,At="#9c2f14",Gt="#fb9873",Et="实际输出: "+B+"  |  期望输出: 6（离线模拟）",gt="#fb9873",kt=C("haloRust"),it=.6,nt="不匹配",_t="#fb9873",jt="#fb9873",qt=C("haloRust"),mt=.6,J="公开样例未通过 · 实际 "+B+" ≠ 期望 6",tt="请核对读取范围、符号处理与累加逻辑")}else if(s==="hidden_fail"){R="HIDDEN FAIL",y="公开首例通过 · 隐藏测例未全部通过（密封隔板已降下）",w="#edcc83",Y="#edcc83",G="隐藏测例 · 密封告警",K="#edcc83",L="#9d7948",le="STAGE III · 隐藏测例区已完全密封";const u=x(a(.1,1.3,i));P=i<1.5?r(0,-268,x(a(.05,.35,i))):r(-268,0,m(a(1.5,2,i))),vt=i>=1.85?"公开首例已验 · 仓门闭合":"档案仓开启",yt=i<1.45?r(-390,0,x(a(.15,.65,i))):r(0,-390,m(a(1.45,1.9,i))),ht=r(b[0],b[3],u),j="3",H[0]="#b9f6a1",H[1]="#b9f6a1",H[2]="#b9f6a1",O=204*u,ct=6*u,Ft=i>=1.1?"6":"--",Bt="#b9f6a1",et="公开首例 public-01 输出 6 一致 · 隐藏区已密封",h=-18,T="#b9f6a1",gt="#b9f6a1",kt=C("haloGreen"),it=.72,nt="已通过",Q[0]=1,Q[1]=1;const B=x(a(1.4,2.35,i));ie=r(-286,0,B)}else if(s==="passed"){R="PASSED",y="验收通过 · 公开与隐藏测例全部一致，中央档案读取工位恢复运行",w="#b9f6a1",Y="#b9f6a1",G="正式验收通过",K="#b9f6a1",L="#b9f6a1";const u=x(a(.08,.35,i)),B=m(a(3.15,3.8,i));P=i<3.15?r(0,-268,u):r(-268,0,B),vt=B>.6?"已关闭 · 原档案完好":"档案仓开启",yt=i<3.05?r(-390,0,x(a(.25,.85,i))):r(0,-390,m(a(3.05,3.6,i))),I=i<3.05?x(a(.25,.85,i))*320:320*(1-m(a(3.05,3.6,i))),h=i<3.15?r(-38,34,u):r(34,-18,B),T="#b9f6a1",W=i<3.15?.5:.24,E="#b9f6a1",V=i<3.4?"已打开 (r) · 验收读取中":"已关闭 · 原件完整无损";const at=m(a(1,2.75,i));if(ht=r(b[0],b[3],at),$=i>=.9&&i<2.9?.62:0,M="#b9f6a1",j=i>=1.15?"3":"--",ut="#79b583",i>=1.5&&(H[0]="#b9f6a1"),i>=1.95&&(H[1]="#b9f6a1"),i>=2.45&&(H[2]="#b9f6a1"),st=i>=2.45?"已读: 3 / 3（全部校验完成）":"正在核验公开样例读数...",i<2.2)O=r(0,252,m(a(1.2,2.2,i))),ct=r(0,7,m(a(1.2,2.2,i)));else{const A=x(a(2.2,2.75,i));O=r(252,204,A),ct=r(7,6,A)}if(Ft=i>=2.55?"6":i>=1.95?"7":i>=1.45?"2":"0",N="#79b583",X=i>=2.75?"校验通过":"核算中",Tt="#b9f6a1",Z="#b9f6a1",Bt="#b9f6a1",et="公开结果 sum = 6 一致 · 全部测例通过",Jt=x(a(2.75,3.6,i))>.2?"#b9f6a1":"#635943",Ht=i<3.15?r(0,90,u):r(90,0,B),i>=3.45?(Rt="#b9f6a1",Pt="fp: CLOSED (安全归档)",Ut="文件访问接口已关闭，隔离目录完好",Vt="#b9f6a1"):(Rt="#8ee6cd",Pt='fp: OPEN ("input.txt", "r")',Vt="#5d9988"),i>=2.9){wt="#b9f6a1",St="6",At="#1b4d2e",Gt="#b9f6a1",Et="标准输出 6 验收一致 · 含隐藏边界全部通过",gt="#b9f6a1",it=.78,nt="已通过",_t="#b9f6a1",jt="#b9f6a1",mt=.78,J="日志读取工位修复完成 · 验收通过",tt="8 / 8 全部通过（含缺文件 / n=0 / 负数边界）",U=r(.06,.22,x(a(3.2,4.4,i)));for(let A=0;A<5;A++)Q[A]=x(a(3.1+A*.16,3.55+A*.16,i))}}l(e.hallAmbientBeam,"opacity",U.toFixed(3)),l(e.topStatusBg,"stroke",w),l(e.topLedL,"fill",Y),l(e.topLedR,"fill",Y),f(e.topTag,R),f(e.topBannerText,y);for(let u=0;u<5;u++){const B=Q[u];B>1.05?(l(e.alamps[u],"fill","#fb9873"),l(e.alampGlows[u],"fill",C("haloRust")),l(e.alampGlows[u],"opacity",z((B-1)*.9,0,.5).toFixed(3))):B>.05?(l(e.alamps[u],"fill","#b9f6a1"),l(e.alampGlows[u],"fill",C("haloGreen")),l(e.alampGlows[u],"opacity",(B*.62).toFixed(3))):(l(e.alamps[u],"fill","#2c3a34"),l(e.alampGlows[u],"opacity","0"))}l(e.filePresentGroup,"opacity",rt?"0":"1"),l(e.fileMissingGroup,"opacity",rt?"1":"0"),l(e.fileGlowHalo,"opacity",W.toFixed(3)),l(e.fileStateLed,"fill",E),f(e.fileStateText,V),l(e.cabinetDoor,"transform","translate("+P.toFixed(2)+",0)"),f(e.doorStatusLabel,vt),l(e.fileRelayLever,"transform","rotate("+h.toFixed(2)+")"),l(e.fileRelayLed,"fill",T),l(e.centerModeBg,"stroke",L),l(e.centerModeText,"fill",K),f(e.centerModeText,G),l(e.countBoxBg,"stroke",ut),f(e.countNVal,j),f(e.countProgressText,st);for(let u=0;u<3;u++)l(e.pips[u],"fill",H[u]);l(e.tapeRollerL,"transform","translate(352,222) rotate("+I.toFixed(1)+")"),l(e.tapeRollerR,"transform","translate(726,222) rotate("+I.toFixed(1)+")"),l(e.paperTape,"transform","translate("+yt.toFixed(2)+",0)");for(let u=0;u<4;u++)l(e.cellBgs[u],"fill",_[u]),l(e.cellBgs[u],"stroke",Ct[u]);l(e.readHead,"transform","translate("+ht.toFixed(2)+",181)"),l(e.scanBeam,"opacity",$.toFixed(3)),l(e.headLed,"fill",M),l(e.accumBg,"stroke",N),l(e.accumWheel,"transform","rotate("+O.toFixed(2)+")"),l(e.accumWheelHalo,"fill",bt),l(e.accumWheelHalo,"opacity",$t.toFixed(3)),l(e.dirFwdTag,"fill",Xt),l(e.dirRevTag,"fill",Qt),l(e.accumDirPill,"stroke",Tt),l(e.accumDirText,"fill",Z),f(e.accumDirText,X),l(e.sumDrumVal,"fill",pt),f(e.sumDrumVal,Ft),l(e.sumNeedle,"transform","rotate("+S(ct).toFixed(2)+")"),l(e.accumStepLed,"fill",Bt),f(e.accumStepText,et),f(e.pubIoLine,Lt),l(e.pubLamp,"fill",gt),l(e.pubLampHalo,"fill",kt),l(e.pubLampHalo,"opacity",it.toFixed(3)),f(e.pubLampLabel,nt),l(e.busOutLine,"stroke",Jt),l(e.stdoutFrame,"stroke",wt),f(e.stdoutExpectTag,te),l(e.stdoutValue,"fill",At),f(e.stdoutValue,St),l(e.stdoutLed,"fill",Gt),f(e.stdoutSub,Et),l(e.fcloseBg,"stroke",Vt),l(e.fpValveWheel,"transform","rotate("+Ht.toFixed(2)+")"),l(e.fpPortLed,"fill",Rt),f(e.fpPortTitle,Pt),f(e.fpPortSub,Ut),l(e.acceptCardBg,"stroke",_t),l(e.acceptLed,"fill",jt),l(e.acceptHalo,"fill",qt),l(e.acceptHalo,"opacity",mt.toFixed(3)),f(e.acceptTitle,J),f(e.acceptLine1,tt),l(e.dataCapsule,"opacity",Dt.toFixed(3)),l(e.dataCapsule,"transform","translate("+Zt.toFixed(2)+","+It.toFixed(2)+")"),f(e.capsuleText,Mt),l(e.capsuleText,"fill",zt),l(e.capsuleHalo,"fill",C(zt==="#fb9873"?"haloRust":"haloGold")),l(e.readerBrake,"opacity",ee.toFixed(3)),l(e.brakeSparks,"opacity",oe.toFixed(3)),l(e.runtimeBrakeOverlay,"opacity",ne.toFixed(3)),l(e.compileLockOverlay,"opacity",re.toFixed(3)),l(e.compileBoltBar,"transform","translate(0,"+ce.toFixed(2)+")"),l(e.hiddenSealShutter,"transform","translate(0,"+ie.toFixed(2)+")"),f(e.sealedCountText,String(ft.passed)+" / "+String(ft.total)),f(e.benchRightNote,le)}function o(s){return s==="sample_pass"?"passed":Ot[s]?s:"idle_fault"}return{duration(s){const g=o(s);return Ot[g]?.duration??2.6},draw(s,g,k,c){const i=o(k.state);if(Kt=i==="demo_guide"&&c==="missing",ft={levelId:"E-A8-01",passed:k.passed??1,total:k.total??8},t(i,s),(i==="public_mismatch_1"||i==="public_mismatch_2")&&k.publicOutput){const U=(k.publicOutput.actual||"").trim()||"（空）";f(e.topBannerText,"公开样例实测差异 · 期望 6，实际输出 "+U),f(e.stdoutValue,U.slice(0,6))}}}}function Ce({get:Nt,paint:C}){const z=()=>({style:{},textContent:"",setAttribute(){},removeAttribute(){},getAttribute(){return null},querySelector(){return null}}),r=t=>Nt(t)??z();var a={public_sample:{id:"public_sample",label:"公开样例 (4)",values:[2,6,1,6],n:4,expected:6,wrongContent:"2",wrongDesc:"模拟差异：result.txt 内容为 2，与预期最大值 6 不一致（预览模拟状态，以正式契约为准）。"},all_negative:{id:"all_negative",label:"全负数边界 (4)",values:[-7,-3,-9,-3],n:4,expected:-3,wrongContent:"0",wrongDesc:"模拟差异：result.txt 内容为 0（如最大值误初始化为 0 可能导致此类差异；预览模拟状态）。"},single_item:{id:"single_item",label:"单元素边界 (1)",values:[42,null,null,null],n:1,expected:42,wrongContent:"0",wrongDesc:"模拟差异：单元素场景下 result.txt 内容与预期 42 不一致（预览模拟状态）。"},dup_max:{id:"dup_max",label:"重复最大值 (4)",values:[5,9,9,4],n:4,expected:9,wrongContent:"5",wrongDesc:"模拟差异：result.txt 内容与预期最大值 9 不一致（预览模拟状态）。"}},x={idle_fault:3e3,demo_guide:7400,compile_error:1150,runtime_error:2600,public_mismatch_1:3600,public_mismatch_2:3600,hidden_fail:3e3,passed:3400};function m(t,o,s){return t<o?o:t>s?s:t}function n(t,o,s){return t+(o-t)*s}function e(t){return t=m(t,0,1),1-Math.pow(1-t,3)}function Yt(t){t=m(t,0,1);var o=1.35,s=o+1;return 1+s*Math.pow(t-1,3)+o*Math.pow(t-1,2)}function f(t,o,s){return s<=o?t>=s?1:0:m((t-o)/(s-o),0,1)}function Wt(){var t=[0,1,2,3].map(function(o){var s=r("stdinUnit"+o);return{root:s,box:s.querySelector(".unit-box"),val:r("stdinVal"+o),tag:r("stdinTag"+o),baseY:142+o*52}});return{stageContainer:r("stageContainer"),simModeDot:r("simModeDot"),simModeText:r("simModeText"),headerLamp:r("headerLamp"),headerTitle:r("headerTitle"),headerSub:r("headerSub"),headerDataKind:r("headerDataKind"),headerLockPill:r("headerLockPill"),headerLockText:r("headerLockText"),stdinCountText:r("stdinCountText"),units:t,scanPointer:r("scanPointer"),stdoutLamp:r("stdoutLamp"),stdoutStatusText:r("stdoutStatusText"),curScanVal:r("curScanVal"),curScanIdx:r("curScanIdx"),compareArm:r("compareArm"),compareOpText:r("compareOpText"),compareVerdict:r("compareVerdict"),maxSlotFrame:r("maxSlotFrame"),maxValText:r("maxValText"),maxTrailText:r("maxTrailText"),typesetSpokes:r("typesetSpokes"),typesetChar:r("typesetChar"),typesetStatus:r("typesetStatus"),spoolSpokes:r("spoolSpokes"),pressPaperVal:r("pressPaperVal"),pressPaperLF:r("pressPaperLF"),brassPrintDrum:r("brassPrintDrum"),drumStampText:r("drumStampText"),ratchetTeeth:r("ratchetTeeth"),ratchetLabel:r("ratchetLabel"),fileWriteArrow:r("fileWriteArrow"),fileOpenLamp:r("fileOpenLamp"),fileHandleTag:r("fileHandleTag"),archivePaperCard:r("archivePaperCard"),paperLine1Text:r("paperLine1Text"),paperLfHint:r("paperLfHint"),paperLine2Cursor:r("paperLine2Cursor"),paperEofTag:r("paperEofTag"),fileMissingNotice:r("fileMissingNotice"),verifyExpectTag:r("verifyExpectTag"),verifyLamp:r("verifyLamp"),verifyText:r("verifyText"),archiveStatusText:r("archiveStatusText"),claspLeft:r("claspLeft"),claspRight:r("claspRight"),claspLed:r("claspLed"),runtimeBrakeLayer:r("runtimeBrakeLayer"),compileLockLayer:r("compileLockLayer"),publicPassBadge:r("publicPassBadge"),hiddenSealBulkhead:r("hiddenSealBulkhead"),hiddenRatioText:r("hiddenRatioText"),phaseTag:r("phaseTag"),captionText:r("captionText"),progressFill:r("progressFill")}}function l(t,o,s,g){t.headerLockText.textContent=s,t.headerLockText.setAttribute("fill",g),t.headerLockPill.setAttribute("stroke",g),t.headerLockPill.setAttribute("fill",o?"#241d1a":"#1c3125")}function b(t,o,s){var g=m(o,0,1),k=n(-40,-28,g),c=n(12,0,g);t.claspLeft.setAttribute("x",k.toFixed(1)),t.claspRight.setAttribute("x",c.toFixed(1)),t.claspLed.setAttribute("fill",s),s==="#b9f6a1"?t.claspLed.setAttribute("filter",C("glowGreen")):s==="#fb9873"?t.claspLed.setAttribute("filter",C("glowRust")):t.claspLed.removeAttribute("filter")}function Ot(t,o){for(var s=t[0],g=[s],k=1;k<=o;k++)t[k]!==null&&t[k]>s&&(s=t[k]),t[k]!==null&&g.push(s);return{max:s,trail:g.join("→")}}function Kt(t,o,s,g,k,c){var i=a[g]||a.public_sample,U=x[s]||7400,w=m(o,0,U),Y=U>0?w/U:1;t.stdinCountText.textContent=String(i.n),t.verifyExpectTag.textContent="EXPECT: "+i.expected+" + LF",t.progressFill.setAttribute("width",(Y*180).toFixed(1)),t.runtimeBrakeLayer.setAttribute("opacity","0"),t.compileLockLayer.setAttribute("opacity","0"),t.publicPassBadge.setAttribute("opacity","0"),t.hiddenSealBulkhead.setAttribute("opacity","0"),t.fileMissingNotice.setAttribute("opacity","0"),t.scanPointer.setAttribute("opacity","0"),t.pressPaperVal.setAttribute("opacity","0"),t.pressPaperLF.setAttribute("opacity","0"),t.paperLfHint.setAttribute("opacity","0"),t.paperLine2Cursor.setAttribute("opacity","0"),t.paperEofTag.setAttribute("opacity","0"),t.fileWriteArrow.setAttribute("opacity","0.2"),t.brassPrintDrum.setAttribute("transform","translate(278, 66)"),t.compareArm.setAttribute("transform","rotate(0)"),t.typesetSpokes.setAttribute("transform","rotate(0)"),t.spoolSpokes.setAttribute("transform","rotate(0)"),t.ratchetTeeth.setAttribute("transform","rotate(0)"),t.archivePaperCard.setAttribute("transform","translate(838, 258)"),t.paperLine1Text.textContent=String(i.expected),t.paperLine1Text.setAttribute("fill","#182220"),t.stdoutLamp.setAttribute("fill","#3a4540"),t.stdoutLamp.removeAttribute("filter"),t.stdoutStatusText.textContent="静默 · 结果须写入右侧 result.txt",t.stdoutStatusText.setAttribute("fill","#7c877c");for(var R=0;R<4;R++){var y=i.values[R],rt=t.units[R];rt.val.textContent=y===null?"--":String(y),rt.root.setAttribute("transform","translate(30, "+rt.baseY+")"),rt.root.setAttribute("opacity",y===null?"0.28":"1"),rt.box.setAttribute("stroke","#635943"),rt.tag.textContent=y===null?"未启用":"待扫描",rt.tag.setAttribute("fill",y===null?"#635943":"#8ee6cd")}if(s==="demo_guide"?(t.simModeDot.style.background="#8ee6cd",t.simModeText.textContent="教学示意模式 · 模拟样例数据（非玩家程序真实执行追踪）",t.headerDataKind.textContent="TEACHING DEMO · "+i.label):(t.simModeDot.style.background="#edcc83",t.simModeText.textContent="状态预览模拟 · 判题态可视化演示（非实时判题报告）",t.headerDataKind.textContent="STATE PREVIEW · "+s.toUpperCase()),s==="demo_guide"){if(t.headerLamp.setAttribute("fill","#8ee6cd"),t.headerTitle.textContent="教学示意 · 最大值检测与巡检报告印制",t.headerSub.textContent="逐元素检测与印制过程仅为教学示意，非玩家程序真实追踪",w<1100){l(t,!0,"接收输入","#edcc83");for(var W=0;W<4;W++)if(i.values[W]!==null){var P=Yt(f(w,W*170,W*170+480));t.units[W].root.setAttribute("transform","translate("+n(-220,30,P).toFixed(1)+", "+t.units[W].baseY+")")}t.curScanVal.textContent="--",t.curScanIdx.textContent="stdin",t.maxValText.textContent="--",t.maxTrailText.textContent="轨迹: --",t.compareOpText.textContent=">?",t.compareVerdict.textContent="等待首元素初始化",t.typesetChar.textContent="--",t.typesetStatus.textContent="待排字锁定",t.drumStampText.textContent="IDLE",t.fileOpenLamp.setAttribute("fill","#edcc83"),t.fileHandleTag.textContent="HANDLE: READY",t.verifyLamp.setAttribute("fill","#3a4540"),t.verifyText.textContent="等待数据扫描完成",t.archiveStatusText.textContent="归档锁栓待命",b(t,0,"#3a4540"),t.phaseTag.textContent="阶段 1 · 输入",t.captionText.textContent="接收标准输入："+i.n+" 个巡检数据单元依次进入左侧 stdin 接收站。";return}if(w<3900){l(t,!0,"最大值检测","#edcc83");for(var vt=2800/i.n,E=Math.min(i.n-1,Math.floor((w-1100)/vt)),V=m((w-1100-E*vt)/vt,0,1),h=i.values[E],T=E===0?null:Ot(i.values,E-1),G=Ot(i.values,E),K=E===0||h>T.max,L=0;L<i.n;L++)L<E?(t.units[L].box.setAttribute("stroke","#635943"),t.units[L].tag.textContent="已扫描",t.units[L].tag.setAttribute("fill","#b7ae98")):L===E&&(t.units[L].box.setAttribute("stroke","#edcc83"),t.units[L].tag.textContent=L===0?"初始候选":K?"更新最大":"保持候选",t.units[L].tag.setAttribute("fill",K?"#b9f6a1":"#edcc83"));var ut=E===0?t.units[0].baseY+22:t.units[E-1].baseY+22,j=t.units[E].baseY+22,st=n(ut,j,e(m(V/.3,0,1)));t.scanPointer.setAttribute("opacity","1"),t.scanPointer.setAttribute("transform","translate(296, "+st.toFixed(1)+")"),t.curScanVal.textContent=String(h),t.curScanIdx.textContent="a["+E+"]";var H=0;if(V>.25&&V<.85&&(H=K?-10:8),t.compareArm.setAttribute("transform","rotate("+H+")"),E===0)t.compareOpText.textContent="INIT",t.compareVerdict.textContent="首元素入槽（禁止初始化为0）",t.maxValText.textContent=V>.35?String(h):"--",t.maxTrailText.textContent="轨迹: "+(V>.35?String(h):"--");else{var yt=V>.45;t.compareOpText.textContent=h>T.max?">":h===T.max?"=":"<",t.compareVerdict.textContent=h>T.max?h+" > "+T.max+"，更新候选最大值":h+" ≤ "+T.max+"，保持候选 "+T.max,t.maxValText.textContent=String(yt?G.max:T.max),t.maxTrailText.textContent="轨迹: "+(yt?G.trail:T.trail)}t.typesetChar.textContent="--",t.typesetStatus.textContent="等待检测完成",t.drumStampText.textContent="READY",t.fileOpenLamp.setAttribute("fill","#edcc83"),t.fileHandleTag.textContent="HANDLE: READY",t.verifyLamp.setAttribute("fill","#3a4540"),t.verifyText.textContent="检测最大值中...",b(t,0,"#3a4540"),t.phaseTag.textContent="阶段 2 · 检测",t.captionText.textContent=E===0?"最大值检测：以首元素 a[0]="+h+" 作为初始候选（绝不误初始化为 0）。":"最大值检测：扫描 a["+E+"]="+h+"，候选最大值轨迹："+G.trail+"。";return}for(var I=Ot(i.values,i.n-1),_=0;_<i.n;_++)t.units[_].tag.textContent="已扫描",t.units[_].tag.setAttribute("fill","#b7ae98");if(t.curScanVal.textContent=String(i.values[i.n-1]),t.curScanIdx.textContent="DONE",t.maxValText.textContent=String(I.max),t.maxTrailText.textContent="轨迹: "+I.trail,t.compareOpText.textContent="MAX",t.compareVerdict.textContent="最终最大值锁定为 "+I.max,w<4900){var Ct=f(w,3900,4900),ht=Yt(Ct)*180;t.typesetSpokes.setAttribute("transform","rotate("+ht.toFixed(1)+")"),t.typesetChar.textContent=Ct>.35?String(I.max):"--",t.typesetStatus.textContent=Ct>.65?"活字已锁定："+I.max:"黄铜排字轮旋定位...",t.drumStampText.textContent=Ct>.7?String(I.max):"LOAD",t.fileOpenLamp.setAttribute("fill","#8ee6cd"),t.fileOpenLamp.setAttribute("filter",C("glowGreen")),t.fileHandleTag.textContent='fopen("result.txt","w")',t.verifyLamp.setAttribute("fill","#edcc83"),t.verifyText.textContent="文件已打开，准备写入报告",t.archiveStatusText.textContent="文件处于写入开启态",b(t,0,"#8ee6cd"),l(t,!0,"排字开启","#8ee6cd"),t.phaseTag.textContent="阶段 3 · 排字",t.captionText.textContent="报告排字：最终最大值 "+I.max+" 送入黄铜排字轮并打开虚拟文件 result.txt。";return}if(w<6300){var $=f(w,4900,6300);t.typesetChar.textContent=String(I.max),t.typesetStatus.textContent="排字锁定",t.drumStampText.textContent=String(I.max),t.spoolSpokes.setAttribute("transform","rotate("+($*320).toFixed(1)+")");var M=0;if($>.08&&$<.42){var N=($-.08)/.34;M=Math.sin(N*Math.PI)*10}t.brassPrintDrum.setAttribute("transform","translate(278, "+(66+M).toFixed(1)+")"),t.pressPaperVal.textContent=String(I.max),t.pressPaperVal.setAttribute("opacity",$>.25?"1":"0");var O=f($,.48,.82);t.ratchetTeeth.setAttribute("transform","rotate("+(e(O)*90).toFixed(1)+")"),t.pressPaperLF.setAttribute("opacity",O>.2?"1":"0"),t.ratchetLabel.textContent=O>.15?"执行换行进纸":"换行棘轮",t.fileWriteArrow.setAttribute("opacity","0.95"),t.fileOpenLamp.setAttribute("fill","#8ee6cd"),t.fileHandleTag.textContent='fprintf(fp, "%d\\n")';var $t=e(f($,.35,.95));t.archivePaperCard.setAttribute("transform","translate(838, "+n(258,144,$t).toFixed(1)+")"),t.paperLine1Text.textContent=String(I.max),t.paperLfHint.setAttribute("opacity",O>.45?"1":"0"),t.paperLine2Cursor.setAttribute("opacity",O>.65?"1":"0"),t.paperEofTag.setAttribute("opacity",O>.75?"1":"0"),t.verifyLamp.setAttribute("fill","#8ee6cd"),t.verifyText.textContent="正在写入 result.txt（非 stdout）",t.archiveStatusText.textContent="等待写入完成后关闭句柄",b(t,.15,"#8ee6cd"),l(t,!0,"写入文件中","#8ee6cd"),t.phaseTag.textContent="阶段 4 · 写入",t.captionText.textContent="文件写入：印制滚筒压印 "+I.max+"，换行棘轮推进一行（真实换行符），结果写入 result.txt 而非控制台。";return}var bt=e(f(w,6300,7400));t.typesetChar.textContent=String(I.max),t.typesetStatus.textContent="印制完成",t.drumStampText.textContent=String(I.max),t.pressPaperVal.textContent=String(I.max),t.pressPaperVal.setAttribute("opacity","1"),t.pressPaperLF.setAttribute("opacity","1"),t.ratchetTeeth.setAttribute("transform","rotate(90)"),t.archivePaperCard.setAttribute("transform","translate(838, 144)"),t.paperLfHint.setAttribute("opacity","1"),t.paperLine2Cursor.setAttribute("opacity","1"),t.paperEofTag.setAttribute("opacity","1"),t.fileOpenLamp.setAttribute("fill","#b9f6a1"),t.fileHandleTag.textContent=bt>.45?"fclose(fp) · CLOSED":"FLUSHING BUFFER",b(t,bt,bt>.55?"#b9f6a1":"#edcc83"),t.verifyLamp.setAttribute("fill","#b9f6a1"),t.verifyLamp.setAttribute("filter",C("glowGreen")),t.verifyText.textContent="验收通过：result.txt 内容正确",t.verifyText.setAttribute("fill","#b9f6a1"),t.archiveStatusText.textContent="已关闭句柄并完成归档",l(t,!1,"恢复运行","#b9f6a1"),t.phaseTag.textContent="阶段 5 · 归档",t.captionText.textContent="归档验收：执行 fclose 关闭 result.txt 并确认内容「"+I.max+" + 换行」，巡检报告印制工坊恢复运行。";return}if(s==="idle_fault"){t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="停机待检 · 巡检报告印制设备停机",t.headerSub.textContent="尚未生成有效巡检报告文件 result.txt，等待程序接入",l(t,!0,"设备停机","#fb9873"),t.curScanVal.textContent="--",t.curScanIdx.textContent="OFFLINE",t.maxValText.textContent="--",t.maxTrailText.textContent="设备离线",t.compareOpText.textContent="--",t.compareVerdict.textContent="印制工坊停机中",t.typesetChar.textContent="--",t.typesetStatus.textContent="离线锁定",t.drumStampText.textContent="STOP",t.fileOpenLamp.setAttribute("fill","#fb9873"),t.fileHandleTag.textContent="HANDLE: NONE",t.verifyLamp.setAttribute("fill","#fb9873"),t.verifyText.textContent="报告文件尚未生成",t.verifyText.setAttribute("fill","#fb9873"),t.archiveStatusText.textContent="归档仓空置",b(t,0,"#fb9873"),t.phaseTag.textContent="设备停机",t.captionText.textContent="中央巡检报告印制工坊处于停机状态：尚未读取输入并写入 result.txt。";return}if(s==="compile_error"){var Xt=f(w,0,1150),Qt=Xt<.35?Math.sin(Xt*Math.PI*10)*(1-Xt/.35)*4:0;t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="编译错误 · 冷态拒签",t.headerSub.textContent="源码未通过编译校验，印制机构保持冷态锁定不启动",l(t,!0,"编译拒签","#fb9873"),t.curScanVal.textContent="ERR",t.curScanIdx.textContent="LOCKED",t.maxValText.textContent="--",t.maxTrailText.textContent="未执行",t.typesetChar.textContent="--",t.drumStampText.textContent="LOCK",t.fileOpenLamp.setAttribute("fill","#fb9873"),t.fileHandleTag.textContent="COMPILE ERR",t.verifyLamp.setAttribute("fill","#fb9873"),t.verifyText.textContent="冷态拒签 · 未启动文件写入",t.verifyText.setAttribute("fill","#fb9873"),t.archiveStatusText.textContent="锁栓保持锁定",b(t,0,"#fb9873"),t.compileLockLayer.setAttribute("opacity",m(e(Xt/.45),0,1).toFixed(3)),t.compileLockLayer.setAttribute("transform","translate("+Qt.toFixed(2)+", 0)"),t.phaseTag.textContent="编译拒签",t.captionText.textContent="冷态拒签（1.15s）：源码存在编译错误，印制工坊未启动任何扫描或文件操作。";return}if(s==="runtime_error"){var Tt=1300,X=e(f(w,0,Tt)),Z=w>=Tt,ct=f(w,Tt,1750);t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="运行异常 · 印制机械中途抱闸",t.headerSub.textContent="运行过程中断触发紧急抱闸（不虚构具体错误原因或位置）",l(t,!0,"紧急抱闸","#fb9873"),t.scanPointer.setAttribute("opacity","1"),t.scanPointer.setAttribute("transform","translate(296, "+n(164,224,X).toFixed(1)+")"),t.curScanVal.textContent=Z?"HALT":String(i.values[0]),t.curScanIdx.textContent=Z?"BRAKED":"a[0]",t.maxValText.textContent=Z?"HALT":String(i.values[0]),t.maxTrailText.textContent=Z?"运行中断":"扫描启动",t.typesetSpokes.setAttribute("transform","rotate("+(X*75).toFixed(1)+")"),t.spoolSpokes.setAttribute("transform","rotate("+(X*110).toFixed(1)+")"),t.drumStampText.textContent=Z?"HALT":"RUN",t.runtimeBrakeLayer.setAttribute("opacity",Z?e(ct).toFixed(3):"0"),t.fileOpenLamp.setAttribute("fill","#fb9873"),t.fileHandleTag.textContent=Z?"ABORTED":"OPENING",t.verifyLamp.setAttribute("fill","#fb9873"),t.verifyText.textContent=Z?"运行异常中断 · 未完成归档":"监测运行中...",t.verifyText.setAttribute("fill","#fb9873"),b(t,0,"#fb9873"),t.phaseTag.textContent=Z?"运行抱闸":"启动监测",t.captionText.textContent=Z?"机械中途抱闸：程序运行异常中止，报告印制与归档未完成（动画不虚构具体代码出错点）。":"巡检工坊启动运行监测。";return}if(s==="public_mismatch_1"){var Ft=e(f(w,0,1300));t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="公开输出差异 #1 · 报告文件内容不符",t.headerSub.textContent="预览模拟状态：result.txt 存在但内容与预期不一致（正式规则以 Oracle 为准）",l(t,!0,"内容不符","#fb9873"),t.curScanVal.textContent=String(i.values[i.n-1]),t.curScanIdx.textContent="DONE",t.maxValText.textContent=i.wrongContent,t.maxTrailText.textContent="模拟差异",t.typesetChar.textContent=i.wrongContent,t.drumStampText.textContent=i.wrongContent,t.archivePaperCard.setAttribute("transform","translate(838, "+n(258,144,Ft).toFixed(1)+")"),t.paperLine1Text.textContent=i.wrongContent,t.paperLine1Text.setAttribute("fill","#9c2d1b"),t.paperLfHint.setAttribute("opacity",Ft>.7?"1":"0"),t.fileOpenLamp.setAttribute("fill","#edcc83"),t.fileHandleTag.textContent="CLOSED · MISMATCH",t.verifyLamp.setAttribute("fill","#fb9873"),t.verifyLamp.setAttribute("filter",C("glowRust")),t.verifyText.textContent="模拟差异：文件内容 "+i.wrongContent+" ≠ 预期 "+i.expected,t.verifyText.setAttribute("fill","#fb9873"),t.archiveStatusText.textContent="验收未通过 · 拒绝归档",b(t,.35,"#fb9873"),t.phaseTag.textContent="内容差异(模拟)",t.captionText.textContent=i.wrongDesc;return}if(s==="public_mismatch_2"){var pt=e(f(w,0,1200));t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="公开输出差异 #2 · 目标报告文件缺失",t.headerSub.textContent="预览模拟状态：未在归档仓找到 result.txt（控制台输出不可替代文件写入）",l(t,!0,"文件缺失","#fb9873"),t.curScanVal.textContent=String(i.expected),t.curScanIdx.textContent="DONE",t.maxValText.textContent=String(i.expected),t.maxTrailText.textContent="未写入文件",t.typesetChar.textContent="--",t.drumStampText.textContent="NONE",t.stdoutLamp.setAttribute("fill","#fb9873"),t.stdoutLamp.setAttribute("filter",C("glowRust")),t.stdoutStatusText.textContent="模拟：仅输出 "+i.expected+" 到控制台，未写 result.txt",t.stdoutStatusText.setAttribute("fill","#fb9873"),t.fileMissingNotice.setAttribute("opacity",pt.toFixed(3)),t.fileOpenLamp.setAttribute("fill","#fb9873"),t.fileHandleTag.textContent="FILE NOT FOUND",t.verifyLamp.setAttribute("fill","#fb9873"),t.verifyLamp.setAttribute("filter",C("glowRust")),t.verifyText.textContent="模拟差异：result.txt 文件缺失",t.verifyText.setAttribute("fill","#fb9873"),t.archiveStatusText.textContent="归档仓无报告文件",b(t,0,"#fb9873"),t.phaseTag.textContent="文件缺失(模拟)",t.captionText.textContent="模拟差异：未检测到 result.txt（控制台输出 "+i.expected+" 不能等同于文件写入成功；正式规则以工程席契约为准）。";return}if(s==="hidden_fail"){var Bt=e(f(w,0,850));t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="隐藏测试未通过 · 密封隔板已闭合",t.headerSub.textContent="公开首例保持通过；右侧完全不透明密封，仅显示 passed / total",l(t,!0,"密封告警","#fb9873"),t.curScanVal.textContent=String(i.expected),t.curScanIdx.textContent="PUBLIC #1",t.maxValText.textContent=String(i.expected),t.maxTrailText.textContent="公开首例通过",t.typesetChar.textContent=String(i.expected),t.drumStampText.textContent="OK",t.publicPassBadge.setAttribute("opacity","1"),t.hiddenSealBulkhead.setAttribute("opacity","1"),t.hiddenSealBulkhead.setAttribute("transform","translate(812, "+n(-260,68,Bt).toFixed(1)+")"),t.hiddenRatioText.textContent=k+" / "+c,t.phaseTag.textContent="隐藏密封态",t.captionText.textContent="公开首例通过，但隐藏用例未全部通过（"+k+" / "+c+"）。右侧密封隔板完全闭合，不虚构任何隐藏文件内容。";return}if(s==="passed"){var et=e(f(w,0,1200));t.headerLamp.setAttribute("fill","#b9f6a1"),t.headerTitle.textContent="验收通过 · 巡检报告印制工坊已修复",t.headerSub.textContent="确认 result.txt 文件存在且公开验收结果正确，归档系统恢复运行",l(t,!1,"已修复运行","#b9f6a1");var Lt=Ot(i.values,i.n-1);t.curScanVal.textContent=String(Lt.max),t.curScanIdx.textContent="VERIFIED",t.maxValText.textContent=String(Lt.max),t.maxTrailText.textContent="轨迹: "+Lt.trail,t.compareOpText.textContent="OK",t.compareVerdict.textContent="最大值与报告文件校验一致",t.typesetChar.textContent=String(Lt.max),t.typesetStatus.textContent="印制完成",t.drumStampText.textContent=String(Lt.max),t.spoolSpokes.setAttribute("transform","rotate("+(et*220).toFixed(1)+")"),t.pressPaperVal.textContent=String(Lt.max),t.pressPaperVal.setAttribute("opacity","1"),t.pressPaperLF.setAttribute("opacity","1"),t.ratchetTeeth.setAttribute("transform","rotate(90)"),t.fileWriteArrow.setAttribute("opacity","0.85"),t.archivePaperCard.setAttribute("transform","translate(838, "+n(210,144,et).toFixed(1)+")"),t.paperLine1Text.textContent=String(Lt.max),t.paperLfHint.setAttribute("opacity","1"),t.paperLine2Cursor.setAttribute("opacity","1"),t.paperEofTag.setAttribute("opacity","1"),t.fileOpenLamp.setAttribute("fill","#b9f6a1"),t.fileOpenLamp.setAttribute("filter",C("glowGreen")),t.fileHandleTag.textContent="fclose(fp) · VERIFIED",t.verifyLamp.setAttribute("fill","#b9f6a1"),t.verifyLamp.setAttribute("filter",C("glowGreen")),t.verifyText.textContent="验收通过：result.txt 存在且内容正确",t.verifyText.setAttribute("fill","#b9f6a1"),t.archiveStatusText.textContent="已关闭并安全归档",b(t,et,"#b9f6a1"),t.phaseTag.textContent="验收通过",t.captionText.textContent="验收通过：确认 result.txt 存在且公开内容核对正确，中央巡检报告印制工坊恢复运行。"}}const ft=Wt();function S(t){return t==="sample_pass"?"passed":x[t]?t:"idle_fault"}return{duration(t){const o=S(t);return(x[o]??3e3)/1e3},draw(t,o,s,g){const k=S(s.state),c=k==="demo_guide"&&g==="all_negative"?"all_negative":"public_sample",i=s.passed??1,U=s.total??8;Kt(ft,Math.round(t*1e3),k,c,i,U),k==="public_mismatch_1"&&s.fileReceipt?ft.headerSub.textContent=`实测验收：result.txt 存在但内容或末尾换行与预期（6
）不符`:k==="public_mismatch_2"&&s.fileReceipt&&(ft.headerSub.textContent=s.fileReceipt.note)}}}function Te({get:Nt,paint:C}){const z=(o,s,g)=>o<s?s:o>g?g:o,r=(o,s,g)=>o+(s-o)*g,a=(o,s,g)=>s===o?1:z((g-o)/(s-o),0,1),x=o=>1-Math.pow(1-z(o,0,1),3),m=o=>{const s=z(o,0,1);return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2},n=o=>Nt(o),e={stageContainer:n("stageContainer"),obscuredVeil:n("obscuredVeil"),playbackBadge:n("playbackBadge"),scrubber:n("scrubber"),timeReadout:n("timeReadout"),btnPlayPause:n("btnPlayPause"),btnStepBack:n("btnStepBack"),btnStepFwd:n("btnStepFwd"),btnReplay:n("btnReplay"),btnEnd:n("btnEnd"),btnMissingToggle:n("btnMissingToggle"),btnObscured:n("btnObscured"),telState:n("telState"),telRaf:n("telRaf"),telSpeed:n("telSpeed"),telVis:n("telVis"),telIo:n("telIo"),telObs:n("telObs"),rotundaBloom:n("rotunda-bloom"),broadcastFrame:n("broadcast-frame"),broadcastLedL:n("broadcast-led-l"),broadcastLedR:n("broadcast-led-r"),broadcastActTag:n("broadcast-act-tag"),broadcastText:n("broadcast-text"),blamps:[0,1,2,3,4,5].map(o=>n("blamp-"+o)),blampGlows:[0,1,2,3,4,5].map(o=>n("blamp-glow-"+o)),inputPresentGroup:n("input-present-group"),fileMissingPanel:n("file-missing-panel"),inputFileState:n("input-file-state"),recCards:[0,1,2].map(o=>n("rec-card-"+o)),recBgs:[0,1,2].map(o=>n("rec-bg-"+o)),recTagBgs:[0,1,2].map(o=>n("rec-tag-bg-"+o)),recTags:[0,1,2].map(o=>n("rec-tag-"+o)),inputDoor:n("input-door"),vaultLockWheel:n("vault-lock-wheel"),inputDoorLabel:n("input-door-label"),relayKnife:n("relay-knife"),relayLed:n("relay-led"),hostModeBg:n("host-mode-bg"),hostModeText:n("host-mode-text"),dispBg:n("disp-bg"),dispLed:n("disp-led"),dispReadout:n("disp-readout"),ch1Bg:n("ch1-bg"),ch1GatePill:n("ch1-gate-pill"),ch1GateText:n("ch1-gate-text"),ch1Halo:n("ch1-halo"),countGear:n("count-gear"),chkSlots:[0,1,2].map(o=>n("chk-slot-"+o)),chkRes:[0,1,2].map(o=>n("chk-res-"+o)),countDrumBg:n("count-drum-bg"),countDrumVal:n("count-drum-val"),ch2Bg:n("ch2-bg"),ch2Halo:n("ch2-halo"),maxNeedle:n("max-needle"),maxBeam:n("max-beam"),maxCmpText:n("max-cmp-text"),maxDrumBg:n("max-drum-bg"),maxDrumVal:n("max-drum-val"),busCh1:n("bus-ch1"),busCh2:n("bus-ch2"),masterGearA:n("master-gear-a"),masterGearB:n("master-gear-b"),stepLed:n("step-led"),stepTitle:n("step-title"),stepSub:n("step-sub"),pubIoLine:n("pub-io-line"),pubLamp:n("pub-lamp"),pubLampHalo:n("pub-lamp-halo"),pubLampLabel:n("pub-lamp-label"),printerChassis:n("printer-chassis"),printerModeTag:n("printer-mode-tag"),reportSheet:n("report-sheet"),reportValBox:n("report-val-box"),reportValText:n("report-val-text"),reportNlBg:n("report-nl-bg"),reportNlTxt:n("report-nl-txt"),reportStampSub:n("report-stamp-sub"),acceptCardBg:n("accept-card-bg"),handlesLed:n("handles-led"),handlesText:n("handles-text"),acceptHalo:n("accept-halo"),acceptLed:n("accept-led"),acceptTitle:n("accept-title"),acceptLine1:n("accept-line1"),acceptLine2:n("accept-line2"),coreTowerBg:n("core-tower-bg"),coreHalo:n("core-halo"),coreLockOuter:n("core-lock-outer"),coreLockInner:n("core-lock-inner"),coreOrb:n("core-orb"),coreStateTag:n("core-state-tag"),corePipes:[0,1,2].map(o=>n("core-pipe-"+o)),capCount:n("cap-count"),capCountTxt:n("cap-count-txt"),capMax:n("cap-max"),capMaxTxt:n("cap-max-txt"),pipelineBrake:n("pipeline-brake"),brakeSparks:n("brake-sparks"),compileLockOverlay:n("compile-lock-overlay"),compileBoltBar:n("compile-bolt-bar"),runtimeBrakeOverlay:n("runtime-brake-overlay"),hiddenSealShutter:n("hidden-seal-shutter"),sealedCountText:n("sealed-count-text"),benchRightNote:n("bench-right-note")},Yt=new Map;function f(o,s){o&&Yt.get(o)!==s&&(Yt.set(o,s),o.textContent=s)}const Wt=new Map;function l(o,s,g){if(!o)return;const k=o.id+"|"+s;Wt.get(k)!==g&&(Wt.set(k,g),o.setAttribute(s,g))}const b={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.8,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.2,loop:!1},public_mismatch_1:{duration:4.2,loop:!1},public_mismatch_2:{duration:4.2,loop:!1},hidden_fail:{duration:4.6,loop:!1},boss_clear:{duration:9.2,loop:!1}};let Ot=!1,Kt={passed:1,total:8};function ft(o){const s=z(o/10,0,1);return r(-90,90,s)}function S(o,s){const k=(b[o]||b.demo_guide).duration,c=z(s,0,k);let i=.05,U="A8 BOSS",w="浮空城中央档案管理核心 · 日志流水线待命",Y="#9d7948",R="#2c3a34";const y=[0,0,0,0,0,0];let rt=!1,W="只读不消耗";const P=[.35,.35,.35],vt=[154,220,286],E=["#7c5d2d","#7c5d2d","#7c5d2d"],V=["#233029","#233029","#233029"],h=["待检","待检","待检"];let T=0,G=0,K="机械档案锁闭合 · 待解锁",L=-38,ut="#2c3a34",j="待检状态",st="#8ee6cd",H="#635943",yt="#635943",I="#2c3a34",_="当前读取: 待命 (同步送入双路统计)",Ct="#534a39",ht=0,$=0;const M=["#454d47","#454d47","#454d47"],N=["--","--","--"],O=["#85928c","#85928c","#85928c"];let $t="#8ee6cd",bt="0",Xt="#b9f6a1",Qt="#534a39",Tt=0,X=0,Z=0,ct="best: 待初始化 (首项)",Ft="#edcc83",pt="--",Bt="#edcc83",et="#635943",Lt="#635943",gt=0,kt="#2c3a34",it="双路统计机构待命",nt="同步统计 energy≥5 数量与全员最高 energy",Jt='result.txt 期望: "2 8\\n" (含换行)',wt="#2a3832",te=C("haloGreen"),St=0,At="待检",Gt="#635943",Et="待写入",Vt=-108,Ht="#8b6f42",Rt="2 8",Pt="#182220",Ut="#1c3527",_t="\\n ↵",jt="#b9f6a1",qt="合格计数 2 · 最高能源 8 · 末尾换行完整",mt="#635943",J="#4a5852",tt="in: IDLE | out: IDLE",Dt="#2a3832",Zt=C("haloGreen"),It=0,Mt="基地档案核心待检",zt="期望 result.txt: 2 8\\n",ee="缺文件时 stdout 输出 NO 合法通过",oe="#7d643d",ne=0,re=0,ce=0,ie="#1c2a25",le="#9d7948",Q="LOCK";const u=[.12,.12,.12];let B=0,at=520,ot=200,A="2",D=0,lt=520,se=314,ae="8",xe=0,fe=0,he=0,pe=0,ge=-38,ue=-290,de='STAGE III · 写 result.txt "2 8\\n" 与基地核心复苏';if(o==="idle_fault"){const d=.5+.5*Math.sin(c/k*Math.PI*2);U="STANDBY",w="基地档案核心处于锁定待检态 · 等待读取 input.txt 并生成巡检报告",Y="#8a523e",R=d>.5?"#fb9873":"#5a3428",j="待检 · 未启动",st="#fb9873",H="#945640",L=-35+Math.sin(c/k*Math.PI*2)*2.2,ut=d>.5?"#fb9873":"#5a3428",wt="#4a332b",At="待检",mt="#7d5342",Dt="#fb9873",Zt=C("haloRust"),It=.22+.22*d,Mt="日志未处理 · 核心仍处于锁定态",zt="需读取 input.txt 并写入 result.txt",y[2]=1.15+.25*d,y[3]=1.15+.25*d}else if(o==="demo_guide")if(j="教学示意 · 非实机追踪",st="#8ee6cd",H="#4c8a7a",U="DEMO GUIDE",Y="#4c8a7a",R="#8ee6cd",Ot){rt=!0,w="教学示意（缺文件边界）· input.txt 不存在 → stdout 输出 NO（合法通过，不写 result.txt）",Jt='边界示意: 缺 input.txt → stdout: "NO\\n" (合法通过)',de="STAGE III · 缺文件合法分支 → stdout=NO";const d=x(a(.15,.55,c)),q=x(a(.55,.9,c));if(G=d*90,T=r(0,-264,q),L=r(-38,14,d),ut="#edcc83",c<2.2)J="#edcc83",tt="in: CHECKING input.txt ...",_="检测隔离目录: input.txt 是否存在...",it="检测输入文件句柄",nt='fopen("input.txt", "r") 返回 NULL';else{const p=m(a(6.2,7.1,c));T=r(-264,0,p),K=p>.6?"空仓闭合 · 合法退出":"档案仓开启",J="#b9f6a1",tt="in: NULL | out: 未创建",I="#8ee6cd",_="in == NULL → 跳过双路统计，直接输出 NO",bt="SKIP",pt="SKIP",kt="#b9f6a1",it="缺文件合法边界处理完成",nt="向标准输出打印 NO 并返回 0（非运行失败）",Et="不创建 result.txt",Gt="#8ee6cd",Vt=r(-108,0,x(a(2.8,3.3,c))),Rt="NO",Pt="#1b4d2e",_t="stdout",qt="缺失 input.txt 时向 stdout 输出 NO（合法通过）",wt="#b9f6a1",St=.68,At="合法通过",mt="#b9f6a1",Dt="#b9f6a1",It=.68,Mt="缺文件分支教学完成（合法通过）",zt="stdout: NO\\n · 未写入 result.txt",ee="教学示意，不冒充实机轨迹";for(let F=0;F<6;F++)y[F]=1}}else{w="教学示意 · 展开 input.txt → 双路同步统计 (≥5 计数 / 全员 max) → 印制 result.txt（非实机追踪）";const d=x(a(.1,.5,c)),q=x(a(.45,.85,c));G=d*180,T=r(0,-264,q),L=r(-38,34,d),ut=c>.45?"#8ee6cd":"#2c3a34",gt=c*65;for(let p=0;p<3;p++){const F=x(a(.75+p*.18,1+p*.18,c));P[p]=r(.2,1,F)}if(c<1.5)J="#8ee6cd",tt="in: OPEN (r) | out: IDLE",I="#8ee6cd",_="已读取 n = 3 · 展开 3 条舰员记录",kt="#8ee6cd",it="阶段 1 · 打开 input.txt 并展开记录",nt="依次准备读入 (1,2)、(2,8)、(3,5)";else if(c<3.15){E[0]="#edcc83",V[0]="#3b301c",h[0]="读入中",I="#edcc83",yt="#edcc83",_="记录 #1: id=1, energy=2 → 同步送入双路",J="#8ee6cd",tt="in: OPEN (r) | out: IDLE",y[0]=1;const p=m(a(1.75,2.35,c));p>0&&p<1&&(B=1,at=r(350,446,p),ot=r(146,206,p),A="E=2",D=1,lt=r(350,460,p),se=r(146,314,p),ae="E=2"),c>=2.25&&(M[0]="#9d7948",N[0]="2<5",O[0]="#fb9873",h[0]="仅入max",Qt="#edcc83",Tt=.55,X=r(0,2,x(a(2.25,2.75,c))),pt="2",Z=12,ct="首项初始化: best = 2 (含 <5!)"),kt="#edcc83",it="阶段 2A · 处理 (1, 2)：2 < 5 但仍更新全员最高值",nt="合格计数保持 0 · 最高能源初始化为 2"}else if(c<4.85){M[0]="#635943",N[0]="跳过",O[0]="#9ea8a3",h[0]="已读",E[1]="#b9f6a1",V[1]="#1e3b2a",h[1]="读入中",I="#b9f6a1",yt="#b9f6a1",_="记录 #2: id=2, energy=8 → 双路均命中！",J="#8ee6cd",tt="in: OPEN (r) | out: IDLE",y[0]=1,y[1]=1;const p=m(a(3.35,3.95,c));if(p>0&&p<1&&(B=1,at=r(350,510,p),ot=r(146,206,p),A="E=8",D=1,lt=r(350,460,p),se=r(146,314,p),ae="E=8"),c>=3.85){const F=x(a(3.85,4.45,c));Ct="#b9f6a1",ht=.58*Math.sin(F*Math.PI),$=r(0,90,F),M[1]="#b9f6a1",N[1]="+1",O[1]="#b9f6a1",bt="1",h[1]="≥5&MAX",Qt="#edcc83",Tt=.65*Math.sin(F*Math.PI),X=r(2,8,F),pt="8",Z=16,ct="8 > 2 → 更新 best = 8"}else X=2,pt="2";kt="#b9f6a1",it="阶段 2B · 处理 (2, 8)：8 ≥ 5 且刷新全员最高值",nt="合格计数 0 → 1 · 最高能源 2 → 8"}else if(c<6.45){M[0]="#635943",N[0]="跳过",O[0]="#9ea8a3",M[1]="#5ca666",N[1]="+1",O[1]="#b9f6a1",h[0]="已读",h[1]="已读",E[2]="#8ee6cd",V[2]="#1e3b34",h[2]="读入中",I="#8ee6cd",yt="#8ee6cd",_="记录 #3: id=3, energy=5 → 临界 5 ≥ 5 合格！",J="#8ee6cd",tt="in: OPEN (r) | out: IDLE",y[0]=1,y[1]=1,y[2]=1;const p=m(a(5.05,5.65,c));if(p>0&&p<1&&(B=1,at=r(350,574,p),ot=r(146,206,p),A="E=5",D=1,lt=r(350,460,p),se=r(146,314,p),ae="E=5"),X=8,pt="8",c>=5.55){const F=x(a(5.55,6.15,c));Ct="#b9f6a1",ht=.58*Math.sin(F*Math.PI),$=r(90,180,F),M[2]="#b9f6a1",N[2]="+1",O[2]="#b9f6a1",bt="2",h[2]="5≥5 ✓",Z=-8,ct="5 ≤ 8 → 保持 best = 8"}else $=90,bt="1";kt="#8ee6cd",it="阶段 2C · 处理 (3, 5)：临界值 5 ≥ 5 计入合格",nt="合格计数 1 → 2 · 全员最高保持 8"}else{M[0]="#635943",N[0]="跳过",O[0]="#9ea8a3",M[1]="#5ca666",N[1]="+1",O[1]="#b9f6a1",M[2]="#5ca666",N[2]="+1",O[2]="#b9f6a1",h[0]="已读",h[1]="已读",h[2]="已读",$=180,bt="2",X=8,pt="8",ct="双路统计完成: count=2, best=8";const p=m(a(6.45,7.1,c));et="#b9f6a1",Lt="#edcc83",p>0&&p<1&&(B=1,at=r(660,840,p),ot=r(214,224,p),A="2",D=1,lt=r(660,895,p),se=r(314,224,p),ae="8");const F=x(a(7.1,7.45,c));if(Vt=r(-108,0,F),Gt="#b9f6a1",Et=c>=7.65?"写入完成 · CLOSED":"正在印制 result.txt",J="#b9f6a1",tt=c>=7.75?"in: CLOSED | out: CLOSED":"in: CLOSED | out: OPEN (w)",c>=7.65){wt="#b9f6a1",St=.68,At="样例一致",mt="#b9f6a1",Dt="#b9f6a1",It=.65,Mt="教学演示完成（result.txt 已生成）",zt='写入 "2 8\\n" · 教学示意，非实机轨迹',ne=.35,re=45,ie="#2a4a38",Q="READY",i=.14;for(let dt=0;dt<6;dt++)y[dt]=1}else for(let dt=0;dt<4;dt++)y[dt]=1;kt="#b9f6a1",it="阶段 3 · 写入 result.txt 并关闭双文件句柄",nt='输出 "2 8\\n"（末尾换行），输入原件完好'}}else if(o==="compile_error"){const d=x(a(0,.55,c));U="COMPILE ERR",w="编译失败 · 中央档案管理核心冷态锁止，未打开任何文件",Y="#fb9873",R="#fb9873",j="冷态锁止 · 拒绝通电",st="#fb9873",H="#fb9873",T=0,K="冷态锁闭 · 未解锁",L=-38,ut="#fb9873",pe=z(a(.05,.32,c),0,1),ge=r(-38,0,d),wt="#fb9873",te=C("haloRust"),St=.45*d,At="未运行",Et="未生成",mt="#fb9873",Dt="#fb9873",Zt=C("haloRust"),It=.5*d,Mt="编译拒签 · 请先修复语法错误",zt="1.15s 冷态锁定 · 未读写 input/result"}else if(o==="runtime_error"){U="RUNTIME ERR",w="运行中断 · 双路统计流水线中途抱闸（未归因具体源码错误）",Y="#fb9873",R="#fb9873",j="机械抱闸 · 中途中断",st="#fb9873",H="#fb9873";const d=x(a(.1,.45,c)),q=x(a(.4,.78,c));if(G=d*140,T=r(0,-264,q),L=r(-38,22,d),ut=c<1.45?"#edcc83":"#fb9873",P[0]=.9,P[1]=.75,P[2]=.35,c>=1.45){const p=c-1.45;xe=1,fe=p<.45?z(1-p/.45,0,1):0,he=x(a(1.62,2.08,c)),J="#fb9873",tt="ABORTED · 执行异常中断",Et="写入中止",Gt="#fb9873",wt="#fb9873",te=C("haloRust"),St=.55,At="中断",mt="#fb9873",Dt="#fb9873",Zt=C("haloRust"),It=.55,Mt="运行失败 · 流水线抱闸已触发",zt="未定位具体原因 · result.txt 未验收"}else gt=c*80,J="#edcc83",tt="in: OPEN | 处理中..."}else if(o==="public_mismatch_1"||o==="public_mismatch_2"){const d=o==="public_mismatch_1";U=d?"MISMATCH A":"MISMATCH B",w=d?'公开文件差异（离线模拟）· result.txt 实际 "1 8\\n" ≠ 期望 "2 8\\n"':'公开文件差异（离线模拟）· result.txt 实际 "2 8"（缺末尾换行）≠ 期望 "2 8\\n"',Y="#fb9873",R="#fb9873",j="公开差异 · 离线模拟",st="#fb9873",H="#fb9873";const q=x(a(.1,.5,c));T=r(0,-264,q),G=q*180,P[0]=1,P[1]=1,P[2]=1,L=22,ut="#fb9873",gt=Math.min(c,2.2)*70,bt=d?"1":"2",Xt=d?"#fb9873":"#b9f6a1",X=8,pt="8";const p=x(a(1.6,2.05,c));Vt=r(-108,0,p),c>=1.85&&(et=d?"#fb9873":"#b9f6a1",Lt="#edcc83",Gt="#fb9873",Et="差异检出 · 模拟",Ht="#fb9873",Rt=d?"1 8":"2 8",Pt=d?"#9c2f14":"#182220",d||(Ut="#4a2218",_t="缺 \\n",jt="#fb9873"),qt=d?'实际 result.txt: "1 8\\n" | 期望: "2 8\\n"':'实际 result.txt: "2 8" (无换行) | 期望: "2 8\\n"',J="#edcc83",tt="in: CLOSED | out: CLOSED",wt="#fb9873",te=C("haloRust"),St=.62,At="不匹配",mt="#fb9873",Dt="#fb9873",Zt=C("haloRust"),It=.62,Mt=d?"公开文件不符 · 实际 1 8 ≠ 2 8":"公开文件格式不符 · 缺少末尾换行",zt="离线模拟差异 · 未臆断源码具体写法",ee="请核对合格条件、全员最高值与输出换行")}else if(o==="hidden_fail"){U="HIDDEN FAIL",w="公开首例通过 · 隐藏测例未全部通过（密封隔板已降下）",Y="#edcc83",R="#edcc83",j="隐藏测例 · 密封告警",st="#edcc83",H="#9d7948",de="STAGE III · 隐藏测例区已完全密封";const d=x(a(.1,1.35,c));T=r(0,-264,x(a(.05,.45,c))),G=180,P[0]=1,P[1]=1,P[2]=1,L=20,ut="#b9f6a1",bt="2",X=8*d,pt="8",N[0]="跳过",N[1]="+1",N[2]="+1",O[1]="#b9f6a1",O[2]="#b9f6a1",kt="#b9f6a1",it="公开首例 public-01 验收通过",nt="隐藏测例区已由密封隔板完全遮蔽",wt="#b9f6a1",te=C("haloGreen"),St=.74,At="已通过",y[0]=1,y[1]=1;const q=x(a(1.4,2.35,c));ue=r(-290,0,q)}else if(o==="boss_clear")if(j="BOSS 三幕正式验收",st="#b9f6a1",H="#b9f6a1",ut="#b9f6a1",c<3){U="ACT I · 读取",w="基地日志读取完成。",Y="#8ee6cd",R="#8ee6cd";const d=x(a(.1,.75,c)),q=x(a(.65,1.2,c));G=d*270,T=r(0,-264,q),L=r(-38,36,d),gt=c*75;for(let p=0;p<3;p++){const F=x(a(1.1+p*.32,1.35+p*.32,c));P[p]=r(.15,1,F),F>.75&&(E[p]="#8ee6cd",V[p]="#1b362e",h[p]="已展开")}J="#8ee6cd",tt="in: OPEN (r) | out: READY",I="#8ee6cd",yt="#8ee6cd",_="第一幕：input.txt 机械锁已开启，3 条舰员记录展开完毕",kt="#8ee6cd",it="第一幕 · 基地日志读取完成",nt="结构化日志 (1,2) (2,8) (3,5) 已就绪",y[0]=x(a(.8,1.4,c)),y[1]=x(a(1.4,2,c))}else if(c<6){U="ACT II · 汇合",w="双路统计结果汇合。",Y="#edcc83",R="#edcc83",G=270,T=-264,L=36,gt=c*90;for(let F=0;F<3;F++)P[F]=1,E[F]="#5ca666",V[F]="#1c3829",h[F]="已验收";const d=x(a(3.2,3.38,c)),q=x(a(3.9,4.08,c)),p=m(a(4.45,5.75,c));Ct=d>.2?"#b9f6a1":"#534a39",ht=d*.65,$=r(0,180,x(a(3.1,4.1,c))),M[0]="#635943",N[0]="跳过",O[0]="#9ea8a3",M[1]="#b9f6a1",N[1]="+1",O[1]="#b9f6a1",M[2]="#b9f6a1",N[2]="+1",O[2]="#b9f6a1",bt=d>.3?"2":"0",Qt=q>.2?"#edcc83":"#534a39",Tt=q*.68,X=r(0,8,x(a(3.6,4.4,c))),pt=q>.3?"8":"--",Z=14*q,ct="全员最高能源: 8 · 合格计数: 2",p>0&&(et="#b9f6a1",Lt="#edcc83",p<1&&(B=1,at=r(660,845,p),ot=r(214,224,p),A="2",D=1,lt=r(660,898,p),se=r(314,224,p),ae="8")),J="#edcc83",tt="in: CLOSED | out: OPEN (w)",I="#edcc83",yt="#edcc83",_="第二幕：合格计数 2 与最高能源 8 双路汇入验收接口",kt="#edcc83",it="第二幕 · 双路统计结果汇合",nt="两项统计结果正同步进入 result.txt 印制机",y[0]=1,y[1]=1,y[2]=x(a(3.2,4,c)),y[3]=x(a(4,4.8,c)),i=r(.06,.16,p)}else{U="ACT III · 复苏",w="巡检报告归档，基地系统恢复。",Y="#b9f6a1",R="#b9f6a1";const d=c-6,q=x(a(6,6.32,c)),p=x(a(6.45,8.2,c)),F=m(a(6.8,7.6,c));G=r(270,0,F),T=r(-264,0,F),K=F>.6?"档案已安全闭合 · 归档完好":"档案仓开启",L=36,gt=540+d*45;for(let dt=0;dt<3;dt++)P[dt]=1,E[dt]="#b9f6a1",h[dt]="归档";Ct="#b9f6a1",Qt="#edcc83",$=180,M[0]="#635943",N[0]="跳过",O[0]="#9ea8a3",M[1]="#b9f6a1",N[1]="+1",O[1]="#b9f6a1",M[2]="#b9f6a1",N[2]="+1",O[2]="#b9f6a1",bt="2",X=8,pt="8",ct="双路验收锁定: 2 8",et="#b9f6a1",Lt="#edcc83",Vt=r(-108,0,q),Gt="#b9f6a1",Et="归档验收通过 ✓",Ht="#5ca666",Rt="2 8",Pt="#1b4d2e",Ut="#1b4d2e",_t="\\n ↵",jt="#b9f6a1",qt="result.txt 格式完整 (2 8\\n) · 正式归档",wt="#b9f6a1",St=.85,At="已通过",J="#b9f6a1",tt="in: CLOSED | out: CLOSED ✓",mt="#b9f6a1",Dt="#b9f6a1",It=.85,Mt="A8 Boss 验收通过 · 基地日志系统复苏",zt="8 / 8 全测例通过（含缺文件/全低/并列）",ee='result.txt: "2 8\\n" · 档案核心已解锁运行',oe="#b9f6a1",ne=r(.1,.92,p),re=r(0,180,p)+d*24,ce=r(0,-240,p)-d*36,ie="#2e6b4a",le="#b9f6a1",Q=p>.35?"LIVE":"OPEN",u[2]=r(.12,.95,x(a(6.5,7.05,c))),u[1]=r(.12,.95,x(a(6.9,7.45,c))),u[0]=r(.12,.95,x(a(7.3,7.85,c))),i=r(.16,.56,p);for(let dt=0;dt<6;dt++)y[dt]=x(a(6.4+dt*.14,6.85+dt*.14,c));I="#b9f6a1",yt="#b9f6a1",_="第三幕：巡检报告已归档，中央档案核心全面恢复运行",kt="#b9f6a1",it="第三幕 · 巡检报告归档，基地系统恢复",nt="A8 基地日志专题圆满通关！"}l(e.rotundaBloom,"opacity",i.toFixed(3)),l(e.broadcastFrame,"stroke",Y),l(e.broadcastLedL,"fill",R),l(e.broadcastLedR,"fill",R),f(e.broadcastActTag,U),f(e.broadcastText,w);for(let d=0;d<6;d++){const q=y[d];q>1.05?(l(e.blamps[d],"fill","#fb9873"),l(e.blampGlows[d],"fill",C("haloRust")),l(e.blampGlows[d],"opacity",z((q-1)*.9,0,.5).toFixed(3))):q>.05?(l(e.blamps[d],"fill","#b9f6a1"),l(e.blampGlows[d],"fill",C("haloGreen")),l(e.blampGlows[d],"opacity",(q*.65).toFixed(3))):(l(e.blamps[d],"fill","#2c3a34"),l(e.blampGlows[d],"opacity","0"))}l(e.inputPresentGroup,"opacity",rt?"0":"1"),l(e.fileMissingPanel,"opacity",rt?"1":"0"),f(e.inputFileState,W);for(let d=0;d<3;d++)l(e.recCards[d],"opacity",P[d].toFixed(3)),l(e.recCards[d],"transform","translate(38,"+vt[d]+")"),l(e.recBgs[d],"stroke",E[d]),l(e.recTagBgs[d],"fill",V[d]),f(e.recTags[d],h[d]);l(e.inputDoor,"transform","translate("+T.toFixed(2)+",0)"),l(e.vaultLockWheel,"transform","rotate("+G.toFixed(2)+")"),f(e.inputDoorLabel,K),l(e.relayKnife,"transform","rotate("+L.toFixed(2)+")"),l(e.relayLed,"fill",ut),l(e.hostModeBg,"stroke",H),l(e.hostModeText,"fill",st),f(e.hostModeText,j),l(e.dispBg,"stroke",yt),l(e.dispLed,"fill",I),f(e.dispReadout,_),l(e.ch1Bg,"stroke",Ct),l(e.ch1Halo,"opacity",ht.toFixed(3)),l(e.countGear,"transform","rotate("+$.toFixed(2)+")");for(let d=0;d<3;d++)l(e.chkSlots[d],"stroke",M[d]),l(e.chkRes[d],"fill",O[d]),f(e.chkRes[d],N[d]);l(e.countDrumBg,"stroke",$t),l(e.countDrumVal,"fill",Xt),f(e.countDrumVal,bt),l(e.ch2Bg,"stroke",Qt),l(e.ch2Halo,"opacity",Tt.toFixed(3)),l(e.maxNeedle,"transform","rotate("+ft(X).toFixed(2)+")"),l(e.maxBeam,"transform","rotate("+Z.toFixed(2)+")"),f(e.maxCmpText,ct),l(e.maxDrumBg,"stroke",Ft),l(e.maxDrumVal,"fill",Bt),f(e.maxDrumVal,pt),l(e.busCh1,"stroke",et),l(e.busCh2,"stroke",Lt),l(e.masterGearA,"transform","translate(26,24) rotate("+gt.toFixed(1)+")"),l(e.masterGearB,"transform","translate(60,24) rotate("+(-gt*1.33).toFixed(1)+")"),l(e.stepLed,"fill",kt),f(e.stepTitle,it),f(e.stepSub,nt),f(e.pubIoLine,Jt),l(e.pubLamp,"fill",wt),l(e.pubLampHalo,"fill",te),l(e.pubLampHalo,"opacity",St.toFixed(3)),f(e.pubLampLabel,At),l(e.printerChassis,"stroke",Gt),f(e.printerModeTag,Et),l(e.reportSheet,"transform","translate(0,"+Vt.toFixed(2)+")"),l(e.reportValBox,"stroke",Ht),l(e.reportValText,"fill",Pt),f(e.reportValText,Rt),l(e.reportNlBg,"fill",Ut),l(e.reportNlTxt,"fill",jt),f(e.reportNlTxt,_t),f(e.reportStampSub,qt),l(e.acceptCardBg,"stroke",mt),l(e.handlesLed,"fill",J),f(e.handlesText,tt),l(e.acceptLed,"fill",Dt),l(e.acceptHalo,"fill",Zt),l(e.acceptHalo,"opacity",It.toFixed(3)),f(e.acceptTitle,Mt),f(e.acceptLine1,zt),f(e.acceptLine2,ee),l(e.coreTowerBg,"stroke",oe),l(e.coreHalo,"opacity",ne.toFixed(3)),l(e.coreLockOuter,"transform","rotate("+re.toFixed(2)+")"),l(e.coreLockInner,"transform","rotate("+ce.toFixed(2)+")"),l(e.coreOrb,"fill",ie),l(e.coreOrb,"stroke",le),f(e.coreStateTag,Q);for(let d=0;d<3;d++)l(e.corePipes[d],"opacity",u[d].toFixed(3));l(e.capCount,"opacity",B.toFixed(3)),l(e.capCount,"transform","translate("+at.toFixed(2)+","+ot.toFixed(2)+")"),f(e.capCountTxt,A),l(e.capMax,"opacity",D.toFixed(3)),l(e.capMax,"transform","translate("+lt.toFixed(2)+","+se.toFixed(2)+")"),f(e.capMaxTxt,ae),l(e.pipelineBrake,"opacity",xe.toFixed(3)),l(e.brakeSparks,"opacity",fe.toFixed(3)),l(e.runtimeBrakeOverlay,"opacity",he.toFixed(3)),l(e.compileLockOverlay,"opacity",pe.toFixed(3)),l(e.compileBoltBar,"transform","translate(0,"+ge.toFixed(2)+")"),l(e.hiddenSealShutter,"transform","translate(0,"+ue.toFixed(2)+")"),f(e.sealedCountText,String(Kt.passed)+" / "+String(Kt.total)),f(e.benchRightNote,de)}function t(o){return o==="sample_pass"||o==="passed"?"boss_clear":b[o]?o:"idle_fault"}return{duration(o){const s=t(o);return b[s]?.duration??2.6},draw(o,s,g,k){const c=t(g.state);Ot=c==="demo_guide"&&k==="missing",Kt={levelId:"E-A8-03",passed:g.passed??1,total:g.total??8},S(c,o),c==="public_mismatch_1"&&g.fileReceipt?f(e.broadcastText,"实测公开差异 · result.txt 统计内容或末尾换行与预期（2 8\\n）不符"):c==="public_mismatch_2"&&g.fileReceipt&&f(e.broadcastText,"实测公开差异 · "+g.fileReceipt.note)}}}const Le=`<svg id="stageSvg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A8-01 日志读取：浮空城中央档案管理站">
      <defs>
        <!-- Hall atmospheric backdrop -->
        <linearGradient id="hallWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#121c1a"/>
          <stop offset="55%" stop-color="#182521"/>
          <stop offset="100%" stop-color="#101816"/>
        </linearGradient>

        <linearGradient id="vaultArch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22322b"/>
          <stop offset="100%" stop-color="#141e1b"/>
        </linearGradient>

        <!-- Deep green enamel & cabinet surfaces -->
        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283830"/>
          <stop offset="48%" stop-color="#1e2b26"/>
          <stop offset="100%" stop-color="#16201d"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#101816"/>
          <stop offset="100%" stop-color="#182320"/>
        </linearGradient>

        <!-- Brass & dark steel metallic gradients -->
        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2d692"/>
          <stop offset="48%" stop-color="#c39a55"/>
          <stop offset="100%" stop-color="#7c5d2d"/>
        </linearGradient>

        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8b6938"/>
          <stop offset="50%" stop-color="#edcc83"/>
          <stop offset="100%" stop-color="#7f5e2f"/>
        </linearGradient>

        <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e5c56"/>
          <stop offset="52%" stop-color="#2e3935"/>
          <stop offset="100%" stop-color="#1c2421"/>
        </linearGradient>

        <linearGradient id="ivoryPaper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e7"/>
          <stop offset="60%" stop-color="#f0e5cb"/>
          <stop offset="100%" stop-color="#dccda9"/>
        </linearGradient>

        <linearGradient id="dossierGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f6e4b6"/>
          <stop offset="100%" stop-color="#c9a55e"/>
        </linearGradient>

        <linearGradient id="deskPlinth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4a3922"/>
          <stop offset="22%" stop-color="#2a241b"/>
          <stop offset="100%" stop-color="#141816"/>
        </linearGradient>

        <linearGradient id="shutterBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9b7843"/>
          <stop offset="20%" stop-color="#6d522a"/>
          <stop offset="50%" stop-color="#8b6a38"/>
          <stop offset="82%" stop-color="#5d4421"/>
          <stop offset="100%" stop-color="#7a5c30"/>
        </linearGradient>

        <!-- Low-saturation energy radial halos -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.7"/>
          <stop offset="60%" stop-color="#9d7948" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#4b9c88" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#4b9c88" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#b44f30" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#b44f30" stop-opacity="0"/>
        </radialGradient>

        <!-- Clip for right hidden sealing shutter (strictly below public-01 top bar) -->
        <clipPath id="shutterBayClip">
          <rect x="772" y="136" width="360" height="280" rx="4"/>
        </clipPath>

        <!-- Clip for paper tape feed channel -->
        <clipPath id="tapeWindowClip">
          <rect x="336" y="182" width="406" height="82" rx="4"/>
        </clipPath>

        <!-- Clip for left drawer slide -->
        <clipPath id="drawerClip">
          <rect x="28" y="128" width="276" height="170" rx="4"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 0: FLOATING CITY CENTRAL ARCHIVE HALL BACKGROUND           -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#hallWall)"/>

        <!-- Distant Arched Archive Alcoves & Pneumatic Scroll Racks -->
        <g opacity="0.52">
          <path d="M 40 420 L 40 86 Q 150 24 260 86 L 260 420 Z" fill="url(#vaultArch)" stroke="#3d4942" stroke-width="1.4"/>
          <path d="M 310 420 L 310 74 Q 445 14 580 74 L 580 420 Z" fill="url(#vaultArch)" stroke="#3d4942" stroke-width="1.4"/>
          <path d="M 600 420 L 600 74 Q 735 14 870 74 L 870 420 Z" fill="url(#vaultArch)" stroke="#3d4942" stroke-width="1.4"/>
          <path d="M 900 420 L 900 86 Q 1010 24 1120 86 L 1120 420 Z" fill="url(#vaultArch)" stroke="#3d4942" stroke-width="1.4"/>
        </g>

        <!-- Background Mezzanine Brass Railing & Pneumatic Brass Tubes -->
        <g stroke="#4f4837" stroke-width="1.4" opacity="0.5">
          <line x1="0" y1="68" x2="1160" y2="68"/>
          <line x1="0" y1="74" x2="1160" y2="74" stroke="#2c3732"/>
          <line x1="120" y1="0" x2="120" y2="68"/>
          <line x1="350" y1="0" x2="350" y2="68"/>
          <line x1="580" y1="0" x2="580" y2="68"/>
          <line x1="810" y1="0" x2="810" y2="68"/>
          <line x1="1040" y1="0" x2="1040" y2="68"/>
        </g>

        <!-- Subtle Hall Ambient Light Cone (brightens in passed state) -->
        <polygon id="hall-ambient-beam" points="480,54 680,54 880,425 280,425" fill="url(#haloGreen)" opacity="0.06"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 1: UPPER ARCHIVE RAIL, BANKER LAMPS & STATUS HEADER        -->
      <!-- ================================================================ -->
      <g id="layer-top-rail">
        <!-- Overhead Brass Conduit Track -->
        <rect x="16" y="10" width="1128" height="44" rx="7" fill="#131c1a" stroke="#635943" stroke-width="1.4"/>
        <rect x="22" y="15" width="1116" height="34" rx="5" fill="#182320" stroke="#474133" stroke-width="1"/>

        <!-- Left Isolated Workdir Plaque -->
        <rect x="30" y="20" width="234" height="24" rx="4" fill="#101816" stroke="#9d7948" stroke-width="1.2"/>
        <circle id="sandbox-led" cx="44" cy="32" r="4" fill="#8ee6cd"/>
        <text x="56" y="35.5" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-mono">ISOLATED DIR: ./input.txt</text>

        <!-- Center Status Broadcast Plate -->
        <rect id="top-status-bg" x="276" y="19" width="584" height="26" rx="4" fill="#101816" stroke="#635943" stroke-width="1.3"/>
        <circle id="top-led-l" cx="292" cy="32" r="4" fill="#2c3a34"/>
        <text id="top-tag" x="342" y="35.5" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">DEMO GUIDE</text>
        <line x1="392" y1="23" x2="392" y2="41" stroke="#4d4739" stroke-width="1"/>
        <text id="top-banner-text" x="616" y="36" text-anchor="middle" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">教学示意 · 虚拟档案打开、读取与关闭（非真实文件追踪）</text>
        <circle id="top-led-r" cx="844" cy="32" r="4" fill="#2c3a34"/>

        <!-- Right Archive Banker Lamp Array (5 classic green-enamel shades) -->
        <g id="archive-lamps">
          <g transform="translate(894, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="alamp-0" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="alamp-glow-0" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(944, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="alamp-1" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="alamp-glow-1" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(994, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="alamp-2" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="alamp-glow-2" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1044, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="alamp-3" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="alamp-glow-3" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1094, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="alamp-4" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="alamp-glow-4" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: THREE-ZONE ARCHIVE READING & ACCUMULATOR WORKSTATION    -->
      <!-- ================================================================ -->
      <g id="layer-workstation">
        <!-- ============================================================ -->
        <!-- LEFT ZONE: VIRTUAL ISOLATED ARCHIVE CABINET (x: 16..314)     -->
        <!-- ============================================================ -->
        <rect x="16" y="64" width="298" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="23" y="71" width="284" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Left Title Plate -->
        <rect x="32" y="75" width="266" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="35" y="78" width="260" height="16" rx="2" fill="#182220"/>
        <text x="165" y="90" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">虚拟任务文件档案柜 · 工作目录</text>

        <!-- Upper Inactive Drawer (deco archive drawer #01) -->
        <g transform="translate(32, 103)">
          <rect x="0" y="0" width="266" height="22" rx="3" fill="#131c19" stroke="#4c4739" stroke-width="1.1"/>
          <rect x="108" y="6" width="50" height="10" rx="2" fill="#232f2a" stroke="#635943" stroke-width="0.9"/>
          <text x="133" y="14" text-anchor="middle" fill="#85928c" font-size="8.2" class="svg-mono">SEALED</text>
          <text x="14" y="14.5" fill="#6f7d77" font-size="8.5" class="svg-mono">A8-00</text>
          <text x="252" y="14.5" text-anchor="end" fill="#6f7d77" font-size="8.5" class="svg-mono">LOCKED</text>
        </g>

        <!-- ACTIVE TARGET DRAWER BAY: input.txt (y: 130..298) -->
        <rect x="30" y="130" width="270" height="168" rx="6" fill="url(#enamelRecess)" stroke="#5b523e" stroke-width="1.4"/>

        <!-- Inside Vault Cavity: Intact Original input.txt Dossier (ALWAYS intact when file exists!) -->
        <g id="vault-cavity" clip-path="url(#drawerClip)">
          <!-- Cavity Inner Guide Rails -->
          <line x1="42" y1="152" x2="286" y2="152" stroke="#2c3833" stroke-width="3"/>
          <line x1="42" y1="284" x2="286" y2="284" stroke="#2c3833" stroke-width="3"/>

          <!-- PRESENT CASE: Original input.txt File Card & Intact Content -->
          <g id="file-present-group" opacity="1">
            <ellipse id="file-glow-halo" cx="165" cy="212" rx="108" ry="52" fill="url(#haloSea)" opacity="0"/>
            <!-- Brass File Folder Body -->
            <path d="M 52 154 L 132 154 L 144 166 L 278 166 L 278 278 L 52 278 Z" fill="#1e2d27" stroke="#9d7948" stroke-width="1.6"/>
            <rect x="58" y="158" width="70" height="14" rx="2" fill="url(#dossierGold)"/>
            <text x="93" y="168.5" text-anchor="middle" fill="#182220" font-size="9" font-weight="700" class="svg-mono">input.txt</text>

            <!-- Ivory Original Document Sheet inside Folder (Remains intact after read!) -->
            <rect id="orig-doc-sheet" x="64" y="178" width="202" height="62" rx="4" fill="url(#ivoryPaper)" stroke="#6e5630" stroke-width="1.2"/>
            <text x="74" y="194" fill="#5e4b2b" font-size="8.6" font-weight="700" class="svg-mono">ORIGINAL FILE · READ-ONLY</text>
            <text x="165" y="218" text-anchor="middle" fill="#182220" font-size="20" font-weight="700" class="svg-mono" letter-spacing="0.06em">3  2  5  -1</text>
            <text x="165" y="233" text-anchor="middle" fill="#3b5248" font-size="8.6" font-weight="700" class="svg-sans">读取仅复制数据 · 原文件内容不消耗不删除</text>

            <!-- File Access Status Badge inside Folder -->
            <rect x="64" y="246" width="202" height="24" rx="4" fill="#111a18" stroke="#4f5a54" stroke-width="1"/>
            <circle id="file-state-led" cx="78" cy="258" r="4" fill="#4e5c56"/>
            <text id="file-state-text" x="89" y="261.5" fill="#d8d1be" font-size="9.5" font-weight="700" class="svg-sans">文件未打开 · 待访问</text>
          </g>

          <!-- MISSING FILE CASE (for demo_guide missing-file teaching branch) -->
          <g id="file-missing-group" opacity="0">
            <rect x="54" y="158" width="222" height="118" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="165" y="194" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-mono">input.txt NOT FOUND</text>
            <text x="165" y="218" text-anchor="middle" fill="#f4edda" font-size="11" font-weight="700" class="svg-sans">隔离目录中无此档案卷宗</text>
            <rect x="82" y="232" width="166" height="26" rx="4" fill="#1d2b24" stroke="#8ee6cd" stroke-width="1.1"/>
            <text x="165" y="248.5" text-anchor="middle" fill="#8ee6cd" font-size="9.6" font-weight="700" class="svg-mono">fopen() == NULL → 输出 NO</text>
          </g>

          <!-- Animated Sliding Brass Cabinet Door (Slides open 200ms on fopen, closes on fclose) -->
          <g id="cabinet-door" transform="translate(0, 0)">
            <rect x="34" y="134" width="262" height="160" rx="4" fill="url(#enamelCabinet)" stroke="#8b6938" stroke-width="1.8"/>
            <rect x="42" y="142" width="246" height="144" rx="3" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="3,2"/>
            <!-- Brass Label Frame on Door -->
            <rect x="86" y="168" width="158" height="36" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <rect x="92" y="174" width="146" height="24" rx="2" fill="url(#ivoryPaper)"/>
            <text x="165" y="191" text-anchor="middle" fill="#182220" font-size="14" font-weight="700" class="svg-mono">input.txt</text>
            <!-- Brass Drawer Pull Handle -->
            <path d="M 134 228 L 196 228 C 202 228 202 240 194 240 L 136 240 C 128 240 128 228 134 228 Z" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <circle cx="144" cy="234" r="2.2" fill="#3a2a14"/>
            <circle cx="186" cy="234" r="2.2" fill="#3a2a14"/>
            <text id="door-status-label" x="165" y="268" text-anchor="middle" fill="#edcc83" font-size="9.8" font-weight="700" class="svg-sans">档案仓闭合 · 待开启</text>
          </g>
        </g>

        <!-- Bottom-Left: File Handle Relay & Sandbox Guard -->
        <g transform="translate(32, 308)">
          <rect x="0" y="0" width="266" height="98" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <!-- Mechanical File-Port Valve Switch -->
          <g transform="translate(34, 52)">
            <rect x="-18" y="-26" width="36" height="44" rx="4" fill="#0d1412" stroke="#534a39" stroke-width="1"/>
            <g id="file-relay-lever" transform="rotate(-38)">
              <rect x="-2.6" y="-22" width="5.2" height="22" rx="1.6" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-22" r="4" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="file-relay-led" cx="0" cy="-32" r="3.4" fill="#2c3a34"/>
          </g>

          <text x="66" y="22" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans">档案访问生命周期</text>
          <text x="66" y="40" fill="#8ee6cd" font-size="9.2" class="svg-mono">1. fopen("input.txt", "r")</text>
          <text x="66" y="56" fill="#d9d1be" font-size="9.2" class="svg-mono">2. fscanf → 读 n 与 n 个数</text>
          <text x="66" y="72" fill="#d9d1be" font-size="9.2" class="svg-mono">3. fclose(fp) 释放句柄</text>
          <text id="vault-foot-note" x="66" y="89" fill="#b9f6a1" font-size="8.8" class="svg-sans">缺文件输出 NO 属合法通过分支</text>
        </g>

        <!-- ============================================================ -->
        <!-- CENTER ZONE: PAPER-TAPE READER & BIDIRECTIONAL ACCUMULATOR   -->
        <!-- (x: 326..752)                                                -->
        <!-- ============================================================ -->
        <rect x="326" y="64" width="426" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="333" y="71" width="412" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <!-- Center Header & Mode Indicator -->
        <rect x="342" y="75" width="236" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="345" y="78" width="230" height="16" rx="2" fill="#182220"/>
        <text x="460" y="90" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">机械日志读取与双向累加台</text>

        <rect id="center-mode-bg" x="586" y="76" width="150" height="20" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="center-mode-text" x="661" y="89.5" text-anchor="middle" fill="#8ee6cd" font-size="9.6" font-weight="700" class="svg-sans">教学示意</text>

        <!-- UPPER-CENTER: DEDICATED COUNT REGISTER (n DOES NOT ENTER SUM!) -->
        <g id="count-register" transform="translate(342, 104)">
          <rect id="count-box-bg" x="0" y="0" width="394" height="58" rx="6" fill="#101816" stroke="#635943" stroke-width="1.4"/>
          <!-- Brass Divider separating n from Sum -->
          <rect x="8" y="7" width="128" height="44" rx="4" fill="#1a2521" stroke="#9d7948" stroke-width="1.2"/>
          <text x="20" y="21" fill="#edcc83" font-size="8.8" font-weight="700" class="svg-mono">COUNT · n</text>
          <text id="count-n-val" x="108" y="38" text-anchor="middle" fill="#edcc83" font-size="24" font-weight="700" class="svg-mono">--</text>
          <text x="20" y="42" fill="#8ee6cd" font-size="8.2" class="svg-sans">读取个数</text>

          <!-- Explicit Rule Stamp: n does not join sum -->
          <text x="148" y="22" fill="#f4edda" font-size="10.2" font-weight="700" class="svg-sans">n 仅控制读取次数 · 不参与求和</text>
          <text id="count-progress-text" x="148" y="38" fill="#8ee6cd" font-size="9.4" class="svg-mono">已读: 0 / 3 个数据项</text>

          <!-- 3 Mechanical Loop Counter Pips -->
          <g transform="translate(148, 46)">
            <rect id="pip-0" x="0" y="0" width="68" height="6" rx="2" fill="#25322d" stroke="#4f5953" stroke-width="0.8"/>
            <rect id="pip-1" x="76" y="0" width="68" height="6" rx="2" fill="#25322d" stroke="#4f5953" stroke-width="0.8"/>
            <rect id="pip-2" x="152" y="0" width="68" height="6" rx="2" fill="#25322d" stroke="#4f5953" stroke-width="0.8"/>
          </g>
        </g>

        <!-- MIDDLE-CENTER: PUNCHED PAPER TAPE FEED TRACK & READER HEAD (y: 170..274) -->
        <rect x="336" y="170" width="406" height="104" rx="6" fill="url(#enamelRecess)" stroke="#4f493b" stroke-width="1.4"/>
        <!-- Brass Feed Conduit Bridge from Left Cabinet to Center Tape Track -->
        <rect x="304" y="206" width="36" height="32" rx="3" fill="url(#steelV)" stroke="#8b6938" stroke-width="1.3"/>
        <line x1="306" y1="222" x2="338" y2="222" stroke="#edcc83" stroke-width="1.4" stroke-dasharray="3,2"/>

        <!-- Guide Rollers -->
        <g id="tape-roller-l" transform="translate(352, 222)">
          <circle cx="0" cy="0" r="10" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#4c381e" stroke-width="1.4"/>
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#4c381e" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="3" fill="#182220"/>
        </g>
        <g id="tape-roller-r" transform="translate(726, 222)">
          <circle cx="0" cy="0" r="10" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#4c381e" stroke-width="1.4"/>
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#4c381e" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="3" fill="#182220"/>
        </g>

        <!-- Paper Tape Strip (Unfolds from Left Cabinet upon fopen!) -->
        <g clip-path="url(#tapeWindowClip)">
          <g id="paper-tape" transform="translate(-390, 0)">
            <!-- Continuous Ivory Tape Strip with Sprocket Holes -->
            <rect x="364" y="196" width="350" height="54" rx="4" fill="url(#ivoryPaper)" stroke="#8b6938" stroke-width="1.5"/>
            <!-- Sprocket Perforation Dots -->
            <g fill="#5b4d34" opacity="0.65">
              <circle cx="378" cy="202" r="2"/><circle cx="404" cy="202" r="2"/><circle cx="430" cy="202" r="2"/>
              <circle cx="456" cy="202" r="2"/><circle cx="482" cy="202" r="2"/><circle cx="508" cy="202" r="2"/>
              <circle cx="534" cy="202" r="2"/><circle cx="560" cy="202" r="2"/><circle cx="586" cy="202" r="2"/>
              <circle cx="612" cy="202" r="2"/><circle cx="638" cy="202" r="2"/><circle cx="664" cy="202" r="2"/>
              <circle cx="690" cy="202" r="2"/>
              <circle cx="378" cy="244" r="2"/><circle cx="404" cy="244" r="2"/><circle cx="430" cy="244" r="2"/>
              <circle cx="456" cy="244" r="2"/><circle cx="482" cy="244" r="2"/><circle cx="508" cy="244" r="2"/>
              <circle cx="534" cy="244" r="2"/><circle cx="560" cy="244" r="2"/><circle cx="586" cy="244" r="2"/>
              <circle cx="612" cy="244" r="2"/><circle cx="638" cy="244" r="2"/><circle cx="664" cy="244" r="2"/>
              <circle cx="690" cy="244" r="2"/>
            </g>

            <!-- Cell 0: Count Header n = 3 (Gold Tint to distinguish from Data!) -->
            <g transform="translate(376, 207)">
              <rect id="cell-bg-0" x="0" y="0" width="74" height="32" rx="3" fill="#e8d29c" stroke="#7c5d2d" stroke-width="1.3"/>
              <text x="10" y="12" fill="#5e4418" font-size="7.5" font-weight="700" class="svg-mono">n (数量)</text>
              <text x="50" y="25" text-anchor="middle" fill="#182220" font-size="16" font-weight="700" class="svg-mono">3</text>
            </g>

            <!-- Cell 1: Data #1 = 2 -->
            <g transform="translate(460, 207)">
              <rect id="cell-bg-1" x="0" y="0" width="74" height="32" rx="3" fill="#f7f0de" stroke="#857452" stroke-width="1.2"/>
              <text x="8" y="12" fill="#3a6659" font-size="7.5" font-weight="700" class="svg-mono">#1</text>
              <text x="42" y="25" text-anchor="middle" fill="#182220" font-size="16" font-weight="700" class="svg-mono">2</text>
            </g>

            <!-- Cell 2: Data #2 = 5 -->
            <g transform="translate(544, 207)">
              <rect id="cell-bg-2" x="0" y="0" width="74" height="32" rx="3" fill="#f7f0de" stroke="#857452" stroke-width="1.2"/>
              <text x="8" y="12" fill="#3a6659" font-size="7.5" font-weight="700" class="svg-mono">#2</text>
              <text x="42" y="25" text-anchor="middle" fill="#182220" font-size="16" font-weight="700" class="svg-mono">5</text>
            </g>

            <!-- Cell 3: Data #3 = -1 (Negative Data) -->
            <g transform="translate(628, 207)">
              <rect id="cell-bg-3" x="0" y="0" width="74" height="32" rx="3" fill="#f7f0de" stroke="#857452" stroke-width="1.2"/>
              <text x="8" y="12" fill="#9e4729" font-size="7.5" font-weight="700" class="svg-mono">#3</text>
              <text x="42" y="25" text-anchor="middle" fill="#7c2812" font-size="16" font-weight="700" class="svg-mono">-1</text>
            </g>
          </g>
        </g>

        <!-- Upper Reader Guide Rail & Sliding Brass Reader Head Carriage -->
        <line x1="354" y1="181" x2="724" y2="181" stroke="#635943" stroke-width="4" stroke-linecap="round"/>
        <line x1="354" y1="181" x2="724" y2="181" stroke="#edcc83" stroke-width="1.2" opacity="0.65"/>

        <g id="read-head" transform="translate(413, 181)">
          <!-- Optical/Mechanical Scan Beam -->
          <polygon id="scan-beam" points="-12,15 12,15 24,68 -24,68" fill="url(#haloSea)" opacity="0"/>
          <!-- Carriage Body -->
          <rect x="-18" y="-8" width="36" height="22" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
          <rect x="-11" y="-3" width="22" height="10" rx="2" fill="#182220"/>
          <circle id="head-led" cx="0" cy="2" r="3.4" fill="#2c3a34"/>
          <!-- Lower Needle Tip -->
          <polygon points="-5,14 5,14 0,22" fill="#edcc83" stroke="#4c381e" stroke-width="0.9"/>
        </g>

        <!-- LOWER-CENTER: BIDIRECTIONAL MECHANICAL ACCUMULATOR (y: 282..408) -->
        <g id="accumulator-deck" transform="translate(342, 282)">
          <rect id="accum-bg" x="0" y="0" width="394" height="126" rx="6" fill="#111a18" stroke="#534a39" stroke-width="1.3"/>

          <!-- Left: Bidirectional Toothed Brass Accumulator Wheel -->
          <g transform="translate(72, 64)">
            <circle cx="0" cy="0" r="46" fill="#0c1311" stroke="#635943" stroke-width="1.5"/>
            <ellipse id="accum-wheel-halo" cx="0" cy="0" rx="52" ry="52" fill="url(#haloGreen)" opacity="0"/>
            <!-- Rotating Gear Wheel (CW for +, CCW for -!) -->
            <g id="accum-wheel" transform="rotate(0)">
              <circle cx="0" cy="0" r="36" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.4"/>
              <g stroke="#4c381e" stroke-width="2.4">
                <line x1="-41" y1="0" x2="41" y2="0"/>
                <line x1="0" y1="-41" x2="0" y2="41"/>
                <line x1="-29" y1="-29" x2="29" y2="29"/>
                <line x1="-29" y1="29" x2="29" y2="-29"/>
              </g>
              <circle cx="0" cy="0" r="24" fill="#1a2622" stroke="#edcc83" stroke-width="1.3"/>
              <!-- Asymmetric Reference Spokes so CW/CCW spin is unmistakable -->
              <line x1="0" y1="-22" x2="0" y2="22" stroke="#9d7948" stroke-width="2.2"/>
              <line x1="-22" y1="0" x2="22" y2="0" stroke="#9d7948" stroke-width="2.2"/>
              <circle cx="0" cy="-16" r="3.4" fill="#b9f6a1"/>
              <circle cx="0" cy="0" r="6" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            </g>
            <!-- Direction Indicator Arc Badges -->
            <text id="dir-fwd-tag" x="34" y="-38" fill="#4f6159" font-size="8.5" font-weight="700" class="svg-mono">↻ +</text>
            <text id="dir-rev-tag" x="-52" y="-38" fill="#4f6159" font-size="8.5" font-weight="700" class="svg-mono">↺ -</text>
          </g>

          <!-- Center-Right: Accumulator Sum Drum & Analog Dial -->
          <g transform="translate(142, 12)">
            <text x="0" y="12" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">双向机械累加器 · sum</text>
            <rect id="accum-dir-pill" x="152" y="0" width="88" height="18" rx="9" fill="#182220" stroke="#635943" stroke-width="1"/>
            <text id="accum-dir-text" x="196" y="12.5" text-anchor="middle" fill="#8ee6cd" font-size="8.8" font-weight="700" class="svg-sans">待机归零</text>

            <!-- Digital Mechanical Sum Drum -->
            <rect x="0" y="24" width="112" height="44" rx="5" fill="#0b1110" stroke="#9d7948" stroke-width="1.3"/>
            <text x="10" y="38" fill="#8ee6cd" font-size="8.2" class="svg-mono">SUM</text>
            <text id="sum-drum-val" x="66" y="57" text-anchor="middle" fill="#b9f6a1" font-size="28" font-weight="700" class="svg-mono">0</text>

            <!-- Analog Gauge (-2 to 10) -->
            <g transform="translate(182, 58)">
              <path d="M -44 0 A 44 44 0 0 1 44 0" fill="none" stroke="#3c4943" stroke-width="6" stroke-linecap="round"/>
              <path d="M -44 0 A 44 44 0 0 1 -22 -38" fill="none" stroke="#945039" stroke-width="4" stroke-linecap="round"/>
              <path d="M -22 -38 A 44 44 0 0 1 44 0" fill="none" stroke="#63876e" stroke-width="4" stroke-linecap="round"/>
              <text x="-46" y="11" text-anchor="middle" fill="#fb9873" font-size="7.5" class="svg-mono">-2</text>
              <text x="-22" y="-42" text-anchor="middle" fill="#d4ccb8" font-size="7.5" class="svg-mono">0</text>
              <text x="12" y="-44" text-anchor="middle" fill="#edcc83" font-size="7.5" class="svg-mono">6</text>
              <text x="46" y="11" text-anchor="middle" fill="#b9f6a1" font-size="7.5" class="svg-mono">10</text>
              <g id="sum-needle" transform="rotate(-60)">
                <line x1="0" y1="3" x2="0" y2="-38" stroke="#edcc83" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="0" cy="0" r="4.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              </g>
            </g>

            <!-- Step-by-step Formula Narrative Strip -->
            <rect x="0" y="76" width="240" height="30" rx="4" fill="#17221e" stroke="#464438" stroke-width="1"/>
            <circle id="accum-step-led" cx="12" cy="91" r="3.8" fill="#2c3a34"/>
            <text id="accum-step-text" x="23" y="94.5" fill="#f4edda" font-size="9.5" class="svg-mono">sum = 0 (等待读取输入)</text>
          </g>
        </g>

        <!-- ============================================================ -->
        <!-- RIGHT ZONE: STDOUT CONSOLE & ARCHIVE VERIFICATION (x:764..1144) -->
        <!-- ============================================================ -->
        <rect x="764" y="64" width="380" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--desk-edge)" stroke-width="2"/>
        <rect x="771" y="71" width="366" height="344" rx="6" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.45"/>

        <rect x="780" y="75" width="348" height="20" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="783" y="77.5" width="342" height="15" rx="2" fill="#182220"/>
        <text x="954" y="88.5" text-anchor="middle" fill="#edcc83" font-size="10.8" font-weight="700" class="svg-sans">标准输出控制台 · 档案验收工位</text>

        <!-- ALWAYS-VISIBLE PUBLIC SAMPLE 1 STATUS BAR (Strictly ABOVE Sealing Shutter!) -->
        <g id="public-bar" transform="translate(780, 99)">
          <rect x="0" y="0" width="348" height="34" rx="4" fill="#121b18" stroke="#635943" stroke-width="1.2"/>
          <text x="10" y="13.5" fill="#edcc83" font-size="8.8" font-weight="700" class="svg-sans">公开首例 public-01</text>
          <text id="pub-io-line" x="10" y="27" fill="#8ee6cd" font-size="9.2" class="svg-mono">input.txt: 3 2 5 -1 → stdout: 6</text>
          <circle id="pub-lamp-halo" cx="288" cy="17" r="15" fill="url(#haloGreen)" opacity="0"/>
          <circle id="pub-lamp" cx="288" cy="17" r="7" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>
          <text id="pub-lamp-label" x="321" y="20.5" text-anchor="middle" fill="#d9d1be" font-size="9" font-weight="700" class="svg-sans">待检</text>
        </g>

        <!-- Brass Data Bus Bridge from Center Accumulator to Right Stdout Console -->
        <rect x="748" y="330" width="24" height="24" rx="3" fill="url(#steelV)" stroke="#8b6938" stroke-width="1.2"/>
        <line id="bus-out-line" x1="742" y1="342" x2="782" y2="342" stroke="#635943" stroke-width="3.5"/>

        <!-- RIGHT VERIFICATION BAY (Covered by opaque shutter in hidden_fail!) -->
        <!-- 1. Standard Output Teletype Console (y: 144..262) -->
        <g id="stdout-console" transform="translate(780, 144)">
          <rect id="stdout-frame" x="0" y="0" width="348" height="118" rx="6" fill="#101816" stroke="#635943" stroke-width="1.5"/>
          <text x="12" y="17" fill="#edcc83" font-size="9.4" font-weight="700" class="svg-mono">STDOUT · 标准输出终端</text>
          <text id="stdout-expect-tag" x="336" y="17" text-anchor="end" fill="#8ee6cd" font-size="9" class="svg-mono">期望: 6</text>

          <!-- Ivory Teletype Paper Window -->
          <rect x="14" y="26" width="320" height="58" rx="4" fill="url(#ivoryPaper)" stroke="#7c5d2d" stroke-width="1.4"/>
          <line x1="22" y1="36" x2="326" y2="36" stroke="#cbb98f" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="24" y="49" fill="#5b4d34" font-size="8.5" font-weight="700" class="svg-mono">&gt; ./a8_01_station</text>
          <text id="stdout-value" x="174" y="74" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">--</text>

          <!-- Output Diff / Status Line -->
          <circle id="stdout-led" cx="22" cy="100" r="4" fill="#2c3a34"/>
          <text id="stdout-sub" x="33" y="103.5" fill="#d9d1be" font-size="9.4" class="svg-sans">等待读取并汇总后输出到标准输出</text>
        </g>

        <!-- 2. File Access Port Closure Mechanism (fclose Valve, y: 270..348) -->
        <g id="fclose-panel" transform="translate(780, 270)">
          <rect id="fclose-bg" x="0" y="0" width="348" height="78" rx="6" fill="#111a18" stroke="#534a39" stroke-width="1.3"/>
          <text x="12" y="17" fill="#edcc83" font-size="9.4" font-weight="700" class="svg-sans">文件访问接口 · FILE *fp 阀门</text>

          <!-- Rotary Brass Handle Valve -->
          <g transform="translate(46, 48)">
            <circle cx="0" cy="0" r="20" fill="#0c1311" stroke="#635943" stroke-width="1.3"/>
            <g id="fp-valve-wheel" transform="rotate(0)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="url(#brassV)" stroke-width="3.2"/>
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#edcc83" stroke-width="2.2"/>
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#edcc83" stroke-width="2.2"/>
              <circle cx="0" cy="0" r="4" fill="#edcc83"/>
            </g>
          </g>

          <rect x="82" y="28" width="252" height="40" rx="4" fill="#182320" stroke="#454d47" stroke-width="1"/>
          <circle id="fp-port-led" cx="96" cy="48" r="4.5" fill="#4a5852"/>
          <text id="fp-port-title" x="108" y="44" fill="#f4edda" font-size="10.2" font-weight="700" class="svg-mono">fp: IDLE (未接入)</text>
          <text id="fp-port-sub" x="108" y="59" fill="#8ee6cd" font-size="8.8" class="svg-sans">读取完毕须关闭接口，保持原档案完好</text>
        </g>

        <!-- 3. Lower-Right Workstation Acceptance Card (y: 356..412) -->
        <rect id="accept-card-bg" x="780" y="356" width="348" height="56" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.3"/>
        <circle id="accept-halo" cx="802" cy="384" r="16" fill="url(#haloGreen)" opacity="0"/>
        <circle id="accept-led" cx="802" cy="384" r="6" fill="#2a3832" stroke="#8b693b" stroke-width="1.2"/>
        <text id="accept-title" x="818" y="378" fill="#f4edda" font-size="11.5" font-weight="700" class="svg-sans">档案读取工位待检</text>
        <text id="accept-line1" x="818" y="398" fill="#8ee6cd" font-size="9.4" class="svg-mono">stdout 期望: 6 (缺文件时期望: NO)</text>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: DATA PULSE CAPSULES & FAULT OVERLAYS                    -->
      <!-- ================================================================ -->
      <g id="layer-overlays">
        <!-- Animated Token Pulse Capsule (travels from paper tape to n or sum!) -->
        <g id="data-capsule" transform="translate(413, 222)" opacity="0">
          <circle id="capsule-halo" cx="0" cy="0" r="20" fill="url(#haloGold)" opacity="0.65"/>
          <rect x="-18" y="-12" width="36" height="24" rx="12" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
          <text id="capsule-text" x="0" y="4.5" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">3</text>
        </g>

        <!-- Runtime Error Reader-Track Mechanical Brake -->
        <g id="reader-brake" transform="translate(538, 222)" opacity="0">
          <rect x="-24" y="-34" width="48" height="9" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-24" y="25" width="48" height="9" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-28" y1="-22" x2="-42" y2="-34"/><line x1="28" y1="-22" x2="42" y2="-34"/>
            <line x1="-28" y1="22" x2="-42" y2="34"/><line x1="28" y1="22" x2="42" y2="34"/>
          </g>
        </g>

        <!-- Compile Error Cold Lockout Overlay (1.15s) -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -36)">
            <rect x="334" y="188" width="410" height="12" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="334" y="308" width="410" height="12" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="418" y="210" width="242" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="424" y="216" width="230" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="539" y="244" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="539" y="266" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">档案读取台未通电 · 卷宗仓未开启</text>
            <text x="539" y="282" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- Runtime Error Brake Banner -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="414" y="294" width="250" height="80" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="539" y="322" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="539" y="343" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">纸带读取机构中途刹停 · 执行中止</text>
          <text x="539" y="360" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-sans">未定位具体错误原因（注：缺文件输出NO非运行失败）</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail       -->
      <!-- ================================================================ -->
      <g id="layer-seal-shutter">
        <g clip-path="url(#shutterBayClip)">
          <g id="hidden-seal-shutter" transform="translate(0, -286)">
            <rect x="772" y="136" width="360" height="280" fill="#261d13"/>
            <rect x="774" y="138" width="356" height="276" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2.2"/>
            <g stroke="#4a361b" stroke-width="1.5">
              <line x1="776" y1="164" x2="1128" y2="164"/>
              <line x1="776" y1="190" x2="1128" y2="190"/>
              <line x1="776" y1="364" x2="1128" y2="364"/>
              <line x1="776" y1="390" x2="1128" y2="390"/>
            </g>
            <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
              <circle cx="790" cy="151" r="4"/><circle cx="1114" cy="151" r="4"/>
              <circle cx="790" cy="402" r="4"/><circle cx="1114" cy="402" r="4"/>
            </g>
            <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
            <rect x="812" y="208" width="280" height="134" rx="6" fill="#182220" stroke="#edcc83" stroke-width="2"/>
            <text x="952" y="234" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
            <text id="sealed-count-text" x="952" y="282" text-anchor="middle" fill="#f4edda" font-size="34" font-weight="700" class="svg-mono">1 / 8</text>
            <text x="952" y="304" text-anchor="middle" fill="#9d7948" font-size="10" class="svg-mono">passed / total · 离线模拟预览</text>
            <rect x="872" y="314" width="160" height="17" rx="8.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.2"/>
            <text x="952" y="326" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
            <rect x="907" y="398" width="90" height="9" rx="3.5" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
          </g>
        </g>
        <rect x="772" y="133" width="360" height="6" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS PLINTH (y: 424..460)         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskPlinth)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.8" opacity="0.78"/>

        <rect x="16" y="433" width="298" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="165" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE I · 虚拟档案 input.txt (只读不消耗)</text>

        <rect x="326" y="433" width="426" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="539" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE II · 先读 n=3 计次 · 再读 2, 5, -1 双向累加</text>

        <rect x="764" y="433" width="380" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="954" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="10" class="svg-mono">STAGE III · stdout=6 · fclose 关闭访问接口</text>
      </g>
    </svg>
`,Se=`<svg id="reportStage" class="stage-svg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A8-02 生成巡检报告机械印制舞台">
        <defs>
          <linearGradient id="bgWorkshop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#141e1c" />
            <stop offset="50%" stop-color="#182220" />
            <stop offset="100%" stop-color="#111816" />
          </linearGradient>

          <linearGradient id="enamelBox" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#27362e" />
            <stop offset="100%" stop-color="#1b2621" />
          </linearGradient>

          <linearGradient id="darkSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2a3531" />
            <stop offset="50%" stop-color="#1d2623" />
            <stop offset="100%" stop-color="#141b19" />
          </linearGradient>

          <linearGradient id="brassBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#edcc83" />
            <stop offset="50%" stop-color="#b48a4c" />
            <stop offset="100%" stop-color="#78592c" />
          </linearGradient>

          <linearGradient id="brassDrum" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9e7a46" />
            <stop offset="28%" stop-color="#edcc83" />
            <stop offset="68%" stop-color="#b58d50" />
            <stop offset="100%" stop-color="#6b4e26" />
          </linearGradient>

          <linearGradient id="inkRollerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2e3b38" />
            <stop offset="45%" stop-color="#182220" />
            <stop offset="100%" stop-color="#0d1312" />
          </linearGradient>

          <linearGradient id="paperSheet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#faf5e6" />
            <stop offset="75%" stop-color="#f4edda" />
            <stop offset="100%" stop-color="#e3d8bc" />
          </linearGradient>

          <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7f1e0" />
            <stop offset="100%" stop-color="#dfd3b6" />
          </linearGradient>

          <linearGradient id="energyGreen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#69b88a" />
            <stop offset="100%" stop-color="#b9f6a1" />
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

          <pattern id="workshopGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#635943" stroke-width="0.5" stroke-opacity="0.18" />
          </pattern>

          <filter id="glowGreen" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowRust" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="stageClip">
            <rect x="0" y="0" width="1160" height="460" rx="4" />
          </clipPath>

          <clipPath id="paperWindowClip">
            <rect x="832" y="138" width="288" height="114" rx="4" />
          </clipPath>

          <clipPath id="printerPaperClip">
            <rect x="520" y="246" width="240" height="118" rx="3" />
          </clipPath>
        </defs>

        <g clip-path="url(#stageClip)">
          <!-- ========== 0. 背景层：工坊钢梁与工业纹理 ========== -->
          <rect x="0" y="0" width="1160" height="460" fill="url(#bgWorkshop)" />
          <rect x="0" y="54" width="1160" height="354" fill="url(#workshopGrid)" />

          <!-- 顶部桁架与齿轮远景装饰 -->
          <g opacity="0.48">
            <path d="M0 54 L1160 54 M0 62 L1160 62" stroke="#635943" stroke-width="1.2" />
            <path d="M320 62 L320 406 M804 62 L804 406" stroke="#635943" stroke-width="1" stroke-dasharray="4 6" stroke-opacity="0.45" />
          </g>

          <!-- ========== 1. 顶部主铭牌与状态栏 ========== -->
          <g id="topBar">
            <rect x="0" y="0" width="1160" height="54" fill="#151f1c" />
            <line x1="0" y1="53.5" x2="1160" y2="53.5" stroke="#9d7948" stroke-width="1.5" />

            <rect x="18" y="9" width="332" height="36" rx="4" fill="url(#enamelBox)" stroke="#9d7948" stroke-width="1.4" />
            <circle cx="26" cy="17" r="2" fill="#edcc83" />
            <circle cx="342" cy="17" r="2" fill="#edcc83" />
            <circle cx="26" cy="37" r="2" fill="#edcc83" />
            <circle cx="342" cy="37" r="2" fill="#edcc83" />
            <text x="38" y="25" class="svg-sans" font-size="13.5" font-weight="700" fill="#edcc83" letter-spacing="0.6">中央巡检报告印制工坊 · E-A8-02</text>
            <text x="38" y="40" class="svg-mono" font-size="10.2" fill="#b7ae98">stdin → max(a[0..n-1]) → fopen("result.txt","w")</text>

            <rect x="366" y="10" width="424" height="34" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.2" />
            <circle id="headerLamp" cx="384" cy="27" r="5.5" fill="#8ee6cd" />
            <text id="headerTitle" x="398" y="25" class="svg-sans" font-size="12.5" font-weight="700" fill="#f4edda">教学示意 · 最大值检测与巡检报告印制</text>
            <text id="headerSub" x="398" y="39" class="svg-sans" font-size="10.2" fill="#b7ae98">逐元素检测与印制过程仅为教学示意，非玩家程序真实追踪</text>

            <rect x="804" y="10" width="338" height="34" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.2" />
            <text x="818" y="25" class="svg-sans" font-size="10.8" fill="#c8bfa6">当前展示性质</text>
            <text id="headerDataKind" x="818" y="39" class="svg-mono" font-size="10.2" fill="#edcc83">TEACHING DEMO · 公开样例 (4)</text>
            <rect id="headerLockPill" x="1044" y="16" width="88" height="22" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1.1" />
            <text id="headerLockText" x="1088" y="31" text-anchor="middle" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">工坊锁定</text>
          </g>

          <!-- ========== 2. 左侧：标准输入数据接收站 (x: 18..304, y: 68..400) ========== -->
          <g id="leftStdinStation">
            <rect x="18" y="68" width="286" height="332" rx="6" fill="url(#enamelBox)" stroke="#635943" stroke-width="1.5" />
            <rect x="18" y="68" width="286" height="30" rx="6" fill="#1b2621" />
            <line x1="18" y1="98" x2="304" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="32" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">左侧｜标准输入数据接收站</text>
            <text x="292" y="88" text-anchor="end" class="svg-mono" font-size="10.5" fill="#8ee6cd">stdin</text>

            <!-- n 计数铭牌 -->
            <rect x="30" y="106" width="262" height="26" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1" />
            <text x="42" y="123" class="svg-mono" font-size="11" fill="#c8bfa6">读取数量 n =</text>
            <text id="stdinCountText" x="128" y="123" class="svg-mono" font-size="12.5" font-weight="700" fill="#edcc83">4</text>
            <text x="282" y="123" text-anchor="end" class="svg-sans" font-size="10" fill="#8ee6cd">n ≥ 1 · 不初始化为 0</text>

            <!-- 4个数据单元容器 (2, 6, 1, 6) -->
            <g id="stdinUnit0" transform="translate(30, 142)">
              <rect class="unit-box" x="0" y="0" width="262" height="44" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.3" />
              <rect x="8" y="8" width="58" height="28" rx="3" fill="#131b18" stroke="#635943" stroke-width="0.9" />
              <text x="37" y="26" text-anchor="middle" class="svg-mono" font-size="11" fill="#9d7948">a[0]</text>
              <rect x="76" y="7" width="102" height="30" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text id="stdinVal0" x="127" y="28" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#182220">2</text>
              <text id="stdinTag0" x="250" y="26" text-anchor="end" class="svg-sans" font-size="10.2" fill="#8ee6cd">待扫描</text>
            </g>

            <g id="stdinUnit1" transform="translate(30, 194)">
              <rect class="unit-box" x="0" y="0" width="262" height="44" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.3" />
              <rect x="8" y="8" width="58" height="28" rx="3" fill="#131b18" stroke="#635943" stroke-width="0.9" />
              <text x="37" y="26" text-anchor="middle" class="svg-mono" font-size="11" fill="#9d7948">a[1]</text>
              <rect x="76" y="7" width="102" height="30" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text id="stdinVal1" x="127" y="28" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#182220">6</text>
              <text id="stdinTag1" x="250" y="26" text-anchor="end" class="svg-sans" font-size="10.2" fill="#8ee6cd">待扫描</text>
            </g>

            <g id="stdinUnit2" transform="translate(30, 246)">
              <rect class="unit-box" x="0" y="0" width="262" height="44" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.3" />
              <rect x="8" y="8" width="58" height="28" rx="3" fill="#131b18" stroke="#635943" stroke-width="0.9" />
              <text x="37" y="26" text-anchor="middle" class="svg-mono" font-size="11" fill="#9d7948">a[2]</text>
              <rect x="76" y="7" width="102" height="30" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text id="stdinVal2" x="127" y="28" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#182220">1</text>
              <text id="stdinTag2" x="250" y="26" text-anchor="end" class="svg-sans" font-size="10.2" fill="#8ee6cd">待扫描</text>
            </g>

            <g id="stdinUnit3" transform="translate(30, 298)">
              <rect class="unit-box" x="0" y="0" width="262" height="44" rx="4" fill="#1a2521" stroke="#635943" stroke-width="1.3" />
              <rect x="8" y="8" width="58" height="28" rx="3" fill="#131b18" stroke="#635943" stroke-width="0.9" />
              <text x="37" y="26" text-anchor="middle" class="svg-mono" font-size="11" fill="#9d7948">a[3]</text>
              <rect x="76" y="7" width="102" height="30" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1" />
              <text id="stdinVal3" x="127" y="28" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#182220">6</text>
              <text id="stdinTag3" x="250" y="26" text-anchor="end" class="svg-sans" font-size="10.2" fill="#8ee6cd">待扫描</text>
            </g>

            <!-- 底部控制台对比提示槽（明确区分 stdout 与文件输出） -->
            <rect x="30" y="352" width="262" height="38" rx="4" fill="#131b18" stroke="#635943" stroke-width="1" stroke-dasharray="3 3" />
            <circle id="stdoutLamp" cx="44" cy="371" r="4.5" fill="#3a4540" />
            <text x="56" y="368" class="svg-mono" font-size="10" fill="#b7ae98">stdout 控制台（非本关验收目标）</text>
            <text id="stdoutStatusText" x="56" y="383" class="svg-sans" font-size="10" fill="#7c877c">静默 · 结果须写入右侧 result.txt</text>

            <!-- 左侧扫描游标（沿 4 个单元垂直滑行） -->
            <g id="scanPointer" transform="translate(296, 164)" opacity="0">
              <polygon points="0,0 14,-8 14,8" fill="#edcc83" stroke="#182220" stroke-width="1" />
              <rect x="14" y="-5" width="10" height="10" rx="2" fill="#8ee6cd" />
            </g>
          </g>

          <!-- ========== 3. 中央：最大值检测及报告排字装置 (x: 320..796, y: 68..400) ========== -->
          <g id="centerPrinterStation">
            <rect x="320" y="68" width="476" height="332" rx="6" fill="url(#darkSteel)" stroke="#635943" stroke-width="1.5" />
            <rect x="320" y="68" width="476" height="30" rx="6" fill="#1b2621" />
            <line x1="320" y1="98" x2="796" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="334" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">中央｜最大值检测及报告排字印制装置</text>
            <text x="782" y="88" text-anchor="end" class="svg-mono" font-size="10.2" fill="#b9f6a1">MAX → TYPESET → PRINT</text>

            <!-- 3.1 上半区：候选最大值保持槽 + 比较机械臂 (y: 108..214) -->
            <g id="maxDetectorUnit" transform="translate(336, 108)">
              <rect x="0" y="0" width="444" height="104" rx="5" fill="#182220" stroke="#9d7948" stroke-width="1.3" />
              <circle cx="8" cy="8" r="2" fill="#9d7948" />
              <circle cx="436" cy="8" r="2" fill="#9d7948" />
              <circle cx="8" cy="96" r="2" fill="#9d7948" />
              <circle cx="436" cy="96" r="2" fill="#9d7948" />

              <!-- 当前扫描值读入槽 -->
              <rect x="14" y="14" width="114" height="76" rx="4" fill="#121a18" stroke="#635943" stroke-width="1.1" />
              <text x="71" y="30" text-anchor="middle" class="svg-sans" font-size="10.2" fill="#c8bfa6">当前扫描单元</text>
              <text id="curScanVal" x="71" y="61" text-anchor="middle" class="svg-mono" font-size="25" font-weight="700" fill="#8ee6cd">--</text>
              <text id="curScanIdx" x="71" y="80" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#9d7948">a[--]</text>

              <!-- 比较机械臂连杆与判定铭牌 -->
              <g transform="translate(212, 52)">
                <!-- 黄铜连杆底座 -->
                <rect x="-74" y="-6" width="148" height="12" rx="3" fill="#131c19" stroke="#635943" stroke-width="1" />
                <!-- 摆动比较臂 -->
                <g id="compareArm" transform="rotate(0)">
                  <rect x="-52" y="-3.5" width="104" height="7" rx="3" fill="url(#brassBar)" stroke="#182220" stroke-width="0.9" />
                  <circle cx="-46" cy="0" r="3" fill="#8ee6cd" />
                  <circle cx="46" cy="0" r="3" fill="#edcc83" />
                </g>
                <circle cx="0" cy="0" r="16" fill="#233029" stroke="#edcc83" stroke-width="1.6" />
                <text id="compareOpText" x="0" y="5" text-anchor="middle" class="svg-mono" font-size="13" font-weight="700" fill="#edcc83">&gt;?</text>
                <text id="compareVerdict" x="0" y="34" text-anchor="middle" class="svg-sans" font-size="10.2" fill="#c8bfa6">等待首元素入槽</text>
              </g>

              <!-- 候选最大值保持槽 -->
              <rect id="maxSlotFrame" x="296" y="14" width="134" height="76" rx="4" fill="#121a18" stroke="#edcc83" stroke-width="1.4" />
              <text x="363" y="30" text-anchor="middle" class="svg-sans" font-size="10.2" font-weight="700" fill="#edcc83">候选最大值 max</text>
              <text id="maxValText" x="363" y="61" text-anchor="middle" class="svg-mono" font-size="26" font-weight="700" fill="#b9f6a1">--</text>
              <text id="maxTrailText" x="363" y="80" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#b7ae98">轨迹: --</text>
            </g>

            <!-- 3.2 下半区：数字排字轮 + 黄铜印制滚筒 + 墨轮 + 卷纸传动轴 + 换行传动机构 (y: 222..388) -->
            <g id="printingPressUnit" transform="translate(336, 222)">
              <rect x="0" y="0" width="444" height="166" rx="5" fill="#161f1d" stroke="#635943" stroke-width="1.3" />

              <!-- 左侧：黄铜数字排字轮 (x: 16..158) -->
              <rect x="14" y="12" width="144" height="142" rx="4" fill="#121917" stroke="#9d7948" stroke-width="1.2" />
              <text x="86" y="28" text-anchor="middle" class="svg-sans" font-size="10.8" font-weight="700" fill="#edcc83">数字排字轮</text>

              <!-- 机械排字转轮 -->
              <g id="typesetWheel" transform="translate(86, 86)">
                <circle r="44" fill="#233029" stroke="#9d7948" stroke-width="2.2" />
                <circle r="34" fill="#17201d" stroke="#635943" stroke-width="1.2" stroke-dasharray="6 4" />
                <!-- 轮辐 -->
                <g id="typesetSpokes" transform="rotate(0)">
                  <line x1="-34" y1="0" x2="34" y2="0" stroke="#9d7948" stroke-width="2" />
                  <line x1="0" y1="-34" x2="0" y2="34" stroke="#9d7948" stroke-width="2" />
                  <line x1="-24" y1="-24" x2="24" y2="24" stroke="#635943" stroke-width="1.4" />
                  <line x1="-24" y1="24" x2="24" y2="-24" stroke="#635943" stroke-width="1.4" />
                </g>
                <!-- 活字模印窗口 -->
                <rect x="-24" y="-17" width="48" height="34" rx="4" fill="url(#ivoryPlate)" stroke="#edcc83" stroke-width="1.8" />
                <text id="typesetChar" x="0" y="7" text-anchor="middle" class="svg-mono" font-size="21" font-weight="700" fill="#182220">--</text>
              </g>
              <text id="typesetStatus" x="86" y="146" text-anchor="middle" class="svg-sans" font-size="9.8" fill="#8ee6cd">待排字锁定</text>

              <!-- 排字传力推杆 (连接排字轮 -> 印制滚筒) -->
              <rect id="typesetLinkBar" x="158" y="80" width="28" height="12" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />

              <!-- 右侧：工业卷纸印制机芯 (x: 186..430) -->
              <rect x="184" y="12" width="246" height="142" rx="4" fill="#121917" stroke="#9d7948" stroke-width="1.2" />
              <text x="196" y="28" class="svg-sans" font-size="10.8" font-weight="700" fill="#edcc83">黄铜印制滚筒 · 墨轮 · 换行传动</text>

              <!-- 卷纸传动轴（底部供纸卷） -->
              <g id="paperRollSpool" transform="translate(220, 126)">
                <circle r="18" fill="url(#paperSheet)" stroke="#9d7948" stroke-width="1.6" />
                <g id="spoolSpokes" transform="rotate(0)">
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#9d7948" stroke-width="1.6" />
                  <line x1="0" y1="-12" x2="0" y2="12" stroke="#9d7948" stroke-width="1.6" />
                </g>
                <circle r="5" fill="#233029" stroke="#edcc83" stroke-width="1.2" />
              </g>
              <text x="220" y="150" text-anchor="middle" class="svg-sans" font-size="8.8" fill="#b7ae98">卷纸轴</text>

              <!-- 移动印制纸带（穿行于滚筒并向右送往 result.txt） -->
              <g id="pressPaperStrip" transform="translate(238, 66)">
                <rect x="0" y="0" width="164" height="54" rx="2" fill="url(#paperSheet)" stroke="#9d7948" stroke-width="1" opacity="0.95" />
                <!-- 走纸虚线刻度 -->
                <line x1="8" y1="26" x2="156" y2="26" stroke="#c8bfa6" stroke-width="0.8" stroke-dasharray="3 3" />
                <text id="pressPaperVal" x="52" y="21" class="svg-mono" font-size="16" font-weight="700" fill="#182220" opacity="0">6</text>
                <!-- 机械换行光标指示（第2行行首） -->
                <g id="pressPaperLF" opacity="0">
                  <path d="M74 15 L84 15 L84 37 L54 37 M60 33 L54 37 L60 41" fill="none" stroke="#2d6e4e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  <text x="90" y="41" class="svg-sans" font-size="9.5" font-weight="700" fill="#2d6e4e">换行进纸(LF)</text>
                </g>
              </g>

              <!-- 墨轮（上方贴合压印） -->
              <g id="inkRoller" transform="translate(278, 48)">
                <rect x="-34" y="-9" width="68" height="18" rx="6" fill="url(#inkRollerGrad)" stroke="#635943" stroke-width="1.2" />
                <line x1="-26" y1="0" x2="26" y2="0" stroke="#8ee6cd" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.65" />
              </g>

              <!-- 黄铜印制滚筒（主压印机构，印制时下压微动） -->
              <g id="brassPrintDrum" transform="translate(278, 66)">
                <rect x="-38" y="-12" width="76" height="24" rx="4" fill="url(#brassDrum)" stroke="#182220" stroke-width="1.3" />
                <line x1="-32" y1="-4" x2="32" y2="-4" stroke="#f7e8be" stroke-width="1" stroke-opacity="0.5" />
                <text id="drumStampText" x="0" y="5" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="#182220">STAMP</text>
              </g>

              <!-- 换行传动棘轮（右侧负责将纸张推进一行，体现 \\n 为控制换行动作） -->
              <g id="lineFeedRatchet" transform="translate(394, 92)">
                <circle r="20" fill="#233029" stroke="#edcc83" stroke-width="1.8" />
                <g id="ratchetTeeth" transform="rotate(0)">
                  <line x1="-16" y1="0" x2="16" y2="0" stroke="#edcc83" stroke-width="2" />
                  <line x1="0" y1="-16" x2="0" y2="16" stroke="#edcc83" stroke-width="2" />
                  <line x1="-11" y1="-11" x2="11" y2="11" stroke="#9d7948" stroke-width="1.6" />
                  <line x1="-11" y1="11" x2="11" y2="-11" stroke="#9d7948" stroke-width="1.6" />
                </g>
                <circle r="6" fill="#182220" stroke="#8ee6cd" stroke-width="1.4" />
              </g>
              <text id="ratchetLabel" x="394" y="126" text-anchor="middle" class="svg-sans" font-size="9.5" fill="#8ee6cd">换行棘轮</text>
              <text x="394" y="139" text-anchor="middle" class="svg-mono" font-size="8.5" fill="#b7ae98">LF (0x0A)</text>

              <!-- 文件写入传输导管（明确指向右侧 result.txt，不走 stdout） -->
              <path id="fileWriteArrow" d="M430 92 L468 92" fill="none" stroke="#b9f6a1" stroke-width="3" stroke-dasharray="6 4" opacity="0.25" />
            </g>

            <!-- 运行抱闸叠层（runtime_error） -->
            <g id="runtimeBrakeLayer" opacity="0">
              <rect x="442" y="218" width="232" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.5" />
              <rect x="442" y="294" width="232" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.5" />
              <rect x="422" y="242" width="272" height="46" rx="5" fill="#2c1916" stroke="#fb9873" stroke-width="1.8" />
              <text x="558" y="262" text-anchor="middle" class="svg-sans" font-size="13.5" font-weight="700" fill="#fb9873">机械中途抱闸 · 运行异常</text>
              <text x="558" y="280" text-anchor="middle" class="svg-sans" font-size="10.2" fill="#f4edda">不虚构具体错误原因或出错位置</text>
            </g>

            <!-- 编译拒签叠层（compile_error） -->
            <g id="compileLockLayer" opacity="0">
              <rect x="330" y="104" width="456" height="288" rx="5" fill="#121918" fill-opacity="0.84" stroke="#fb9873" stroke-width="1.6" />
              <rect x="392" y="206" width="332" height="82" rx="5" fill="#231917" stroke="#fb9873" stroke-width="2" />
              <text x="558" y="238" text-anchor="middle" class="svg-sans" font-size="15" font-weight="700" fill="#fb9873">编译冷态拒签 · 印制机构保持锁定</text>
              <text x="558" y="263" text-anchor="middle" class="svg-sans" font-size="11.2" fill="#f4edda">源码未通过编译检查，未启动数据扫描与文件写入</text>
            </g>
          </g>

          <!-- ========== 4. 右侧：虚拟报告文件归档仓 (x: 812..1142, y: 68..400) ========== -->
          <g id="rightArchiveBay">
            <rect x="812" y="68" width="330" height="332" rx="6" fill="url(#enamelBox)" stroke="#635943" stroke-width="1.5" />
            <rect x="812" y="68" width="330" height="30" rx="6" fill="#1b2621" />
            <line x1="812" y1="98" x2="1142" y2="98" stroke="#9d7948" stroke-width="1.2" />
            <text x="826" y="88" class="svg-sans" font-size="12.5" font-weight="700" fill="#edcc83">右侧｜虚拟报告文件归档仓</text>
            <text x="1128" y="88" text-anchor="end" class="svg-mono" font-size="10.2" fill="#b9f6a1">FILE I/O</text>

            <!-- 4.1 result.txt 文件铭牌 -->
            <g transform="translate(826, 106)">
              <rect x="0" y="0" width="302" height="26" rx="4" fill="#141e1b" stroke="#9d7948" stroke-width="1.2" />
              <circle id="fileOpenLamp" cx="15" cy="13" r="4.5" fill="#3a4540" />
              <text x="28" y="17" class="svg-mono" font-size="12.5" font-weight="700" fill="#edcc83">result.txt</text>
              <text id="fileHandleTag" x="292" y="17" text-anchor="end" class="svg-mono" font-size="10" fill="#b7ae98">HANDLE: IDLE</text>
            </g>

            <!-- 4.2 报告纸张展示窗口 (严格表现真实的换行，而非打印 "\\n" 字符) -->
            <g id="reportPaperWindow">
              <rect x="826" y="138" width="302" height="122" rx="5" fill="#111816" stroke="#635943" stroke-width="1.3" />
              <g clip-path="url(#paperWindowClip)">
                <!-- 可滑动送入的报告纸张 -->
                <g id="archivePaperCard" transform="translate(838, 258)">
                  <rect x="0" y="0" width="278" height="104" rx="3" fill="url(#paperSheet)" stroke="#9d7948" stroke-width="1.2" />
                  <!-- 报告抬头纹饰 -->
                  <rect x="0" y="0" width="278" height="20" fill="#dfd3b6" />
                  <text x="10" y="14" class="svg-mono" font-size="9.2" font-weight="700" fill="#5b4e37">SKYPORT INSPECTION REPORT · result.txt</text>

                  <!-- 行号与真实文本内容区 -->
                  <rect x="10" y="27" width="258" height="28" rx="2" fill="#fbf7ec" stroke="#d1c4a6" stroke-width="0.8" />
                  <text x="18" y="45" class="svg-mono" font-size="10" fill="#8b7d62">L1 |</text>
                  <text id="paperLine1Text" x="48" y="47" class="svg-mono" font-size="20" font-weight="700" fill="#182220">6</text>
                  <text id="paperLfHint" x="260" y="44" text-anchor="end" class="svg-sans" font-size="9.5" fill="#2d6e4e" opacity="0">↵ 换行符进纸</text>

                  <rect x="10" y="59" width="258" height="24" rx="2" fill="#fbf7ec" stroke="#d1c4a6" stroke-width="0.8" />
                  <text x="18" y="75" class="svg-mono" font-size="10" fill="#8b7d62">L2 |</text>
                  <!-- 换行后光标停留在第2行行首 -->
                  <rect id="paperLine2Cursor" x="48" y="64" width="7" height="14" rx="1" fill="#2d6e4e" opacity="0" />
                  <text id="paperEofTag" x="62" y="75" class="svg-mono" font-size="9.5" fill="#6f6552" opacity="0">(EOF · 换行已完成)</text>

                  <text x="10" y="96" class="svg-sans" font-size="8.8" fill="#7c705a">注：换行是实际换行控制字符，非字面 "\\n" 字符</text>
                </g>

                <!-- 文件缺失提示（用于 public_mismatch_2） -->
                <g id="fileMissingNotice" opacity="0">
                  <rect x="842" y="154" width="270" height="82" rx="4" fill="#261815" stroke="#fb9873" stroke-width="1.5" stroke-dasharray="5 3" />
                  <text x="977" y="185" text-anchor="middle" class="svg-sans" font-size="13" font-weight="700" fill="#fb9873">未检测到 result.txt 文件</text>
                  <text x="977" y="206" text-anchor="middle" class="svg-sans" font-size="10.2" fill="#f4edda">模拟差异：文件缺失或仅输出至 stdout 控制台</text>
                  <text x="977" y="223" text-anchor="middle" class="svg-sans" font-size="9.5" fill="#c8bfa6">（正式判题比较规则以最新 Oracle 契约为准）</text>
                </g>
              </g>
            </g>

            <!-- 4.3 文件内容验收接口 -->
            <g id="verifyInterface" transform="translate(826, 268)">
              <rect x="0" y="0" width="302" height="58" rx="4" fill="#131c19" stroke="#635943" stroke-width="1.2" />
              <text x="12" y="17" class="svg-sans" font-size="10.5" fill="#c8bfa6">文件内容验收接口</text>
              <text id="verifyExpectTag" x="290" y="17" text-anchor="end" class="svg-mono" font-size="10" fill="#8ee6cd">EXPECT: 6 + LF</text>
              <rect x="10" y="24" width="282" height="26" rx="3" fill="#1a2420" stroke="#635943" stroke-width="1" />
              <circle id="verifyLamp" cx="24" cy="37" r="5" fill="#3a4540" />
              <text id="verifyText" x="38" y="41" class="svg-sans" font-size="11" font-weight="700" fill="#b7ae98">等待报告写入并关闭文件</text>
            </g>

            <!-- 4.4 文件关闭及归档装置 (fclose 机械锁扣) -->
            <g id="fcloseClaspUnit" transform="translate(826, 334)">
              <rect x="0" y="0" width="302" height="56" rx="4" fill="#151f1c" stroke="#9d7948" stroke-width="1.2" />
              <text x="12" y="19" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">文件关闭及归档装置 (fclose)</text>
              <text id="archiveStatusText" x="12" y="38" class="svg-sans" font-size="10.2" fill="#b7ae98">归档锁栓待命</text>

              <!-- 左右对合机械锁栓 -->
              <g transform="translate(238, 28)">
                <rect x="-44" y="-14" width="88" height="28" rx="4" fill="#111816" stroke="#635943" stroke-width="1" />
                <rect id="claspLeft" x="-40" y="-9" width="28" height="18" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
                <rect id="claspRight" x="12" y="-9" width="28" height="18" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
                <circle id="claspLed" cx="0" cy="0" r="4.5" fill="#3a4540" />
              </g>
            </g>
          </g>

          <!-- ========== 5. 公开首例通过印章 + 100% 不透明隐藏失败密封隔板 ========== -->
          <g id="publicPassBadge" opacity="0" transform="translate(420, 344)">
            <rect x="0" y="0" width="276" height="40" rx="4" fill="#182c22" stroke="#b9f6a1" stroke-width="1.5" />
            <text x="138" y="18" text-anchor="middle" class="svg-sans" font-size="11.2" font-weight="700" fill="#b9f6a1">公开首例已通过（result.txt = 6 + 换行）</text>
            <text x="138" y="33" text-anchor="middle" class="svg-sans" font-size="9.8" fill="#d8cfb6">右侧进入隐藏测试完全密封隔离区</text>
          </g>

          <!-- 100% 不透明密封隔板，完全覆盖右侧归档仓，不透出隐藏文件内容 -->
          <g id="hiddenSealBulkhead" opacity="0" transform="translate(812, 68)">
            <rect x="0" y="0" width="330" height="332" rx="6" fill="url(#bulkheadMetal)" stroke="#9d7948" stroke-width="2.2" />
            <rect x="8" y="8" width="314" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <rect x="8" y="308" width="314" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <line x1="8" y1="74" x2="322" y2="74" stroke="#635943" stroke-width="1.5" />
            <line x1="8" y1="258" x2="322" y2="258" stroke="#635943" stroke-width="1.5" />
            <circle cx="20" cy="40" r="3" fill="#9d7948" />
            <circle cx="310" cy="40" r="3" fill="#9d7948" />
            <circle cx="20" cy="292" r="3" fill="#9d7948" />
            <circle cx="310" cy="292" r="3" fill="#9d7948" />

            <text x="165" y="54" text-anchor="middle" class="svg-sans" font-size="14" font-weight="700" fill="#fb9873" letter-spacing="1">隐藏测试密封隔板 · 已闭合</text>

            <rect x="46" y="96" width="238" height="92" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.8" />
            <text x="165" y="120" text-anchor="middle" class="svg-mono" font-size="11" fill="#c8bfa6">HIDDEN VERIFICATION RATIO</text>
            <text id="hiddenRatioText" x="165" y="160" text-anchor="middle" class="svg-mono" font-size="34" font-weight="700" fill="#edcc83">1 / 5</text>
            <text x="165" y="179" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#fb9873">passed / total（隐藏用例未全部通过）</text>

            <rect x="24" y="204" width="282" height="44" rx="4" fill="#1a2220" stroke="#635943" stroke-width="1" />
            <text x="165" y="222" text-anchor="middle" class="svg-sans" font-size="11" fill="#f4edda">密封告警：禁止展示隐藏文件内容与轨迹</text>
            <text x="165" y="239" text-anchor="middle" class="svg-sans" font-size="9.8" fill="#b7ae98">请核查全负数(勿初始化为0)、单元素、重复最大值</text>

            <g transform="translate(165, 283)">
              <circle r="16" fill="#232c29" stroke="#9d7948" stroke-width="2" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#9d7948" stroke-width="2" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#9d7948" stroke-width="2" />
              <circle r="5" fill="#fb9873" />
            </g>
          </g>

          <!-- ========== 6. 底部解说与确定性进度条 ========== -->
          <g id="bottomBar">
            <rect x="18" y="408" width="1124" height="42" rx="5" fill="#151f1c" stroke="#635943" stroke-width="1.2" />
            <rect x="28" y="416" width="120" height="26" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
            <text id="phaseTag" x="88" y="433" text-anchor="middle" class="svg-sans" font-size="11.2" font-weight="700" fill="#edcc83">阶段 1 · 输入</text>

            <text id="captionText" x="162" y="433" class="svg-sans" font-size="12.2" fill="#f4edda">接收标准输入：四个巡检数据单元依次抵达接收站，准备检测最大值。</text>

            <rect x="946" y="424" width="184" height="10" rx="5" fill="#101715" stroke="#635943" stroke-width="1" />
            <rect id="progressFill" x="948" y="426" width="0" height="6" rx="3" fill="url(#energyGreen)" />
          </g>
        </g>
      </svg>
`,Ae=`<svg id="stageSvg" viewBox="0 0 1160 475" width="1160" height="475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A8-03 基地日志 Boss：浮空城中央档案管理核心">
      <defs>
        <!-- Grand Archive Core Rotunda Backdrop -->
        <linearGradient id="rotundaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#101a18"/>
          <stop offset="52%" stop-color="#182622"/>
          <stop offset="100%" stop-color="#0f1715"/>
        </linearGradient>

        <linearGradient id="domeArch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#25362e"/>
          <stop offset="100%" stop-color="#141e1b"/>
        </linearGradient>

        <!-- Deep Green Enamel & Recessed Surfaces -->
        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283931"/>
          <stop offset="48%" stop-color="#1e2b26"/>
          <stop offset="100%" stop-color="#15201d"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1715"/>
          <stop offset="100%" stop-color="#182320"/>
        </linearGradient>

        <!-- Brass, Dark Steel & Ivory Report Paper -->
        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f4d996"/>
          <stop offset="48%" stop-color="#c49b56"/>
          <stop offset="100%" stop-color="#7c5d2d"/>
        </linearGradient>

        <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8b6938"/>
          <stop offset="50%" stop-color="#edcc83"/>
          <stop offset="100%" stop-color="#7f5e2f"/>
        </linearGradient>

        <linearGradient id="steelV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e5c56"/>
          <stop offset="52%" stop-color="#2e3935"/>
          <stop offset="100%" stop-color="#1c2421"/>
        </linearGradient>

        <linearGradient id="ivoryPaper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbf6e9"/>
          <stop offset="62%" stop-color="#f0e5cb"/>
          <stop offset="100%" stop-color="#dacaa5"/>
        </linearGradient>

        <linearGradient id="deskPlinth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4c3a22"/>
          <stop offset="22%" stop-color="#2a241b"/>
          <stop offset="100%" stop-color="#141816"/>
        </linearGradient>

        <linearGradient id="shutterBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9b7843"/>
          <stop offset="20%" stop-color="#6d522a"/>
          <stop offset="50%" stop-color="#8b6a38"/>
          <stop offset="82%" stop-color="#5d4421"/>
          <stop offset="100%" stop-color="#7a5c30"/>
        </linearGradient>

        <!-- Low-Saturation Radial Energy Halos -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.78"/>
          <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#9d7948" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloSea" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#4b9c88" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#4b9c88" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloRust" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#b44f30" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#b44f30" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="coreBloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.34"/>
          <stop offset="48%" stop-color="#8ee6cd" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#182220" stop-opacity="0"/>
        </radialGradient>

        <!-- Clip for right hidden sealing shutter (strictly below public-01 bar) -->
        <clipPath id="shutterBayClip">
          <rect x="754" y="144" width="382" height="284" rx="4"/>
        </clipPath>

        <!-- Clip for left vault door slide -->
        <clipPath id="inputVaultClip">
          <rect x="26" y="116" width="262" height="248" rx="4"/>
        </clipPath>

        <!-- Clip for report paper unfolding from printer slot -->
        <clipPath id="reportPaperClip">
          <rect x="768" y="180" width="234" height="106" rx="3"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 0: GRAND ARCHIVE CORE ROTUNDA & BOSS ATMOSPHERE            -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="475" fill="url(#rotundaBg)"/>

        <!-- Vaulted Archive Rotunda Arches & Brass Structural Ribs -->
        <g opacity="0.52">
          <path d="M 28 438 L 28 84 Q 160 12 292 84 L 292 438 Z" fill="url(#domeArch)" stroke="#3e4b44" stroke-width="1.4"/>
          <path d="M 320 438 L 320 68 Q 522 -8 724 68 L 724 438 Z" fill="url(#domeArch)" stroke="#4c4a3c" stroke-width="1.5"/>
          <path d="M 752 438 L 752 84 Q 944 10 1132 84 L 1132 438 Z" fill="url(#domeArch)" stroke="#4d4a3a" stroke-width="1.5"/>
        </g>

        <!-- Rotunda Core Revival Bloom (Ignites in Boss Act III!) -->
        <ellipse id="rotunda-bloom" cx="940" cy="240" rx="380" ry="210" fill="url(#coreBloom)" opacity="0.06"/>

        <!-- Distant Base Management Conduits -->
        <g stroke="#3d4942" stroke-width="1.5" opacity="0.55">
          <line x1="0" y1="68" x2="1160" y2="68"/>
          <line x1="298" y1="150" x2="310" y2="150" stroke="#9d7948" stroke-width="4"/>
          <line x1="734" y1="196" x2="746" y2="196" stroke="#9d7948" stroke-width="4"/>
          <line x1="734" y1="298" x2="746" y2="298" stroke="#9d7948" stroke-width="4"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 1: BOSS BROADCAST GANTRY & 6 ARCHIVE HALL LAMPS            -->
      <!-- ================================================================ -->
      <g id="layer-top-gantry">
        <rect x="16" y="8" width="1128" height="56" rx="7" fill="#131c1a" stroke="#635943" stroke-width="1.4"/>

        <!-- Central Boss 3-Act Broadcast Plate -->
        <g id="boss-broadcast-bar" transform="translate(208, 13)">
          <rect id="broadcast-frame" x="0" y="0" width="744" height="30" rx="5" fill="#101816" stroke="#9d7948" stroke-width="1.4"/>
          <circle id="broadcast-led-l" cx="18" cy="15" r="4.2" fill="#2c3a34"/>
          <text id="broadcast-act-tag" x="72" y="18.8" text-anchor="middle" fill="#edcc83" font-size="10" font-weight="700" class="svg-mono">A8 BOSS</text>
          <line x1="120" y1="5" x2="120" y2="25" stroke="#534a39" stroke-width="1"/>
          <text id="broadcast-text" x="424" y="19.5" text-anchor="middle" fill="#f4edda" font-size="12.5" font-weight="700" class="svg-sans" letter-spacing="0.06em">浮空城中央档案管理核心 · 日志流水线待命</text>
          <circle id="broadcast-led-r" cx="726" cy="15" r="4.2" fill="#2c3a34"/>
        </g>

        <!-- 6 Flanking Hanging Green-Enamel Archive Lamps (3 Left, 3 Right) -->
        <g id="boss-lamps">
          <g transform="translate(52, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-0" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-0" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(106, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-1" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-1" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(160, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-2" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-2" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1000, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-3" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-3" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1054, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-4" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-4" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1108, 28)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="blamp-5" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="blamp-glow-5" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>

        <!-- Sub-bar Isolation Notice -->
        <text x="580" y="57" text-anchor="middle" fill="#8ee6cd" font-size="9.4" class="svg-mono">ISOLATED WORKDIR: ./input.txt → DUAL STATS (energy&gt;=5, max_all) → ./result.txt</text>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: THREE-ZONE INTEGRATED BOSS ARCHIVE PIPELINE (y:74..434) -->
      <!-- ================================================================ -->
      <g id="layer-pipeline">
        <!-- ============================================================ -->
        <!-- LEFT CHASSIS: INPUT LOG VAULT (input.txt, x: 16..298)        -->
        <!-- ============================================================ -->
        <rect x="16" y="74" width="282" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="23" y="81" width="268" height="346" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <rect x="30" y="85" width="254" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="33" y="88" width="248" height="16" rx="2" fill="#182220"/>
        <text x="157" y="100" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">输入档案仓 · input.txt (n=3)</text>

        <!-- Vault Cavity (y: 114..366) -->
        <rect x="26" y="114" width="262" height="252" rx="6" fill="url(#enamelRecess)" stroke="#534c3c" stroke-width="1.4"/>

        <g clip-path="url(#inputVaultClip)">
          <!-- PRESENT FILE: 3 Structured Crew Log Cards unfolding inside vault -->
          <g id="input-present-group" opacity="1">
            <!-- Header Strip showing n=3 -->
            <rect x="36" y="122" width="242" height="24" rx="4" fill="#1a2622" stroke="#9d7948" stroke-width="1.1"/>
            <text x="46" y="137.5" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">input.txt · n = 3</text>
            <text id="input-file-state" x="270" y="137.5" text-anchor="end" fill="#8ee6cd" font-size="8.6" class="svg-sans">只读不消耗</text>

            <!-- Structured Crew Record Card #1: id=1, energy=2 (<5, still enters Max!) -->
            <g id="rec-card-0" transform="translate(38, 154)" opacity="0.35">
              <rect id="rec-bg-0" x="0" y="0" width="238" height="58" rx="5" fill="url(#ivoryPaper)" stroke="#7c5d2d" stroke-width="1.4"/>
              <rect x="6" y="6" width="54" height="46" rx="3" fill="#182220"/>
              <text x="33" y="22" text-anchor="middle" fill="#8ee6cd" font-size="7.8" font-weight="700" class="svg-mono">CREW #1</text>
              <text x="33" y="42" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">ID 1</text>
              <text x="72" y="23" fill="#4f422b" font-size="9" font-weight="700" class="svg-mono">energy = 2</text>
              <rect x="72" y="30" width="104" height="8" rx="3" fill="#d4c7a5"/>
              <rect x="72" y="30" width="26" height="8" rx="3" fill="#9d7948"/>
              <rect id="rec-tag-bg-0" x="184" y="14" width="46" height="30" rx="4" fill="#233029" stroke="#635943" stroke-width="1"/>
              <text id="rec-tag-0" x="207" y="32.5" text-anchor="middle" fill="#d4ccb8" font-size="9.2" font-weight="700" class="svg-mono">待检</text>
            </g>

            <!-- Structured Crew Record Card #2: id=2, energy=8 (>=5 AND New Max!) -->
            <g id="rec-card-1" transform="translate(38, 220)" opacity="0.35">
              <rect id="rec-bg-1" x="0" y="0" width="238" height="58" rx="5" fill="url(#ivoryPaper)" stroke="#7c5d2d" stroke-width="1.4"/>
              <rect x="6" y="6" width="54" height="46" rx="3" fill="#182220"/>
              <text x="33" y="22" text-anchor="middle" fill="#8ee6cd" font-size="7.8" font-weight="700" class="svg-mono">CREW #2</text>
              <text x="33" y="42" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">ID 2</text>
              <text x="72" y="23" fill="#1b4d2e" font-size="9" font-weight="700" class="svg-mono">energy = 8</text>
              <rect x="72" y="30" width="104" height="8" rx="3" fill="#d4c7a5"/>
              <rect x="72" y="30" width="96" height="8" rx="3" fill="#46965d"/>
              <rect id="rec-tag-bg-1" x="184" y="14" width="46" height="30" rx="4" fill="#233029" stroke="#635943" stroke-width="1"/>
              <text id="rec-tag-1" x="207" y="32.5" text-anchor="middle" fill="#d4ccb8" font-size="9.2" font-weight="700" class="svg-mono">待检</text>
            </g>

            <!-- Structured Crew Record Card #3: id=3, energy=5 (==5 Boundary Passes!) -->
            <g id="rec-card-2" transform="translate(38, 286)" opacity="0.35">
              <rect id="rec-bg-2" x="0" y="0" width="238" height="58" rx="5" fill="url(#ivoryPaper)" stroke="#7c5d2d" stroke-width="1.4"/>
              <rect x="6" y="6" width="54" height="46" rx="3" fill="#182220"/>
              <text x="33" y="22" text-anchor="middle" fill="#8ee6cd" font-size="7.8" font-weight="700" class="svg-mono">CREW #3</text>
              <text x="33" y="42" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">ID 3</text>
              <text x="72" y="23" fill="#1b4d2e" font-size="9" font-weight="700" class="svg-mono">energy = 5</text>
              <rect x="72" y="30" width="104" height="8" rx="3" fill="#d4c7a5"/>
              <rect x="72" y="30" width="62" height="8" rx="3" fill="#4fa88f"/>
              <rect id="rec-tag-bg-2" x="184" y="14" width="46" height="30" rx="4" fill="#233029" stroke="#635943" stroke-width="1"/>
              <text id="rec-tag-2" x="207" y="32.5" text-anchor="middle" fill="#d4ccb8" font-size="9.2" font-weight="700" class="svg-mono">待检</text>
            </g>
          </g>

          <!-- MISSING FILE PANEL (for optional demo_guide missing-file branch -> stdout NO) -->
          <g id="file-missing-panel" opacity="0">
            <rect x="38" y="148" width="238" height="178" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="157" y="192" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-mono">input.txt NOT FOUND</text>
            <text x="157" y="218" text-anchor="middle" fill="#f4edda" font-size="11" font-weight="700" class="svg-sans">隔离目录缺失输入日志</text>
            <rect x="58" y="236" width="198" height="34" rx="4" fill="#1d2b24" stroke="#8ee6cd" stroke-width="1.1"/>
            <text x="157" y="256" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">stdout 输出 NO · 不写 result.txt</text>
            <text x="157" y="294" text-anchor="middle" fill="#b9f6a1" font-size="9.4" class="svg-sans">合法边界通过 · 非运行错误</text>
          </g>

          <!-- Mechanical Brass Vault Door with Rotary Lock Wheel (Unlocks in Act I!) -->
          <g id="input-door" transform="translate(0, 0)">
            <rect x="28" y="118" width="258" height="244" rx="5" fill="url(#enamelCabinet)" stroke="#9d7948" stroke-width="2"/>
            <rect x="38" y="128" width="238" height="224" rx="4" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="4,3"/>
            <rect x="78" y="146" width="158" height="34" rx="4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <rect x="84" y="152" width="146" height="22" rx="2" fill="url(#ivoryPaper)"/>
            <text x="157" y="167.5" text-anchor="middle" fill="#182220" font-size="13.5" font-weight="700" class="svg-mono">input.txt</text>

            <!-- Rotary Mechanical Safe Lock Wheel -->
            <g transform="translate(157, 242)">
              <circle cx="0" cy="0" r="36" fill="#111a18" stroke="#8b6938" stroke-width="2"/>
              <g id="vault-lock-wheel" transform="rotate(0)">
                <circle cx="0" cy="0" r="26" fill="none" stroke="url(#brassV)" stroke-width="4.5"/>
                <line x1="-26" y1="0" x2="26" y2="0" stroke="#edcc83" stroke-width="3"/>
                <line x1="0" y1="-26" x2="0" y2="26" stroke="#edcc83" stroke-width="3"/>
                <circle cx="0" cy="0" r="8" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
              </g>
            </g>
            <text id="input-door-label" x="157" y="316" text-anchor="middle" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-sans">机械档案锁闭合 · 待解锁</text>
          </g>
        </g>

        <!-- Bottom-Left Relay Switch -->
        <g transform="translate(28, 374)">
          <rect x="0" y="0" width="258" height="48" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g transform="translate(28, 36)">
            <rect x="-15" y="-24" width="30" height="30" rx="3" fill="#0d1412" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.4" y="-20" width="4.8" height="20" rx="1.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-20" r="3.6" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="3.6" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-28" r="3" fill="#2c3a34"/>
          </g>
          <text x="148" y="20" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-sans">最高能源来自全部舰员</text>
          <text x="148" y="37" text-anchor="middle" fill="#8ee6cd" font-size="8.6" class="svg-sans">不限 threshold，全低时同样取全员最大</text>
        </g>

        <!-- ============================================================ -->
        <!-- CENTER CHASSIS: DUAL-CHANNEL STATISTICS ENGINE (x: 310..734) -->
        <!-- ============================================================ -->
        <rect x="310" y="74" width="424" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="317" y="81" width="410" height="346" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <rect x="326" y="85" width="234" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="329" y="88" width="228" height="16" rx="2" fill="#182220"/>
        <text x="443" y="100" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">中央档案主机 · 双路统计机构</text>

        <rect id="host-mode-bg" x="568" y="86" width="150" height="20" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="host-mode-text" x="643" y="99.5" text-anchor="middle" fill="#8ee6cd" font-size="9.6" font-weight="700" class="svg-sans">教学示意</text>

        <!-- ACTIVE RECORD DISPATCHER BAR (y: 114..152) -->
        <g id="record-dispatcher" transform="translate(326, 114)">
          <rect id="disp-bg" x="0" y="0" width="392" height="38" rx="5" fill="#101816" stroke="#635943" stroke-width="1.3"/>
          <circle id="disp-led" cx="16" cy="19" r="4.2" fill="#2c3a34"/>
          <text x="28" y="16" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-mono">STRUCTURED RECORD BUS</text>
          <text id="disp-readout" x="28" y="31" fill="#f4edda" font-size="10.2" font-weight="700" class="svg-mono">当前读取: 待命 (同步送入双路统计)</text>
          <!-- Dual Split Output Ports -->
          <rect x="326" y="6" width="58" height="12" rx="2" fill="#1d2c26" stroke="#8ee6cd" stroke-width="0.9"/>
          <text x="355" y="15" text-anchor="middle" fill="#8ee6cd" font-size="7.5" font-weight="700" class="svg-mono">路1 阈值</text>
          <rect x="326" y="21" width="58" height="12" rx="2" fill="#2a2417" stroke="#edcc83" stroke-width="0.9"/>
          <text x="355" y="30" text-anchor="middle" fill="#edcc83" font-size="7.5" font-weight="700" class="svg-mono">路2 全员max</text>
        </g>

        <!-- CHANNEL 1 (UPPER): THRESHOLD QUALIFIED COUNTER (energy >= 5, y: 160..256) -->
        <g id="channel-threshold" transform="translate(326, 160)">
          <rect id="ch1-bg" x="0" y="0" width="392" height="96" rx="6" fill="#111a18" stroke="#534a39" stroke-width="1.4"/>
          <text x="12" y="17" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-sans">第一路 · 合格舰员计数 (energy ≥ 5)</text>
          <rect id="ch1-gate-pill" x="268" y="5" width="114" height="18" rx="9" fill="#182220" stroke="#635943" stroke-width="1"/>
          <text id="ch1-gate-text" x="325" y="17.5" text-anchor="middle" fill="#8ee6cd" font-size="8.8" font-weight="700" class="svg-mono">阈值阀: ≥ 5</text>

          <!-- Mechanical Threshold Gate + Ratchet Gear -->
          <g transform="translate(46, 58)">
            <circle cx="0" cy="0" r="28" fill="#0c1311" stroke="#635943" stroke-width="1.3"/>
            <ellipse id="ch1-halo" cx="0" cy="0" rx="34" ry="34" fill="url(#haloGreen)" opacity="0"/>
            <g id="count-gear" transform="rotate(0)">
              <circle cx="0" cy="0" r="20" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
              <g stroke="#4c381e" stroke-width="2">
                <line x1="-24" y1="0" x2="24" y2="0"/><line x1="0" y1="-24" x2="0" y2="24"/>
                <line x1="-17" y1="-17" x2="17" y2="17"/><line x1="-17" y1="17" x2="17" y2="-17"/>
              </g>
              <circle cx="0" cy="0" r="10" fill="#182220" stroke="#8ee6cd" stroke-width="1.1"/>
            </g>
          </g>

          <!-- 3 Record Inspection Check Slots -->
          <g transform="translate(92, 32)">
            <rect id="chk-slot-0" x="0" y="0" width="56" height="46" rx="4" fill="#16211e" stroke="#454d47" stroke-width="1.1"/>
            <text x="28" y="16" text-anchor="middle" fill="#9ea8a3" font-size="8" class="svg-mono">#1: E=2</text>
            <text id="chk-res-0" x="28" y="36" text-anchor="middle" fill="#85928c" font-size="11" font-weight="700" class="svg-mono">--</text>

            <rect id="chk-slot-1" x="64" y="0" width="56" height="46" rx="4" fill="#16211e" stroke="#454d47" stroke-width="1.1"/>
            <text x="92" y="16" text-anchor="middle" fill="#9ea8a3" font-size="8" class="svg-mono">#2: E=8</text>
            <text id="chk-res-1" x="92" y="36" text-anchor="middle" fill="#85928c" font-size="11" font-weight="700" class="svg-mono">--</text>

            <rect id="chk-slot-2" x="128" y="0" width="56" height="46" rx="4" fill="#16211e" stroke="#454d47" stroke-width="1.1"/>
            <text x="156" y="16" text-anchor="middle" fill="#9ea8a3" font-size="8" class="svg-mono">#3: E=5</text>
            <text id="chk-res-2" x="156" y="36" text-anchor="middle" fill="#85928c" font-size="11" font-weight="700" class="svg-mono">--</text>
          </g>

          <!-- Channel 1 Counter Drum -->
          <rect id="count-drum-bg" x="292" y="30" width="88" height="52" rx="5" fill="#0b1110" stroke="#8ee6cd" stroke-width="1.4"/>
          <text x="336" y="44" text-anchor="middle" fill="#8ee6cd" font-size="8" font-weight="700" class="svg-mono">COUNT (&gt;=5)</text>
          <text id="count-drum-val" x="336" y="72" text-anchor="middle" fill="#b9f6a1" font-size="26" font-weight="700" class="svg-mono">0</text>
        </g>

        <!-- CHANNEL 2 (LOWER): ALL-CREW MAXIMUM ENERGY DETECTOR (y: 266..364) -->
        <g id="channel-max" transform="translate(326, 266)">
          <rect id="ch2-bg" x="0" y="0" width="392" height="98" rx="6" fill="#111a18" stroke="#534a39" stroke-width="1.4"/>
          <text x="12" y="17" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">第二路 · 全部舰员最高能源检测 (max)</text>
          <rect id="ch2-note-pill" x="252" y="5" width="130" height="18" rx="9" fill="#211d15" stroke="#9d7948" stroke-width="1"/>
          <text x="317" y="17.5" text-anchor="middle" fill="#edcc83" font-size="8.4" font-weight="700" class="svg-sans">全员比较 · 不受 ≥5 限制</text>

          <!-- Brass Peak Comparator Balance & Analog Peak Meter -->
          <g transform="translate(56, 62)">
            <path d="M -38 0 A 38 38 0 0 1 38 0" fill="none" stroke="#3b4741" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M -38 0 A 38 38 0 0 1 38 0" fill="none" stroke="#9d7948" stroke-width="2.5" stroke-dasharray="4,3"/>
            <text x="-40" y="11" text-anchor="middle" fill="#9ea8a3" font-size="7.2" class="svg-mono">0</text>
            <text x="0" y="-40" text-anchor="middle" fill="#edcc83" font-size="7.2" class="svg-mono">5</text>
            <text x="40" y="11" text-anchor="middle" fill="#b9f6a1" font-size="7.2" class="svg-mono">10</text>
            <g id="max-needle" transform="rotate(-90)">
              <line x1="0" y1="3" x2="0" y2="-33" stroke="#edcc83" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="4.2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            </g>
          </g>

          <!-- Balance Comparison Status Strip -->
          <g transform="translate(110, 32)">
            <rect x="0" y="0" width="170" height="50" rx="4" fill="#16211e" stroke="#4c4738" stroke-width="1.1"/>
            <g transform="translate(85, 19)">
              <g id="max-beam" transform="rotate(0)">
                <rect x="-32" y="-2.2" width="64" height="4.4" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.8"/>
                <circle cx="-26" cy="0" r="3" fill="#edcc83"/><circle cx="26" cy="0" r="3" fill="#b9f6a1"/>
              </g>
              <circle cx="0" cy="0" r="4" fill="#182220" stroke="#edcc83" stroke-width="1.2"/>
            </g>
            <text id="max-cmp-text" x="85" y="42" text-anchor="middle" fill="#f4edda" font-size="9.2" class="svg-mono">best: 待初始化 (首项)</text>
          </g>

          <!-- Channel 2 Maximum Drum -->
          <rect id="max-drum-bg" x="292" y="30" width="88" height="52" rx="5" fill="#0b1110" stroke="#edcc83" stroke-width="1.4"/>
          <ellipse id="ch2-halo" cx="336" cy="56" rx="48" ry="30" fill="url(#haloGold)" opacity="0"/>
          <text x="336" y="44" text-anchor="middle" fill="#edcc83" font-size="8" font-weight="700" class="svg-mono">MAX ENERGY</text>
          <text id="max-drum-val" x="336" y="72" text-anchor="middle" fill="#edcc83" font-size="26" font-weight="700" class="svg-mono">--</text>
        </g>

        <!-- Dual Convergence Brass Conduits bridging Center -> Right Report Printer -->
        <line id="bus-ch1" x1="718" y1="214" x2="760" y2="214" stroke="#635943" stroke-width="4.5"/>
        <line id="bus-ch2" x1="718" y1="314" x2="760" y2="314" stroke="#635943" stroke-width="4.5"/>

        <!-- Bottom-Center Narrative & Master Meshing Gears -->
        <g transform="translate(326, 374)">
          <rect x="0" y="0" width="392" height="48" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g id="master-gear-a" transform="translate(26, 24)">
            <circle cx="0" cy="0" r="14" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <g stroke="#4c381e" stroke-width="1.8">
              <line x1="-16" y1="0" x2="16" y2="0"/><line x1="0" y1="-16" x2="0" y2="16"/>
              <line x1="-11" y1="-11" x2="11" y2="11"/><line x1="-11" y1="11" x2="11" y2="-11"/>
            </g>
            <circle cx="0" cy="0" r="6" fill="#182220" stroke="#edcc83" stroke-width="1"/>
          </g>
          <g id="master-gear-b" transform="translate(60, 24)">
            <circle cx="0" cy="0" r="10.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
            <g stroke="#4c381e" stroke-width="1.6">
              <line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-12" x2="0" y2="12"/>
            </g>
            <circle cx="0" cy="0" r="4.8" fill="#182220" stroke="#8ee6cd" stroke-width="1"/>
          </g>
          <circle id="step-led" cx="84" cy="17" r="4" fill="#2c3a34"/>
          <text id="step-title" x="94" y="20.5" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">双路统计机构待命</text>
          <text id="step-sub" x="84" y="38" fill="#d9d1be" font-size="9" class="svg-sans">同步统计 energy≥5 数量与全员最高 energy</text>
        </g>

        <!-- ============================================================ -->
        <!-- RIGHT CHASSIS: REPORT PRINTER (result.txt) & ARCHIVE CORE    -->
        <!-- (x: 746..1144)                                               -->
        <!-- ============================================================ -->
        <rect x="746" y="74" width="398" height="360" rx="10" fill="url(#enamelCabinet)" stroke="var(--desk-edge)" stroke-width="2"/>
        <rect x="753" y="81" width="384" height="346" rx="6" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.45"/>

        <rect x="760" y="85" width="370" height="20" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="763" y="87.5" width="364" height="15" rx="2" fill="#182220"/>
        <text x="945" y="98.5" text-anchor="middle" fill="#edcc83" font-size="10.8" font-weight="700" class="svg-sans" letter-spacing="0.05em">报告印制机 (result.txt) · 中央档案核心</text>

        <!-- ALWAYS-VISIBLE PUBLIC SAMPLE 1 STATUS BAR (Strictly ABOVE Sealing Shutter!) -->
        <g id="public-bar" transform="translate(760, 109)">
          <rect x="0" y="0" width="370" height="32" rx="4" fill="#121b18" stroke="#635943" stroke-width="1.2"/>
          <text x="10" y="13" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-sans">公开首例 public-01</text>
          <text id="pub-io-line" x="10" y="25.5" fill="#8ee6cd" font-size="8.9" class="svg-mono">result.txt 期望: "2 8\\n" (含换行)</text>
          <circle id="pub-lamp-halo" cx="308" cy="16" r="14" fill="url(#haloGreen)" opacity="0"/>
          <circle id="pub-lamp" cx="308" cy="16" r="6.8" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>
          <text id="pub-lamp-label" x="342" y="19.5" text-anchor="middle" fill="#d9d1be" font-size="9" font-weight="700" class="svg-sans">待检</text>
        </g>

        <!-- REPORT PRINTER UNIT (x: 760..1016, y: 148..294) -->
        <g id="report-printer-unit">
          <rect id="printer-chassis" x="760" y="148" width="256" height="146" rx="6" fill="#101816" stroke="#635943" stroke-width="1.4"/>
          <text x="772" y="164" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-mono">PRINTER · result.txt</text>
          <text id="printer-mode-tag" x="1006" y="164" text-anchor="end" fill="#8ee6cd" font-size="8.6" class="svg-mono">待写入</text>

          <!-- Brass Print Roller Slot -->
          <rect x="768" y="172" width="240" height="10" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>

          <!-- Unfolding Ivory Inspection Report Paper (300ms reveal in Act III!) -->
          <g clip-path="url(#reportPaperClip)">
            <g id="report-sheet" transform="translate(0, -108)">
              <rect id="report-paper-bg" x="772" y="182" width="226" height="98" rx="3" fill="url(#ivoryPaper)" stroke="#7c5d2d" stroke-width="1.4"/>
              <line x1="782" y1="196" x2="988" y2="196" stroke="#c8b78e" stroke-width="1"/>
              <text x="784" y="192" fill="#5e4b2b" font-size="7.8" font-weight="700" class="svg-mono">BASE LOG REPORT · result.txt</text>

              <!-- Printed Result Value + Explicit Newline Token -->
              <rect id="report-val-box" x="784" y="204" width="202" height="44" rx="4" fill="#f7f2e4" stroke="#8b6f42" stroke-width="1.2"/>
              <text id="report-val-text" x="866" y="236" text-anchor="middle" fill="#182220" font-size="28" font-weight="700" class="svg-mono">2 8</text>
              <g id="report-nl-badge" transform="translate(932, 214)">
                <rect id="report-nl-bg" x="0" y="0" width="44" height="24" rx="4" fill="#1c3527" stroke="#5ca666" stroke-width="1.1"/>
                <text id="report-nl-txt" x="22" y="15.5" text-anchor="middle" fill="#b9f6a1" font-size="10.5" font-weight="700" class="svg-mono">\\n ↵</text>
              </g>

              <text id="report-stamp-sub" x="885" y="266" text-anchor="middle" fill="#2c5942" font-size="8.8" font-weight="700" class="svg-sans">合格计数 2 · 最高能源 8 · 末尾换行完整</text>
            </g>
          </g>
        </g>

        <!-- LOWER-RIGHT ACCEPTANCE & FILE HANDLE CARD (x: 760..1016, y: 302..424) -->
        <g id="accept-terminal">
          <rect id="accept-card-bg" x="760" y="302" width="256" height="122" rx="6" fill="#121b18" stroke="#635943" stroke-width="1.3"/>
          <!-- Handle Valve Strip -->
          <rect x="770" y="312" width="236" height="32" rx="4" fill="#182320" stroke="#454d47" stroke-width="1"/>
          <circle id="handles-led" cx="784" cy="328" r="4" fill="#4a5852"/>
          <text id="handles-text" x="796" y="331.5" fill="#d9d1be" font-size="9.2" font-weight="700" class="svg-mono">in: IDLE | out: IDLE</text>

          <!-- Acceptance Lamp & Summary -->
          <circle id="accept-halo" cx="784" cy="378" r="16" fill="url(#haloGreen)" opacity="0"/>
          <circle id="accept-led" cx="784" cy="378" r="6" fill="#2a3832" stroke="#8b693b" stroke-width="1.2"/>
          <text id="accept-title" x="800" y="372" fill="#f4edda" font-size="11.2" font-weight="700" class="svg-sans">基地档案核心待检</text>
          <text id="accept-line1" x="800" y="391" fill="#8ee6cd" font-size="9" class="svg-mono">期望 result.txt: 2 8\\n</text>
          <text id="accept-line2" x="800" y="408" fill="#c9be9e" font-size="8.6" class="svg-sans">缺文件时 stdout 输出 NO 合法通过</text>
        </g>

        <!-- FAR-RIGHT CENTRAL ARCHIVE MANAGEMENT CORE SPIRE (x: 1024..1132, y: 148..424) -->
        <g id="central-archive-core">
          <rect id="core-tower-bg" x="1024" y="148" width="108" height="276" rx="6" fill="#101816" stroke="#7d643d" stroke-width="1.5"/>
          <text x="1078" y="164" text-anchor="middle" fill="#edcc83" font-size="8.4" font-weight="700" class="svg-mono">ARCHIVE CORE</text>

          <!-- Multi-Layer Interlocking Brass Core Ring Mechanism (Unlocks & Rotates in Act III!) -->
          <g transform="translate(1078, 224)">
            <circle id="core-halo" cx="0" cy="0" r="44" fill="url(#haloGreen)" opacity="0"/>
            <!-- Outer Lock Ring -->
            <g id="core-lock-outer" transform="rotate(0)">
              <circle cx="0" cy="0" r="36" fill="none" stroke="url(#brassV)" stroke-width="4.5" stroke-dasharray="16,6"/>
              <circle cx="0" cy="-36" r="3.5" fill="#edcc83"/>
              <circle cx="0" cy="36" r="3.5" fill="#edcc83"/>
            </g>
            <!-- Inner Lock Ring -->
            <g id="core-lock-inner" transform="rotate(0)">
              <circle cx="0" cy="0" r="24" fill="none" stroke="#8ee6cd" stroke-width="2.5" stroke-dasharray="10,6"/>
              <line x1="-24" y1="0" x2="-15" y2="0" stroke="#edcc83" stroke-width="2.4"/>
              <line x1="15" y1="0" x2="24" y2="0" stroke="#edcc83" stroke-width="2.4"/>
            </g>
            <!-- Core Orb -->
            <circle id="core-orb" cx="0" cy="0" r="13" fill="#1c2a25" stroke="#9d7948" stroke-width="1.8"/>
            <text id="core-state-tag" x="0" y="3.5" text-anchor="middle" fill="#edcc83" font-size="8" font-weight="700" class="svg-mono">LOCK</text>
          </g>

          <!-- Vertical 3-Segment Base Management Energy Conduits -->
          <rect x="1069" y="278" width="18" height="134" rx="4" fill="#0b1210" stroke="#635943" stroke-width="1.2"/>
          <rect id="core-pipe-0" x="1073" y="284" width="10" height="36" rx="2" fill="#b9f6a1" opacity="0.12"/>
          <rect id="core-pipe-1" x="1073" y="327" width="10" height="36" rx="2" fill="#8ee6cd" opacity="0.12"/>
          <rect id="core-pipe-2" x="1073" y="370" width="10" height="36" rx="2" fill="#edcc83" opacity="0.12"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: DUAL-CHANNEL DATA PULSES & FAULT OVERLAYS               -->
      <!-- ================================================================ -->
      <g id="layer-overlays">
        <!-- Pulse Capsule for Channel 1 (Threshold Count) -->
        <g id="cap-count" transform="translate(520, 200)" opacity="0">
          <circle cx="0" cy="0" r="18" fill="url(#haloSea)" opacity="0.7"/>
          <rect x="-20" y="-11" width="40" height="22" rx="11" fill="#182220" stroke="#8ee6cd" stroke-width="1.7"/>
          <text id="cap-count-txt" x="0" y="4" text-anchor="middle" fill="#b9f6a1" font-size="11" font-weight="700" class="svg-mono">2</text>
        </g>

        <!-- Pulse Capsule for Channel 2 (All-Crew Max Energy) -->
        <g id="cap-max" transform="translate(520, 314)" opacity="0">
          <circle cx="0" cy="0" r="18" fill="url(#haloGold)" opacity="0.7"/>
          <rect x="-20" y="-11" width="40" height="22" rx="11" fill="#182220" stroke="#edcc83" stroke-width="1.7"/>
          <text id="cap-max-txt" x="0" y="4" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-mono">8</text>
        </g>

        <!-- Runtime Error Mechanical Pipeline Brake -->
        <g id="pipeline-brake" transform="translate(522, 260)" opacity="0">
          <rect x="-26" y="-54" width="52" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-26" y="44" width="52" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-30" y1="-42" x2="-46" y2="-56"/><line x1="30" y1="-42" x2="46" y2="-56"/>
            <line x1="-30" y1="42" x2="-46" y2="56"/><line x1="30" y1="42" x2="46" y2="56"/>
          </g>
        </g>

        <!-- Compile Error Cold Lockout Overlay (1.15s) -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -38)">
            <rect x="318" y="192" width="408" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="318" y="320" width="408" height="13" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="404" y="218" width="236" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="410" y="224" width="224" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="522" y="252" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="522" y="274" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">档案流水线未通电 · 未读写文件</text>
            <text x="522" y="290" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- Runtime Error Brake Banner -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="394" y="222" width="256" height="82" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="522" y="251" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="522" y="272" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">双路统计流水线中途刹停 · 归档中止</text>
          <text x="522" y="289" text-anchor="middle" fill="#9d7948" font-size="9" class="svg-sans">未断定具体错误（注：缺文件输出NO非运行错误）</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail       -->
      <!-- ================================================================ -->
      <g id="layer-seal-shutter">
        <g clip-path="url(#shutterBayClip)">
          <g id="hidden-seal-shutter" transform="translate(0, -290)">
            <rect x="754" y="144" width="382" height="284" fill="#261d13"/>
            <rect x="756" y="146" width="378" height="280" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2.2"/>
            <g stroke="#4a361b" stroke-width="1.5">
              <line x1="758" y1="172" x2="1132" y2="172"/>
              <line x1="758" y1="198" x2="1132" y2="198"/>
              <line x1="758" y1="374" x2="1132" y2="374"/>
              <line x1="758" y1="400" x2="1132" y2="400"/>
            </g>
            <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
              <circle cx="772" cy="159" r="4"/><circle cx="1118" cy="159" r="4"/>
              <circle cx="772" cy="413" r="4"/><circle cx="1118" cy="413" r="4"/>
            </g>
            <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
            <rect x="802" y="218" width="286" height="134" rx="6" fill="#182220" stroke="#edcc83" stroke-width="2"/>
            <text x="945" y="244" text-anchor="middle" fill="#edcc83" font-size="12" font-weight="700" class="svg-sans" letter-spacing="0.06em">隐藏测例区 · 密封隔板已闭合</text>
            <text id="sealed-count-text" x="945" y="292" text-anchor="middle" fill="#f4edda" font-size="34" font-weight="700" class="svg-mono">1 / 8</text>
            <text x="945" y="314" text-anchor="middle" fill="#9d7948" font-size="10" class="svg-mono">passed / total · 离线模拟预览</text>
            <rect x="865" y="324" width="160" height="17" rx="8.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.2"/>
            <text x="945" y="336" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
            <rect x="900" y="408" width="90" height="9" rx="3.5" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
          </g>
        </g>
        <rect x="754" y="141" width="382" height="6" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS PLINTH (y: 438..475)         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="438" width="1160" height="37" fill="url(#deskPlinth)"/>
        <line x1="0" y1="438" x2="1160" y2="438" stroke="#edcc83" stroke-width="1.8" opacity="0.78"/>

        <rect x="16" y="447" width="282" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="157" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE I · 读 input.txt (1,2) (2,8) (3,5)</text>

        <rect x="310" y="447" width="424" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="522" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE II · 路1: energy≥5 计数=2 · 路2: 全员最高=8</text>

        <rect x="746" y="447" width="398" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="945" y="459.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE III · 写 result.txt "2 8\\n" 与基地核心复苏</text>
      </g>
    </svg>
`,Ee={"E-A8-01":{art:Le,mount:ve,step:.25,lessons:[{id:"normal",title:"日志读取"},{id:"missing",title:"缺文件(NO)"}]},"E-A8-02":{art:Se,mount:Ce,step:.25,lessons:[{id:"public",title:"报告印制"},{id:"all_negative",title:"全负边界"}]},"E-A8-03":{art:Ae,mount:Te,step:.25,lessons:[{id:"normal",title:"双轨归档"},{id:"missing",title:"缺文件(NO)"}]}},ye="(prefers-reduced-motion: reduce)";function Oe({level:Nt,stage:C,run:z,speed:r,obscured:a,openReport:x,onFinish:m}){const n=Ee[Nt],e=we(Nt),Yt="arch-"+xt.useId().replace(/[^\w-]/g,"")+"-",f=xt.useRef(null),Wt=xt.useRef(null),l=xt.useRef(void 0),b=xt.useRef(void 0),[Ot,Kt]=xt.useState(),ft=Ot?.run===z?Ot.algorithm:void 0,S=xt.useMemo(()=>be(Nt,z,ft!==void 0),[Nt,z,ft]),[t,o]=xt.useState(),[s,g]=xt.useState(r===2?2:1),[k,c]=xt.useState(()=>matchMedia(ye).matches),[i,U]=xt.useState(()=>document.hidden),[w,Y]=xt.useState(!0),R=r===0||k,y=a||i||!w,rt=xt.useRef({rate:s,reduced:R,blocked:y,obscured:a,inView:w});xt.useLayoutEffect(()=>{const h=f.current;if(h)return l.current=n.mount(me(h,n.art,Yt)),()=>{l.current=void 0,h.replaceChildren()}},[n,Yt]),xt.useLayoutEffect(()=>{const h=matchMedia(ye);function T(){c(h.matches)}function G(){b.current?.clock.setBlocked(document.hidden||rt.current.obscured||!rt.current.inView),U(document.hidden)}function K(){b.current?.clock.setBlocked(!0)}h.addEventListener("change",T),document.addEventListener("visibilitychange",G),window.addEventListener("pagehide",K),window.addEventListener("pageshow",G);let L;return typeof IntersectionObserver<"u"&&Wt.current&&(L=new IntersectionObserver(ut=>{const j=!!(ut[0]?.isIntersecting??!0);Y(j),b.current?.clock.setBlocked(document.hidden||rt.current.obscured||!j)},{threshold:.05}),L.observe(Wt.current)),()=>{h.removeEventListener("change",T),document.removeEventListener("visibilitychange",G),window.removeEventListener("pagehide",K),window.removeEventListener("pageshow",G),L?.disconnect()}},[]),xt.useLayoutEffect(()=>{(r===1||r===2)&&g(r)},[r]),xt.useLayoutEffect(()=>{rt.current={rate:s,reduced:R,blocked:y,obscured:a,inView:w};const h=b.current;h&&(h.clock.setRate(s),h.clock.setBlocked(y),R&&!y&&h.clock.seek(h.end))},[s,R,y,a,w]),xt.useLayoutEffect(()=>{const h=l.current;if(!h)return;const T=S.state==="idle_fault"&&z.state!=="idle"?0:h.duration(S.state),G=ke(T,L=>{h.draw(L.time,T,S,ft),o({...L,view:S,end:T})});b.current={clock:G,end:T};const K=rt.current;return G.setRate(K.rate),G.setBlocked(K.blocked||document.hidden),K.reduced||T===0?G.seek(T):G.play(),()=>{G.dispose(),b.current=void 0}},[S,ft,n,z.state]),xt.useEffect(()=>{y||!t||t.view!==S||t.playing||t.time<t.end||(S.state==="passed"||S.state==="boss_clear")&&z.state==="result"&&z.report.source!=="trusted_fixture"&&m(z.report)},[y,t,S,z,m]);const W=t?.time??0,P=t?.end??0,vt=!!t?.playing,E=y||R||P===0,V=()=>b.current?.clock;return v.jsxs("div",{className:"archive-stage","data-scene":Nt,"data-archive-state":S.state,"data-archive-art":"ready","data-conceal-public":S.concealPublic?"":void 0,children:[v.jsx("div",{className:"archive-frame",ref:Wt,children:v.jsx("div",{className:"archive-art",ref:f})}),v.jsxs("div",{className:"archive-status",children:[v.jsxs("p",{role:"status",children:[v.jsx("strong",{children:S.status}),S.count&&v.jsxs("span",{children:["通过 ",S.count," 组用例"]})]}),S.caption&&v.jsx("p",{className:"archive-caption",children:S.caption}),S.detail&&v.jsx("p",{children:S.detail})]}),v.jsxs("div",{className:"archive-controls",children:[v.jsxs("div",{className:"archive-buttons",role:"group","aria-label":"动画播放",children:[v.jsx("button",{type:"button",disabled:E,onClick:()=>vt?V()?.pause():V()?.play(W>=P),children:vt?"暂停":W>=P?"重播":"播放"}),v.jsx("button",{type:"button",disabled:E||W<=0,onClick:()=>V()?.seek(W-n.step),children:"后退一步"}),v.jsx("button",{type:"button",disabled:E||W>=P,onClick:()=>V()?.seek(W+n.step),children:"前进一步"}),v.jsx("button",{type:"button",disabled:E||W>=P,onClick:()=>V()?.seek(P),children:"跳至终帧"})]}),v.jsxs("div",{className:"archive-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(h=>v.jsxs("button",{type:"button","aria-pressed":s===h&&!R,disabled:R||y,onClick:()=>g(h),children:[h,"×"]},h)),R&&v.jsx("small",{children:"减少动态效果"})]}),v.jsxs("label",{className:"archive-scrubber",children:["动画进度",v.jsx("input",{type:"range",min:0,max:P,step:"any",value:W,disabled:E,onChange:h=>V()?.seek(Number(h.currentTarget.value))}),v.jsxs("span",{children:[W.toFixed(2)," / ",P.toFixed(2)," s"]})]}),v.jsxs("div",{className:"archive-buttons",role:"group","aria-label":"教学演示",children:[n.lessons.map(h=>v.jsxs("button",{type:"button","aria-pressed":ft===h.id,disabled:y||z.state==="pending"||R&&ft===h.id,onClick:()=>ft===h.id?V()?.play(!0):Kt({run:z,algorithm:h.id}),children:["演示",h.title]},h.id)),ft&&v.jsx("button",{type:"button",disabled:y,onClick:()=>Kt(void 0),children:"结束演示"}),z.state!=="idle"&&v.jsx("button",{type:"button",onClick:x,children:"判题报告"})]})]}),!S.concealPublic&&v.jsxs("details",{className:"archive-sample",open:!0,children:[v.jsx("summary",{children:S.publicOutput||S.fileReceipt?.status!=="idle"?"公开虚拟文件与通道验收回执":"公开虚拟文件与通道样例"}),v.jsx("p",{className:"archive-sandbox-note",children:e.sandboxNote}),v.jsxs("div",{className:"console-results",children:[e.inputFile&&v.jsxs("div",{"data-archive-channel":"input-file",children:[v.jsxs("strong",{children:["公开输入文件 · ",e.inputFile.name,"（只读）"]}),v.jsx("pre",{children:e.inputFile.content})]}),v.jsxs("div",{"data-archive-channel":"stdin",children:[v.jsx("strong",{children:"标准输入（stdin）"}),v.jsx("pre",{children:e.stdin.used?C.stdin:"（空，本关从虚拟文件读取）"})]}),v.jsxs("div",{"data-archive-channel":"stdout",children:[v.jsxs("strong",{children:["标准输出（stdout）",S.publicOutput?" · 实测 / 预期":" · 预期"]}),v.jsx("pre",{children:S.publicOutput?`实测：${S.publicOutput.actual||"（空）"}
预期：${S.publicOutput.expected||"（合法为空）"}`:e.stdout.used?e.stdout.expected:"（正常流程合法为空）"})]}),e.expectedOutputFile&&v.jsxs("div",{"data-archive-channel":"output-file",children:[v.jsxs("strong",{children:["公开预期输出文件 · ",e.expectedOutputFile.name]}),v.jsx("pre",{children:e.expectedOutputFile.content})]})]}),S.fileReceipt&&v.jsxs("div",{className:"archive-file-receipt","data-receipt-status":S.fileReceipt.status,children:[v.jsxs("strong",{children:["输出文件 ",S.fileReceipt.fileName," 验收：",S.fileReceipt.verdictLabel]}),v.jsxs("span",{children:[" — ",S.fileReceipt.note]})]})]})]})}export{Oe as ArchiveStage};
