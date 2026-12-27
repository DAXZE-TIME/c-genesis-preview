import{a as tt,b as et,r as U,j as $,c as rt}from"./main-BxeYHnjk.js";import"./index-DZ_an_6q.js";const it={"E-A3-01":{idle_fault:"观测台矩阵光孔读数漂移，横向扫描龙门架停滞在待机位。请编写行和校准程序，恢复各行能量汇流。",demo_guide:"教学示意：扫描架先沿第 0 行依次采集 1、2、3 汇入主表读数 6，再复位清零并沿第 1 行采集 4、5、6 汇入读数 15。",compile_error:"主供电闸刀保持断开，机构处于冷态锁定（约 1.15 秒）。请检查语法、变量声明与分号后重新提交。",runtime_error:"程序运行中途发生异常中断，丝杠龙门架紧急机械抱闸。请排查数组越界、非法内存访问或输入读取异常。",public_mismatch_1:"公开首例输出未对齐目标值（期望 6 15）。请核对是否误算为列和，或切换新行时未将行累加器清零。",public_mismatch_2:"公开样例输出偏差：请核查每行累加器是否在行首清零并严格按行独立输出。",public_difference:"公开样例输出与期望行和（6 15）不符，请检查读入与累加输出格式。",hidden_fail:"公开首例校验已通过，但右侧密封隔板内暗盒验收触发告警。当前通过进度：{count}（密封用例数据已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"全部行列汇流回路锁定成功！双行能量视液管归位，观测台光学光圈稳定常亮，星图矩阵恢复正常测绘。"},"E-A3-02":{idle_fault:"黄铜雷达转向台的行列坐标系卡死在原始倾角，无法将 r×c 阵列正确旋转为 c×r 输出。请编写矩阵转置程序。",demo_guide:"教学示意：转向齿轮组将原矩阵每一列依次旋转映射为新矩阵的每一行，保持原坐标 (i, j) 精准落位至 (j, i)。",compile_error:"转向台主电闸未合闸，机械保持冷态锁定（约 1.15 秒）。请修正代码编译错误后再试。",runtime_error:"运行期发生异常，黄铜雷达转向台在旋转中途机械抱闸。请检查行列边界 r 与 c 是否写反导致数组越界。",public_mismatch_1:"公开首例验收未通过。请确认输出外层循环边界为原列数 c、内层为原行数 r，且元素索引已正确完成行列互换。",public_mismatch_2:"非方阵转置尺寸偏差：请重点检查非方阵（r != c）时的换行位置、空格分隔及下标顺序。",public_difference:"公开样例输出与期望 3×2 转置矩阵不符，请核对输出行列顺序。",hidden_fail:"公开首例校验已通过，但右侧不透明密封隔板内暗盒验收未通过。当前通过进度：{count}（密封用例已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"全部转置矩阵校验通过！雷达方位齿环顺滑啮合，观测阵列成功完成 90° 坐标镜像对齐。"},"E-A3-03":{idle_fault:"天穹热点定位仪主镜散焦，无法在星图矩阵中按行优先顺序锁定最强能量源及其首次出现的 0-based 坐标。",demo_guide:"教学示意：探针以首个格点 (0, 0) 为基准逐行扫描，仅在遇到严格更大的读数时推进极值与坐标，忽略后续等值干扰。",compile_error:"主母线断电冷锁（约 1.15 秒），穹顶定位仪未通电。请修复语法或声明错误后重新提交。",runtime_error:"程序在运行期异常终止，穹顶双轴悬臂中途机械抱闸。请检查数组容量、循环边界及输入读取逻辑。",public_mismatch_1:"公开首例验收未通过。请核查是否误用 >= 覆盖了首次坐标，或未按行优先顺序输出 0 起坐标。",public_mismatch_2:"坐标或初值偏差：请检查是否输出了 1 起坐标，或把初始最大值错设为 0 导致全负数失准。",public_difference:"公开样例输出与期望最大值及首现坐标（8 0 1）不符。",hidden_fail:"公开首例已锁定通过，但右侧完全不透明密封隔板内暗盒验收未通过。当前通过进度：{count}（密封用例已隔离保护）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",boss_clear:"三幕机械校准全数完成！天穹热点坐标精准锁死，A3 观测区穹顶观测系统全面恢复运转。"}},nt=["【第一幕·基准起扫】穹顶探针以首格 (0, 0) 立准，按行优先顺序展开全阵列热源普查！","【第二幕·首现钳位】严格极值滤网生效，同值干扰已被机械棘轮拒止，首次热点坐标牢牢锁死！","【第三幕·穹顶贯通】天穹热点定位仪全功率校准完成，A3 观测区星图网络正式重连！"];function J(r,y,F){return(it[r][y]??"").replace("{count}",F||"--")}const st={"E-A3-01":{intro:"星图矩阵未校准，等待按行输出采样总和。",compile:"编译未通过，星图矩阵机构拒签。",runtime:"运行异常或超时，星图扫描机构急停。"},"E-A3-02":{intro:"雷达阵列错位，导航方向失准。",compile:"编译未通过，雷达转向机构拒签。",runtime:"运行异常或超时，雷达转向急停。"},"E-A3-03":{intro:"天穹热斑漂移，主观测穹顶处于闭合锁定态。",compile:"编译未通过，天穹热点定位仪拒签。",runtime:"运行异常或超时，星环扫描机构急停。"}},ot=new Set(["runtime_error","timeout","memory_limit","output_limit"]),Y=r=>r.match(/[^\x09-\x0d\x20]+/g)??[],q=r=>r.trim().split(/\r?\n/).map(y=>Y(y)).filter(y=>y.length>0),X=(r,y)=>r.length===y.length&&r.every((F,C)=>F===y[C]);function at(r,y,F,C){const v=Y(F),P=Y(C),c=q(F).map(p=>p.join(" "));if(r==="E-A3-01"){const[p,z,...m]=Y(y),e=Number(p),T=Number(z);if(Number.isInteger(e)&&Number.isInteger(T)&&e>0&&T>0&&m.length>=e*T){const u=Array.from({length:T},(l,L)=>{let A=0;for(let i=0;i<e;i++)A+=Number(m[i*T+L]);return String(A)});if((X(v,u)||v.length===e&&X(v,u.slice(0,e)))&&!X(v,P))return{state:"public_mismatch_1",status:"公开差异：请核查按行求和与按列求和顺序。",actualTokens:v,actualLines:c};const N=[];let t=0;for(let l=0;l<e;l++){for(let L=0;L<T;L++)t+=Number(m[l*T+L]);N.push(String(t))}const w=String(t);if(X(v,N)&&!X(N,P)||v.length===1&&v[0]===w&&P.length>1)return{state:"public_mismatch_2",status:"公开差异：请核查每行累加器是否在行首清零并逐行输出。",actualTokens:v,actualLines:c}}}if(r==="E-A3-02"){const[p,z,...m]=Y(y),e=Number(p),T=Number(z),u=q(F);if(Number.isInteger(e)&&Number.isInteger(T)&&e>0&&T>0&&m.length>=e*T){const N=m.slice(0,e*T);if(u.length===e&&u.every(t=>t.length===T)&&v.length===e*T)return{state:"public_mismatch_2",status:"公开差异：请核查转置矩阵尺寸。",actualTokens:v,actualLines:c};if(X(v,N))return{state:"public_mismatch_1",status:"公开差异：请核查行列下标交换。",actualTokens:v,actualLines:c}}}if(r==="E-A3-03"&&P.length===3){if(X(v,["8","1","0"]))return{state:"public_mismatch_1",status:"公开差异：误用 >= 覆盖重复最大值，坐标漂移至 (1, 0)。",actualTokens:v,actualLines:c};if(X(v,["8","1","2"])||v.length===3&&(v[1]!==P[1]||v[2]!==P[2]))return{state:"public_mismatch_2",status:"公开差异：请核查 0 起坐标输出与首元素初值初始化。",actualTokens:v,actualLines:c}}return{state:"public_difference",status:"公开样例差异",actualTokens:v,actualLines:c}}function lt(r){const y=r.settlement;if(y)return y.awarded?"首通结算：+"+y.xp+" XP · +"+y.parts+" 零件"+(y.next==="E-A4-01"?" · 下一章：A4 自动化工坊 (E-A4-01)":""):"本关奖励已入账"}function ct(r,y,F,C=!1){const v=st[r],P={state:"idle_fault",status:v.intro,caption:J(r,"idle_fault",""),detail:"",count:"",ratio:0,concealPublic:!1};if(C)return{...P,state:"demo_guide",status:"教学演示（示例推演，非你的代码运行轨迹）",caption:J(r,"demo_guide","")};if(F.state!=="result"){if(F.state==="idle")return P;const T=tt(F,!1);return{...P,status:T.label,detail:F.state==="error"?F.message:T.direction}}const c=F.report;if(c.source==="trusted_fixture")return P;const p=c.caseScope==="hidden",m=c.total!==void 0&&c.passed!==void 0?c.passed+" / "+c.total:"",e={...P,status:et(c).label,concealPublic:p,count:m,ratio:c.total&&c.passed!==void 0?c.passed/c.total:0,passed:c.passed};if(c.status==="compile_error"||c.status==="compile_timeout"){const T=p?"":c.diagnostics?.split(/\r?\n/).find(u=>u.trim())||c.message||e.status;return{...e,state:"compile_error",status:v.compile,caption:J(r,"compile_error",m),detail:T}}if(ot.has(c.status))return{...e,state:"runtime_error",status:v.runtime,caption:J(r,"runtime_error",m),detail:p?"":e.status};if(c.status==="wrong_answer"||c.status==="no_output"){if(p)return{...e,state:"hidden_fail",status:"公开样例通过，隐藏用例未全部通过。",caption:J(r,"hidden_fail",m)};if(c.caseScope!=="public"||!c.visible)return e;const T={actual:c.visible.stdout,expected:c.visible.expected},u=at(r,y,T.actual,T.expected),N=u.state??"public_difference";return{...e,...u,caption:J(r,N,m),publicOutput:T}}if(c.status==="passed"){const T=!p&&c.visible?{actual:c.visible.stdout,expected:c.visible.expected}:void 0;if(c.mode==="sample")return{...e,state:"sample_pass",status:"公开样例通过",caption:J(r,"sample_pass",m),publicOutput:T};const u=r==="E-A3-03"?"boss_clear":"passed";return{...e,state:u,status:r==="E-A3-03"?"全部校验通过，主观测穹顶开启。":"全部校验通过",caption:J(r,u,m),publicOutput:T,settlementText:r==="E-A3-03"?lt(c):void 0,bossActs:r==="E-A3-03"?nt:void 0}}return e}const dt="http://www.w3.org/2000/svg";function O(r,y={},F=null){const C=document.createElementNS(dt,r);for(const[v,P]of Object.entries(y))C.setAttribute(v,String(P));return F&&F.appendChild(C),C}function ft(r,y,F){const C=z=>F+z,v=document.createElement("template");v.innerHTML=y.replace(/\bid="([\w-]+)"/g,(z,m)=>'id="'+C(m)+'"').replace(/\bhref="#([\w-]+)"/g,(z,m)=>'href="#'+C(m)+'"').replace(/url\(#([\w-]+)\)/g,(z,m)=>"url(#"+C(m)+")");const P=v.content.firstElementChild;if(!(P instanceof SVGSVGElement))throw new Error("观测区工位缺少 SVG 图层。");const c=z=>{const m=P.querySelector("#"+C(z));if(!m)throw new Error("观测区工位缺少 SVG 图层："+z);return m};function p(...z){for(const m of z){const e=c(m);e.localName==="text"&&e.setAttribute("data-public-reading","");for(const T of e.querySelectorAll("text"))T.setAttribute("data-public-reading","")}}return r.replaceChildren(P),{get:c,concealText:p,paint:z=>"url(#"+C(z)+")"}}function xt({get:r,paint:y}){const F=[[1,2,3],[4,5,6]],C=[345,460,575],v=[184,322],P={idle_fault:3.2,demo_guide:7.2,compile_error:1.15,runtime_error:2.4,public_mismatch_1:2.6,public_mismatch_2:2.6,public_difference:0,hidden_fail:2.8,sample_pass:3.2,passed:3.2,boss_clear:3.2},c=(i,n,s)=>Math.max(n,Math.min(s,i)),p=(i,n,s)=>i+(n-i)*c(s,0,1),z=i=>{const n=c(i,0,1);return n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2},m=i=>1-Math.pow(1-c(i,0,1),3);function e(i,n,s,_,h,x){let B="";const b=Math.PI*2/n;for(let M=0;M<n;M++){const G=M*b,g=G+b*.22,I=G+b*.45,f=G+b*.68,o=(d,a)=>`${(Math.cos(a)*d).toFixed(2)},${(Math.sin(a)*d).toFixed(2)}`;B+=(M===0?"M ":"L ")+o(_,G)+" L "+o(s,g)+" L "+o(s,I)+" L "+o(_,f)+" "}B+="Z",i.appendChild(O("path",{d:B,fill:h,stroke:x,"stroke-width":1})),i.appendChild(O("circle",{r:(_*.48).toFixed(1),fill:"#141c1a",stroke:x,"stroke-width":1}))}e(r("dialRingI"),16,35,31,"none","#635943"),e(r("dialRingJ"),18,35,31,"none","#635943"),e(r("carriagePinion"),10,10,7.2,y("brassV"),"#4d3719"),e(r("valve0"),8,17,12.5,y("brassV"),"#4d3719"),e(r("valve1"),8,17,12.5,y("brassV"),"#4d3719"),e(r("calibrationRing"),12,18.5,14.5,"none","#edcc83");function T(i,n){const s=r(i);for(let _=114;_<=398;_+=8)s.appendChild(O("line",{x1:n,y1:_,x2:n+14,y2:_+4}))}T("screwThreadsL",270),T("screwThreadsR",636);const u=[[],[]],N=r("matrixCellsLayer");for(let i=0;i<2;i++)for(let n=0;n<3;n++){const s=C[n],_=v[i],h=O("g",{transform:`translate(${s}, ${_})`});h.appendChild(O("circle",{r:38,fill:y("brassV"),stroke:"#5a411f","stroke-width":1.6})),h.appendChild(O("circle",{r:31,fill:y("lensWell"),stroke:"#635943","stroke-width":1.2})),h.appendChild(O("line",{x1:-26,y1:0,x2:26,y2:0,stroke:"#3a4f47","stroke-width":.9})),h.appendChild(O("line",{x1:0,y1:-26,x2:0,y2:26,stroke:"#3a4f47","stroke-width":.9}));const x=O("circle",{r:28,fill:"none",stroke:"#b9f6a1","stroke-width":3,opacity:0,filter:y("glowSoft")});h.appendChild(x);const B=O("text",{x:0,y:7,"text-anchor":"middle",class:"svg-mono","font-size":22,"font-weight":700,fill:"#f4edda"});B.textContent=String(F[i][n]),h.appendChild(B),h.appendChild(O("rect",{x:-24,y:24,width:48,height:15,rx:3,fill:"#121a18",stroke:"#9d7948","stroke-width":.9}));const b=O("text",{x:0,y:34.5,"text-anchor":"middle",class:"svg-mono","font-size":9.5,fill:"#edcc83"});b.textContent=`[${i}][${n}]`,h.appendChild(b),h.appendChild(O("ellipse",{cx:-10,cy:-12,rx:10,ry:5,fill:"#ffffff",opacity:.14,transform:"rotate(-28)"})),N.appendChild(h),u[i][n]={ring:x,valText:B}}const t={modePillBg:r("modePillBg"),modeBadgeText:r("modeBadgeText"),headerStatusText:r("headerStatusText"),beaconGlow:r("beaconGlow"),beaconCore:r("beaconCore"),beaconLabel:r("beaconLabel"),needleI:r("needleI"),needleJ:r("needleJ"),addrReadout:r("addrReadout"),powerStatusText:r("powerStatusText"),breakerHandle:r("breakerHandle"),powerLampGlow:r("powerLampGlow"),breakerNote:r("breakerNote"),coldLockBar:r("coldLockBar"),scannerGantry:r("scannerGantry"),scannerCarriage:r("scannerCarriage"),carriagePinion:r("carriagePinion"),scanPulse:r("scanPulse"),brakeCaliperTop:r("brakeCaliperTop"),brakeCaliperBot:r("brakeCaliperBot"),brakeSparks:r("brakeSparks"),screwThreadsL:r("screwThreadsL"),screwThreadsR:r("screwThreadsR"),rowBeam0:r("rowBeam0"),rowBeam1:r("rowBeam1"),clampTL:r("clampTL"),clampTR:r("clampTR"),clampBL:r("clampBL"),clampBR:r("clampBR"),pipeFill0:r("pipeFill0"),pipeFill1:r("pipeFill1"),accText0:r("accText0"),accText1:r("accText1"),valve0:r("valve0"),valve1:r("valve1"),gaugeNeedle0:r("gaugeNeedle0"),gaugeNeedle1:r("gaugeNeedle1"),gaugeVal0:r("gaugeVal0"),gaugeVal1:r("gaugeVal1"),gaugeLamp0:r("gaugeLamp0"),gaugeLamp1:r("gaugeLamp1"),calibrationRing:r("calibrationRing"),irisGlow:r("irisGlow"),irisCore:r("irisCore"),calibTitle:r("calibTitle"),calibSub:r("calibSub"),hiddenSealShutter:r("hiddenSealShutter"),sealedCount:r("sealed-count-text")};function w(i,n,s,_){const h=Number.isFinite(n)?n:0,B=-90+c(h,0,24)/24*180,b=i===0?t.gaugeNeedle0:t.gaugeNeedle1,M=i===0?t.gaugeVal0:t.gaugeVal1,G=i===0?t.gaugeLamp0:t.gaugeLamp1;b.setAttribute("transform",`rotate(${B.toFixed(2)})`),M.textContent=_!==void 0?_:String(Math.round(h)),G.setAttribute("fill",s)}function l(i){const n=p(0,12,i);t.clampTL.setAttribute("transform",`translate(${(262+n).toFixed(1)}, ${(84+n).toFixed(1)})`),t.clampTR.setAttribute("transform",`translate(${(658-n).toFixed(1)}, ${(84+n).toFixed(1)}) scale(-1, 1)`),t.clampBL.setAttribute("transform",`translate(${(262+n).toFixed(1)}, ${(428-n).toFixed(1)}) scale(1, -1)`),t.clampBR.setAttribute("transform",`translate(${(658-n).toFixed(1)}, ${(428-n).toFixed(1)}) scale(-1, -1)`)}function L(){for(let i=0;i<2;i++)for(let n=0;n<3;n++)u[i][n].ring.setAttribute("opacity","0"),u[i][n].ring.setAttribute("stroke","#b9f6a1"),u[i][n].valText.setAttribute("fill","#f4edda")}function A(i,n,s,_,h){const x=s.state,B=Math.max(0,n*1e3),b=h?B:c(i*1e3,0,B),M=B>0?b/B:1;if(L(),t.coldLockBar.setAttribute("opacity","0"),t.coldLockBar.setAttribute("visibility","hidden"),t.coldLockBar.setAttribute("transform","translate(0, -34)"),t.brakeCaliperTop.setAttribute("transform","translate(0, -56)"),t.brakeCaliperBot.setAttribute("transform","translate(0, 56)"),t.brakeSparks.setAttribute("opacity","0"),t.scanPulse.setAttribute("opacity","0"),t.rowBeam0.setAttribute("opacity","0"),t.rowBeam1.setAttribute("opacity","0"),t.pipeFill0.setAttribute("fill",y("energyGreen")),t.pipeFill1.setAttribute("fill",y("energyGreen")),t.hiddenSealShutter.setAttribute("visibility","hidden"),t.hiddenSealShutter.setAttribute("transform","translate(0, -400)"),t.irisGlow.setAttribute("opacity","0"),t.irisCore.setAttribute("fill","#263530"),l(0),t.breakerHandle.setAttribute("transform","translate(37, 36)"),t.powerStatusText.textContent="POWER ON",t.powerStatusText.setAttribute("fill","#b9f6a1"),t.powerLampGlow.setAttribute("fill","#b9f6a1"),t.powerLampGlow.setAttribute("opacity","0.85"),t.breakerNote.textContent="机构已通电",x==="idle_fault"){const f=h?.4:.25+.25*Math.sin(b*.012),o=h?0:Math.sin(b*.03)*1.8;t.modeBadgeText.textContent="离线故障 FAULT",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent="星图矩阵观测台未校准 · 等待指令",t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity",f.toFixed(2)),t.beaconLabel.textContent="UNCALIBRATED",t.beaconLabel.setAttribute("fill","#fb9873"),t.powerLampGlow.setAttribute("fill","#fb9873"),t.powerLampGlow.setAttribute("opacity",f.toFixed(2)),t.breakerNote.textContent="供电不稳",t.needleI.setAttribute("transform",`rotate(${(-40+o).toFixed(1)})`),t.needleJ.setAttribute("transform",`rotate(${(-55-o).toFixed(1)})`),t.addrReadout.textContent="a[--][--]",t.scannerGantry.setAttribute("transform",`translate(0, ${(184+o*.6).toFixed(1)})`),t.scannerCarriage.setAttribute("transform",`translate(${(322+o).toFixed(1)}, 0)`),t.pipeFill0.setAttribute("width","0"),t.pipeFill1.setAttribute("width","0"),t.accText0.textContent="--",t.accText1.textContent="--",w(0,0,"#4d3228"),w(1,0,"#4d3228"),t.calibTitle.textContent="观测台未校准",t.calibSub.textContent="OUT: -- , --";return}if(x==="compile_error"){t.modeBadgeText.textContent="冷态锁定 LOCKED",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent=(s.detail||"编译失败 · 1.15s 冷态锁定（机构未通电）").slice(0,38),t.beaconCore.setAttribute("fill","#5e2c22"),t.beaconGlow.setAttribute("opacity","0"),t.beaconLabel.textContent="COLD LOCK",t.beaconLabel.setAttribute("fill","#fb9873"),t.breakerHandle.setAttribute("transform","translate(37, 68)"),t.powerStatusText.textContent="POWER OFF",t.powerStatusText.setAttribute("fill","#fb9873"),t.powerLampGlow.setAttribute("opacity","0"),t.breakerNote.textContent="冷态断电锁定";const f=m(c(b/320,0,1)),o=!h&&b>320&&b<460?Math.sin((b-320)*.09)*2.5:0;t.coldLockBar.setAttribute("visibility","visible"),t.coldLockBar.setAttribute("opacity","1"),t.coldLockBar.setAttribute("transform",`translate(0, ${(-34+f*44+o).toFixed(1)})`),t.needleI.setAttribute("transform","rotate(-40)"),t.needleJ.setAttribute("transform","rotate(-55)"),t.addrReadout.textContent="COMPILE ERR",t.scannerGantry.setAttribute("transform","translate(0, 184)"),t.scannerCarriage.setAttribute("transform","translate(345, 0)"),t.pipeFill0.setAttribute("width","0"),t.pipeFill1.setAttribute("width","0"),t.accText0.textContent="0",t.accText1.textContent="0",w(0,0,"#2b3833"),w(1,0,"#2b3833"),t.calibTitle.textContent="冷态锁定",t.calibSub.textContent="NO POWER · 0V";return}if(x==="runtime_error"){t.modeBadgeText.textContent="抱闸中断 BRAKE",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent=s.concealPublic?"隐藏用例运行异常 · 扫描滑车机械抱闸":"运行失败 · 扫描滑车中途机械抱闸",t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity",(h?.5:.35+.35*Math.sin(b*.025)).toFixed(2)),t.beaconLabel.textContent="BRAKE JAM",t.beaconLabel.setAttribute("fill","#fb9873");let f=345,o=0,d=0;if(b<900)f=p(345,442,z(b/900)),t.addrReadout.textContent="a[0][0] → [1]",t.pipeFill0.setAttribute("width",p(0,56,b/900).toFixed(1)),t.accText0.textContent="1";else{const a=b-900;d=m(c(a/180,0,1)),o=!h&&a<450?Math.sin(a*.08)*(1-a/450)*7:0,f=442+o,t.addrReadout.textContent="HALT @ [0][1]",t.pipeFill0.setAttribute("fill",y("energyRust")),t.pipeFill0.setAttribute("width",p(56,18,c(a/500,0,1)).toFixed(1)),t.accText0.textContent="ERR",t.brakeSparks.setAttribute("opacity",a<650?(.4+.6*Math.abs(Math.sin(a*.05))).toFixed(2):"0.15"),u[0][1].ring.setAttribute("stroke","#fb9873"),u[0][1].ring.setAttribute("opacity","0.9")}t.brakeCaliperTop.setAttribute("transform",`translate(0, ${(-56+d*14).toFixed(1)})`),t.brakeCaliperBot.setAttribute("transform",`translate(0, ${(56-d*14).toFixed(1)})`),t.scannerGantry.setAttribute("transform","translate(0, 184)"),t.scannerCarriage.setAttribute("transform",`translate(${f.toFixed(1)}, 0)`),t.carriagePinion.setAttribute("transform",`translate(0, -41) rotate(${((f-345)*2.5).toFixed(1)})`),t.needleI.setAttribute("transform","rotate(-40)"),t.needleJ.setAttribute("transform",`rotate(${p(-55,-8,c(b/900,0,1)).toFixed(1)})`),t.pipeFill1.setAttribute("width","0"),t.accText1.textContent="--",w(0,b<900?1:0,"#fb9873"),w(1,0,"#4d3228"),t.calibTitle.textContent="机械抱闸中断",t.calibSub.textContent=s.count?`PASSED: ${s.count}`:"RUNTIME FAULT";return}if(x==="demo_guide"){t.modeBadgeText.textContent="教学示意 DEMO",t.modeBadgeText.setAttribute("fill","#edcc83"),t.modePillBg.setAttribute("stroke","#edcc83"),t.beaconCore.setAttribute("fill","#8ee6cd"),t.beaconGlow.setAttribute("fill","#8ee6cd"),t.beaconGlow.setAttribute("opacity","0.55"),t.beaconLabel.textContent="DEMO MODE",t.beaconLabel.setAttribute("fill","#8ee6cd");let f=v[0],o=C[0],d=0,a=0,k=0,S=0,E=0,V=0,j=0,H=0,D=0;if(b<800)o=C[0],a=0,k=1,E=p(0,48,m(b/800)),D=Math.sin(b/800*Math.PI),u[0][0].ring.setAttribute("opacity","0.95"),t.headerStatusText.textContent="教学示意 · 第 0 行扫描 a[0][0] = 1 → 行和 1";else if(b<1600){const R=(b-800)/800;o=p(C[0],C[1],z(c(R/.55,0,1))),a=R>.45?1:0,k=R>.5?3:1,E=p(48,118,m(R)),D=R>.5?Math.sin((R-.5)/.5*Math.PI):0,u[0][0].ring.setAttribute("opacity","0.55"),R>.5&&u[0][1].ring.setAttribute("opacity","0.95"),t.headerStatusText.textContent="教学示意 · 第 0 行扫描 a[0][1] = 2 → 累加 3"}else if(b<2600){const R=(b-1600)/1e3;o=p(C[1],C[2],z(c(R/.45,0,1))),a=R>.4?2:1,k=R>.45?6:3,E=p(118,198,m(R)),j=p(0,6,m(c((R-.45)/.55,0,1))),D=R>.45&&R<.85?Math.sin((R-.45)/.4*Math.PI):0,u[0][0].ring.setAttribute("opacity","0.6"),u[0][1].ring.setAttribute("opacity","0.6"),R>.45&&(u[0][2].ring.setAttribute("opacity","1"),t.rowBeam0.setAttribute("opacity",p(0,.75,(R-.45)/.55).toFixed(2))),t.headerStatusText.textContent="教学示意 · 第 0 行扫描 a[0][2] = 3 → 行和 6"}else if(b<3500){const R=(b-2600)/900,W=z(R);o=p(C[2],C[0],W),f=p(v[0],v[1],W),d=R>.5?1:0,a=0,k=6,E=198,j=6,t.rowBeam0.setAttribute("opacity","0.65");for(let Z=0;Z<3;Z++)u[0][Z].ring.setAttribute("opacity","0.55");t.headerStatusText.textContent="教学示意 · 切换第 1 行 · 行累加器清零"}else if(b<4500){const R=(b-3500)/1e3;f=v[1],o=C[0],d=1,a=0,k=6,E=198,j=6,S=4,V=p(0,62,m(R)),D=Math.sin(R*Math.PI),t.rowBeam0.setAttribute("opacity","0.6");for(let W=0;W<3;W++)u[0][W].ring.setAttribute("opacity","0.55");u[1][0].ring.setAttribute("opacity","0.95"),t.headerStatusText.textContent="教学示意 · 第 1 行扫描 a[1][0] = 4 → 行和 4"}else if(b<5600){const R=(b-4500)/1100;f=v[1],o=p(C[0],C[1],z(c(R/.5,0,1))),d=1,a=R>.45?1:0,k=6,E=198,j=6,S=R>.5?9:4,V=p(62,130,m(R)),D=R>.5?Math.sin((R-.5)/.5*Math.PI):0,t.rowBeam0.setAttribute("opacity","0.6");for(let W=0;W<3;W++)u[0][W].ring.setAttribute("opacity","0.55");u[1][0].ring.setAttribute("opacity","0.6"),R>.5&&u[1][1].ring.setAttribute("opacity","0.95"),t.headerStatusText.textContent="教学示意 · 第 1 行扫描 a[1][1] = 5 → 累加 9"}else{const R=(b-5600)/1600;f=v[1],o=p(C[1],C[2],z(c(R/.4,0,1))),d=1,a=R>.35?2:1,k=6,E=198,j=6,S=R>.4?15:9,V=p(130,198,m(c(R/.85,0,1))),H=p(0,15,m(c((R-.4)/.55,0,1))),D=R>.4&&R<.78?Math.sin((R-.4)/.38*Math.PI):0,t.rowBeam0.setAttribute("opacity","0.65");for(let W=0;W<3;W++)u[0][W].ring.setAttribute("opacity","0.55");u[1][0].ring.setAttribute("opacity","0.6"),u[1][1].ring.setAttribute("opacity","0.6"),R>.4&&(u[1][2].ring.setAttribute("opacity","1"),t.rowBeam1.setAttribute("opacity",p(0,.75,(R-.4)/.6).toFixed(2))),t.headerStatusText.textContent="教学示意 · 第 1 行扫描 a[1][2] = 6 → 行和 15"}const K=(f-v[0])*.6%8;t.screwThreadsL.setAttribute("transform",`translate(0, ${K.toFixed(1)})`),t.screwThreadsR.setAttribute("transform",`translate(0, ${K.toFixed(1)})`),t.scannerGantry.setAttribute("transform",`translate(0, ${f.toFixed(1)})`),t.scannerCarriage.setAttribute("transform",`translate(${o.toFixed(1)}, 0)`),t.carriagePinion.setAttribute("transform",`translate(0, -41) rotate(${((o-345)*2.2).toFixed(1)})`),t.scanPulse.setAttribute("opacity",(D*.9).toFixed(2)),t.needleI.setAttribute("transform",`rotate(${d===0?-40:40})`),t.needleJ.setAttribute("transform",`rotate(${a===0?-55:a===1?0:55})`),t.addrReadout.textContent=`a[${d}][${a}]`,t.pipeFill0.setAttribute("width",E.toFixed(1)),t.pipeFill1.setAttribute("width",V.toFixed(1)),t.accText0.textContent=String(k),t.accText1.textContent=String(S),t.valve0.setAttribute("transform",`translate(766, 0) rotate(${(E*1.4).toFixed(1)})`),t.valve1.setAttribute("transform",`translate(766, 0) rotate(${(V*1.4).toFixed(1)})`),w(0,j,j>=5.9?"#b9f6a1":"#2b3833"),w(1,H,H>=14.9?"#b9f6a1":"#2b3833"),t.calibTitle.textContent=H>=14.9?"教学示意完成":"逐行扫描中...",t.calibSub.textContent=`DEMO: ${Math.round(j)} , ${Math.round(H)}`;return}if(x==="public_mismatch_1"){const f=m(c(M/.72,0,1)),o=s.actualTokens??[],d=Number.isFinite(Number(o[0]))?Number(o[0]):5,a=Number.isFinite(Number(o[1]))?Number(o[1]):7;t.modeBadgeText.textContent="结果验收 VERIFY",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent=`公开样例偏差 1 · 实测 ${o.join(" ")||"5 7"} ≠ 预期 6 15（疑似按列累加）`,t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity","0.45"),t.beaconLabel.textContent="MISMATCH #1",t.beaconLabel.setAttribute("fill","#fb9873"),t.scannerGantry.setAttribute("transform","translate(0, 322)"),t.scannerCarriage.setAttribute("transform","translate(460, 0)"),t.needleI.setAttribute("transform","rotate(40)"),t.needleJ.setAttribute("transform","rotate(0)"),t.addrReadout.textContent="VERIFY #1",t.pipeFill0.setAttribute("fill",y("energyRust")),t.pipeFill1.setAttribute("fill",y("energyRust")),t.pipeFill0.setAttribute("width",(150*f).toFixed(1)),t.pipeFill1.setAttribute("width",(130*f).toFixed(1)),t.accText0.textContent=String(Math.round(d*f)),t.accText1.textContent=String(Math.round(a*f)),w(0,d*f,"#fb9873"),w(1,a*f,"#fb9873"),t.calibTitle.textContent="读数偏离目标销",t.calibSub.textContent=`GOT: ${o.join(" ")||"5 7"} (EXP 6 15)`.slice(0,26);return}if(x==="public_mismatch_2"){const f=m(c(M/.72,0,1)),o=s.actualTokens??[],d=o.length===1,a=d||Number.isFinite(Number(o[0]))?Number(o[0]):6,k=d?0:Number.isFinite(Number(o[1]))?Number(o[1]):21;t.modeBadgeText.textContent="结果验收 VERIFY",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent=d?`公开样例偏差 2 · 仅输出整阵总和 ${o[0]}（需逐行清零输出）`:`公开样例偏差 2 · 第 1 行超程至 ${k}（行间累加器未清零）`,t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity","0.5"),t.beaconLabel.textContent="OVERFLOW #2",t.beaconLabel.setAttribute("fill","#fb9873"),t.scannerGantry.setAttribute("transform","translate(0, 322)"),t.scannerCarriage.setAttribute("transform","translate(575, 0)"),t.needleI.setAttribute("transform","rotate(40)"),t.needleJ.setAttribute("transform","rotate(55)"),t.addrReadout.textContent="VERIFY #2",t.rowBeam0.setAttribute("opacity",d?"0":"0.6"),t.pipeFill0.setAttribute("fill",y(d?"energyRust":"energyGreen")),t.pipeFill0.setAttribute("width",(198*f).toFixed(1)),t.pipeFill1.setAttribute("fill",y("energyRust")),t.pipeFill1.setAttribute("width",(198*f).toFixed(1)),t.accText0.textContent=String(Math.round(a*f)),t.accText1.textContent=d?"--":String(Math.round(k*f)),w(0,a*f,a===6?"#b9f6a1":"#fb9873"),w(1,k*f,"#fb9873",d?"--":void 0),t.calibTitle.textContent=d?"缺少逐行输出":"ROW 1 仪表超程",t.calibSub.textContent=`GOT: ${o.join(" ")||"6 21"} (EXP 6 15)`.slice(0,26);return}if(x==="public_difference"){const f=s.actualTokens??[],o=f[0]!==void 0?Number(f[0]):NaN,d=f[1]!==void 0?Number(f[1]):NaN;t.modeBadgeText.textContent="结果验收 VERIFY",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent="公开样例输出与预期 [6, 15] 不符",t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity","0.45"),t.beaconLabel.textContent="DIFF ERROR",t.beaconLabel.setAttribute("fill","#fb9873"),t.scannerGantry.setAttribute("transform","translate(0, 322)"),t.scannerCarriage.setAttribute("transform","translate(575, 0)"),t.needleI.setAttribute("transform","rotate(40)"),t.needleJ.setAttribute("transform","rotate(55)"),t.addrReadout.textContent="DIFF ERR",t.pipeFill0.setAttribute("fill",y(o===6?"energyGreen":"energyRust")),t.pipeFill1.setAttribute("fill",y(d===15?"energyGreen":"energyRust")),t.pipeFill0.setAttribute("width",f[0]!==void 0?"160":"0"),t.pipeFill1.setAttribute("width",f[1]!==void 0?"160":"0"),t.accText0.textContent=(f[0]??"--").slice(0,6),t.accText1.textContent=(f[1]??"--").slice(0,6),w(0,Number.isFinite(o)?o:0,o===6?"#b9f6a1":"#fb9873",(f[0]??"--").slice(0,6)),w(1,Number.isFinite(d)?d:0,d===15?"#b9f6a1":"#fb9873",(f[1]??"--").slice(0,6)),t.calibTitle.textContent="公开样例偏差",t.calibSub.textContent=`GOT: ${f.join(" ")||"（空）"}`.slice(0,26);return}if(x==="hidden_fail"){t.modeBadgeText.textContent="结果验收 VERIFY",t.modeBadgeText.setAttribute("fill","#fb9873"),t.modePillBg.setAttribute("stroke","#fb9873"),t.headerStatusText.textContent="公开首例 [6, 15] 通过 · 隐藏用例失败（右侧已密封）",t.beaconCore.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("fill","#fb9873"),t.beaconGlow.setAttribute("opacity","0.55"),t.beaconLabel.textContent="HIDDEN FAIL",t.beaconLabel.setAttribute("fill","#fb9873");for(let d=0;d<2;d++)for(let a=0;a<3;a++)u[d][a].ring.setAttribute("opacity","0.85");t.rowBeam0.setAttribute("opacity","0.75"),t.rowBeam1.setAttribute("opacity","0.75"),t.scannerGantry.setAttribute("transform","translate(0, 322)"),t.scannerCarriage.setAttribute("transform","translate(575, 0)"),t.needleI.setAttribute("transform","rotate(40)"),t.needleJ.setAttribute("transform","rotate(55)"),t.addrReadout.textContent="PUB PASS",t.pipeFill0.setAttribute("width","198"),t.pipeFill1.setAttribute("width","198"),t.accText0.textContent="6",t.accText1.textContent="15",w(0,6,"#b9f6a1"),w(1,15,"#b9f6a1");const f=m(c(M/.45,0,1)),o=p(-400,0,f);t.sealedCount.textContent=s.count||"--",t.hiddenSealShutter.setAttribute("visibility","visible"),t.hiddenSealShutter.setAttribute("transform",`translate(0, ${o.toFixed(1)})`);return}const G=x==="sample_pass",g=m(c(M/.65,0,1)),I=M*180;t.modeBadgeText.textContent=G?"样例通过 SAMPLE":"验收通过 PASSED",t.modeBadgeText.setAttribute("fill","#b9f6a1"),t.modePillBg.setAttribute("stroke","#b9f6a1"),t.headerStatusText.textContent=G?"公开样例通过 · 请提交全部用例完成正式校验":"星图矩阵观测台修复完成 · 双行能量校准锁定",t.beaconCore.setAttribute("fill","#b9f6a1"),t.beaconGlow.setAttribute("fill","#8ee6cd"),t.beaconGlow.setAttribute("opacity",(.55+.35*g).toFixed(2)),t.beaconLabel.textContent=G?"SAMPLE OK":"CALIBRATED",t.beaconLabel.setAttribute("fill","#b9f6a1");for(let f=0;f<2;f++)for(let o=0;o<3;o++)u[f][o].ring.setAttribute("stroke","#8ee6cd"),u[f][o].ring.setAttribute("opacity",(.4+.6*g).toFixed(2));l(G?g*.5:g),t.rowBeam0.setAttribute("opacity",(.3+.7*g).toFixed(2)),t.rowBeam1.setAttribute("opacity",(.3+.7*g).toFixed(2)),t.scannerGantry.setAttribute("transform","translate(0, 322)"),t.scannerCarriage.setAttribute("transform","translate(575, 0)"),t.needleI.setAttribute("transform","rotate(40)"),t.needleJ.setAttribute("transform","rotate(55)"),t.addrReadout.textContent=G?"SAMPLE OK":"SYNCED OK",t.pipeFill0.setAttribute("width","198"),t.pipeFill1.setAttribute("width","198"),t.accText0.textContent="6",t.accText1.textContent="15",t.valve0.setAttribute("transform",`translate(766, 0) rotate(${I.toFixed(1)})`),t.valve1.setAttribute("transform",`translate(766, 0) rotate(${(-I).toFixed(1)})`),w(0,p(0,6,g),"#b9f6a1"),w(1,p(0,15,g),"#b9f6a1"),t.calibrationRing.setAttribute("transform",`rotate(${I.toFixed(1)})`),t.irisGlow.setAttribute("opacity",(.85*g).toFixed(2)),t.irisCore.setAttribute("fill","#b9f6a1"),t.calibTitle.textContent=G?"公开样例校准通过":"观测台已修复锁定",t.calibSub.textContent=G?"SAMPLE: 6 , 15":"OUT: 6 , 15 · OK"}return{draw:A,duration(i){return P[i]??0}}}function ut({get:r}){const y=[[1,2,3],[4,5,6]],F=[[1,4],[2,5],[3,6]],C=[{r:0,c:0,val:1},{r:1,c:0,val:4},{r:0,c:1,val:2},{r:1,c:1,val:5},{r:0,c:2,val:3},{r:1,c:2,val:6}],v={idle_fault:3.2,demo_guide:4.8,compile_error:1.15,runtime_error:2.4,public_mismatch_1:3,public_mismatch_2:3,public_difference:0,hidden_fail:3.2,sample_pass:3.2,passed:3.6},P={gold:"#edcc83",rust:"#fb9873",green:"#b9f6a1"},c=(i,n,s)=>Math.max(n,Math.min(s,i)),p=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,z=r("input-slots"),m=r("output-slots"),e=r("shuttle-layer"),T={},u={},N=[];for(let i=0;i<2;i++)for(let n=0;n<3;n++){const s=n*84,_=i*78,h=O("g",{transform:`translate(${s}, ${_})`},z),x=O("rect",{width:74,height:64,rx:4,fill:"#182220",stroke:"#9d7948","stroke-width":1.4},h),B=O("text",{x:37,y:18,"text-anchor":"middle",fill:"#8ee6cd","font-size":10.5,class:"svg-mono"},h);B.textContent=`A[${i}][${n}]`;const b=O("text",{x:37,y:46,"text-anchor":"middle",fill:"#f4edda","font-size":22,"font-weight":700,class:"svg-mono"},h);b.textContent=String(y[i][n]),T[`${i},${n}`]={g:h,rect:x,idx:B,val:b,cx:52+s+37,cy:166+_+32}}for(let i=0;i<3;i++)for(let n=0;n<2;n++){const s=n*116,_=i*62,h=O("g",{transform:`translate(${s}, ${_})`},m),x=O("rect",{width:104,height:52,rx:4,fill:"#182220",stroke:"#635943","stroke-width":1.4},h),B=O("text",{x:52,y:16,"text-anchor":"middle",fill:"#8ee6cd","font-size":10,class:"svg-mono"},h);B.textContent=`B[${i}][${n}]`;const b=O("text",{x:52,y:40,"text-anchor":"middle",fill:"#f4edda","font-size":19,"font-weight":700,class:"svg-mono"},h);b.textContent="--",u[`${i},${n}`]={g:h,rect:x,idx:B,val:b,cx:704+s+52,cy:162+_+26}}C.forEach(i=>{const n=O("g",{opacity:0},e);O("rect",{x:-20,y:-15,width:40,height:30,rx:4,fill:"#233029",stroke:"#edcc83","stroke-width":1.6,filter:"url(#softGlow)"},n);const s=O("text",{x:0,y:5,"text-anchor":"middle",fill:"#edcc83","font-size":14,"font-weight":700,class:"svg-mono"},n);s.textContent=String(i.val),N.push({g:n,txt:s,step:i})});const t={pillBg:r("judge-pill-bg"),pillDot:r("judge-pill-dot"),pillText:r("judge-pill-text"),dimOutBox:r("dim-out-box"),dimOutText:r("dim-out-text"),stdoutPreview:r("stdout-preview"),caption:r("stage-caption"),subMeta:r("stage-sub-meta"),mainGear:r("main-gear"),coordReadout:r("gimbal-coord-readout"),breakerAlert:r("breaker-alert"),breakerTitle:r("breaker-title"),breakerSub:r("breaker-sub"),radarDish:r("radar-dish"),radarBeam:r("radar-beam"),radarBeacon:r("radar-beacon"),radarAngle:r("radar-angle-label"),radarLock:r("radar-lock-label"),sealedBulkhead:r("sealed-bulkhead"),sealedCount:r("sealed-count-text")};function w(){for(let i=0;i<2;i++)for(let n=0;n<3;n++){const s=T[`${i},${n}`];s.rect.setAttribute("stroke","#9d7948"),s.rect.setAttribute("fill","#182220")}for(let i=0;i<3;i++)for(let n=0;n<2;n++){const s=u[`${i},${n}`];s.rect.setAttribute("stroke","#635943"),s.rect.setAttribute("fill","#182220"),s.idx.textContent=`B[${i}][${n}]`,s.val.textContent="--",s.val.setAttribute("fill","#f4edda")}N.forEach(({g:i})=>i.setAttribute("opacity","0")),t.breakerAlert.setAttribute("opacity","0"),t.breakerAlert.setAttribute("visibility","hidden"),t.sealedBulkhead.setAttribute("opacity","0"),t.sealedBulkhead.setAttribute("visibility","hidden"),t.sealedBulkhead.setAttribute("transform","translate(684, -300)"),t.radarBeam.setAttribute("opacity","0"),t.dimOutBox.setAttribute("stroke","#8ee6cd"),t.dimOutText.setAttribute("fill","#8ee6cd")}function l(i,n,s){t.radarDish.setAttribute("transform",`rotate(${i.toFixed(1)})`);const _=n?"#b9f6a1":"#fb9873";t.radarBeacon.setAttribute("fill",_),t.radarAngle.setAttribute("fill",_),t.radarAngle.textContent=n?"偏角 0° · LOCK":`偏角 ${Math.round(i)}°`,t.radarLock.textContent=s,t.radarBeam.setAttribute("opacity",n?"0.95":"0")}function L(i){const n=i.state;if(n==="idle_fault")return{badge:"待机故障 · IDLE FAULT",tone:"gold",caption:"雷达阵列错位，导航方向失准。",meta:"status: idle | 阵列未校准",dimOut:"未锁定 3×2",stdout:"stdout: -- -- / -- -- / -- --"};if(n==="demo_guide")return{badge:"教学演示 · TRANSPOSE GUIDE",tone:"gold",caption:"教学演示：B[c][r] = A[r][c]（非你的代码轨迹）",meta:"教学步进 · B[c][r] = A[r][c]",dimOut:"映射 3 × 2",stdout:"stdout: 1 4 / 2 5 / 3 6"};if(n==="compile_error")return{badge:"编译拒签 · COMPILE ERROR",tone:"rust",caption:"编译未通过，雷达转向机构拒签。",meta:"status: compile_error | 1.15s 冷态拒签",dimOut:"机构拒签",stdout:"stdout: <无输出 · 编译未通过>"};if(n==="runtime_error")return{badge:"运行急停 · RUNTIME ERROR",tone:"rust",caption:"运行异常或超时，雷达转向急停。",meta:(i.concealPublic?"caseScope: hidden | ":"")+(i.count?"passed: "+i.count:"机构急停"),dimOut:"急停中断",stdout:"stdout: <运行中止>"};if(n==="public_mismatch_1"){const s=(i.actualLines?.length?i.actualLines.join(" / "):i.actualTokens?.join(" "))||"1 2 / 3 4 / 5 6";return{badge:"公开差异 ① · INDEX SWAP",tone:"rust",caption:"公开差异：请核查行列下标交换。",meta:"caseScope: public | "+(i.count||"0 / 1"),dimOut:"3 × 2 (下标错)",stdout:("actual: "+s).slice(0,34)}}if(n==="public_mismatch_2"){const s=(i.actualLines?.length?i.actualLines.join(" / "):i.actualTokens?.join(" "))||"1 4 2 / 5 3 6";return{badge:"公开差异 ② · DIMENSION",tone:"rust",caption:"公开差异：请核查转置矩阵尺寸。",meta:"caseScope: public | "+(i.count||"0 / 1"),dimOut:"2×3 ≠ 3×2",stdout:("actual: "+s).slice(0,34)}}if(n==="public_difference"){const s=(i.publicOutput?.actual??"").trim().replace(/\s+/g," ")||"（空）";return{badge:"公开差异 · OUTPUT DIFF",tone:"rust",caption:"公开样例输出与期望 3×2 转置矩阵不符。",meta:"caseScope: public | "+(i.count||"0 / 1"),dimOut:"输出异常",stdout:("actual: "+s).slice(0,34)}}return n==="hidden_fail"?{badge:"隐藏未过 · SEALED CASE",tone:"rust",caption:"公开样例通过，隐藏用例未全部通过。",meta:"caseScope: hidden | passed: "+(i.count||"--"),dimOut:"隐藏隔离",stdout:"visible-01: 1 4 / 2 5 / 3 6 ✓"}:n==="sample_pass"?{badge:"公开样例通过 · SAMPLE PASS",tone:"green",caption:"公开样例通过（仅首例验证，正式通关需提交全部用例）。",meta:"mode: sample | "+(i.count||"1 / 1"),dimOut:"样例 3 × 2",stdout:"stdout: 1 4 / 2 5 / 3 6 ✓"}:{badge:"校验通过 · CALIBRATED",tone:"green",caption:"全部校验通过，雷达阵列完成转向。",meta:"status: passed | "+(i.count||"8 / 8")+" 全部通过",dimOut:"已锁 3 × 2",stdout:"stdout: 1 4 / 2 5 / 3 6 ✓"}}function A(i,n,s,_,h){const x=n>0?c(i/n,0,1):1,B=L(s),b=P[B.tone];if(t.pillBg.setAttribute("stroke",b),t.pillDot.setAttribute("fill",b),t.pillText.setAttribute("fill",b),t.pillText.textContent=B.badge,t.dimOutText.textContent=B.dimOut,t.stdoutPreview.textContent=B.stdout,t.stdoutPreview.setAttribute("fill",b),t.caption.textContent=B.caption,t.caption.setAttribute("fill",B.tone==="rust"?"#fb9873":B.tone==="green"?"#b9f6a1":"#f4edda"),t.subMeta.textContent=B.meta,w(),s.state==="idle_fault"){const d=h?-28:-28+Math.sin(x*Math.PI*4)*5;t.mainGear.setAttribute("transform",`rotate(${h?12:x*35})`),t.coordReadout.textContent="等待转置指令 · 阵列失准",l(d,!1,"导航方向失准 · 待校准");return}if(s.state==="compile_error"){const d=h||x>=.36,a=!h&&x>=.36&&x<.65?Math.sin(x*90)*3:0;t.mainGear.setAttribute("transform",`rotate(${d?-8+a:x*20})`),t.coordReadout.textContent="COMPILE FAIL · 机构锁死",t.breakerAlert.setAttribute("visibility","visible"),t.breakerAlert.setAttribute("opacity",d?"1":(x/.36).toFixed(2)),t.breakerTitle.textContent="编译未通过 · 机构拒签 (1.15s)",t.breakerSub.textContent=(s.detail||"请检查语法/类型/括号，修正后重新投料").slice(0,36),l(-28,!1,"拒签锁定 · 转向未启动");return}if(s.state==="runtime_error"){const d=c(x/.45,0,1),a=d>=1?2:d>=.5?1:0;for(let S=0;S<a;S++){const E=C[S],V=u[`${E.c},${E.r}`];V.val.textContent=String(E.val),V.rect.setAttribute("stroke","#8ee6cd")}const k=h||x>=.48;if(t.mainGear.setAttribute("transform",`rotate(${k?64:d*64})`),k)t.breakerAlert.setAttribute("visibility","visible"),t.breakerAlert.setAttribute("opacity","1"),t.breakerTitle.textContent="运行异常或超时 · 机械急停",t.breakerSub.textContent=s.concealPublic?"隐藏用例执行中断 · 请核查数组越界":"核查数组越界 / 未初始化 / 死循环";else{const S=d<.5?0:1,E=C[S],V=p((d-S*.5)*2),j=T[`${E.r},${E.c}`],H=u[`${E.c},${E.r}`],D=N[S];D.g.setAttribute("opacity","1"),D.g.setAttribute("transform",`translate(${j.cx+(H.cx-j.cx)*V}, ${j.cy+(H.cy-j.cy)*V})`)}t.coordReadout.textContent=k?"RUNTIME HALT · 越界/超时":"运转中...",l(-16,!1,"抱闸急停 · 转向中断");return}if(s.state==="public_mismatch_1"){const d=s.actualTokens?.length===6?s.actualTokens:["1","2","3","4","5","6"],a=h?6:Math.min(6,Math.floor(x*7)+1);t.mainGear.setAttribute("transform",`rotate(${x*90})`),t.coordReadout.textContent="异常：输出未交换 [r][c] 与 [c][r]";let k=0;for(let S=0;S<3;S++)for(let E=0;E<2;E++){if(k<a){const V=d[k],j=String(F[S][E]),H=V===j,D=u[`${S},${E}`];D.val.textContent=V,D.val.setAttribute("fill",H?"#b9f6a1":"#fb9873"),D.rect.setAttribute("stroke",H?"#b9f6a1":"#fb9873"),D.rect.setAttribute("fill",H?"#182220":"#2b1c19"),D.idx.textContent=H?`B[${S}][${E}] ✓`:`实${V} ≠ 期${j}`}k++}l(-14,!1,"坐标错位 · 波束偏斜");return}if(s.state==="public_mismatch_2"){t.dimOutBox.setAttribute("stroke","#fb9873"),t.dimOutText.setAttribute("fill","#fb9873"),t.coordReadout.textContent="异常：输出维度 2×3 ≠ 3×2",t.mainGear.setAttribute("transform",`rotate(${h?30:Math.sin(x*Math.PI*2)*18})`);const d=s.actualLines?.length===2?s.actualLines:["1 4 2","5 3 6"];for(let a=0;a<3;a++){const k=d[a]?.split(/\s+/)??[];for(let S=0;S<2;S++){const E=u[`${a},${S}`];a<2?(E.val.textContent=S===1&&k[2]?`${k[1]} ${k[2]}`:k[S]??"--",E.val.setAttribute("fill","#fb9873"),E.rect.setAttribute("stroke","#fb9873"),E.rect.setAttribute("fill","#2b1c19"),E.idx.textContent=`2×3 行${a}溢出`):(E.val.textContent="缺行",E.val.setAttribute("fill","#fb9873"),E.rect.setAttribute("stroke","#fb9873"),E.idx.textContent=`B[2][${S}] 空缺`)}}l(-19,!1,"尺寸失配 · 限位框告警");return}if(s.state==="public_difference"){t.dimOutBox.setAttribute("stroke","#fb9873"),t.dimOutText.setAttribute("fill","#fb9873"),t.coordReadout.textContent="异常：公开样例输出不匹配";const d=s.actualTokens??[];for(let a=0;a<3;a++)for(let k=0;k<2;k++){const S=u[`${a},${k}`],E=d[a*2+k]??"--",V=E===String(F[a][k]);S.val.textContent=E,S.val.setAttribute("fill",V?"#b9f6a1":"#fb9873"),S.rect.setAttribute("stroke",V?"#b9f6a1":"#fb9873"),S.rect.setAttribute("fill",V?"#182220":"#2b1c19")}l(-20,!1,"公开差异 · 等待修正");return}if(s.state==="hidden_fail"){for(let k=0;k<3;k++)for(let S=0;S<2;S++){const E=u[`${k},${S}`];E.val.textContent=String(F[k][S]),E.val.setAttribute("fill","#b9f6a1"),E.rect.setAttribute("stroke","#b9f6a1"),E.idx.textContent=`B[${k}][${S}] ✓`}const d=h?1:p(c(x/.42,0,1)),a=-300+d*386;t.sealedCount.textContent=`passed / total : ${s.count||"--"}`,t.sealedBulkhead.setAttribute("visibility","visible"),t.sealedBulkhead.setAttribute("opacity",d<.6?(d/.6).toFixed(2):"1"),t.sealedBulkhead.setAttribute("transform",`translate(684, ${a.toFixed(1)})`),t.coordReadout.textContent="公开首例通过 · 隐藏舱密封",t.mainGear.setAttribute("transform",`rotate(${d*180})`),l(-6,!1,"隐藏用例未全过 · 待复核");return}const M=s.state==="demo_guide",G=s.state==="sample_pass",g=6,I=.78/g;for(let d=0;d<g;d++){const a=C[d],k=T[`${a.r},${a.c}`],S=u[`${a.c},${a.r}`],E=N[d],V=d*I,j=V+I;if(h||x>=j)S.val.textContent=String(a.val),S.val.setAttribute("fill","#b9f6a1"),S.rect.setAttribute("stroke","#b9f6a1"),S.idx.textContent=`B[${a.c}][${a.r}] ← A[${a.r}][${a.c}]`;else if(x>=V){const H=p((x-V)/I);k.rect.setAttribute("stroke","#edcc83"),k.rect.setAttribute("fill","#27362f"),E.g.setAttribute("opacity","1");const D=k.cx+(S.cx-k.cx)*H,K=k.cy+(S.cy-k.cy)*H;E.g.setAttribute("transform",`translate(${D.toFixed(1)}, ${K.toFixed(1)})`),t.coordReadout.textContent=`A[${a.r}][${a.c}]=${a.val} → B[${a.c}][${a.r}]`}}const f=h?1:p(c((x-.72)/.28,0,1));t.mainGear.setAttribute("transform",`rotate(${(x*270).toFixed(1)})`);const o=-28*(1-f);M?l(o,f>=.98,f>=.98?"演示完成 · 方向校准":"转置映射演示中..."):G?l(o,f>=.98,f>=.98?"公开样例通过 · 待正式提交":"公开样例转向中..."):f>=.95?(t.coordReadout.textContent="3 × 2 转置锁定 · 校准完成",l(0,!0,"天穹雷达波束已锁定")):l(o,!1,"正在校准雷达转向云台...")}return{draw:A,duration(i){return v[i]??0}}}function ht({get:r}){const y=[[1,8,2],[8,4,6]],F=[{r:0,c:0,val:1,action:"init",bestVal:1,bestR:0,bestC:0,note:"初始峰值: 1 @ (0, 0)"},{r:0,c:1,val:8,action:"update",bestVal:8,bestR:0,bestC:1,note:"8 > 1 刷新峰值: 8 @ (0, 1)"},{r:0,c:2,val:2,action:"skip",bestVal:8,bestR:0,bestC:1,note:"2 < 8 保持 (0, 1)"},{r:1,c:0,val:8,action:"tie_hold",bestVal:8,bestR:0,bestC:1,note:"8 == 8 重复值不覆盖，保留 (0, 1)"},{r:1,c:1,val:4,action:"skip",bestVal:8,bestR:0,bestC:1,note:"4 < 8 保持 (0, 1)"},{r:1,c:2,val:6,action:"skip",bestVal:8,bestR:0,bestC:1,note:"6 < 8 扫描完毕 → 8 0 1"}],C=["全域热点锁定，天穹航标归位。","古铜星环复转，主观测穹顶开启。","星图重绘航路，浮空城驶向远方。"],v={idle_fault:3.2,demo_guide:5.4,compile_error:1.15,runtime_error:2.4,public_mismatch_1:3.2,public_mismatch_2:3.2,public_difference:0,hidden_fail:3.2,sample_pass:3.2,boss_clear:6.6},P={gold:"#edcc83",rust:"#fb9873",green:"#b9f6a1"},c=(l,L,A)=>Math.max(L,Math.min(A,l)),p=l=>l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2,z=r("matrix-slots"),m={};for(let l=0;l<2;l++)for(let L=0;L<3;L++){const A=L*108,i=l*78,n=O("g",{transform:`translate(${A}, ${i})`},z),s=O("rect",{width:98,height:66,rx:4,fill:"#182220",stroke:"#9d7948","stroke-width":1.4},n),_=O("text",{x:49,y:17,"text-anchor":"middle",fill:"#8ee6cd","font-size":10.5,class:"svg-mono"},n);_.textContent=`(${l}, ${L})`;const h=O("text",{x:49,y:44,"text-anchor":"middle",fill:"#f4edda","font-size":22,"font-weight":700,class:"svg-mono"},n);h.textContent=String(y[l][L]);const x=O("text",{x:49,y:60,"text-anchor":"middle",fill:"#edcc83","font-size":9.5,class:"svg-mono"},n);x.textContent=l===0&&L===1?"首次峰值":l===1&&L===0?"重复干扰":"常规采样",m[`${l},${L}`]={g:n,rect:s,coord:_,val:h,tag:x}}const e={pillBg:r("judge-pill-bg"),pillDot:r("judge-pill-dot"),pillText:r("judge-pill-text"),probeEval:r("probe-eval-text"),regValBox:r("reg-val-box"),regValNum:r("reg-val-num"),regRBox:r("reg-r-box"),regRNum:r("reg-r-num"),regCBox:r("reg-c-box"),regCNum:r("reg-c-num"),stdoutBox:r("stdout-box"),stdoutLine:r("stdout-line"),breakerAlert:r("breaker-alert"),breakerTitle:r("breaker-title"),breakerSub:r("breaker-sub"),domeStatusTag:r("dome-status-tag"),shutterLeft:r("dome-shutter-left"),shutterRight:r("dome-shutter-right"),starRouteLayer:r("star-route-layer"),astrolabeOuter:r("astrolabe-outer"),astrolabeInner:r("astrolabe-inner"),act1Pill:r("act-1-pill"),act1Txt:r("act-1-txt"),act2Pill:r("act-2-pill"),act2Txt:r("act-2-txt"),act3Pill:r("act-3-pill"),act3Txt:r("act-3-txt"),sealedBulkhead:r("sealed-bulkhead"),sealedCount:r("sealed-count-text"),captionBadge:r("caption-badge"),caption:r("stage-caption"),subMeta:r("stage-sub-meta")};function T(){for(let l=0;l<2;l++)for(let L=0;L<3;L++){const A=m[`${l},${L}`];A.rect.setAttribute("stroke","#9d7948"),A.rect.setAttribute("fill","#182220"),A.val.setAttribute("fill","#f4edda")}[e.regValBox,e.regRBox,e.regCBox].forEach(l=>{l.setAttribute("stroke","#9d7948"),l.setAttribute("fill","#182220")}),[e.regValNum,e.regRNum,e.regCNum].forEach(l=>{l.textContent="--",l.setAttribute("fill","#edcc83")}),e.stdoutBox.setAttribute("stroke","#635943"),e.stdoutLine.setAttribute("fill","#b9f6a1"),e.breakerAlert.setAttribute("opacity","0"),e.breakerAlert.setAttribute("visibility","hidden"),e.sealedBulkhead.setAttribute("opacity","0"),e.sealedBulkhead.setAttribute("visibility","hidden"),e.sealedBulkhead.setAttribute("transform","translate(750, -320)"),e.shutterLeft.setAttribute("transform","translate(0, 0)"),e.shutterRight.setAttribute("transform","translate(0, 0)"),e.starRouteLayer.setAttribute("opacity","0.2"),e.domeStatusTag.textContent="穹顶闭合",e.domeStatusTag.setAttribute("fill","#fb9873"),[[e.act1Pill,e.act1Txt],[e.act2Pill,e.act2Txt],[e.act3Pill,e.act3Txt]].forEach(([l,L])=>{l.setAttribute("stroke","#635943"),l.setAttribute("fill","#182220"),L.setAttribute("fill","#f4edda")})}function u(l,L,A,i="gold"){const n=P[i];e.regValNum.textContent=String(l),e.regRNum.textContent=String(L),e.regCNum.textContent=String(A),[e.regValNum,e.regRNum,e.regCNum].forEach(s=>s.setAttribute("fill",n)),[e.regValBox,e.regRBox,e.regCBox].forEach(s=>s.setAttribute("stroke",n))}function N(l,L=!1){const A=c(l,0,F.length-1),i=F[A];for(let _=0;_<=A;_++){const h=F[_];m[`${h.r},${h.c}`].rect.setAttribute("stroke","#8ee6cd")}const n=m[`${i.r},${i.c}`];if(n.rect.setAttribute("stroke","#edcc83"),n.rect.setAttribute("fill","#26362f"),L&&A>=3){const _=m["1,0"];_.rect.setAttribute("stroke","#fb9873"),_.rect.setAttribute("fill","#2c1b18"),u(8,1,0,"rust"),e.probeEval.textContent="错误: A[1][0]=8 >= 8 覆盖为 (1, 0)!",e.probeEval.setAttribute("fill","#fb9873");return}const s=m[`${i.bestR},${i.bestC}`];s.rect.setAttribute("stroke","#b9f6a1"),s.rect.setAttribute("fill","#1e3028"),s.val.setAttribute("fill","#b9f6a1"),i.action==="tie_hold"?(n.rect.setAttribute("stroke","#edcc83"),e.probeEval.setAttribute("fill","#edcc83")):e.probeEval.setAttribute("fill","#b9f6a1"),e.probeEval.textContent=i.note,u(i.bestVal,i.bestR,i.bestC,A===5?"green":"gold")}function t(l){const L=l.state;return L==="idle_fault"?{badge:"待机故障 · DOME LOCKED",tone:"gold",caption:"天穹热斑漂移，主观测穹顶处于闭合锁定态。",meta:"status: idle | 等待热点坐标 8 0 1"}:L==="demo_guide"?{badge:"教学演示 · ROW-MAJOR MAX",tone:"gold",caption:"教学演示：行优先严格大于扫描，重复最大值保留首次 0 起坐标。",meta:"教学步进 · 2×3 → 8 0 1"}:L==="compile_error"?{badge:"编译拒签 · COMPILE ERROR",tone:"rust",caption:"编译未通过，天穹热点定位仪拒签。",meta:"status: compile_error | 1.15s 冷态拒签"}:L==="runtime_error"?{badge:"运行急停 · RUNTIME ERROR",tone:"rust",caption:"运行异常或超时，星环扫描机构急停。",meta:(l.concealPublic?"caseScope: hidden | ":"")+(l.count?"passed: "+l.count:"抱闸急停")}:L==="public_mismatch_1"?{badge:"公开差异 ① · TIE OVERWRITE",tone:"rust",caption:"公开差异：误用 >= 覆盖重复最大值，坐标漂移至 (1, 0)。",meta:"caseScope: public | actual: 8 1 0 ≠ 8 0 1"}:L==="public_mismatch_2"?{badge:"公开差异 ② · INDEX / INIT",tone:"rust",caption:"公开差异：请核查 0 起坐标输出与首元素初值初始化。",meta:`caseScope: public | actual: ${(l.actualTokens?.join(" ")||"8 1 2").slice(0,24)} ≠ 8 0 1`}:L==="public_difference"?{badge:"公开差异 · OUTPUT DIFF",tone:"rust",caption:"公开样例输出与期望 8 0 1 不符。",meta:("caseScope: public | actual: "+((l.publicOutput?.actual??"").trim().replace(/\s+/g," ")||"（空）")).slice(0,42)}:L==="hidden_fail"?{badge:"隐藏未过 · SEALED CASE",tone:"rust",caption:"公开样例通过，隐藏用例未全部通过。",meta:"caseScope: hidden | passed: "+(l.count||"--")}:L==="sample_pass"?{badge:"公开样例通过 · SAMPLE PASS",tone:"green",caption:"公开样例通过（仅首例验证，正式通关需提交全部用例）。",meta:"mode: sample | "+(l.count||"1 / 1")}:{badge:"BOSS 通关 · OBSERVATORY OPEN",tone:"green",caption:C[0],meta:"BOSS CLEAR // "+(l.count||"8 / 8")+" 全域解锁"}}function w(l,L,A,i,n){const s=L>0?c(l/L,0,1):1,_=t(A),h=P[_.tone];if(e.pillBg.setAttribute("stroke",h),e.pillDot.setAttribute("fill",h),e.pillText.setAttribute("fill",h),e.pillText.textContent=_.badge,e.captionBadge.textContent="天穹播报",e.captionBadge.setAttribute("fill",h),e.caption.textContent=_.caption,e.caption.setAttribute("fill",_.tone==="rust"?"#fb9873":_.tone==="green"?"#b9f6a1":"#f4edda"),e.subMeta.textContent=_.meta,T(),A.state==="idle_fault"){const g=n?10:s*24;e.astrolabeOuter.setAttribute("transform",`rotate(${g.toFixed(1)})`),e.astrolabeInner.setAttribute("transform",`rotate(${(-g*1.4).toFixed(1)})`),e.probeEval.textContent="等待扫描指令 · 主穹顶锁闭",e.probeEval.setAttribute("fill","#edcc83"),e.stdoutLine.textContent="期望输出: 8 0 1";return}if(A.state==="compile_error"){const g=n||s>=.36,I=!n&&s>=.36&&s<.65?Math.sin(s*90)*3:0;e.astrolabeOuter.setAttribute("transform",`rotate(${g?-6+I:s*15})`),e.breakerAlert.setAttribute("visibility","visible"),e.breakerAlert.setAttribute("opacity",g?"1":(s/.36).toFixed(2)),e.breakerTitle.textContent="编译未通过 · 穹顶机构拒签 (1.15s)",e.breakerSub.textContent=(A.detail||"请核查语法/变量声明/分号，修正后重试").slice(0,34),e.probeEval.textContent="COMPILE FAIL · 比较器未通电",e.probeEval.setAttribute("fill","#fb9873"),e.stdoutLine.textContent="stdout: <无输出 · 编译拒签>",e.stdoutLine.setAttribute("fill","#fb9873");return}if(A.state==="runtime_error"){const g=s<.25?0:s<.45?1:2;N(g,!1),n||s>=.48?(e.breakerAlert.setAttribute("visibility","visible"),e.breakerAlert.setAttribute("opacity","1"),e.breakerTitle.textContent="运行异常或超时 · 星环扫描急停",e.breakerSub.textContent=A.concealPublic?"隐藏用例执行中断 · 请核查数组边界":"核查数组边界 / scanf 格式 / 死循环",e.stdoutLine.textContent="stdout: <运行中断 · 急停>",e.stdoutLine.setAttribute("fill","#fb9873")):e.stdoutLine.textContent="扫描中...";return}if(A.state==="public_mismatch_1"){const g=n?5:Math.min(5,Math.floor(s*6));N(g,!0),e.stdoutBox.setAttribute("stroke","#fb9873"),e.stdoutLine.textContent="actual: 8 1 0  (期望: 8 0 1)",e.stdoutLine.setAttribute("fill","#fb9873");return}if(A.state==="public_mismatch_2"){const g=A.actualTokens?.length===3?A.actualTokens:["8","1","2"],I=m["0,1"];I.rect.setAttribute("stroke","#fb9873"),I.rect.setAttribute("fill","#2c1b18"),u(g[0],g[1],g[2],"rust"),e.probeEval.textContent=`异常: 输出 (${g[1]}, ${g[2]}) 而非 0 起 (0, 1)`,e.probeEval.setAttribute("fill","#fb9873"),e.stdoutBox.setAttribute("stroke","#fb9873"),e.stdoutLine.textContent=`actual: ${g.join(" ")}  (期望: 8 0 1)`,e.stdoutLine.setAttribute("fill","#fb9873");return}if(A.state==="public_difference"){const g=A.actualTokens??[];u(g[0]??"--",g[1]??"--",g[2]??"--","rust"),e.probeEval.textContent="异常: 公开样例输出与期望 8 0 1 不符",e.probeEval.setAttribute("fill","#fb9873"),e.stdoutBox.setAttribute("stroke","#fb9873"),e.stdoutLine.textContent=("actual: "+((A.publicOutput?.actual??"").trim().replace(/\s+/g," ")||"（空）")).slice(0,32),e.stdoutLine.setAttribute("fill","#fb9873");return}if(A.state==="hidden_fail"){N(5,!1),e.stdoutLine.textContent="visible-01: 8 0 1 ✓ (隐藏未全过)";const g=n?1:p(c(s/.42,0,1)),I=-320+g*404;e.sealedCount.textContent=`passed / total : ${A.count||"--"}`,e.sealedBulkhead.setAttribute("visibility","visible"),e.sealedBulkhead.setAttribute("opacity",g<.6?(g/.6).toFixed(2):"1"),e.sealedBulkhead.setAttribute("transform",`translate(750, ${I.toFixed(1)})`);return}if(A.state==="demo_guide"||A.state==="sample_pass"){const g=n?5:Math.min(5,Math.floor(s*6));N(g,!1),e.stdoutLine.textContent=g===5?"stdout: 8 0 1 ✓":"扫描演算中...",e.astrolabeOuter.setAttribute("transform",`rotate(${(s*120).toFixed(1)})`),e.astrolabeInner.setAttribute("transform",`rotate(${(-s*180).toFixed(1)})`);return}const x=n?1:s,B=c(x/.38,0,1),b=Math.min(5,Math.floor(B*6));N(b,!1),e.stdoutBox.setAttribute("stroke","#b9f6a1"),e.stdoutLine.textContent="stdout: 8 0 1 ✓ [BOSS LOCK]",e.stdoutLine.setAttribute("fill","#b9f6a1");const M=p(c((x-.38)/.34,0,1)),G=M*84;e.shutterLeft.setAttribute("transform",`translate(${(-G).toFixed(1)}, 0)`),e.shutterRight.setAttribute("transform",`translate(${G.toFixed(1)}, 0)`),e.starRouteLayer.setAttribute("opacity",(.2+M*.8).toFixed(2)),e.astrolabeOuter.setAttribute("transform",`rotate(${(-x*360).toFixed(1)})`),e.astrolabeInner.setAttribute("transform",`rotate(${(x*540).toFixed(1)})`),M>.6&&(e.domeStatusTag.textContent="主观测穹顶开启",e.domeStatusTag.setAttribute("fill","#b9f6a1")),x<.4?(e.captionBadge.textContent="播报 1/3",e.caption.textContent=C[0],e.act1Pill.setAttribute("stroke","#b9f6a1"),e.act1Pill.setAttribute("fill","#1e3028"),e.act1Txt.setAttribute("fill","#b9f6a1")):x<.72?(e.captionBadge.textContent="播报 2/3",e.caption.textContent=C[1],[e.act1Pill,e.act2Pill].forEach(g=>{g.setAttribute("stroke","#b9f6a1"),g.setAttribute("fill","#1e3028")}),[e.act1Txt,e.act2Txt].forEach(g=>g.setAttribute("fill","#b9f6a1"))):(e.captionBadge.textContent="播报 3/3",e.caption.textContent=C[2],A.settlementText&&(e.subMeta.textContent=A.settlementText),[e.act1Pill,e.act2Pill,e.act3Pill].forEach(g=>{g.setAttribute("stroke","#b9f6a1"),g.setAttribute("fill","#1e3028")}),[e.act1Txt,e.act2Txt,e.act3Txt].forEach(g=>g.setAttribute("fill","#b9f6a1")))}return{draw:w,duration(l){return v[l]??0}}}const bt=`<svg viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A3-01 星图矩阵观测台机械动画">
  <defs>
    <linearGradient id="enamelBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#22312b" />
      <stop offset="50%" stop-color="#182220" />
      <stop offset="100%" stop-color="#111917" />
    </linearGradient>

    <linearGradient id="brassH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7c5d32" />
      <stop offset="22%" stop-color="#c9a15d" />
      <stop offset="48%" stop-color="#edcc83" />
      <stop offset="76%" stop-color="#b48a49" />
      <stop offset="100%" stop-color="#6b4e27" />
    </linearGradient>

    <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#edcc83" />
      <stop offset="28%" stop-color="#b9904e" />
      <stop offset="72%" stop-color="#876635" />
      <stop offset="100%" stop-color="#5a411f" />
    </linearGradient>

    <linearGradient id="darkSteel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#35433d" />
      <stop offset="45%" stop-color="#232e2a" />
      <stop offset="100%" stop-color="#151d1a" />
    </linearGradient>

    <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fbf7ec" />
      <stop offset="100%" stop-color="#e3d8be" />
    </linearGradient>

    <radialGradient id="lensWell" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#283d36" />
      <stop offset="68%" stop-color="#14201c" />
      <stop offset="100%" stop-color="#0b1210" />
    </radialGradient>

    <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24" />
      <stop offset="40%" stop-color="#ffffff" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0.08" />
    </linearGradient>

    <linearGradient id="energyGreen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8ee6cd" />
      <stop offset="50%" stop-color="#b9f6a1" />
      <stop offset="100%" stop-color="#edcc83" />
    </linearGradient>

    <linearGradient id="energyRust" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#b84a32" />
      <stop offset="50%" stop-color="#fb9873" />
      <stop offset="100%" stop-color="#ffd2be" />
    </linearGradient>

    <pattern id="hazardStripe" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="16" fill="#232c28" />
      <rect x="8" width="8" height="16" fill="#9d7948" />
    </pattern>

    <pattern id="starGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#31423b" stroke-width="0.6" opacity="0.55" />
    </pattern>

    <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.2" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="dropShadow" x="-15%" y="-15%" width="130%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.6" />
    </filter>

    <clipPath id="sealZoneClip">
      <rect x="855" y="66" width="293" height="380" rx="8" />
    </clipPath>

    <g id="rivet">
      <circle r="3.2" fill="#4a371c" />
      <circle r="2.4" fill="url(#brassV)" />
      <circle cx="-0.7" cy="-0.7" r="0.8" fill="#f4edda" opacity="0.7" />
    </g>
  </defs>

  <rect x="0" y="0" width="1160" height="460" fill="url(#enamelBg)" />
  <rect x="10" y="10" width="1140" height="440" rx="10" fill="none" stroke="url(#brassH)" stroke-width="3" />
  <rect x="16" y="16" width="1128" height="428" rx="7" fill="none" stroke="#3d4c45" stroke-width="1" />

  <use href="#rivet" x="24" y="24" />
  <use href="#rivet" x="1136" y="24" />
  <use href="#rivet" x="24" y="436" />
  <use href="#rivet" x="1136" y="436" />

  <g id="topHeader" filter="url(#dropShadow)">
    <rect x="24" y="18" width="1112" height="44" rx="6" fill="url(#darkSteel)" stroke="url(#brassH)" stroke-width="1.6" />
    <rect x="34" y="24" width="322" height="32" rx="4" fill="url(#ivoryPlate)" stroke="#9d7948" stroke-width="1.2" />
    <use href="#rivet" x="42" y="40" />
    <use href="#rivet" x="348" y="40" />
    <text x="195" y="45" text-anchor="middle" class="svg-serif" font-size="16" font-weight="700" fill="#1b2421" letter-spacing="1.2">E-A3-01 · 星图矩阵观测台</text>

    <rect x="380" y="24" width="400" height="32" rx="4" fill="#141c1a" stroke="#9d7948" stroke-width="1.2" />
    <rect id="modePillBg" x="386" y="28" width="122" height="24" rx="3" fill="#2a3a32" stroke="#edcc83" stroke-width="1" />
    <text id="modeBadgeText" x="447" y="44" text-anchor="middle" class="svg-mono" font-size="11.5" font-weight="700" fill="#edcc83">离线故障 FAULT</text>
    <text id="headerStatusText" x="646" y="44" text-anchor="middle" class="svg-sans" font-size="12.5" font-weight="600" fill="#f4edda">星图矩阵观测台未校准 · 等待指令</text>

    <g transform="translate(1096, 40)">
      <circle r="15" fill="url(#brassV)" stroke="#5a411f" stroke-width="1.5" />
      <circle r="10.5" fill="#111917" />
      <circle id="beaconGlow" r="14" fill="#b9f6a1" opacity="0.15" filter="url(#glowSoft)" />
      <circle id="beaconCore" r="7.5" fill="#635943" />
      <ellipse cx="-2.5" cy="-2.5" rx="3" ry="1.8" fill="#ffffff" opacity="0.45" transform="rotate(-30)" />
    </g>
    <text x="1070" y="37" text-anchor="end" class="svg-mono" font-size="10" fill="#edcc83">OBSERVATORY</text>
    <text id="beaconLabel" x="1070" y="50" text-anchor="end" class="svg-mono" font-size="10.5" font-weight="700" fill="#8ee6cd">STANDBY</text>
  </g>

  <g id="leftConsole">
    <rect x="24" y="74" width="212" height="364" rx="8" fill="#1c2723" stroke="url(#brassV)" stroke-width="1.8" filter="url(#dropShadow)" />
    <rect x="30" y="80" width="200" height="24" rx="3" fill="#141c1a" stroke="#635943" stroke-width="1" />
    <text x="130" y="96" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="#edcc83" letter-spacing="1">INDEX &amp; POWER CONSOLE</text>

    <g transform="translate(36, 114)">
      <rect x="0" y="0" width="88" height="44" rx="5" fill="#141c1a" stroke="#9d7948" stroke-width="1.4" />
      <text x="44" y="15" text-anchor="middle" class="svg-sans" font-size="10" fill="#c8beaa">行数 ROWS</text>
      <text x="44" y="36" text-anchor="middle" class="svg-mono" font-size="19" font-weight="700" fill="#edcc83">R = 2</text>

      <rect x="100" y="0" width="88" height="44" rx="5" fill="#141c1a" stroke="#9d7948" stroke-width="1.4" />
      <text x="144" y="15" text-anchor="middle" class="svg-sans" font-size="10" fill="#c8beaa">列数 COLS</text>
      <text x="144" y="36" text-anchor="middle" class="svg-mono" font-size="19" font-weight="700" fill="#8ee6cd">C = 3</text>
    </g>

    <g transform="translate(80, 224)">
      <circle r="44" fill="url(#brassV)" stroke="#5a411f" stroke-width="1.5" />
      <circle r="37" fill="#141c1a" stroke="#635943" stroke-width="1" />
      <g id="dialRingI"></g>
      <text x="-19" y="-14" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="#f4edda">0</text>
      <text x="19" y="-14" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="#f4edda">1</text>
      <text x="0" y="25" text-anchor="middle" class="svg-sans" font-size="9.5" fill="#edcc83">行标 i</text>
      <g id="needleI" transform="rotate(-40)">
        <polygon points="-3,6 0,-29 3,6" fill="#edcc83" stroke="#5a411f" stroke-width="0.6" />
        <circle r="5" fill="url(#brassV)" />
      </g>
    </g>

    <g transform="translate(180, 224)">
      <circle r="44" fill="url(#brassV)" stroke="#5a411f" stroke-width="1.5" />
      <circle r="37" fill="#141c1a" stroke="#635943" stroke-width="1" />
      <g id="dialRingJ"></g>
      <text x="-21" y="-10" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#f4edda">0</text>
      <text x="0" y="-21" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#f4edda">1</text>
      <text x="21" y="-10" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#f4edda">2</text>
      <text x="0" y="25" text-anchor="middle" class="svg-sans" font-size="9.5" fill="#8ee6cd">列标 j</text>
      <g id="needleJ" transform="rotate(-55)">
        <polygon points="-2.8,6 0,-28 2.8,6" fill="#8ee6cd" stroke="#182220" stroke-width="0.6" />
        <circle r="5" fill="url(#brassV)" />
      </g>
    </g>

    <rect x="38" y="282" width="184" height="34" rx="5" fill="#101715" stroke="#635943" stroke-width="1.2" />
    <text x="50" y="303" class="svg-mono" font-size="11" fill="#9d7948">ADDR:</text>
    <text id="addrReadout" x="152" y="304" text-anchor="middle" class="svg-mono" font-size="15" font-weight="700" fill="#f4edda">a[0][0]</text>

    <g transform="translate(38, 328)">
      <rect x="0" y="0" width="184" height="96" rx="6" fill="#141c1a" stroke="#635943" stroke-width="1.3" />
      <text x="12" y="18" class="svg-mono" font-size="10" fill="#edcc83">MAIN BREAKER</text>
      <text id="powerStatusText" x="172" y="18" text-anchor="end" class="svg-mono" font-size="10" font-weight="700" fill="#b9f6a1">POWER ON</text>

      <rect x="26" y="28" width="22" height="54" rx="4" fill="#0b100e" stroke="#635943" stroke-width="1.2" />
      <text x="58" y="40" class="svg-mono" font-size="9.5" fill="#b9f6a1">ON</text>
      <text x="58" y="78" class="svg-mono" font-size="9.5" fill="#fb9873">OFF</text>

      <g id="breakerHandle" transform="translate(37, 36)">
        <rect x="-15" y="-6" width="30" height="12" rx="4" fill="url(#brassH)" stroke="#5a411f" stroke-width="1.2" />
        <circle cx="0" cy="0" r="3" fill="#f4edda" />
      </g>

      <circle id="powerLamp" cx="128" cy="54" r="14" fill="#1f2e28" stroke="#9d7948" stroke-width="1.8" />
      <circle id="powerLampGlow" cx="128" cy="54" r="10" fill="#b9f6a1" opacity="0.85" filter="url(#glowSoft)" />
      <text id="breakerNote" x="128" y="84" text-anchor="middle" class="svg-sans" font-size="10" fill="#c8beaa">机构已通电</text>

      <g id="coldLockBar" transform="translate(0, -34)" opacity="0" visibility="hidden">
        <rect x="14" y="42" width="68" height="16" rx="3" fill="url(#hazardStripe)" stroke="#fb9873" stroke-width="1.5" />
        <text x="48" y="53.5" text-anchor="middle" class="svg-mono" font-size="8.5" font-weight="700" fill="#f4edda">LOCKED</text>
      </g>
    </g>
  </g>

  <g id="matrixZone">
    <rect x="252" y="74" width="416" height="364" rx="8" fill="#151f1c" stroke="url(#brassH)" stroke-width="2" filter="url(#dropShadow)" />
    <rect x="260" y="82" width="400" height="348" rx="5" fill="url(#starGrid)" stroke="#3d4e46" stroke-width="1" />

    <rect x="296" y="82" width="328" height="24" rx="3" fill="#121a18" stroke="#635943" stroke-width="1" />
    <text x="460" y="98" text-anchor="middle" class="svg-mono" font-size="11" font-weight="700" fill="#edcc83" letter-spacing="1">STAR-CHART MATRIX ARRAY [2 × 3]</text>

    <rect x="296" y="176" width="328" height="16" rx="4" fill="#0f1715" stroke="#3c4c45" stroke-width="1" />
    <rect x="296" y="314" width="328" height="16" rx="4" fill="#0f1715" stroke="#3c4c45" stroke-width="1" />

    <line id="rowBeam0" x1="335" y1="184" x2="668" y2="184" stroke="url(#energyGreen)" stroke-width="4" stroke-linecap="round" opacity="0" filter="url(#glowSoft)" />
    <line id="rowBeam1" x1="335" y1="322" x2="668" y2="322" stroke="url(#energyGreen)" stroke-width="4" stroke-linecap="round" opacity="0" filter="url(#glowSoft)" />

    <g id="leadScrewLeft">
      <rect x="270" y="108" width="14" height="296" rx="3" fill="url(#brassH)" stroke="#5a411f" stroke-width="1" />
      <g id="screwThreadsL" stroke="#4d3719" stroke-width="1.5" opacity="0.75"></g>
      <rect x="266" y="102" width="22" height="10" rx="2" fill="url(#darkSteel)" stroke="#9d7948" stroke-width="1" />
      <rect x="266" y="400" width="22" height="10" rx="2" fill="url(#darkSteel)" stroke="#9d7948" stroke-width="1" />
    </g>
    <g id="leadScrewRight">
      <rect x="636" y="108" width="14" height="296" rx="3" fill="url(#brassH)" stroke="#5a411f" stroke-width="1" />
      <g id="screwThreadsR" stroke="#4d3719" stroke-width="1.5" opacity="0.75"></g>
      <rect x="632" y="102" width="22" height="10" rx="2" fill="url(#darkSteel)" stroke="#9d7948" stroke-width="1" />
      <rect x="632" y="400" width="22" height="10" rx="2" fill="url(#darkSteel)" stroke="#9d7948" stroke-width="1" />
    </g>

    <g id="matrixCellsLayer"></g>

    <g id="scannerGantry" transform="translate(0, 184)">
      <rect x="264" y="-14" width="26" height="28" rx="4" fill="url(#darkSteel)" stroke="#edcc83" stroke-width="1.3" />
      <rect x="630" y="-14" width="26" height="28" rx="4" fill="url(#darkSteel)" stroke="#edcc83" stroke-width="1.3" />
      <rect x="290" y="-44" width="340" height="7" rx="2" fill="url(#brassV)" stroke="#5a411f" stroke-width="0.8" />
      <rect x="290" y="37" width="340" height="7" rx="2" fill="url(#brassV)" stroke="#5a411f" stroke-width="0.8" />
      <line x1="294" y1="-40.5" x2="626" y2="-40.5" stroke="#4d3719" stroke-width="2" stroke-dasharray="4 4" />

      <g id="scannerCarriage" transform="translate(345, 0)">
        <circle id="scanPulse" r="46" fill="none" stroke="#8ee6cd" stroke-width="3" opacity="0" filter="url(#glowSoft)" />
        <rect x="-42" y="-48" width="84" height="14" rx="3" fill="url(#darkSteel)" stroke="#edcc83" stroke-width="1.3" />
        <rect x="-42" y="34" width="84" height="14" rx="3" fill="url(#darkSteel)" stroke="#edcc83" stroke-width="1.3" />
        <rect x="-40" y="-34" width="7" height="68" fill="url(#brassH)" stroke="#5a411f" stroke-width="0.8" />
        <rect x="33" y="-34" width="7" height="68" fill="url(#brassH)" stroke="#5a411f" stroke-width="0.8" />
        <g id="carriagePinion" transform="translate(0, -41)"></g>
        <g id="brakeCaliperTop" transform="translate(0, -56)">
          <path d="M -20,-6 L 20,-6 L 14,6 L -14,6 Z" fill="#5e3226" stroke="#fb9873" stroke-width="1.2" />
        </g>
        <g id="brakeCaliperBot" transform="translate(0, 56)">
          <path d="M -20,6 L 20,6 L 14,-6 L -14,-6 Z" fill="#5e3226" stroke="#fb9873" stroke-width="1.2" />
        </g>
        <g id="brakeSparks" opacity="0" filter="url(#glowSoft)">
          <path d="M -24,-38 L -38,-52 M -16,-40 L -22,-58 M 24,-38 L 39,-50 M 18,40 L 32,56 M -22,40 L -36,54" stroke="#fb9873" stroke-width="2.4" stroke-linecap="round" />
        </g>
      </g>
    </g>

    <g id="clampTL" transform="translate(262, 84)">
      <path d="M 0,0 L 24,0 L 24,8 L 8,8 L 8,24 L 0,24 Z" fill="url(#brassV)" stroke="#5a411f" stroke-width="1" />
    </g>
    <g id="clampTR" transform="translate(658, 84) scale(-1, 1)">
      <path d="M 0,0 L 24,0 L 24,8 L 8,8 L 8,24 L 0,24 Z" fill="url(#brassV)" stroke="#5a411f" stroke-width="1" />
    </g>
    <g id="clampBL" transform="translate(262, 428) scale(1, -1)">
      <path d="M 0,0 L 24,0 L 24,8 L 8,8 L 8,24 L 0,24 Z" fill="url(#brassV)" stroke="#5a411f" stroke-width="1" />
    </g>
    <g id="clampBR" transform="translate(658, 428) scale(-1, -1)">
      <path d="M 0,0 L 24,0 L 24,8 L 8,8 L 8,24 L 0,24 Z" fill="url(#brassV)" stroke="#5a411f" stroke-width="1" />
    </g>

    <rect x="296" y="404" width="328" height="24" rx="4" fill="#101715" stroke="#635943" stroke-width="1" />
    <text x="460" y="420" text-anchor="middle" class="svg-mono" font-size="10.5" fill="#c8beaa">PUBLIC SAMPLE: [1, 2, 3] → 6  |  [4, 5, 6] → 15</text>
  </g>

  <g id="manifoldZone">
    <rect x="680" y="74" width="172" height="364" rx="8" fill="#1c2723" stroke="url(#brassV)" stroke-width="1.8" filter="url(#dropShadow)" />
    <rect x="688" y="82" width="156" height="24" rx="3" fill="#141c1a" stroke="#635943" stroke-width="1" />
    <text x="766" y="98" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#edcc83">ROW CONFLUENCE</text>

    <g transform="translate(0, 184)">
      <rect x="668" y="-11" width="202" height="22" rx="11" fill="#0f1715" stroke="url(#brassV)" stroke-width="2" />
      <rect id="pipeFill0" x="670" y="-7" width="0" height="14" rx="7" fill="url(#energyGreen)" filter="url(#glowSoft)" />
      <line x1="676" y1="-5" x2="862" y2="-5" stroke="#ffffff" stroke-width="1.5" opacity="0.22" stroke-linecap="round" />

      <rect x="716" y="-44" width="100" height="28" rx="4" fill="#101715" stroke="#9d7948" stroke-width="1.2" />
      <text x="724" y="-26" class="svg-mono" font-size="10" fill="#9d7948">SUM₀:</text>
      <text id="accText0" x="786" y="-25" text-anchor="middle" class="svg-mono" font-size="15" font-weight="700" fill="#b9f6a1">0</text>

      <g id="valve0" transform="translate(766, 0)"></g>
      <text x="766" y="32" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#8ee6cd">ROW 0 CHANNEL</text>
    </g>

    <g transform="translate(0, 322)">
      <rect x="668" y="-11" width="202" height="22" rx="11" fill="#0f1715" stroke="url(#brassV)" stroke-width="2" />
      <rect id="pipeFill1" x="670" y="-7" width="0" height="14" rx="7" fill="url(#energyGreen)" filter="url(#glowSoft)" />
      <line x1="676" y1="-5" x2="862" y2="-5" stroke="#ffffff" stroke-width="1.5" opacity="0.22" stroke-linecap="round" />

      <rect x="716" y="-44" width="100" height="28" rx="4" fill="#101715" stroke="#9d7948" stroke-width="1.2" />
      <text x="724" y="-26" class="svg-mono" font-size="10" fill="#9d7948">SUM₁:</text>
      <text id="accText1" x="786" y="-25" text-anchor="middle" class="svg-mono" font-size="15" font-weight="700" fill="#b9f6a1">0</text>

      <g id="valve1" transform="translate(766, 0)"></g>
      <text x="766" y="32" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#8ee6cd">ROW 1 CHANNEL</text>
    </g>

    <rect x="692" y="384" width="148" height="42" rx="5" fill="#121a18" stroke="#635943" stroke-width="1" />
    <text x="766" y="401" text-anchor="middle" class="svg-sans" font-size="10.5" font-weight="600" fill="#f4edda">逐行清零 · 横向汇流</text>
    <text x="766" y="417" text-anchor="middle" class="svg-mono" font-size="9.5" fill="#edcc83">sum[i] = Σ a[i][j]</text>
  </g>

  <g id="rightInstruments">
    <rect x="866" y="74" width="270" height="364" rx="8" fill="#1c2723" stroke="url(#brassV)" stroke-width="1.8" filter="url(#dropShadow)" />
    <rect x="876" y="82" width="250" height="24" rx="3" fill="#141c1a" stroke="#635943" stroke-width="1" />
    <text x="1001" y="98" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#edcc83">RESULT INSTRUMENTS</text>

    <g transform="translate(1001, 174)">
      <rect x="-118" y="-56" width="236" height="104" rx="8" fill="#131c19" stroke="#9d7948" stroke-width="1.5" />
      <path d="M -68,14 A 68,68 0 0,1 68,14" fill="none" stroke="#36463f" stroke-width="10" stroke-linecap="round" />
      <g transform="rotate(-45)">
        <line x1="0" y1="-60" x2="0" y2="-75" stroke="#b9f6a1" stroke-width="3" />
        <circle cx="0" cy="-76" r="3.5" fill="#b9f6a1" />
      </g>
      <text x="-66" y="28" class="svg-mono" font-size="9" fill="#9d7948">0</text>
      <text x="-44" y="-40" class="svg-mono" font-size="9.5" font-weight="700" fill="#b9f6a1">6</text>
      <text x="0" y="-45" class="svg-mono" font-size="9" fill="#9d7948">12</text>
      <text x="64" y="28" text-anchor="end" class="svg-mono" font-size="9" fill="#9d7948">24</text>

      <g id="gaugeNeedle0" transform="rotate(-90)">
        <polygon points="-3,8 0,-60 3,8" fill="#edcc83" stroke="#4d3719" stroke-width="0.7" />
        <circle r="7" fill="url(#brassV)" />
      </g>

      <rect x="-32" y="16" width="64" height="24" rx="4" fill="#0a0f0e" stroke="#635943" stroke-width="1.2" />
      <text id="gaugeVal0" x="0" y="33" text-anchor="middle" class="svg-mono" font-size="15" font-weight="700" fill="#f4edda">0</text>

      <text x="-106" y="-38" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">ROW 0 行和</text>
      <text x="-106" y="-24" class="svg-mono" font-size="9" fill="#8ee6cd">EXP: 6</text>
      <circle id="gaugeLamp0" cx="98" cy="-38" r="7" fill="#2b3833" stroke="#9d7948" stroke-width="1.4" />
    </g>

    <g transform="translate(1001, 290)">
      <rect x="-118" y="-56" width="236" height="104" rx="8" fill="#131c19" stroke="#9d7948" stroke-width="1.5" />
      <path d="M -68,14 A 68,68 0 0,1 68,14" fill="none" stroke="#36463f" stroke-width="10" stroke-linecap="round" />
      <g transform="rotate(22.5)">
        <line x1="0" y1="-60" x2="0" y2="-75" stroke="#b9f6a1" stroke-width="3" />
        <circle cx="0" cy="-76" r="3.5" fill="#b9f6a1" />
      </g>
      <text x="-66" y="28" class="svg-mono" font-size="9" fill="#9d7948">0</text>
      <text x="0" y="-45" class="svg-mono" font-size="9" fill="#9d7948">12</text>
      <text x="32" y="-40" class="svg-mono" font-size="9.5" font-weight="700" fill="#b9f6a1">15</text>
      <text x="64" y="28" text-anchor="end" class="svg-mono" font-size="9" fill="#9d7948">24</text>

      <g id="gaugeNeedle1" transform="rotate(-90)">
        <polygon points="-3,8 0,-60 3,8" fill="#edcc83" stroke="#4d3719" stroke-width="0.7" />
        <circle r="7" fill="url(#brassV)" />
      </g>

      <rect x="-32" y="16" width="64" height="24" rx="4" fill="#0a0f0e" stroke="#635943" stroke-width="1.2" />
      <text id="gaugeVal1" x="0" y="33" text-anchor="middle" class="svg-mono" font-size="15" font-weight="700" fill="#f4edda">0</text>

      <text x="-106" y="-38" class="svg-sans" font-size="11" font-weight="700" fill="#edcc83">ROW 1 行和</text>
      <text x="-106" y="-24" class="svg-mono" font-size="9" fill="#8ee6cd">EXP: 15</text>
      <circle id="gaugeLamp1" cx="98" cy="-38" r="7" fill="#2b3833" stroke="#9d7948" stroke-width="1.4" />
    </g>

    <g transform="translate(1001, 392)">
      <rect x="-118" y="-36" width="236" height="72" rx="8" fill="#121a18" stroke="#635943" stroke-width="1.4" />
      <g transform="translate(-76, 0)">
        <circle r="26" fill="url(#brassV)" stroke="#5a411f" stroke-width="1.4" />
        <circle r="20" fill="#0e1513" />
        <g id="calibrationRing"></g>
        <circle id="irisGlow" r="13" fill="#8ee6cd" opacity="0" filter="url(#glowSoft)" />
        <circle id="irisCore" r="7" fill="#263530" stroke="#9d7948" stroke-width="1.2" />
      </g>
      <text id="calibTitle" x="-36" y="-6" class="svg-serif" font-size="13.5" font-weight="700" fill="#edcc83">观测台待校准</text>
      <text id="calibSub" x="-36" y="14" class="svg-mono" font-size="10.5" fill="#8ee6cd">OUT: -- , --</text>
    </g>
  </g>

  <g clip-path="url(#sealZoneClip)">
    <g id="hiddenSealShutter" transform="translate(0, -400)" visibility="hidden">
      <rect x="857" y="68" width="289" height="376" rx="6" fill="#19211f" stroke="#9d7948" stroke-width="2.5" />
      <rect x="865" y="76" width="273" height="360" rx="4" fill="#202a27" stroke="#4b554f" stroke-width="1.2" />

      <rect x="867" y="78" width="269" height="18" fill="url(#hazardStripe)" />
      <rect x="867" y="416" width="269" height="18" fill="url(#hazardStripe)" />

      <rect id="sealBoltTL" x="874" y="106" width="26" height="10" rx="2" fill="url(#brassH)" stroke="#4a371c" />
      <rect id="sealBoltTR" x="1102" y="106" width="26" height="10" rx="2" fill="url(#brassH)" stroke="#4a371c" />
      <rect id="sealBoltBL" x="874" y="396" width="26" height="10" rx="2" fill="url(#brassH)" stroke="#4a371c" />
      <rect id="sealBoltBR" x="1102" y="396" width="26" height="10" rx="2" fill="url(#brassH)" stroke="#4a371c" />

      <g transform="translate(1001, 186)">
        <polygon points="0,-38 35,24 -35,24" fill="#3a201a" stroke="#fb9873" stroke-width="2.5" />
        <text x="0" y="12" text-anchor="middle" class="svg-mono" font-size="30" font-weight="700" fill="#fb9873">!</text>
      </g>

      <rect x="896" y="232" width="210" height="58" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.6" />
      <text x="1001" y="253" text-anchor="middle" class="svg-mono" font-size="10.5" fill="#edcc83" letter-spacing="1">PASSED / TOTAL</text>
      <text id="sealed-count-text" x="1001" y="279" text-anchor="middle" class="svg-mono" font-size="22" font-weight="700" fill="#fb9873">--</text>

      <text x="1001" y="320" text-anchor="middle" class="svg-serif" font-size="16" font-weight="700" fill="#f4edda">隐藏用例密封告警</text>
      <text x="1001" y="342" text-anchor="middle" class="svg-mono" font-size="11" fill="#fb9873">SEALED · HIDDEN TEST FAILED</text>
      <text x="1001" y="370" text-anchor="middle" class="svg-sans" font-size="11.5" fill="#b9f6a1">公开首例 [6, 15] 已通过</text>
    </g>
  </g>
</svg>
`,gt=`<svg viewBox="0 0 1160 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A3-02 黄铜雷达转向台">
  <defs>
    <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#22302c" stroke-width="1" />
    </pattern>

    <pattern id="hazardPattern" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="16" fill="#233029" />
      <rect x="8" width="8" height="16" fill="#3b2c25" />
    </pattern>

    <linearGradient id="brassFrameGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2c3a33" />
      <stop offset="100%" stop-color="#192421" />
    </linearGradient>

    <linearGradient id="bulkheadMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#26332d" />
      <stop offset="50%" stop-color="#1b2623" />
      <stop offset="100%" stop-color="#2a352f" />
    </linearGradient>

    <radialGradient id="radarBeamGrad" cx="0.2" cy="0.5" r="0.8">
      <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.34" />
      <stop offset="65%" stop-color="#8ee6cd" stop-opacity="0.10" />
      <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0" />
    </radialGradient>

    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <rect width="1160" height="460" fill="#182220" />
  <rect x="12" y="12" width="1136" height="436" rx="6" fill="url(#gridPattern)" stroke="#635943" stroke-width="1.5" />
  <rect x="18" y="18" width="1124" height="424" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-opacity="0.55" />

  <g fill="#9d7948" stroke="#edcc83" stroke-width="1">
    <circle cx="28" cy="28" r="4" /><circle cx="1132" cy="28" r="4" />
    <circle cx="28" cy="432" r="4" /><circle cx="1132" cy="432" r="4" />
  </g>

  <g id="header-bar">
    <rect x="34" y="28" width="1092" height="44" rx="4" fill="#233029" stroke="#635943" stroke-width="1.2" />
    <rect x="44" y="36" width="84" height="28" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1.2" />
    <text x="86" y="54" text-anchor="middle" fill="#edcc83" font-size="13" font-weight="700" class="svg-mono">E-A3-02</text>

    <text x="142" y="48" fill="#f4edda" font-size="15" font-weight="700" class="svg-mono">黄铜雷达转向台 · 矩阵转置</text>
    <text x="142" y="64" fill="#8ee6cd" font-size="11" class="svg-mono">SECTOR A3 OBSERVATORY // TRANSPOSE GIMBAL B[c][r] = A[r][c]</text>

    <rect id="judge-pill-bg" x="836" y="35" width="278" height="30" rx="4" fill="#182220" stroke="#edcc83" stroke-width="1.3" />
    <circle id="judge-pill-dot" cx="852" cy="50" r="5" fill="#edcc83" />
    <text id="judge-pill-text" x="865" y="54" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">待机故障 · IDLE FAULT</text>
  </g>

  <g id="bay-input">
    <rect x="34" y="86" width="286" height="282" rx="5" fill="url(#brassFrameGrad)" stroke="#9d7948" stroke-width="1.4" />
    <rect x="34" y="86" width="286" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="48" y="105" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">输入阵列 A（原始采样）</text>
    <rect x="242" y="91" width="68" height="20" rx="3" fill="#182220" stroke="#8ee6cd" stroke-width="1" />
    <text id="dim-in-text" x="276" y="105" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="700" class="svg-mono">2 × 3</text>

    <rect x="48" y="124" width="258" height="26" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1" />
    <text x="58" y="141" fill="#8ee6cd" font-size="11" class="svg-mono">stdin: 2 3 | 1 2 3 / 4 5 6</text>

    <g id="input-slots" transform="translate(52, 166)"></g>

    <text x="177" y="344" text-anchor="middle" fill="#f4edda" fill-opacity="0.72" font-size="11" class="svg-mono">行 r ∈ {0, 1} · 列 c ∈ {0, 1, 2}</text>
    <text x="177" y="360" text-anchor="middle" fill="#edcc83" font-size="11" class="svg-mono">公开首例输入锁定（VISIBLE CASE 01）</text>
  </g>

  <g id="bay-gimbal">
    <rect x="334" y="86" width="336" height="282" rx="5" fill="#1b2623" stroke="#635943" stroke-width="1.4" />
    <rect x="334" y="86" width="336" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="348" y="105" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">黄铜对角转轴机构</text>
    <text id="gimbal-coord-readout" x="656" y="105" text-anchor="end" fill="#8ee6cd" font-size="11.5" class="svg-mono">A[r][c] → B[c][r]</text>

    <g transform="translate(502, 226)">
      <circle r="86" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="4 4" />
      <circle r="64" fill="#182220" stroke="#9d7948" stroke-width="1.5" />
      <line x1="-74" y1="-74" x2="74" y2="74" stroke="#edcc83" stroke-width="1.4" stroke-dasharray="6 4" stroke-opacity="0.75" />
      <text x="0" y="-70" text-anchor="middle" fill="#edcc83" font-size="10" class="svg-mono">主对角映射轴 r ↔ c</text>

      <g id="main-gear">
        <circle r="44" fill="#233029" stroke="#edcc83" stroke-width="2" />
        <circle r="18" fill="#182220" stroke="#9d7948" stroke-width="2" />
        <g stroke="#edcc83" stroke-width="4" stroke-linecap="round">
          <line x1="0" y1="-50" x2="0" y2="-42" />
          <line x1="0" y1="42" x2="0" y2="50" />
          <line x1="-50" y1="0" x2="-42" y2="0" />
          <line x1="42" y1="0" x2="50" y2="0" />
          <line x1="-35" y1="-35" x2="-30" y2="-30" />
          <line x1="30" y1="30" x2="35" y2="35" />
          <line x1="35" y1="-35" x2="30" y2="-30" />
          <line x1="-30" y1="30" x2="-35" y2="35" />
        </g>
        <line x1="-38" y1="0" x2="38" y2="0" stroke="#9d7948" stroke-width="2.5" />
        <line x1="0" y1="-38" x2="0" y2="38" stroke="#9d7948" stroke-width="2.5" />
        <circle r="7" fill="#edcc83" />
      </g>
    </g>

    <g id="guide-tracks" stroke="#635943" stroke-width="1.2" fill="none" opacity="0.65">
      <path d="M 342 186 C 420 186, 584 168, 662 168" />
      <path d="M 342 206 C 430 206, 574 226, 662 226" />
      <path d="M 342 226 C 440 226, 564 284, 662 284" />
      <path d="M 342 256 C 440 256, 564 168, 662 168" />
      <path d="M 342 276 C 430 276, 574 226, 662 226" />
      <path d="M 342 296 C 420 296, 584 284, 662 284" />
    </g>

    <g id="shuttle-layer"></g>

    <g id="breaker-alert" opacity="0">
      <rect x="364" y="196" width="276" height="62" rx="5" fill="#231917" stroke="#fb9873" stroke-width="2" />
      <text id="breaker-title" x="502" y="222" text-anchor="middle" fill="#fb9873" font-size="14" font-weight="700" class="svg-mono">编译熔断拒签 · 1.15s</text>
      <text id="breaker-sub" x="502" y="242" text-anchor="middle" fill="#f4edda" font-size="11.5" class="svg-mono">机构锁死，无数据进入转置滑轨</text>
    </g>

    <text id="gimbal-footer" x="502" y="356" text-anchor="middle" fill="#8ee6cd" font-size="11" class="svg-mono">外层循环 c: 0..2 ｜ 内层循环 r: 0..1</text>
  </g>

  <g id="bay-output">
    <rect x="684" y="86" width="442" height="282" rx="5" fill="url(#brassFrameGrad)" stroke="#9d7948" stroke-width="1.4" />
    <rect x="684" y="86" width="442" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="698" y="105" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">转置输出阵列 B（3 × 2）</text>

    <rect id="dim-out-box" x="976" y="91" width="138" height="20" rx="3" fill="#182220" stroke="#8ee6cd" stroke-width="1.1" />
    <text id="dim-out-text" x="1045" y="105" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="700" class="svg-mono">期望 3 × 2</text>

    <rect x="698" y="124" width="256" height="26" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1" />
    <text id="stdout-preview" x="708" y="141" fill="#b9f6a1" font-size="11" class="svg-mono">stdout: 1 4 / 2 5 / 3 6</text>

    <g id="output-slots" transform="translate(704, 162)"></g>

    <g id="radar-gimbal-unit" transform="translate(1036, 240)">
      <path id="radar-beam" d="M 0 0 L -75 -92 A 118 118 0 0 1 75 -92 Z" fill="url(#radarBeamGrad)" opacity="0" />
      <path d="M -64 0 A 64 64 0 0 1 64 0" fill="none" stroke="#635943" stroke-width="1.5" stroke-dasharray="3 3" />
      <line x1="0" y1="-70" x2="0" y2="-56" stroke="#b9f6a1" stroke-width="2" />
      <text x="0" y="-75" text-anchor="middle" fill="#b9f6a1" font-size="10" class="svg-mono">0° 校准基准</text>

      <g id="radar-dish">
        <path d="M -48 -14 Q 0 22 48 -14" fill="none" stroke="#edcc83" stroke-width="4" stroke-linecap="round" />
        <path d="M -42 -10 Q 0 18 42 -10" fill="none" stroke="#8ee6cd" stroke-width="1.5" />
        <line x1="0" y1="6" x2="0" y2="-28" stroke="#edcc83" stroke-width="2.5" />
        <line x1="-22" y1="-2" x2="0" y2="-24" stroke="#9d7948" stroke-width="1.4" />
        <line x1="22" y1="-2" x2="0" y2="-24" stroke="#9d7948" stroke-width="1.4" />
        <circle cx="0" cy="-30" r="5" fill="#fb9873" id="radar-beacon" />
      </g>

      <rect x="-26" y="18" width="52" height="14" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1.5" />
      <path d="M -16 18 L -8 6 L 8 6 L 16 18 Z" fill="#9d7948" />
      <text id="radar-angle-label" x="0" y="48" text-anchor="middle" fill="#fb9873" font-size="11.5" font-weight="700" class="svg-mono">偏角 -28°</text>
      <text id="radar-lock-label" x="0" y="64" text-anchor="middle" fill="#f4edda" fill-opacity="0.75" font-size="10.5" class="svg-mono">等待矩阵转置锁定</text>
    </g>

    <g id="sealed-bulkhead" transform="translate(684, -300)" opacity="0">
      <rect x="2" y="2" width="438" height="278" rx="4" fill="url(#bulkheadMetal)" stroke="#fb9873" stroke-width="2" />
      <rect x="10" y="10" width="422" height="18" fill="url(#hazardPattern)" stroke="#635943" stroke-width="1" />
      <rect x="10" y="254" width="422" height="18" fill="url(#hazardPattern)" stroke="#635943" stroke-width="1" />

      <g fill="#9d7948" stroke="#edcc83" stroke-width="1">
        <circle cx="22" cy="42" r="4" /><circle cx="420" cy="42" r="4" />
        <circle cx="22" cy="238" r="4" /><circle cx="420" cy="238" r="4" />
      </g>

      <rect x="62" y="54" width="318" height="174" rx="5" fill="#182220" stroke="#fb9873" stroke-width="1.6" />
      <rect x="206" y="72" width="30" height="24" rx="3" fill="#233029" stroke="#fb9873" stroke-width="1.6" />
      <path d="M 213 72 L 213 65 A 8 8 0 0 1 229 65 L 229 72" fill="none" stroke="#fb9873" stroke-width="2" />
      <circle cx="221" cy="84" r="2.5" fill="#fb9873" />

      <text x="221" y="116" text-anchor="middle" fill="#fb9873" font-size="14" font-weight="700" class="svg-mono">隐藏校验舱 · 不透明密封隔板</text>
      <text x="221" y="138" text-anchor="middle" fill="#edcc83" font-size="12" class="svg-mono">caseScope: hidden ｜ 隐藏输入输出已隔离</text>

      <rect x="116" y="152" width="210" height="34" rx="4" fill="#233029" stroke="#edcc83" stroke-width="1.2" />
      <text id="sealed-count-text" x="221" y="174" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">passed / total : --</text>

      <text x="221" y="210" text-anchor="middle" fill="#8ee6cd" font-size="11" class="svg-mono">隐藏用例输入输出已密封隔离，请排查边界尺寸/负值/单行单列</text>
    </g>
  </g>

  <g id="caption-bar">
    <rect x="34" y="382" width="1092" height="48" rx="4" fill="#233029" stroke="#9d7948" stroke-width="1.3" />
    <rect x="46" y="392" width="76" height="28" rx="3" fill="#182220" stroke="#635943" stroke-width="1" />
    <text x="84" y="410" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="700" class="svg-mono">舞台播报</text>

    <text id="stage-caption" x="136" y="411" fill="#f4edda" font-size="15" font-weight="700" class="svg-mono">雷达阵列错位，导航方向失准。</text>
    <text id="stage-sub-meta" x="1110" y="410" text-anchor="end" fill="#edcc83" font-size="11.5" class="svg-mono">caseScope: public | 2×3 → 3×2</text>
  </g>
</svg>
`,pt=`<svg viewBox="0 0 1160 475" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A3-03 天穹热点定位仪 Boss">
  <defs>
    <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#22302c" stroke-width="1" />
    </pattern>

    <pattern id="hazardPattern" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="16" fill="#233029" />
      <rect x="8" width="8" height="16" fill="#3b2c25" />
    </pattern>

    <linearGradient id="brassFrameGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2c3a33" />
      <stop offset="100%" stop-color="#192421" />
    </linearGradient>

    <linearGradient id="bulkheadMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#26332d" />
      <stop offset="50%" stop-color="#1b2623" />
      <stop offset="100%" stop-color="#2a352f" />
    </linearGradient>

    <radialGradient id="skyDomeGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.32" />
      <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#182220" stop-opacity="0" />
    </radialGradient>

    <clipPath id="domeClip">
      <circle cx="0" cy="0" r="88" />
    </clipPath>

    <filter id="bossGlow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <rect width="1160" height="475" fill="#182220" />
  <rect x="12" y="12" width="1136" height="451" rx="6" fill="url(#gridPattern)" stroke="#9d7948" stroke-width="1.6" />
  <rect x="18" y="18" width="1124" height="439" rx="4" fill="none" stroke="#edcc83" stroke-width="1" stroke-opacity="0.45" />

  <g fill="#edcc83" stroke="#9d7948" stroke-width="1.2">
    <circle cx="28" cy="28" r="4.5" /><circle cx="1132" cy="28" r="4.5" />
    <circle cx="28" cy="447" r="4.5" /><circle cx="1132" cy="447" r="4.5" />
  </g>

  <g id="header-bar">
    <rect x="34" y="26" width="1092" height="46" rx="4" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
    <rect x="44" y="34" width="116" height="30" rx="3" fill="#182220" stroke="#edcc83" stroke-width="1.4" />
    <text x="102" y="53" text-anchor="middle" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">E-A3-03·BOSS</text>

    <text x="174" y="47" fill="#f4edda" font-size="15.5" font-weight="700" class="svg-mono">天穹热点定位仪 · 区域热点锁航</text>
    <text x="174" y="64" fill="#8ee6cd" font-size="11" class="svg-mono">SECTOR A3 OBSERVATORY DOME // ROW-MAJOR FIRST MAX (val &gt; bestVal)</text>

    <rect id="judge-pill-bg" x="832" y="34" width="282" height="30" rx="4" fill="#182220" stroke="#edcc83" stroke-width="1.4" />
    <circle id="judge-pill-dot" cx="848" cy="49" r="5" fill="#edcc83" />
    <text id="judge-pill-text" x="862" y="53" fill="#edcc83" font-size="12" font-weight="700" class="svg-mono">待机故障 · DOME LOCKED</text>
  </g>

  <g id="bay-sky-grid">
    <rect x="34" y="84" width="356" height="296" rx="5" fill="url(#brassFrameGrad)" stroke="#9d7948" stroke-width="1.4" />
    <rect x="34" y="84" width="356" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="48" y="103" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">天穹热斑矩阵 A（行优先扫描）</text>
    <rect x="312" y="89" width="66" height="20" rx="3" fill="#182220" stroke="#8ee6cd" stroke-width="1" />
    <text x="345" y="103" text-anchor="middle" fill="#8ee6cd" font-size="11.5" font-weight="700" class="svg-mono">2 × 3</text>

    <rect x="48" y="122" width="328" height="26" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1" />
    <text x="58" y="139" fill="#8ee6cd" font-size="11" class="svg-mono">stdin: 2 3 | 1 8 2 / 8 4 6</text>

    <g id="matrix-slots" transform="translate(52, 162)"></g>

    <rect x="48" y="330" width="328" height="38" rx="4" fill="#182220" stroke="#635943" stroke-width="1.1" />
    <text id="rule-banner" x="212" y="347" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-mono">判定铁律：仅当 A[r][c] &gt; bestVal 时刷新</text>
    <text id="rule-sub" x="212" y="362" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">遇到相等热斑 A[1][0]=8 必须保留首次 (0, 1)</text>
  </g>

  <g id="bay-comparator">
    <rect x="404" y="84" width="332" height="296" rx="5" fill="#1b2623" stroke="#635943" stroke-width="1.4" />
    <rect x="404" y="84" width="332" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="418" y="103" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">热点比较器与锁存寄存器</text>
    <text id="comp-step-tag" x="722" y="103" text-anchor="end" fill="#8ee6cd" font-size="11" class="svg-mono">0-BASED</text>

    <rect x="422" y="124" width="296" height="58" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.2" />
    <text x="434" y="143" fill="#8ee6cd" font-size="11" class="svg-mono">当前探针采样 / 比较判定：</text>
    <text id="probe-eval-text" x="434" y="167" fill="#f4edda" font-size="13.5" font-weight="700" class="svg-mono">初始化 bestVal = A[0][0] (0, 0)</text>

    <path d="M 570 184 L 570 206" stroke="#edcc83" stroke-width="2" />
    <polygon points="564,203 576,203 570,211" fill="#edcc83" />

    <g transform="translate(422, 214)">
      <rect id="reg-val-box" x="0" y="0" width="92" height="86" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.5" />
      <text x="46" y="20" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">峰值 maxVal</text>
      <text id="reg-val-num" x="46" y="56" text-anchor="middle" fill="#edcc83" font-size="26" font-weight="700" class="svg-mono">--</text>
      <text x="46" y="76" text-anchor="middle" fill="#f4edda" fill-opacity="0.7" font-size="10" class="svg-mono">输出第1项</text>

      <rect id="reg-r-box" x="102" y="0" width="92" height="86" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.5" />
      <text x="148" y="20" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">行坐标 r</text>
      <text id="reg-r-num" x="148" y="56" text-anchor="middle" fill="#edcc83" font-size="26" font-weight="700" class="svg-mono">--</text>
      <text id="reg-r-sub" x="148" y="76" text-anchor="middle" fill="#f4edda" fill-opacity="0.7" font-size="10" class="svg-mono">0 起行号</text>

      <rect id="reg-c-box" x="204" y="0" width="92" height="86" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.5" />
      <text x="250" y="20" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">列坐标 c</text>
      <text id="reg-c-num" x="250" y="56" text-anchor="middle" fill="#edcc83" font-size="26" font-weight="700" class="svg-mono">--</text>
      <text id="reg-c-sub" x="250" y="76" text-anchor="middle" fill="#f4edda" fill-opacity="0.7" font-size="10" class="svg-mono">0 起列号</text>
    </g>

    <rect id="stdout-box" x="422" y="314" width="296" height="54" rx="4" fill="#141d1b" stroke="#635943" stroke-width="1.3" />
    <text x="434" y="334" fill="#8ee6cd" font-size="10.5" class="svg-mono">标准输出总线 (stdout)：</text>
    <text id="stdout-line" x="434" y="356" fill="#b9f6a1" font-size="15" font-weight="700" class="svg-mono">期望: 8 0 1</text>

    <g id="breaker-alert" opacity="0">
      <rect x="424" y="216" width="292" height="82" rx="5" fill="#231917" stroke="#fb9873" stroke-width="2" />
      <text id="breaker-title" x="570" y="246" text-anchor="middle" fill="#fb9873" font-size="14" font-weight="700" class="svg-mono">编译未通过 · 穹顶机构拒签</text>
      <text id="breaker-sub" x="570" y="270" text-anchor="middle" fill="#f4edda" font-size="11.5" class="svg-mono">1.15s 冷态锁定，星环保持静止</text>
    </g>
  </g>

  <g id="bay-observatory">
    <rect x="750" y="84" width="376" height="296" rx="5" fill="url(#brassFrameGrad)" stroke="#9d7948" stroke-width="1.4" />
    <rect x="750" y="84" width="376" height="30" rx="5" fill="#233029" stroke="#635943" stroke-width="1" />
    <text x="764" y="103" fill="#edcc83" font-size="12.5" font-weight="700" class="svg-mono">古铜星环与主观测穹顶</text>
    <text id="dome-status-tag" x="1112" y="103" text-anchor="end" fill="#fb9873" font-size="11" font-weight="700" class="svg-mono">穹顶闭合</text>

    <g transform="translate(938, 232)">
      <circle r="102" fill="none" stroke="#635943" stroke-width="1.2" stroke-dasharray="4 4" />
      <circle r="94" fill="#141d1b" stroke="#9d7948" stroke-width="2" />

      <g clip-path="url(#domeClip)">
        <circle r="88" fill="url(#skyDomeGlow)" />
        <g id="star-route-layer" opacity="0.2">
          <line x1="-54" y1="32" x2="-18" y2="-16" stroke="#8ee6cd" stroke-width="1.5" stroke-dasharray="3 3" />
          <line x1="-18" y1="-16" x2="26" y2="-28" stroke="#b9f6a1" stroke-width="2" />
          <line x1="26" y1="-28" x2="58" y2="12" stroke="#8ee6cd" stroke-width="1.5" stroke-dasharray="3 3" />
          <circle cx="-54" cy="32" r="3" fill="#8ee6cd" />
          <circle cx="-18" cy="-16" r="3.5" fill="#edcc83" />
          <circle cx="26" cy="-28" r="6" fill="#b9f6a1" filter="url(#bossGlow)" />
          <circle cx="26" cy="-28" r="12" fill="none" stroke="#b9f6a1" stroke-width="1.2" />
          <text x="26" y="-42" text-anchor="middle" fill="#b9f6a1" font-size="10" font-weight="700" class="svg-mono">(0,1) · 8</text>
          <circle cx="58" cy="12" r="3" fill="#8ee6cd" />
        </g>

        <g id="dome-shutter-left">
          <rect x="-90" y="-90" width="90" height="180" fill="#233029" stroke="#9d7948" stroke-width="1.5" />
          <line x1="-22" y1="-85" x2="-22" y2="85" stroke="#635943" stroke-width="1" />
          <line x1="-52" y1="-85" x2="-52" y2="85" stroke="#635943" stroke-width="1" />
          <line x1="-2" y1="-90" x2="-2" y2="90" stroke="#edcc83" stroke-width="2" />
        </g>
        <g id="dome-shutter-right">
          <rect x="0" y="-90" width="90" height="180" fill="#233029" stroke="#9d7948" stroke-width="1.5" />
          <line x1="22" y1="-85" x2="22" y2="85" stroke="#635943" stroke-width="1" />
          <line x1="52" y1="-85" x2="52" y2="85" stroke="#635943" stroke-width="1" />
          <line x1="2" y1="-90" x2="2" y2="90" stroke="#edcc83" stroke-width="2" />
        </g>
      </g>

      <g id="astrolabe-outer">
        <circle r="88" fill="none" stroke="#edcc83" stroke-width="3" />
        <g stroke="#edcc83" stroke-width="2.5">
          <line x1="0" y1="-94" x2="0" y2="-82" />
          <line x1="0" y1="82" x2="0" y2="94" />
          <line x1="-94" y1="0" x2="-82" y2="0" />
          <line x1="82" y1="0" x2="94" y2="0" />
        </g>
        <circle cx="0" cy="-88" r="4" fill="#b9f6a1" />
      </g>

      <g id="astrolabe-inner">
        <circle r="66" fill="none" stroke="#9d7948" stroke-width="2" stroke-dasharray="14 6" />
        <polygon points="0,-72 -5,-62 5,-62" fill="#edcc83" />
        <polygon points="0,72 -5,62 5,62" fill="#edcc83" />
      </g>
    </g>

    <g transform="translate(768, 344)">
      <rect id="act-1-pill" x="0" y="0" width="108" height="24" rx="3" fill="#182220" stroke="#635943" stroke-width="1.1" />
      <text id="act-1-txt" x="54" y="16" text-anchor="middle" fill="#f4edda" font-size="10.5" class="svg-mono">① 热点锁定</text>

      <rect id="act-2-pill" x="116" y="0" width="108" height="24" rx="3" fill="#182220" stroke="#635943" stroke-width="1.1" />
      <text id="act-2-txt" x="170" y="16" text-anchor="middle" fill="#f4edda" font-size="10.5" class="svg-mono">② 穹顶开启</text>

      <rect id="act-3-pill" x="232" y="0" width="108" height="24" rx="3" fill="#182220" stroke="#635943" stroke-width="1.1" />
      <text id="act-3-txt" x="286" y="16" text-anchor="middle" fill="#f4edda" font-size="10.5" class="svg-mono">③ 浮空启航</text>
    </g>

    <g id="sealed-bulkhead" transform="translate(750, -320)" opacity="0">
      <rect x="2" y="2" width="372" height="292" rx="4" fill="url(#bulkheadMetal)" stroke="#fb9873" stroke-width="2" />
      <rect x="10" y="10" width="356" height="18" fill="url(#hazardPattern)" stroke="#635943" stroke-width="1" />
      <rect x="10" y="266" width="356" height="18" fill="url(#hazardPattern)" stroke="#635943" stroke-width="1" />

      <g fill="#9d7948" stroke="#edcc83" stroke-width="1">
        <circle cx="22" cy="42" r="4" /><circle cx="354" cy="42" r="4" />
        <circle cx="22" cy="252" r="4" /><circle cx="354" cy="252" r="4" />
      </g>

      <rect x="34" y="54" width="308" height="186" rx="5" fill="#182220" stroke="#fb9873" stroke-width="1.6" />
      <rect x="173" y="70" width="30" height="24" rx="3" fill="#233029" stroke="#fb9873" stroke-width="1.6" />
      <path d="M 180 70 L 180 63 A 8 8 0 0 1 196 63 L 196 70" fill="none" stroke="#fb9873" stroke-width="2" />
      <circle cx="188" cy="82" r="2.5" fill="#fb9873" />

      <text x="188" y="114" text-anchor="middle" fill="#fb9873" font-size="13.5" font-weight="700" class="svg-mono">隐藏校验舱 · 不透明密封隔板</text>
      <text x="188" y="136" text-anchor="middle" fill="#edcc83" font-size="11.5" class="svg-mono">caseScope: hidden ｜ 隐藏数据已隔离</text>

      <rect x="83" y="150" width="210" height="34" rx="4" fill="#233029" stroke="#edcc83" stroke-width="1.2" />
      <text id="sealed-count-text" x="188" y="172" text-anchor="middle" fill="#f4edda" font-size="14" font-weight="700" class="svg-mono">passed / total : --</text>

      <text x="188" y="206" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">隐藏用例输入输出已密封隔离；请核查</text>
      <text x="188" y="222" text-anchor="middle" fill="#8ee6cd" font-size="10.5" class="svg-mono">全负数初值 / 多处重复最大值 / 单格矩阵</text>
    </g>
  </g>

  <g id="caption-bar">
    <rect x="34" y="394" width="1092" height="50" rx="4" fill="#233029" stroke="#edcc83" stroke-width="1.4" />
    <rect x="46" y="405" width="84" height="28" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1.2" />
    <text id="caption-badge" x="88" y="423" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-mono">天穹播报</text>

    <text id="stage-caption" x="144" y="424" fill="#f4edda" font-size="15.5" font-weight="700" class="svg-mono">天穹热斑漂移，主观测穹顶处于闭合锁定态。</text>
    <text id="stage-sub-meta" x="1110" y="423" text-anchor="end" fill="#edcc83" font-size="11.5" class="svg-mono">BOSS STAGE // 2×3 → 8 0 1</text>
  </g>
</svg>
`,mt={"E-A3-01":{art:bt,mount:xt,step:.25,lessons:[{id:"row-sum",title:"矩阵行和"}]},"E-A3-02":{art:gt,mount:ut,step:.25,lessons:[{id:"transpose",title:"矩阵转置"}]},"E-A3-03":{art:pt,mount:ht,step:.25,lessons:[{id:"hotspot",title:"行优先极值扫描"}]}},Q="(prefers-reduced-motion: reduce)";function wt({level:r,stage:y,run:F,speed:C,obscured:v,openReport:P,onFinish:c}){const p=mt[r],z="observatory-"+U.useId().replace(/[^\w-]/g,"")+"-",m=U.useRef(null),e=U.useRef(void 0),T=U.useRef(void 0),[u,N]=U.useState(),t=u?.run===F?u.algorithm:void 0,w=U.useMemo(()=>ct(r,y.stdin,F,t!==void 0),[r,y.stdin,F,t]),[l,L]=U.useState(),[A,i]=U.useState(C===2?2:1),[n,s]=U.useState(()=>matchMedia(Q).matches),[_,h]=U.useState(()=>document.hidden),x=C===0||n,B=v||_,b=U.useRef({rate:A,reduced:x,blocked:B,obscured:v});U.useLayoutEffect(()=>{const o=m.current;if(o)return e.current=p.mount(ft(o,p.art,z)),()=>{e.current=void 0,o.replaceChildren()}},[p,z]),U.useLayoutEffect(()=>{const o=matchMedia(Q);function d(){s(o.matches)}function a(){T.current?.clock.setBlocked(document.hidden||b.current.obscured),h(document.hidden)}function k(){T.current?.clock.setBlocked(!0)}return o.addEventListener("change",d),document.addEventListener("visibilitychange",a),window.addEventListener("pagehide",k),window.addEventListener("pageshow",a),()=>{o.removeEventListener("change",d),document.removeEventListener("visibilitychange",a),window.removeEventListener("pagehide",k),window.removeEventListener("pageshow",a)}},[]),U.useLayoutEffect(()=>{(C===1||C===2)&&i(C)},[C]),U.useLayoutEffect(()=>{b.current={rate:A,reduced:x,blocked:B,obscured:v};const o=T.current;o&&(o.clock.setRate(A),o.clock.setBlocked(B),x&&!B&&o.clock.seek(o.end))},[A,x,B,v]),U.useLayoutEffect(()=>{const o=e.current;if(!o)return;const d=w.state==="idle_fault"&&F.state!=="idle"?0:o.duration(w.state),a=rt(d,S=>{o.draw(S.time,d,w,t,b.current.reduced),L({...S,view:w,end:d})});T.current={clock:a,end:d};const k=b.current;return a.setRate(k.rate),a.setBlocked(k.blocked||document.hidden),k.reduced||d===0?a.seek(d):a.play(),()=>{a.dispose(),T.current=void 0}},[w,t,p,F.state]),U.useEffect(()=>{B||!l||l.view!==w||l.playing||l.time<l.end||(w.state==="passed"||w.state==="boss_clear")&&F.state==="result"&&F.report.source!=="trusted_fixture"&&c(F.report)},[B,l,w,F,c]);const M=l?.time??0,G=l?.end??0,g=!!l?.playing,I=B||x||G===0,f=()=>T.current?.clock;return $.jsxs("div",{className:"observatory-stage","data-scene":r,"data-observatory-state":w.state,"data-observatory-art":"ready","data-conceal-public":w.concealPublic?"":void 0,children:[$.jsx("div",{className:"observatory-frame",children:$.jsx("div",{className:"observatory-art",ref:m})}),$.jsxs("div",{className:"observatory-status",children:[$.jsxs("p",{role:"status",children:[$.jsx("strong",{children:w.status}),w.count&&$.jsxs("span",{children:["通过 ",w.count," 组用例"]})]}),w.caption&&$.jsx("p",{className:"observatory-caption",children:w.caption}),w.detail&&$.jsx("p",{children:w.detail})]}),$.jsxs("div",{className:"observatory-controls",children:[$.jsxs("div",{className:"observatory-buttons",role:"group","aria-label":"动画播放",children:[$.jsx("button",{type:"button",disabled:I,onClick:()=>g?f()?.pause():f()?.play(M>=G),children:g?"暂停":M>=G?"重播":"播放"}),$.jsx("button",{type:"button",disabled:I||M<=0,onClick:()=>f()?.seek(M-p.step),children:"后退一步"}),$.jsx("button",{type:"button",disabled:I||M>=G,onClick:()=>f()?.seek(M+p.step),children:"前进一步"}),$.jsx("button",{type:"button",disabled:I||M>=G,onClick:()=>f()?.seek(G),children:"跳至终帧"})]}),$.jsxs("div",{className:"observatory-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(o=>$.jsxs("button",{type:"button","aria-pressed":A===o&&!x,disabled:x||B,onClick:()=>i(o),children:[o,"×"]},o)),x&&$.jsx("small",{children:"减少动态效果"})]}),$.jsxs("label",{className:"observatory-scrubber",children:["动画进度",$.jsx("input",{type:"range",min:0,max:G,step:"any",value:M,disabled:I,onChange:o=>f()?.seek(Number(o.currentTarget.value))}),$.jsxs("span",{children:[M.toFixed(2)," / ",G.toFixed(2)," s"]})]}),$.jsxs("div",{className:"observatory-buttons",role:"group","aria-label":"教学演示",children:[p.lessons.map(o=>$.jsxs("button",{type:"button","aria-pressed":t===o.id,disabled:B||F.state==="pending"||x&&t===o.id,onClick:()=>t===o.id?f()?.play(!0):N({run:F,algorithm:o.id}),children:["演示",o.title]},o.id)),t&&$.jsx("button",{type:"button",disabled:B,onClick:()=>N(void 0),children:"结束演示"}),F.state!=="idle"&&$.jsx("button",{type:"button",onClick:P,children:"判题报告"})]})]}),!w.concealPublic&&$.jsxs("details",{className:"observatory-sample",open:w.publicOutput?!0:void 0,children:[$.jsx("summary",{children:w.publicOutput?"公开样例回执":"公开样例"}),$.jsxs("div",{className:"console-results",children:[$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例输入"}),$.jsx("pre",{children:y.stdin})]}),w.publicOutput&&$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例实际输出"}),$.jsx("pre",{children:w.publicOutput.actual||"（空）"})]}),$.jsxs("div",{children:[$.jsx("strong",{children:"公开样例预期输出"}),$.jsx("pre",{children:w.publicOutput?.expected??y.stdout})]})]})]})]})}export{wt as ObservatoryStage};
