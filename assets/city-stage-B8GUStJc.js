import{a as oe,b as le,r as rt,j as M,c as se}from"./main-BxeYHnjk.js";import"./index-DZ_an_6q.js";const ae=["第一幕 · 城市资源核心验收：“资源管理核心验收完成。”","第二幕 · 九章工程系统联动：“全城工程系统联动完成。”","第三幕 · 代码城市创世：“代码城市建设完成，工程师路线通关。”"],ce={"E-A9-01":{idle_fault:"架空交通干道处于待调度状态，等待工程师启动车流统计程序。",demo_guide:"教学示意：输入 4 条车流 1 7 7 3，得出最大值 7、最早下标 1、均值整数部分 4（非玩家代码实测轨迹）。",compile_error:"冷态拒签：程序未通过编译检查，城市交通调度台保持冷态锁定（约 1.15 秒）。",runtime_error:"运行中断：交通调度机构中途抱闸（示意演出，不虚构真实出错位置）。",public_mismatch_1:"公开差异：输出的最大值或最早下标与公开预期（7 1 4）不一致，请复核平局保先与 0 起始下标规则。",public_mismatch_2:"公开差异：输出的平均值整数部分或输出格式与预期（7 1 4）存在差异，请核对累加与整除。",hidden_fail:"公开首例保持通过；隐藏验收区已密封，当前通过 {count}（隐藏用例严格保密）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例）。",passed:"城市交通控制模块验收完成，架空干道车流调度正式上线。"},"E-A9-02":{idle_fault:"城市能源矩阵调度盘处于待机状态，等待工程师接入非负矩阵行求和调度程序。",demo_guide:"教学示意：第 0 行总和 6，第 1 行总和 8，选定第 1 行并输出 1 8（非玩家代码实测轨迹）。",compile_error:"冷态拒签：程序未通过编译检查，能源矩阵调度盘保持冷态锁定（约 1.15 秒）。",runtime_error:"运行中断：能源调度机构中途抱闸（示意演出，不虚构真实出错位置）。",public_mismatch_1:"公开差异：输出的最优行号与公开预期（1 8）不一致，请核对 0 起始行号与平局保先规则。",public_mismatch_2:"公开差异：输出的行总和或格式与公开预期（1 8）不一致，请复核逐行清零与非负求和。",hidden_fail:"公开首例保持通过；隐藏验收区已密封，当前通过 {count}（隐藏用例严格保密）。",sample_pass:"公开样例通过（仅首例验证，正式通关需提交全部 8 组用例，含全 0 矩阵与平局边界）。",passed:"能源调度实验验收完成，城市供能网络准备汇入最终核心。"},"E-A9-03":{idle_fault:"城市核心休眠，资源管理装置待修复（开放项目，不限制 40 行代码）。",demo_guide:"教学示意：演示公开样例 6 条指令的库存变化（0→5→3）与标准输出（3 / NO / 3），不冒充玩家程序运行轨迹。",compile_error:"冷态拒签：程序未通过编译检查，城市控制核心保持冷态锁定（约 1.15 秒）。",runtime_error:"运行中断：指令控制机构中途抱闸（示意演出，不虚构真实出错位置）。",public_mismatch_1:"公开差异：查询结果与公开预期（3 / NO / 3）不一致，请自行核对库存读写与输出逻辑。",public_mismatch_2:"公开差异：库存不足处理（NO 协议）或输出格式与公开预期不一致，注意 ADD 与成功 TAKE 不输出。",hidden_fail:"公开首例保持通过；隐藏验收区域完全密封，当前通过 {count}（严禁泄露隐藏用例或库存状态）。",sample_pass:"公开样例通过（仅首例验证；正式通关需提交全部 8 组用例，含多类别与连续边界）。",boss_clear:"代码城市建设完成，工程师路线通关。"}},de={"E-A9-01":{intro:"架空交通调度台待检，等待统计最大车流、最早最大值下标与平均值整数部分。",compile:"编译未通过，架空交通调度台冷态拒签。",runtime:"运行异常或超时，城市交通调度机构触发机械抱闸。"},"E-A9-02":{intro:"能源矩阵调度盘待检，等待选出非负整数矩阵中总和最大（平局最早）的行号与总和。",compile:"编译未通过，能源矩阵调度盘冷态拒签。",runtime:"运行异常或超时，能源矩阵调度机构触发机械抱闸。"},"E-A9-03":{intro:"天穹之城资源管理核心休眠，等待完成三类库存管理器（ADD / TAKE / QUERY / END）。",compile:"编译未通过，天穹之城中央控制核心冷态拒签。",runtime:"运行异常或超时，中央资源指令控制机构触发机械抱闸。"}},he=new Set(["runtime_error","timeout","memory_limit","output_limit"]),re=_=>_.match(/[^\x09-\x0d\x20]+/g)??[];function _t(_,G,P){return(ce[_][G]??"").replace("{count}",P||"--")}function fe(_){const G=_.settlement;if(G)return G.awarded?"终章首通结算：+"+G.xp+" XP · +"+G.parts+" 零件 · 工程师路线正式完成":"本关奖励已入账"}function xe(_,G,P){const l=re(G),x=re(P);return _==="E-A9-01"?l.length>=3&&l[0]===x[0]&&l[1]===x[1]&&l[2]!==x[2]||l.length===0?"public_mismatch_2":"public_mismatch_1":_==="E-A9-02"?l.length>=2&&l[0]===x[0]&&l[1]!==x[1]||l.length===0?"public_mismatch_2":"public_mismatch_1":l.length>=1&&l[0]===x[0]||l.length===0?"public_mismatch_2":"public_mismatch_1"}function pe(_,G,P=!1,l={}){const x=de[_],w={state:"idle_fault",status:x.intro,caption:_t(_,"idle_fault",""),detail:"",count:"",ratio:0,concealPublic:!1,formalGraduated:!1};if(P)return{...w,state:"demo_guide",status:"教学示意（示例推演，非你的代码真实运行轨迹）",caption:_t(_,"demo_guide","")};if(G.state!=="result"){if(G.state==="idle")return w;const q=oe(G,!1);return{...w,status:q.label,detail:G.state==="error"?G.message:q.direction}}const m=G.report;if(m.source==="trusted_fixture")return w;const r=m.caseScope==="hidden",K=m.total!==void 0&&m.passed!==void 0?m.passed+" / "+m.total:"",C={...w,status:le(m).label,concealPublic:r,count:K,ratio:m.total&&m.passed!==void 0?m.passed/m.total:0,passed:m.passed,total:m.total};if(m.status==="compile_error"||m.status==="compile_timeout"){const q=r?"":m.diagnostics?.split(/\r?\n/).find(d=>d.trim())||m.message||C.status;return{...C,state:"compile_error",status:x.compile,caption:_t(_,"compile_error",K),detail:q}}if(he.has(m.status))return{...C,state:"runtime_error",status:x.runtime,caption:_t(_,"runtime_error",K),detail:r?"":C.status};if(m.status==="wrong_answer"||m.status==="no_output"){if(r)return{...C,state:"hidden_fail",status:"公开样例通过，隐藏用例未全部通过（密封隔板已关闭）。",caption:_t(_,"hidden_fail",K)};const q=m.visible?.stdout??"",d=m.visible?.expected??"",o=xe(_,q,d);return{...C,state:o,status:m.status==="no_output"?"公开差异：标准输出为空。":"公开差异：公开样例输出与预期不符。",caption:_t(_,o,K),publicOutput:{actual:q,expected:d},actualTokens:re(q)}}if(m.status==="passed"){const q=!r&&m.visible?{actual:m.visible.stdout,expected:m.visible.expected}:void 0;if(m.mode==="sample")return{...C,state:"sample_pass",status:"公开样例通过",caption:_t(_,"sample_pass",K),publicOutput:q,formalGraduated:!1,graduationBanner:_==="E-A9-03"?"公开样例预览 · 未完成正式 8 组验收，不写入毕业记录":void 0};if(_==="E-A9-03"){const d=!l.experience&&!!(m.settlement||l.formallyCompleted);return{...C,state:"boss_clear",status:d?"全部校验通过，代码城市建设完成，工程师路线正式通关！":"全部校验通过（体验模式三幕预览演出 · 不写入正式毕业记录）",caption:_t(_,"boss_clear",K),publicOutput:q,formalGraduated:d,graduationBanner:d?"正式毕业状态：C GENESIS · ENGINEER ROUTE COMPLETE（代码城市 · 建设完成）":"体验预览演出 · 不写入正式毕业记录，不发放正式奖励",settlementText:d?fe(m):void 0,bossActs:ae}}return{...C,state:"passed",status:"全部校验通过",caption:_t(_,"passed",K),publicOutput:q}}return C}function ye(_,G,P){const l=r=>P+r,x=document.createElement("template");x.innerHTML=G.replace(/\bid="([\w-]+)"/g,(r,a)=>'id="'+l(a)+'"').replace(/\bhref="#([\w-]+)"/g,(r,a)=>'href="#'+l(a)+'"').replace(/\bxlink:href="#([\w-]+)"/g,(r,a)=>'xlink:href="#'+l(a)+'"').replace(/url\(#([\w-]+)\)/g,(r,a)=>"url(#"+l(a)+")");const w=x.content.firstElementChild;if(!(w instanceof SVGSVGElement))throw new Error("工程中心工位缺少 SVG 图层。");const m=r=>w.querySelector("#"+l(r));return _.replaceChildren(w),{get:m,paint:r=>"url(#"+l(r)+")"}}function ge({get:_,paint:G}){const P=()=>({style:{},textContent:"",setAttribute(){},removeAttribute(){},getAttribute(){return null},querySelector(){return null},querySelectorAll(){return[]}}),l=t=>_(t)??P();var x={public_sample:{id:"public_sample",label:"公开样例 (4)",n:4,flows:[1,7,7,3],mismatch1Out:"7 2 4",mismatch1Desc:"模拟差异：最早最大值下标输出 2（与预期 1 不一致；仅作公开输出差异示意，不推断具体源码错误）。",mismatch2Out:"7 1 5",mismatch2Desc:"模拟差异：整数平均值输出 5（与 18/4 的整数部分 4 不一致；仅作公开输出差异示意）。"},single_road:{id:"single_road",label:"单元素边界 (1)",n:1,flows:[5,null,null,null],mismatch1Out:"5 1 5",mismatch1Desc:"模拟差异：下标输出 1（与 0 起下标预期 0 不一致；预览模拟状态）。",mismatch2Out:"5 0 0",mismatch2Desc:"模拟差异：平均值输出与预期 5 不一致（预览模拟状态）。"},tie_max:{id:"tie_max",label:"多最大值并列 (4)",n:4,flows:[4,8,8,8],mismatch1Out:"8 3 7",mismatch1Desc:"模拟差异：并列最大值时输出了更晚下标 3，未保留最早下标 1（预览模拟状态）。",mismatch2Out:"8 1 6",mismatch2Desc:"模拟差异：整数平均值输出 6，与 28/4=7 不一致（预览模拟状态）。"},all_zero:{id:"all_zero",label:"全为 0 边界 (4)",n:4,flows:[0,0,0,0],mismatch1Out:"0 3 0",mismatch1Desc:"模拟差异：全为 0 时最早最大值下标应为 0（预览模拟状态）。",mismatch2Out:"0 0 1",mismatch2Desc:"模拟差异：全为 0 时整数平均值输出与预期 0 不一致（预览模拟状态）。"}},w={idle_fault:3200,demo_guide:8200,compile_error:1150,runtime_error:2700,public_mismatch_1:3600,public_mismatch_2:3600,hidden_fail:3e3,passed:3600},m=[140,204,268,332],r=[114,178,242,306];function a(t,c,f){return t<c?c:t>f?f:t}function K(t,c,f){return t+(c-t)*f}function C(t){return t=a(t,0,1),1-Math.pow(1-t,3)}function q(t){return t=a(t,0,1),t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function d(t,c,f){return f<=c?t>=f?1:0:a((t-c)/(f-c),0,1)}function o(t,c){for(var f=typeof c=="number"?Math.min(c,t.n-1):t.n-1,k=t.flows[0],g=0,y=t.flows[0],i=[k],u=[0],v=1;v<=f;v++){var R=t.flows[v];y+=R,R>k&&(k=R,g=v),i.push(k),u.push(g)}return{maxV:k,firstIdx:g,sum:y,avg:Math.floor(y/t.n),maxTrail:i.join("→"),idxTrail:u.join("→")}}function s(){var t=[0,1,2,3].map(function(c){var f=l("vehiclesRoad"+c),k=Array.prototype.slice.call(f.querySelectorAll(".veh"));return{group:l("roadGroup"+c),deck:l("roadDeck"+c),powerA:l("roadPower"+c),powerB:l("roadPowerB"+c),label:l("roadLabel"+c),tag:l("roadTag"+c),vehicles:k}});return{stageContainer:l("stageContainer"),simModeDot:l("simModeDot"),simModeText:l("simModeText"),headerLamp:l("headerLamp"),headerTitle:l("headerTitle"),headerSub:l("headerSub"),headerDataKind:l("headerDataKind"),headerLockPill:l("headerLockPill"),headerLockText:l("headerLockText"),roads:t,gantry:l("trafficScannerGantry"),gantryReadout:l("gantryReadout"),winnerHighlight:l("winnerRoadHighlight"),hubToTowerBus:l("hubToTowerBus"),towerBeaconTop:l("towerBeaconTop"),maxMeterBox:l("maxMeterBox"),maxFlowVal:l("maxFlowVal"),maxFlowTrail:l("maxFlowTrail"),idxMeterBox:l("idxMeterBox"),firstIdxVal:l("firstIdxVal"),firstIdxTrail:l("firstIdxTrail"),sumValText:l("sumValText"),divGearSpokes:l("divGearSpokes"),divCountLabel:l("divCountLabel"),avgValText:l("avgValText"),expectOutTag:l("expectOutTag"),outputMainText:l("outputMainText"),cityStatusText:l("cityStatusText"),cityLamps:[l("cityLamp0"),l("cityLamp1"),l("cityLamp2"),l("cityLamp3")],runtimeBrakeOverlay:l("runtimeBrakeOverlay"),compileLockOverlay:l("compileLockOverlay"),publicPassStamp:l("publicPassStamp"),hiddenSealBulkhead:l("hiddenSealBulkhead"),hiddenRatioText:l("hiddenRatioText"),phaseTag:l("phaseTag"),captionText:l("captionText"),progressFill:l("progressFill")}}function n(t,c,f,k){t.headerLockText.textContent=f,t.headerLockText.setAttribute("fill",k),t.headerLockPill.setAttribute("stroke",k),t.headerLockPill.setAttribute("fill",c?"#241d1a":"#1c3125")}function e(t,c,f,k){for(var g=0;g<4;g++){var y=t.cityLamps[g];g<c?(y.setAttribute("fill",f),y.setAttribute("filter",G(f==="#fb9873"?"glowRust":"glowGreen"))):(y.setAttribute("fill","#2a3830"),y.removeAttribute("filter"))}t.cityStatusText.textContent=k}function h(t,c,f,k,g,y,i){for(var u=f===null?0:Math.min(8,Math.max(0,f)),v=198,R=696,O=R-v,z=48+c*7,S=i?0:k*z*g,F=0;F<t.vehicles.length;F++){var Y=t.vehicles[F];if(F>=u||y<=.01){Y.setAttribute("opacity","0");continue}var N=O/Math.max(u,1),L=v+(F*N+S+c*23)%O,Q=u>=5?F%2===0?-9:9:0,D=m[c]+Q;Y.setAttribute("transform","translate("+L.toFixed(1)+", "+D.toFixed(1)+")"),Y.setAttribute("opacity",y.toFixed(3))}}function b(t,c,f,k,g,y){var i=x[k]||x.public_sample,u=o(i),v=u.maxV+" "+u.firstIdx+" "+u.avg,R=w[f]||8200,O=a(c,0,R),z=R>0?O/R:1,S=O/1e3;t.progressFill.setAttribute("width",(z*180).toFixed(1)),t.divCountLabel.textContent="÷"+i.n,t.expectOutTag.textContent="EXPECT: "+v,t.outputMainText.setAttribute("fill","#182220"),t.runtimeBrakeOverlay.setAttribute("opacity","0"),t.compileLockOverlay.setAttribute("opacity","0"),t.publicPassStamp.setAttribute("opacity","0"),t.hiddenSealBulkhead.setAttribute("opacity","0"),t.gantry.setAttribute("opacity","0"),t.winnerHighlight.setAttribute("opacity","0"),t.hubToTowerBus.setAttribute("opacity","0.25"),t.maxMeterBox.setAttribute("stroke","#9d7948"),t.idxMeterBox.setAttribute("stroke","#9d7948"),t.divGearSpokes.setAttribute("transform","rotate(0)"),t.towerBeaconTop.setAttribute("fill","#8ee6cd");for(var F=0;F<4;F++){var Y=i.flows[F],N=t.roads[F];Y===null?(N.group.setAttribute("opacity","0.25"),N.label.textContent="道路 "+F+" · 未启用",N.tag.textContent="N/A"):(N.group.setAttribute("opacity","1"),N.label.textContent="道路 "+F+" · 流量 "+Y,N.tag.textContent="idx="+F),N.deck.setAttribute("stroke","#635943"),N.powerA.setAttribute("opacity","0.18"),N.powerB.setAttribute("opacity","0.18"),N.powerA.setAttribute("stroke","#8ee6cd"),N.powerB.setAttribute("stroke","#8ee6cd")}if(f==="demo_guide"?(t.simModeDot.style.background="#8ee6cd",t.simModeText.textContent="教学示意模式 · 城市交通沙盘预览（非玩家真实执行轨迹）",t.headerDataKind.textContent="TEACHING SANDBOX · "+i.label):(t.simModeDot.style.background="#edcc83",t.simModeText.textContent="状态预览模拟 · 判题态可视化演示（非实时判题报告）",t.headerDataKind.textContent="STATE PREVIEW · "+f.toUpperCase()),f==="demo_guide"){if(t.headerLamp.setAttribute("fill","#8ee6cd"),t.headerTitle.textContent="教学示意 · 浮空城市交通沙盘调度",t.headerSub.textContent="逐道路流量扫描仅作教学示意，不冒充玩家程序实际执行轨迹",O<1400){n(t,!0,"系统通电","#edcc83");for(var L=0;L<4;L++){var Q=C(d(O,L*220,L*220+520));i.flows[L]!==null&&(t.roads[L].powerA.setAttribute("opacity",(.18+.65*Q).toFixed(2)),t.roads[L].powerB.setAttribute("opacity",(.18+.65*Q).toFixed(2))),h(t.roads[L],L,i.flows[L],S,.85,Q,!1)}t.maxFlowVal.textContent="--",t.maxFlowTrail.textContent="轨迹: --",t.firstIdxVal.textContent="--",t.firstIdxTrail.textContent="轨迹: --",t.sumValText.textContent="--",t.avgValText.textContent="--",t.outputMainText.textContent="--  --  --",e(t,Math.floor(O/1400*i.n),"#8ee6cd","架空线路逐段通电中..."),t.phaseTag.textContent="阶段 1 · 启动",t.captionText.textContent="城市交通系统启动：四条架空线路逐段通电，各密度运输车队进入对应道路。";return}if(O<4800){n(t,!0,"流量扫描中","#8ee6cd");for(var D=3400/i.n,E=Math.min(i.n-1,Math.floor((O-1400)/D)),I=a((O-1400-E*D)/D,0,1),j=0;j<4;j++)i.flows[j]!==null&&(t.roads[j].powerA.setAttribute("opacity",j===E?"0.95":"0.5"),t.roads[j].powerB.setAttribute("opacity",j===E?"0.95":"0.5"),j===E&&t.roads[j].deck.setAttribute("stroke","#8ee6cd")),h(t.roads[j],j,i.flows[j],S,1,1,!1);var ft=E===0?r[0]:r[E-1],St=K(ft,r[E],C(a(I/.25,0,1)));t.gantry.setAttribute("opacity","1"),t.gantry.setAttribute("transform","translate(0, "+St.toFixed(1)+")"),t.hubToTowerBus.setAttribute("opacity","0.92");var yt=E===0?null:o(i,E-1),st=o(i,E),ct=i.flows[E],nt=E>0&&ct===yt.maxV,xt=E===0||ct>yt.maxV,tt=I>.35,V=E===0||tt?st:yt;t.maxFlowVal.textContent=String(V.maxV),t.maxFlowTrail.textContent="轨迹: "+V.maxTrail,t.firstIdxVal.textContent=String(V.firstIdx),t.firstIdxTrail.textContent="轨迹: "+V.idxTrail,t.sumValText.textContent=String(V.sum),t.avgValText.textContent="--",t.outputMainText.textContent=V.maxV+"  "+V.firstIdx+"  --",nt?(t.gantryReadout.textContent="道路 "+E+" 流量="+ct+"（同最大，保留更早下标 "+st.firstIdx+"）",t.idxMeterBox.setAttribute("stroke","#edcc83")):xt?(t.gantryReadout.textContent="道路 "+E+" 流量="+ct+"（刷新最大，下标="+E+"）",t.maxMeterBox.setAttribute("stroke","#b9f6a1")):t.gantryReadout.textContent="道路 "+E+" 流量="+ct+"（未超最大 "+st.maxV+"）",e(t,E+1,"#8ee6cd","扫描道路 "+E+" 流量中..."),t.phaseTag.textContent="阶段 2 · 扫描",nt?t.captionText.textContent="扫描道路 "+E+"：车流量 "+ct+" 与道路 "+st.firstIdx+" 相同，严格保留更早下标 "+st.firstIdx+"。":t.captionText.textContent="流量扫描（道路 "+E+"）：流量="+ct+"｜最大流量 "+st.maxTrail+"｜最早下标 "+st.idxTrail+"。";return}if(O<6500){var X=d(O,4800,6500);n(t,!0,"均值计算","#edcc83");for(var W=0;W<4;W++)i.flows[W]!==null&&(t.roads[W].powerA.setAttribute("opacity","0.65"),t.roads[W].powerB.setAttribute("opacity","0.65")),h(t.roads[W],W,i.flows[W],S,1,1,!1);t.hubToTowerBus.setAttribute("opacity","0.95"),t.maxFlowVal.textContent=String(u.maxV),t.maxFlowTrail.textContent="轨迹: "+u.maxTrail,t.firstIdxVal.textContent=String(u.firstIdx),t.firstIdxTrail.textContent="轨迹: "+u.idxTrail,t.sumValText.textContent=String(u.sum),t.divGearSpokes.setAttribute("transform","rotate("+(q(X)*360).toFixed(1)+")"),t.avgValText.textContent=X>.55?String(u.avg):"...",t.outputMainText.textContent=u.maxV+"  "+u.firstIdx+"  "+(X>.65?u.avg:"--"),e(t,i.n,"#edcc83","总流量 "+u.sum+" ÷ "+i.n+" 取整数部分"),t.phaseTag.textContent="阶段 3 · 均值",t.captionText.textContent="平均值计算：四条道路总流量汇合为 "+u.sum+"，除以道路数 "+i.n+"，得到整数部分 "+u.avg+"。";return}var p=C(d(O,6500,8200));n(t,!1,"正常调度","#b9f6a1");for(var et=0;et<4;et++)i.flows[et]!==null&&(t.roads[et].powerA.setAttribute("stroke","#b9f6a1"),t.roads[et].powerB.setAttribute("stroke","#b9f6a1"),t.roads[et].powerA.setAttribute("opacity","0.85"),t.roads[et].powerB.setAttribute("opacity","0.85")),h(t.roads[et],et,i.flows[et],S,1.18,1,!1);t.winnerHighlight.setAttribute("y",String(116+u.firstIdx*64)),t.winnerHighlight.setAttribute("opacity",a(p*1.4,0,1).toFixed(3)),t.towerBeaconTop.setAttribute("fill","#b9f6a1"),t.hubToTowerBus.setAttribute("opacity","0.85"),t.maxFlowVal.textContent=String(u.maxV),t.maxFlowTrail.textContent="轨迹: "+u.maxTrail,t.firstIdxVal.textContent=String(u.firstIdx),t.firstIdxTrail.textContent="轨迹: "+u.idxTrail,t.sumValText.textContent=String(u.sum),t.avgValText.textContent=String(u.avg),t.outputMainText.textContent=v,e(t,4,"#b9f6a1","验收通过 · 城市交通恢复运行"),t.phaseTag.textContent="阶段 4 · 验收",t.captionText.textContent="交通调度验收：中央调度塔输出「"+v+"」，道路 "+u.firstIdx+" 重点高亮，浮空城交通恢复正常运行。";return}if(f==="idle_fault"){t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="待机故障 · 城市交通系统尚未恢复",t.headerSub.textContent="架空道路处于低功耗待机态，请编写并提交交通调度程序",n(t,!0,"尚未恢复","#fb9873"),t.towerBeaconTop.setAttribute("fill","#fb9873");for(var dt=0;dt<4;dt++)h(t.roads[dt],dt,i.flows[dt],0,0,.55,!0);t.maxFlowVal.textContent="--",t.maxFlowTrail.textContent="离线",t.firstIdxVal.textContent="--",t.firstIdxTrail.textContent="离线",t.sumValText.textContent="--",t.avgValText.textContent="--",t.outputMainText.textContent="--  --  --",e(t,Math.sin(O/3200*Math.PI*4)>0?1:0,"#fb9873","调度塔离线 · 交通未恢复"),t.phaseTag.textContent="交通未恢复",t.captionText.textContent="天穹浮空城交通系统尚未恢复：车辆滞留待机，中央调度塔等待有效程序接入。";return}if(f==="compile_error"){var gt=d(O,0,1150),mt=gt<.35?Math.sin(gt*Math.PI*10)*(1-gt/.35)*4:0;t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="编译错误 · 冷态拒签",t.headerSub.textContent="源码未通过编译校验，中央交通调度核心保持冷态锁定",n(t,!0,"编译拒签","#fb9873"),t.towerBeaconTop.setAttribute("fill","#fb9873");for(var Z=0;Z<4;Z++)h(t.roads[Z],Z,i.flows[Z],0,0,.35,!0);t.maxFlowVal.textContent="ERR",t.maxFlowTrail.textContent="LOCKED",t.firstIdxVal.textContent="--",t.firstIdxTrail.textContent="LOCKED",t.sumValText.textContent="--",t.avgValText.textContent="--",t.outputMainText.textContent="COMPILE ERR",t.outputMainText.setAttribute("fill","#8c2f1b"),e(t,4,"#fb9873","冷态拒签 · 禁止启动"),t.compileLockOverlay.setAttribute("opacity",a(C(gt/.45),0,1).toFixed(3)),t.compileLockOverlay.setAttribute("transform","translate("+mt.toFixed(2)+", 0)"),t.phaseTag.textContent="编译拒签",t.captionText.textContent="冷态拒签（1.15s）：编译校验未通过，交通调度核心保持锁定，不启动任何道路扫描。";return}if(f==="runtime_error"){var ht=1300,$=O>=ht,ut=C(d(O,0,ht)),Bt=d(O,ht,1750);t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="运行异常 · 调度机构中途抱闸",t.headerSub.textContent="运行中断触发紧急抱闸（不虚构具体代码运行错误原因）",n(t,!0,"紧急抱闸","#fb9873"),t.towerBeaconTop.setAttribute("fill","#fb9873");for(var wt=Math.min(O,ht)/1e3,it=0;it<4;it++)h(t.roads[it],it,i.flows[it],wt,.9,.85,!1);t.gantry.setAttribute("opacity","0.85"),t.gantry.setAttribute("transform","translate(0, "+K(r[0],r[1],ut).toFixed(1)+")"),t.gantryReadout.textContent=$?"调度机构紧急抱闸":"启动流量监测...",t.maxFlowVal.textContent=$?"HALT":String(i.flows[0]),t.maxFlowTrail.textContent=$?"运行中断":"监测中",t.firstIdxVal.textContent=$?"--":"0",t.firstIdxTrail.textContent=$?"已抱闸":"监测中",t.sumValText.textContent=$?"HALT":"--",t.avgValText.textContent="--",t.outputMainText.textContent=$?"RUNTIME HALT":"--  --  --",t.outputMainText.setAttribute("fill",$?"#8c2f1b":"#182220"),t.runtimeBrakeOverlay.setAttribute("opacity",$?C(Bt).toFixed(3):"0"),e(t,$?2:1,"#fb9873",$?"机构抱闸 · 调度中止":"监测启动中..."),t.phaseTag.textContent=$?"运行抱闸":"启动监测",t.captionText.textContent=$?"调度机构中途抱闸：程序运行异常中止，动画不虚构具体错误原因或出错位置。":"交通调度中心正在启动运行监测。";return}if(f==="public_mismatch_1"||f==="public_mismatch_2"){var kt=f==="public_mismatch_1",Ct=C(d(O,0,1200));t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent=kt?"公开输出差异 #1 · 最大值或最早下标不符":"公开输出差异 #2 · 整数平均值不符",t.headerSub.textContent="预览模拟状态：仅展示公开输出比对差异，不得据此推断玩家具体算法错误",n(t,!0,"核验未通过","#fb9873"),t.towerBeaconTop.setAttribute("fill","#fb9873");for(var at=0;at<4;at++)h(t.roads[at],at,i.flows[at],S,.45,.9,!1);var pt=(kt?i.mismatch1Out:i.mismatch2Out).split(" ");t.maxFlowVal.textContent=pt[0]||"--",t.maxFlowTrail.textContent="模拟差异",t.firstIdxVal.textContent=pt[1]||"--",t.firstIdxTrail.textContent="模拟差异",t.sumValText.textContent=String(u.sum),t.avgValText.textContent=pt[2]||"--",t.divGearSpokes.setAttribute("transform","rotate("+(Ct*180).toFixed(1)+")"),kt&&t.idxMeterBox.setAttribute("stroke","#fb9873"),t.expectOutTag.setAttribute("fill","#fb9873"),t.outputMainText.textContent=kt?i.mismatch1Out:i.mismatch2Out,t.outputMainText.setAttribute("fill","#8c2f1b"),e(t,1,"#fb9873","公开输出存在差异 · 保持锁定"),t.phaseTag.textContent=kt?"极值/下标差异":"均值差异",t.captionText.textContent=kt?i.mismatch1Desc:i.mismatch2Desc;return}if(f==="hidden_fail"){var Ft=C(d(O,0,850));t.headerLamp.setAttribute("fill","#fb9873"),t.headerTitle.textContent="隐藏测试未通过 · 密封隔板已闭合",t.headerSub.textContent="公开首例保持通过；右侧完全不透明密封，仅显示 passed / total",n(t,!0,"密封告警","#fb9873"),t.towerBeaconTop.setAttribute("fill","#fb9873");for(var ot=0;ot<4;ot++)i.flows[ot]!==null&&(t.roads[ot].powerA.setAttribute("opacity","0.7"),t.roads[ot].powerB.setAttribute("opacity","0.7")),h(t.roads[ot],ot,i.flows[ot],S,.7,.95,!1);t.winnerHighlight.setAttribute("y",String(116+u.firstIdx*64)),t.winnerHighlight.setAttribute("opacity","0.85"),t.publicPassStamp.setAttribute("opacity","1"),t.hiddenSealBulkhead.setAttribute("opacity","1"),t.hiddenSealBulkhead.setAttribute("transform","translate(798, "+K(-260,66,Ft).toFixed(1)+")"),t.hiddenRatioText.textContent=g+" / "+y,t.phaseTag.textContent="隐藏密封态",t.captionText.textContent="公开首例已通过，但隐藏用例未全部通过（"+g+" / "+y+"）。右侧密封隔板已闭合，不泄露隐藏数据。";return}if(f==="passed"){var bt=C(d(O,0,1400));t.headerLamp.setAttribute("fill","#b9f6a1"),t.headerTitle.textContent="验收通过 · 天穹浮空城交通全面恢复运行",t.headerSub.textContent="公开输出核验一致，中央交通调度塔全功率启动",n(t,!1,"恢复运行","#b9f6a1"),t.towerBeaconTop.setAttribute("fill","#b9f6a1");for(var U=0;U<4;U++){var Pt=C(d(O,U*200,U*200+500));i.flows[U]!==null&&(t.roads[U].powerA.setAttribute("stroke","#b9f6a1"),t.roads[U].powerB.setAttribute("stroke","#b9f6a1"),t.roads[U].powerA.setAttribute("opacity",(.2+.75*Pt).toFixed(2)),t.roads[U].powerB.setAttribute("opacity",(.2+.75*Pt).toFixed(2))),h(t.roads[U],U,i.flows[U],S,1.2,1,!1)}t.winnerHighlight.setAttribute("y",String(116+u.firstIdx*64)),t.winnerHighlight.setAttribute("opacity",bt.toFixed(3)),t.hubToTowerBus.setAttribute("opacity","0.95"),t.maxFlowVal.textContent=String(u.maxV),t.maxFlowTrail.textContent="轨迹: "+u.maxTrail,t.firstIdxVal.textContent=String(u.firstIdx),t.firstIdxTrail.textContent="轨迹: "+u.idxTrail,t.sumValText.textContent=String(u.sum),t.avgValText.textContent=String(u.avg),t.divGearSpokes.setAttribute("transform","rotate("+(S*90).toFixed(1)+")"),t.expectOutTag.textContent="VERIFIED: "+v,t.expectOutTag.setAttribute("fill","#b9f6a1"),t.outputMainText.textContent=v,e(t,4,"#b9f6a1","调度塔运行中 · 四路通畅"),t.phaseTag.textContent="验收通过",t.captionText.textContent="验收通过：确认输出「"+v+"」，中央交通调度塔全面启动，浮空城市架空道路逐段恢复运行。"}}const T=s();function lt(t){return t==="sample_pass"||t==="clear"?"passed":w[t]?t:"idle_fault"}return{duration(t){const c=lt(t);return(w[c]??3e3)/1e3},draw(t,c,f,k){const g=lt(f.state),y=g==="demo_guide"&&k==="tie_zero"?"all_zero":"public_sample",i=f.passed??1,u=f.total??8;if(b(T,Math.round(t*1e3),g,y,i,u),(g==="public_mismatch_1"||g==="public_mismatch_2")&&f.publicOutput){const v=(f.publicOutput.actual||"").trim()||"（空）";T.headerSub.textContent="公开样例实测差异 · 期望 7 1 4，实际输出 "+v;const R=v.split(/\s+/);R[0]&&(T.maxFlowVal.textContent=R[0].slice(0,6)),R[1]&&(T.firstIdxVal.textContent=R[1].slice(0,6)),R[2]&&(T.avgValText.textContent=R[2].slice(0,6))}}}}function ue({get:_,paint:G}){const P=(h,b,T)=>h<b?b:h>T?T:h,l=(h,b,T)=>h+(b-h)*T,x=(h,b,T)=>b===h?1:P((T-h)/(b-h),0,1),w=h=>1-Math.pow(1-P(h,0,1),3),m=h=>{const b=P(h,0,1);return b<.5?4*b*b*b:1-Math.pow(-2*b+2,3)/2},r=h=>_(h),a={stageContainer:r("stageContainer"),obscuredVeil:r("obscuredVeil"),playbackBadge:r("playbackBadge"),scrubber:r("scrubber"),timeReadout:r("timeReadout"),btnPlayPause:r("btnPlayPause"),btnStepBack:r("btnStepBack"),btnStepFwd:r("btnStepFwd"),btnReplay:r("btnReplay"),btnEnd:r("btnEnd"),btnObscured:r("btnObscured"),telState:r("telState"),telRaf:r("telRaf"),telSpeed:r("telSpeed"),telVis:r("telVis"),telIo:r("telIo"),telObs:r("telObs"),skyEnergyGlow:r("sky-energy-glow"),topStatusBg:r("top-status-bg"),topLedL:r("top-led-l"),topLedR:r("top-led-r"),topTag:r("top-tag"),topBannerText:r("top-banner-text"),glamps:[0,1,2,3,4].map(h=>r("glamp-"+h)),glampGlows:[0,1,2,3,4].map(h=>r("glamp-glow-"+h)),sandboxModeBg:r("sandbox-mode-bg"),sandboxModeText:r("sandbox-mode-text"),row0Bg:r("row0-bg"),row0WinGlow:r("row0-win-glow"),row0IdxBox:r("row0-idx-box"),r0PipeCore:r("r0-pipe-core"),n00Bg:r("n00-bg"),n01Bg:r("n01-bg"),n02Bg:r("n02-bg"),r0SumBg:r("r0-sum-bg"),r0SumVal:r("r0-sum-val"),row1Bg:r("row1-bg"),row1WinGlow:r("row1-win-glow"),row1IdxBox:r("row1-idx-box"),r1PipeCore:r("r1-pipe-core"),n10Bg:r("n10-bg"),n11Bg:r("n11-bg"),n12Bg:r("n12-bg"),r1SumBg:r("r1-sum-bg"),r1SumVal:r("r1-sum-val"),relayKnife:r("relay-knife"),relayLed:r("relay-led"),stepLed:r("step-led"),stepTitle:r("step-title"),stepSub:r("step-sub"),busR0In:r("bus-r0-in"),busR1In:r("bus-r1-in"),cmpBg:r("cmp-bg"),cmpBeam:r("cmp-beam"),cmpR0Txt:r("cmp-r0-txt"),cmpR1Txt:r("cmp-r1-txt"),cmpVerdictText:r("cmp-verdict-text"),selBg:r("sel-bg"),termR0:r("term-r0"),termR1:r("term-r1"),selHalo:r("sel-halo"),selectorArm:r("selector-arm"),selCenterLed:r("sel-center-led"),selPlanText:r("sel-plan-text"),busCityMain:r("bus-city-main"),pubIoLine:r("pub-io-line"),pubLamp:r("pub-lamp"),pubLampHalo:r("pub-lamp-halo"),pubLampLabel:r("pub-lamp-label"),coreBayBg:r("core-bay-bg"),cwins:[0,1,2,3,4,5].map(h=>r("cwin-"+h)),coreLinkL:r("core-link-l"),coreLinkR:r("core-link-r"),cityCoreHalo:r("city-core-halo"),cityCoreRing:r("city-core-ring"),cityCoreOrb:r("city-core-orb"),coreOutVal:r("core-out-val"),stdoutDetail:r("stdout-detail"),acceptCardBg:r("accept-card-bg"),acceptHalo:r("accept-halo"),acceptLed:r("accept-led"),acceptTitle:r("accept-title"),acceptLine1:r("accept-line1"),acceptLine2:r("accept-line2"),flowR0:r("flow-r0"),flowR0Txt:r("flow-r0-txt"),flowR1:r("flow-r1"),flowR1Txt:r("flow-r1-txt"),gridBrake:r("grid-brake"),brakeSparks:r("brake-sparks"),compileLockOverlay:r("compile-lock-overlay"),compileBoltBar:r("compile-bolt-bar"),runtimeBrakeOverlay:r("runtime-brake-overlay"),hiddenSealShutter:r("hidden-seal-shutter"),sealedCountText:r("sealed-count-text"),benchRightNote:r("bench-right-note")},K=new Map;function C(h,b){h&&K.get(h)!==b&&(K.set(h,b),h.textContent=b)}const q=new Map;function d(h,b,T){if(!h)return;const lt=h.id+"|"+b;q.get(lt)!==T&&(q.set(lt,T),h.setAttribute(b,T))}const o={idle_fault:{duration:2.6,loop:!0},demo_guide:{duration:8.6,loop:!1},compile_error:{duration:1.15,loop:!1},runtime_error:{duration:3.1,loop:!1},public_mismatch_1:{duration:4,loop:!1},public_mismatch_2:{duration:4,loop:!1},hidden_fail:{duration:4.4,loop:!1},passed:{duration:5.6,loop:!1}};let s={passed:1,total:8};function n(h,b){const lt=(o[h]||o.demo_guide).duration,t=P(b,0,lt);let c=.05,f="#635943",k="#2c3a34",g="STANDBY",y="天穹浮空城中央能源调度网络 · 等待方案调度";const i=[0,0,0,0,0];let u="待检状态",v="#8ee6cd",R="#635943",O="#5b5441",z=0,S="#8b6938",F="#635943",Y="#7c633b",N="#7c633b",L="#7c633b",Q="#7c633b",D="0",E="#5b5441",I=0,j="#8b6938",ft="#635943",St="#7c633b",yt="#535c57",st="#7c633b",ct="#7c633b",nt="0",xt=-38,tt="#2c3a34",V="#2c3a34",X="能源调度沙盘待命",W="节点能源值原样保留不消耗 · 仅比较各行总和（平局选最早行）",p="#635943",et="#635943",dt="#635943",gt="#635943",mt=0,Z="R0:0",ht="R1:0",$="严格 > 更新 · 平局选最早",ut="#534a39",Bt=0,wt=0,it="#2c3a34",kt="#1d2b26",Ct="#1d2b26",at="选通方案: 待定",pt="#2a3832",Ft=G("haloGreen"),ot=0,bt="待检",U="#635943";const Pt=["#2a3832","#2a3832","#2a3832","#2a3832","#2a3832","#2a3832"];let Ut="#454f4a",Zt=0,Xt=0,Dt="#182420",Mt="#8b6938",Yt="--",zt="#f4edda",vt="输出: 待定 | 期望: 1 8",Tt="#635943",Rt="#2a3832",Nt=G("haloGreen"),Et=0,At="城市供电方案待检",Ot="期望: 行 1 · 总和 8",qt="允许不同正确算法 · 仅按结果验收",Gt=0,jt=162,Qt="1",$t=0,It=162,Wt="4",Jt=0,Vt=0,te=0,ee=0,Ht=-36,Kt=-286,ie="STAGE IV · 输出 1 8 · 城市供电恢复";if(h==="idle_fault"){const A=.5+.5*Math.sin(t/lt*Math.PI*2);g="STANDBY",y="天穹城双能源街区待调度 · 等待选出最大总和行恢复供电",f="#8a523e",k=A>.5?"#fb9873":"#5a3428",u="待检 · 未供电",v="#fb9873",R="#945640",xt=-35+Math.sin(t/lt*Math.PI*2)*2.4,tt=A>.5?"#fb9873":"#5a3428",pt="#4a332b",bt="待检",Tt="#7d5342",Rt="#fb9873",Nt=G("haloRust"),Et=.22+.24*A,At="供电方案未确认 · 城市待恢复",Ot="需按行求和并选出最大总和行",i[2]=1.15+.25*A}else if(h==="demo_guide"){u="教学示意 · 非实机追踪",v="#8ee6cd",R="#4c8a7a",g="DEMO GUIDE",f="#4c8a7a",k="#8ee6cd",y="教学示意 · 按行汇聚 1+2+3=6 与 4+0+4=8 → 选通第 1 行恢复供电（非实机追踪）";const A=w(x(.1,.55,t));if(xt=l(-38,34,A),tt=t>.4?"#8ee6cd":"#2c3a34",t<1.5){const B=w(x(.2,1.3,t));O="#8ee6cd",E="#edcc83",Y="#8ee6cd",N="#8ee6cd",L="#8ee6cd",St="#edcc83",yt="#9ea8a3",st="#edcc83",V="#8ee6cd",X="第一阶段 · 城市能源网络预热",W="Row 0 展示 [1, 2, 3]，Row 1 展示 [4, 0, 4]（按行 × 列排布）",i[0]=B}else if(t<2.9){O="#8ee6cd",F="#8ee6cd",Q="#8ee6cd",i[0]=1,i[1]=1;const B=x(1.5,2.75,t);Gt=B>.02&&B<.96?1:0,jt=l(162,518,m(B)),B<.35?(Y="#b9f6a1",Qt="1",D="1"):B<.68?(N="#b9f6a1",Qt="3",D="3"):(L="#b9f6a1",Qt="6",D="6"),Z="R0:"+D,V="#8ee6cd",X="第二阶段 (行 0) · 能源从左至右汇聚",W="Row 0: 1 + 2 + 3 = 6（各街区节点数值原样保留，不被消耗）"}else if(t<4.3){D="6",F="#5c9e8d",E="#b9f6a1",ft="#b9f6a1",ct="#b9f6a1",i[0]=1,i[1]=1,i[2]=1;const B=x(2.9,4.15,t);$t=B>.02&&B<.96?1:0,It=l(162,518,m(B)),B<.35?(St="#b9f6a1",Wt="4",nt="4"):B<.68?(yt="#edcc83",Wt="4",nt="4"):(st="#b9f6a1",Wt="8",nt="8"),Z="R0:6",ht="R1:"+nt,V="#b9f6a1",X="第二阶段 (行 1) · 能源从左至右汇聚",W="Row 1: 4 + 0 + 4 = 8（零节点正常参与求和，原值不消耗）"}else if(t<6.3){D="6",nt="8",F="#5c9e8d",ft="#b9f6a1",p="#8ee6cd",et="#b9f6a1",Z="R0:6",ht="R1:8",i[0]=1,i[1]=1,i[2]=1,i[3]=1;const B=w(x(4.35,5.15,t)),H=m(x(5.1,6,t));gt="#edcc83",mt=l(0,14,B),$=B>.45?"8 > 6 → 选中 ROW 1！":"正在比较 R0(6) 与 R1(8)...",ut="#b9f6a1",wt=l(-20,20,H),Ct=H>.65?"#2b5239":"#1d2b26",Bt=.55*H,it=H>.65?"#b9f6a1":"#edcc83",at=H>.65?"选通方案: ROW 1 (8)":"正在切入供电总线...",V="#edcc83",X="第三阶段 · 中央能源方案比较",W="比较 6 与 8，选通下标 1（总和 8）；若平局则保留最早行"}else{D="6",nt="8",F="#4f6e66",ft="#b9f6a1",p="#536962",et="#b9f6a1",dt="#b9f6a1",Z="R0:6",ht="R1:8",mt=14,gt="#b9f6a1",$="获选: 行 1 · 总和 8 ✓",ut="#b9f6a1",wt=20,Ct="#2e5c3e",Bt=.72,it="#b9f6a1",at="已锁定: ROW 1 · SUM 8";const B=w(x(6.3,6.7,t));E="#b9f6a1",j="#b9f6a1",ct="#b9f6a1",I=.55*B,St="#b9f6a1",yt="#8ee6cd",st="#b9f6a1";const H=w(x(6.65,8.2,t));U="#b9f6a1",Ut=H>.25?"#b9f6a1":"#454f4a",Zt=.85*H,Xt=l(0,180,H),Dt="#295e42",Mt="#b9f6a1",Yt="1 8",zt="#b9f6a1",vt="输出: 1 8  |  期望: 1 8 (一致)",c=l(.06,.44,H);for(let J=0;J<6;J++)t>=6.85+J*.16&&(Pt[J]=J%2===0?"#edcc83":"#b9f6a1");for(let J=0;J<5;J++)i[J]=w(x(6.6+J*.14,7+J*.14,t));pt="#b9f6a1",ot=.72*H,bt="样例一致",Tt="#b9f6a1",Rt="#b9f6a1",Et=.72*H,At="教学演示完成 · 城市供电恢复",Ot="stdout: 1 8 · 教学示意，非实机轨迹",V="#b9f6a1",X="第四阶段 · 获选街区供电管路逐级点亮",W="第 1 行（总和 8）并入城市调度核心，天穹城恢复供电"}}else if(h==="compile_error"){const A=w(x(0,.55,t));g="COMPILE ERR",y="编译失败 · 能源调度网络冷态锁止，未通电运行",f="#fb9873",k="#fb9873",u="冷态锁止 · 拒绝通电",v="#fb9873",R="#fb9873",xt=-38,tt="#fb9873",ee=P(x(.05,.32,t),0,1),Ht=l(-36,0,A),pt="#fb9873",Ft=G("haloRust"),ot=.45*A,bt="未运行",Tt="#fb9873",Rt="#fb9873",Nt=G("haloRust"),Et=.5*A,At="编译拒签 · 请先修复语法错误",Ot="1.15s 冷态锁定 · 未启动能源调度"}else if(h==="runtime_error"){g="RUNTIME ERR",y="运行中断 · 能源调度选通机构中途抱闸（未归因具体源码错误）",f="#fb9873",k="#fb9873",u="机械抱闸 · 中途中断",v="#fb9873",R="#fb9873";const A=w(x(.1,1.35,t));if(xt=l(-38,22,w(x(.1,.45,t))),tt=t<1.35?"#edcc83":"#fb9873",D=t>.8?"6":"0",F="#8ee6cd",wt=l(-20,2,A),t>=1.35){const B=t-1.35;wt=2+Math.exp(-B*7)*Math.sin(B*42)*5,Jt=1,Vt=B<.45?P(1-B/.45,0,1):0,te=w(x(1.5,1.95,t)),pt="#fb9873",Ft=G("haloRust"),ot=.55,bt="中断",Yt="ERR",zt="#fb9873",vt="输出: 中断 | 期望: 1 8",Tt="#fb9873",Rt="#fb9873",Nt=G("haloRust"),Et=.55,At="运行失败 · 调度机构抱闸刹停",Ot="未定位具体原因，请检查行列循环与边界"}}else if(h==="public_mismatch_1"||h==="public_mismatch_2"){const A=h==="public_mismatch_1",B=A?"0 8":"1 6";g=A?"MISMATCH A":"MISMATCH B",y=A?'公开差异（离线模拟）· 实际输出 "0 8" ≠ 期望 "1 8"（行号不一致）':'公开差异（离线模拟）· 实际输出 "1 6" ≠ 期望 "1 8"（行总和不一致）',f="#fb9873",k="#fb9873",u="公开差异 · 离线模拟",v="#fb9873",R="#fb9873",xt=28,tt="#fb9873",D="6",nt="8",Z="R0:6",ht="R1:8";const H=w(x(.4,1.85,t));wt=A?l(0,-20,H):l(0,20,H),t>=1.65&&(dt="#fb9873",ut="#fb9873",it="#fb9873",at="模拟输出: "+B,U="#fb9873",Mt="#fb9873",Yt=B,zt="#fb9873",vt="实际: "+B+"  |  期望: 1 8",A?(O="#fb9873",kt="#4f251b"):(E="#fb9873",Ct="#4f251b"),pt="#fb9873",Ft=G("haloRust"),ot=.62,bt="不匹配",Tt="#fb9873",Rt="#fb9873",Nt=G("haloRust"),Et=.62,At=A?"行号差异 · 实际 0 8 ≠ 期望 1 8":"总和差异 · 实际 1 6 ≠ 期望 1 8",Ot="离线模拟差异 · 未推断具体算法错误",qt="请核对 0 起步下标与各行累加总和")}else if(h==="hidden_fail"){g="HIDDEN FAIL",y="公开首例通过 · 隐藏测例未全部通过（密封隔板已降下）",f="#edcc83",k="#edcc83",u="隐藏测例 · 密封告警",v="#edcc83",R="#9d7948",ie="STAGE IV · 隐藏测例区已完全密封",D="6",nt="8",E="#b9f6a1",ft="#b9f6a1",et="#b9f6a1",Z="R0:6",ht="R1:8",mt=14,wt=20,Ct="#2b5239",it="#b9f6a1",at="public-01: ROW 1 (8)",xt=30,tt="#b9f6a1",V="#b9f6a1",X="公开首例 public-01 输出 1 8 通过",W="隐藏测例区已由密封隔板完全遮蔽",pt="#b9f6a1",Ft=G("haloGreen"),ot=.74,bt="已通过",i[0]=1,i[1]=1;const A=w(x(1.4,2.35,t));Kt=l(-286,0,A)}else if(h==="passed"){g="PASSED",y="验收通过 · 全部测例一致，天穹浮空城中央能源调度网络全面恢复供电",f="#b9f6a1",k="#b9f6a1",u="正式验收通过",v="#b9f6a1",R="#b9f6a1";const A=w(x(.1,1.3,t)),B=w(x(1.2,2.3,t)),H=w(x(2.3,4.6,t));xt=l(-38,36,w(x(.05,.45,t))),tt="#b9f6a1",F="#5c9e8d",ft="#b9f6a1",D=A>.35?"6":"0",nt=A>.55?"8":"0",Z="R0:"+D,ht="R1:"+nt,mt=l(0,14,B),gt="#b9f6a1",$="全测例验收通过 ✓",p="#5c9e8d",et="#b9f6a1",dt=B>.5?"#b9f6a1":"#635943",ut="#b9f6a1",wt=l(-16,20,B),Ct="#2e5c3e",Bt=.78*B,it="#b9f6a1",at="已选通: ROW 1 · SUM 8";const J=w(x(2.1,2.5,t));E="#b9f6a1",j="#b9f6a1",ct="#b9f6a1",I=.62*J,St="#b9f6a1",yt="#8ee6cd",st="#b9f6a1",U="#b9f6a1",Ut=H>.15?"#b9f6a1":"#454f4a",Zt=.92*H,Xt=l(0,270,H),Dt="#2d6b4a",Mt="#b9f6a1",Yt=B>.7?"1 8":"--",zt="#b9f6a1",vt="输出: 1 8  |  8 / 8 全部通过",c=l(.06,.52,H);for(let Lt=0;Lt<6;Lt++)t>=2.6+Lt*.18&&(Pt[Lt]=Lt%2===0?"#edcc83":"#b9f6a1");for(let Lt=0;Lt<5;Lt++)i[Lt]=w(x(2.5+Lt*.16,2.95+Lt*.16,t));pt="#b9f6a1",ot=.85*H,bt="已通过",Tt="#b9f6a1",Rt="#b9f6a1",Et=.85*H,At="能源调度实验通过 · 城市全面供电",Ot="8 / 8 全部通过（含平局 / 全0 / 单行）",qt="stdout: 1 8 · 调度核心稳定运行",V="#b9f6a1",X="正式验收通过 · 天穹城供电恢复",W="第 1 能源街区并入主网，城市调度系统稳定运行"}d(a.skyEnergyGlow,"opacity",c.toFixed(3)),d(a.topStatusBg,"stroke",f),d(a.topLedL,"fill",k),d(a.topLedR,"fill",k),C(a.topTag,g),C(a.topBannerText,y);for(let A=0;A<5;A++){const B=i[A];B>1.05?(d(a.glamps[A],"fill","#fb9873"),d(a.glampGlows[A],"fill",G("haloRust")),d(a.glampGlows[A],"opacity",P((B-1)*.9,0,.5).toFixed(3))):B>.05?(d(a.glamps[A],"fill","#b9f6a1"),d(a.glampGlows[A],"fill",G("haloGreen")),d(a.glampGlows[A],"opacity",(B*.64).toFixed(3))):(d(a.glamps[A],"fill","#2c3a34"),d(a.glampGlows[A],"opacity","0"))}d(a.sandboxModeBg,"stroke",R),d(a.sandboxModeText,"fill",v),C(a.sandboxModeText,u),d(a.row0Bg,"stroke",O),d(a.row0WinGlow,"opacity",z.toFixed(3)),d(a.row0IdxBox,"stroke",S),d(a.r0PipeCore,"stroke",F),d(a.n00Bg,"stroke",Y),d(a.n01Bg,"stroke",N),d(a.n02Bg,"stroke",L),d(a.r0SumBg,"stroke",Q),C(a.r0SumVal,D),d(a.row1Bg,"stroke",E),d(a.row1WinGlow,"opacity",I.toFixed(3)),d(a.row1IdxBox,"stroke",j),d(a.r1PipeCore,"stroke",ft),d(a.n10Bg,"stroke",St),d(a.n11Bg,"stroke",yt),d(a.n12Bg,"stroke",st),d(a.r1SumBg,"stroke",ct),C(a.r1SumVal,nt),d(a.relayKnife,"transform","rotate("+xt.toFixed(2)+")"),d(a.relayLed,"fill",tt),d(a.stepLed,"fill",V),C(a.stepTitle,X),C(a.stepSub,W),d(a.busR0In,"stroke",p),d(a.busR1In,"stroke",et),d(a.busCityMain,"stroke",dt),d(a.cmpBg,"stroke",gt),d(a.cmpBeam,"transform","rotate("+mt.toFixed(2)+")"),C(a.cmpR0Txt,Z),C(a.cmpR1Txt,ht),C(a.cmpVerdictText,$),d(a.selBg,"stroke",ut),d(a.termR0,"fill",kt),d(a.termR1,"fill",Ct),d(a.selHalo,"opacity",Bt.toFixed(3)),d(a.selectorArm,"transform","rotate("+wt.toFixed(2)+")"),d(a.selCenterLed,"fill",it),C(a.selPlanText,at),d(a.pubLamp,"fill",pt),d(a.pubLampHalo,"fill",Ft),d(a.pubLampHalo,"opacity",ot.toFixed(3)),C(a.pubLampLabel,bt),d(a.coreBayBg,"stroke",U);for(let A=0;A<6;A++)d(a.cwins[A],"fill",Pt[A]);d(a.coreLinkL,"stroke",Ut),d(a.coreLinkR,"stroke",Ut),d(a.cityCoreHalo,"opacity",Zt.toFixed(3)),d(a.cityCoreRing,"transform","rotate("+Xt.toFixed(2)+")"),d(a.cityCoreOrb,"fill",Dt),d(a.cityCoreOrb,"stroke",Mt),d(a.coreOutVal,"fill",zt),C(a.coreOutVal,Yt),C(a.stdoutDetail,vt),d(a.acceptCardBg,"stroke",Tt),d(a.acceptLed,"fill",Rt),d(a.acceptHalo,"fill",Nt),d(a.acceptHalo,"opacity",Et.toFixed(3)),C(a.acceptTitle,At),C(a.acceptLine1,Ot),C(a.acceptLine2,qt),d(a.flowR0,"opacity",Gt.toFixed(3)),d(a.flowR0,"transform","translate("+jt.toFixed(2)+",186)"),C(a.flowR0Txt,Qt),d(a.flowR1,"opacity",$t.toFixed(3)),d(a.flowR1,"transform","translate("+It.toFixed(2)+",308)"),C(a.flowR1Txt,Wt),d(a.gridBrake,"opacity",Jt.toFixed(3)),d(a.brakeSparks,"opacity",Vt.toFixed(3)),d(a.runtimeBrakeOverlay,"opacity",te.toFixed(3)),d(a.compileLockOverlay,"opacity",ee.toFixed(3)),d(a.compileBoltBar,"transform","translate(0,"+Ht.toFixed(2)+")"),d(a.hiddenSealShutter,"transform","translate(0,"+Kt.toFixed(2)+")"),C(a.sealedCountText,String(s.passed)+" / "+String(s.total)),C(a.benchRightNote,ie)}function e(h){return h==="sample_pass"||h==="clear"?"passed":o[h]?h:"idle_fault"}return{duration(h){const b=e(h);return o[b]?.duration??2.6},draw(h,b,T){const lt=e(T.state);if(s={levelId:"E-A9-02",passed:T.passed??1,total:T.total??8},n(lt,h),(lt==="public_mismatch_1"||lt==="public_mismatch_2")&&T.publicOutput){const t=(T.publicOutput.actual||"").trim()||"（空）";C(a.topBannerText,"公开样例实测差异 · 期望 1 8，实际输出 "+t)}}}}function we({get:_,paint:G}){var P={idle_fault:{duration:4,loop:!0,label:"城市核心休眠 · 待修复"},demo_guide:{duration:11,loop:!1,label:"教学示意 · 公开样例演示"},compile_error:{duration:1.15,loop:!1,label:"编译冷态拒签 · 核心锁定"},runtime_error:{duration:3.2,loop:!1,label:"运行异常 · 控制机构抱闸"},public_mismatch_1:{duration:5.2,loop:!1,label:"公开输出差异 · 查询不符示意"},public_mismatch_2:{duration:5.6,loop:!1,label:"公开输出差异 · 库存不足处理示意"},hidden_fail:{duration:4.8,loop:!1,label:"隐藏验收未通过 · 验收区密封"},boss_clear:{duration:14.5,loop:!1,label:"最终章三幕 · 代码城市创世"}};function l(c,f,k){return c<f?f:c>k?k:c}function x(c,f,k){return c+(f-c)*k}function w(c,f,k){var g=l((k-c)/(f-c),0,1);return g*g*(3-2*g)}function m(c){var f=l(c,0,1);return 1-Math.pow(1-f,3)}function r(c){var f=l(c,0,1);return f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2}function a(c,f){for(var k=l(f,0,1),g=0,y=[],i=0;i<c.length-1;i++){var u=c[i+1][0]-c[i][0],v=c[i+1][1]-c[i][1],R=Math.sqrt(u*u+v*v);y.push(R),g+=R}for(var O=k*g,z=0,S=0;S<y.length;S++){if(z+y[S]>=O||S===y.length-1){var F=y[S]>0?(O-z)/y[S]:0;return[x(c[S][0],c[S+1][0],F),x(c[S][1],c[S+1][1],F)]}z+=y[S]}return c[c.length-1]}var K=[[510,156],[354,156],[354,196]],C=[[404,296],[404,312],[462,312]],q=[[428,214],[468,214],[468,140],[842,140],[842,80],[912,80]],d=new Map;function o(c){return _(c)}function s(c,f,k){if(c){var g=String(k),y=f,i=d.get(c);i||(i=Object.create(null),d.set(c,i)),i[y]!==g&&(c.setAttribute(f,g),i[y]=g)}}function n(c,f){if(c){var k=String(f),g=d.get(c);g||(g=Object.create(null),d.set(c,g)),g.__text!==k&&(c.textContent=k,g.__text=k)}}var e={stage:o("boss-stage"),stageFrame:o("stage-frame"),obscuredCurtain:o("obscured-curtain"),skyAurora:o("sky-aurora"),cloudsFar:o("clouds-far"),cloudsNear:o("clouds-near"),farLightsL:o("far-city-lights-l"),farLightsR:o("far-city-lights-r"),ships:[o("ship-1"),o("ship-2"),o("ship-3"),o("ship-4"),o("ship-5")],wingLeft:o("wing-left"),wingRight:o("wing-right"),wingVaneL:o("wing-vane-l"),wingVaneR:o("wing-vane-r"),subGlowL:o("sub-glow-l"),subGlowR:o("sub-glow-r"),thrusterL:o("thruster-flame-l"),thrusterR:o("thruster-flame-r"),thrusterC:o("thruster-flame-c"),coreSpine:o("core-spine-beam"),coreGlow:o("core-ambient-glow"),coreRingO:o("core-ring-outer"),coreRingM:o("core-ring-mid"),coreRingI:o("core-ring-inner"),coreOrb:o("core-orb"),coreOrbCenter:o("core-orb-center"),energyOrb:o("dist-energy-orb"),energyFlywheel:o("energy-flywheel"),energyLights:o("dist-energy-lights"),obsTelescope:o("obs-telescope"),obsScanBeam:o("obs-scan-beam"),obsLights:o("dist-obs-lights"),memCells:o("mem-cells"),workshopGear:o("workshop-gear"),workshopLights:o("dist-workshop-lights"),archivesLights:o("dist-archives-lights"),commsBeacon:o("comms-beacon"),commsWaves:[o("comms-wave-1"),o("comms-wave-2"),o("comms-wave-3")],fleetLights:o("dist-fleet-lights"),viaductRail:o("viaduct-energy-rail"),trams:[o("tram-1"),o("tram-2"),o("tram-3")],pipeIn:[o("pipe-flow-in-0"),o("pipe-flow-in-1"),o("pipe-flow-in-2")],pipeOut:[o("pipe-flow-out-0"),o("pipe-flow-out-1"),o("pipe-flow-out-2")],queryBusLine:o("query-bus-line"),queryBusPulse:o("query-bus-pulse"),podIn0:o("pod-in-0"),podIn0Lbl:o("pod-in-0-lbl"),podOut0:o("pod-out-0"),podOut0Lbl:o("pod-out-0-lbl"),queryProbe:o("query-probe-dot"),cmdTower:o("layer-command-tower"),cmdSpireBeacon:o("cmd-spire-beacon"),cmdSpireHalo:o("cmd-spire-halo"),sprocketL:o("tape-sprocket-l"),sprocketR:o("tape-sprocket-r"),cmdTapeText:o("cmd-tape-text"),cmdTapeSub:o("cmd-tape-sub"),cmdStatusLine:o("cmd-status-line"),cmdLever:o("cmd-lever"),coreLockL:o("core-lock-left"),coreLockR:o("core-lock-right"),lamps:{ADD:{box:o("lamp-ADD"),txt:o("lamp-ADD-txt")},TAKE:{box:o("lamp-TAKE"),txt:o("lamp-TAKE-txt")},QUERY:{box:o("lamp-QUERY"),txt:o("lamp-QUERY-txt")},END:{box:o("lamp-END"),txt:o("lamp-END-txt")}},towers:[0,1,2].map(function(c){return{invNum:o("inv-num-"+c),counterBox:o("counter-box-"+c),gaugeBar:o("gauge-bar-"+c),valveIn:o("valve-in-"+c),valveOut:o("valve-out-"+c),gate:o("gate-"+c),gateLbl:o("gate-lbl-"+c),clasp:o("tower-clasp-"+c),lockFlash:o("tower-lock-flash-"+c)}}),hudStateTitle:o("hud-state-title"),hudStateNote:o("hud-state-note"),stdoutLed:o("stdout-led"),stdoutModeTag:o("stdout-mode-tag"),stdoutLines:[o("stdout-l0"),o("stdout-l1"),o("stdout-l2"),o("stdout-l3")],stdoutFooter:o("stdout-footer"),broadcastTag:o("broadcast-tag"),broadcastText:o("broadcast-text"),ovCompile:o("overlay-compile-reject"),ovRuntime:o("overlay-runtime-brake"),ovHidden:o("overlay-hidden-seal"),hiddenVaultDoor:o("hidden-vault-door"),hiddenScoreText:o("hidden-score-text"),hiddenSealSub:o("hidden-seal-sub"),ovBossPlaque:o("overlay-boss-plaque"),plaquePreviewStamp:o("plaque-preview-stamp"),previewBannerText:o("preview-banner-text")};function h(c,f){for(var k=["ADD","TAKE","QUERY","END"],g=0;g<k.length;g++){var y=k[g],i=y===c,u=e.lamps[y].box,v=e.lamps[y].txt;if(i){var R=f?"#fb9873":y==="ADD"?"#b9f6a1":y==="TAKE"?"#edcc83":y==="QUERY"?"#8ee6cd":"#f4edda";s(u,"fill",f?"#35211c":"#25382f"),s(u,"stroke",R),s(v,"fill",R)}else s(u,"fill","#182220"),s(u,"stroke","#635943"),s(v,"fill","#8a9186")}}function b(c,f,k,g){var y=e.towers[c],i=l(k,0,10),u=i/10*58,v=98-u;n(y.invNum,String(f)),s(y.gaugeBar,"y",v.toFixed(2)),s(y.gaugeBar,"height",u.toFixed(2)),s(y.counterBox,"stroke",g.highlight?"#b9f6a1":g.warn?"#fb9873":"#9d7948"),s(y.valveIn,"transform","translate(10, 38) rotate("+(g.valveInDeg||0).toFixed(1)+")"),s(y.valveOut,"transform","translate(92, 96) rotate("+(g.valveOutDeg||0).toFixed(1)+")");var R=l(g.gateOpen||0,0,1),O=x(30,6,R);s(y.gate,"width",O.toFixed(1)),s(y.gate,"fill",g.gateLockedAlert?"#7a3e31":R>.2?"#3a5948":"#635943"),s(y.gate,"stroke",g.gateLockedAlert?"#fb9873":"#edcc83"),n(y.gateLbl,g.gateLockedAlert?"锁定":R>.35?"开":"闸门"),s(y.gateLbl,"fill",g.gateLockedAlert?"#fb9873":"#f4edda"),y.lockFlash&&s(y.lockFlash,"opacity",(g.lockFlashOpacity||0).toFixed(2));var z=l(g.claspOpen||0,0,1);s(y.clasp,"transform","translate(50, "+(108+z*9).toFixed(1)+") scale("+(1-z*.28).toFixed(2)+", 1)"),s(y.clasp,"opacity",(1-z*.88).toFixed(2))}function T(c,f,k,g){for(var y=0;y<4;y++){var i=c[y];i?typeof i=="string"?(n(e.stdoutLines[y],i),s(e.stdoutLines[y],"fill","#b9f6a1")):(n(e.stdoutLines[y],i.text),s(e.stdoutLines[y],"fill",i.color||"#b9f6a1")):n(e.stdoutLines[y],"")}n(e.stdoutFooter,f||""),n(e.stdoutModeTag,k||"与库存分离"),s(e.stdoutLed,"fill",g||"#8ee6cd")}function lt(c,f,k){var g=P[c]||P.demo_guide,y=g.duration,i=l(f,0,y),u=k||{},v=u.verifiedClear===!0,R=i*6%120-40,O=i*11%140-50;s(e.cloudsFar,"transform","translate("+R.toFixed(1)+", 0)"),s(e.cloudsNear,"transform","translate("+(-O).toFixed(1)+", 0)"),s(e.cmdTower,"transform","translate(0, 0)"),s(e.podIn0,"opacity","0"),s(e.podOut0,"opacity","0"),s(e.queryProbe,"opacity","0"),s(e.queryBusPulse,"opacity","0"),s(e.ovCompile,"opacity","0"),s(e.ovRuntime,"opacity","0"),s(e.ovHidden,"opacity","0"),s(e.ovBossPlaque,"opacity","0"),s(e.plaquePreviewStamp,"opacity",v?"0":"1"),n(e.previewBannerText,v?"正式通关验收已确认 · C GENESIS 工程师路线完成":"离线原稿预览 · 演示演出（非正式判题通关）");var z=.22,S=.25,F=.24,Y=i*14,N="#8ee6cd",L=0,Q=.16,D=.2,E=0,I={energy:.22,logistics:.2,obs:.2,workshop:.2,comms:.22,memory:.22,fleet:.22,archives:.2},j=0,ft=0,St=0,yt=-32,st=0,ct=[.22,.18,.18],nt=[.18,.16,.16],xt=-i*26,tt=0,V=0,X="#edcc83",W=.25,p=[{inv:0,gauge:0,valveInDeg:0,valveOutDeg:0,gateOpen:0,claspOpen:0,highlight:!1,warn:!1,gateLockedAlert:!1,lockFlashOpacity:0},{inv:0,gauge:0,valveInDeg:0,valveOutDeg:0,gateOpen:0,claspOpen:0,highlight:!1,warn:!1,gateLockedAlert:!1,lockFlashOpacity:0},{inv:0,gauge:0,valveInDeg:0,valveOutDeg:0,gateOpen:0,claspOpen:0,highlight:!1,warn:!1,gateLockedAlert:!1,lockFlashOpacity:0}];if(c==="idle_fault"){var et=.5+.5*Math.sin(i*Math.PI*1.5);z=.1,S=.12+.08*et,F=.1,Y=12,N="#9d7948",X="#fb9873",W=.15+.35*et,h(null,!1),n(e.hudStateTitle,"城市核心休眠 · 待修复"),n(e.hudStateNote,"资源管理装置锁定 · 等待工程师接入"),n(e.cmdTapeText,"STANDBY"),n(e.cmdTapeSub,"核心休眠 · 三塔库存归零"),n(e.cmdStatusLine,"资源控制塔处于待机锁定状态"),T([{text:"(休眠无输出)",color:"#8a9186"}],"资源库存：0 / 0 / 0","核心休眠","#9d7948"),n(e.broadcastTag,"休眠待修"),n(e.broadcastText,"城市核心休眠，资源管理装置待修复。")}else if(c==="demo_guide")if(z=.28,S=.36,F=.35,Y=i*24,E=1,p[0].claspOpen=1,p[1].claspOpen=1,p[2].claspOpen=1,I.energy=.45,I.logistics=.45,I.memory=.45,j=24,n(e.hudStateTitle,"教学示意 · 公开样例演示"),n(e.hudStateNote,"教学示意轨迹 · 非玩家程序实测记录"),n(e.broadcastTag,"教学示意"),i<1)h(null,!1),n(e.cmdTapeText,"INIT 0 0 0"),n(e.cmdTapeSub,"教学示意 · 初始化三类资源库存"),n(e.cmdStatusLine,"初始库存：资源0=0，资源1=0，资源2=0"),T([{text:"(尚无标准输出)",color:"#8a9186"}],"区分：库存变化 ≠ 标准输出","教学示意","#8ee6cd"),n(e.broadcastText,"教学示意：初始存在 3 类资源（0/1/2），库存全部为 0。");else if(i<2.8){var dt=(i-1)/1.8;if(V=(i-1)*140,tt=-22*m(Math.min(1,dt*3)),h("ADD",!1),n(e.cmdTapeText,"ADD 0 5"),n(e.cmdTapeSub,"教学示意 [1/6] · 向资源0增加5"),n(e.cmdStatusLine,"资源舱经黄铜管网输入资源0（无输出）"),ct[0]=.92,dt<.55){var gt=a(K,r(dt/.55));s(e.podIn0,"transform","translate("+gt[0].toFixed(1)+", "+gt[1].toFixed(1)+")"),s(e.podIn0,"opacity","1"),n(e.podIn0Lbl,"+5")}var mt=w(.42,.88,dt);p[0].valveInDeg=dt*360,p[0].gauge=x(0,5,mt),p[0].inv=mt>.55?5:0,p[0].highlight=mt>.45,T([{text:"(无标准输出)",color:"#8a9186"}],"ADD 仅改变库存，不产生标准输出","静默通道","#b9f6a1"),n(e.broadcastText,"教学示意 [1/6]：ADD 0 5 — 资源0库存 0→5，标准输出保持为空。")}else if(i<4.6){var Z=(i-2.8)/1.8;V=(i-1)*140,tt=22*m(Math.min(1,Z*3)),h("TAKE",!1),n(e.cmdTapeText,"TAKE 0 2"),n(e.cmdTapeSub,"教学示意 [2/6] · 库存充足，提取2"),n(e.cmdStatusLine,"提取闸门开启，资源0扣除2（无输出）"),nt[0]=.92;var ht=w(.15,.58,Z);if(p[0].gauge=x(5,3,ht),p[0].inv=ht>.52?3:5,p[0].gateOpen=Math.sin(l(Z,0,1)*Math.PI),p[0].valveOutDeg=Z*360,p[0].highlight=ht>.4,Z>.38){var $=a(C,r((Z-.38)/.58));s(e.podOut0,"transform","translate("+$[0].toFixed(1)+", "+$[1].toFixed(1)+")"),s(e.podOut0,"opacity",Z<.96?"1":"0"),n(e.podOut0Lbl,"-2")}T([{text:"(无标准输出)",color:"#8a9186"}],"成功的 TAKE 仅扣减库存，不产生标准输出","静默通道","#edcc83"),n(e.broadcastText,"教学示意 [2/6]：TAKE 0 2 — 库存充足(5≥2)，库存 5→3，无标准输出。")}else if(i<6.2){var ut=(i-4.6)/1.6;V=(i-1)*140,tt=0,h("QUERY",!1),n(e.cmdTapeText,"QUERY 0"),n(e.cmdTapeSub,"教学示意 [3/6] · 查询资源0库存"),n(e.cmdStatusLine,"读取库存 3 → 送入标准输出（库存不变）"),p[0].inv=3,p[0].gauge=3,p[0].highlight=ut<.7;var Bt=a(q,r(Math.min(1,ut/.62)));s(e.queryProbe,"transform","translate("+Bt[0].toFixed(1)+", "+Bt[1].toFixed(1)+")"),s(e.queryProbe,"opacity",ut<.68?"1":"0"),s(e.queryBusPulse,"opacity","0.85"),s(e.queryBusPulse,"stroke-dashoffset",(xt*1.6).toFixed(1));var wt=ut>=.56;T(wt?[{text:"> 3",color:"#b9f6a1"}]:[{text:"(读取中...)",color:"#8ee6cd"}],"QUERY 仅输出当前库存，不改变库存","输出 1 行","#8ee6cd"),n(e.broadcastText,"教学示意 [3/6]：QUERY 0 — 输出当前库存 3，三座储备塔库存保持 3、0、0。")}else if(i<8.2){var it=(i-6.2)/2;if(V=(i-1)*140,tt=22*(1-w(.65,.95,it)),h("TAKE",!0),n(e.cmdTapeText,"TAKE 0 9"),n(e.cmdTapeSub,"教学示意 [4/6] · 库存不足(3<9)"),n(e.cmdStatusLine,"提取闸门保持锁定 · 库存不变 · 输出 NO"),p[0].inv=3,p[0].gauge=3,p[0].gateOpen=0,p[0].gateLockedAlert=!0,p[0].lockFlashOpacity=.45+.55*Math.abs(Math.sin(it*Math.PI*3)),it>.25&&it<.72){var kt=a(q,r((it-.25)/.45));s(e.queryProbe,"transform","translate("+kt[0].toFixed(1)+", "+kt[1].toFixed(1)+")"),s(e.queryProbe,"opacity","1")}var Ct=it>=.55;T(Ct?[{text:"> 3",color:"#b9f6a1"},{text:"> NO   [正常协议]",color:"#edcc83"}]:[{text:"> 3",color:"#b9f6a1"}],"库存不足输出 NO 属正确行为，非运行错误","输出 2 行","#edcc83"),n(e.broadcastText,"教学示意 [4/6]：TAKE 0 9 — 库存不足，闸门锁定且库存仍为 3，标准输出 NO。")}else if(i<9.8){var at=(i-8.2)/1.6;V=(i-1)*140,tt=0,h("QUERY",!1),n(e.cmdTapeText,"QUERY 0"),n(e.cmdTapeSub,"教学示意 [5/6] · 复核资源0库存"),n(e.cmdStatusLine,"复核结果仍为 3 → 再次输出 3"),p[0].inv=3,p[0].gauge=3,p[0].highlight=at<.7;var pt=a(q,r(Math.min(1,at/.6)));s(e.queryProbe,"transform","translate("+pt[0].toFixed(1)+", "+pt[1].toFixed(1)+")"),s(e.queryProbe,"opacity",at<.65?"1":"0"),s(e.queryBusPulse,"opacity","0.85"),s(e.queryBusPulse,"stroke-dashoffset",(xt*1.6).toFixed(1));var Ft=at>=.54;T(Ft?[{text:"> 3",color:"#b9f6a1"},{text:"> NO",color:"#edcc83"},{text:"> 3",color:"#b9f6a1"}]:[{text:"> 3",color:"#b9f6a1"},{text:"> NO",color:"#edcc83"}],"库存未被不足请求破坏，仍准确为 3","输出 3 行","#8ee6cd"),n(e.broadcastText,"教学示意 [5/6]：QUERY 0 — 再次读取资源0，标准输出 3。")}else V=(9.8-1)*140,tt=0,h("END",!1),n(e.cmdTapeText,"END"),n(e.cmdTapeSub,"教学示意 [6/6] · 指令处理结束"),n(e.cmdStatusLine,"序列完结 · 无额外输出 · 最终库存 3/0/0"),p[0].inv=3,p[0].gauge=3,T([{text:"> 3",color:"#b9f6a1"},{text:"> NO",color:"#edcc83"},{text:"> 3",color:"#b9f6a1"},{text:"— EOF (无额外输出) —",color:"#8ee6cd"}],"公开样例最终输出：3、NO、3","教学完成","#b9f6a1"),n(e.broadcastText,"教学示意 [6/6]：END — 指令处理结束，不产生额外输出。");else if(c==="compile_error"){z=.08,S=.1,F=.08,Y=0,N="#635943",X="#fb9873",W=.55,E=0;var ot=i>.25&&i<.72?Math.sin((i-.25)*44)*(1-(i-.25)/.47)*3.2:0;s(e.cmdTower,"transform","translate("+ot.toFixed(2)+", 0)");var bt=w(.28,.56,i);s(e.ovCompile,"opacity",bt.toFixed(2)),h(null,!0),n(e.hudStateTitle,"编译冷态拒签 · 核心锁定"),n(e.hudStateNote,"约 1.15 秒冷态拒签 · 未进入执行态"),n(e.cmdTapeText,"LOCKED"),n(e.cmdTapeSub,"未通过编译检验 · 拒绝通电"),n(e.cmdStatusLine,"控制核心保持冷态机械锁定"),T([{text:"(冷态拒签 · 无运行输出)",color:"#fb9873"}],"请先修复源码编译问题后再启动城市核心","冷态锁定","#fb9873"),n(e.broadcastTag,"编译拒签"),n(e.broadcastText,"冷态拒签：程序未通过编译检查，城市控制核心保持锁定。")}else if(c==="runtime_error"){z=.14,S=i<1.15?.3:.14,F=i<1.15?.28:.1,Y=i<1.15?i*32:1.15*32,N=i<1.15?"#edcc83":"#fb9873",X="#fb9873",W=.65,E=i<1.15?.55:.15;var U=i>=1.15;V=U?1.15*180:i*180,tt=U?14:-14*Math.sin(i*5);var Pt=i>=1.15&&i<1.62?Math.sin((i-1.15)*52)*(1-(i-1.15)/.47)*3.5:0;s(e.cmdTower,"transform","translate("+Pt.toFixed(2)+", 0)"),s(e.ovRuntime,"opacity",w(1.18,1.48,i).toFixed(2)),h(U?"TAKE":"ADD",U),p[0].warn=U,p[1].warn=U,p[2].warn=U,n(e.hudStateTitle,"运行异常 · 机械抱闸"),n(e.hudStateNote,"示意中断 · 不虚构真实出错位置"),n(e.cmdTapeText,U?"BRAKE!":"RUNNING..."),n(e.cmdTapeSub,U?"控制机构中途紧急抱闸":"指令流接入中..."),n(e.cmdStatusLine,U?"已切断动力输出 · 防止失控":"监测运行状态..."),T(U?[{text:"[HALT] 运行异常中断",color:"#fb9873"},{text:"(不虚构具体出错行号)",color:"#8a9186"}]:[{text:"(运行监测中...)",color:"#edcc83"}],"仅展示中途抱闸状态，不推断源码具体位置","抱闸停机","#fb9873"),n(e.broadcastTag,"运行异常"),n(e.broadcastText,U?"运行中断：指令控制机构中途抱闸（示意演出，不虚构真实出错位置）。":"正在驱动指令控制机构运行...")}else if(c==="public_mismatch_1")if(z=.18,S=.28,F=.25,Y=i*18,E=1,p[0].claspOpen=1,p[1].claspOpen=1,p[2].claspOpen=1,n(e.hudStateTitle,"公开差异 1 · 查询结果不符"),n(e.hudStateNote,"示意输出差异 · 不据此推断源码病因"),n(e.broadcastTag,"公开差异1"),i<1.6){V=i*130,h("ADD",!1),n(e.cmdTapeText,"ADD 0 5 / TAKE 0 2"),n(e.cmdTapeSub,"公开样例前置步骤示意"),n(e.cmdStatusLine,"按公开契约，资源0预期库存应为 3");var Ut=w(.2,1.3,i);p[0].inv=Ut>.65?3:5,p[0].gauge=x(5,3,Ut),T([{text:"(等待 QUERY 输出比对)",color:"#8a9186"}],"公开样例比对准备中","比对示意","#edcc83"),n(e.broadcastText,"公开差异示意：准备比对 QUERY 0 的标准输出与公开预期。")}else{var Zt=(i-1.6)/3.6;V=1.6*130,h("QUERY",!0),n(e.cmdTapeText,"QUERY 0  ≠"),n(e.cmdTapeSub,"查询输出与公开预期不一致（示意）"),n(e.cmdStatusLine,"预期输出 3 ｜ 模拟差异值 5"),p[0].inv=3,p[0].gauge=3,p[0].warn=!0,X="#fb9873",W=.45+.25*Math.sin(Zt*Math.PI*4),T([{text:"预期(公开): 3",color:"#b9f6a1"},{text:"模拟差异  : 5  [≠]",color:"#fb9873"},{text:"提示: 仅反映输出不一致",color:"#edcc83"},{text:"不据此推断具体代码错误",color:"#8a9186"}],"查询结果比对差异示意（非源码病因诊断）","输出不符","#fb9873"),n(e.broadcastText,"公开差异示意：模拟查询输出与预期 3 不一致，请自行核查库存读写与输出逻辑。")}else if(c==="public_mismatch_2")if(z=.18,S=.28,F=.25,Y=i*18,E=1,p[0].claspOpen=1,p[1].claspOpen=1,p[2].claspOpen=1,n(e.hudStateTitle,"公开差异 2 · 库存不足差异"),n(e.hudStateNote,"示意输出差异 · 不据此推断源码实现"),n(e.broadcastTag,"公开差异2"),p[0].inv=3,p[0].gauge=3,i<1.8)V=i*130,h("TAKE",!1),n(e.cmdTapeText,"TAKE 0 9"),n(e.cmdTapeSub,"资源0当前库存3 < 需求9"),n(e.cmdStatusLine,"公开契约要求：保持库存并输出 NO"),T([{text:"> 3",color:"#b9f6a1"},{text:"(比对 TAKE 0 9 输出...)",color:"#edcc83"}],"检查库存不足时的标准输出","比对示意","#edcc83"),n(e.broadcastText,"公开差异示意：检验 TAKE 0 9 在库存不足时的公开输出契约。");else{var Xt=(i-1.8)/3.8;V=1.8*130,h("TAKE",!0),n(e.cmdTapeText,"TAKE 0 9  ≠"),n(e.cmdTapeSub,"库存不足处理输出与预期存在差异"),n(e.cmdStatusLine,"预期输出 NO ｜ 模拟输出缺失/不符"),p[0].gateLockedAlert=!0,p[0].warn=!0,p[0].lockFlashOpacity=.4+.5*Math.abs(Math.sin(Xt*Math.PI*3)),X="#fb9873",W=.55,T([{text:"预期(公开): 3 / NO / 3",color:"#b9f6a1"},{text:"模拟差异  : 缺失 NO [≠]",color:"#fb9873"},{text:"说明: 输出 NO 为合法契约",color:"#edcc83"},{text:"仅示差异，不推断源码病因",color:"#8a9186"}],"库存不足时应保持库存并输出 NO","输出不符","#fb9873"),n(e.broadcastText,"公开差异示意：库存不足处理或后续公开输出与预期不一致，请对照契约复查。")}else if(c==="hidden_fail"){z=.16,S=.24,F=.22,Y=i*12,E=.4,X="#fb9873",W=.48;var Dt=typeof u.passed=="number"?u.passed:1,Mt=typeof u.total=="number"?u.total:5,Yt=m(l(i/.85,0,1));s(e.ovHidden,"opacity",w(.05,.35,i).toFixed(2)),s(e.hiddenVaultDoor,"transform","translate(498, "+x(118,152,Yt).toFixed(1)+")"),n(e.hiddenScoreText,Dt+" / "+Mt),n(e.hiddenSealSub,v?"密封告警 · 不展示隐藏输入、输出或库存状态":"密封告警 · 仅显示 passed / total（离线预览示意）"),h(null,!0),p[0].inv=3,p[0].gauge=3,p[0].claspOpen=1,n(e.hudStateTitle,"隐藏验收未通过 · 区域密封"),n(e.hudStateNote,"公开首例通过 · 禁止泄露隐藏测试细节"),n(e.cmdTapeText,"SEALED"),n(e.cmdTapeSub,"验收区已启用最高级机械密封"),n(e.cmdStatusLine,"通过率："+Dt+" / "+Mt+"（无隐藏用例泄露）"),T([{text:"公开首例 : PASS",color:"#b9f6a1"},{text:"验收汇总 : "+Dt+" / "+Mt,color:"#edcc83"},{text:"隐藏区域 : 完全密封",color:"#fb9873"}],"严禁展示或虚构任何隐藏输入/输出/库存","密封告警","#fb9873"),n(e.broadcastTag,"验收密封"),n(e.broadcastText,"公开首例保持通过；隐藏验收区域完全密封，当前通过 "+Dt+" / "+Mt+"。")}else if(c==="boss_clear"){var zt=l(i/4.5,0,1),vt=l((i-4.5)/4.7,0,1),Tt=l((i-9.2)/5.3,0,1);E=m(l(i/1.1,0,1));var Rt=m(l((i-.9)/.9,0,1)),Nt=m(l((i-1.65)/.9,0,1)),Et=m(l((i-2.4)/.9,0,1)),At=7*m(l((i-1.25)/1.4,0,1)),Ot=8*m(l((i-2)/1.4,0,1)),qt=6*m(l((i-2.75)/1.4,0,1));p[0].claspOpen=Rt,p[1].claspOpen=Nt,p[2].claspOpen=Et,p[0].gauge=At,p[1].gauge=Ot,p[2].gauge=qt,p[0].inv=Math.round(At),p[1].inv=Math.round(Ot),p[2].inv=Math.round(qt),p[0].valveInDeg=Rt*360+i*28,p[1].valveInDeg=Nt*360+i*28,p[2].valveInDeg=Et*360+i*28,p[0].valveOutDeg=vt*360+Tt*180,p[1].valveOutDeg=vt*360+Tt*180,p[2].valveOutDeg=vt*360+Tt*180,p[0].highlight=i>1.3,p[1].highlight=i>2.1,p[2].highlight=i>2.8,ct=[x(.22,.92,w(1,2.2,i)),x(.18,.92,w(1.8,3,i)),x(.18,.92,w(2.5,3.7,i))],nt=[x(.18,.88,w(4.8,6.2,i)),x(.16,.88,w(5.1,6.5,i)),x(.16,.88,w(5.4,6.8,i))],I.energy=x(.22,1,w(4.6,5.4,i)),I.logistics=x(.2,1,w(5,5.8,i)),I.obs=x(.2,1,w(5.4,6.2,i)),I.workshop=x(.2,1,w(5.8,6.6,i)),I.comms=x(.22,1,w(6.2,7,i)),I.memory=x(.22,1,w(6.6,7.4,i)),I.fleet=x(.22,1,w(7,7.8,i)),I.archives=x(.2,1,w(7.4,8.2,i)),j=x(0,66,w(5,6.4,i)),ft=w(6.2,7.2,i),St=.85*w(5.5,6.5,i),yt=-32+Math.sin(Math.max(0,i-5.5)*1.1)*14;var Gt=r(l((i-9.2)/1.85,0,1));z=x(.25,.96,Gt)+.08*w(4.5,9.2,i),S=x(.28,.98,l(zt*.35+vt*.25+Gt*.55,0,1)),F=x(.26,.95,l(zt*.3+vt*.35+Gt*.45,0,1)),Y=i*(18+38*Gt),N=i>9.4?"#b9f6a1":"#8ee6cd",L=18*m(l((i-9.35)/1.8,0,1)),Q=x(.18,.95,Gt),D=x(.2,.96,w(9.6,11.4,i)),st=r(l((i-9.85)/4.2,0,1)),X=i>9.2?"#b9f6a1":"#edcc83",W=x(.3,.95,Gt),V=i*90;var jt=m(l((i-11.1)/1.55,0,1));s(e.ovBossPlaque,"opacity",jt.toFixed(3));var Qt=x(.88,1,jt),$t=x(224,210,jt);s(e.ovBossPlaque,"transform","translate(580, "+$t.toFixed(1)+") scale("+Qt.toFixed(3)+")"),n(e.hudStateTitle,v?"终章通关 · 天穹之城创世":"终章三幕演出（离线预览）"),n(e.hudStateNote,v?"工程师路线第33关 · 正式完成":"离线演出预览 · 不冒充正式判题成绩"),i<4.5?(h(i<2.2?"ADD":"QUERY",!1),n(e.cmdTapeText,"CORE VERIFY"),n(e.cmdTapeSub,"第一幕 · 三座资源储备塔解锁通电"),n(e.cmdStatusLine,"资源管理核心逐级通电验收中..."),T([{text:"[ACT 1] 资源塔解锁",color:"#b9f6a1"},{text:"塔0 / 塔1 / 塔2 就绪",color:"#8ee6cd"},{text:v?"状态: 验收通过":"状态: 离线预览",color:"#edcc83"}],"第一幕：城市资源核心验收","ACT 1/3","#b9f6a1"),n(e.broadcastTag,"第一幕"),n(e.broadcastText,"第一幕 · 城市资源核心验收：“资源管理核心验收完成。”")):i<9.2?(h("QUERY",!1),n(e.cmdTapeText,"CITY LINK 9/9"),n(e.cmdTapeSub,"第二幕 · 九章工程系统全城联动"),n(e.cmdStatusLine,"全城管网贯通 · 交通与通讯全面恢复"),T([{text:"[ACT 2] 九章联动",color:"#8ee6cd"},{text:"能源·物流·观测·工坊 ✓",color:"#b9f6a1"},{text:"通讯·内存·舰队·档案 ✓",color:"#b9f6a1"}],"第二幕：全城工程系统贯通联动","ACT 2/3","#8ee6cd"),n(e.broadcastTag,"第二幕"),n(e.broadcastText,"第二幕 · 九章工程系统联动：“全城工程系统联动完成。”")):(h("END",!1),n(e.cmdTapeText,"C GENESIS"),n(e.cmdTapeSub,"第三幕 · 天穹之城创世完成"),n(e.cmdStatusLine,"核心满载稳态运行 · 舰队起航"),T([{text:"[ACT 3] 代码城市创世",color:"#edcc83"},{text:"浮空翼板展开 · 舰队起航",color:"#b9f6a1"},{text:v?"ENGINEER COMPLETE":"PREVIEW · 演出预览",color:"#8ee6cd"}],v?"工程师路线最终章正式完成":"离线原稿最终幕演出预览","ACT 3/3","#edcc83"),n(e.broadcastTag,"终章创世"),n(e.broadcastText,"第三幕 · 代码城市创世：“代码城市建设完成，工程师路线通关。”"))}s(e.skyAurora,"opacity",z.toFixed(3)),s(e.farLightsL,"opacity",D.toFixed(2)),s(e.farLightsR,"opacity",D.toFixed(2)),s(e.wingLeft,"transform","translate(230, 336) rotate("+L.toFixed(2)+")"),s(e.wingRight,"transform","translate(930, 336) rotate("+(-L).toFixed(2)+")"),s(e.wingVaneL,"opacity",Q.toFixed(2)),s(e.wingVaneR,"opacity",Q.toFixed(2)),s(e.subGlowL,"opacity",(.25+S*.65).toFixed(2)),s(e.subGlowR,"opacity",(.25+S*.65).toFixed(2)),s(e.thrusterL,"opacity",(.18+S*.62).toFixed(2)),s(e.thrusterR,"opacity",(.18+S*.62).toFixed(2)),s(e.thrusterC,"opacity",(.22+S*.72).toFixed(2)),s(e.coreSpine,"opacity",F.toFixed(2)),s(e.coreGlow,"opacity",S.toFixed(2)),s(e.coreRingO,"transform","translate(580, 368) rotate("+Y.toFixed(1)+")"),s(e.coreRingM,"transform","translate(580, 368) rotate("+(-Y*1.35).toFixed(1)+")"),s(e.coreRingI,"transform","translate(580, 368) rotate("+(Y*1.9).toFixed(1)+")"),s(e.coreOrb,"fill",N),s(e.coreOrb,"opacity",(.35+S*.65).toFixed(2)),s(e.coreOrbCenter,"opacity",(.35+S*.65).toFixed(2)),s(e.energyOrb,"opacity",I.energy.toFixed(2)),s(e.energyLights,"opacity",I.energy.toFixed(2)),s(e.energyFlywheel,"transform","translate(182, 278) rotate("+(i*95*I.energy).toFixed(1)+")"),s(e.obsLights,"opacity",I.obs.toFixed(2)),s(e.obsTelescope,"transform","translate(241, 218) rotate("+yt.toFixed(1)+")"),s(e.obsScanBeam,"opacity",St.toFixed(2)),s(e.memCells,"opacity",I.memory.toFixed(2)),s(e.workshopLights,"opacity",I.workshop.toFixed(2)),s(e.workshopGear,"transform","translate(302, 256) rotate("+(-i*75*I.workshop).toFixed(1)+")"),s(e.archivesLights,"opacity",I.archives.toFixed(2)),s(e.fleetLights,"opacity",I.fleet.toFixed(2)),s(e.commsBeacon,"opacity",I.comms.toFixed(2));for(var It=0;It<3;It++)if(ft>.02){var Wt=(i*.55+It/3)%1;s(e.commsWaves[It],"r",(10+Wt*58).toFixed(1)),s(e.commsWaves[It],"opacity",(ft*(1-Wt)*.85).toFixed(2))}else s(e.commsWaves[It],"opacity","0");s(e.viaductRail,"opacity",I.logistics.toFixed(2)),s(e.viaductRail,"stroke-dashoffset",(-i*j*.6).toFixed(1));for(var Jt=[0,275,550],Vt=0;Vt<3;Vt++){var te=184+(Jt[Vt]+i*j)%792;s(e.trams[Vt],"transform","translate("+te.toFixed(1)+", 310)"),s(e.trams[Vt],"opacity",(.35+I.logistics*.65).toFixed(2))}for(var ee=[{x:965,y:212,dx:138,dy:-46},{x:1025,y:185,dx:112,dy:-38},{x:132,y:232,dx:-95,dy:-36},{x:870,y:96,dx:165,dy:-28},{x:212,y:114,dx:-135,dy:-24}],Ht=0;Ht<5;Ht++){var Kt=ee[Ht],ie=Math.sin(i*1.4+Ht*1.3)*2.4,A=Kt.x+Kt.dx*st,B=Kt.y+Kt.dy*st+ie;s(e.ships[Ht],"transform","translate("+A.toFixed(1)+", "+B.toFixed(1)+")")}for(var H=0;H<3;H++)s(e.pipeIn[H],"opacity",ct[H].toFixed(2)),s(e.pipeIn[H],"stroke-dashoffset",xt.toFixed(1)),s(e.pipeOut[H],"opacity",nt[H].toFixed(2)),s(e.pipeOut[H],"stroke-dashoffset",xt.toFixed(1));s(e.cmdSpireBeacon,"fill",X),s(e.cmdSpireHalo,"opacity",W.toFixed(2)),s(e.sprocketL,"transform","translate(514, 80) rotate("+V.toFixed(1)+")"),s(e.sprocketR,"transform","translate(646, 80) rotate("+V.toFixed(1)+")"),s(e.cmdLever,"transform","translate(676, 98) rotate("+tt.toFixed(1)+")"),s(e.coreLockL,"transform","translate("+(486-E*18).toFixed(1)+", 152)"),s(e.coreLockR,"transform","translate("+(650+E*18).toFixed(1)+", 152)");for(var J=0;J<3;J++)b(J,p[J].inv,p[J].gauge,p[J])}function t(c){return c==="sample_pass"||c==="passed"||c==="clear"?"boss_clear":P[c]?c:"idle_fault"}return{duration(c){const f=t(c);return P[f]?.duration??2.6},draw(c,f,k){const g=t(k.state);if(lt(g,c,{passedCount:k.passed??1,totalCount:k.total??8,verifiedClear:k.formalGraduated===!0}),(g==="public_mismatch_1"||g==="public_mismatch_2")&&k.publicOutput){const y=(k.publicOutput.actual||"").trim().replace(/\s+/g," / ")||"（空）";n(e.broadcastText,"公开样例实测差异 · 期望 3 / NO / 3，实际输出 "+y)}}}}const ke=`<svg id="cityStage" class="stage-svg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A9-01 浮空城城市交通沙盘与中央调度塔">
        <defs>
          <!-- 浮空城天穹与远景层次渐变 -->
          <linearGradient id="skyDome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#111a18" />
            <stop offset="48%" stop-color="#182220" />
            <stop offset="100%" stop-color="#101816" />
          </linearGradient>

          <radialGradient id="cityHalo" cx="42%" cy="46%" r="52%">
            <stop offset="0%" stop-color="#2b3d35" stop-opacity="0.52" />
            <stop offset="60%" stop-color="#1a2622" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#121a18" stop-opacity="0" />
          </radialGradient>

          <linearGradient id="platformDeck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#25342c" />
            <stop offset="65%" stop-color="#1b2621" />
            <stop offset="100%" stop-color="#131c19" />
          </linearGradient>

          <linearGradient id="platformUnder" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1c2722" />
            <stop offset="100%" stop-color="#0d1412" />
          </linearGradient>

          <linearGradient id="bldgFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2e3f37" />
            <stop offset="100%" stop-color="#1c2722" />
          </linearGradient>

          <linearGradient id="bldgSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#223029" />
            <stop offset="100%" stop-color="#141d1a" />
          </linearGradient>

          <linearGradient id="roadDeck" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#1b2622" />
            <stop offset="50%" stop-color="#233029" />
            <stop offset="100%" stop-color="#19231f" />
          </linearGradient>

          <linearGradient id="towerBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#293830" />
            <stop offset="55%" stop-color="#1e2a24" />
            <stop offset="100%" stop-color="#141c19" />
          </linearGradient>

          <linearGradient id="brassBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#edcc83" />
            <stop offset="50%" stop-color="#b2894c" />
            <stop offset="100%" stop-color="#76572b" />
          </linearGradient>

          <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7f1e0" />
            <stop offset="100%" stop-color="#dfd3b6" />
          </linearGradient>

          <linearGradient id="energyGreen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#69b88a" />
            <stop offset="100%" stop-color="#b9f6a1" />
          </linearGradient>

          <linearGradient id="scannerCurtain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.38" />
            <stop offset="50%" stop-color="#b9f6a1" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0.04" />
          </linearGradient>

          <linearGradient id="bulkheadMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2b3330" />
            <stop offset="28%" stop-color="#212826" />
            <stop offset="75%" stop-color="#191f1d" />
            <stop offset="100%" stop-color="#121715" />
          </linearGradient>

          <pattern id="hazardStripes" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="20" fill="#9d7948" fill-opacity="0.52" />
            <rect x="10" width="10" height="20" fill="#182220" fill-opacity="0.88" />
          </pattern>

          <pattern id="cityGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#635943" stroke-width="0.5" stroke-opacity="0.16" />
          </pattern>

          <filter id="glowGreen" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowGold" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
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

          <!-- 预置标准工业运输车辆原型（单辆车宽26，高12） -->
          <g id="vehProto">
            <rect x="-13" y="-6" width="26" height="12" rx="3" fill="#2b3c34" stroke="#edcc83" stroke-width="1.1" />
            <rect x="-9" y="-3.5" width="12" height="7" rx="1.5" fill="#182220" stroke="#635943" stroke-width="0.7" />
            <rect x="5" y="-3.5" width="5.5" height="7" rx="1" fill="#8ee6cd" fill-opacity="0.88" />
            <circle cx="12.5" cy="-3.2" r="1.2" fill="#f4edda" />
            <circle cx="12.5" cy="3.2" r="1.2" fill="#f4edda" />
          </g>

          <clipPath id="stageClip">
            <rect x="0" y="0" width="1160" height="460" rx="4" />
          </clipPath>
        </defs>

        <g clip-path="url(#stageClip)">
          <!-- ========== 0. 背景天穹与远景浮空岛剪影 ========== -->
          <rect x="0" y="0" width="1160" height="460" fill="url(#skyDome)" />
          <rect x="0" y="52" width="1160" height="356" fill="url(#cityGrid)" />
          <ellipse cx="420" cy="236" rx="430" ry="185" fill="url(#cityHalo)" />

          <!-- 远景浮空云层与次级岛屿轮廓（增强纵深层次） -->
          <g id="farSkyline" opacity="0.45">
            <path d="M22 104 L68 92 L124 98 L164 88 L220 96 L220 112 L22 112 Z" fill="#1d2924" />
            <path d="M510 88 L560 76 L628 84 L695 74 L744 92 L744 106 L510 106 Z" fill="#1c2722" />
            <line x1="0" y1="62" x2="1160" y2="62" stroke="#635943" stroke-width="0.9" stroke-opacity="0.45" />
          </g>

          <!-- ========== 1. 顶部中央调度横梁 ========== -->
          <g id="topHeader">
            <rect x="0" y="0" width="1160" height="52" fill="#141e1b" />
            <line x1="0" y1="51.5" x2="1160" y2="51.5" stroke="#9d7948" stroke-width="1.5" />

            <rect x="16" y="8" width="336" height="36" rx="4" fill="#212e28" stroke="#9d7948" stroke-width="1.3" />
            <circle cx="24" cy="16" r="1.8" fill="#edcc83" />
            <circle cx="344" cy="16" r="1.8" fill="#edcc83" />
            <circle cx="24" cy="36" r="1.8" fill="#edcc83" />
            <circle cx="344" cy="36" r="1.8" fill="#edcc83" />
            <text x="34" y="24" class="svg-sans" font-size="13.2" font-weight="700" fill="#edcc83" letter-spacing="0.5">天穹浮空城中央交通调度中心 · E-A9-01</text>
            <text x="34" y="38" class="svg-mono" font-size="10" fill="#b7ae98">max_flow | first_max_idx (0-based) | sum / n</text>

            <rect x="366" y="9" width="424" height="34" rx="4" fill="#192420" stroke="#635943" stroke-width="1.1" />
            <circle id="headerLamp" cx="384" cy="26" r="5.5" fill="#8ee6cd" />
            <text id="headerTitle" x="398" y="24" class="svg-sans" font-size="12.2" font-weight="700" fill="#f4edda">教学示意 · 浮空城市交通沙盘调度</text>
            <text id="headerSub" x="398" y="38" class="svg-sans" font-size="10" fill="#b7ae98">逐道路流量扫描仅作教学示意，不冒充玩家程序实际执行轨迹</text>

            <rect x="804" y="9" width="340" height="34" rx="4" fill="#192420" stroke="#635943" stroke-width="1.1" />
            <text x="816" y="24" class="svg-sans" font-size="10.6" fill="#c8bfa6">当前沙盘数据性质</text>
            <text id="headerDataKind" x="816" y="38" class="svg-mono" font-size="10" fill="#edcc83">TEACHING SANDBOX · 公开样例 (4)</text>
            <rect id="headerLockPill" x="1048" y="15" width="86" height="22" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1.1" />
            <text id="headerLockText" x="1091" y="30" text-anchor="middle" class="svg-sans" font-size="10.8" font-weight="700" fill="#edcc83">调度待命</text>
          </g>

          <!-- ========== 2. 左侧及中央主体：天穹浮空城交通沙盘 (x: 16..782, y: 64..398) ========== -->
          <g id="floatingCitySandbox">
            <!-- 浮空平台悬浮底盘与推进器喷口（非矩形边框，塑造浮空岛立体底座） -->
            <path d="M26 368 L64 394 L732 394 L772 368 L772 356 L26 356 Z" fill="url(#platformUnder)" stroke="#635943" stroke-width="1.2" />
            <!-- 浮空基座推进光环 -->
            <g id="platformThrusters" opacity="0.72">
              <ellipse cx="145" cy="394" rx="34" ry="4" fill="#8ee6cd" fill-opacity="0.35" />
              <ellipse cx="395" cy="394" rx="48" ry="4.5" fill="#8ee6cd" fill-opacity="0.4" />
              <ellipse cx="645" cy="394" rx="34" ry="4" fill="#8ee6cd" fill-opacity="0.35" />
            </g>

            <!-- 沙盘主浮空台面（多边形斜切工业平台） -->
            <path d="M52 72 L748 72 L774 102 L774 360 L748 378 L46 378 L22 358 L22 102 Z" fill="url(#platformDeck)" stroke="#9d7948" stroke-width="1.6" />
            <!-- 台面内嵌黄铜装饰线 -->
            <path d="M58 80 L742 80 L764 106 L764 354 L742 370 L52 370 L32 352 L32 106 Z" fill="none" stroke="#635943" stroke-width="0.9" stroke-dasharray="8 5" />

            <!-- 2.1 城市建筑群（背景与中景立体错落，预置静态几何） -->
            <g id="cityBuildings">
              <!-- 北区工业尖塔与能源穹顶（道路0上方） -->
              <g transform="translate(82, 82)">
                <rect x="0" y="6" width="38" height="22" fill="url(#bldgFront)" stroke="#635943" stroke-width="0.9" />
                <polygon points="38,6 48,12 48,28 38,28" fill="url(#bldgSide)" stroke="#635943" stroke-width="0.8" />
                <rect x="6" y="11" width="6" height="4" fill="#edcc83" fill-opacity="0.55" />
                <rect x="16" y="11" width="6" height="4" fill="#8ee6cd" fill-opacity="0.5" />
                <rect x="26" y="11" width="6" height="4" fill="#edcc83" fill-opacity="0.55" />
              </g>
              <g transform="translate(230, 78)">
                <path d="M0 30 Q22 2 44 30 Z" fill="url(#bldgFront)" stroke="#9d7948" stroke-width="1" />
                <line x1="22" y1="6" x2="22" y2="30" stroke="#635943" stroke-width="0.8" />
                <circle cx="22" cy="18" r="3" fill="#8ee6cd" fill-opacity="0.6" />
              </g>
              <g transform="translate(454, 80)">
                <rect x="0" y="4" width="54" height="24" fill="url(#bldgFront)" stroke="#635943" stroke-width="0.9" />
                <polygon points="54,4 66,10 66,28 54,28" fill="url(#bldgSide)" stroke="#635943" stroke-width="0.8" />
                <rect x="8" y="10" width="12" height="3.5" fill="#edcc83" fill-opacity="0.6" />
                <rect x="26" y="10" width="12" height="3.5" fill="#edcc83" fill-opacity="0.6" />
                <rect x="8" y="18" width="30" height="3" fill="#8ee6cd" fill-opacity="0.45" />
              </g>
              <g transform="translate(622, 82)">
                <rect x="0" y="6" width="44" height="22" fill="url(#bldgFront)" stroke="#635943" stroke-width="0.9" />
                <rect x="16" y="-2" width="12" height="8" fill="#2a3a32" stroke="#9d7948" stroke-width="0.8" />
                <line x1="22" y1="-8" x2="22" y2="-2" stroke="#edcc83" stroke-width="1.2" />
              </g>

              <!-- 道路间中景枢纽建筑与桥墩（增强道路与城市共生感） -->
              <g opacity="0.82">
                <rect x="172" y="168" width="32" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="382" y="168" width="44" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="576" y="168" width="36" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />

                <rect x="138" y="232" width="40" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="334" y="232" width="52" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="548" y="232" width="46" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />

                <rect x="206" y="296" width="38" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="424" y="296" width="48" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
                <rect x="610" y="296" width="34" height="10" rx="2" fill="#233029" stroke="#635943" stroke-width="0.8" />
              </g>

              <!-- 左侧入城机械枢纽闸口（四条架空道路的统一发车端） -->
              <rect x="36" y="114" width="30" height="244" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.3" />
              <text x="51" y="236" text-anchor="middle" class="svg-sans" font-size="10.5" font-weight="700" fill="#edcc83" transform="rotate(-90 51 236)" letter-spacing="3">浮空城东行交通枢纽</text>

              <!-- 右侧出城汇流桥墩（连接至右侧中央交通调度塔） -->
              <rect x="716" y="114" width="34" height="244" rx="4" fill="#182220" stroke="#9d7948" stroke-width="1.3" />
              <text x="733" y="236" text-anchor="middle" class="svg-sans" font-size="10.2" font-weight="700" fill="#8ee6cd" transform="rotate(-90 733 236)" letter-spacing="2">流量汇流传感器</text>
            </g>

            <!-- 2.2 四条架空交通线路 (Road 0..3，清晰分层，运动方向统一从左向右) -->
            <!-- Road 0: y=118..162 -->
            <g id="roadGroup0">
              <rect id="roadDeck0" x="66" y="118" width="650" height="44" rx="3" fill="url(#roadDeck)" stroke="#635943" stroke-width="1.4" />
              <line x1="74" y1="140" x2="708" y2="140" stroke="#9d7948" stroke-width="1.2" stroke-dasharray="12 10" stroke-opacity="0.55" />
              <line id="roadPower0" x1="66" y1="119.5" x2="716" y2="119.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <line id="roadPowerB0" x1="66" y1="160.5" x2="716" y2="160.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <!-- 方向箭头水印 -->
              <path d="M684 134 L696 140 L684 146" fill="none" stroke="#edcc83" stroke-width="1.5" stroke-opacity="0.5" />
              <!-- 道路铭牌与实时流量牌 -->
              <rect x="72" y="122" width="114" height="20" rx="3" fill="#141e1b" stroke="#9d7948" stroke-width="1" />
              <text id="roadLabel0" x="80" y="136" class="svg-sans" font-size="10.5" font-weight="700" fill="#edcc83">道路 0 · 流量 1</text>
              <text id="roadTag0" x="706" y="133" text-anchor="end" class="svg-mono" font-size="9.5" fill="#8ee6cd">idx=0</text>
              <!-- 预置 8 辆车槽位 -->
              <g id="vehiclesRoad0">
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
              </g>
            </g>

            <!-- Road 1: y=182..226 -->
            <g id="roadGroup1">
              <rect id="roadDeck1" x="66" y="182" width="650" height="44" rx="3" fill="url(#roadDeck)" stroke="#635943" stroke-width="1.4" />
              <line x1="74" y1="204" x2="708" y2="204" stroke="#9d7948" stroke-width="1.2" stroke-dasharray="12 10" stroke-opacity="0.55" />
              <line id="roadPower1" x1="66" y1="183.5" x2="716" y2="183.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <line id="roadPowerB1" x1="66" y1="224.5" x2="716" y2="224.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <path d="M684 198 L696 204 L684 210" fill="none" stroke="#edcc83" stroke-width="1.5" stroke-opacity="0.5" />
              <rect x="72" y="186" width="114" height="20" rx="3" fill="#141e1b" stroke="#9d7948" stroke-width="1" />
              <text id="roadLabel1" x="80" y="200" class="svg-sans" font-size="10.5" font-weight="700" fill="#edcc83">道路 1 · 流量 7</text>
              <text id="roadTag1" x="706" y="197" text-anchor="end" class="svg-mono" font-size="9.5" fill="#8ee6cd">idx=1</text>
              <g id="vehiclesRoad1">
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
              </g>
            </g>

            <!-- Road 2: y=246..290 -->
            <g id="roadGroup2">
              <rect id="roadDeck2" x="66" y="246" width="650" height="44" rx="3" fill="url(#roadDeck)" stroke="#635943" stroke-width="1.4" />
              <line x1="74" y1="268" x2="708" y2="268" stroke="#9d7948" stroke-width="1.2" stroke-dasharray="12 10" stroke-opacity="0.55" />
              <line id="roadPower2" x1="66" y1="247.5" x2="716" y2="247.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <line id="roadPowerB2" x1="66" y1="288.5" x2="716" y2="288.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <path d="M684 262 L696 268 L684 274" fill="none" stroke="#edcc83" stroke-width="1.5" stroke-opacity="0.5" />
              <rect x="72" y="250" width="114" height="20" rx="3" fill="#141e1b" stroke="#9d7948" stroke-width="1" />
              <text id="roadLabel2" x="80" y="264" class="svg-sans" font-size="10.5" font-weight="700" fill="#edcc83">道路 2 · 流量 7</text>
              <text id="roadTag2" x="706" y="261" text-anchor="end" class="svg-mono" font-size="9.5" fill="#8ee6cd">idx=2</text>
              <g id="vehiclesRoad2">
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
              </g>
            </g>

            <!-- Road 3: y=310..354 -->
            <g id="roadGroup3">
              <rect id="roadDeck3" x="66" y="310" width="650" height="44" rx="3" fill="url(#roadDeck)" stroke="#635943" stroke-width="1.4" />
              <line x1="74" y1="332" x2="708" y2="332" stroke="#9d7948" stroke-width="1.2" stroke-dasharray="12 10" stroke-opacity="0.55" />
              <line id="roadPower3" x1="66" y1="311.5" x2="716" y2="311.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <line id="roadPowerB3" x1="66" y1="352.5" x2="716" y2="352.5" stroke="#8ee6cd" stroke-width="2" opacity="0.2" />
              <path d="M684 326 L696 332 L684 338" fill="none" stroke="#edcc83" stroke-width="1.5" stroke-opacity="0.5" />
              <rect x="72" y="314" width="114" height="20" rx="3" fill="#141e1b" stroke="#9d7948" stroke-width="1" />
              <text id="roadLabel3" x="80" y="328" class="svg-sans" font-size="10.5" font-weight="700" fill="#edcc83">道路 3 · 流量 3</text>
              <text id="roadTag3" x="706" y="325" text-anchor="end" class="svg-mono" font-size="9.5" fill="#8ee6cd">idx=3</text>
              <g id="vehiclesRoad3">
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
                <use href="#vehProto" class="veh" opacity="0" />
              </g>
            </g>

            <!-- 2.3 黄铜移动流量检测门架（沿四条道路垂直滑行，高亮当前被扫道路） -->
            <g id="trafficScannerGantry" transform="translate(0, 114)" opacity="0">
              <rect x="64" y="0" width="654" height="52" rx="4" fill="url(#scannerCurtain)" stroke="#8ee6cd" stroke-width="1.8" />
              <!-- 门架左右黄铜滑块 -->
              <rect x="56" y="6" width="12" height="40" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
              <rect x="712" y="6" width="12" height="40" rx="2" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
              <!-- 扫描浮动读数标签 -->
              <rect x="444" y="-12" width="246" height="20" rx="3" fill="#15211d" stroke="#edcc83" stroke-width="1.1" />
              <text id="gantryReadout" x="567" y="2" text-anchor="middle" class="svg-sans" font-size="10.2" font-weight="700" fill="#edcc83">扫描道路 0 · 流量 1</text>
            </g>

            <!-- 2.4 重点高亮框（终帧高亮最早最大流量道路，例如道路1） -->
            <rect id="winnerRoadHighlight" x="64" y="180" width="654" height="48" rx="4" fill="none" stroke="#b9f6a1" stroke-width="3" filter="url(#glowGreen)" opacity="0" />

            <!-- 沙盘至中央调度塔的汇流数据导管 -->
            <path id="hubToTowerBus" d="M750 236 L798 236" fill="none" stroke="#8ee6cd" stroke-width="3.2" stroke-dasharray="7 5" opacity="0.25" />

            <!-- 运行中途抱闸叠层（runtime_error） -->
            <g id="runtimeBrakeOverlay" opacity="0">
              <rect x="234" y="182" width="320" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.5" />
              <rect x="234" y="274" width="320" height="18" rx="3" fill="url(#hazardStripes)" stroke="#fb9873" stroke-width="1.5" />
              <rect x="216" y="206" width="356" height="62" rx="5" fill="#2c1916" stroke="#fb9873" stroke-width="2" />
              <text x="394" y="233" text-anchor="middle" class="svg-sans" font-size="15" font-weight="700" fill="#fb9873">调度机构中途抱闸 · 运行异常</text>
              <text x="394" y="255" text-anchor="middle" class="svg-sans" font-size="10.8" fill="#f4edda">交通控制链路中断（不虚构具体代码运行错误原因）</text>
            </g>

            <!-- 编译冷态拒签叠层（compile_error） -->
            <g id="compileLockOverlay" opacity="0">
              <rect x="40" y="90" width="714" height="278" rx="6" fill="#121918" fill-opacity="0.82" stroke="#fb9873" stroke-width="1.6" />
              <rect x="218" y="192" width="358" height="82" rx="5" fill="#231917" stroke="#fb9873" stroke-width="2" />
              <text x="397" y="224" text-anchor="middle" class="svg-sans" font-size="15" font-weight="700" fill="#fb9873">编译冷态拒签 · 调度核心保持锁定</text>
              <text x="397" y="250" text-anchor="middle" class="svg-sans" font-size="11.2" fill="#f4edda">源码未通过编译校验，城市交通沙盘未启动任何调度扫描</text>
            </g>
          </g>

          <!-- ========== 3. 右侧：中央交通调度塔 (x: 796..1146, y: 64..398) ========== -->
          <g id="centralControlTower">
            <!-- 塔顶天穹信号尖塔 -->
            <path d="M944 64 L971 54 L998 64 Z" fill="url(#brassBar)" stroke="#182220" stroke-width="1" />
            <circle id="towerBeaconTop" cx="971" cy="54" r="3.5" fill="#8ee6cd" />

            <!-- 调度塔主体外壳 -->
            <path d="M812 66 L1130 66 L1144 82 L1144 396 L798 396 L798 82 Z" fill="url(#towerBody)" stroke="#9d7948" stroke-width="1.6" />
            <rect x="798" y="66" width="346" height="28" rx="4" fill="#1a2521" />
            <line x1="798" y1="94" x2="1144" y2="94" stroke="#9d7948" stroke-width="1.2" />
            <text x="812" y="85" class="svg-sans" font-size="12.2" font-weight="700" fill="#edcc83">右侧｜中央交通调度塔</text>
            <text x="1132" y="85" text-anchor="end" class="svg-mono" font-size="10" fill="#b9f6a1">CONTROL TOWER</text>

            <!-- 3.1 最大流量检测仪 + 最早下标定位装置 (双联仪表) -->
            <g transform="translate(810, 102)">
              <!-- 最大流量检测仪 -->
              <rect id="maxMeterBox" x="0" y="0" width="156" height="74" rx="4" fill="#131c19" stroke="#9d7948" stroke-width="1.2" />
              <text x="10" y="16" class="svg-sans" font-size="10.2" fill="#c8bfa6">最大流量检测仪</text>
              <text id="maxFlowVal" x="78" y="48" text-anchor="middle" class="svg-mono" font-size="26" font-weight="700" fill="#b9f6a1">--</text>
              <text id="maxFlowTrail" x="78" y="66" text-anchor="middle" class="svg-mono" font-size="9.2" fill="#b7ae98">轨迹: --</text>

              <!-- 最早下标定位装置 -->
              <rect id="idxMeterBox" x="166" y="0" width="156" height="74" rx="4" fill="#131c19" stroke="#9d7948" stroke-width="1.2" />
              <text x="176" y="16" class="svg-sans" font-size="10.2" fill="#c8bfa6">最早下标定位 (0起)</text>
              <text id="firstIdxVal" x="244" y="48" text-anchor="middle" class="svg-mono" font-size="26" font-weight="700" fill="#edcc83">--</text>
              <text id="firstIdxTrail" x="244" y="66" text-anchor="middle" class="svg-mono" font-size="9.2" fill="#b7ae98">轨迹: --</text>
            </g>

            <!-- 3.2 总流量统计仪 + 平均值计算机构 (整数除法) -->
            <g transform="translate(810, 184)">
              <rect x="0" y="0" width="322" height="74" rx="4" fill="#131c19" stroke="#635943" stroke-width="1.2" />
              <text x="10" y="16" class="svg-sans" font-size="10.2" font-weight="700" fill="#edcc83">总流量统计仪 &amp; 整数平均值计算机构</text>

              <!-- 总流量读数 -->
              <rect x="10" y="24" width="88" height="42" rx="3" fill="#1a2521" stroke="#635943" stroke-width="0.9" />
              <text x="54" y="36" text-anchor="middle" class="svg-mono" font-size="9" fill="#c8bfa6">SUM</text>
              <text id="sumValText" x="54" y="58" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#8ee6cd">--</text>

              <!-- 机械整数除法齿轮符号 -->
              <g transform="translate(132, 45)">
                <circle r="15" fill="#233029" stroke="#9d7948" stroke-width="1.4" />
                <g id="divGearSpokes" transform="rotate(0)">
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#635943" stroke-width="1.2" />
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#635943" stroke-width="1.2" />
                </g>
                <text id="divCountLabel" x="0" y="4" text-anchor="middle" class="svg-mono" font-size="10.5" font-weight="700" fill="#edcc83">÷4</text>
              </g>

              <!-- 整数平均结果槽 -->
              <rect x="166" y="24" width="146" height="42" rx="3" fill="#1a2521" stroke="#9d7948" stroke-width="1" />
              <text x="239" y="36" text-anchor="middle" class="svg-sans" font-size="9.2" fill="#c8bfa6">整数平均 (sum / n)</text>
              <text id="avgValText" x="239" y="58" text-anchor="middle" class="svg-mono" font-size="18" font-weight="700" fill="#b9f6a1">--</text>
            </g>

            <!-- 3.3 调度结果验收设备 (stdout 3联输出窗) -->
            <g transform="translate(810, 266)">
              <rect x="0" y="0" width="322" height="66" rx="4" fill="#131c19" stroke="#9d7948" stroke-width="1.4" />
              <text x="10" y="17" class="svg-sans" font-size="10.4" fill="#c8bfa6">调度结果验收设备 (stdout)</text>
              <text id="expectOutTag" x="312" y="17" text-anchor="end" class="svg-mono" font-size="9.8" fill="#8ee6cd">EXPECT: 7 1 4</text>
              <rect x="10" y="24" width="302" height="32" rx="3" fill="url(#ivoryPlate)" stroke="#635943" stroke-width="1.1" />
              <text id="outputMainText" x="161" y="46" text-anchor="middle" class="svg-mono" font-size="20" font-weight="700" fill="#182220" letter-spacing="3">--  --  --</text>
            </g>

            <!-- 3.4 城市交通恢复状态灯阵 -->
            <g transform="translate(810, 340)">
              <rect x="0" y="0" width="322" height="46" rx="4" fill="#16201d" stroke="#635943" stroke-width="1.1" />
              <text x="12" y="19" class="svg-sans" font-size="10.8" font-weight="700" fill="#edcc83">城市道路通电验收灯</text>
              <text id="cityStatusText" x="12" y="36" class="svg-sans" font-size="10" fill="#b7ae98">调度核验中...</text>

              <g transform="translate(202, 23)">
                <circle r="9" fill="#1b2621" stroke="#9d7948" stroke-width="1.3" />
                <circle id="cityLamp0" r="5.2" fill="#2a3830" />
              </g>
              <g transform="translate(234, 23)">
                <circle r="9" fill="#1b2621" stroke="#9d7948" stroke-width="1.3" />
                <circle id="cityLamp1" r="5.2" fill="#2a3830" />
              </g>
              <g transform="translate(266, 23)">
                <circle r="9" fill="#1b2621" stroke="#9d7948" stroke-width="1.3" />
                <circle id="cityLamp2" r="5.2" fill="#2a3830" />
              </g>
              <g transform="translate(298, 23)">
                <circle r="9" fill="#1b2621" stroke="#9d7948" stroke-width="1.3" />
                <circle id="cityLamp3" r="5.2" fill="#2a3830" />
              </g>
            </g>
          </g>

          <!-- ========== 4. 公开首例通过印章 + 100% 不透明隐藏失败密封隔板 ========== -->
          <g id="publicPassStamp" opacity="0" transform="translate(230, 342)">
            <rect x="0" y="0" width="332" height="36" rx="4" fill="#182c22" stroke="#b9f6a1" stroke-width="1.5" />
            <text x="166" y="22" text-anchor="middle" class="svg-sans" font-size="11.2" font-weight="700" fill="#b9f6a1">公开首例已通过（输出 7 1 4）· 右侧进入隐藏密封区</text>
          </g>

          <!-- 100% 不透明装甲密封隔板：完整遮蔽右侧中央交通调度塔，绝不泄露隐藏数据 -->
          <g id="hiddenSealBulkhead" opacity="0" transform="translate(798, 66)">
            <rect x="0" y="0" width="346" height="330" rx="6" fill="url(#bulkheadMetal)" stroke="#9d7948" stroke-width="2.2" />
            <rect x="8" y="8" width="330" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <rect x="8" y="306" width="330" height="16" rx="2" fill="url(#hazardStripes)" stroke="#635943" stroke-width="1" />
            <line x1="8" y1="74" x2="338" y2="74" stroke="#635943" stroke-width="1.5" />
            <line x1="8" y1="256" x2="338" y2="256" stroke="#635943" stroke-width="1.5" />
            <circle cx="20" cy="40" r="3" fill="#9d7948" />
            <circle cx="326" cy="40" r="3" fill="#9d7948" />
            <circle cx="20" cy="290" r="3" fill="#9d7948" />
            <circle cx="326" cy="290" r="3" fill="#9d7948" />

            <text x="173" y="54" text-anchor="middle" class="svg-sans" font-size="14" font-weight="700" fill="#fb9873" letter-spacing="1">隐藏测试密封隔板 · 已闭合</text>

            <rect x="50" y="96" width="246" height="92" rx="6" fill="#121817" stroke="#fb9873" stroke-width="1.8" />
            <text x="173" y="120" text-anchor="middle" class="svg-mono" font-size="11" fill="#c8bfa6">HIDDEN VERIFICATION RATIO</text>
            <text id="hiddenRatioText" x="173" y="160" text-anchor="middle" class="svg-mono" font-size="34" font-weight="700" fill="#edcc83">1 / 5</text>
            <text x="173" y="179" text-anchor="middle" class="svg-sans" font-size="10.5" fill="#fb9873">passed / total（存在隐藏用例未通过）</text>

            <rect x="24" y="202" width="298" height="44" rx="4" fill="#1a2220" stroke="#635943" stroke-width="1" />
            <text x="173" y="220" text-anchor="middle" class="svg-sans" font-size="11" fill="#f4edda">密封告警：不展示隐藏输入、输出与执行轨迹</text>
            <text x="173" y="237" text-anchor="middle" class="svg-sans" font-size="9.8" fill="#b7ae98">请核查边界：单元素、多最大值并列、全为 0</text>

            <g transform="translate(173, 281)">
              <circle r="15" fill="#232c29" stroke="#9d7948" stroke-width="2" />
              <line x1="-13" y1="0" x2="13" y2="0" stroke="#9d7948" stroke-width="2" />
              <line x1="0" y1="-13" x2="0" y2="13" stroke="#9d7948" stroke-width="2" />
              <circle r="5" fill="#fb9873" />
            </g>
          </g>

          <!-- ========== 5. 底部教学播报与确定性进度条 ========== -->
          <g id="bottomTelemetry">
            <rect x="16" y="408" width="1128" height="42" rx="5" fill="#141e1b" stroke="#635943" stroke-width="1.2" />
            <rect x="26" y="416" width="122" height="26" rx="3" fill="#233029" stroke="#9d7948" stroke-width="1" />
            <text id="phaseTag" x="87" y="433" text-anchor="middle" class="svg-sans" font-size="11.2" font-weight="700" fill="#edcc83">阶段 1 · 启动</text>

            <text id="captionText" x="162" y="433" class="svg-sans" font-size="12.2" fill="#f4edda">城市交通系统启动：四条架空线路逐段通电，运输车辆进入各自道路。</text>

            <rect x="950" y="424" width="184" height="10" rx="5" fill="#101715" stroke="#635943" stroke-width="1" />
            <rect id="progressFill" x="952" y="426" width="0" height="6" rx="3" fill="url(#energyGreen)" />
          </g>
        </g>
      </svg>
`,be=`<svg id="stageSvg" viewBox="0 0 1160 460" width="1160" height="460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-A9-02 能源调度实验：天穹浮空城中央能源调度网络">
      <defs>
        <!-- Sky City Atmospheric Gradient -->
        <linearGradient id="skyCityBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111d1c"/>
          <stop offset="48%" stop-color="#1a2926"/>
          <stop offset="100%" stop-color="#101816"/>
        </linearGradient>

        <!-- Deep Green Enamel & Sandbox Deck -->
        <linearGradient id="enamelCabinet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#273831"/>
          <stop offset="50%" stop-color="#1d2b25"/>
          <stop offset="100%" stop-color="#15201d"/>
        </linearGradient>

        <linearGradient id="enamelRecess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1715"/>
          <stop offset="100%" stop-color="#17231f"/>
        </linearGradient>

        <!-- Brass, Steel, Ivory & Plinth -->
        <linearGradient id="brassV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3d894"/>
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

        <linearGradient id="ivoryPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faf5e7"/>
          <stop offset="100%" stop-color="#dfd0ad"/>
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

        <!-- Low-Saturation Energy Halos -->
        <radialGradient id="haloGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.78"/>
          <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="haloGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.74"/>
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

        <radialGradient id="cityHorizonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.34"/>
          <stop offset="55%" stop-color="#8ee6cd" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#182220" stop-opacity="0"/>
        </radialGradient>

        <!-- Clip for right hidden sealing shutter (strictly below public-01 top bar) -->
        <clipPath id="shutterBayClip">
          <rect x="836" y="136" width="300" height="280" rx="4"/>
        </clipPath>
      </defs>

      <!-- ================================================================ -->
      <!-- LAYER 0: FLOATING CITY SKYLINE & ATMOSPHERIC DEPTH               -->
      <!-- ================================================================ -->
      <g id="layer-bg">
        <rect x="0" y="0" width="1160" height="460" fill="url(#skyCityBg)"/>

        <!-- Distant Floating City Spires & Terraced Sky Bridges -->
        <g opacity="0.46" fill="#172521" stroke="#3c4c45" stroke-width="1">
          <path d="M 0 118 L 62 118 L 62 72 L 88 54 L 114 72 L 114 118 L 190 118 L 190 62 L 222 44 L 254 62 L 254 118 L 410 118 L 410 56 L 446 36 L 482 56 L 482 118 L 690 118 L 690 68 L 728 48 L 766 68 L 766 118 L 930 118 L 930 50 L 972 28 L 1014 50 L 1014 118 L 1160 118 L 1160 424 L 0 424 Z"/>
        </g>

        <!-- Ambient Energy Horizon Glow (Brightens when city grid restores!) -->
        <ellipse id="sky-energy-glow" cx="980" cy="220" rx="340" ry="180" fill="url(#cityHorizonGlow)" opacity="0.06"/>

        <!-- Distant Sky-Grid Suspension Cables -->
        <g stroke="#444e47" stroke-width="1.2" opacity="0.45" fill="none">
          <path d="M 88 58 Q 260 96 446 42"/>
          <path d="M 446 42 Q 610 92 728 54"/>
          <path d="M 728 54 Q 850 92 972 34"/>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 1: UPPER SKY-GRID TELEMETRY BAR & 5 BEACON LAMPS           -->
      <!-- ================================================================ -->
      <g id="layer-top-bar">
        <rect x="16" y="10" width="1128" height="44" rx="7" fill="#131c1a" stroke="#635943" stroke-width="1.4"/>
        <rect x="22" y="15" width="1116" height="34" rx="5" fill="#182320" stroke="#474133" stroke-width="1"/>

        <!-- Left Matrix Dimension Plaque -->
        <rect x="30" y="20" width="210" height="24" rx="4" fill="#101816" stroke="#9d7948" stroke-width="1.2"/>
        <circle id="grid-led" cx="44" cy="32" r="4" fill="#8ee6cd"/>
        <text x="56" y="35.5" fill="#edcc83" font-size="10.2" font-weight="700" class="svg-mono">MATRIX: r=2 × c=3</text>

        <!-- Center Status Broadcast Plate -->
        <rect id="top-status-bg" x="250" y="19" width="608" height="26" rx="4" fill="#101816" stroke="#635943" stroke-width="1.3"/>
        <circle id="top-led-l" cx="266" cy="32" r="4" fill="#2c3a34"/>
        <text id="top-tag" x="316" y="35.5" text-anchor="middle" fill="#8ee6cd" font-size="10" font-weight="700" class="svg-mono">DEMO GUIDE</text>
        <line x1="366" y1="23" x2="366" y2="41" stroke="#4d4739" stroke-width="1"/>
        <text id="top-banner-text" x="606" y="36" text-anchor="middle" fill="#f4edda" font-size="11.4" font-weight="700" class="svg-sans">教学示意 · 浮空城两街区按行汇聚能源，选出总和最大行（非实机追踪）</text>
        <circle id="top-led-r" cx="842" cy="32" r="4" fill="#2c3a34"/>

        <!-- Right 5 Sky-Grid Beacon Lamps -->
        <g id="sky-lamps">
          <g transform="translate(894, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="glamp-0" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="glamp-glow-0" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(944, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="glamp-1" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="glamp-glow-1" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(994, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="glamp-2" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="glamp-glow-2" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1044, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="glamp-3" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="glamp-glow-3" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
          <g transform="translate(1094, 32)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#141e1b" stroke="#635943" stroke-width="1"/>
            <rect id="glamp-4" x="-13" y="-4" width="26" height="8" rx="2.5" fill="#2c3a34"/>
            <ellipse id="glamp-glow-4" cx="0" cy="4" rx="26" ry="12" fill="url(#haloGreen)" opacity="0"/>
          </g>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 2: THREE-ZONE FLOATING CITY ENERGY SANDBOX (y: 64..422)    -->
      <!-- ================================================================ -->
      <g id="layer-sandbox">
        <!-- ============================================================ -->
        <!-- LEFT-CENTER ZONE: TWO FLOATING CITY ENERGY DISTRICTS (2x3)   -->
        <!-- (x: 16..592)                                                 -->
        <!-- ============================================================ -->
        <rect x="16" y="64" width="576" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="23" y="71" width="562" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <rect x="30" y="75" width="362" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="33" y="78" width="356" height="16" rx="2" fill="#182220"/>
        <text x="211" y="90" text-anchor="middle" fill="#edcc83" font-size="11" font-weight="700" class="svg-sans">浮空城二维能源街区沙盘 · 行(街区) × 列(能源节点)</text>

        <rect id="sandbox-mode-bg" x="402" y="76" width="174" height="20" rx="3" fill="#141d1b" stroke="#635943" stroke-width="1.2"/>
        <text id="sandbox-mode-text" x="489" y="89.5" text-anchor="middle" fill="#8ee6cd" font-size="9.4" font-weight="700" class="svg-sans">教学示意 · 非实机追踪</text>

        <!-- Column Coordinate Axis Strip (col 0, col 1, col 2, Row Sum) -->
        <g font-size="9" font-weight="700" class="svg-mono">
          <rect x="114" y="102" width="96" height="16" rx="3" fill="#121c19" stroke="#4f5a54" stroke-width="0.9"/>
          <text x="162" y="113" text-anchor="middle" fill="#8ee6cd">列 col = 0</text>
          <rect x="226" y="102" width="96" height="16" rx="3" fill="#121c19" stroke="#4f5a54" stroke-width="0.9"/>
          <text x="274" y="113" text-anchor="middle" fill="#8ee6cd">列 col = 1</text>
          <rect x="338" y="102" width="96" height="16" rx="3" fill="#121c19" stroke="#4f5a54" stroke-width="0.9"/>
          <text x="386" y="113" text-anchor="middle" fill="#8ee6cd">列 col = 2</text>
          <rect x="464" y="102" width="110" height="16" rx="3" fill="#1e1b14" stroke="#9d7948" stroke-width="0.9"/>
          <text x="519" y="113" text-anchor="middle" fill="#edcc83">行汇聚总和</text>
        </g>

        <!-- ==================== DISTRICT ROW 0 (1, 2, 3 -> 6) ==================== -->
        <g id="district-row-0" transform="translate(28, 124)">
          <rect id="row0-bg" x="0" y="0" width="552" height="112" rx="7" fill="url(#enamelRecess)" stroke="#5b5441" stroke-width="1.6"/>
          <!-- Architectural Skyline Silhouette for Row 0 District -->
          <path d="M 82 108 L 82 54 L 96 42 L 110 54 L 110 108 M 196 108 L 196 46 L 214 32 L 232 46 L 232 108 M 310 108 L 310 40 L 330 24 L 350 40 L 350 108" fill="#16221e" stroke="#31413a" stroke-width="1"/>
          <ellipse id="row0-win-glow" cx="276" cy="56" rx="260" ry="52" fill="url(#haloSea)" opacity="0"/>

          <!-- Left Row 0 Index Badge -->
          <rect id="row0-idx-box" x="8" y="14" width="66" height="84" rx="5" fill="#16221e" stroke="#8b6938" stroke-width="1.3"/>
          <text x="41" y="34" text-anchor="middle" fill="#8ee6cd" font-size="8.6" font-weight="700" class="svg-mono">ROW</text>
          <text x="41" y="64" text-anchor="middle" fill="#f4edda" font-size="26" font-weight="700" class="svg-mono">0</text>
          <text x="41" y="84" text-anchor="middle" fill="#9ea8a3" font-size="8.2" class="svg-sans">第一街区</text>

          <!-- Continuous Brass Feeder Pipeline Left -> Right -->
          <line x1="86" y1="62" x2="444" y2="62" stroke="#2c3833" stroke-width="10" stroke-linecap="round"/>
          <line id="r0-pipe-core" x1="86" y1="62" x2="444" y2="62" stroke="#635943" stroke-width="3.2"/>

          <!-- Node [0][0] = 1 -->
          <g transform="translate(134, 58)">
            <rect id="n00-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#7c633b" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#8ee6cd" font-size="7.6" class="svg-mono">g[0][0]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#182220" font-size="19" font-weight="700" class="svg-mono">1</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n00-bar" x="-29" y="23" width="15" height="5" rx="1.5" fill="#8ee6cd"/>
          </g>

          <!-- Node [0][1] = 2 -->
          <g transform="translate(246, 58)">
            <rect id="n01-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#7c633b" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#8ee6cd" font-size="7.6" class="svg-mono">g[0][1]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#182220" font-size="19" font-weight="700" class="svg-mono">2</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n01-bar" x="-29" y="23" width="30" height="5" rx="1.5" fill="#8ee6cd"/>
          </g>

          <!-- Node [0][2] = 3 -->
          <g transform="translate(358, 58)">
            <rect id="n02-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#7c633b" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#8ee6cd" font-size="7.6" class="svg-mono">g[0][2]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#182220" font-size="19" font-weight="700" class="svg-mono">3</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n02-bar" x="-29" y="23" width="44" height="5" rx="1.5" fill="#8ee6cd"/>
          </g>

          <!-- Row 0 Collector Manifold (sum = 6) -->
          <g transform="translate(490, 56)">
            <rect id="r0-sum-bg" x="-52" y="-42" width="104" height="84" rx="6" fill="#101816" stroke="#7c633b" stroke-width="1.6"/>
            <text x="0" y="-25" text-anchor="middle" fill="#8ee6cd" font-size="8.6" font-weight="700" class="svg-mono">SUM[0]</text>
            <text id="r0-sum-val" x="0" y="12" text-anchor="middle" fill="#edcc83" font-size="30" font-weight="700" class="svg-mono">0</text>
            <text id="r0-sum-sub" x="0" y="32" text-anchor="middle" fill="#9ea8a3" font-size="8.2" class="svg-mono">1+2+3</text>
          </g>
        </g>

        <!-- ==================== DISTRICT ROW 1 (4, 0, 4 -> 8 WINNER!) ==================== -->
        <g id="district-row-1" transform="translate(28, 246)">
          <rect id="row1-bg" x="0" y="0" width="552" height="112" rx="7" fill="url(#enamelRecess)" stroke="#5b5441" stroke-width="1.6"/>
          <!-- Architectural Skyline Silhouette for Row 1 District -->
          <path d="M 82 108 L 82 36 L 100 20 L 118 36 L 118 108 M 196 108 L 196 68 L 214 58 L 232 68 L 232 108 M 310 108 L 310 36 L 328 20 L 346 36 L 346 108" fill="#16221e" stroke="#31413a" stroke-width="1"/>
          <ellipse id="row1-win-glow" cx="276" cy="56" rx="266" ry="54" fill="url(#haloGreen)" opacity="0"/>

          <!-- Left Row 1 Index Badge -->
          <rect id="row1-idx-box" x="8" y="14" width="66" height="84" rx="5" fill="#16221e" stroke="#8b6938" stroke-width="1.3"/>
          <text x="41" y="34" text-anchor="middle" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-mono">ROW</text>
          <text x="41" y="64" text-anchor="middle" fill="#f4edda" font-size="26" font-weight="700" class="svg-mono">1</text>
          <text x="41" y="84" text-anchor="middle" fill="#9ea8a3" font-size="8.2" class="svg-sans">第二街区</text>

          <!-- Continuous Brass Feeder Pipeline Left -> Right -->
          <line x1="86" y1="62" x2="444" y2="62" stroke="#2c3833" stroke-width="10" stroke-linecap="round"/>
          <line id="r1-pipe-core" x1="86" y1="62" x2="444" y2="62" stroke="#635943" stroke-width="3.2"/>

          <!-- Node [1][0] = 4 -->
          <g transform="translate(134, 58)">
            <rect id="n10-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#7c633b" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#edcc83" font-size="7.6" class="svg-mono">g[1][0]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#182220" font-size="19" font-weight="700" class="svg-mono">4</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n10-bar" x="-29" y="23" width="56" height="5" rx="1.5" fill="#b9f6a1"/>
          </g>

          <!-- Node [1][1] = 0 -->
          <g transform="translate(246, 58)">
            <rect id="n11-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#535c57" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#9ea8a3" font-size="7.6" class="svg-mono">g[1][1]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#4f5b55" font-size="19" font-weight="700" class="svg-mono">0</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n11-bar" x="-29" y="23" width="4" height="5" rx="1.5" fill="#5e6b65"/>
          </g>

          <!-- Node [1][2] = 4 -->
          <g transform="translate(358, 58)">
            <rect id="n12-bg" x="-42" y="-36" width="84" height="72" rx="5" fill="#182521" stroke="#7c633b" stroke-width="1.3"/>
            <rect x="-34" y="-29" width="68" height="14" rx="2" fill="#101816"/>
            <text x="0" y="-19" text-anchor="middle" fill="#edcc83" font-size="7.6" class="svg-mono">g[1][2]</text>
            <rect x="-28" y="-11" width="56" height="28" rx="3" fill="url(#ivoryPlate)" stroke="#6e5630" stroke-width="1"/>
            <text x="0" y="10" text-anchor="middle" fill="#182220" font-size="19" font-weight="700" class="svg-mono">4</text>
            <rect x="-30" y="22" width="60" height="7" rx="2" fill="#101816"/>
            <rect id="n12-bar" x="-29" y="23" width="56" height="5" rx="1.5" fill="#b9f6a1"/>
          </g>

          <!-- Row 1 Collector Manifold (sum = 8) -->
          <g transform="translate(490, 56)">
            <rect id="r1-sum-bg" x="-52" y="-42" width="104" height="84" rx="6" fill="#101816" stroke="#7c633b" stroke-width="1.6"/>
            <text x="0" y="-25" text-anchor="middle" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-mono">SUM[1]</text>
            <text id="r1-sum-val" x="0" y="12" text-anchor="middle" fill="#b9f6a1" font-size="30" font-weight="700" class="svg-mono">0</text>
            <text id="r1-sum-sub" x="0" y="32" text-anchor="middle" fill="#9ea8a3" font-size="8.2" class="svg-mono">4+0+4</text>
          </g>
        </g>

        <!-- Bottom-Left Sandbox Rule & Relay Bar -->
        <g transform="translate(28, 366)">
          <rect x="0" y="0" width="552" height="44" rx="5" fill="#121b18" stroke="#534a39" stroke-width="1.2"/>
          <g transform="translate(28, 32)">
            <rect x="-14" y="-22" width="28" height="28" rx="3" fill="#0d1412" stroke="#534a39" stroke-width="1"/>
            <g id="relay-knife" transform="rotate(-38)">
              <rect x="-2.4" y="-18" width="4.8" height="18" rx="1.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
              <circle cx="0" cy="-18" r="3.4" fill="#fb9873" stroke="#4d2417" stroke-width="0.9"/>
            </g>
            <circle cx="0" cy="0" r="3.4" fill="url(#brassV)" stroke="#4c381e" stroke-width="0.9"/>
            <circle id="relay-led" cx="0" cy="-26" r="2.8" fill="#2c3a34"/>
          </g>
          <circle id="step-led" cx="62" cy="15" r="3.8" fill="#2c3a34"/>
          <text id="step-title" x="72" y="18.5" fill="#edcc83" font-size="10" font-weight="700" class="svg-sans">能源调度沙盘待命</text>
          <text id="step-sub" x="62" y="35" fill="#d9d1be" font-size="9" class="svg-sans">节点能源值原样保留不消耗 · 仅比较各行总和（平局选最早行）</text>
        </g>

        <!-- Dual Brass Collector Bus Pipes bridging Left Sandbox -> Center Selector -->
        <line id="bus-r0-in" x1="572" y1="180" x2="616" y2="180" stroke="#635943" stroke-width="4.5"/>
        <line id="bus-r1-in" x1="572" y1="302" x2="616" y2="302" stroke="#635943" stroke-width="4.5"/>

        <!-- ============================================================ -->
        <!-- CENTER-RIGHT ZONE: CENTRAL POWER DISPATCH SELECTOR (x:604..816) -->
        <!-- ============================================================ -->
        <rect x="604" y="64" width="212" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--line)" stroke-width="2"/>
        <rect x="611" y="71" width="198" height="344" rx="6" fill="none" stroke="#9d7948" stroke-width="1" opacity="0.45"/>

        <rect x="618" y="75" width="184" height="22" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="621" y="78" width="178" height="16" rx="2" fill="#182220"/>
        <text x="710" y="90" text-anchor="middle" fill="#edcc83" font-size="10.6" font-weight="700" class="svg-sans">中央供电选择机构</text>

        <!-- Upper: Mechanical Row-Sum Comparator Balance (y: 108..214) -->
        <g id="comparator-unit" transform="translate(618, 108)">
          <rect id="cmp-bg" x="0" y="0" width="184" height="106" rx="6" fill="#101816" stroke="#635943" stroke-width="1.4"/>
          <text x="92" y="16" text-anchor="middle" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">行总和比较天平</text>

          <!-- Balance Beam Pivot -->
          <g transform="translate(92, 50)">
            <g id="cmp-beam" transform="rotate(0)">
              <rect x="-64" y="-3" width="128" height="6" rx="2.5" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
              <!-- Left Pan (Row 0) -->
              <rect x="-68" y="4" width="38" height="20" rx="3" fill="#192622" stroke="#8ee6cd" stroke-width="1.1"/>
              <text id="cmp-r0-txt" x="-49" y="18" text-anchor="middle" fill="#8ee6cd" font-size="10.5" font-weight="700" class="svg-mono">R0:0</text>
              <!-- Right Pan (Row 1) -->
              <rect x="30" y="4" width="38" height="20" rx="3" fill="#192622" stroke="#edcc83" stroke-width="1.1"/>
              <text id="cmp-r1-txt" x="49" y="18" text-anchor="middle" fill="#edcc83" font-size="10.5" font-weight="700" class="svg-mono">R1:0</text>
            </g>
            <polygon points="-8,28 8,28 0,4" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
            <circle cx="0" cy="0" r="5" fill="#182220" stroke="#edcc83" stroke-width="1.4"/>
          </g>

          <text id="cmp-verdict-text" x="92" y="96" text-anchor="middle" fill="#8ee6cd" font-size="9" font-weight="700" class="svg-mono">严格 &gt; 更新 · 平局选最早</text>
        </g>

        <!-- Lower: Heavy Brass Rotary Busbar Selector Switch (y: 224..410) -->
        <g id="selector-unit" transform="translate(618, 224)">
          <rect id="sel-bg" x="0" y="0" width="184" height="186" rx="6" fill="#111a18" stroke="#534a39" stroke-width="1.4"/>
          <text x="92" y="18" text-anchor="middle" fill="#edcc83" font-size="9.2" font-weight="700" class="svg-sans">供电总线机械选通器</text>

          <!-- Terminal Contacts: ROW 0 (top-left) vs ROW 1 (bottom-left) -->
          <circle id="term-r0" cx="30" cy="64" r="9" fill="#1d2b26" stroke="#8ee6cd" stroke-width="1.6"/>
          <text x="30" y="67.5" text-anchor="middle" fill="#8ee6cd" font-size="9.5" font-weight="700" class="svg-mono">0</text>

          <circle id="term-r1" cx="30" cy="118" r="9" fill="#1d2b26" stroke="#edcc83" stroke-width="1.6"/>
          <text x="30" y="121.5" text-anchor="middle" fill="#edcc83" font-size="9.5" font-weight="700" class="svg-mono">1</text>

          <!-- Rotary Knife Selector Arm (Pivots at 128,91 pointing Left toward 0 or 1!) -->
          <g transform="translate(128, 91)">
            <circle cx="0" cy="0" r="24" fill="#0d1412" stroke="#7c5d2d" stroke-width="1.6"/>
            <ellipse id="sel-halo" cx="0" cy="0" rx="34" ry="34" fill="url(#haloGreen)" opacity="0"/>
            <g id="selector-arm" transform="rotate(0)">
              <rect x="-86" y="-4" width="86" height="8" rx="3" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.1"/>
              <circle cx="-82" cy="0" r="5" fill="#edcc83" stroke="#4c381e" stroke-width="1"/>
            </g>
            <circle cx="0" cy="0" r="10" fill="url(#brassV)" stroke="#4c381e" stroke-width="1.2"/>
            <circle id="sel-center-led" cx="0" cy="0" r="4" fill="#2c3a34"/>
          </g>

          <!-- Selected Plan Plaque -->
          <rect x="14" y="142" width="156" height="32" rx="4" fill="#17231f" stroke="#5b5441" stroke-width="1.1"/>
          <text id="sel-plan-text" x="92" y="162" text-anchor="middle" fill="#f4edda" font-size="11" font-weight="700" class="svg-mono">选通方案: 待定</text>
        </g>

        <!-- Main Output Feeder Conduit from Center Selector -> Right City Core -->
        <line id="bus-city-main" x1="802" y1="315" x2="844" y2="315" stroke="#635943" stroke-width="5.5"/>

        <!-- ============================================================ -->
        <!-- RIGHT ZONE: CITY ENERGY CORE & VERIFICATION (x: 828..1144)   -->
        <!-- ============================================================ -->
        <rect x="828" y="64" width="316" height="358" rx="10" fill="url(#enamelCabinet)" stroke="var(--desk-edge)" stroke-width="2"/>
        <rect x="835" y="71" width="302" height="344" rx="6" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.45"/>

        <rect x="842" y="75" width="288" height="20" rx="3" fill="url(#brassH)" stroke="#4c381e" stroke-width="1"/>
        <rect x="845" y="77.5" width="282" height="15" rx="2" fill="#182220"/>
        <text x="986" y="88.5" text-anchor="middle" fill="#edcc83" font-size="10.6" font-weight="700" class="svg-sans">城市能源调度核心 · 供电验收</text>

        <!-- ALWAYS-VISIBLE PUBLIC SAMPLE 1 STATUS BAR (Strictly ABOVE Sealing Shutter!) -->
        <g id="public-bar" transform="translate(842, 99)">
          <rect x="0" y="0" width="288" height="34" rx="4" fill="#121b18" stroke="#635943" stroke-width="1.2"/>
          <text x="10" y="13.5" fill="#edcc83" font-size="8.6" font-weight="700" class="svg-sans">公开首例 public-01</text>
          <text id="pub-io-line" x="10" y="27" fill="#8ee6cd" font-size="9" class="svg-mono">期望输出: 1 8 (row=1, sum=8)</text>
          <circle id="pub-lamp-halo" cx="232" cy="17" r="14" fill="url(#haloGreen)" opacity="0"/>
          <circle id="pub-lamp" cx="232" cy="17" r="6.8" fill="#2a3832" stroke="#8b693b" stroke-width="1.3"/>
          <text id="pub-lamp-label" x="264" y="20.5" text-anchor="middle" fill="#d9d1be" font-size="8.8" font-weight="700" class="svg-sans">待检</text>
        </g>

        <!-- RIGHT VERIFICATION & CITY CORE BAY (Covered by opaque shutter in hidden_fail!) -->
        <!-- 1. Floating City Skyline & Central Energy Core (y: 142..326) -->
        <g id="city-core-bay" transform="translate(842, 142)">
          <rect id="core-bay-bg" x="0" y="0" width="288" height="184" rx="6" fill="#101816" stroke="#635943" stroke-width="1.4"/>

          <!-- Miniature Floating City Architectural Cluster (Lights up in Stage 4!) -->
          <g id="mini-city-towers">
            <!-- Left Tower -->
            <rect x="18" y="64" width="34" height="68" rx="2" fill="#1b2924" stroke="#535d57" stroke-width="1.1"/>
            <polygon points="18,64 35,44 52,64" fill="#24352e" stroke="#7c633b" stroke-width="1"/>
            <rect id="cwin-0" x="26" y="74" width="18" height="7" rx="1.5" fill="#2a3832"/>
            <rect id="cwin-1" x="26" y="88" width="18" height="7" rx="1.5" fill="#2a3832"/>
            <rect id="cwin-2" x="26" y="102" width="18" height="7" rx="1.5" fill="#2a3832"/>

            <!-- Right Tower -->
            <rect x="236" y="64" width="34" height="68" rx="2" fill="#1b2924" stroke="#535d57" stroke-width="1.1"/>
            <polygon points="236,64 253,44 270,64" fill="#24352e" stroke="#7c633b" stroke-width="1"/>
            <rect id="cwin-3" x="244" y="74" width="18" height="7" rx="1.5" fill="#2a3832"/>
            <rect id="cwin-4" x="244" y="88" width="18" height="7" rx="1.5" fill="#2a3832"/>
            <rect id="cwin-5" x="244" y="102" width="18" height="7" rx="1.5" fill="#2a3832"/>

            <!-- Connecting Energy Conduits from Core to Left/Right Towers -->
            <line id="core-link-l" x1="52" y1="88" x2="104" y2="88" stroke="#454f4a" stroke-width="3"/>
            <line id="core-link-r" x1="184" y1="88" x2="236" y2="88" stroke="#454f4a" stroke-width="3"/>
          </g>

          <!-- Central Rotating City Energy Dispatch Core -->
          <g transform="translate(144, 72)">
            <circle id="city-core-halo" cx="0" cy="0" r="50" fill="url(#haloGreen)" opacity="0"/>
            <g id="city-core-ring" transform="rotate(0)">
              <circle cx="0" cy="0" r="38" fill="none" stroke="url(#brassV)" stroke-width="4.5" stroke-dasharray="16,6"/>
              <circle cx="0" cy="-38" r="3.4" fill="#edcc83"/>
              <circle cx="0" cy="38" r="3.4" fill="#edcc83"/>
            </g>
            <circle id="city-core-orb" cx="0" cy="0" r="24" fill="#182420" stroke="#8b6938" stroke-width="2"/>
            <text id="core-out-val" x="0" y="7" text-anchor="middle" fill="#f4edda" font-size="18" font-weight="700" class="svg-mono">--</text>
          </g>

          <!-- Output Format Banner at Bottom of Core Bay -->
          <rect x="14" y="138" width="260" height="36" rx="4" fill="#17231f" stroke="#534a39" stroke-width="1.1"/>
          <text x="24" y="153" fill="#8ee6cd" font-size="8.4" font-weight="700" class="svg-mono">STDOUT · 供电指令输出</text>
          <text id="stdout-detail" x="24" y="167" fill="#f4edda" font-size="9.6" class="svg-mono">输出: 待定 | 期望: 1 8</text>
        </g>

        <!-- 2. Lower-Right Acceptance Card (y: 334..412) -->
        <rect id="accept-card-bg" x="842" y="334" width="288" height="78" rx="5" fill="#131c1a" stroke="#635943" stroke-width="1.3"/>
        <circle id="accept-halo" cx="864" cy="373" r="16" fill="url(#haloGreen)" opacity="0"/>
        <circle id="accept-led" cx="864" cy="373" r="6" fill="#2a3832" stroke="#8b693b" stroke-width="1.2"/>
        <text id="accept-title" x="880" y="362" fill="#f4edda" font-size="11.2" font-weight="700" class="svg-sans">城市供电方案待检</text>
        <text id="accept-line1" x="880" y="381" fill="#8ee6cd" font-size="9.2" class="svg-mono">期望: 行 1 · 总和 8</text>
        <text id="accept-line2" x="880" y="399" fill="#c9be9e" font-size="8.6" class="svg-sans">允许不同正确算法 · 仅按结果验收</text>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 3: ROW ENERGY FLOW PULSES & FAULT OVERLAYS                 -->
      <!-- ================================================================ -->
      <g id="layer-overlays">
        <!-- Row 0 Left-to-Right Energy Flow Pulse -->
        <g id="flow-r0" transform="translate(162, 186)" opacity="0">
          <circle cx="0" cy="0" r="18" fill="url(#haloSea)" opacity="0.75"/>
          <rect x="-18" y="-11" width="36" height="22" rx="11" fill="#182220" stroke="#8ee6cd" stroke-width="1.8"/>
          <text id="flow-r0-txt" x="0" y="4" text-anchor="middle" fill="#8ee6cd" font-size="11" font-weight="700" class="svg-mono">1</text>
        </g>

        <!-- Row 1 Left-to-Right Energy Flow Pulse -->
        <g id="flow-r1" transform="translate(162, 308)" opacity="0">
          <circle cx="0" cy="0" r="18" fill="url(#haloGreen)" opacity="0.75"/>
          <rect x="-18" y="-11" width="36" height="22" rx="11" fill="#182220" stroke="#b9f6a1" stroke-width="1.8"/>
          <text id="flow-r1-txt" x="0" y="4" text-anchor="middle" fill="#b9f6a1" font-size="11" font-weight="700" class="svg-mono">4</text>
        </g>

        <!-- Runtime Error Grid Mechanical Brake -->
        <g id="grid-brake" transform="translate(710, 250)" opacity="0">
          <rect x="-28" y="-44" width="56" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <rect x="-28" y="34" width="56" height="10" rx="2" fill="#fb9873" stroke="#5a2919" stroke-width="1.1"/>
          <g id="brake-sparks" opacity="0" stroke="#edcc83" stroke-width="1.8" stroke-linecap="round">
            <line x1="-32" y1="-34" x2="-46" y2="-48"/><line x1="32" y1="-34" x2="46" y2="-48"/>
            <line x1="-32" y1="34" x2="-46" y2="48"/><line x1="32" y1="34" x2="46" y2="48"/>
          </g>
        </g>

        <!-- Compile Error Cold Lockout Overlay (1.15s) -->
        <g id="compile-lock-overlay" opacity="0">
          <g id="compile-bolt-bar" transform="translate(0, -36)">
            <rect x="190" y="184" width="440" height="12" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="190" y="304" width="440" height="12" rx="2" fill="url(#steelV)" stroke="#fb9873" stroke-width="1.3"/>
            <rect x="288" y="206" width="244" height="88" rx="6" fill="#191514" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="294" y="212" width="232" height="76" rx="4" fill="none" stroke="#9d7948" stroke-width="1" stroke-dasharray="4,3"/>
            <text x="410" y="240" text-anchor="middle" fill="#fb9873" font-size="15" font-weight="700" class="svg-sans" letter-spacing="0.08em">冷态锁止 · 编译失败</text>
            <text x="410" y="262" text-anchor="middle" fill="#f4edda" font-size="11" class="svg-sans">城市能源调度网未通电 · 未执行运算</text>
            <text x="410" y="278" text-anchor="middle" fill="#9d7948" font-size="9.5" class="svg-mono">COLD LOCKED · COMPILE REJECTED</text>
          </g>
        </g>

        <!-- Runtime Error Brake Banner -->
        <g id="runtime-brake-overlay" opacity="0">
          <rect x="284" y="210" width="252" height="80" rx="6" fill="#1d1816" stroke="#fb9873" stroke-width="2"/>
          <text x="410" y="238" text-anchor="middle" fill="#fb9873" font-size="14.5" font-weight="700" class="svg-sans" letter-spacing="0.08em">机械抱闸 · 运行中断</text>
          <text x="410" y="259" text-anchor="middle" fill="#f4edda" font-size="10.8" class="svg-sans">能源管网调度中途刹停 · 供电中止</text>
          <text x="410" y="276" text-anchor="middle" fill="#9d7948" font-size="9.2" class="svg-sans">未定位具体错误原因，请检查数组下标边界</text>
        </g>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 4: 100% OPAQUE BRASS SEALING SHUTTER FOR hidden_fail       -->
      <!-- ================================================================ -->
      <g id="layer-seal-shutter">
        <g clip-path="url(#shutterBayClip)">
          <g id="hidden-seal-shutter" transform="translate(0, -286)">
            <rect x="836" y="136" width="300" height="280" fill="#261d13"/>
            <rect x="838" y="138" width="296" height="276" rx="4" fill="url(#shutterBrass)" stroke="#3b2b15" stroke-width="2.2"/>
            <g stroke="#4a361b" stroke-width="1.5">
              <line x1="840" y1="164" x2="1132" y2="164"/>
              <line x1="840" y1="190" x2="1132" y2="190"/>
              <line x1="840" y1="364" x2="1132" y2="364"/>
              <line x1="840" y1="390" x2="1132" y2="390"/>
            </g>
            <g fill="#edcc83" stroke="#4a361b" stroke-width="1">
              <circle cx="854" cy="151" r="4"/><circle cx="1118" cy="151" r="4"/>
              <circle cx="854" cy="402" r="4"/><circle cx="1118" cy="402" r="4"/>
            </g>
            <!-- Sealed Central Plate: ONLY passed/total + sealed warning -->
            <rect x="858" y="208" width="256" height="134" rx="6" fill="#182220" stroke="#edcc83" stroke-width="2"/>
            <text x="986" y="234" text-anchor="middle" fill="#edcc83" font-size="11.5" font-weight="700" class="svg-sans" letter-spacing="0.05em">隐藏测例区 · 密封隔板已闭合</text>
            <text id="sealed-count-text" x="986" y="282" text-anchor="middle" fill="#f4edda" font-size="34" font-weight="700" class="svg-mono">1 / 8</text>
            <text x="986" y="304" text-anchor="middle" fill="#9d7948" font-size="9.8" class="svg-mono">passed / total · 离线模拟预览</text>
            <rect x="906" y="314" width="160" height="17" rx="8.5" fill="#2d1b16" stroke="#fb9873" stroke-width="1.2"/>
            <text x="986" y="326" text-anchor="middle" fill="#fb9873" font-size="9.5" font-weight="700" class="svg-sans">密封告警 · 隐藏细节不可见</text>
            <rect x="941" y="398" width="90" height="9" rx="3.5" fill="#edcc83" stroke="#4a361b" stroke-width="1"/>
          </g>
        </g>
        <rect x="836" y="133" width="300" height="6" rx="2" fill="url(#brassV)" stroke="#4c381e" stroke-width="1"/>
      </g>

      <!-- ================================================================ -->
      <!-- LAYER 5: FOREGROUND WORKBENCH BRASS PLINTH (y: 424..460)         -->
      <!-- ================================================================ -->
      <g id="layer-fg">
        <rect x="0" y="424" width="1160" height="36" fill="url(#deskPlinth)"/>
        <line x1="0" y1="424" x2="1160" y2="424" stroke="#edcc83" stroke-width="1.8" opacity="0.78"/>

        <rect x="16" y="433" width="576" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="304" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE I &amp; II · Row 0: [1, 2, 3]→6 | Row 1: [4, 0, 4]→8 (节点值不消耗)</text>

        <rect x="604" y="433" width="212" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text x="710" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE III · 选通最大行 1</text>

        <rect x="828" y="433" width="316" height="18" rx="3" fill="#182220" stroke="#9d7948" stroke-width="1"/>
        <text id="bench-right-note" x="986" y="445.5" text-anchor="middle" fill="#d9cca8" font-size="9.8" class="svg-mono">STAGE IV · 输出 1 8 · 城市供电恢复</text>
      </g>
    </svg>
`,me=`<svg id="boss-stage" viewBox="0 0 1160 475" width="1160" height="475" role="img" aria-label="C Genesis E-A9-03 天穹之城代码城市最终章交互动画">
      <defs>
        <!-- Sky & Atmosphere Gradients -->
        <linearGradient id="sky-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d1413"/>
          <stop offset="48%" stop-color="#172320"/>
          <stop offset="82%" stop-color="#22312a"/>
          <stop offset="100%" stop-color="#141d1b"/>
        </linearGradient>

        <radialGradient id="genesis-aurora" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#b9f6a1" stop-opacity="0.34"/>
          <stop offset="32%" stop-color="#8ee6cd" stop-opacity="0.18"/>
          <stop offset="68%" stop-color="#edcc83" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#182220" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="core-radial-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f4edda" stop-opacity="0.95"/>
          <stop offset="28%" stop-color="#b9f6a1" stop-opacity="0.72"/>
          <stop offset="62%" stop-color="#8ee6cd" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="rust-radial-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb9873" stop-opacity="0.58"/>
          <stop offset="55%" stop-color="#fb9873" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#fb9873" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="gold-beacon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#edcc83" stop-opacity="0.75"/>
          <stop offset="55%" stop-color="#9d7948" stop-opacity="0.20"/>
          <stop offset="100%" stop-color="#9d7948" stop-opacity="0"/>
        </radialGradient>

        <!-- Metallic Brass & Architectural Gradients -->
        <linearGradient id="brass-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#edcc83"/>
          <stop offset="35%" stop-color="#b58d53"/>
          <stop offset="78%" stop-color="#7c5e35"/>
          <stop offset="100%" stop-color="#4e3c25"/>
        </linearGradient>

        <linearGradient id="brass-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#695131"/>
          <stop offset="28%" stop-color="#b48d55"/>
          <stop offset="50%" stop-color="#edcc83"/>
          <stop offset="74%" stop-color="#9d7948"/>
          <stop offset="100%" stop-color="#574329"/>
        </linearGradient>

        <linearGradient id="hull-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2a3931"/>
          <stop offset="45%" stop-color="#1d2824"/>
          <stop offset="100%" stop-color="#111816"/>
        </linearGradient>

        <linearGradient id="tower-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1c2724"/>
          <stop offset="22%" stop-color="#2a3a32"/>
          <stop offset="55%" stop-color="#233029"/>
          <stop offset="85%" stop-color="#1a2420"/>
          <stop offset="100%" stop-color="#131b18"/>
        </linearGradient>

        <linearGradient id="gauge-fill-0" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#5ca98f"/>
          <stop offset="55%" stop-color="#8ee6cd"/>
          <stop offset="100%" stop-color="#b9f6a1"/>
        </linearGradient>

        <linearGradient id="gauge-fill-1" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#9d7948"/>
          <stop offset="55%" stop-color="#edcc83"/>
          <stop offset="100%" stop-color="#f4edda"/>
        </linearGradient>

        <linearGradient id="gauge-fill-2" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#579c6e"/>
          <stop offset="55%" stop-color="#b4efa3"/>
          <stop offset="100%" stop-color="#f4edda"/>
        </linearGradient>

        <linearGradient id="pipe-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#edcc83"/>
          <stop offset="45%" stop-color="#9d7948"/>
          <stop offset="100%" stop-color="#524028"/>
        </linearGradient>

        <linearGradient id="energy-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.85"/>
          <stop offset="50%" stop-color="#b9f6a1" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#edcc83" stop-opacity="0.1"/>
        </linearGradient>

        <linearGradient id="plaque-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e2a25" stop-opacity="0.96"/>
          <stop offset="50%" stop-color="#16201d" stop-opacity="0.97"/>
          <stop offset="100%" stop-color="#222d26" stop-opacity="0.96"/>
        </linearGradient>

        <linearGradient id="cloud-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0"/>
          <stop offset="50%" stop-color="#8ee6cd" stop-opacity="0.09"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </linearGradient>

        <linearGradient id="obs-beam-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#8ee6cd" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#8ee6cd" stop-opacity="0"/>
        </linearGradient>

        <linearGradient id="sealed-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b3732"/>
          <stop offset="50%" stop-color="#1c2522"/>
          <stop offset="100%" stop-color="#141c1a"/>
        </linearGradient>

        <pattern id="hazard-stripes" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="16" height="16" fill="#232c28"/>
          <rect width="7" height="16" fill="#fb9873" fill-opacity="0.28"/>
        </pattern>
      </defs>

      <!-- =========================================================
           LAYER 0: DEEP SKY, ASTROLABE BLUEPRINT, CLOUDS & HORIZON
           ========================================================= -->
      <g id="layer-sky">
        <rect x="0" y="0" width="1160" height="475" fill="url(#sky-bg)"/>

        <!-- Genesis Zenith Aurora (intensifies in Act 3) -->
        <ellipse id="sky-aurora" cx="580" cy="235" rx="620" ry="270" fill="url(#genesis-aurora)" opacity="0.22"/>

        <!-- Subtle Celestial Astrolabe / Engineering Blueprint Arcs -->
        <g id="celestial-grid" opacity="0.22" fill="none" stroke="#9d7948">
          <circle cx="580" cy="255" r="215" stroke-width="0.8" stroke-dasharray="4 8"/>
          <circle cx="580" cy="255" r="320" stroke-width="0.7" stroke-dasharray="10 14"/>
          <circle cx="580" cy="255" r="440" stroke-width="0.6" stroke-dasharray="2 10"/>
          <line x1="120" y1="255" x2="1040" y2="255" stroke-width="0.5" stroke-dasharray="3 9"/>
          <line x1="580" y1="15" x2="580" y2="465" stroke-width="0.5" stroke-dasharray="3 9"/>
        </g>

        <!-- Static Twilight Stars -->
        <g id="starfield" fill="#f4edda">
          <circle cx="88" cy="48" r="1.1" opacity="0.45"/>
          <circle cx="168" cy="96" r="1.4" opacity="0.55"/>
          <circle cx="285" cy="44" r="1.0" opacity="0.4"/>
          <circle cx="348" cy="78" r="1.5" opacity="0.6"/>
          <circle cx="430" cy="36" r="1.2" opacity="0.45"/>
          <circle cx="728" cy="42" r="1.3" opacity="0.5"/>
          <circle cx="814" cy="70" r="1.1" opacity="0.45"/>
          <circle cx="904" cy="46" r="1.4" opacity="0.55"/>
          <circle cx="1045" cy="98" r="1.2" opacity="0.5"/>
          <circle cx="1102" cy="54" r="1.0" opacity="0.4"/>
          <circle cx="62" cy="144" r="1.1" opacity="0.35"/>
          <circle cx="1090" cy="156" r="1.2" opacity="0.4"/>
        </g>

        <!-- Drifting Cloud Strata -->
        <g id="clouds-far" opacity="0.65">
          <rect x="40" y="135" width="320" height="16" rx="8" fill="url(#cloud-grad)"/>
          <rect x="740" y="112" width="350" height="18" rx="9" fill="url(#cloud-grad)"/>
          <rect x="290" y="388" width="420" height="22" rx="11" fill="url(#cloud-grad)"/>
        </g>
        <g id="clouds-near" opacity="0.55">
          <rect x="80" y="352" width="290" height="20" rx="10" fill="url(#cloud-grad)"/>
          <rect x="810" y="368" width="310" height="20" rx="10" fill="url(#cloud-grad)"/>
        </g>

        <!-- Distant Floating City Clusters (远景城市群) -->
        <g id="far-cities" opacity="0.72">
          <!-- Far Left Floating City Silhouette -->
          <g transform="translate(52, 165)">
            <polygon points="0,34 116,34 86,62 28,62" fill="#1b2723" stroke="#4c4637" stroke-width="1"/>
            <polygon points="44,62 72,62 58,82" fill="#151e1b"/>
            <rect x="14" y="14" width="16" height="20" fill="#202e28"/>
            <rect x="34" y="4" width="22" height="30" fill="#25342d"/>
            <polygon points="45,-12 52,4 38,4" fill="#2b3c34"/>
            <rect x="62" y="12" width="18" height="22" fill="#202e28"/>
            <rect x="85" y="19" width="15" height="15" fill="#1c2924"/>
            <g id="far-city-lights-l" fill="#edcc83" opacity="0.2">
              <rect x="39" y="10" width="3" height="3"/>
              <rect x="46" y="10" width="3" height="3"/>
              <rect x="39" y="18" width="3" height="3"/>
              <rect x="67" y="18" width="3" height="3"/>
              <circle cx="45" cy="-12" r="1.8" fill="#8ee6cd"/>
            </g>
          </g>
          <!-- Far Right Floating City Silhouette -->
          <g transform="translate(992, 152)">
            <polygon points="0,38 122,38 92,68 30,68" fill="#1b2723" stroke="#4c4637" stroke-width="1"/>
            <polygon points="46,68 76,68 61,88" fill="#151e1b"/>
            <rect x="16" y="16" width="18" height="22" fill="#202e28"/>
            <rect x="40" y="6" width="20" height="32" fill="#24332c"/>
            <rect x="66" y="0" width="22" height="38" fill="#283830"/>
            <polygon points="77,-14 84,0 70,0" fill="#2e4037"/>
            <rect x="93" y="20" width="16" height="18" fill="#1c2924"/>
            <g id="far-city-lights-r" fill="#edcc83" opacity="0.2">
              <rect x="45" y="14" width="3" height="3"/>
              <rect x="72" y="8" width="3" height="3"/>
              <rect x="79" y="8" width="3" height="3"/>
              <rect x="72" y="18" width="3" height="3"/>
              <circle cx="77" cy="-14" r="1.8" fill="#8ee6cd"/>
            </g>
          </g>
        </g>

        <!-- Distant & Departure Fleet Airships (远景舰队) -->
        <g id="fleet-ships">
          <!-- Ship 1 (Right Fleet Port Flagship) -->
          <g id="ship-1" transform="translate(965, 212)">
            <ellipse cx="0" cy="-6" rx="22" ry="6.5" fill="#2b3a32" stroke="#9d7948" stroke-width="1"/>
            <path d="M-16,1 L16,1 L10,6 L-12,6 Z" fill="#635943"/>
            <line x1="-10" y1="0" x2="-10" y2="-4" stroke="#edcc83" stroke-width="0.9"/>
            <line x1="8" y1="0" x2="8" y2="-4" stroke="#edcc83" stroke-width="0.9"/>
            <circle cx="-22" cy="-6" r="2.2" fill="#8ee6cd" class="ship-thruster"/>
          </g>
          <!-- Ship 2 (Upper Right Frigate) -->
          <g id="ship-2" transform="translate(1025, 185)">
            <ellipse cx="0" cy="-5" rx="16" ry="5" fill="#27352e" stroke="#9d7948" stroke-width="0.9"/>
            <path d="M-11,1 L11,1 L7,5 L-8,5 Z" fill="#635943"/>
            <circle cx="-16" cy="-5" r="1.8" fill="#b9f6a1" class="ship-thruster"/>
          </g>
          <!-- Ship 3 (Left Patrol Corvette) -->
          <g id="ship-3" transform="translate(132, 232)">
            <ellipse cx="0" cy="-5" rx="17" ry="5.2" fill="#27352e" stroke="#9d7948" stroke-width="0.9"/>
            <path d="M-12,1 L12,1 L8,5 L-9,5 Z" fill="#635943"/>
            <circle cx="17" cy="-5" r="1.8" fill="#8ee6cd" class="ship-thruster"/>
          </g>
          <!-- Ship 4 (High Sky Escort) -->
          <g id="ship-4" transform="translate(870, 96)">
            <ellipse cx="0" cy="-4" rx="13" ry="3.8" fill="#233029" stroke="#9d7948" stroke-width="0.8"/>
            <path d="M-8,1 L8,1 L5,4 L-6,4 Z" fill="#635943"/>
            <circle cx="-13" cy="-4" r="1.5" fill="#edcc83" class="ship-thruster"/>
          </g>
          <!-- Ship 5 (Left Horizon Escort) -->
          <g id="ship-5" transform="translate(212, 114)">
            <ellipse cx="0" cy="-4" rx="12" ry="3.6" fill="#233029" stroke="#9d7948" stroke-width="0.8"/>
            <path d="M-8,1 L8,1 L5,4 L-6,4 Z" fill="#635943"/>
            <circle cx="12" cy="-4" r="1.4" fill="#b9f6a1" class="ship-thruster"/>
          </g>
        </g>
      </g>

      <!-- =========================================================
           LAYER 1: FLOATING MAIN ISLAND, WING-PLATES & ENERGY CORE
           ========================================================= -->
      <g id="layer-floating-island">
        <!-- Left Mechanical Wing-Plate (浮空平台展开机械翼板 - 左) -->
        <g id="wing-left" transform="translate(230, 336) rotate(0)">
          <polygon points="0,-10 -128,-24 -152,-8 -118,16 0,14" fill="#1e2a25" stroke="#9d7948" stroke-width="1.4"/>
          <polygon points="-14,-4 -116,-14 -132,-5 -106,8 -14,7" fill="#293931" stroke="#635943" stroke-width="0.9"/>
          <!-- Inner glowing energy vane -->
          <polygon id="wing-vane-l" points="-24,-1 -112,-9 -122,-4 -102,4 -24,3" fill="#8ee6cd" opacity="0.18"/>
          <circle cx="-6" cy="2" r="6" fill="url(#brass-v)" stroke="#edcc83" stroke-width="1"/>
          <line x1="-22" y1="-8" x2="-110" y2="-16" stroke="#edcc83" stroke-width="0.8" opacity="0.6"/>
        </g>

        <!-- Right Mechanical Wing-Plate (浮空平台展开机械翼板 - 右) -->
        <g id="wing-right" transform="translate(930, 336) rotate(0)">
          <polygon points="0,-10 128,-24 152,-8 118,16 0,14" fill="#1e2a25" stroke="#9d7948" stroke-width="1.4"/>
          <polygon points="14,-4 116,-14 132,-5 106,8 14,7" fill="#293931" stroke="#635943" stroke-width="0.9"/>
          <polygon id="wing-vane-r" points="24,-1 112,-9 122,-4 102,4 24,3" fill="#8ee6cd" opacity="0.18"/>
          <circle cx="6" cy="2" r="6" fill="url(#brass-v)" stroke="#edcc83" stroke-width="1"/>
          <line x1="22" y1="-8" x2="110" y2="-16" stroke="#edcc83" stroke-width="0.8" opacity="0.6"/>
        </g>

        <!-- Flanking Floating Sub-Platforms (浮空平台) -->
        <g id="sub-plat-left" transform="translate(94, 286)">
          <polygon points="0,0 56,0 44,18 12,18" fill="#233029" stroke="#9d7948" stroke-width="1.2"/>
          <polygon points="16,18 40,18 28,32" fill="#17211e" stroke="#635943" stroke-width="1"/>
          <rect x="12" y="-12" width="10" height="12" fill="#2b3b33" stroke="#635943" stroke-width="0.8"/>
          <rect x="28" y="-18" width="14" height="18" fill="#233029" stroke="#9d7948" stroke-width="0.8"/>
          <circle cx="28" cy="29" r="3" fill="#8ee6cd" id="sub-glow-l" opacity="0.3"/>
        </g>
        <g id="sub-plat-right" transform="translate(1010, 286)">
          <polygon points="0,0 56,0 44,18 12,18" fill="#233029" stroke="#9d7948" stroke-width="1.2"/>
          <polygon points="16,18 40,18 28,32" fill="#17211e" stroke="#635943" stroke-width="1"/>
          <rect x="14" y="-18" width="14" height="18" fill="#233029" stroke="#9d7948" stroke-width="0.8"/>
          <rect x="34" y="-11" width="10" height="11" fill="#2b3b33" stroke="#635943" stroke-width="0.8"/>
          <circle cx="28" cy="29" r="3" fill="#8ee6cd" id="sub-glow-r" opacity="0.3"/>
        </g>

        <!-- Main Floating Island Terraced Hull (中央浮空城主岛) -->
        <g id="main-island-hull">
          <!-- Lower Basalt-Alloy Keel -->
          <polygon points="160,328 1000,328 930,368 830,398 700,422 580,450 460,422 330,398 230,368" fill="url(#hull-dark)" stroke="#635943" stroke-width="1.6"/>
          <!-- Brass Structural Ribs -->
          <g stroke="#9d7948" stroke-width="1.2" opacity="0.72" fill="none">
            <path d="M230,328 L290,384 L385,408"/>
            <path d="M930,328 L870,384 L775,408"/>
            <path d="M350,328 L415,406 L495,430"/>
            <path d="M810,328 L745,406 L665,430"/>
            <line x1="230" y1="368" x2="930" y2="368" stroke="#635943" stroke-dasharray="6 4"/>
          </g>
          <!-- Levitation Thruster Cones -->
          <g id="island-thrusters">
            <polygon points="300,392 328,392 322,406 306,406" fill="#26332c" stroke="#9d7948" stroke-width="1"/>
            <polygon points="832,392 860,392 854,406 838,406" fill="#26332c" stroke="#9d7948" stroke-width="1"/>
            <polygon points="562,444 598,444 590,458 570,458" fill="#26332c" stroke="#edcc83" stroke-width="1.1"/>
            <ellipse id="thruster-flame-l" cx="314" cy="412" rx="10" ry="6" fill="url(#core-radial-glow)" opacity="0.25"/>
            <ellipse id="thruster-flame-r" cx="846" cy="412" rx="10" ry="6" fill="url(#core-radial-glow)" opacity="0.25"/>
            <ellipse id="thruster-flame-c" cx="580" cy="462" rx="22" ry="9" fill="url(#core-radial-glow)" opacity="0.32"/>
          </g>
          <!-- Main Upper Terrace Deck -->
          <rect x="148" y="316" width="864" height="14" rx="2" fill="url(#brass-v)" stroke="#edcc83" stroke-width="0.9"/>
          <rect x="172" y="308" width="816" height="9" fill="#25342c" stroke="#635943" stroke-width="1"/>
        </g>

        <!-- Central City Energy Core (城市能源核心) -->
        <g id="city-energy-core">
          <!-- Vertical Power Conduit Spine feeding Command Tower -->
          <rect x="568" y="185" width="24" height="165" fill="#17221e" stroke="#635943" stroke-width="1.2"/>
          <rect id="core-spine-beam" x="574" y="188" width="12" height="160" fill="url(#energy-beam)" opacity="0.25"/>

          <!-- Recessed Core Reactor Chamber -->
          <circle cx="580" cy="368" r="52" fill="#101816" stroke="#9d7948" stroke-width="2.2"/>
          <circle cx="580" cy="368" r="46" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="3 4"/>

          <!-- Core Ambient Glow -->
          <circle id="core-ambient-glow" cx="580" cy="368" r="76" fill="url(#core-radial-glow)" opacity="0.25"/>

          <!-- Outer Rotating Brass-Emerald Energy Ring -->
          <g id="core-ring-outer" transform="translate(580, 368) rotate(0)">
            <circle cx="0" cy="0" r="42" fill="none" stroke="#edcc83" stroke-width="2.4" stroke-dasharray="14 8"/>
            <circle cx="0" cy="-42" r="3" fill="#b9f6a1"/>
            <circle cx="42" cy="0" r="3" fill="#b9f6a1"/>
            <circle cx="0" cy="42" r="3" fill="#b9f6a1"/>
            <circle cx="-42" cy="0" r="3" fill="#b9f6a1"/>
          </g>

          <!-- Middle Counter-Rotating Ring -->
          <g id="core-ring-mid" transform="translate(580, 368) rotate(0)">
            <circle cx="0" cy="0" r="31" fill="none" stroke="#8ee6cd" stroke-width="2" stroke-dasharray="8 6"/>
            <line x1="-31" y1="0" x2="-24" y2="0" stroke="#edcc83" stroke-width="2"/>
            <line x1="24" y1="0" x2="31" y2="0" stroke="#edcc83" stroke-width="2"/>
            <line x1="0" y1="-31" x2="0" y2="-24" stroke="#edcc83" stroke-width="2"/>
            <line x1="0" y1="24" x2="0" y2="31" stroke="#edcc83" stroke-width="2"/>
          </g>

          <!-- Inner Stabilizer Ring -->
          <g id="core-ring-inner" transform="translate(580, 368) rotate(0)">
            <circle cx="0" cy="0" r="20" fill="none" stroke="#b9f6a1" stroke-width="1.6" stroke-dasharray="5 4"/>
          </g>

          <!-- Core Plasma Orb -->
          <circle id="core-orb" cx="580" cy="368" r="12" fill="#8ee6cd" opacity="0.45"/>
          <circle id="core-orb-center" cx="580" cy="368" r="6" fill="#f4edda" opacity="0.5"/>
          <text x="580" y="434" text-anchor="middle" font-size="9.5" fill="#edcc83" letter-spacing="1.6" opacity="0.88">城市能源核心 · CORE</text>
        </g>
      </g>

      <!-- =========================================================
           LAYER 2: NINE-CHAPTER CITY ENGINEERING DISTRICTS
           ========================================================= -->
      <g id="layer-districts">
        <!-- 1. Energy District (能源区 - Far Left) -->
        <g id="dist-energy">
          <rect x="156" y="246" width="52" height="62" fill="#1d2924" stroke="#635943" stroke-width="1.2"/>
          <rect x="164" y="226" width="14" height="20" fill="#25352d" stroke="#9d7948" stroke-width="1"/>
          <rect x="186" y="232" width="14" height="14" fill="#25352d" stroke="#9d7948" stroke-width="1"/>
          <!-- Capacitor Coils -->
          <line x1="171" y1="214" x2="171" y2="226" stroke="#edcc83" stroke-width="1.6"/>
          <circle id="dist-energy-orb" cx="171" cy="212" r="4.5" fill="#8ee6cd" opacity="0.22"/>
          <!-- Spinning Flywheel -->
          <g id="energy-flywheel" transform="translate(182, 278) rotate(0)">
            <circle cx="0" cy="0" r="14" fill="#151f1c" stroke="#9d7948" stroke-width="1.6"/>
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#edcc83" stroke-width="1.2"/>
            <line x1="0" y1="-13" x2="0" y2="13" stroke="#edcc83" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="3.5" fill="#edcc83"/>
          </g>
          <g id="dist-energy-lights" fill="#b9f6a1" opacity="0.16">
            <rect x="161" y="252" width="6" height="4"/>
            <rect x="171" y="252" width="6" height="4"/>
            <rect x="195" y="252" width="6" height="4"/>
            <rect x="161" y="296" width="42" height="4" rx="1"/>
          </g>
          <text x="182" y="305" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">能源区</text>
        </g>

        <!-- 2. Observatory Dome (观测穹顶 - Upper Left) -->
        <g id="dist-observatory">
          <rect x="214" y="234" width="54" height="74" fill="#202d27" stroke="#635943" stroke-width="1.2"/>
          <!-- Hemispherical Brass Dome -->
          <path d="M214,234 A27,27 0 0,1 268,234 Z" fill="#2b3a32" stroke="#9d7948" stroke-width="1.4"/>
          <path d="M226,234 A15,27 0 0,1 256,234" fill="none" stroke="#635943" stroke-width="1"/>
          <!-- Telescope Barrel & Scan Beam -->
          <g id="obs-telescope" transform="translate(241, 218) rotate(-32)">
            <rect x="0" y="-3" width="24" height="6" rx="1.5" fill="url(#brass-v)" stroke="#edcc83" stroke-width="0.8"/>
            <polygon id="obs-scan-beam" points="24,-3 128,-24 128,16 24,3" fill="url(#obs-beam-grad)" opacity="0"/>
          </g>
          <g id="dist-obs-lights" fill="#8ee6cd" opacity="0.18">
            <rect x="223" y="244" width="8" height="10" rx="4"/>
            <rect x="237" y="244" width="8" height="10" rx="4"/>
            <rect x="251" y="244" width="8" height="10" rx="4"/>
          </g>
          <text x="241" y="270" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">观测穹顶</text>
        </g>

        <!-- 3. Memory Maintenance Station (内存维修站 - Lower Mid-Left) -->
        <g id="dist-memory">
          <rect x="216" y="276" width="96" height="32" fill="#1a2521" stroke="#9d7948" stroke-width="1.1"/>
          <g id="mem-cells" opacity="0.22">
            <rect x="223" y="282" width="8" height="12" rx="1" fill="#8ee6cd"/>
            <rect x="234" y="282" width="8" height="12" rx="1" fill="#b9f6a1"/>
            <rect x="245" y="282" width="8" height="12" rx="1" fill="#8ee6cd"/>
            <rect x="256" y="282" width="8" height="12" rx="1" fill="#edcc83"/>
            <rect x="267" y="282" width="8" height="12" rx="1" fill="#b9f6a1"/>
            <rect x="278" y="282" width="8" height="12" rx="1" fill="#8ee6cd"/>
            <rect x="289" y="282" width="8" height="12" rx="1" fill="#b9f6a1"/>
            <rect x="300" y="282" width="6" height="12" rx="1" fill="#edcc83"/>
          </g>
          <text x="264" y="304" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">内存维修站</text>
        </g>

        <!-- 4. Automation Workshop & Industrial Cluster (自动化工坊 / 工业建筑群) -->
        <g id="dist-workshop">
          <polygon points="274,238 292,224 292,238 310,224 310,238 326,224 326,276 274,276" fill="#233029" stroke="#635943" stroke-width="1.1"/>
          <rect x="282" y="202" width="7" height="28" fill="#2d3b33" stroke="#9d7948" stroke-width="0.9"/>
          <!-- External Rotating Gear -->
          <g id="workshop-gear" transform="translate(302, 256) rotate(0)">
            <circle cx="0" cy="0" r="10" fill="#182220" stroke="#edcc83" stroke-width="1.5" stroke-dasharray="3.5 2.8"/>
            <circle cx="0" cy="0" r="4" fill="#9d7948"/>
          </g>
          <g id="dist-workshop-lights" fill="#edcc83" opacity="0.18">
            <rect x="280" y="245" width="7" height="6"/>
            <rect x="315" y="245" width="7" height="6"/>
            <rect x="280" y="260" width="7" height="6"/>
          </g>
          <text x="300" y="273" text-anchor="middle" font-size="7.8" fill="#edcc83" opacity="0.85">自动化工坊</text>
        </g>

        <!-- 5. Archives & Records Facility (档案管理设施 - Mid-Right) -->
        <g id="dist-archives">
          <rect x="842" y="230" width="68" height="78" fill="#212e28" stroke="#635943" stroke-width="1.2"/>
          <polygon points="838,230 876,210 914,230" fill="#2c3b33" stroke="#9d7948" stroke-width="1.2"/>
          <g id="dist-archives-lights" fill="#edcc83" opacity="0.18">
            <rect x="850" y="240" width="7" height="14"/>
            <rect x="862" y="240" width="7" height="14"/>
            <rect x="874" y="240" width="7" height="14"/>
            <rect x="886" y="240" width="7" height="14"/>
            <rect x="898" y="240" width="7" height="14"/>
            <rect x="850" y="262" width="55" height="6" rx="1" fill="#f4edda"/>
            <rect x="850" y="274" width="55" height="6" rx="1" fill="#b9f6a1"/>
          </g>
          <text x="876" y="302" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">档案管理设施</text>
        </g>

        <!-- 6. Communications Tower & Signal Waves (通讯天线 / 通讯塔) -->
        <g id="dist-comms">
          <polygon points="870,210 886,136 902,210" fill="none" stroke="#9d7948" stroke-width="1.5"/>
          <line x1="875" y1="186" x2="897" y2="186" stroke="#635943" stroke-width="1.1"/>
          <line x1="879" y1="164" x2="893" y2="164" stroke="#635943" stroke-width="1.1"/>
          <line x1="886" y1="106" x2="886" y2="136" stroke="#edcc83" stroke-width="2"/>
          <ellipse cx="886" cy="126" rx="12" ry="3.5" fill="none" stroke="#edcc83" stroke-width="1.1"/>
          <circle id="comms-beacon" cx="886" cy="106" r="4" fill="#8ee6cd" opacity="0.35"/>
          <!-- Expanding Signal Wave Rings -->
          <circle id="comms-wave-1" cx="886" cy="106" r="14" fill="none" stroke="#8ee6cd" stroke-width="1.5" opacity="0"/>
          <circle id="comms-wave-2" cx="886" cy="106" r="28" fill="none" stroke="#b9f6a1" stroke-width="1.2" opacity="0"/>
          <circle id="comms-wave-3" cx="886" cy="106" r="44" fill="none" stroke="#edcc83" stroke-width="1.0" opacity="0"/>
          <text x="886" y="224" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">通讯塔</text>
        </g>

        <!-- 7. Fleet Docking Port (舰队停泊港 - Far Right) -->
        <g id="dist-fleet">
          <rect x="916" y="250" width="84" height="58" fill="#1e2a25" stroke="#635943" stroke-width="1.2"/>
          <!-- Cantilever Mooring Pier -->
          <polygon points="942,250 1028,236 1028,244 956,260" fill="url(#brass-v)" stroke="#edcc83" stroke-width="0.9"/>
          <line x1="964" y1="224" x2="964" y2="252" stroke="#9d7948" stroke-width="2.2"/>
          <line x1="964" y1="226" x2="1014" y2="238" stroke="#edcc83" stroke-width="1"/>
          <g id="dist-fleet-lights" fill="#b9f6a1" opacity="0.2">
            <circle cx="964" cy="222" r="3" fill="#8ee6cd"/>
            <circle cx="1025" cy="239" r="2.5" fill="#edcc83"/>
            <rect x="926" y="264" width="12" height="10"/>
            <rect x="946" y="264" width="12" height="10"/>
            <rect x="966" y="264" width="22" height="10" fill="#edcc83"/>
          </g>
          <text x="958" y="302" text-anchor="middle" font-size="8" fill="#edcc83" opacity="0.85">舰队停泊港</text>
        </g>

        <!-- 8. Elevated Sky-Viaduct & Logistics Transit (架空交通道路 / 物流区) -->
        <g id="dist-logistics">
          <!-- Viaduct Rail Track -->
          <rect x="166" y="311" width="828" height="4.5" fill="#182220" stroke="#9d7948" stroke-width="0.8"/>
          <line id="viaduct-energy-rail" x1="170" y1="313.2" x2="990" y2="313.2" stroke="#8ee6cd" stroke-width="1.3" stroke-dasharray="10 8" opacity="0.22"/>
          <!-- Gliding Transit Trams -->
          <g id="tram-1" transform="translate(260, 310)">
            <rect x="-13" y="-4" width="26" height="6" rx="3" fill="#edcc83" stroke="#182220" stroke-width="0.7"/>
            <rect x="-7" y="-2.5" width="14" height="2.4" rx="1" fill="#8ee6cd"/>
          </g>
          <g id="tram-2" transform="translate(580, 310)">
            <rect x="-13" y="-4" width="26" height="6" rx="3" fill="#b9f6a1" stroke="#182220" stroke-width="0.7"/>
            <rect x="-7" y="-2.5" width="14" height="2.4" rx="1" fill="#f4edda"/>
          </g>
          <g id="tram-3" transform="translate(860, 310)">
            <rect x="-13" y="-4" width="26" height="6" rx="3" fill="#edcc83" stroke="#182220" stroke-width="0.7"/>
            <rect x="-7" y="-2.5" width="14" height="2.4" rx="1" fill="#8ee6cd"/>
          </g>
          <text x="478" y="326.5" text-anchor="middle" font-size="8" fill="#182220" font-weight="700">架空交通物流干道</text>
          <text x="682" y="326.5" text-anchor="middle" font-size="8" fill="#182220" font-weight="700">九章工程管网枢纽</text>
        </g>
      </g>

      <!-- =========================================================
           LAYER 3: BRASS RESOURCE TRANSPORT PIPE NETWORK
           ========================================================= -->
      <g id="layer-pipes">
        <!-- Input Brass Manifolds (Command Tower -> Towers 0, 1, 2) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- Pipe to Tower 0 Input -->
          <path d="M510,156 L354,156 L354,196" stroke="#3c3222" stroke-width="9"/>
          <path d="M510,156 L354,156 L354,196" stroke="url(#pipe-brass)" stroke-width="5.5"/>
          <path id="pipe-flow-in-0" d="M510,156 L354,156 L354,196" stroke="#b9f6a1" stroke-width="2" stroke-dasharray="6 10" opacity="0.25"/>

          <!-- Pipe to Tower 1 Input -->
          <path d="M556,164 L556,204" stroke="#3c3222" stroke-width="9"/>
          <path d="M556,164 L556,204" stroke="url(#pipe-brass)" stroke-width="5.5"/>
          <path id="pipe-flow-in-1" d="M556,164 L556,204" stroke="#edcc83" stroke-width="2" stroke-dasharray="6 10" opacity="0.25"/>

          <!-- Pipe to Tower 2 Input -->
          <path d="M650,156 L758,156 L758,196" stroke="#3c3222" stroke-width="9"/>
          <path d="M650,156 L758,156 L758,196" stroke="url(#pipe-brass)" stroke-width="5.5"/>
          <path id="pipe-flow-in-2" d="M650,156 L758,156 L758,196" stroke="#8ee6cd" stroke-width="2" stroke-dasharray="6 10" opacity="0.25"/>

          <!-- Extraction Brass Manifolds (Towers -> City Logistics Rail) -->
          <path d="M404,296 L404,312 L462,312" stroke="#3c3222" stroke-width="8"/>
          <path d="M404,296 L404,312 L462,312" stroke="url(#pipe-brass)" stroke-width="4.8"/>
          <path id="pipe-flow-out-0" d="M404,296 L404,312 L462,312" stroke="#edcc83" stroke-width="1.8" stroke-dasharray="5 9" opacity="0.2"/>

          <path d="M606,304 L606,312 L652,312" stroke="#3c3222" stroke-width="8"/>
          <path d="M606,304 L606,312 L652,312" stroke="url(#pipe-brass)" stroke-width="4.8"/>
          <path id="pipe-flow-out-1" d="M606,304 L606,312 L652,312" stroke="#edcc83" stroke-width="1.8" stroke-dasharray="5 9" opacity="0.2"/>

          <path d="M808,296 L808,312 L846,312" stroke="#3c3222" stroke-width="8"/>
          <path d="M808,296 L808,312 L846,312" stroke="url(#pipe-brass)" stroke-width="4.8"/>
          <path id="pipe-flow-out-2" d="M808,296 L808,312 L846,312" stroke="#edcc83" stroke-width="1.8" stroke-dasharray="5 9" opacity="0.2"/>

          <!-- Query Optical Telemetry Bus (Towers -> STDOUT Printer Top-Right) -->
          <path id="query-bus-line" d="M428,214 L468,214 L468,140 L842,140 L842,80 L912,80" stroke="#8ee6cd" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.24"/>
          <path id="query-bus-pulse" d="M428,214 L468,214 L468,140 L842,140 L842,80 L912,80" stroke="#b9f6a1" stroke-width="3" stroke-dasharray="14 26" opacity="0"/>
        </g>

        <!-- Moving Resource Transport Capsules (Pre-allocated) -->
        <g id="pod-in-0" transform="translate(510, 156)" opacity="0">
          <rect x="-11" y="-5.5" width="22" height="11" rx="5.5" fill="#b9f6a1" stroke="#182220" stroke-width="1.2"/>
          <text id="pod-in-0-lbl" x="0" y="3.2" text-anchor="middle" font-size="8.5" font-weight="800" fill="#182220" class="svg-mono">+5</text>
        </g>
        <g id="pod-out-0" transform="translate(404, 296)" opacity="0">
          <rect x="-11" y="-5.5" width="22" height="11" rx="5.5" fill="#edcc83" stroke="#182220" stroke-width="1.2"/>
          <text id="pod-out-0-lbl" x="0" y="3.2" text-anchor="middle" font-size="8.5" font-weight="800" fill="#182220" class="svg-mono">-2</text>
        </g>
        <g id="query-probe-dot" transform="translate(428, 214)" opacity="0">
          <circle cx="0" cy="0" r="5" fill="#8ee6cd" stroke="#f4edda" stroke-width="1.4"/>
        </g>
      </g>

      <!-- =========================================================
           LAYER 4: CENTRAL COMMAND CONTROL TOWER (中央指令控制塔)
           ========================================================= -->
      <g id="layer-command-tower">
        <!-- Crown Spire -->
        <polygon points="580,16 592,40 568,40" fill="url(#brass-v)" stroke="#edcc83" stroke-width="0.9"/>
        <circle id="cmd-spire-beacon" cx="580" cy="16" r="4.5" fill="#edcc83" opacity="0.5"/>
        <circle id="cmd-spire-halo" cx="580" cy="16" r="16" fill="url(#gold-beacon-glow)" opacity="0.25"/>

        <!-- Main Command Citadel Body -->
        <path d="M494,44 L666,44 L676,56 L676,158 L656,172 L504,172 L484,158 L484,56 Z" fill="url(#tower-body)" stroke="#9d7948" stroke-width="1.8"/>
        <rect x="492" y="48" width="176" height="116" rx="3" fill="none" stroke="#635943" stroke-width="0.9"/>

        <!-- Header Plaque -->
        <rect x="506" y="40" width="148" height="16" rx="3" fill="#182220" stroke="#edcc83" stroke-width="1"/>
        <text x="580" y="51.2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#edcc83" letter-spacing="1">中央指令控制塔 · CMD</text>

        <!-- Mechanical Instruction Tape Window (机械指令卷带) -->
        <rect x="502" y="62" width="156" height="36" rx="4" fill="#0f1615" stroke="#9d7948" stroke-width="1.4"/>
        <!-- Sprocket Gears Left & Right -->
        <g id="tape-sprocket-l" transform="translate(514, 80) rotate(0)">
          <circle cx="0" cy="0" r="7" fill="#233029" stroke="#9d7948" stroke-width="1.3" stroke-dasharray="2.5 2"/>
          <circle cx="0" cy="0" r="2.2" fill="#edcc83"/>
        </g>
        <g id="tape-sprocket-r" transform="translate(646, 80) rotate(0)">
          <circle cx="0" cy="0" r="7" fill="#233029" stroke="#9d7948" stroke-width="1.3" stroke-dasharray="2.5 2"/>
          <circle cx="0" cy="0" r="2.2" fill="#edcc83"/>
        </g>
        <!-- Tape Text -->
        <text id="cmd-tape-text" x="580" y="84.5" text-anchor="middle" font-size="15" font-weight="700" fill="#f4edda" class="svg-mono">READY</text>
        <text id="cmd-tape-sub" x="580" y="95" text-anchor="middle" font-size="8" fill="#8ee6cd" opacity="0.88">等待指令序列</text>

        <!-- 4 Opcode Decoder Lamps (ADD / TAKE / QUERY / END) -->
        <g id="opcode-lamps" transform="translate(502, 104)">
          <rect id="lamp-ADD" x="0" y="0" width="36" height="18" rx="3" fill="#182220" stroke="#635943" stroke-width="1"/>
          <text id="lamp-ADD-txt" x="18" y="12.2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8a9186" class="svg-mono">ADD</text>

          <rect id="lamp-TAKE" x="40" y="0" width="38" height="18" rx="3" fill="#182220" stroke="#635943" stroke-width="1"/>
          <text id="lamp-TAKE-txt" x="59" y="12.2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8a9186" class="svg-mono">TAKE</text>

          <rect id="lamp-QUERY" x="82" y="0" width="40" height="18" rx="3" fill="#182220" stroke="#635943" stroke-width="1"/>
          <text id="lamp-QUERY-txt" x="102" y="12.2" text-anchor="middle" font-size="9.2" font-weight="700" fill="#8a9186" class="svg-mono">QUERY</text>

          <rect id="lamp-END" x="126" y="0" width="30" height="18" rx="3" fill="#182220" stroke="#635943" stroke-width="1"/>
          <text id="lamp-END-txt" x="141" y="12.2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8a9186" class="svg-mono">END</text>
        </g>

        <!-- Internal Mechanical Status Bar -->
        <rect x="502" y="128" width="156" height="22" rx="3" fill="#151f1c" stroke="#635943" stroke-width="0.9"/>
        <text id="cmd-status-line" x="580" y="142.2" text-anchor="middle" font-size="9.5" fill="#edcc83">系统就绪 · 独立库存与输出分离</text>

        <!-- Articulated Mechanical Control Lever (控制杆) -->
        <g id="cmd-lever" transform="translate(676, 98) rotate(0)">
          <rect x="-3" y="-6" width="12" height="12" rx="2" fill="#233029" stroke="#9d7948" stroke-width="1.2"/>
          <line x1="6" y1="0" x2="26" y2="-16" stroke="#edcc83" stroke-width="3" stroke-linecap="round"/>
          <circle cx="27" cy="-17" r="4.8" fill="#fb9873" stroke="#f4edda" stroke-width="1"/>
        </g>

        <!-- Retractable Core Lock Clamps (核心机械锁) -->
        <g id="core-lock-left" transform="translate(486, 152)">
          <polygon points="0,0 24,0 20,14 -4,14" fill="url(#brass-v)" stroke="#182220" stroke-width="1"/>
          <circle cx="10" cy="7" r="2.2" fill="#182220"/>
        </g>
        <g id="core-lock-right" transform="translate(650, 152)">
          <polygon points="0,0 24,0 28,14 4,14" fill="url(#brass-v)" stroke="#182220" stroke-width="1"/>
          <circle cx="14" cy="7" r="2.2" fill="#182220"/>
        </g>
      </g>

      <!-- =========================================================
           LAYER 5: THREE INDEPENDENT RESOURCE STORAGE TOWERS
           ========================================================= -->
      <g id="layer-resource-towers">
        <!-- RESOURCE TOWER 0 (资源 0, center x=378, y=184..304) -->
        <g id="tower-0" transform="translate(328, 184)">
          <!-- Architectural Domed Silo Silhouette -->
          <path d="M12,20 A38,16 0 0,1 88,20 L94,28 L94,112 L6,112 L6,28 Z" fill="url(#tower-body)" stroke="#9d7948" stroke-width="1.7"/>
          <rect x="0" y="110" width="100" height="8" rx="2" fill="url(#brass-v)" stroke="#635943" stroke-width="0.9"/>
          <!-- Dome Ribbing -->
          <path d="M24,18 Q50,2 76,18" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.7"/>
          <rect x="20" y="16" width="60" height="15" rx="2" fill="#151f1c" stroke="#edcc83" stroke-width="1"/>
          <text x="50" y="26.8" text-anchor="middle" font-size="10.2" font-weight="700" fill="#edcc83">资源 0</text>

          <!-- Independent Input Port (IN) & Valve Wheel -->
          <rect x="14" y="4" width="24" height="10" rx="2" fill="#233029" stroke="#b9f6a1" stroke-width="1"/>
          <text x="26" y="11.5" text-anchor="middle" font-size="7" font-weight="700" fill="#b9f6a1" class="svg-mono">IN</text>
          <g id="valve-in-0" transform="translate(10, 38) rotate(0)">
            <circle cx="0" cy="0" r="8" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
            <line x1="-7" y1="0" x2="7" y2="0" stroke="#edcc83" stroke-width="1.4"/>
            <line x1="0" y1="-7" x2="0" y2="7" stroke="#edcc83" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="2.2" fill="#b9f6a1"/>
          </g>

          <!-- Real Inventory Mechanical Flip-Counter (真实库存数字) -->
          <rect id="counter-box-0" x="48" y="38" width="38" height="32" rx="3" fill="#0e1513" stroke="#9d7948" stroke-width="1.4"/>
          <line x1="49" y1="54" x2="85" y2="54" stroke="#2c3a33" stroke-width="1"/>
          <text id="inv-num-0" x="67" y="61" text-anchor="middle" font-size="21" font-weight="800" fill="#f4edda" class="svg-mono">0</text>
          <text x="67" y="79" text-anchor="middle" font-size="7.5" fill="#8ee6cd">当前库存</text>

          <!-- Resource Level Gauge Sight-Tube (资源储备刻度) -->
          <rect x="18" y="38" width="22" height="62" rx="3" fill="#0d1413" stroke="#635943" stroke-width="1.2"/>
          <rect id="gauge-bar-0" x="20" y="98" width="18" height="0" rx="1.5" fill="url(#gauge-fill-0)"/>
          <!-- Scale Ticks (0..10) -->
          <g stroke="#f4edda" stroke-width="0.8" opacity="0.55">
            <line x1="20" y1="92" x2="26" y2="92"/>
            <line x1="20" y1="86" x2="29" y2="86"/>
            <line x1="20" y1="80" x2="26" y2="80"/>
            <line x1="20" y1="74" x2="29" y2="74"/>
            <line x1="20" y1="68" x2="32" y2="68"/>
            <line x1="20" y1="62" x2="26" y2="62"/>
            <line x1="20" y1="56" x2="29" y2="56"/>
            <line x1="20" y1="50" x2="26" y2="50"/>
            <line x1="20" y1="44" x2="29" y2="44"/>
          </g>

          <!-- Independent Extract Port (OUT), Gate & Valve -->
          <rect x="52" y="88" width="34" height="17" rx="2" fill="#141d1b" stroke="#9d7948" stroke-width="1.1"/>
          <rect id="gate-0" x="54" y="90" width="30" height="13" rx="1" fill="#635943" stroke="#edcc83" stroke-width="0.9"/>
          <text id="gate-lbl-0" x="69" y="99.3" text-anchor="middle" font-size="7.5" font-weight="700" fill="#f4edda">闸门</text>
          <g id="valve-out-0" transform="translate(92, 96) rotate(0)">
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#9d7948" stroke-width="1.7"/>
            <line x1="-6.5" y1="0" x2="6.5" y2="0" stroke="#edcc83" stroke-width="1.3"/>
            <line x1="0" y1="-6.5" x2="0" y2="6.5" stroke="#edcc83" stroke-width="1.3"/>
          </g>

          <!-- Insufficient Stock Lock Halo -->
          <rect id="tower-lock-flash-0" x="48" y="85" width="42" height="23" rx="3" fill="none" stroke="#fb9873" stroke-width="2.4" opacity="0"/>

          <!-- Tower Mechanical Lockdown Clasp (Disengages in Boss Act 1) -->
          <g id="tower-clasp-0" transform="translate(50, 108)">
            <rect x="-18" y="-4" width="36" height="7" rx="2" fill="#9d7948" stroke="#182220" stroke-width="0.9"/>
            <circle cx="-11" cy="-0.5" r="1.8" fill="#182220"/>
            <circle cx="11" cy="-0.5" r="1.8" fill="#182220"/>
          </g>
        </g>

        <!-- RESOURCE TOWER 1 (资源 1, center x=580, y=194..314) -->
        <g id="tower-1" transform="translate(530, 194)">
          <path d="M12,20 A38,16 0 0,1 88,20 L94,28 L94,112 L6,112 L6,28 Z" fill="url(#tower-body)" stroke="#9d7948" stroke-width="1.7"/>
          <rect x="0" y="110" width="100" height="8" rx="2" fill="url(#brass-v)" stroke="#635943" stroke-width="0.9"/>
          <path d="M24,18 Q50,2 76,18" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.7"/>
          <rect x="20" y="16" width="60" height="15" rx="2" fill="#151f1c" stroke="#edcc83" stroke-width="1"/>
          <text x="50" y="26.8" text-anchor="middle" font-size="10.2" font-weight="700" fill="#edcc83">资源 1</text>

          <rect x="14" y="4" width="24" height="10" rx="2" fill="#233029" stroke="#edcc83" stroke-width="1"/>
          <text x="26" y="11.5" text-anchor="middle" font-size="7" font-weight="700" fill="#edcc83" class="svg-mono">IN</text>
          <g id="valve-in-1" transform="translate(10, 38) rotate(0)">
            <circle cx="0" cy="0" r="8" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
            <line x1="-7" y1="0" x2="7" y2="0" stroke="#edcc83" stroke-width="1.4"/>
            <line x1="0" y1="-7" x2="0" y2="7" stroke="#edcc83" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="2.2" fill="#edcc83"/>
          </g>

          <rect id="counter-box-1" x="48" y="38" width="38" height="32" rx="3" fill="#0e1513" stroke="#9d7948" stroke-width="1.4"/>
          <line x1="49" y1="54" x2="85" y2="54" stroke="#2c3a33" stroke-width="1"/>
          <text id="inv-num-1" x="67" y="61" text-anchor="middle" font-size="21" font-weight="800" fill="#f4edda" class="svg-mono">0</text>
          <text x="67" y="79" text-anchor="middle" font-size="7.5" fill="#8ee6cd">当前库存</text>

          <rect x="18" y="38" width="22" height="62" rx="3" fill="#0d1413" stroke="#635943" stroke-width="1.2"/>
          <rect id="gauge-bar-1" x="20" y="98" width="18" height="0" rx="1.5" fill="url(#gauge-fill-1)"/>
          <g stroke="#f4edda" stroke-width="0.8" opacity="0.55">
            <line x1="20" y1="92" x2="26" y2="92"/>
            <line x1="20" y1="86" x2="29" y2="86"/>
            <line x1="20" y1="80" x2="26" y2="80"/>
            <line x1="20" y1="74" x2="29" y2="74"/>
            <line x1="20" y1="68" x2="32" y2="68"/>
            <line x1="20" y1="62" x2="26" y2="62"/>
            <line x1="20" y1="56" x2="29" y2="56"/>
            <line x1="20" y1="50" x2="26" y2="50"/>
            <line x1="20" y1="44" x2="29" y2="44"/>
          </g>

          <rect x="52" y="88" width="34" height="17" rx="2" fill="#141d1b" stroke="#9d7948" stroke-width="1.1"/>
          <rect id="gate-1" x="54" y="90" width="30" height="13" rx="1" fill="#635943" stroke="#edcc83" stroke-width="0.9"/>
          <text id="gate-lbl-1" x="69" y="99.3" text-anchor="middle" font-size="7.5" font-weight="700" fill="#f4edda">闸门</text>
          <g id="valve-out-1" transform="translate(92, 96) rotate(0)">
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#9d7948" stroke-width="1.7"/>
            <line x1="-6.5" y1="0" x2="6.5" y2="0" stroke="#edcc83" stroke-width="1.3"/>
            <line x1="0" y1="-6.5" x2="0" y2="6.5" stroke="#edcc83" stroke-width="1.3"/>
          </g>

          <g id="tower-clasp-1" transform="translate(50, 108)">
            <rect x="-18" y="-4" width="36" height="7" rx="2" fill="#9d7948" stroke="#182220" stroke-width="0.9"/>
            <circle cx="-11" cy="-0.5" r="1.8" fill="#182220"/>
            <circle cx="11" cy="-0.5" r="1.8" fill="#182220"/>
          </g>
        </g>

        <!-- RESOURCE TOWER 2 (资源 2, center x=782, y=184..304) -->
        <g id="tower-2" transform="translate(732, 184)">
          <path d="M12,20 A38,16 0 0,1 88,20 L94,28 L94,112 L6,112 L6,28 Z" fill="url(#tower-body)" stroke="#9d7948" stroke-width="1.7"/>
          <rect x="0" y="110" width="100" height="8" rx="2" fill="url(#brass-v)" stroke="#635943" stroke-width="0.9"/>
          <path d="M24,18 Q50,2 76,18" fill="none" stroke="#edcc83" stroke-width="1" opacity="0.7"/>
          <rect x="20" y="16" width="60" height="15" rx="2" fill="#151f1c" stroke="#edcc83" stroke-width="1"/>
          <text x="50" y="26.8" text-anchor="middle" font-size="10.2" font-weight="700" fill="#edcc83">资源 2</text>

          <rect x="14" y="4" width="24" height="10" rx="2" fill="#233029" stroke="#8ee6cd" stroke-width="1"/>
          <text x="26" y="11.5" text-anchor="middle" font-size="7" font-weight="700" fill="#8ee6cd" class="svg-mono">IN</text>
          <g id="valve-in-2" transform="translate(10, 38) rotate(0)">
            <circle cx="0" cy="0" r="8" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
            <line x1="-7" y1="0" x2="7" y2="0" stroke="#edcc83" stroke-width="1.4"/>
            <line x1="0" y1="-7" x2="0" y2="7" stroke="#edcc83" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="2.2" fill="#8ee6cd"/>
          </g>

          <rect id="counter-box-2" x="48" y="38" width="38" height="32" rx="3" fill="#0e1513" stroke="#9d7948" stroke-width="1.4"/>
          <line x1="49" y1="54" x2="85" y2="54" stroke="#2c3a33" stroke-width="1"/>
          <text id="inv-num-2" x="67" y="61" text-anchor="middle" font-size="21" font-weight="800" fill="#f4edda" class="svg-mono">0</text>
          <text x="67" y="79" text-anchor="middle" font-size="7.5" fill="#8ee6cd">当前库存</text>

          <rect x="18" y="38" width="22" height="62" rx="3" fill="#0d1413" stroke="#635943" stroke-width="1.2"/>
          <rect id="gauge-bar-2" x="20" y="98" width="18" height="0" rx="1.5" fill="url(#gauge-fill-2)"/>
          <g stroke="#f4edda" stroke-width="0.8" opacity="0.55">
            <line x1="20" y1="92" x2="26" y2="92"/>
            <line x1="20" y1="86" x2="29" y2="86"/>
            <line x1="20" y1="80" x2="26" y2="80"/>
            <line x1="20" y1="74" x2="29" y2="74"/>
            <line x1="20" y1="68" x2="32" y2="68"/>
            <line x1="20" y1="62" x2="26" y2="62"/>
            <line x1="20" y1="56" x2="29" y2="56"/>
            <line x1="20" y1="50" x2="26" y2="50"/>
            <line x1="20" y1="44" x2="29" y2="44"/>
          </g>

          <rect x="52" y="88" width="34" height="17" rx="2" fill="#141d1b" stroke="#9d7948" stroke-width="1.1"/>
          <rect id="gate-2" x="54" y="90" width="30" height="13" rx="1" fill="#635943" stroke="#edcc83" stroke-width="0.9"/>
          <text id="gate-lbl-2" x="69" y="99.3" text-anchor="middle" font-size="7.5" font-weight="700" fill="#f4edda">闸门</text>
          <g id="valve-out-2" transform="translate(92, 96) rotate(0)">
            <circle cx="0" cy="0" r="7.5" fill="#182220" stroke="#9d7948" stroke-width="1.7"/>
            <line x1="-6.5" y1="0" x2="6.5" y2="0" stroke="#edcc83" stroke-width="1.3"/>
            <line x1="0" y1="-6.5" x2="0" y2="6.5" stroke="#edcc83" stroke-width="1.3"/>
          </g>

          <g id="tower-clasp-2" transform="translate(50, 108)">
            <rect x="-18" y="-4" width="36" height="7" rx="2" fill="#9d7948" stroke="#182220" stroke-width="0.9"/>
            <circle cx="-11" cy="-0.5" r="1.8" fill="#182220"/>
            <circle cx="11" cy="-0.5" r="1.8" fill="#182220"/>
          </g>
        </g>
      </g>

      <!-- =========================================================
           LAYER 6: INTEGRATED INSTRUMENT HUD (STATE + STDOUT + BROADCAST)
           ========================================================= -->
      <g id="layer-hud">
        <!-- Top-Left Architectural Stage Badge -->
        <g id="hud-left" transform="translate(18, 16)">
          <rect x="0" y="0" width="248" height="68" rx="5" fill="#16201d" fill-opacity="0.92" stroke="#9d7948" stroke-width="1.3"/>
          <rect x="0" y="0" width="6" height="68" rx="2" fill="url(#brass-v)"/>
          <text x="16" y="19" font-size="10.5" font-weight="700" fill="#edcc83" letter-spacing="0.8">E-A9-03 · 天穹之城</text>
          <text id="hud-state-title" x="16" y="38" font-size="13" font-weight="700" fill="#f4edda">教学示意 · 公开样例演示</text>
          <text id="hud-state-note" x="16" y="56" font-size="9.5" fill="#8ee6cd">示意轨迹 · 非玩家程序实测记录</text>
        </g>

        <!-- Top-Right Standard Output Mechanical Printer (标准输出 STDOUT) -->
        <g id="hud-stdout" transform="translate(912, 16)">
          <rect x="0" y="0" width="230" height="122" rx="5" fill="#16201d" fill-opacity="0.94" stroke="#9d7948" stroke-width="1.4"/>
          <rect x="0" y="0" width="230" height="22" rx="4" fill="#233029" stroke="#635943" stroke-width="0.9"/>
          <circle id="stdout-led" cx="14" cy="11" r="4" fill="#8ee6cd"/>
          <text x="25" y="14.5" font-size="10" font-weight="700" fill="#edcc83" letter-spacing="0.6">标准输出 · STDOUT</text>
          <text id="stdout-mode-tag" x="220" y="14.5" text-anchor="end" font-size="8.5" fill="#8ee6cd" class="svg-mono">与库存分离</text>

          <!-- Ivory Paper Tape Area -->
          <rect x="10" y="29" width="210" height="68" rx="3" fill="#0e1513" stroke="#635943" stroke-width="1"/>
          <text id="stdout-l0" x="18" y="45" font-size="11.5" fill="#b9f6a1" class="svg-mono"></text>
          <text id="stdout-l1" x="18" y="61" font-size="11.5" fill="#edcc83" class="svg-mono"></text>
          <text id="stdout-l2" x="18" y="77" font-size="11.5" fill="#b9f6a1" class="svg-mono"></text>
          <text id="stdout-l3" x="18" y="92" font-size="9.5" fill="#8ee6cd" class="svg-mono"></text>

          <!-- Footer Status inside STDOUT Printer -->
          <text id="stdout-footer" x="115" y="112" text-anchor="middle" font-size="9" fill="#f4edda" opacity="0.88">ADD / 成功TAKE 不产生输出</text>
        </g>

        <!-- Bottom Broadcast Marquee Bar (播报栏) -->
        <g id="hud-broadcast" transform="translate(150, 434)">
          <rect x="0" y="0" width="860" height="30" rx="4" fill="#131c19" fill-opacity="0.94" stroke="#9d7948" stroke-width="1.2"/>
          <rect x="6" y="6" width="66" height="18" rx="2" fill="#233029" stroke="#635943" stroke-width="0.9"/>
          <text id="broadcast-tag" x="39" y="18.2" text-anchor="middle" font-size="9.5" font-weight="700" fill="#edcc83">城市播报</text>
          <text id="broadcast-text" x="84" y="18.8" font-size="11.5" font-weight="600" fill="#f4edda">等待启动指令...</text>
        </g>
      </g>

      <!-- =========================================================
           LAYER 7: STATE-SPECIFIC MECHANISMS & FINAL BOSS PLAQUE
           ========================================================= -->
      <g id="layer-overlays">
        <!-- Compile Error Cold Rejection Seal (compile_error) -->
        <g id="overlay-compile-reject" opacity="0" transform="translate(580, 108)">
          <rect x="-132" y="-36" width="264" height="72" rx="5" fill="#192120" fill-opacity="0.96" stroke="#fb9873" stroke-width="2.2"/>
          <rect x="-126" y="-30" width="252" height="60" rx="3" fill="none" stroke="#635943" stroke-width="1" stroke-dasharray="4 3"/>
          <text x="0" y="-6" text-anchor="middle" font-size="14" font-weight="800" fill="#fb9873" letter-spacing="1.2">编译冷态拒签 · 核心锁定</text>
          <text x="0" y="14" text-anchor="middle" font-size="10" fill="#f4edda">城市控制核心保持机械锁定 · 未进入运行阶段</text>
        </g>

        <!-- Runtime Error Emergency Brake Clamp (runtime_error) -->
        <g id="overlay-runtime-brake" opacity="0" transform="translate(580, 110)">
          <polygon points="-148,-36 148,-36 138,38 -138,38" fill="#1b2220" fill-opacity="0.96" stroke="#fb9873" stroke-width="2"/>
          <rect x="-136" y="-28" width="272" height="10" fill="url(#hazard-stripes)"/>
          <text x="0" y="4" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fb9873" letter-spacing="1">指令控制机构中途抱闸</text>
          <text x="0" y="23" text-anchor="middle" font-size="9.6" fill="#f4edda">运行异常中断示意 · 不虚构真实出错位置</text>
        </g>

        <!-- Hidden Fail Sealed Acceptance Vault (hidden_fail) -->
        <g id="overlay-hidden-seal" opacity="0">
          <!-- Public First Case PASSED Ribbon (Left) -->
          <g transform="translate(310, 168)">
            <rect x="0" y="0" width="166" height="44" rx="4" fill="#16241e" fill-opacity="0.96" stroke="#b9f6a1" stroke-width="1.6"/>
            <circle cx="20" cy="22" r="7" fill="#b9f6a1"/>
            <path d="M16.5,22 L19.2,24.8 L24,19.2" fill="none" stroke="#182220" stroke-width="2" stroke-linecap="round"/>
            <text x="34" y="19" font-size="11" font-weight="700" fill="#b9f6a1">公开首例 · PASS</text>
            <text x="34" y="34" font-size="9" fill="#f4edda" opacity="0.88">公开基础契约保持通过</text>
          </g>

          <!-- Completely Sealed Acceptance Vault Door (Center-Right) -->
          <g id="hidden-vault-door" transform="translate(498, 152)">
            <rect x="0" y="0" width="352" height="176" rx="6" fill="url(#sealed-steel)" stroke="#fb9873" stroke-width="2.2"/>
            <rect x="8" y="8" width="336" height="14" fill="url(#hazard-stripes)"/>
            <rect x="8" y="154" width="336" height="14" fill="url(#hazard-stripes)"/>
            <!-- Mechanical Rivets -->
            <circle cx="16" cy="34" r="3" fill="#9d7948"/>
            <circle cx="336" cy="34" r="3" fill="#9d7948"/>
            <circle cx="16" cy="142" r="3" fill="#9d7948"/>
            <circle cx="336" cy="142" r="3" fill="#9d7948"/>
            <!-- Lock Emblem -->
            <rect x="158" y="34" width="36" height="24" rx="3" fill="#233029" stroke="#fb9873" stroke-width="1.6"/>
            <path d="M167,34 L167,27 A9,9 0 0,1 185,27 L185,34" fill="none" stroke="#fb9873" stroke-width="2.2"/>
            <circle cx="176" cy="46" r="3" fill="#fb9873"/>
            <text x="176" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#fb9873" letter-spacing="1.2">隐藏验收区完全密封</text>
            <!-- Passed / Total Only -->
            <rect x="96" y="88" width="160" height="32" rx="4" fill="#101816" stroke="#9d7948" stroke-width="1.3"/>
            <text id="hidden-score-text" x="176" y="109" text-anchor="middle" font-size="16" font-weight="800" fill="#edcc83" class="svg-mono">1 / 5</text>
            <text id="hidden-seal-sub" x="176" y="138" text-anchor="middle" font-size="9.5" fill="#f4edda" opacity="0.9">密封告警 · 不展示隐藏输入、输出或库存状态（预览示意）</text>
          </g>
        </g>

        <!-- Final Collector-Grade Completion Plaque (boss_clear Act 3 ONLY) -->
        <g id="overlay-boss-plaque" opacity="0" transform="translate(580, 212) scale(0.92)">
          <!-- Radiant Backdrop Aura -->
          <ellipse cx="0" cy="0" rx="268" ry="116" fill="url(#core-radial-glow)" opacity="0.32"/>

          <!-- Outer Double-Bevel Ceremonial Brass Frame -->
          <polygon points="-226,-78 226,-78 246,-58 246,58 226,78 -226,78 -246,58 -246,-58" fill="url(#plaque-bg)" stroke="#edcc83" stroke-width="2.4"/>
          <polygon points="-216,-69 216,-69 235,-50 235,50 216,69 -216,69 -235,50 -235,-50" fill="none" stroke="#9d7948" stroke-width="1.2"/>

          <!-- Corner Brass Filigree Ornaments -->
          <g fill="#edcc83">
            <polygon points="-224,-66 -212,-66 -224,-54"/>
            <polygon points="224,-66 212,-66 224,-54"/>
            <polygon points="-224,66 -212,66 -224,54"/>
            <polygon points="224,66 212,66 224,54"/>
          </g>

          <!-- Top Emblem Crest -->
          <polygon points="0,-96 22,-78 0,-60 -22,-78" fill="#182220" stroke="#edcc83" stroke-width="1.8"/>
          <polygon points="0,-88 12,-78 0,-68 -12,-78" fill="#b9f6a1"/>

          <!-- Official Required Engraving Copy -->
          <text x="0" y="-26" text-anchor="middle" font-size="25" font-weight="800" fill="#edcc83" letter-spacing="6" class="svg-serif">C GENESIS</text>
          <text x="0" y="-2" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8ee6cd" letter-spacing="3.2" class="svg-mono">ENGINEER ROUTE COMPLETE</text>

          <!-- Ornamental Divider -->
          <line x1="-156" y1="12" x2="-14" y2="12" stroke="#9d7948" stroke-width="1.2"/>
          <polygon points="0,7 6,12 0,17 -6,12" fill="#edcc83"/>
          <line x1="14" y1="12" x2="156" y2="12" stroke="#9d7948" stroke-width="1.2"/>

          <text x="0" y="42" text-anchor="middle" font-size="21" font-weight="800" fill="#f4edda" letter-spacing="4">代码城市 · 建设完成</text>

          <!-- Preview Mode Integrity Stamp (hidden only when verifiedClear === true) -->
          <g id="plaque-preview-stamp">
            <rect x="-118" y="54" width="236" height="17" rx="8.5" fill="#233029" stroke="#edcc83" stroke-width="0.9"/>
            <text x="0" y="65.8" text-anchor="middle" font-size="8.8" font-weight="700" fill="#edcc83" letter-spacing="0.8">OFFLINE PREVIEW · 离线演示预览（非正式通关）</text>
          </g>
        </g>
      </g>
    </svg>
`,ve={"E-A9-01":{art:ke,mount:ge,step:.25,lessons:[{id:"public",title:"车流调度"},{id:"tie_zero",title:"全0边界"}]},"E-A9-02":{art:be,mount:ue,step:.25,lessons:[{id:"dispatch",title:"能源调度"}]},"E-A9-03":{art:me,mount:we,step:.25,lessons:[{id:"commands",title:"指令流演练"}]}},ne="(prefers-reduced-motion: reduce)";function Se({level:_,stage:G,run:P,speed:l,obscured:x,experience:w=!1,formallyCompleted:m=!1,openReport:r,onFinish:a}){const K=ve[_],C="city-"+rt.useId().replace(/[^\w-]/g,"")+"-",q=rt.useRef(null),d=rt.useRef(null),o=rt.useRef(void 0),s=rt.useRef(void 0),[n,e]=rt.useState(),h=n?.run===P?n.algorithm:void 0,b=rt.useMemo(()=>pe(_,P,h!==void 0,{experience:w,formallyCompleted:m}),[_,P,h,w,m]),[T,lt]=rt.useState(),[t,c]=rt.useState(l===2?2:1),[f,k]=rt.useState(()=>matchMedia(ne).matches),[g,y]=rt.useState(()=>document.hidden),[i,u]=rt.useState(!0),v=l===0||f,R=x||g||!i,O=rt.useRef({rate:t,reduced:v,blocked:R,obscured:x,inView:i});rt.useLayoutEffect(()=>{const L=q.current;if(L)return o.current=K.mount(ye(L,K.art,C)),()=>{o.current=void 0,L.replaceChildren()}},[K,C]),rt.useLayoutEffect(()=>{const L=matchMedia(ne);function Q(){k(L.matches)}function D(){s.current?.clock.setBlocked(document.hidden||O.current.obscured||!O.current.inView),y(document.hidden)}function E(){s.current?.clock.setBlocked(!0)}L.addEventListener("change",Q),document.addEventListener("visibilitychange",D),window.addEventListener("pagehide",E),window.addEventListener("pageshow",D);let I;return typeof IntersectionObserver<"u"&&d.current&&(I=new IntersectionObserver(j=>{const ft=!!(j[0]?.isIntersecting??!0);u(ft),s.current?.clock.setBlocked(document.hidden||O.current.obscured||!ft)},{threshold:.05}),I.observe(d.current)),()=>{L.removeEventListener("change",Q),document.removeEventListener("visibilitychange",D),window.removeEventListener("pagehide",E),window.removeEventListener("pageshow",D),I?.disconnect()}},[]),rt.useLayoutEffect(()=>{(l===1||l===2)&&c(l)},[l]),rt.useLayoutEffect(()=>{O.current={rate:t,reduced:v,blocked:R,obscured:x,inView:i};const L=s.current;L&&(L.clock.setRate(t),L.clock.setBlocked(R),v&&!R&&L.clock.seek(L.end))},[t,v,R,x,i]),rt.useLayoutEffect(()=>{const L=o.current;if(!L)return;const Q=b.state==="idle_fault"&&P.state!=="idle"?0:L.duration(b.state),D=se(Q,I=>{L.draw(I.time,Q,b,h),lt({...I,view:b,end:Q})});s.current={clock:D,end:Q};const E=O.current;return D.setRate(E.rate),D.setBlocked(E.blocked||document.hidden),E.reduced||Q===0?D.seek(Q):D.play(),()=>{D.dispose(),s.current=void 0}},[b,h,K,P.state]),rt.useEffect(()=>{R||!T||T.view!==b||T.playing||T.time<T.end||(b.state==="passed"||b.state==="boss_clear")&&P.state==="result"&&P.report.source!=="trusted_fixture"&&a(P.report)},[R,T,b,P,a]);const z=T?.time??0,S=T?.end??0,F=!!T?.playing,Y=R||v||S===0,N=()=>s.current?.clock;return M.jsxs("div",{className:"city-stage","data-scene":_,"data-city-state":b.state,"data-city-art":"ready","data-formal-graduated":b.formalGraduated?"true":"false","data-conceal-public":b.concealPublic?"":void 0,children:[M.jsx("div",{className:"city-frame",ref:d,children:M.jsx("div",{className:"city-stage-art",ref:q})}),M.jsxs("div",{className:"city-status",children:[M.jsxs("p",{role:"status",children:[M.jsx("strong",{children:b.status}),b.count&&M.jsxs("span",{children:["通过 ",b.count," 组用例"]})]}),b.caption&&M.jsx("p",{className:"city-caption",children:b.caption}),b.detail&&M.jsx("p",{children:b.detail}),b.graduationBanner&&M.jsx("p",{className:"city-graduation-banner","data-formal-graduated":b.formalGraduated?"true":"false",children:b.graduationBanner})]}),M.jsxs("div",{className:"city-controls",children:[M.jsxs("div",{className:"city-buttons",role:"group","aria-label":"动画播放",children:[M.jsx("button",{type:"button",disabled:Y,onClick:()=>F?N()?.pause():N()?.play(z>=S),children:F?"暂停":z>=S?"重播":"播放"}),M.jsx("button",{type:"button",disabled:Y||z<=0,onClick:()=>N()?.seek(z-K.step),children:"后退一步"}),M.jsx("button",{type:"button",disabled:Y||z>=S,onClick:()=>N()?.seek(z+K.step),children:"前进一步"}),M.jsx("button",{type:"button",disabled:Y||z>=S,onClick:()=>N()?.seek(S),children:"跳至终帧"})]}),M.jsxs("div",{className:"city-buttons",role:"group","aria-label":"动画倍率",children:[[.5,1,2].map(L=>M.jsxs("button",{type:"button","aria-pressed":t===L&&!v,disabled:v||R,onClick:()=>c(L),children:[L,"×"]},L)),v&&M.jsx("small",{children:"减少动态效果"})]}),M.jsxs("label",{className:"city-scrubber",children:["动画进度",M.jsx("input",{type:"range",min:0,max:S,step:"any",value:z,disabled:Y,onChange:L=>N()?.seek(Number(L.currentTarget.value))}),M.jsxs("span",{children:[z.toFixed(2)," / ",S.toFixed(2)," s"]})]}),M.jsxs("div",{className:"city-buttons",role:"group","aria-label":"教学演示",children:[K.lessons.map(L=>M.jsxs("button",{type:"button","aria-pressed":h===L.id,disabled:R||P.state==="pending"||v&&h===L.id,onClick:()=>h===L.id?N()?.play(!0):e({run:P,algorithm:L.id}),children:["演示",L.title]},L.id)),h&&M.jsx("button",{type:"button",disabled:R,onClick:()=>e(void 0),children:"结束演示"}),P.state!=="idle"&&M.jsx("button",{type:"button",onClick:r,children:"判题报告"})]})]}),!b.concealPublic&&M.jsxs("details",{className:"city-sample",open:b.publicOutput?!0:void 0,children:[M.jsx("summary",{children:b.publicOutput?"公开样例回执":"公开样例"}),M.jsxs("div",{className:"console-results",children:[M.jsxs("div",{children:[M.jsx("strong",{children:"公开样例输入"}),M.jsx("pre",{children:G.stdin})]}),b.publicOutput&&M.jsxs("div",{children:[M.jsx("strong",{children:"公开样例实际输出"}),M.jsx("pre",{children:b.publicOutput.actual||"（空）"})]}),M.jsxs("div",{children:[M.jsx("strong",{children:"公开样例预期输出"}),M.jsx("pre",{children:b.publicOutput?.expected??G.stdout})]})]})]})]})}export{Se as CityStage};
