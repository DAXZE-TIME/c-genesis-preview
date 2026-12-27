const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-D1oljtH2.js","./main-13et4CV0.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const $n="modulepreload",Wn=function(n,e){return new URL(n,e).href},En={},Gn=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(g=>Promise.resolve(g).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const l=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),u=d?.nonce||d?.getAttribute("nonce");s=c(t.map(f=>{if(f=Wn(f,i),f in En)return;En[f]=!0;const g=f.endsWith(".css"),w=g?'[rel="stylesheet"]':"";if(i)for(let v=l.length-1;v>=0;v--){const k=l[v];if(k.href===f&&(!g||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${w}`))return;const E=document.createElement("link");if(E.rel=g?"stylesheet":$n,g||(E.as="script"),E.crossOrigin="",E.href=f,u&&E.setAttribute("nonce",u),document.head.appendChild(E),g)return new Promise((v,k)=>{E.addEventListener("load",v),E.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${f}`)))})}))}function a(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return s.then(l=>{for(const d of l||[])d.status==="rejected"&&a(d.reason);return e().catch(a)})},Jn={"K-01-01":{route:"K",sceneId:"transport-grove",xp:30,parts:10,blueprint:"robot-station",achievement:"first-device",verifiedSkills:["robot.commands"],next:"K-01-02"},"K-01-02":{route:"K",sceneId:"transport-grove-grid",xp:40,parts:15,blueprint:null,achievement:"three-step-navigator",verifiedSkills:["robot.sequence"],next:"K-01-03"},"K-01-03":{route:"K",sceneId:"transport-grove-param",xp:50,parts:20,blueprint:null,achievement:"chapter-one-awakened",verifiedSkills:["robot.parameters"],next:"K-02-01"},"K-02-01":{route:"K",sceneId:"color-garden-flowers",xp:45,parts:15,blueprint:null,achievement:"garden-first-bloom",verifiedSkills:["garden.variables"],next:"K-02-02"},"E-A1-01":{route:"E",sceneId:"energy-lab",xp:60,parts:20,blueprint:"backup-generator",achievement:"first-device",verifiedSkills:["array.second_distinct","array.count","array.boundaries"],next:"E-A1-02"},"E-A1-02":{route:"E",sceneId:"radar",xp:60,parts:20,blueprint:"radar-station",achievement:"clear-signal",verifiedSkills:["array.dedup"],next:"E-A1-03"},"E-A1-03":{route:"E",sceneId:"thruster-stabilizer",xp:60,parts:20,blueprint:"thruster-stabilizer",achievement:"stable-thrust",verifiedSkills:["array.increasing"],next:"E-A1-04"},"E-A1-04":{route:"E",sceneId:"diagnostic-bench",xp:40,parts:15,blueprint:"diagnostic-bench",achievement:"sensor-restored",verifiedSkills:["array.minimum","array.initialization"],next:"E-A1-05"},"E-A1-05":{route:"E",sceneId:"battery-station",xp:60,parts:20,blueprint:"battery-station",achievement:"balanced-cells",verifiedSkills:["array.count","array.signs"],next:"E-A1-06"},"E-A1-06":{route:"E",sceneId:"battery-station",xp:60,parts:20,blueprint:"battery-station",achievement:"low-pressure-clear",verifiedSkills:["array.reset"],next:"E-A1-09"},"E-A1-07":{route:"E",sceneId:"efficient-reserve",xp:50,parts:15,blueprint:null,achievement:"efficient-reserve",verifiedSkills:["array.efficiency"],next:"E-A1-09"},"E-A1-08":{route:"E",sceneId:"counterexample-found",xp:40,parts:15,blueprint:null,achievement:"counterexample-found",verifiedSkills:["array.counterexample"],next:"E-A1-09"},"E-A1-09":{route:"E",sceneId:"energy-core",xp:120,parts:40,blueprint:"energy-core",achievement:"energy-city-restored",verifiedSkills:["array.energy_core"],next:"E-A2-01"},"E-A2-01":{route:"E",sceneId:"cargo-sorting",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.sort"],next:"E-A2-02"},"E-A2-02":{route:"E",sceneId:"warehouse-search",xp:70,parts:25,blueprint:null,achievement:null,verifiedSkills:["c.search"],next:"E-A2-03"},"E-A2-03":{route:"E",sceneId:"order-dispatch",xp:140,parts:45,blueprint:null,achievement:null,verifiedSkills:["c.aggregate"],next:"E-A3-01"},"E-A3-01":{route:"E",sceneId:"star-matrix",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.matrix"],next:"E-A3-02"},"E-A3-02":{route:"E",sceneId:"radar-transpose",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A3-03"},"E-A3-03":{route:"E",sceneId:"hotspot-locator",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A4-01"},"E-A4-01":{route:"E",sceneId:"clamp",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.functions"],next:"E-A4-02"},"E-A4-02":{route:"E",sceneId:"count-low",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A4-03"},"E-A4-03":{route:"E",sceneId:"module-boss",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A5-01"},"E-A5-01":{route:"E",sceneId:"signal-counter",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.strings"],next:"E-A5-02"},"E-A5-02":{route:"E",sceneId:"reverse-relay",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A5-03"},"E-A5-03":{route:"E",sceneId:"cipher-tower-core",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A6-01"},"E-A6-01":{route:"E",sceneId:"memory-station",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.pointers"],next:"E-A6-02"},"E-A6-02":{route:"E",sceneId:"swap-arm",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A6-03"},"E-A6-03":{route:"E",sceneId:"memory-core-boss",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A7-01"},"E-A7-01":{route:"E",sceneId:"crew-registry",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.structs"],next:"E-A7-02"},"E-A7-02":{route:"E",sceneId:"fleet-filter",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A7-03"},"E-A7-03":{route:"E",sceneId:"fleet-sort-boss",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A8-01"},"E-A8-01":{route:"E",sceneId:"log-reader",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.files"],next:"E-A8-02"},"E-A8-02":{route:"E",sceneId:"report-printer",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A8-03"},"E-A8-03":{route:"E",sceneId:"archive-core",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A9-01"},"E-A9-01":{route:"E",sceneId:"city-traffic",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:["c.project"],next:"E-A9-02"},"E-A9-02":{route:"E",sceneId:"energy-dispatch",xp:60,parts:20,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A9-03"},"E-A9-03":{route:"E",sceneId:"code-city-finale",xp:120,parts:40,blueprint:null,achievement:null,verifiedSkills:[],next:"E-A9-03"}},Hn={"robot-station":{route:"K",title:"机器人站",district:"生活区",slot:"grove-dock",cost:10,training:"K-01-01",upgrade:{cost:null,requires:null,available:!1}},"backup-generator":{route:"E",title:"备用发电机",district:"能源区",slot:"energy-platform",cost:20,training:"E-A1-01",upgrade:{cost:30,requires:"E-A1-09",available:!0}},"radar-station":{route:"E",title:"雷达净化站",district:"能源区",slot:"radar-tower",cost:20,training:"E-A1-02",upgrade:{cost:null,requires:null,available:!1}},"thruster-stabilizer":{route:"E",title:"推进稳定器",district:"能源区",slot:"thruster-dock",cost:20,training:"E-A1-03",upgrade:{cost:null,requires:null,available:!1}},"diagnostic-bench":{route:"E",title:"诊断维修台",district:"能源区",slot:"sensor-laboratory",cost:15,training:"E-A1-04",upgrade:{cost:null,requires:null,available:!1}},"battery-station":{route:"E",title:"电池管理站",district:"能源区",slot:"battery-junction",cost:25,training:"E-A1-05",upgrade:{cost:null,requires:null,available:!1},requiresLevels:["E-A1-05","E-A1-06"]},"energy-core":{route:"E",title:"智能能源核心",district:"能源区",slot:"city-core",cost:40,training:"E-A1-09",upgrade:{cost:null,requires:null,available:!1}}},ne={"first-device":"初次启动设备","three-step-navigator":"林地三步向导","chapter-one-awakened":"生活区启程毕业","garden-first-bloom":"彩色花园初绽","clear-signal":"信号复明","stable-thrust":"稳定推进","sensor-restored":"传感器修复","balanced-cells":"三类能源归位","low-pressure-clear":"低压解除","efficient-reserve":"储能算法复核","counterexample-found":"故障追踪员","energy-city-restored":"能源区复明"},L={missions:Jn,buildings:Hn,achievements:ne};function hn(n){if(n.length>1500)throw new Error("输入超出长度限制。");const e=n.trim().split(/\s+/),t=e.findIndex(l=>!/^[+-]?\d{1,11}$/.test(l));if(t===0)throw new Error("读数数量必须是整数。");if(t>0)throw new Error("第 "+t+" 个读数必须是整数。");const[i,...s]=e.map(Number);if(i<2||i>100)throw new Error("读数数量必须在 2 到 100 之间。");if(s.length!==i)throw new Error("应有 "+i+" 个读数，实际读到 "+s.length+" 个。");const a=s.findIndex(l=>l<-2147483648||l>2147483647);if(a>=0)throw new Error("第 "+(a+1)+" 个读数超出 32 位有符号整数范围。");return s}function ee(n){const t=[...new Set(n)].sort((i,s)=>s-i)[1]??null;return{candidate:t,count:t===null?0:n.filter(i=>i===t).length}}const S=Object.freeze({levelId:"K-01-01",version:1,start:0,goal:1,cells:3,maxCommands:12,movementMs:240,collisionMs:120,chestMs:320}),Z=Object.freeze({"K-01-02":Object.freeze({levelId:"K-01-02",version:1,cols:3,rows:2,start:Object.freeze({x:0,y:0}),obstacles:Object.freeze([Object.freeze({x:0,y:1})]),goal:Object.freeze({x:2,y:1}),allowedCommands:Object.freeze(["east","south"]),maxCommands:12,movementMs:240,approachMs:140,collisionMs:120,chestMs:320,powerGlowMs:450})}),nn=Object.freeze({"K-01-03":Object.freeze({levelId:"K-01-03",version:1,cells:6,start:0,goal:3,maxCell:5,movementMs:240,approachMs:140,collisionMs:120,chestMs:320,powerGlowMs:450})}),en=Object.freeze({"K-02-01":Object.freeze({levelId:"K-02-01",version:1,min:0,max:6,goal:4,boxPulseMs:180,flowerStepMs:110,overflowShakeMs:120})});function te(n){return n===S.levelId?["move"]:n==="K-01-03"?["move:0"]:n==="K-02-01"?["flowers:0"]:[]}function bn(n){return Array.isArray(n)&&n.length<=S.maxCommands&&n.every(e=>e==="move")}function $(n,e){if(n===S.levelId)return bn(e);if(Object.hasOwn(Z,n)){const t=Z[n];return Array.isArray(e)&&e.length<=t.maxCommands&&e.every(i=>t.allowedCommands.includes(i))}return Object.hasOwn(nn,n)?Array.isArray(e)&&e.length<=1&&e.every(t=>typeof t=="string"&&/^move:-?\d{1,3}(?:\.\d{1,3})?$/.test(t)):Object.hasOwn(en,n)?Array.isArray(e)&&e.length<=1&&e.every(t=>typeof t=="string"&&/^flowers:-?\d{1,3}(?:\.\d{1,3})?$/.test(t)):!1}function ie(n){if(!bn(n))throw new TypeError("Invalid robot commands");let e=S.start;const t=[];for(const[s]of n.entries()){const a=e+1;if(a>=S.cells)return t.push({kind:"collision",at:e,index:s,duration:S.collisionMs}),{source:"simulation",position:e,actions:t,status:"collision"};t.push({kind:"move",from:e,to:a,index:s,duration:S.movementMs}),e=a}const i=e===S.goal?"passed":e===S.start?"empty":"overshoot";return{source:"simulation",position:e,actions:t,status:i}}function se(n,e="K-01-02"){if(!Object.hasOwn(Z,e)||!$(e,n))throw new TypeError("Invalid robot commands");const t=Z[e];let i=t.start.x,s=t.start.y;const a=[],l=[{x:i,y:s}];if(n.length===0)return{source:"simulation",levelId:e,position:{x:i,y:s},hitCell:null,visited:l,actions:a,status:"empty",reason:"empty"};let d=!1;for(let u=0;u<n.length;u++){const c=n[u],f=i+(c==="east"?1:0),g=s+(c==="south"?1:0),w=f<0||f>=t.cols||g<0||g>=t.rows,E=!w&&t.obstacles.some(v=>v.x===f&&v.y===g);if(w||E){const v=d;return a.push({kind:v?"overshoot_bump":E?"obstacle_bump":"edge_bump",dir:c,from:{x:i,y:s},to:{x:f,y:g},index:u,duration:t.approachMs+t.collisionMs}),{source:"simulation",levelId:e,position:{x:i,y:s},hitCell:{x:f,y:g},visited:l,actions:a,status:v?"overshoot":"collision",reason:v?"overshoot":E?"obstacle":"boundary"}}a.push({kind:"move",dir:c,from:{x:i,y:s},to:{x:f,y:g},index:u,duration:t.movementMs}),i=f,s=g,l.push({x:i,y:s}),i===t.goal.x&&s===t.goal.y&&(d=!0)}return i===t.goal.x&&s===t.goal.y?{source:"simulation",levelId:e,position:{x:i,y:s},hitCell:null,visited:l,actions:a,status:"passed",reason:"passed"}:d?{source:"simulation",levelId:e,position:{x:i,y:s},hitCell:{x:i,y:s},visited:l,actions:a,status:"overshoot",reason:"overshoot"}:{source:"simulation",levelId:e,position:{x:i,y:s},hitCell:null,visited:l,actions:a,status:"incomplete",reason:"incomplete"}}function re(n,e="K-01-03"){if(!Object.hasOwn(nn,e))throw new TypeError("Invalid param level");const t=nn[e],i=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n.trim()):NaN;return n==null||typeof n=="string"&&n.trim()===""?{source:"simulation",levelId:e,steps:0,position:t.start,status:"empty",reason:"empty"}:!Number.isFinite(i)||!Number.isInteger(i)?{source:"simulation",levelId:e,steps:i,position:t.start,status:"invalid",reason:"non_integer"}:i<0?{source:"simulation",levelId:e,steps:i,position:t.start,status:"invalid",reason:"negative"}:i===0?{source:"simulation",levelId:e,steps:0,position:t.start,status:"empty",reason:"empty"}:i<t.goal?{source:"simulation",levelId:e,steps:i,position:i,status:"incomplete",reason:"incomplete"}:i===t.goal?{source:"simulation",levelId:e,steps:i,position:t.goal,status:"passed",reason:"passed"}:i<=t.maxCell?{source:"simulation",levelId:e,steps:i,position:i,status:"overshoot",reason:"overshoot"}:{source:"simulation",levelId:e,steps:i,position:t.maxCell,status:"collision",reason:"boundary"}}function ae(n,e="K-02-01"){if(!Object.hasOwn(en,e))throw new TypeError("Invalid garden level");const t=en[e],i=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n.trim()):NaN;return!Number.isFinite(i)||!Number.isInteger(i)?{source:"simulation",levelId:e,flowers:0,status:"overflow",reason:"non_integer"}:i<t.min?{source:"simulation",levelId:e,flowers:i,status:"overflow",reason:"negative"}:i>t.max?{source:"simulation",levelId:e,flowers:i,status:"overflow",reason:"tooLarge"}:i===0?{source:"simulation",levelId:e,flowers:0,status:"empty",reason:"empty"}:i<t.goal?{source:"simulation",levelId:e,flowers:i,status:"incomplete",reason:"incomplete"}:i===t.goal?{source:"simulation",levelId:e,flowers:i,status:"passed",reason:"passed"}:{source:"simulation",levelId:e,flowers:i,status:"overshoot",reason:"overshoot"}}function de(n){if(!Array.isArray(n)||n.length===0)return"0";const e=String(n[0]);return e.startsWith("move:")?e.slice(5):"0"}function oe(n){if(!Array.isArray(n)||n.length===0)return"0";const e=String(n[0]);return e.startsWith("flowers:")?e.slice(8):"0"}function ce(n,e){if(n===S.levelId)return ie(e);if(Object.hasOwn(Z,n))return se(e,n);if(Object.hasOwn(nn,n)){if(!$(n,e))throw new TypeError("Invalid robot commands");return re(de(e),n)}if(Object.hasOwn(en,n)){if(!$(n,e))throw new TypeError("Invalid robot commands");return ae(oe(e),n)}throw new Error("未知儿童路线关卡: "+n)}const yn={"E-A1-01":{stdin:`8
9 3 7 9 5 7 2 7
`,stdout:`7 3
`,cases:8},"E-A1-02":{stdin:`10
3 5 3 2 5 7 2 8 7 1
`,stdout:`3 5 2 7 8 1
`,cases:8,station:"雷达净化站",mission:"备用电源接通后，同一目标的多次回波挤满了雷达。保留每个信号的首次出现，恢复清晰的目标轨道。",skill:"array.dedup",hints:["从左到右处理。后续遇到同样的读数时，原来的目标位置保持不动。","处理下标 i 时，只需要检查 i 前面的读数。相同值位于 i 后方时，i 仍是首次出现。","给每个新读数单独设置重复标记。内层循环找到相同值即可停止，只有未找到时才输出。"],review:"如果你的程序已经逐项向前比较，可以改成用辅助数组保存已保留的读数。遇到相同值立即停止比较。重复很多时，检查的候选会变少，最坏情况仍是 O(n²)。"},"E-A1-03":{stdin:`10
2 3 5 1 4 6 8 2 3 1
`,stdout:`4
1 4 6 8
`,cases:8,station:"推进稳定器",mission:"姿态喷口正在反复点火。找出最长的一段连续递增读数，给推进器选定连续而稳定的能量带。",skill:"array.increasing",hints:["比较相邻两项。后一个值严格更大时，当前区间才能延伸。","记住正在扫描的区间起点和目前最佳区间。遇到相等或下降时，从当前读数重开一段。","只在当前长度严格超过最佳长度时替换，使并列时保留最早的区间。"],review:"保留原有扫描方式，再试试用下标记录起点和终点。找到区间后从原数组输出，跳过复制临时数组。整题可以用 O(n) 时间完成。"},"E-A1-04":{stdin:`4
5 2 7 3
`,stdout:`2
`,cases:8,station:"诊断维修台",mission:"某台温度传感器在全正读数时仍上报 0。检查故障控制器，修复最低值读取。",skill:"array.initialization",hints:["先手算公开样例。确认输出的数是否真的出现在输入中。","检查开始读数组之前候选最小值由什么决定。全正时 0 会不会被替换？","让第一次成功读到的值成为候选，再比较接下来的读数。单元素时也必须赋值。"],review:"仅修正候选的来源即可保留原比较逻辑。可以先单独读取首项，也可以在循环的第一轮初始化。两种方法都能避免把 0 或一个随意挑选的常量当作真实读数。",guided:`#include <stdio.h>
int main(void) {
    int n, x, minimum = 0;
    if (scanf("%d", &n) != 1) return 1;
    for (int i = 0; i < n; ++i) {
        if (scanf("%d", &x) != 1) return 1;
        if (x < minimum) minimum = x;
    }
    printf("%d\\n", minimum);
    return 0;
}
`},"E-A1-05":{stdin:`6
-2 0 3 5 0 -1
`,stdout:`2 2 2
`,cases:8,station:"电池分流台",mission:"充电与放电共用一条主线。把正负电流分到两条线路，并单独登记零电流读数。",skill:"array.count",hints:["每个读数只属于正数、零或负数中的一个。","三个计数器都从 0 开始。用互斥分支，每轮只增加一个。","输出按正、零、负排列。检查这三个计数之和是否正好等于 n。"],review:"如果你把数据按类别另存到了数组，可以改成逐项读取并计数。分类不需要回来访问前面的值，因此只需要常数额外空间。"},"E-A1-06":{stdin:`6
4 1 2 5 0 1
3
`,stdout:`2
`,cases:8,station:"低压警报线路",mission:"线路有间歇性低压，零散读数无法判断停电风险。定位连续低于阈值的最长一段。",skill:"array.reset",hints:["读数等于阈值时也会结束低压段。","用两个计数器。一个记录当前连续段长度，另一个记录已经发现的最长长度。","每次读到低值就更新最长长度。这样最后一段延伸到数组末尾时也会被记录。"],review:"逐个读数更新连续长度就可以覆盖任意段落。若阈值在输入末尾，先将读数保存到数组，再按阈值扫描。把终点和中途断点分开处理会更容易漏掉末尾。"},"E-A1-07":{stdin:`6
5 2 5 3 3 1
`,stdout:`3 2
`,cases:8,station:"计算效率对照台",mission:"发电机已能筛选备用值。沿用相同的输出规则，对照多遍扫描与单遍维护两种设计。",skill:"array.efficiency",hints:["先保证原有正确解法也能通过。尝试分别数一数自己写了几次完整的数组遍历。","如果新读数超过最大值，想一想旧最大值和它的出现次数可以担任什么角色。","最大值重复时只更新最大值次数。较小值可能创建新候选，也可能只增加当前候选次数。"],review:"多遍与单遍都是 O(n)，单遍减少数组扫描次数，但同时维护两组计数更容易出错。调试时用一组含重复最大值和负数的独立例子，对照每一次状态更新。这里没有实测访问次数。"},"E-A1-08":{stdin:`4
9 9 3 1
`,stdout:`3 1
`,cases:8,station:"盲测维修台",mission:"旧控制器把并列第一也当成第二。先提供并解释一份让它输出错误的输入，再修好控制器并重放这份输入。",skill:"array.counterexample",hints:["想找一个输入，让错误版本和正确规格对“第二大”的理解不同。","试着让最大值出现在两个位置。加入一个不同的较小值，方便观察两份输出。","用两个不同指标核对你的反例：备用值必须小于最大值，其次数只数该备用值。"],review:"把反例加入自己的回归清单。先测重复最大值，再测全相等和全负。对于这题，测试的价值取决于它能否区分两种逻辑，而非数据长度。",guided:`#include <stdio.h>
int main(void) {
    int n, a[100], maximum, second, count = 0;
    if (scanf("%d", &n) != 1 || n < 2 || n > 100) return 1;
    for (int i = 0; i < n; ++i) if (scanf("%d", &a[i]) != 1) return 1;
    maximum = a[0] > a[1] ? a[0] : a[1];
    second = a[0] > a[1] ? a[1] : a[0];
    for (int i = 2; i < n; ++i) {
        if (a[i] >= maximum) {
            second = maximum;
            maximum = a[i];
        } else if (a[i] > second) {
            second = a[i];
        }
    }
    for (int i = 0; i < n; ++i) if (a[i] == second) ++count;
    printf("%d %d\\n", second, count);
    return 0;
}
`},"E-A1-09":{stdin:`7
2 5 5 1 1 1 3
`,stdout:`5 2 3
`,cases:8,station:"能源核心控制台",mission:"主城能源核心进入保护状态。校准峰值、峰值次数和最长连续相等段后，分区恢复供电。",skill:"array.energy_core",hints:["最大值次数统计的是全数组。连续相等段只比较相邻读数。","把峰值统计和连续段长度维护成两组变量，遇到新峰值和遇到不同相邻值是两种独立事件。","每次扫描都检查当前相等段是否创造新纪录。单元素同时是峰值、一次出现和长度 1 的连续段。"],review:"先保持两个子问题各自正确，再决定是否合并扫描。区分“全局相等次数”和“相邻相等的段长”，用峰值较短而较小值段更长的测试隔离两种统计。"},"E-A2-01":{stdin:`5
4 1 4 -2 0
`,stdout:`-2 0 1 4 4
`,cases:8,station:"齿轮货柜分拣台",mission:"货运分拣机构发生序列错乱，无序货柜堵塞运输轨道，导致浮空城物资供应中断。请读取全部货柜编号，按照从小到大的顺序输出，并完整保留重复编号。",skill:"c.sort",hints:["考虑如何通过比较货柜编号，逐步建立正确的排列顺序。","使用数组保存货柜编号，通过循环控制比较范围，必要时使用临时变量交换两个元素。","重复编号不能被删除，负数和极值同样需要正确参与排序，输出末尾不要保留多余空格。"],review:"排序的核心是通过元素比较建立有序序列，可采用冒泡排序或选择排序。排序只改变元素的位置，不改变元素的数量与数值。应确保已排序、逆序、重复元素和极值输入均能得到正确结果。",guided:`#include <stdio.h>

int main(void) {
    int n, a[105];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    // TODO: 将货柜编号按升序排列

    // TODO: 按要求输出全部货柜编号

    return 0;
}`},"E-A2-02":{stdin:`6
1 2 2 2 4 9
2
`,stdout:`1
`,cases:8,station:"黄铜仓储检索台",mission:"仓储定位系统失去货柜索引，运输机械无法准确提取指定物资，导致城市配送网络陷入停滞。请在已升序排列的货柜编号中查找目标编号首次出现的下标，下标从零开始，未找到时输出 -1。",skill:"c.search",hints:["利用货柜编号已经升序排列的特点，考虑顺序查找或二分查找。","设置变量记录目标编号首次出现的位置，区分货柜编号与数组下标。","找到目标不一定意味着找到了首次出现的位置，同时注意目标不存在、位于数组两端以及全部元素相同的情况。"],review:"有序数组可以通过顺序查找或二分查找定位目标元素，时间复杂度分别为 O(n) 和 O(log n)。二分查找在找到目标后仍需确认其左侧是否存在相同元素。数组下标从零开始，目标不存在时统一返回 -1。",guided:`#include <stdio.h>

int main(void) {
    int n, k, a[105];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &k);

    // TODO: 查找目标编号首次出现的位置

    // TODO: 按要求输出检索结果

    return 0;
}`},"E-A2-03":{stdin:`5
3 1 3 2 1
`,stdout:`1 2
2 1
3 2
`,cases:8,station:"中央订单调度枢纽",mission:"中央物流枢纽的订单序列发生严重混乱，重复订单与失序指令使总仓闸门进入紧急锁定状态，浮空城面临全面物资断供。请按照订单值从小到大的顺序完成分类汇总，每行输出一个不同的订单值及其出现次数，恢复中央物流调度。",skill:"c.aggregate",hints:["思考如何将无序订单转换为便于分类统计的序列，再完成相同订单的汇总。","使用变量维护当前正在统计的订单值及其累计出现次数，注意不同订单之间的状态切换。","特别检查最后一组订单是否被输出，以及单元素、全部相同和包含负数的情况。"],review:"聚合排序将有序排列与重复元素计数结合，使相同订单能够集中处理。遍历有序序列时需要维护当前订单值及其出现次数，并在分组发生变化时完成结算。最后一组数据不会自然触发下一次分组切换，因此必须确保其被正确输出。",guided:`#include <stdio.h>

int main(void) {
    int n, a[105];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    // TODO: 建立有序的订单处理序列

    // TODO: 统计不同订单值及其出现次数

    // TODO: 按要求逐行输出汇总结果

    return 0;
}`},"E-A3-01":{stdin:`2 3
1 2 3
4 5 6
`,stdout:`6 15
`,cases:8,station:"星图矩阵观测台",mission:"修复星图矩阵观测台的横向汇流校准仪：读入 r 行 c 列的整数矩阵，按行分别计算并输出每一行所有元素之和。",skill:"c.matrix",hints:["确认方向：按行汇流，而非按列汇流。外层循环应控制行号 i（从 0 到 r - 1），内层循环在当前行内横向扫过列号 j（从 0 到 c - 1）。","累加器的清零时机：每一行的总和都是独立结果。保存当前行和的变量 sum 应在进入外层循环之后、进入内层循环之前清零，而不是只在最外层清零一次。","边界与格式检查：使用定长二维数组（如 int grid[105][105]）存储数据，注意负数与单行单列边界，确认各行结果之间空格分隔并末尾换行。"],review:"二维数组按行处理的核心模式是：外层固定行号并初始化当前行状态，内层遍历该行所有列并完成累加，内层结束后立即产出本行结果。常见误区包括内外层循环写反导致误算列和、切换新行时未把 sum 清零、或使用变长数组 int a[r][c]。如果题目只需输出行和而无需再次访问矩阵，也可以思考边读入边累加的写法。",guided:`#include <stdio.h>

#define MAX_R 105
#define MAX_C 105

int main(void) {
    int r, c;
    int grid[MAX_R][MAX_C];

    if (scanf("%d %d", &r, &c) != 2) {
        return 0;
    }

    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &grid[i][j]);
        }
    }

    /* TODO 1: 外层遍历每一行 i (0 ~ r-1) */
    /* TODO 2: 在每一行开始前初始化该行累加器 sum = 0 */
    /* TODO 3: 内层遍历该行所有列 j (0 ~ c-1)，累加 grid[i][j] */
    /* TODO 4: 按题目要求格式输出当前行和 */

    return 0;
}
`},"E-A3-02":{stdin:`2 3
1 2 3
4 5 6
`,stdout:`1 4
2 5
3 6
`,cases:8,station:"黄铜雷达转向台",mission:"校准黄铜雷达转向台的坐标旋转机构：读入 r 行 c 列的整数矩阵，将其转置为 c 行 r 列的矩阵并输出。",skill:"c.matrix",hints:["先看清输出矩阵的形状：当原矩阵不是方阵（r != c）时，转置后的矩阵是 c 行 r 列。输出阶段的外层循环应该走 c 次，内层循环走 r 次。","寻找新旧坐标的对应关系：转置后第 j 行、第 i 列的位置装的是原矩阵第 i 行、第 j 列的元素。读取原数组 mat 时，第一维仍不能超过 r - 1，第二维不能超过 c - 1。","避免越界与多余空格：切勿把循环上界 r 和 c 写反，也不要对非方阵直接原地交换 mat[i][j] 与 mat[j][i]。每输出完新的一行（共 r 个数）后记得换行。"],review:"矩阵转置的本质是“行列身份互换”：原矩阵的每一列，都会成为转置矩阵的每一行。常见误区包括把非方阵当方阵处理导致丢元素或越界、混淆 mat[i][j] 与 mat[j][i]、以及缺少行内空格或行末换行。",guided:`#include <stdio.h>

#define MAX_R 105
#define MAX_C 105

int main(void) {
    int r, c;
    int mat[MAX_R][MAX_C];

    if (scanf("%d %d", &r, &c) != 2) {
        return 0;
    }

    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &mat[i][j]);
        }
    }

    /* TODO 1: 外层遍历转置后的行号 j (0 ~ c-1) */
    /* TODO 2: 内层遍历转置后的列号 i (0 ~ r-1) */
    /* TODO 3: 正确访问原矩阵中对应的元素并按行输出 */

    return 0;
}
`},"E-A3-03":{stdin:`2 3
1 8 2
8 4 6
`,stdout:`8 0 1
`,cases:8,station:"天穹热点定位仪",mission:"启动观测区穹顶核心——天穹热点定位仪：在 r 行 c 列的整数矩阵中，按行优先顺序找出最大值及其首次出现的行列坐标（行列坐标均从 0 开始）。",skill:"c.matrix",hints:["基准值不能随便设为 0：如果整张星图矩阵全是负数，把初始最大值设为 0 会找不到真正的热点。应直接用 grid[0][0] 初始化 bestVal，并设 bestR = 0、bestC = 0。","行优先扫描与“首次出现”锁止规则：外层按行 i（0 到 r - 1）、内层按列 j（0 到 c - 1）遍历。遇到与当前最大值相等的元素时不要覆写坐标，区分 > 与 >=。","三联变量同步更新：每当 grid[i][j] 严格大于 bestVal 时，同时更新 bestVal、bestR 和 bestC；最后确认输出 0 起坐标，不要加 1。"],review:"在二维空间中定位首个极值，关键在于三点同时成立：以合法首元素 grid[0][0] 为初始基准、以行优先顺序遍历、以严格大于（>）触发值与坐标的原子同步更新。避免初值设为 0、误用 >=、输出 1 起坐标或写成列优先遍历。",guided:`#include <stdio.h>

#define MAX_R 105
#define MAX_C 105

int main(void) {
    int r, c;
    int grid[MAX_R][MAX_C];

    if (scanf("%d %d", &r, &c) != 2) {
        return 0;
    }

    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &grid[i][j]);
        }
    }

    /* TODO 1: 使用首个元素初始化 bestVal、bestR = 0、bestC = 0 */
    /* TODO 2: 按行优先顺序（外层 i，内层 j）遍历所有元素 */
    /* TODO 3: 仅当当前元素严格大于 bestVal 时，同步更新值与坐标 */
    /* TODO 4: 输出最大值及 0-based 行列坐标 */

    return 0;
}
`},"E-A4-01":{stdin:`9 0 5
`,stdout:`5
`,cases:8,station:"控制器模块 · 区间限位工位",mission:"工坊一号装配台的稳压滑阀失去限位保护，过低或过高的信号会直接冲击下游齿轮箱。你需要编写独立的 clamp 限位函数，让每一次读数在输出前都被安全钳制。 修复自动化工坊的限位控制器模块，实现 clamp 函数，将输入读数稳定约束在 [lo, hi] 安全区间内。",skill:"c.functions",hints:["把数轴上的位置看作三段：下限左侧、安全区间内部、上限右侧。想想滑阀指针落在每一段时，仪表最终应该停在哪个刻度。","一旦命中下限或上限条件，可以直接用 return 结束函数并返回对应边界；别忘了顺手验证当 lo 等于 hi 时，你的分支是否依然能稳妥返回同一个锁定值。","检查两条判断：若输入小于下限则返回下限；否则若输入大于上限则返回上限；其余情况直接返回原输入。确认函数末尾没有遗漏 return，且没有擅自添加 main。"],review:"函数通过形参接收外部传入的数值副本，通过 return 向调用方交回计算结果。 return 语句一旦执行会立刻结束当前函数，后续语句不再运行。 良好的边界设计（下限、区间内、上限、lo == hi）能让函数在极端工况下依然稳定。",guided:`int clamp(int x, int lo, int hi) {
    /* Step 1: 检查 x 是否低于下限 lo */
    /* TODO: 补全下限判断与返回 */

    /* Step 2: 检查 x 是否高于上限 hi */
    /* TODO: 补全上限判断与返回 */

    /* Step 3: 落在 [lo, hi] 区间内（含 lo == hi）时返回当前值 */
    /* TODO: 补全默认返回 */
}
`},"E-A4-02":{stdin:`4
1 5 2 7
3
`,stdout:`2
`,cases:8,station:"电池组模块 · 低电巡检工位",mission:"二号装配台的蓄电池阵列出现局部亏电，巡检探针需要沿原槽位逐节扫测，而不能把整排笨重的电池搬离机架复制。你需要编写 count_low 函数，精准清点严格低于安全阈值 k 的电芯数量。 修复电池组巡检模块，实现 count_low 函数，统计电池组中电量严格低于阈值 k 的单元数量。",skill:"c.functions",hints:["巡检探针只需一个从 0 起步的计数器，再顺着编号 0 到 n-1 逐格查看每节电芯的读数，发现达标的低电单元就把计数器加一。","仔细核对“严格低于阈值 k”的含义：读数刚好等于 k 时仍属安全边缘，不应触发告警；此外，如果 n 为 0，循环体一次也不应进入，直接返回初始计数 0。","直接用下标读取传入的数组即可，不需要新建数组拷贝数据。确认循环变量从 0 开始、严格小于 n 结束，且函数内不含 main 或打印语句。"],review:"将数组传入函数时，C 语言不会把整个数组完整拷贝一份，而是让函数直接通过起始位置访问原数组。 数组形参本身不携带长度信息，因此必须把元素个数 n 一同传入以防越界。 边界条件（如严格小于 < 与小于等于 <=、空数组 n == 0）往往决定模块在真实工况下是否可靠。",guided:`int count_low(const int a[], int n, int k) {
    /* Step 1: 初始化低电计数器（确保 n == 0 时也能安全返回 0） */
    /* TODO: 声明并初始化计数变量 */

    /* Step 2: 遍历 0 到 n-1 的每个电芯槽位 */
    /* TODO: 编写循环与严格小于 k 的判断条件 */

    /* Step 3: 返回统计总数 */
    /* TODO: 返回计数结果 */
}
`},"E-A4-03":{stdin:`4
2 -1 5 0
`,stdout:`6 5
`,cases:8,station:"模块联调 · 中央自动化核心（Boss）",mission:"中央自动化核心需要两项读数才能重新启动。让 sum_array 计算总和，max_array 找出最大值，再由 main 把两个函数的返回值送到对应的输出位置。",skill:"c.functions",hints:["在 main 中读完数组，分别调用两个函数。试着用两个局部 int 变量接收返回值，再把它们交给 printf。只调用函数却丢弃结果，或直接打印样例数字，都无法通过验收。","想一想：如果整组读数全是负数，而你的最大值变量一开始设为 0，比较之后结果会变成什么？最稳妥的做法，是直接把数组中第一个真实元素当作初始峰值候选。","如果提示未判定，检查是否在运行时按条件选择函数。改为直接调用 sum_array 和 max_array，先输出总和，再输出最大值。分两次打印也要用空白隔开。用单元素和总和为零的数组试一试。"],review:"把复杂任务拆分为职责单一的独立函数（sum_array 与 max_array），能显著提升代码可读性与可维护性。 主控程序 main 负责调度流程与汇合返回值，各功能模块只管把自己的计算做到极致。 寻找最值时以首元素初始化是工程通用准则，能从根源规避全负数场景下的“假零峰值”缺陷。",guided:`#include <stdio.h>

#define MAX_N 100

/* 模块一：独立求和函数 */
int sum_array(const int a[], int n) {
    /* TODO: 初始化累加器，遍历前 n 个元素求和并返回 */
}

/* 模块二：独立峰值函数 */
int max_array(const int a[], int n) {
    /* TODO: 使用首元素作为初始候选值（切勿初始化为 0），遍历比较并返回最大值 */
}

int main(void) {
    int n = 0;
    int a[MAX_N];

    /* Step 1: 读取输入数据 */
    /* TODO: 读入 n 与数组元素 */

    /* Step 2: 分别调用两个独立模块，汇合返回值 */
    /* TODO: 调用 sum_array(a, n) 与 max_array(a, n) */

    /* Step 3: 输出联调结果 */
    /* TODO: 输出总和与最大值 */

    return 0;
}
`},"E-A5-01":{stdin:`aAaB a
`,stdout:`2
`,cases:8,station:"黄铜通讯译码站",mission:"校准浮空城通讯塔频段计数器：读入一段长度 1 至 80 的无空格 ASCII 信号词与一个目标字符，准确统计该目标字符出现的次数（严格区分大小写）并输出。",skill:"c.strings",hints:["先把信号词存进一个长度至少为 81 的 char 数组（为终止符 '\\0' 预留 1 字节），再读入目标字符。随后从下标 0 开始逐个检查字符，直到遇见终止符 '\\0'。",'使用 scanf("%80s %c", word, &target) 时，%c 前的空格会跳过单词与目标字符之间的空白。准备一个初值为 0 的整型计数器，每当 word[i] == target 时加 1。',"检查三个关键细节：1) 数组长度至少为 81（遵循 C11 且不使用 VLA）；2) 计数器在循环前初始化为 0；3) 直接用 == 比较字符（C 语言天然区分大小写，切勿额外做大小写转换）。"],review:"C 语言字符串以 '\\0' 结尾，最大长度 80 的单词必须预留 81 字节空间（char word[81]）。ASCII 字符本质是整数编码，'a' 与 'A' 数值不同，直接比较即可严格区分大小写；读取单个目标字符时在格式化串的 %c 前加空格，能避免误读中间空白。",guided:`#include <stdio.h>

#define MAX_LEN 81

int main(void) {
    char word[MAX_LEN];
    char target;

    if (scanf("%80s %c", word, &target) != 2) {
        return 0;
    }

    /* TODO 1: 初始化初值为 0 的计数器 */
    /* TODO 2: 从下标 0 遍历到 word[i] == '\\0' 之前 */
    /* TODO 3: 区分大小写比对 word[i] == target，匹配时累加计数 */
    /* TODO 4: 输出最终统计次数并换行 */

    return 0;
}
`},"E-A5-02":{stdin:`ROBOT
`,stdout:`TOBOR
`,cases:8,station:"黄铜双向通讯倒带机",mission:"修复通讯塔反向中继器：读入一个长度 1 至 80 的无空格 ASCII 单词，将其字符顺序完全反转后输出。允许使用任意正确的 C11 实现方式，不提前要求指针语法。",skill:"c.strings",hints:["先确定字符串有效长度 len（不包含末尾的 '\\0'）。反转可以原地首尾两两交换，也可以从下标 len - 1 倒序处理到 0。","若采用原地交换：设 left = 0、right = len - 1，当 left < right 时用临时变量 temp 交换 s[left] 与 s[right]，再让 left++、right--。切记不要把 s[len] 处的 '\\0' 换到开头。","若采用辅助数组 rev[81]：把 s[len - 1 - i] 写入 rev[i] 后，务必在循环结束时手动补上 rev[len] = '\\0'。若采用原地交换，请确认循环条件不是 i < len（否则会把字符串换回原样）。"],review:"字符串有效下标为 0 到 len - 1，下标 len 存放的是终止符 '\\0'，不可参与反转交换。原地双端交换只需遍历到中点（left < right）；若写入新字符数组则必须显式补全末尾 '\\0'，同时检查奇偶长度、单字符与重复字符边界。",guided:`#include <stdio.h>
#include <string.h>

#define MAX_LEN 81

int main(void) {
    char s[MAX_LEN];

    if (scanf("%80s", s) != 1) {
        return 0;
    }

    /* TODO 1: 计算有效长度 len（不包含末尾 '\\0'） */
    /* TODO 2: 用下标双端交换（left < right 与 temp）或逆序构造反转结果 */
    /* TODO 3: 确认末尾 '\\0' 保持完整，输出反转后的字符串并换行 */

    return 0;
}
`},"E-A5-03":{stdin:`AbC12z
`,stdout:`2 2 2
`,cases:8,station:"通讯塔核心校验阵列",mission:"重启通讯塔核心校验阵列：读入一段长度 1 至 80、由 ASCII 字母或数字组成的电码串，依次统计并输出其中大写字母、小写字母与数字字符的数量。本关仅做三类字符计数，不增加额外分类规则。",skill:"c.strings",hints:["声明 char code[81] 读入电码串，并准备三个初值为 0 的整型计数器：分别记录大写字母、小写字母和数字字符的数量。","遍历到 '\\0' 为止，对每个字符 c 用区间判断分类：c >= 'A' && c <= 'Z' 归入大写；c >= 'a' && c <= 'z' 归入小写；c >= '0' && c <= '9' 归入数字。","注意三点：1) C 语言中不能写 'A' <= c <= 'Z'，必须拆成逻辑与 &&；2) 数字字符 '0'~'9' 必须带单引号，不能写成整数 0~9；3) 输出顺序严格为“大写 小写 数字”，空格分隔。"],review:"利用 ASCII 编码连续区间（'A'..'Z'、'a'..'z'、'0'..'9'）与逻辑与 && 进行多分支统计，是字符分类的基础模式。牢记字符常量 '0'（ASCII 48）与整数 0 完全不同，且只按题目契约输出三类数量，不附加额外文本。",guided:`#include <stdio.h>

#define MAX_LEN 81

int main(void) {
    char code[MAX_LEN];

    if (scanf("%80s", code) != 1) {
        return 0;
    }

    /* TODO 1: 初始化 upper、lower、digit 三个计数器为 0 */
    /* TODO 2: 遍历至 code[i] == '\\0' 之前，按 ASCII 区间用 && 分别累加 */
    /* TODO 3: 按“大写 小写 数字”的顺序空格分隔输出并换行 */

    return 0;
}
`},"E-A6-01":{stdin:`2 7
`,stdout:`7
`,cases:8,station:"浮空城内存坐标维修站",mission:"修复浮空城内存坐标维修站：定义函数 void set_value(int *p, int v)，利用传入的指针参数 p 定位调用方内存单元，将目标整数修改为新值 v。",skill:"c.pointers",hints:["先分清两个东西：参数 p 里装着的是目标变量的“门牌号”（地址），而 *p 才代表门牌号背后那个真正的整数变量。要改写调用方变量，必须操作 *p 而不是 p 本身。","函数签名必须严格写作 void set_value(int *p, int v)。在函数内部，通过解引用赋值语句把 v 写入 p 所指向的单元，并确认不需要 return 数值，也不需要在函数内打印。","排查三个高频误区：1) 不能写成 p = &v（那只改了形参 p 自己存的地址，没动调用方变量）；2) 函数内不要用 scanf/printf 替代对 *p 的写入；3) 建议先判断 p != NULL 再执行解引用写入，且确认 0、负数及初值等于 v 时都能直接覆盖写入。"],review:"普通参数是值传递（只改副本）；指针参数把调用方变量的地址传入，解引用 *p 即可直接读写原变量。 p 表示地址（坐标 A），*p 表示该地址处存放的整数对象本身。 修改形参指针本身的指向（如 p = ...）不会改变调用方原变量的值。",guided:`void set_value(int *p, int v) {
    /* Step 1: 建议先检查指针 p 是否为空（NULL） */
    /* Step 2: 通过解引用 *p 将新值 v 写入调用方整数变量 */
    /* 注意：不要写成 p = &v，也不要添加 main 函数或 printf */
}
`},"E-A6-02":{stdin:`3 8
`,stdout:`8 3
`,cases:8,station:"双臂内存交换维修台",mission:"校准双臂内存交换维修台：实现函数 void swap(int *a, int *b)，通过解引用交换调用方两个整数的数值，并确保相等值、负数及同址交换（a 与 b 指向同一变量）均安全正确。",skill:"c.pointers",hints:["如果直接把 *b 写进 *a，原来的 *a 会被立刻覆盖丢失。先用一个普通 int 临时变量把 *a 备份下来，再覆盖 *a，最后把备份写入 *b。","切记你要交换的是地址背后存放的整数（*a 和 *b），而不是交换形参指针 a 和 b 自己存的地址。修改局部形参指针本身对调用方没有任何效果。","核对防御性细节：1) 建议先判断 a == NULL || b == NULL || a == b 时直接返回；2) 切勿使用无同址保护的异或交换（*a ^= *b 等），当 a 与 b 指向同一对象时会把数值清零；3) 确认负数与两数相等时结果均保持完整。"],review:"C 语言赋值始终是值复制：把 *b 赋给 *a 后，*b 依然保有原值，不会被“取空”。 只交换局部指针变量 a 与 b 的地址指向，完全不会影响调用方的原始整数。 涉及双指针写入时必须考虑别名/同址（a == b）情况，三步临时变量法天然免疫清零陷阱。",guided:`void swap(int *a, int *b) {
    /* Step 1: 处理空指针或两指针指向同一对象（a == b）的情况 */
    /* Step 2: 使用普通 int 临时变量完成三步解引用值复制 */
    /* 注意：避免无保护的异或交换，不要添加 main 函数或 printf */
}
`},"E-A6-03":{stdin:`4
2 -1 4 0
`,stdout:`5
`,cases:8,station:"浮空城中央内存修复核心（Boss）",mission:"重启浮空城中央内存修复核心：实现函数 int sum_ptr(const int *p, int n)，在合法范围 [0, n - 1] 内通过指针读取 n 个整数并返回总和；当 n <= 0 或 p == NULL 时严禁解引用，直接返回 0。",skill:"c.pointers",hints:["先把累加器初始化为 0。若 n <= 0 或 p == NULL，立刻返回 0，绝不能去读取 *p；否则依次读取偏移 0 到 n - 1 的每个元素并累加。","可通过 *(p + i)（i 从 0 到 n - 1）或递增局部指针副本（cur++）访问每个元素。注意指针本身每次 +1 跨越的是 1 个 int 单元，无需手工乘以 sizeof(int)。","检查四个常见错误：1) 循环下标必须从 0 开始到 n - 1 结束（从 1 开始会漏掉首元素，<= n 会越界）；2) 不要在判空前提前执行 int s = *p;（遇到 n = 0 且 p == NULL 会立刻崩溃）；3) 参数为 const int *p，不可尝试修改指向元素；4) 允许不同正确遍历写法（*(p+i)、p[i] 或移动局部指针均可）。"],review:"指针算术按指向类型步进：对 const int *p 而言，p + i 自动前进 i 个 int 单元。 const int *p 保护原始数组数据只读，指针变量本身仍可偏移或移动。 空指针（NULL）绝不可解引用：先判断 n <= 0 || p == NULL 再进入读取循环是指针函数的基本防线。",guided:`int sum_ptr(const int *p, int n) {
    /* Step 1: 在任何解引用之前先守住 n <= 0 || p == NULL，直接返回 0 */
    /* Step 2: 初始化累加器为 0，在合法范围 [0, n - 1] 内用指针遍历读取并累加 */
    /* Step 3: 返回总和（不要修改原数组，也不要添加 main 函数或 printf） */
}
`},"E-A7-01":{stdin:`12 8
`,stdout:`12 8
`,cases:8,station:"浮空城中央舰员登记港",mission:"修复浮空城中央舰员登记港：定义结构体 struct Crew（含 int id 与 int energy 两个成员），将输入的舰员编号与能源值登记入同一结构体变量，再按 id、energy 顺序输出。",skill:"c.structs",hints:["先在 main 之前定义结构体类型 struct Crew，内部声明两个 int 成员：id 和 energy。注意结构体定义末尾的大括号后面必须带分号。","在 main 中声明一个 struct Crew 变量（例如 struct Crew c;），使用点运算符 . 分别读取两个成员（scanf 时需要给成员取地址 &c.id 与 &c.energy）。","核对三个常见细节：1) 成员名与结构体名须严格拼写为 struct Crew、id、energy；2) 输出顺序必须是先 id 后 energy，切勿颠倒；3) 确认 0 或正负不同字段值均原样输出，不附加额外文字。"],review:"结构体把描述同一对象的多个属性捆绑在一起，提升数据语义清晰度与后续批处理能力。 点运算符 . 的优先级高于取地址运算符 &，因此 &c.id 等价于 &(c.id)，直接取得成员地址。 结构体定义末尾的分号是 C 语法硬要求，遗漏常引发后续行连锁报错。",guided:`#include <stdio.h>

struct Crew {
    int id;
    int energy;
};

int main(void) {
    struct Crew c;
    /* Step 1: 读入两个整数写入 c.id 与 c.energy */
    /* Step 2: 按先 id 后 energy 的顺序输出并换行 */
    return 0;
}
`},"E-A7-02":{stdin:`3
10 5
11 2
12 8
`,stdout:`10 12
`,cases:8,station:"天穹舰队能源调度港",mission:"校准天穹舰队能源调度港：读入 n（1 至 100）组舰员的 id 与 energy 存入定长结构体数组，按输入原顺序筛选并输出所有满足 energy ≥ 5 的舰员 id（空格分隔）；若没有任何舰员达标则输出 NO。",skill:"c.structs",hints:["先用固定上限（如 105）声明 struct Crew 数组读入全部 n 条记录。再用一次顺序循环检查每个元素的 energy 是否大于等于 5，同时记录已经输出了多少个合格舰员。","为了严格保持输入顺序且不输出多余行尾空格：可以用一个计数变量 found（初值 0），每当找到合格舰员时，若 found > 0 就先打印一个空格，再打印该舰员的 id，并让 found++。","重点排查三处易错点：1) 条件必须是 >= 5，写成 > 5 会漏掉能源恰好为 5 的临界舰员；2) 循环结束后若 found == 0，须输出 NO；3) 题目只要求输出 id，不要把 energy 也一起打印出来，也不要使用 VLA（struct Crew a[n]）。"],review:"结构体数组结合了数组的顺序存储与结构体的字段绑定，是表达多字段记录表的核心手段。 临界值（>= 5 vs > 5）与空结果分支（NO）是筛选题最常见的两类边界失分点。 用 found > 0 控制前置空格，比先打印数字再跟空格更容易避免行尾多余空格。",guided:`#include <stdio.h>

#define MAX_CREW 105

struct Crew {
    int id;
    int energy;
};

int main(void) {
    int n = 0;
    struct Crew fleet[MAX_CREW];
    if (scanf("%d", &n) != 1) return 1;
    /* Step 1: 读入 n 组 (id, energy) 到结构体数组 fleet */
    /* Step 2: 按原顺序输出所有 energy >= 5 的舰员 id（用计数变量控制空格） */
    /* Step 3: 若无符合条件的舰员，输出 NO */
    return 0;
}
`},"E-A7-03":{stdin:`3
10 5
8 5
9 7
`,stdout:`9 7
8 5
10 5
`,cases:8,station:"天穹舰队中央指挥港（Boss）",mission:"整编天穹舰队中央指挥港：读入 n 组唯一 id 的舰员结构体记录，按第一优先级 energy 降序、第二优先级（energy 相同时）id 升序完成整结构体排序，并逐行输出排序后的 id 与 energy。",skill:"c.structs",hints:["先用定长结构体数组（如 struct Crew fleet[105]，不使用 VLA）读入全部舰员。思考：给定两名舰员 A 和 B，什么情况下 B 应该排在 A 前面？先看 energy，energy 相同再看 id。","双关键字判定条件可写成：B 优于 A 当且仅当 (B.energy > A.energy) || (B.energy == A.energy && B.id < A.id)。交换时直接用 struct Crew tmp 交换整个结构体元素，避免只换了一个字段导致张冠李戴。","核对三处高频隐患：1) 第二关键字条件必须带 B.energy == A.energy 前提，否则不同能源的舰员会被 id 误排；2) 确认同能源时 id 是升序（小的在前），而 energy 是降序（大的在前）；3) 单元素（n = 1）与全同分输入也须正常输出全部 n 行。"],review:"多关键字排序的核心是字典序思维：先决主关键字，只有在主关键字平局时才启用次关键字。 C 结构体支持直接整体赋值（a = b），因此用 struct Crew tmp 交换两条记录既简洁又避免字段错位。 把比较规则单独封装成函数（如 comes_before(a, b)），既能减少嵌套 bug，也便于迁移到 qsort 等通用排序接口。",guided:`#include <stdio.h>

#define MAX_CREW 105

struct Crew {
    int id;
    int energy;
};

int main(void) {
    int n = 0;
    struct Crew fleet[MAX_CREW];
    if (scanf("%d", &n) != 1) return 1;
    /* Step 1: 读入 n 组唯一 id 与 energy 到定长结构体数组 fleet */
    /* Step 2: 按 energy 降序、同能源时 id 升序进行整结构体交换排序 */
    /* Step 3: 逐行输出排序后的 id 与 energy */
    return 0;
}
`},"E-A8-01":{stdin:"",stdout:`6
`,cases:8,station:"中央档案读卡站",mission:"修复浮空城中央档案读卡站：在隔离工作目录中以只读方式打开 input.txt，读取整数 n 及随后的 n 个整数，计算总和并输出到标准输出；若 input.txt 不存在，向标准输出打印 NO。",skill:"c.files",hints:["先分清通道：数据来自虚拟隔离工作目录中的文件 input.txt，最终结果仍输出到标准输出（stdout）。第一步永远是判断文件是否成功打开。",'使用 fopen("input.txt", "r") 打开文件并立即检查返回值是否为 NULL。若为 NULL，向标准输出打印 NO 并立刻返回；否则用 fscanf 读取 n 和随后的 n 个整数累加到初值为 0 的变量中，最后调用 fclose。','自检三处细节：1) 缺文件分支打印 NO 后必须立即结束，避免对空指针调用 fscanf；2) n 表示后续整数个数，不参与求和，且要兼容 n=0 和负数；3) 文件名精确为 "input.txt"，不带父目录或宿主绝对路径。'],review:'文件读取的核心节奏是“开、判、用、关”：用 fopen("input.txt", "r") 申请句柄后立刻判空（fp == NULL），文件缺失时按契约输出 NO 属于合法边界；文件存在时读取 n 仅用于控制循环次数而不加入总和，读完后调用 fclose 释放句柄，原文件保持只读不被消耗。',guided:`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("input.txt", "r");
    if (fp == NULL) {
        /* TODO 1: 文件不存在时向标准输出打印 NO 并换行，随后返回 0 */
        return 0;
    }

    int n = 0;
    if (fscanf(fp, "%d", &n) != 1) {
        fclose(fp);
        return 1;
    }

    /* TODO 2: 初始化 sum = 0，循环读取 n 个整数并累加（注意 n 不参与求和） */
    /* TODO 3: 调用 fclose(fp) 关闭文件 */
    /* TODO 4: 将总和输出到标准输出并换行 */

    return 0;
}
`},"E-A8-02":{stdin:`4
2 6 1 6
`,stdout:"",cases:8,station:"巡检报告印制台",mission:"修复基地巡检报告印制台：从标准输入读取整数 n（n≥1）及 n 个整数，找出最大值，并将最大值与一个换行符写入隔离工作目录内的 result.txt。",skill:"c.files",hints:["注意输入输出通道方向：数据来自标准输入（stdin），最终结果必须写入文件 result.txt，标准输出保持为空，不要把答案只打印到屏幕。",'先读入 n 和首个整数作为最大值初值（避免设 0 导致全负数出错），再循环读入其余 n - 1 个整数比较更新；随后用 fopen("result.txt", "w") 创建报告文件，写入最大值与换行并调用 fclose。','核对输出格式与落盘：1) 目标文件名严格为 "result.txt"；2) 文件内容仅包含最大值和一个末尾换行符，无多余说明文字；3) 结束前务必调用 fclose 刷新缓冲区落盘。'],review:'写文件与打印到控制台分属不同通道：以 "w" 模式打开 result.txt 会创建新文件或截断覆盖旧内容，格式化写入后调用 fclose 才能保证缓冲区数据完整落盘；同时以首个输入值初始化最大值，才能稳定覆盖全负数与单元素边界。',guided:`#include <stdio.h>

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1) {
        return 1;
    }

    /* TODO 1: 读取首个整数作为最大值初值，循环读取剩余 n - 1 个整数并更新最大值 */
    /* TODO 2: 以写入模式 "w" 打开 result.txt 并检查句柄是否非空 */
    /* TODO 3: 将最大值与换行符写入 result.txt */
    /* TODO 4: 调用 fclose 关闭文件（标准输出保持为空） */

    return 0;
}
`},"E-A8-03":{stdin:"",stdout:"",cases:8,station:"中央档案管理核心",mission:"重启浮空城中央档案管理核心：读取隔离工作目录中 input.txt 的 n（n≥1）及 n 组舰员 (id, energy)，统计 energy≥5 的舰员数量及全部舰员中的最高 energy，按“数量 最高值”及换行写入 result.txt；若 input.txt 不存在，向标准输出打印 NO 且不生成 result.txt。",skill:"c.files",hints:['先保证安全顺序：第一时间以 "r" 模式打开 input.txt 并判空；若文件不存在，直接向标准输出打印 NO 并结束，切勿提前创建空的 result.txt。',"每条舰员记录含编号 id 与能源值 energy 两个整数。遍历 n 条记录时，用 energy >= 5 累加达标数量，并用首条记录的 energy 初始化全员最高值 maxEnergy（来自全部舰员，而非仅达标舰员）。",'收尾核对四点：1) 判断条件是 energy >= 5，勿漏掉等号；2) 全低（全低于 5）或全负数据时最高值仍须取真实记录中的最大值；3) 先关闭 input.txt，再以 "w" 模式打开 result.txt 写入两个整数与换行；4) 两个 FILE* 均须 fclose。'],review:"综合日志流水线同时考验了文件读、多指标单趟聚合、文件写与异常通道隔离：正常流程走 input.txt → result.txt（标准输出保持安静），缺文件边界走标准输出 NO（且严禁残留 result.txt）；同时独立维护达标计数与全员极值，可一次扫描准确覆盖全低与并列最高边界。",guided:`#include <stdio.h>

int main(void) {
    FILE *in = fopen("input.txt", "r");
    if (in == NULL) {
        /* TODO 1: input.txt 不存在时向标准输出打印 NO 并换行，直接返回 0（不要创建 result.txt） */
        return 0;
    }

    int n = 0;
    if (fscanf(in, "%d", &n) != 1 || n < 1) {
        fclose(in);
        return 1;
    }

    /* TODO 2: 初始化 pass = 0 与全员最高值 best，循环读取 n 组 (id, energy) */
    /* TODO 3: 当 energy >= 5 时累加 pass；对所有记录（含首条与低于阈值者）更新 best */
    /* TODO 4: 关闭 in，以 "w" 模式打开 result.txt 写入 pass 与 best 及换行，再关闭输出文件 */

    return 0;
}
`},"E-A9-01":{stdin:`4
1 7 7 3
`,stdout:`7 1 4
`,cases:8,station:"架空交通调度台",mission:"启动代码城市架空交通枢纽：输入 n（1 至 20）个非负整数车流量，依次输出最大车流量、最大值最早出现的 0 起始下标，以及全部车流量平均值的整数部分。",skill:"c.project",hints:["一次线性扫描即可同时拿到三个答案：总和用于求平均值的整数部分，最大值与最早下标联动更新；关键在于遇到与当前最大值相等的车流时不要覆盖下标。","用第 0 个车流量初始化 maxVal、设 maxIdx = 0，遍历所有 n 个元素累加 sum，仅在当前车流量严格大于（>）maxVal 时才同步更新 maxVal 与 maxIdx；最后平均值整数部分用 sum / n 计算。","用三组边界手算核对：(1) 全部车流相等（如全 0 或全 5）时最早下标必须为 0；(2) 单条车道 n = 1 时可正常计算；(3) 公开样例 4 / 1 7 7 3 输出 7 1 4（18 / 4 取整得 4，不四舍五入）。"],review:"线性扫描整合多指标的核心在于区分状态更新条件：“>”与“>=”的一字之差决定了平局策略；写比较条件前先明确“平局选最先还是最后”。在非负整数前提下，总和整除 n 即可自然得到平均值的整数部分。",guided:`#include <stdio.h>

#define MAX_N 25

int main(void) {
    int n = 0;
    int flow[MAX_N];

    if (scanf("%d", &n) != 1 || n < 1) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &flow[i]);
    }

    /* TODO 1: 用 flow[0] 初始化 maxVal，设 maxIdx = 0，初始化 sum = 0 */
    /* TODO 2: 遍历 0..n-1 累加 sum，仅当 flow[i] > maxVal 时更新 maxVal 与 maxIdx */
    /* TODO 3: 计算平均值整数部分 sum / n，依次输出 maxVal、maxIdx 与均值整数部分 */

    return 0;
}
`},"E-A9-02":{stdin:`2 3
1 2 3
4 0 4
`,stdout:`1 8
`,cases:8,station:"能源矩阵调度盘",mission:"校准城市中央能源调度网络：输入 r 行 c 列的非负整数矩阵，计算各行能源总和，选出总和最大的一行（总和相同时保留最早出现的行），输出从 0 开始的行号及该行总和。允许不同正确算法，不强制唯一初始化写法。",skill:"c.project",hints:["把问题拆成“外层逐行巡检 + 内层累加当前行总和 + 与最优行比较”；每进入新一行前必须把当行累加器清零，既可先存入二维数组，也可边读入边计算行和。","外层循环 i 从 0 到 r - 1，行内清零 rowSum = 0 并累加该行 c 个非负整数。注意最大行号与最大总和必须正确初始化（如以第 0 行初始化，或在非负前提下初始化 bestRow = 0、bestSum = 0），并仅在 rowSum > bestSum 时更新最优解。","检查三类场景：(1) 两行总和相等时是否保留了较小的行号；(2) 若为全 0 矩阵，应保留最早行号 0，总和为 0；(3) 数组静态开空间时，按已登记上限 r, c <= 100 留足容量（若采用边读边算则更省空间）。"],review:"二维网格按行归约的关键在于清晰管理变量作用域：rowSum 属于当前行，每行开始前必须归零；bestRow 与 bestSum 跨越所有行保存当前冠军。在非负整数矩阵契约下，严格大于（>）可稳定守住平局最早行与全 0 矩阵输出 0 0，同时允许数组存储或流式边读边算等多种等价实现。",guided:`#include <stdio.h>

#define MAX_N 105

int main(void) {
    int r = 0, c = 0;
    if (scanf("%d %d", &r, &c) != 2 || r < 1 || c < 1) {
        return 0;
    }

    /* TODO 1: 初始化最优行号 bestRow 与最优行和 bestSum（全 0 矩阵应输出 0 0） */
    /* TODO 2: 外层遍历行 i = 0..r-1，每行开始前将 rowSum 清零 */
    /* TODO 3: 内层读入该行 c 个非负整数累加至 rowSum（也可先存二维数组再求和） */
    /* TODO 4: 按严格大于规则更新 bestRow 与 bestSum（平局保留最早行），最后输出 bestRow 与 bestSum */

    return 0;
}
`},"E-A9-03":{stdin:`ADD 0 5
TAKE 0 2
QUERY 0
TAKE 0 9
QUERY 0
END
`,stdout:`3
NO
3
`,cases:8,station:"天穹之城·代码创世核心",mission:"工程师路线最终章（开放项目，不限制 40 行代码）：实现小型资源库存管理器。初始 3 类资源（0、1、2）库存均为 0；支持 ADD k v、TAKE k v、QUERY k、END（k∈[0,2], v≥0）。ADD 与成功 TAKE 不输出；库存不足 TAKE 保持原库存不变并输出 NO；QUERY 输出当前库存；END 结束处理。",skill:"c.project",hints:["先把“内存库存状态”和“标准输出通道”彻底分开：ADD 与库存充足的 TAKE 只修改库存、不产生任何输出；只有 QUERY 和库存不足的 TAKE 才向标准输出打印内容。","用长度为 3 的数组 stock[3] = {0, 0, 0} 保存三类资源库存。主循环读入指令词并通过 strcmp 分派：END 跳出；ADD 读 k、v 后累加；TAKE 读 k、v 后检查 stock[k] >= v，充足则扣减且不输出，不足则保持库存不变并输出 NO；QUERY 读 k 并输出 stock[k]。","核对边界清单：(1) 仅含 ADD、成功 TAKE 与 END 时标准输出合法为空，切勿打印 OK/Done 等多余文字；(2) stock[k] == v 属于库存充足，应成功扣至 0 且不输出 NO；(3) 失败的 TAKE 不得把库存扣成负数；(4) 指令缓冲至少留 16 字节并引入 <string.h>。"],review:"终章项目综合了输入解析、三类独立状态维护、严格输出协议与边界自测：状态机把命令流 cleanly 映射为“库存变更”与“契约输出”两条独立路径，允许合法空标准输出并把库存不足输出 NO 视为正常契约响应。本关为开放工程项目，不限制 40 行代码，鼓励模块化拆分与自建边界测试。",guided:`#include <stdio.h>
#include <string.h>

int main(void) {
    int stock[3] = {0, 0, 0};
    char cmd[16];

    while (scanf("%15s", cmd) == 1) {
        if (strcmp(cmd, "END") == 0) {
            break;
        }
        /* TODO 1: 处理 ADD k v —— 累加 stock[k] += v，不产生输出 */
        /* TODO 2: 处理 TAKE k v —— 若 stock[k] < v 则保持库存不变并输出 NO；否则扣减且不输出 */
        /* TODO 3: 处理 QUERY k —— 输出 stock[k] 并换行，不修改库存 */
    }

    return 0;
}
`}};function jn(n){if(!(n==="E-A1-01"||!Object.hasOwn(yn,n)))return yn[n]}const le=JSON.parse('[{"id":"K-01-01","route":"K","chapter":"01","title":"机器人苏醒·一步","knowledge":"顺序执行、函数调用外观","mode":"点击→代码","task":"从格0走到格1；只能使用move(1)，撞墙立即停止本次运行","example":"直线3格，目标1；执行一次到达","edge_cases":"零指令失败；两次超过目标","interaction":"点击前进卡片生成一行代码；运行、重置","animation":"RUN后机器人每格240ms平移；到达时宝箱弹开320ms；过量则停在实际格并显示目标轮廓","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-01-02","route":"K","chapter":"01","title":"机器人苏醒·三步","knowledge":"语句顺序、分号","mode":"积木","task":"从(0,0)到(2,1)，先向东2格再向南1格；提供east()、south()","example":"东、东、南到达；南、东、东遇障碍(0,1)","edge_cases":"漏一条指令；撞障碍","interaction":"拖动三张指令卡，右侧同步显示真实C调用；逐步运行","animation":"每步240ms；当前卡高亮；障碍处抖动120ms并停止；成功时路径变为实线","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-01-03","route":"K","chapter":"01","title":"机器人苏醒·参数","knowledge":"整数参数","mode":"填空","task":"在0至5的直线格中，填move(k)的参数使机器人到目标3","example":"k=3到达；k=2停在2","edge_cases":"k=0不动；k>5越界；负值拒绝","interaction":"数字按钮与代码参数双向同步；下一关可键入数字","animation":"运行时逐格240ms；经过的格留淡色足迹；目标星标350ms缩放","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-02-01","route":"K","chapter":"02","title":"彩色花园·种花","knowledge":"整数变量、赋值","mode":"填空","task":"修改int flowers的值，让花盆显示4朵花；限制0至6","example":"flowers=4显示4朵","edge_cases":"0为空；7超出范围","interaction":"拖动数字卡填变量；点击运行；显示变量盒","animation":"变量盒亮起180ms，花按序每朵110ms生长，花数与实际值一致","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-02-02","route":"K","chapter":"02","title":"彩色花园·补种","knowledge":"赋值更新、加法","mode":"积木→填空","task":"已有2朵，再种3朵；使用变量更新得到5","example":"2+3→5","edge_cases":"加0不变；重复运行恢复初始2","interaction":"拖动更新语句，预测结果后运行","animation":"变量盒先展示2，飞入3个花种，各100ms；结果变5后新增3朵","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-02-03","route":"K","chapter":"02","title":"彩色花园·调色师","knowledge":"变量复用、简单乘法","mode":"键入短句","task":"每盆2朵，3盆共需6朵；变量分别保存盆数与每盆数量","example":"3,2→6","edge_cases":"1盆；0盆","interaction":"填数字及运算符，运行后查看花阵列；允许改数量重试","animation":"按行生成花盆每盆180ms，花每朵90ms；总数计数器同步更新","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-03-01","route":"K","chapter":"03","title":"神秘商店·找零钱","knowledge":"减法、输入输出概念","mode":"填空","task":"输入金币8，商品价格3，输出余额5","example":"8 3→5","edge_cases":"价格等于余额；输入保证足够","interaction":"点击金币输入，填算式；运行控制台与商店联动","animation":"金币先排8枚，支付时3枚向收银台飞行250ms，剩余5枚亮起","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-03-02","route":"K","chapter":"03","title":"神秘商店·买两份","knowledge":"乘法、多个变量","mode":"填空→短代码","task":"输入单价与数量，输出总价；数量0至5，单价0至9","example":"3 2→6","edge_cases":"数量0；单价0","interaction":"输入两个数，填写变量计算式，调用显示函数或printf","animation":"每份商品滑入篮子180ms，总价随实际输出揭示；错误输出用并排卡解释","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-03-03","route":"K","chapter":"03","title":"神秘商店·分糖","knowledge":"整数除法、余数","mode":"引导键入","task":"输入糖果数与人数，输出每人分得数量和剩余；人数1至5","example":"8 3→2 2","edge_cases":"整除；糖果少于人数","interaction":"先用拖拽分糖预测，再补代码中的/和%","animation":"每轮给每人一颗，每颗100ms，剩余糖果停在桌面；结果卡300ms淡入","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-04-01","route":"K","chapter":"04","title":"岔路森林·开门","knowledge":"if、关系运算","mode":"积木→填空","task":"钥匙数至少1才能开门；输入钥匙数，输出OPEN或CLOSED","example":"1→OPEN；0→CLOSED","edge_cases":"恰好1；2","interaction":"点击比较符卡，运行两个场景；不提供完整答案","animation":"条件表达式亮起180ms；真时门旋转打开300ms，假时锁轻晃140ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-04-02","route":"K","chapter":"04","title":"岔路森林·两条路","knowledge":"if/else","mode":"填空→短代码","task":"桥承重5，输入货物重量；≤5走桥，否则走绕路","example":"5→BRIDGE；6→DETOUR","edge_cases":"0；临界5","interaction":"选择分支，运行后查看实际走向；可手动更换输入","animation":"分支箭头点亮200ms；机器人沿选中路径每格240ms行走；未选路径灰显","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-04-03","route":"K","chapter":"04","title":"岔路森林·双重许可","knowledge":"逻辑与、条件组合","mode":"短代码","task":"只有有钥匙且电量至少3才能开门；输入钥匙数与电量","example":"1 3→OPEN；0 9→CLOSED","edge_cases":"1 2；0 0","interaction":"拖动两个条件到判断框，再键入连接符","animation":"钥匙灯与电量灯分别亮起180ms，两灯都真时门300ms打开；否则指出未满足项","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-05-01","route":"K","chapter":"05","title":"自动农场·重复播种","knowledge":"for循环、次数","mode":"积木→填空","task":"输入n(0至6)，循环播种n次；输出n个S，每个空格分隔","example":"3→S S S","edge_cases":"0为空；1","interaction":"步进执行并显示i；填循环条件","animation":"每轮种子落下180ms，i盒更新160ms；循环结束框淡入200ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-05-02","route":"K","chapter":"05","title":"自动农场·编号田地","knowledge":"循环变量、起止边界","mode":"填空→短代码","task":"按1到n编号地块，n为1至8","example":"4→1 2 3 4","edge_cases":"n=1；n=8","interaction":"输入n，点击单步查看当前i及输出；可修改起始值","animation":"每块地编号出现120ms，当前块描边；错误边界格用虚线显示","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-05-03","route":"K","chapter":"05","title":"自动农场·收成统计","knowledge":"累加、初始化","mode":"短代码","task":"第i块田收获i颗果实，求1至n的总和，n为0至8","example":"4→10","edge_cases":"0→0；1→1","interaction":"预测总数，填写累加变量与循环，运行看计数变化","animation":"每轮果实飞入篮子200ms，累计数动画150ms；零轮直接展示0","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-06-01","route":"K","chapter":"06","title":"宝藏仓库·格子编号","knowledge":"一维数组、下标0起","mode":"拖拽→短代码","task":"输入5个宝箱值及下标k(0至4)，输出对应值","example":"2 5 8 1 4; k=2→8","edge_cases":"k=0；k=4","interaction":"拖数字到数组槽；点击索引；编写读取语句","animation":"数组槽按序点亮，每格100ms；选中下标描边180ms，宝箱打开280ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-06-02","route":"K","chapter":"06","title":"宝藏仓库·清点金币","knowledge":"数组遍历、累加","mode":"短代码","task":"输入n个非负整数并输出总数，n为1至6","example":"4; 2 0 3 1→6","edge_cases":"单元素；全0","interaction":"完整编辑区保留输入模板，可切换单步实验室","animation":"指针每格200ms移动；当前金币数飞入总计盒150ms；终值来自判题结果","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-06-03","route":"K","chapter":"06","title":"宝藏仓库·最大宝箱","knowledge":"数组极值、初值","mode":"短代码","task":"输入n个非负整数，找最大值，n为1至6","example":"5; 2 8 3 8 1→8","edge_cases":"单元素；全0；重复最大","interaction":"预测最大箱，写代码后运行；提示分层","animation":"遍历游标每格200ms；新最大箱升高8px并亮起180ms；同值不重复奖励","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-07-01","route":"K","chapter":"07","title":"迷宫城堡·坐标","knowledge":"二维数组、行列","mode":"互动→填空","task":"3×3地图输入9个格值及(r,c)，输出该格，坐标0起","example":"1 2 3 /4 5 6 /7 8 9;1 2→6","edge_cases":"四角；行列不相同","interaction":"点击坐标轴，填二维索引；行列颜色区分","animation":"先高亮整行160ms，再高亮整列160ms，交点打开宝箱240ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-07-02","route":"K","chapter":"07","title":"迷宫城堡·探照灯","knowledge":"双层循环","mode":"填空→短代码","task":"按行扫描2×3矩阵，输出所有格值","example":"1 4 2 /3 6 5→1 4 2 3 6 5","edge_cases":"重复值；行末换行","interaction":"单步看外层r、内层c；完成嵌套循环模板","animation":"探照灯每格160ms移动；换行时返回下一行首200ms；输出轨道同步追加","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-07-03","route":"K","chapter":"07","title":"迷宫城堡·宝石计数","knowledge":"二维遍历、条件计数","mode":"短代码","task":"3×3矩阵中1代表宝石，0代表空，输出宝石数量","example":"1 0 1 /0 1 0 /1 0 0→4","edge_cases":"全0；全1","interaction":"点击预测数量，再编写统计程序","animation":"探照灯扫过每格160ms；遇1宝石飞入计数器180ms；0保持安静","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-08-01","route":"K","chapter":"08","title":"机械工坊·新技能","knowledge":"函数定义、调用","mode":"填空","task":"完成函数double_num(int x)，返回2倍输入；由固定main调用","example":"3→6","edge_cases":"0；1；5","interaction":"左边函数工坊，右边机器人调用；填return表达式","animation":"参数卡从调用端飞入函数220ms；结果返回220ms；函数框解除高亮","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-08-02","route":"K","chapter":"08","title":"机械工坊·比较器","knowledge":"参数、返回值、条件","mode":"短代码","task":"完成函数bigger(int a,int b)，返回较大值","example":"2 5→5","edge_cases":"相等；0","interaction":"填写函数体，切换三个测试输入","animation":"两张数值卡进入比较器200ms；较大值出舱250ms；相等只输出一个值","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-08-03","route":"K","chapter":"08","title":"机械工坊·组合工具","knowledge":"复用函数、调用次数","mode":"短代码","task":"定义square(x)，输出两个非负整数的平方和，0至5","example":"2 3→13","edge_cases":"0 0；0 5","interaction":"一次定义，主程序调用两次；观察调用记录","animation":"函数栈卡依次进入/退出各200ms；两个结果合并到总数盒250ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-09-01","route":"K","chapter":"09","title":"文字王国·读名字","knowledge":"字符数组、字符串、%s","mode":"填空","task":"输入无空格的ASCII名字(1至8字母)，原样输出","example":"ROBO→ROBO","edge_cases":"单字母；8字母","interaction":"字母软键盘辅助；逐渐转键盘；显示字符槽与结束符","animation":"字符按序入槽每100ms；结束符用独立灰色槽显示；输出滚入220ms","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-09-02","route":"K","chapter":"09","title":"文字王国·密码长度","knowledge":"字符遍历、终止符","mode":"短代码","task":"输入1至8个ASCII字母，输出长度","example":"CODE→4","edge_cases":"长度1；长度8","interaction":"单步移动字符游标；不要求strlen，可用已学遍历","animation":"游标每字符180ms；遇结束符立即停止并展示长度；不得把终止符计入","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-09-03","route":"K","chapter":"09","title":"文字王国·寻找字母","knowledge":"字符比较、计数","mode":"短代码","task":"输入ASCII单词和一个字母，区分大小写统计出现次数","example":"BANANA A→3","edge_cases":"无匹配；全匹配；大小写不同","interaction":"输入字母，点击测试；可观察逐字符判断","animation":"匹配字符亮起180ms并飞入计数区；不匹配只移动游标；末尾显示总数","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-10-01","route":"K","chapter":"10","title":"创造世界·小画家","knowledge":"循环、函数调用","mode":"开放任务","task":"用paint(r,c,color)在3×3画布绘制任意图案；至少涂3个不同格，颜色0至3","example":"任意3个合法格→通过","edge_cases":"重复涂同格只算1格；越界失败","interaction":"选择颜色，编辑C调用；保存作品缩略图","animation":"每次着色180ms扩散，运行结束生成作品卡；失败保留最后有效状态","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-10-02","route":"K","chapter":"10","title":"创造世界·自动售货机","knowledge":"输入、条件、函数","mode":"独立代码","task":"输入余额与商品价格，够则输出剩余，否则输出NO","example":"5 3→2；2 5→NO","edge_cases":"余额等于价格；0","interaction":"无填空模板；可打开知识卡；运行两种分支","animation":"成功时商品落入取货槽300ms，失败时显示余额不足；余额依实际结果更新","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"K-10-03","route":"K","chapter":"10","title":"创造世界·毕业工坊","knowledge":"数组、循环、函数综合","mode":"独立代码","task":"输入4个机器人电量(0至9)，输出低于3的数量与最大电量","example":"2 7 1 5→2 7","edge_cases":"全部低；全部相等；临界3","interaction":"完整编辑器，完成后解释一条判断；生成毕业档案","animation":"四个机器人依次亮灯150ms；低电机器人显示黄色标识；最大者冠标280ms；结算不按速度评分","estimated_minutes":[3,8],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A1-01","route":"E","chapter":"A1","title":"备用能源筛选","knowledge":"第二大不同值、初始化、计数","mode":"完整代码","task":"输入n(2至100)及整数数组，输出第二大不同值与次数；不存在输出NO","example":"8;9 3 7 9 5 7 2 7→7 3","edge_cases":"全相等；全负；重复最大；INT_MIN/INT_MAX","interaction":"编辑、运行公开样例、提交隐藏测试；默认不展示答案","animation":"最大值排除标记180ms，候选柱描边，最终第二大及次数300ms揭示；实际轨迹仅调试时显示","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-02","route":"E","chapter":"A1","title":"重复雷达净化","knowledge":"嵌套循环、去重","mode":"完整代码","task":"输入n(1至100)及整数，按首次出现顺序输出去重结果","example":"10;3 5 3 2 5 7 2 8 7 1→3 5 2 7 8 1","edge_cases":"全部相同；全部不同；负数；首尾重复","interaction":"雷达列表与控制台并排；允许辅助数组","animation":"输入信号点逐个进入120ms；提交正确后首次项留在轨道，重复项淡出180ms；不模拟未观测算法","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-03","route":"E","chapter":"A1","title":"推进器稳定区间","knowledge":"连续状态、最长区间","mode":"完整代码","task":"输入n(1至100)及整数，输出最长连续严格递增段长度及元素；平局取最先","example":"10;2 3 5 1 4 6 8 2 3 1→4;1 4 6 8","edge_cases":"全降；全升；相等；末尾最佳；并列","interaction":"柱状图可选择区间预测；判题输出长度与序列两部分","animation":"正确结果段描边350ms，其余降亮；调试模式可显示实际i与长度的变化","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-04","route":"E","chapter":"A1","title":"故障维修·传感器","knowledge":"未初始化、边界","mode":"修复代码","task":"提供固定有缺陷的极小值查找程序（候选初值错误或循环越界），修复后输出最小值","example":"4;5 2 7 3→2","edge_cases":"单元素；全正；全负；极端值","interaction":"对比修复前后，隐藏错误定位直到求助；缺陷程序默认静态检查不直接无隔离运行","animation":"编译诊断与源行联动；修复后最小柱标记200ms；有越界诊断时对应数组边界闪烁一次","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-05","route":"E","chapter":"A1","title":"双路电池计数","knowledge":"条件、计数器、并列输出","mode":"完整代码","task":"输入n(1至100)及整数，输出正数、零、负数的数量","example":"6;-2 0 3 5 0 -1→2 2 2","edge_cases":"全同类；单元素；0","interaction":"三路分类面板；编写程序不要求改变原数组","animation":"每个输入样例球按分类进入轨道180ms；三个计数器依正确输出更新；错时显示差异","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-06","route":"E","chapter":"A1","title":"连续低压警报","knowledge":"状态重置、区间","mode":"完整代码","task":"输入n及整数和阈值k，输出连续小于k的最长长度，无则0","example":"6;4 1 2 5 0 1;k=3→2","edge_cases":"全部不低；全部低；最后一段最长；等于阈值","interaction":"可预测连续段；提交隐藏测试后才开放复盘","animation":"低于阈值的样例柱变琥珀色160ms；正确最长段发出300ms警报环；失败只显示实际与期望","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-07","route":"E","chapter":"A1","title":"备用能源·优化","knowledge":"减少扫描、保持正确性","mode":"优化挑战","task":"重做A1第一关；目标在不增加知识要求下减少完整扫描次数；基础解法仍可通关","example":"6;5 2 5 3 3 1→3 2","edge_cases":"复用第一关全部边界；随机对拍","interaction":"显示上次版本与本次版本；先正确再比较；可跳过优化","animation":"两份已验证轨迹并排，扫描次数计数器200ms递增；无可靠采集则显示未测量，不给效率分","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-08","route":"E","chapter":"A1","title":"盲测维修台","knowledge":"构造反例、解释算法","mode":"反例关","task":"给出一个会使错误的“第二大值查找”示例程序产生错误的整数数组，再解释原因；之后修复","example":"示例程序错误地把重复最大值当第二大；输入4;9 9 3 1是有效反例","edge_cases":"全相等；重复最大；负数","interaction":"先提交反例再修代码；反例由隔离执行与oracle比对","animation":"两个输出卡翻开220ms，差异字段加描边；修复后同一反例回放并标记通过","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A1-09","route":"E","chapter":"A1","title":"能源危机·Boss","knowledge":"数组极值、计数、连续状态","mode":"完整代码","task":"输入n(1至100)及整数，输出最大值、其出现次数、最长连续相等段长度","example":"7;2 5 5 1 1 1 3→5 2 3","edge_cases":"单元素；全相等；最大段在末尾；负数","interaction":"三个独立验收指标；不强制最优；当前参考解法≤40非空行","animation":"能源仪表三项分别激活220ms；全部测试通过后基地恢复灯光500ms；仅局部失败保留诊断","estimated_minutes":[5,25],"reference_nonblank_line_budget":40,"default_answer_visible":false},{"id":"E-A2-01","route":"E","chapter":"A2","title":"货柜排队","knowledge":"冒泡或选择排序","mode":"完整代码","task":"输入n(1至100)个整数，升序输出全部元素，重复保留；先教学再考核","example":"5;4 1 4 -2 0→-2 0 1 4 4","edge_cases":"有序；逆序；重复；极值","interaction":"排序教学实验室可切换两种方法；正式题不强制某一种","animation":"教学示例相邻交换350ms，真实代码若无跟踪则只展示正确输入输出的排列变化","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A2-02","route":"E","chapter":"A2","title":"有序仓库检索","knowledge":"线性查找、二分查找","mode":"完整代码","task":"输入已升序数组和k，输出k首次出现的0起下标，不存在-1；线性通过后可优化","example":"6;1 2 2 2 4 9;k=2→1","edge_cases":"不存在；首末；全相等","interaction":"提供区间实验室，解释mid及重复值；优化可选","animation":"教学区间两端缩进200ms，中点闪一次160ms；提交结果显示下标，未跟踪不假装二分","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A2-03","route":"E","chapter":"A2","title":"订单优先级·Boss","knowledge":"排序、不同值、边界","mode":"完整代码","task":"输入n个整数，输出升序的不同值及每个值次数，每行一对","example":"5;3 1 3 2 1→1 2;2 1;3 2","edge_cases":"单元素；全相同；负数","interaction":"可选择先排序或其他正确方案；报告每组结果","animation":"相同订单聚合250ms，数量标签弹出160ms；成功时仓库门打开300ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A3-01","route":"E","chapter":"A3","title":"星图矩阵","knowledge":"二维数组、行列遍历","mode":"完整代码","task":"输入r,c(1至10)及矩阵，输出各行和","example":"2 3;1 2 3;4 5 6→6 15","edge_cases":"1×1；单行；单列；负数","interaction":"矩阵编辑与标准输入同步，调试可显示r,c","animation":"扫描样例行160ms/格；行和卡200ms出现；实际跟踪时按真实访问顺序","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A3-02","route":"E","chapter":"A3","title":"雷达转向","knowledge":"矩阵转置","mode":"完整代码","task":"输入r,c及矩阵，输出转置后的c行r列矩阵","example":"2 3;1 2 3;4 5 6→1 4;2 5;3 6","edge_cases":"非方阵；单行；单列","interaction":"双矩阵布局，可点击元素看坐标对应关系","animation":"格值从(r,c)飞向(c,r)各240ms，分批并行；这是结果说明而非假装代码轨迹","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A3-03","route":"E","chapter":"A3","title":"热点定位·Boss","knowledge":"二维极值、坐标、平局","mode":"完整代码","task":"输入r,c及整数矩阵，输出最大值与首次出现的行列(0起，按行优先)","example":"2 3;1 8 2;8 4 6→8 0 1","edge_cases":"全负；平局；单格；最后一格","interaction":"热力图与输入联动；隐藏测试不泄露数据","animation":"正确最大坐标交叉高亮250ms，重复最大用淡圈标识；首个坐标显示标签","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A4-01","route":"E","chapter":"A4","title":"控制器模块","knowledge":"函数声明、参数、返回值","mode":"固定函数","task":"实现 int clamp(int x, int lo, int hi)，将 x 限制在闭区间 [lo, hi]，其中 lo≤hi。","example":"9 0 5→5；-2 0 5→0","edge_cases":"等于边界，lo=hi，连续调用","interaction":"提交目标函数，可定义辅助函数。入口 main 由固定驱动提供，同进程多次调用须独立正确。","animation":"参数卡进函数220ms，返回卡220ms；范围尺标出真实返回值","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A4-02","route":"E","chapter":"A4","title":"电池组模块","knowledge":"数组参数、长度、复用","mode":"固定函数","task":"实现 int count_low(const int a[], int n, int k)，返回前 n 个元素中严格小于 k 的个数。0≤n≤100，允许等价形参类型。","example":"4;1 5 2 7;k=3→2","edge_cases":"n=0 或 100，全部满足或全部不满足，连续调用","interaction":"提交目标函数，可定义辅助函数。入口 main 由固定驱动提供，同进程多次调用须独立正确。","animation":"数组卡保持在主控，函数显示参数视图与n；结果卡返回220ms；不误画为完整数组复制","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A4-03","route":"E","chapter":"A4","title":"模块联调·Boss","knowledge":"函数分工、接口","mode":"完整代码","task":"读取 n 和 n 个整数，1≤n≤100，元素绝对值≤1000。定义 int sum_array(const int a[], int n) 和 int max_array(const int a[], int n)，允许等价形参类型。依次输出两个函数返回的总和与最大值，用空白分隔。","example":"4;2 -1 5 0→6 5","edge_cases":"全负，单元素，和为零，满容量","interaction":"提交含 main 的完整程序。在 main 中用一次或两次 printf 输出两个整数，格式用 %d 或 %i。可以直接调用两个函数，用局部 int 变量传递返回值，或让简单辅助函数原样返回结果。也支持固定函数指针，声明局部指针时直接绑定目标函数，之后只用它调用该函数。运行时按条件选择或更换函数、跨多个函数复杂传值等写法超出本关自动验收范围。若提示未判定，请改为直接调用并输出返回值。","animation":"两个模块图标随观测调用点亮200ms；无运行跟踪则仅按接口验收点亮；总控制台合并结果","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A5-01","route":"E","chapter":"A5","title":"通讯字符统计","knowledge":"字符数组、终止符、大小写","mode":"完整代码","task":"输入无空格ASCII单词(1至80)及目标字符，输出出现次数，区分大小写","example":"aAaB a→2","edge_cases":"单字母；无匹配；80字符","interaction":"显示字符槽，可选择逐步教学；用受限长度输入","animation":"匹配字符描边140ms，计数标签200ms更新；结束符另标","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A5-02","route":"E","chapter":"A5","title":"逆向通讯","knowledge":"字符串长度、交换","mode":"完整代码","task":"输入无空格ASCII单词(1至80)，输出反转字符串","example":"ROBOT→TOBOR","edge_cases":"奇偶长度；单字符；重复字符","interaction":"双端指针教学仅用下标；允许任意正确实现","animation":"教学示例两端交换280ms；判题成功展示输出字符序列逐个揭示100ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A5-03","route":"E","chapter":"A5","title":"密码检测·Boss","knowledge":"字符范围、计数、字符串","mode":"完整代码","task":"输入1至80个ASCII字母或数字，输出大写、小写、数字数量","example":"AbC12z→2 2 2","edge_cases":"全数字；全大写；全小写；边界长度","interaction":"三个分类通道，可点击类别查看规则；不要求正则","animation":"字符进入相应通道每140ms；三项验收灯依正确结果点亮200ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A6-01","route":"E","chapter":"A6","title":"内存坐标站","knowledge":"地址、指针解引用","mode":"引导→完整代码","task":"定义void set_value(int *p,int v)，修改调用方整数；固定驱动传入合法地址","example":"初值2,v=7→7","edge_cases":"0；负数；初值等于新值","interaction":"内存示意图区分值与地址，地址用符号A而非真实地址","animation":"指针箭头指向单元200ms，写入后数值翻转180ms；真实跟踪不可用则标教学示意","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A6-02","route":"E","chapter":"A6","title":"交换机械臂","knowledge":"指针参数、临时变量","mode":"完整代码","task":"实现void swap(int *a,int *b)，交换两个整数","example":"3 8→8 3","edge_cases":"相等；负数；两指针指向同一对象","interaction":"观察调用前后变量；固定测试调用","animation":"两值经临时槽依序移动各200ms（教学示例）；实际结果用前后卡显示","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A6-03","route":"E","chapter":"A6","title":"扫描维修·Boss","knowledge":"指针与数组、合法范围","mode":"完整代码","task":"实现int sum_ptr(const int *p,int n)，计算n个整数和；n=0允许空指针且不可解引用；需教学后才出题","example":"4;2 -1 4 0→5","edge_cases":"n=0；单元素；极值受和不溢出约束","interaction":"调试模式显示索引和偏移；任何越界诊断单列","animation":"游标沿合法单元移动180ms；边界红线仅诊断时显示；空输入直接显示0","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A7-01","route":"E","chapter":"A7","title":"舰员登记","knowledge":"结构体、成员访问","mode":"完整代码","task":"定义struct Crew含id与energy两个int；读入并原样输出两个字段","example":"12 8→12 8","edge_cases":"0；不同字段值","interaction":"成员卡可点击看字段名；固定静态检查类型","animation":"字段卡进入结构体容器180ms；输出时按指定顺序展开200ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A7-02","route":"E","chapter":"A7","title":"舰队筛选","knowledge":"结构体数组、条件","mode":"完整代码","task":"输入n(1至100)组id与energy，输出energy≥5的id按输入顺序，若无输出NO","example":"3;10 5;11 2;12 8→10 12","edge_cases":"无匹配；全匹配；临界5","interaction":"列表视图与编辑器并排，静态检查结构体数组使用","animation":"舰员卡依次扫描160ms，合格卡进入任务队列220ms；无匹配显示空状态","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A7-03","route":"E","chapter":"A7","title":"舰队排序·Boss","knowledge":"结构体、排序、比较","mode":"完整代码","task":"输入n(1至100)组唯一id与energy，按energy降序、同分id升序输出每行id energy","example":"3;10 5;8 5;9 7→9 7;8 5;10 5","edge_cases":"全同分；逆序；单元素","interaction":"结果列表展示双关键字；可选稳定性教学，不强制稳定排序","animation":"舰员卡按验收结果移动到新位置300ms；同分组出现细线180ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A8-01","route":"E","chapter":"A8","title":"日志读取","knowledge":"文件打开、读取、关闭","mode":"完整代码","task":"在隔离工作目录读取input.txt中的n及n个整数，标准输出其和；文件不存在输出NO","example":"文件内容3 2 5 -1→6","edge_cases":"不存在；n=0；负数","interaction":"只读虚拟样例文件预览；只允许工作目录；文件题先教学","animation":"文件图标打开200ms，读出的样例数进入控制台；真实访问事件有才展示读取轨迹","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A8-02","route":"E","chapter":"A8","title":"生成巡检报告","knowledge":"文件写入、格式","mode":"完整代码","task":"标准输入n及n个整数，写result.txt，内容为最大值和换行；n≥1","example":"4;2 6 1 6→文件6\\\\n","edge_cases":"全负；单元素；文件写失败诊断","interaction":"文件树只展示任务目录，点击对比实际文件与预期","animation":"成功时报告纸张展开300ms；对比错误行描边；禁止在宿主真实目录写入","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A8-03","route":"E","chapter":"A8","title":"基地日志·Boss","knowledge":"文件、结构化数据、统计","mode":"完整代码","task":"读input.txt：n后跟n组id、energy，写result.txt：energy≥5的数量及最高energy，n≥1；缺文件在stdout输出NO","example":"文件3;1 2;2 8;3 5→文件2 8\\\\n","edge_cases":"缺文件；全低；并列最高","interaction":"固定文件夹、输出文件差异视图；文件访问权限独立验收","animation":"日志卡展开250ms，合格计数和最高值结果分别亮起180ms，报告生成300ms","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A9-01","route":"E","chapter":"A9","title":"城市交通控制","knowledge":"循环、数组、函数综合","mode":"完整代码","task":"输入n(1至20)个非负车流量，输出最大车流、最早最大下标和平均值的整数部分","example":"4;1 7 7 3→7 1 4","edge_cases":"单元素；并列；全0","interaction":"交通沙盘、编辑器；可解释复杂度但不设强制行数","animation":"道路按样例流量显示车流动画，正确最大路段描边250ms；下标与均值卡分次揭示","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A9-02","route":"E","chapter":"A9","title":"能源调度实验","knowledge":"二维数组、函数、方案选择","mode":"开放约束","task":"输入r,c及非负矩阵，选择一行供电；输出行号与该行总和，要求总和最大，平局最先","example":"2 3;1 2 3;4 0 4→1 8","edge_cases":"平局；全0；单行","interaction":"先画计划、再编码、最后解释方案；允许不同正确算法","animation":"行能量流从左至右300ms汇聚；获选行点亮400ms；其他合法中间状态不扣分","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false},{"id":"E-A9-03","route":"E","chapter":"A9","title":"代码城市·终章","knowledge":"独立项目、测试、复盘","mode":"开放项目","task":"实现一个小型资源库存管理器：初始3类库存0，支持ADD k v、TAKE k v、QUERY k、END；k为0至2，v≥0且库存不足TAKE不改库存并输出NO；QUERY输出库存；ADD/成功TAKE不输出","example":"ADD 0 5;TAKE 0 2;QUERY 0;TAKE 0 9;QUERY 0;END→3;NO;3","edge_cases":"查询初始0；库存不足；多个类别；连续操作","interaction":"独立项目编辑器、测试用例自建、验收清单；无40行上限","animation":"每条已验证命令触发库存卡更新180ms；失败操作保留库存并显示NO；结算展示测试通过与自建测试，不比较用时","estimated_minutes":[5,25],"reference_nonblank_line_budget":null,"default_answer_visible":false}]'),vn={levels:le},H={independent:"",basic:`#include <stdio.h>

int main(void) {
    return 0;
}
`,guided:`#include <stdio.h>

int main(void) {
    int n;
    int values[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
    }

    // TODO: 按任务要求计算并输出结果。

    return 0;
}
`},ue=["id","chapter","title","knowledge","mode","task","example","edge_cases","interaction","animation"];function pe(n){return(n.route==="K"||n.route==="E")&&n.id.startsWith(`${n.route}-${n.chapter}-`)&&ue.every(e=>typeof n[e]=="string"&&n[e].length>0)&&n.estimated_minutes.length===2&&n.estimated_minutes.every(Number.isInteger)&&n.default_answer_visible===!1}function me(){const n=vn.levels.filter(pe);if(n.length!==vn.levels.length||new Set(n.map(e=>e.id)).size!==n.length)throw new Error("课程关卡字段无效或 ID 重复");if(n.length!==63||n.filter(e=>e.route==="K").length!==30)throw new Error("课程关卡数量与交接规格不符");return n}const _n=me(),fe={K:S.levelId,E:"E-A1-01"};function Ve(n){const e=_n.find(t=>t.id===n);if(!e)throw new Error(`关卡不存在 ${n}`);return e}const Ye={version:1,minLength:2,maxLength:100,sample:{stdin:`8
9 3 7 9 5 7 2 7
`,stdout:`7 3
`,values:[9,3,7,9,5,7,2,7]},guided:H.guided,hints:["把最大的能源值单独记下来。所有等于它的位置都不参与备用能源的比较。","再遍历一次数组。还没找到小于最大值的元素时，用一个标记表示“还没有候选”。","每次发现更大的有效候选时从 1 重新计数。发现等于当前候选的元素时，把计数加 1。"]},qn={"K-01-01":{id:"K-01-01",route:"K",chapter:"01",district:"生活区",sceneId:"transport-grove",kind:"linear",skill:"robot.commands",defaultCommands:["move"],allowedCommands:["move"],maxCommands:12,next:"K-01-02"},"K-01-02":{id:"K-01-02",route:"K",chapter:"01",district:"生活区 · 运输林地",sceneId:"transport-grove-grid",kind:"grid",skill:"robot.sequence",defaultCommands:[],allowedCommands:["east","south"],maxCommands:12,grid:{cols:3,rows:2,start:[0,0],obstacles:[[0,1]],goal:[2,1]},next:"K-01-03"},"K-01-03":{id:"K-01-03",route:"K",chapter:"01",district:"生活区 · 运输林地",sceneId:"transport-grove-param",kind:"param",skill:"robot.parameters",defaultCommands:["move:0"],allowedCommands:["move"],maxCommands:1,track:{cells:6,start:0,goal:3,maxCell:5},chapterClearCutscene:"k01-clear-cutscene",next:"K-02-01"},"K-02-01":{id:"K-02-01",route:"K",chapter:"02",district:"彩色花园 · 阳光花棚",sceneId:"color-garden-flowers",kind:"garden",skill:"garden.variables",defaultCommands:["flowers:0"],allowedCommands:["flowers"],maxCommands:1,garden:{min:0,max:6,goal:4},backdropVideo:"k02-garden-bg",next:"K-02-02"}},xe={K:["小小探险家","机器人伙伴","机械小达人","创造小能手","城市创造者"],E:["工程学徒","初级工程师","城市工程师","系统设计师","创世工程师"]};function ge(n,e){if(!Number.isSafeInteger(n)||n<0)throw new TypeError("Invalid XP");let t=Math.floor((Math.sqrt(5625+100*n)-75)/50)+1;const i=s=>25*(s-1)*(s+2);return i(t)>n&&t--,i(t+1)<=n&&t++,{level:t,xp:n,progress:n-i(t),next:100+50*(t-1),title:xe[e][Math.min(4,Math.floor(t/5))]}}function Rn(n,e){const t=n==="E-A1-07"||n==="E-A1-08",i=n==="E-A1-07"?"优化":n==="E-A1-08"||n==="E-A1-04"?"维修":n==="E-A1-09"?"首领":"主线",s=e.findIndex(d=>d.id===n);if(s<0)throw new Error("Unknown mission");const a=e[s-1],l=n==="E-A1-09"?["E-A1-01","E-A1-02","E-A1-03","E-A1-04","E-A1-05","E-A1-06"]:/^E-A1-0[4-8]$/.test(n)?["E-A1-03"]:a?.route===e[s].route?[a.id]:[];return{optional:t,kind:i,prerequisites:l}}const wn={"E-A1-01":[{id:"public-01",stdin:`8
9 3 7 9 5 7 2 7
`,expected:`7 3
`},{id:"equal",stdin:`3
8 8 8
`,expected:`NO
`},{id:"all-negative",stdin:`6
-7 -2 -2 -4 -4 -4
`,expected:`-4 3
`},{id:"duplicate-maximum",stdin:`5
4 4 3 2 4
`,expected:`3 1
`},{id:"int-limits",stdin:`4
2147483647 -2147483648 2147483647 -2147483648
`,expected:`-2147483648 2
`},{id:"minimum-n",stdin:`2
2 1
`,expected:`1 1
`},{id:"second-zero",stdin:`4
1 0 -1 0
`,expected:`0 2
`},{id:"maximum-n",stdin:`100
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
`,expected:`1 50
`}],"E-A1-02":[{id:"public-01",stdin:`10
3 5 3 2 5 7 2 8 7 1
`,expected:`3 5 2 7 8 1
`},{id:"hidden-1",stdin:`3
4 4 4
`,expected:`4
`},{id:"hidden-2",stdin:`4
4 8 1 7
`,expected:`4 8 1 7
`},{id:"hidden-3",stdin:`5
-2 -1 -2 0 -1
`,expected:`-2 -1 0
`},{id:"hidden-4",stdin:`4
4 2 -8 4
`,expected:`4 2 -8
`},{id:"hidden-5",stdin:`1
1
`,expected:`1
`},{id:"hidden-6",stdin:`5
0 0 -1 4 0
`,expected:`0 -1 4
`},{id:"hidden-7",stdin:`100
-6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 -6 -5 -4 -3 -2 -1 0 1 2
`,expected:`-6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6
`}],"E-A1-03":[{id:"public-01",stdin:`10
2 3 5 1 4 6 8 2 3 1
`,expected:`4
1 4 6 8
`},{id:"hidden-1",stdin:`3
5 4 3
`,expected:`1
5
`},{id:"hidden-2",stdin:`4
1 2 3 4
`,expected:`4
1 2 3 4
`},{id:"hidden-3",stdin:`3
2 2 2
`,expected:`1
2
`},{id:"hidden-4",stdin:`5
3 0 2 4 8
`,expected:`4
0 2 4 8
`},{id:"hidden-5",stdin:`4
1 3 0 5
`,expected:`2
1 3
`},{id:"hidden-6",stdin:`1
-9
`,expected:`1
-9
`},{id:"hidden-7",stdin:`100
-50 -49 -48 -47 -46 -45 -44 -43 -42 -41 -40 -39 -38 -37 -36 -35 -34 -33 -32 -31 -30 -29 -28 -27 -26 -25 -24 -23 -22 -21 -20 -19 -18 -17 -16 -15 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49
`,expected:`100
-50 -49 -48 -47 -46 -45 -44 -43 -42 -41 -40 -39 -38 -37 -36 -35 -34 -33 -32 -31 -30 -29 -28 -27 -26 -25 -24 -23 -22 -21 -20 -19 -18 -17 -16 -15 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49
`}],"E-A1-04":[{id:"public-01",stdin:`4
5 2 7 3
`,expected:`2
`},{id:"hidden-1",stdin:`1
9
`,expected:`9
`},{id:"hidden-2",stdin:`3
5 4 7
`,expected:`4
`},{id:"hidden-3",stdin:`3
-3 -7 -5
`,expected:`-7
`},{id:"hidden-4",stdin:`2
2147483647 -2147483648
`,expected:`-2147483648
`},{id:"hidden-5",stdin:`2
0 9
`,expected:`0
`},{id:"hidden-6",stdin:`3
8 8 8
`,expected:`8
`},{id:"hidden-7",stdin:`100
100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1
`,expected:`1
`}],"E-A1-05":[{id:"public-01",stdin:`6
-2 0 3 5 0 -1
`,expected:`2 2 2
`},{id:"hidden-1",stdin:`3
2 3 4
`,expected:`3 0 0
`},{id:"hidden-2",stdin:`2
-2 -3
`,expected:`0 0 2
`},{id:"hidden-3",stdin:`3
0 0 0
`,expected:`0 3 0
`},{id:"hidden-4",stdin:`1
0
`,expected:`0 1 0
`},{id:"hidden-5",stdin:`1
-9
`,expected:`0 0 1
`},{id:"hidden-6",stdin:`5
9 0 0 -3 1
`,expected:`2 2 1
`},{id:"hidden-7",stdin:`100
-1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1
`,expected:`33 33 34
`}],"E-A1-06":[{id:"public-01",stdin:`6
4 1 2 5 0 1
3
`,expected:`2
`},{id:"hidden-1",stdin:`2
4 5
3
`,expected:`0
`},{id:"hidden-2",stdin:`2
-4 -2
0
`,expected:`2
`},{id:"hidden-3",stdin:`6
4 1 4 2 1 0
3
`,expected:`3
`},{id:"hidden-4",stdin:`3
2 3 2
3
`,expected:`1
`},{id:"hidden-5",stdin:`1
2
2
`,expected:`0
`},{id:"hidden-6",stdin:`3
1 4 2
3
`,expected:`1
`},{id:"hidden-7",stdin:`100
-2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2 -2 -1 0 1 2
0
`,expected:`2
`}],"E-A1-07":[{id:"public-01",stdin:`6
5 2 5 3 3 1
`,expected:`3 2
`},{id:"hidden-1",stdin:`2
7 7
`,expected:`NO
`},{id:"hidden-2",stdin:`4
-9 -2 -2 -3
`,expected:`-3 1
`},{id:"hidden-3",stdin:`4
6 6 5 5
`,expected:`5 2
`},{id:"hidden-4",stdin:`2
-2147483648 2147483647
`,expected:`-2147483648 1
`},{id:"hidden-5",stdin:`2
-2147483648 -2147483648
`,expected:`NO
`},{id:"hidden-6",stdin:`3
2 2 1
`,expected:`1 1
`},{id:"hidden-7",stdin:`100
40 140 6 46 65 -67 15 74 35 -60 -66 34 -138 -105 -52 -88 51 34 -27 -45 23 61 30 77 109 -138 145 102 41 40 34 -68 -22 100 -1 -86 0 -141 66 9 150 128 61 -38 -65 56 3 131 44 -46 -110 -57 34 -38 116 -132 118 82 -91 -23 47 67 -5 -108 -69 -133 -94 106 -9 26 -128 26 -67 130 -136 48 121 63 -81 -103 -19 41 -127 11 72 -13 -89 -128 -59 45 -16 51 -128 77 -45 -58 16 -4 86 43
`,expected:`145 1
`}],"E-A1-08":[{id:"public-01",stdin:`4
9 9 3 1
`,expected:`3 1
`},{id:"hidden-1",stdin:`2
7 7
`,expected:`NO
`},{id:"hidden-2",stdin:`4
9 3 9 3
`,expected:`3 2
`},{id:"hidden-3",stdin:`4
-9 -2 -2 -3
`,expected:`-3 1
`},{id:"hidden-4",stdin:`2
1 2
`,expected:`1 1
`},{id:"hidden-5",stdin:`4
4 4 2 1
`,expected:`2 1
`},{id:"hidden-6",stdin:`2
-2147483648 0
`,expected:`-2147483648 1
`},{id:"hidden-7",stdin:`3
0 0 -1
`,expected:`-1 1
`}],"E-A1-09":[{id:"public-01",stdin:`7
2 5 5 1 1 1 3
`,expected:`5 2 3
`},{id:"hidden-1",stdin:`1
5
`,expected:`5 1 1
`},{id:"hidden-2",stdin:`3
2 2 2
`,expected:`2 3 3
`},{id:"hidden-3",stdin:`6
9 1 2 2 2 2
`,expected:`9 1 4
`},{id:"hidden-4",stdin:`4
-4 -5 -5 -4
`,expected:`-4 2 2
`},{id:"hidden-5",stdin:`4
3 3 0 3
`,expected:`3 3 2
`},{id:"hidden-6",stdin:`3
0 0 -1
`,expected:`0 2 2
`},{id:"hidden-7",stdin:`100
-10 -10 -10 -10 -10 -10 -9 -9 -9 -9 -9 -9 -8 -8 -8 -8 -8 -8 -7 -7 -7 -7 -7 -7 -6 -6 -6 -6 -6 -6 -5 -5 -5 -5 -5 -5 -4 -4 -4 -4 -4 -4 -3 -3 -3 -3 -3 -3 -2 -2 -2 -2 -2 -2 -1 -1 -1 -1 -1 -1 0 0 0 0 0 0 1 1 1 1 1 1 2 2 2 2 2 2 3 3 3 3 3 3 4 4 4 4 4 4 5 5 5 5 5 5 6 6 6 6
`,expected:`6 4 6
`}],"E-A2-01":[{id:"public-01",stdin:`5
4 1 4 -2 0
`,expected:`-2 0 1 4 4
`},{id:"hidden-02",stdin:`1
42
`,expected:`42
`},{id:"hidden-03",stdin:`6
-5 -1 0 3 7 12
`,expected:`-5 -1 0 3 7 12
`},{id:"hidden-04",stdin:`5
9 5 2 -3 -8
`,expected:`-8 -3 2 5 9
`},{id:"hidden-05",stdin:`6
7 7 7 7 7 7
`,expected:`7 7 7 7 7 7
`},{id:"hidden-06",stdin:`6
1000000000 -1000000000 0 -999999999 999999999 0
`,expected:`-1000000000 -999999999 0 0 999999999 1000000000
`},{id:"hidden-07",stdin:`7
-3 5 -3 0 5 -10 0
`,expected:`-10 -3 -3 0 0 5 5
`},{id:"hidden-08",stdin:`100
100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1
`,expected:`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100
`}],"E-A2-02":[{id:"public-01",stdin:`6
1 2 2 2 4 9
2
`,expected:`1
`},{id:"hidden-02",stdin:`5
-10 -10 0 4 8
-10
`,expected:`0
`},{id:"hidden-03",stdin:`6
-10 -3 0 4 8 8
8
`,expected:`4
`},{id:"hidden-04",stdin:`6
5 5 5 5 5 5
5
`,expected:`0
`},{id:"hidden-05",stdin:`5
10 20 30 40 50
5
`,expected:`-1
`},{id:"hidden-06",stdin:`5
10 20 30 40 50
99
`,expected:`-1
`},{id:"hidden-07",stdin:`6
-5 -2 0 4 4 10
3
`,expected:`-1
`},{id:"hidden-08",stdin:`1
7
7
`,expected:`0
`}],"E-A2-03":[{id:"public-01",stdin:`5
3 1 3 2 1
`,expected:`1 2
2 1
3 2
`},{id:"hidden-02",stdin:`1
99
`,expected:`99 1
`},{id:"hidden-03",stdin:`5
-4 -4 -4 -4 -4
`,expected:`-4 5
`},{id:"hidden-04",stdin:`5
9 7 4 1 -2
`,expected:`-2 1
1 1
4 1
7 1
9 1
`},{id:"hidden-05",stdin:`8
0 -5 0 3 -5 -1 0 3
`,expected:`-5 2
-1 1
0 3
3 2
`},{id:"hidden-06",stdin:`9
100 100 100 50 100 10 10 10 10
`,expected:`10 4
50 1
100 4
`},{id:"hidden-07",stdin:`4
2000000000 -2000000000 2000000000 0
`,expected:`-2000000000 1
0 1
2000000000 2
`},{id:"hidden-08",stdin:`100
0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3 0 2 4 1 3
`,expected:`0 20
1 20
2 20
3 20
4 20
`}],"E-A3-01":[{id:"public-01",stdin:`2 3
1 2 3
4 5 6
`,expected:`6 15
`},{id:"hidden-02",stdin:`1 1
-7
`,expected:`-7
`},{id:"hidden-03",stdin:`1 5
3 -1 4 0 -2
`,expected:`4
`},{id:"hidden-04",stdin:`4 1
10
-3
0
5
`,expected:`10 -3 0 5
`},{id:"hidden-05",stdin:`3 2
-5 -2
-10 -1
-3 -4
`,expected:`-7 -11 -7
`},{id:"hidden-06",stdin:`2 2
0 0
0 0
`,expected:`0 0
`},{id:"hidden-07",stdin:`3 4
5 -5 10 -10
1 2 3 4
-8 2 3 3
`,expected:`0 10 0
`},{id:"hidden-08",stdin:`10 10
1 2 3 4 5 6 7 8 9 10
2 3 4 5 6 7 8 9 10 11
3 4 5 6 7 8 9 10 11 12
4 5 6 7 8 9 10 11 12 13
5 6 7 8 9 10 11 12 13 14
6 7 8 9 10 11 12 13 14 15
7 8 9 10 11 12 13 14 15 16
8 9 10 11 12 13 14 15 16 17
9 10 11 12 13 14 15 16 17 18
10 11 12 13 14 15 16 17 18 19
`,expected:`55 65 75 85 95 105 115 125 135 145
`}],"E-A3-02":[{id:"public-01",stdin:`2 3
1 2 3
4 5 6
`,expected:`1 4
2 5
3 6
`},{id:"hidden-02",stdin:`3 2
10 20
30 40
50 60
`,expected:`10 30 50
20 40 60
`},{id:"hidden-03",stdin:`1 4
7 -2 0 9
`,expected:`7
-2
0
9
`},{id:"hidden-04",stdin:`4 1
8
-1
3
5
`,expected:`8 -1 3 5
`},{id:"hidden-05",stdin:`1 1
42
`,expected:`42
`},{id:"hidden-06",stdin:`3 3
1 2 3
4 5 6
7 8 9
`,expected:`1 4 7
2 5 8
3 6 9
`},{id:"hidden-07",stdin:`2 4
-1 0 2 -3
4 -5 6 7
`,expected:`-1 4
0 -5
2 6
-3 7
`},{id:"hidden-08",stdin:`10 10
0 1 2 3 4 5 6 7 8 9
10 11 12 13 14 15 16 17 18 19
20 21 22 23 24 25 26 27 28 29
30 31 32 33 34 35 36 37 38 39
40 41 42 43 44 45 46 47 48 49
50 51 52 53 54 55 56 57 58 59
60 61 62 63 64 65 66 67 68 69
70 71 72 73 74 75 76 77 78 79
80 81 82 83 84 85 86 87 88 89
90 91 92 93 94 95 96 97 98 99
`,expected:`0 10 20 30 40 50 60 70 80 90
1 11 21 31 41 51 61 71 81 91
2 12 22 32 42 52 62 72 82 92
3 13 23 33 43 53 63 73 83 93
4 14 24 34 44 54 64 74 84 94
5 15 25 35 45 55 65 75 85 95
6 16 26 36 46 56 66 76 86 96
7 17 27 37 47 57 67 77 87 97
8 18 28 38 48 58 68 78 88 98
9 19 29 39 49 59 69 79 89 99
`}],"E-A3-03":[{id:"public-01",stdin:`2 3
1 8 2
8 4 6
`,expected:`8 0 1
`},{id:"hidden-02",stdin:`2 3
-9 -4 -7
-1 -8 -3
`,expected:`-1 1 0
`},{id:"hidden-03",stdin:`3 2
-5 -2
-2 -8
-2 -3
`,expected:`-2 0 1
`},{id:"hidden-04",stdin:`2 4
-10 -9 -8 -7
-6 -5 -4 -1
`,expected:`-1 1 3
`},{id:"hidden-05",stdin:`1 1
-42
`,expected:`-42 0 0
`},{id:"hidden-06",stdin:`3 3
4 9 2
9 9 1
3 9 5
`,expected:`9 0 1
`},{id:"hidden-07",stdin:`1 5
3 5 2 5 9
`,expected:`9 0 4
`},{id:"hidden-08",stdin:`10 10
-50 -49 -48 -47 -46 -45 -44 -43 -42 -41
-40 -39 -38 -37 -36 -35 -34 -33 -32 -31
-30 -29 -28 -27 -26 -25 -24 -23 -22 -21
-20 -19 -18 -17 -16 -15 -14 -13 -12 -11
-10 -9 -8 -7 -6 -5 -4 -3 -2 -1
0 1 2 3 4 5 6 7 8 9
10 11 12 13 14 15 16 17 18 19
20 21 22 23 24 25 26 27 28 29
30 31 32 33 34 35 36 37 38 39
40 41 42 43 44 45 46 47 48 999
`,expected:`999 9 9
`}],"E-A4-01":[{expected:`5
`,stdin:`9 0 5
`,id:"public-01"},{expected:`0
`,stdin:`-2 0 5
`,id:"hidden-02"},{expected:`0
`,stdin:`0 0 5
`,id:"hidden-03"},{expected:`5
`,stdin:`5 0 5
`,id:"hidden-04"},{expected:`3
`,stdin:`3 0 5
`,id:"hidden-05"},{expected:`4
`,stdin:`7 4 4
`,id:"hidden-06"},{expected:`-5
`,stdin:`-10 -5 -5
`,id:"hidden-07"},{expected:`500000000
`,stdin:`1000000000 -1000000000 500000000
`,id:"hidden-08"}],"E-A4-02":[{expected:`2
`,stdin:`4
1 5 2 7
3
`,id:"public-01"},{expected:`0
`,stdin:`0
3
`,id:"hidden-02"},{expected:`5
`,stdin:`5
-10 -3 0 4 9
10
`,id:"hidden-03"},{expected:`0
`,stdin:`4
3 5 3 8
3
`,id:"hidden-04"},{expected:`0
`,stdin:`5
7 7 7 7 7
7
`,id:"hidden-05"},{expected:`2
`,stdin:`6
-100 -50 -10 -5 -1 0
-10
`,id:"hidden-06"},{expected:`0
`,stdin:`1
4
4
`,id:"hidden-07"},{expected:`40
`,stdin:`100
0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99
40
`,id:"hidden-08"}],"E-A4-03":[{expected:`6 5
`,stdin:`4
2 -1 5 0
`,id:"public-01"},{expected:`-21 -1
`,stdin:`4
-10 -3 -7 -1
`,id:"hidden-02"},{expected:`-42 -42
`,stdin:`1
-42
`,id:"hidden-03"},{expected:`0 0
`,stdin:`1
0
`,id:"hidden-04"},{expected:`0 25
`,stdin:`6
10 -10 25 -25 3 -3
`,id:"hidden-05"},{expected:`-40 -8
`,stdin:`5
-8 -8 -8 -8 -8
`,id:"hidden-06"},{expected:`0 1000
`,stdin:`5
-1000 0 500 -500 1000
`,id:"hidden-07"},{expected:`-50 49
`,stdin:`100
-50 -49 -48 -47 -46 -45 -44 -43 -42 -41 -40 -39 -38 -37 -36 -35 -34 -33 -32 -31 -30 -29 -28 -27 -26 -25 -24 -23 -22 -21 -20 -19 -18 -17 -16 -15 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49
`,id:"hidden-08"}],"E-A5-01":[{id:"public-01",stdin:`aAaB a
`,expected:`2
`},{id:"hidden-02",stdin:`Z Z
`,expected:`1
`},{id:"hidden-03",stdin:`Z z
`,expected:`0
`},{id:"hidden-04",stdin:`SignalTower X
`,expected:`0
`},{id:"hidden-05",stdin:`AbCdeAbA A
`,expected:`3
`},{id:"hidden-06",stdin:`kkkkk k
`,expected:`5
`},{id:"hidden-07",stdin:`9x0x9_x9 9
`,expected:`3
`},{id:"hidden-08",stdin:`aBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaBaB a
`,expected:`40
`}],"E-A5-02":[{id:"public-01",stdin:`ROBOT
`,expected:`TOBOR
`},{id:"hidden-02",stdin:`A
`,expected:`A
`},{id:"hidden-03",stdin:`CODE
`,expected:`EDOC
`},{id:"hidden-04",stdin:`RADAR
`,expected:`RADAR
`},{id:"hidden-05",stdin:`aaBBcc
`,expected:`ccBBaa
`},{id:"hidden-06",stdin:`zzzz
`,expected:`zzzz
`},{id:"hidden-07",stdin:`A1b2C3
`,expected:`3C2b1A
`},{id:"hidden-08",stdin:`01234567890123456789012345678901234567890123456789012345678901234567890123456789
`,expected:`98765432109876543210987654321098765432109876543210987654321098765432109876543210
`}],"E-A5-03":[{id:"public-01",stdin:`AbC12z
`,expected:`2 2 2
`},{id:"hidden-02",stdin:`0123456789
`,expected:`0 0 10
`},{id:"hidden-03",stdin:`AZBYCX
`,expected:`6 0 0
`},{id:"hidden-04",stdin:`azbycx
`,expected:`0 6 0
`},{id:"hidden-05",stdin:`A
`,expected:`1 0 0
`},{id:"hidden-06",stdin:`9
`,expected:`0 0 1
`},{id:"hidden-07",stdin:`AZaz09
`,expected:`2 2 2
`},{id:"hidden-08",stdin:`AAAAAAAAAAAAAAAAAAAAAAAAAzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz5555555555555555555555555
`,expected:`25 30 25
`}],"E-A6-01":[{id:"public-01",stdin:`2 7
`,expected:`7
`},{id:"hidden-02",stdin:`5 0
`,expected:`0
`},{id:"hidden-03",stdin:`0 -15
`,expected:`-15
`},{id:"hidden-04",stdin:`-42 18
`,expected:`18
`},{id:"hidden-05",stdin:`-10 -99
`,expected:`-99
`},{id:"hidden-06",stdin:`12 12
`,expected:`12
`},{id:"hidden-07",stdin:`0 0
`,expected:`0
`},{id:"hidden-08",stdin:`-2000000000 2000000000
`,expected:`2000000000
`}],"E-A6-02":[{id:"public-01",stdin:`3 8
`,expected:`8 3
`},{id:"hidden-02",stdin:`5 5
`,expected:`5 5
`},{id:"hidden-03",stdin:`-4 9
`,expected:`9 -4
`},{id:"hidden-04",stdin:`-12 -7
`,expected:`-7 -12
`},{id:"hidden-05",stdin:`0 100
`,expected:`100 0
`},{id:"hidden-06",stdin:`0 0
`,expected:`0 0
`},{id:"hidden-07",stdin:`2000000000 -2000000000
`,expected:`-2000000000 2000000000
`},{id:"hidden-08",stdin:`-1 1
`,expected:`1 -1
`}],"E-A6-03":[{id:"public-01",stdin:`4
2 -1 4 0
`,expected:`5
`},{id:"hidden-02",stdin:`0
`,expected:`0
`},{id:"hidden-03",stdin:`1
42
`,expected:`42
`},{id:"hidden-04",stdin:`1
-19
`,expected:`-19
`},{id:"hidden-05",stdin:`4
-10 -20 -30 -40
`,expected:`-100
`},{id:"hidden-06",stdin:`6
15 -15 8 -8 0 0
`,expected:`0
`},{id:"hidden-07",stdin:`4
500000000 500000000 -250000000 250000000
`,expected:`1000000000
`},{id:"hidden-08",stdin:`100
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100
`,expected:`5050
`}],"E-A7-01":[{id:"public-01",stdin:`12 8
`,expected:`12 8
`},{id:"hidden-02",stdin:`0 0
`,expected:`0 0
`},{id:"hidden-03",stdin:`0 15
`,expected:`0 15
`},{id:"hidden-04",stdin:`7 0
`,expected:`7 0
`},{id:"hidden-05",stdin:`101 4
`,expected:`101 4
`},{id:"hidden-06",stdin:`3 -5
`,expected:`3 -5
`},{id:"hidden-07",stdin:`999999 1000000
`,expected:`999999 1000000
`},{id:"hidden-08",stdin:`42 42
`,expected:`42 42
`}],"E-A7-02":[{id:"public-01",stdin:`3
10 5
11 2
12 8
`,expected:`10 12
`},{id:"hidden-02",stdin:`3
1 4
2 0
3 -2
`,expected:`NO
`},{id:"hidden-03",stdin:`4
20 5
10 9
30 5
40 12
`,expected:`20 10 30 40
`},{id:"hidden-04",stdin:`1
7 5
`,expected:`7
`},{id:"hidden-05",stdin:`1
7 4
`,expected:`NO
`},{id:"hidden-06",stdin:`3
5 4
6 4
7 4
`,expected:`NO
`},{id:"hidden-07",stdin:`4
99 6
10 5
50 10
2 3
`,expected:`99 10 50
`},{id:"hidden-08",stdin:`100
1 0
2 1
3 2
4 3
5 4
6 5
7 6
8 7
9 8
10 9
11 0
12 1
13 2
14 3
15 4
16 5
17 6
18 7
19 8
20 9
21 0
22 1
23 2
24 3
25 4
26 5
27 6
28 7
29 8
30 9
31 0
32 1
33 2
34 3
35 4
36 5
37 6
38 7
39 8
40 9
41 0
42 1
43 2
44 3
45 4
46 5
47 6
48 7
49 8
50 9
51 0
52 1
53 2
54 3
55 4
56 5
57 6
58 7
59 8
60 9
61 0
62 1
63 2
64 3
65 4
66 5
67 6
68 7
69 8
70 9
71 0
72 1
73 2
74 3
75 4
76 5
77 6
78 7
79 8
80 9
81 0
82 1
83 2
84 3
85 4
86 5
87 6
88 7
89 8
90 9
91 0
92 1
93 2
94 3
95 4
96 5
97 6
98 7
99 8
100 9
`,expected:`6 7 8 9 10 16 17 18 19 20 26 27 28 29 30 36 37 38 39 40 46 47 48 49 50 56 57 58 59 60 66 67 68 69 70 76 77 78 79 80 86 87 88 89 90 96 97 98 99 100
`}],"E-A7-03":[{id:"public-01",stdin:`3
10 5
8 5
9 7
`,expected:`9 7
8 5
10 5
`},{id:"hidden-02",stdin:`4
30 6
10 6
40 6
20 6
`,expected:`10 6
20 6
30 6
40 6
`},{id:"hidden-03",stdin:`4
1 2
2 4
3 6
4 8
`,expected:`4 8
3 6
2 4
1 2
`},{id:"hidden-04",stdin:`1
77 3
`,expected:`77 3
`},{id:"hidden-05",stdin:`3
5 9
2 6
8 6
`,expected:`5 9
2 6
8 6
`},{id:"hidden-06",stdin:`4
4 -2
2 0
1 -2
3 5
`,expected:`3 5
2 0
1 -2
4 -2
`},{id:"hidden-07",stdin:`5
50 10
20 10
30 4
10 4
40 10
`,expected:`20 10
40 10
50 10
10 4
30 4
`},{id:"hidden-08",stdin:`100
100 0
99 1
98 2
97 3
96 4
95 5
94 6
93 7
92 8
91 9
90 0
89 1
88 2
87 3
86 4
85 5
84 6
83 7
82 8
81 9
80 0
79 1
78 2
77 3
76 4
75 5
74 6
73 7
72 8
71 9
70 0
69 1
68 2
67 3
66 4
65 5
64 6
63 7
62 8
61 9
60 0
59 1
58 2
57 3
56 4
55 5
54 6
53 7
52 8
51 9
50 0
49 1
48 2
47 3
46 4
45 5
44 6
43 7
42 8
41 9
40 0
39 1
38 2
37 3
36 4
35 5
34 6
33 7
32 8
31 9
30 0
29 1
28 2
27 3
26 4
25 5
24 6
23 7
22 8
21 9
20 0
19 1
18 2
17 3
16 4
15 5
14 6
13 7
12 8
11 9
10 0
9 1
8 2
7 3
6 4
5 5
4 6
3 7
2 8
1 9
`,expected:`1 9
11 9
21 9
31 9
41 9
51 9
61 9
71 9
81 9
91 9
2 8
12 8
22 8
32 8
42 8
52 8
62 8
72 8
82 8
92 8
3 7
13 7
23 7
33 7
43 7
53 7
63 7
73 7
83 7
93 7
4 6
14 6
24 6
34 6
44 6
54 6
64 6
74 6
84 6
94 6
5 5
15 5
25 5
35 5
45 5
55 5
65 5
75 5
85 5
95 5
6 4
16 4
26 4
36 4
46 4
56 4
66 4
76 4
86 4
96 4
7 3
17 3
27 3
37 3
47 3
57 3
67 3
77 3
87 3
97 3
8 2
18 2
28 2
38 2
48 2
58 2
68 2
78 2
88 2
98 2
9 1
19 1
29 1
39 1
49 1
59 1
69 1
79 1
89 1
99 1
10 0
20 0
30 0
40 0
50 0
60 0
70 0
80 0
90 0
100 0
`}],"E-A8-01":[{id:"public-01",stdin:"",expected:`6
`,files:{"input.txt":`3 2 5 -1
`}},{id:"hidden-02",stdin:"",expected:`NO
`},{id:"hidden-03",stdin:"",expected:`0
`,files:{"input.txt":`0
`}},{id:"hidden-04",stdin:"",expected:`-40
`,files:{"input.txt":`4 -10 -20 -3 -7
`}},{id:"hidden-05",stdin:"",expected:`-99
`,files:{"input.txt":`1 -99
`}},{id:"hidden-06",stdin:"",expected:`0
`,files:{"input.txt":`4 15 -15 8 -8
`}},{id:"hidden-07",stdin:"",expected:`14
`,files:{"input.txt":`3\r
  10   -3 \r
 7\r
`}},{id:"hidden-08",stdin:"",expected:`55
`,files:{"input.txt":`10
1 2 3 4 5 6 7 8 9 10
`}}],"E-A8-02":[{id:"public-01",stdin:`4
2 6 1 6
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`6
`},requireTrailingNewline:!0},{id:"hidden-02",stdin:`4
-10 -3 -7 -1
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`-1
`},requireTrailingNewline:!0},{id:"hidden-03",stdin:`1
42
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`42
`},requireTrailingNewline:!0},{id:"hidden-04",stdin:`1
-19
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`-19
`},requireTrailingNewline:!0},{id:"hidden-05",stdin:`5
-8 -8 -8 -8 -8
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`-8
`},requireTrailingNewline:!0},{id:"hidden-06",stdin:`4
100 50 20 10
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`100
`},requireTrailingNewline:!0},{id:"hidden-07",stdin:`4
10 20 50 100
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`100
`},requireTrailingNewline:!0},{id:"hidden-08",stdin:`5
-1000 0 999 -5 500
`,expected:"",outputPaths:["/result.txt"],expectedFiles:{"result.txt":`999
`},requireTrailingNewline:!0}],"E-A8-03":[{id:"public-01",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`3
1 2
2 8
3 5
`},expectedFiles:{"result.txt":`2 8
`},requireTrailingNewline:!0},{id:"hidden-02",stdin:"",expected:`NO
`,outputPaths:["/result.txt"]},{id:"hidden-03",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`3
10 4
11 0
12 2
`},expectedFiles:{"result.txt":`0 4
`},requireTrailingNewline:!0},{id:"hidden-04",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`4
1 9
2 3
3 9
4 5
`},expectedFiles:{"result.txt":`3 9
`},requireTrailingNewline:!0},{id:"hidden-05",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`1
7 5
`},expectedFiles:{"result.txt":`1 5
`},requireTrailingNewline:!0},{id:"hidden-06",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`3
1 -5
2 -2
3 -9
`},expectedFiles:{"result.txt":`0 -2
`},requireTrailingNewline:!0},{id:"hidden-07",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`4
1 5
2 6
3 7
4 12
`},expectedFiles:{"result.txt":`4 12
`},requireTrailingNewline:!0},{id:"hidden-08",stdin:"",expected:"",outputPaths:["/result.txt"],files:{"input.txt":`3\r
100   4\r
200   5\r
300   5\r
`},expectedFiles:{"result.txt":`2 5
`},requireTrailingNewline:!0}],"E-A9-01":[{id:"public-01",stdin:`4
1 7 7 3
`,expected:`7 1 4
`},{id:"hidden-02",stdin:`1
9
`,expected:`9 0 9
`},{id:"hidden-03",stdin:`5
0 0 0 0 0
`,expected:`0 0 0
`},{id:"hidden-04",stdin:`1
0
`,expected:`0 0 0
`},{id:"hidden-05",stdin:`6
5 10 2 10 8 10
`,expected:`10 1 7
`},{id:"hidden-06",stdin:`4
1 2 3 5
`,expected:`5 3 2
`},{id:"hidden-07",stdin:`4
6 6 6 6
`,expected:`6 0 6
`},{id:"hidden-08",stdin:`20
0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19
`,expected:`19 19 9
`}],"E-A9-02":[{id:"public-01",stdin:`2 3
1 2 3
4 0 4
`,expected:`1 8
`},{id:"hidden-02",stdin:`3 3
0 0 0
0 0 0
0 0 0
`,expected:`0 0
`},{id:"hidden-03",stdin:`1 4
2 5 0 3
`,expected:`0 10
`},{id:"hidden-04",stdin:`3 3
5 5 0
1 2 3
4 3 3
`,expected:`0 10
`},{id:"hidden-05",stdin:`3 2
1 1
4 6
5 5
`,expected:`1 10
`},{id:"hidden-06",stdin:`4 1
3
9
2
9
`,expected:`1 9
`},{id:"hidden-07",stdin:`1 1
0
`,expected:`0 0
`},{id:"hidden-08",stdin:`3 4
1 2 3 4
2 2 2 2
5 5 5 5
`,expected:`2 20
`}],"E-A9-03":[{id:"public-01",stdin:`ADD 0 5
TAKE 0 2
QUERY 0
TAKE 0 9
QUERY 0
END
`,expected:`3
NO
3
`},{id:"hidden-02",stdin:`QUERY 0
QUERY 1
QUERY 2
END
`,expected:`0
0
0
`},{id:"hidden-03",stdin:`TAKE 1 1
QUERY 1
TAKE 2 0
QUERY 2
END
`,expected:`NO
0
0
`},{id:"hidden-04",stdin:`ADD 0 10
ADD 1 20
ADD 2 30
TAKE 1 5
TAKE 2 35
QUERY 0
QUERY 1
QUERY 2
END
`,expected:`NO
10
15
30
`},{id:"hidden-05",stdin:`ADD 2 8
TAKE 2 8
QUERY 2
TAKE 2 1
QUERY 2
END
`,expected:`0
NO
0
`},{id:"hidden-06",stdin:`ADD 0 0
QUERY 0
ADD 0 7
ADD 0 3
TAKE 0 4
QUERY 0
END
`,expected:`0
6
`},{id:"hidden-07",stdin:`ADD 1 5
TAKE 1 6
TAKE 1 10
QUERY 1
TAKE 1 5
QUERY 1
END
`,expected:`NO
NO
5
0
`},{id:"hidden-08",stdin:`ADD 0 100
ADD 1 50
TAKE 0 40
ADD 2 25
TAKE 1 60
TAKE 2 10
ADD 1 20
TAKE 1 70
QUERY 0
QUERY 1
QUERY 2
END
`,expected:`NO
60
0
15
`}]},kn={"E-A4-01":"clamp","E-A4-02":"count_low","E-A4-03":"module","E-A6-01":"set_value","E-A6-02":"swap","E-A6-03":"sum_ptr","E-A7-01":"struct_crew","E-A7-02":"struct_crew_array","E-A7-03":"struct_crew_array"};function In(n){return Object.hasOwn(kn,n)?kn[n]:void 0}function zn(n){return n==="clamp"||n==="count_low"||n==="set_value"||n==="swap"||n==="sum_ptr"}function he(n){if(n==="module"||n==="sum_ptr"||n==="struct_crew"||n==="struct_crew_array")return n}const pn={clamp:"int clamp(int x, int lo, int hi);",count_low:"int count_low(const int a[], int n, int k);",set_value:"void set_value(int *p, int v);",swap:"void swap(int *a, int *b);",sum_ptr:"int sum_ptr(const int *p, int n);"};function be(n){const e=In(n);if(zn(e))return pn[e].slice(0,-1)+` {
    
}
`}const _e={clamp:{headers:["#include <stdio.h>"],body:["int x, lo, hi;",'if (scanf("%d%d%d", &x, &lo, &hi) != 3 || lo > hi) return 2;',"int answer = clamp(x, lo, hi);","int consistent = clamp(1, 0, 0) == 0 && clamp(x, lo, hi) == answer;"],output:n=>'printf("%d\\n'+n+'\\n", answer);'},count_low:{headers:["#include <stdio.h>"],body:["int n, a[100] = {0}, k;",'if (scanf("%d", &n) != 1 || n < 0 || n > 100) return 2;','for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 2;','if (scanf("%d", &k) != 1) return 2;',"int answer = count_low(a, n, k);","const int alternate[] = {-1, 0};","int consistent = count_low(alternate, 2, 0) == 1 && count_low(a, 0, k) == 0 && count_low(a, n, k) == answer;"],output:n=>'printf("%d\\n'+n+'\\n", answer);'},set_value:{headers:["#include <stdio.h>"],body:["int x, v;",'if (scanf("%d%d", &x, &v) != 2) return 2;',"int cells[3] = { 13579, x, -24680 };","set_value(&cells[1], v);","int aux = 11;","set_value(&aux, -3);","int consistent = cells[0] == 13579 && cells[2] == -24680 && aux == -3;"],output:n=>'printf("%d\\n'+n+'\\n", cells[1]);'},swap:{headers:["#include <stdio.h>"],body:["int x, y;",'if (scanf("%d%d", &x, &y) != 2) return 2;',"int boxA[3] = { 11111, x, -22222 };","int boxB[3] = { 33333, y, -44444 };","swap(&boxA[1], &boxB[1]);","int aliasBox[3] = { 55555, 17, -66666 };","swap(&aliasBox[1], &aliasBox[1]);","int consistent = boxA[0] == 11111 && boxA[2] == -22222 && boxB[0] == 33333 && boxB[2] == -44444","  && aliasBox[0] == 55555 && aliasBox[1] == 17 && aliasBox[2] == -66666;"],output:n=>'printf("%d %d\\n'+n+'\\n", boxA[1], boxB[1]);'},sum_ptr:{headers:["#include <stdio.h>","#include <stdlib.h>"],body:["int n;",'if (scanf("%d", &n) != 1 || n < 0 || n > 1000000) return 2;',"int *buf = NULL;","int *orig = NULL;","int answer = 0;","int consistent = 1;","if (n == 0) {","  answer = sum_ptr(NULL, 0);","} else {","  buf = (int *)malloc((size_t)(n + 2) * sizeof(int));","  orig = (int *)malloc((size_t)n * sizeof(int));","  if (!buf || !orig) { free(buf); free(orig); return 2; }","  buf[0] = 77777; buf[n + 1] = 88888;",'  for (int i = 0; i < n; i++) { if (scanf("%d", &buf[1 + i]) != 1) { free(buf); free(orig); return 2; } orig[i] = buf[1 + i]; }',"  answer = sum_ptr(&buf[1], n);","  if (buf[0] != 77777 || buf[n + 1] != 88888) consistent = 0;","  for (int i = 0; i < n; i++) if (buf[1 + i] != orig[i]) consistent = 0;","  if (sum_ptr(&buf[1], n) != answer) consistent = 0;","}","const int zeroGuard = 12345;","const int alt[4] = { 99999, -2, 5, -99999 };","if (sum_ptr(NULL, 0) != 0 || sum_ptr(&zeroGuard, 0) != 0 || sum_ptr(&alt[1], 2) != 3) consistent = 0;","free(buf); free(orig);"],output:n=>'printf("%d\\n'+n+'\\n", answer);'}};function we(n,e,t){if(n==="module"){const s="int(const int *, int)",a=["sum_array","max_array"].map(l=>"_Static_assert(__builtin_types_compatible_p(__typeof__("+l+"), "+s+'), "函数签名不符合课程契约");');return{"main.c":e+`
`+a.join(`
`)}}if(n==="struct_crew"||n==="struct_crew_array")return{"main.c":e};if(!/^[a-f0-9-]{36}$/.test(t))throw new Error("无效的驱动回执");const i=_e[n];return{"player.c":["#include <stddef.h>",pn[n],"typedef void main;",'#line 1 "player.c"',e].join(`
`),"main.c":[...i.headers,pn[n],"int main(void) {",...i.body,i.output(t),"return consistent ? 0 : 3;","}"].join(`
`)}}function Ae(n,e){const t=`
`+e+`
`;return n.endsWith(t)?{completed:!0,output:n.slice(0,-t.length)+`
`}:{completed:!1,output:""}}const I="E-A1-01",Y=fe.K,z="E-A1-08",Mn=Object.keys(wn),Un=Object.keys(qn),W=n=>Object.hasOwn(wn,n),U=n=>Object.hasOwn(qn,n),Pn=n=>Object.hasOwn(L.buildings,n),J=(n,e)=>Rn(n,_n).prerequisites.every(t=>e.includes(t)),On=n=>{const e=Mn.filter(t=>!n.includes(t)&&J(t,n));return e.find(t=>!Rn(t,_n).optional)??e[0]??I},Cn=n=>Un.filter(t=>!n.includes(t)&&J(t,n))[0]??Y,on=(n,e)=>e==="guided"?jn(n)?.guided??H.guided:e==="basic"?be(n)??H.basic:H[e],Nn=n=>n.match(/[^\x09-\x0d\x20]+/g)?.join(" ")??"";function tn(n){const e=hn(n),{candidate:t,count:i}=ee(e);return{id:"public-01",stdin:e.length+`
`+e.join(" ")+`
`,expected:t===null?`NO
`:t+" "+i+`
`}}function Dn(n,e){const t=wn[n];return e&&n===z?[...t.slice(0,-1),{...tn(e),id:"player-replay"}]:t}const Ee=[{eventKey:"build:backup-generator",kind:"build",xp:0,parts:-20,at:"2026-12-02T12:49:36.544Z"},{eventKey:"mission:E-A1-01",kind:"mission",xp:60,parts:20,at:"2026-12-02T12:49:04.349Z"}],ye=[{id:"array.boundaries",at:"2026-12-02T12:49:04.349Z",kind:"archived_baseline",event:"baseline:E-A1-01"},{id:"array.count",at:"2026-12-02T12:49:04.349Z",kind:"archived_baseline",event:"baseline:E-A1-01"},{id:"array.second_distinct",at:"2026-12-02T12:49:04.349Z",kind:"archived_baseline",event:"baseline:E-A1-01"},{id:"array.maximum",at:"2026-12-02T12:39:12.726Z",kind:"self_reported",event:"self:array.maximum"},{id:"array.index",at:"2026-12-02T12:39:12.726Z",kind:"self_reported",event:"self:array.index"},{id:"c.loops",at:"2026-12-02T12:39:12.726Z",kind:"self_reported",event:"self:c.loops"},{id:"c.conditions",at:"2026-12-02T12:39:12.726Z",kind:"self_reported",event:"self:c.conditions"},{id:"c.io",at:"2026-12-02T12:39:12.726Z",kind:"self_reported",event:"self:c.io"}],sn={ledger:Ee,evidence:ye},ve=JSON.parse('[{"id":"robot.commands","title":"机器人指令","group":"生活区","routes":"K","prerequisites":[],"practice":["K-01-01","K-01-02"],"summary":"一句指令做一个动作。机器人从第一张卡开始，按顺序执行。","syntax":"move(1);","example":"举灯 → 放下灯","mistake":"指令的张数不代表目标位置，要数从起点经过了几格。","boundary":"撞到尽头会停下。","question":"扳下开关再按按钮，一共有几个动作？","options":["一个","两个","三个"],"answer":1,"explanation":"每张指令卡描述一个动作，一共两个。","open":true,"version":1},{"id":"robot.sequence","title":"语句顺序与分号","group":"生活区","routes":"K","prerequisites":["robot.commands"],"practice":["K-01-02"],"summary":"小机器人会从上到下、从左到右严格按顺序执行指令。每条指令结尾都要戴上英文小分号 ;，像说话的句号一样告诉机器人这一步说完啦。","syntax":"east();\\nsouth();","example":"// 先看清路障，再排好队伍：\\neast();\\neast();\\nsouth();","mistake":"先向南可能会撞上倒木路障；调换指令顺序就能轻松绕开。也别忘了每条指令末尾的英文分号 ;。","boundary":"顺序变一变，路线跟着变；走到林地边缘或碰到障碍时会停下来。","question":"在 C 语言里，每条移动指令末尾的小分号 ; 像什么？","options":["动作的句号","方向箭头","加速开关"],"answer":0,"explanation":"分号 ; 就像说话时的句号，告诉小机器人“这一步说完啦，准备听下一步！”。","open":true,"version":1},{"id":"robot.parameters","title":"整数参数","group":"生活区","routes":"K","prerequisites":["robot.sequence"],"practice":["K-01-03"],"summary":"括号里的整数参数 k 就像给指令装上“数字旋钮”，告诉小机器人一口气往前跳几格；数字按钮和代码括号双向同步。","syntax":"move(k);","example":"// 先数清刻度 0→1→2→3，填入整数步数：\\nmove(3);","mistake":"步数要填写零或正整数；填负数（如 -1）或小数时机器人会原地轻摇头提醒。填太大会路过能源箱或撞到尽头护栏。","boundary":"轨道从 0 到 5 一共 6 格；k=0 原地待命，k>5 会在格 5 护栏处停下。","question":"在 move(2); 里，括号里的数字 2 表示什么？","options":["格子编号","往前走的格数"],"answer":1,"explanation":"括号里的整数参数 2 告诉机器人一口气往前跳 2 格。","open":true,"version":1},{"id":"garden.variables","title":"整数变量盒与赋值","group":"彩色花园","routes":"K","prerequisites":["robot.parameters"],"practice":["K-02-01"],"summary":"int 表示专门装整数的魔法变量盒，flowers 是盒子名牌，等号 = 表示“赋值”动作——把右边的数字装进左边的盒子里！","syntax":"int flowers = 4;","example":"// 准备整数盒 flowers，把 4 装进去种出 4 朵小花：\\nint flowers = 4;","mistake":"C 语言里的 = 不是“两边相等”，而是把右边的数放进左边的盒子；别忘了句尾分号 ;。","boundary":"阳光花坛一共 6 个土坑（0 到 6 朵）；填 0 不会长花，小于 0 或大于 6 会触发变量盒抖动提醒。","question":"在 int flowers = 4; 这句话里，等号 = 的意思是？","options":["把数字 4 装进 flowers 变量盒","比较两边是否一样大"],"answer":0,"explanation":"在 C 语言里，= 是赋值动作，把右边的整数 4 放进名为 flowers 的变量盒里。","open":true,"version":1},{"id":"c.io","title":"输入与输出","group":"语言基础","routes":"E","prerequisites":[],"practice":["E-A1-01"],"summary":"输入为程序提供数据，输出是交给判题器的结果。","syntax":"scanf(\\"%d\\", &value);","example":"int value;\\nscanf(\\"%d\\", &value);\\nprintf(\\"%d\\\\n\\", value + 1);","mistake":"自带说明文字会改变输出契约。","boundary":"核对成功读取的值个数。","question":"输入 4 时输出什么？","options":["4","5"],"answer":1,"explanation":"读取 4 后加 1，程序输出 5。","open":true,"version":1},{"id":"c.conditions","title":"条件判断","group":"语言基础","routes":"E","prerequisites":["c.io"],"practice":["E-A1-04","E-A1-05"],"summary":"条件成立时才执行括号后面的代码块。","syntax":"if (temperature < 0) { ... }","example":"if (degrees < 0) {\\n    puts(\\"ICE\\");\\n}","mistake":"用 == 比较，用 = 赋值。","boundary":"用 -1、0、1 检查临界情况。","question":"degrees 为 0 时有输出吗？","options":["没有","ICE"],"answer":0,"explanation":"0 不小于 0，因此不会调用 puts。","open":true,"version":1},{"id":"c.loops","title":"循环","group":"语言基础","routes":"E","prerequisites":["c.conditions"],"practice":["E-A1-01"],"summary":"循环重复处理一组数据，按顺序推进。","syntax":"for (int i = 0; i < n; i++)","example":"for (int i = 0; i < 3; i++) {\\n    printf(\\"%d \\", i);\\n}","mistake":"把 < 写成 <= 会多执行一次。","boundary":"用 n 为 0 和 1 检查循环边界。","question":"最后一个输出数字是什么？","options":["2","3"],"answer":0,"explanation":"i 从 0 开始，最后满足 i < 3 的是 2。","open":true,"version":1},{"id":"array.index","title":"一维数组","group":"数组工坊","routes":"E","prerequisites":["c.loops"],"practice":["E-A1-01"],"summary":"数组把同类型的多个值放在连续的下标里。","syntax":"int a[3] = {6, 2, 4};","example":"int a[3] = {6, 2, 4};\\nprintf(\\"%d\\\\n\\", a[1]);","mistake":"下标从 0 起算，下标 1 是第二个元素。","boundary":"长度为 n 时，下标最大是 n - 1。","question":"a[1] 输出多少？","options":["6","2","4"],"answer":1,"explanation":"下标 1 对应第二项 2。","open":true,"version":1},{"id":"array.maximum","title":"最大值","group":"数组工坊","routes":"E","prerequisites":["array.index"],"practice":["E-A1-01"],"summary":"每次遇到比已知最大值更大的数，就替换候选。","syntax":"if (value > maximum) maximum = value;","example":"int maximum = a[0];\\nfor (int i = 1; i < n; ++i) {\\n    if (a[i] > maximum) maximum = a[i];\\n}","mistake":"初值设 0 会错过全负数组。","boundary":"读取 a[0] 之前确认数组非空。","question":"-8、-3、-5 中最大的值是？","options":["-8","-3","0"],"answer":1,"explanation":"三项均小于零，-3 最大。","open":true,"version":1},{"id":"array.initialization","title":"变量初始化","group":"数组工坊","routes":"E","prerequisites":["array.index"],"practice":["E-A1-01","E-A1-04"],"summary":"每个变量要在读取之前赋值。可以用状态标记表示是否找到候选。","syntax":"int found = 0;","example":"int best = 0, hasRead = 0;\\nif (!hasRead) {\\n    best = temperature;\\n    hasRead = 1;\\n}","mistake":"默认值 0 并不代表已经读到温度。","boundary":"第一项为负数时，仍要把它记入候选。","question":"temperature 为 -9 且还没读取时，best 变为？","options":["0","-9"],"answer":1,"explanation":"第一次读到任何合法温度时，它会替换默认值。","open":true,"version":1},{"id":"array.second_distinct","title":"第二大不同值","group":"数组工坊","routes":"E","prerequisites":["array.maximum","array.initialization"],"practice":["E-A1-01","E-A1-07"],"summary":"相等的读数属于同一等级。判断名次前，先想清楚是否需要去重。","syntax":"value == previous","example":"读数 5、5、2 只有两个不同等级。","mistake":"把重复的最大值当作备用候选。","boundary":"所有读数相同时不存在第二大不同值。","question":"8、8、4、1 有多少个不同等级？","options":["2","3","4"],"answer":1,"explanation":"8 只占一个等级，所以是 8、4、1 共三个。","open":true,"version":1},{"id":"array.count","title":"计数与重置","group":"数组工坊","routes":"E","prerequisites":["array.index","c.conditions"],"practice":["E-A1-01","E-A1-05"],"summary":"计数器统计满足同一条件的元素，切换统计目标时重新计数。","syntax":"int count = 0;","example":"int count = 0;\\nfor (int i = 0; i < n; ++i) {\\n    if (a[i] == 3) ++count;\\n}","mistake":"切换统计对象后沿用旧次数。","boundary":"检查一次、重复多次和零次匹配。","question":"在 3、4、3、1 中，3 出现几次？","options":["1","2"],"answer":1,"explanation":"第一个和第三个元素都等于 3。","open":true,"version":1},{"id":"array.boundaries","title":"边界数据","group":"数组工坊","routes":"E","prerequisites":["array.index"],"practice":["E-A1-01","E-A1-04","E-A1-08"],"summary":"测试最小合法长度、全相同、全部为负和整数范围边缘。","syntax":"INT_MIN / INT_MAX","example":"检查输入 -2147483648 与 2147483647；比较用 <、>，无需相减。","mistake":"用相减比较极值可能溢出。","boundary":"不要把合法整数极值当作不存在的记号。","question":"全相同输入能检验什么情况？","options":["没有不同候选","循环从不执行"],"answer":0,"explanation":"循环可能执行多次，但找不到不同候选。","open":true,"version":1},{"id":"array.states","title":"多变量与连续状态","group":"数组工坊","routes":"E","prerequisites":["array.initialization","array.count"],"practice":["E-A1-03","E-A1-06"],"summary":"当前位置的状态和历史最佳状态分别保存。","syntax":"current / best","example":"当前段结束时清空当前长度，历史最长保留。","mistake":"重置当前状态时清空历史结果。","boundary":"最后一段可能没有显式的断点。","question":"遇到断点时，应该清空什么？","options":["当前段","历史最佳"],"answer":0,"explanation":"历史最佳跨越多个区段，需要保留。","open":true,"version":1},{"id":"array.unique","title":"去重","group":"后续研究","routes":"E","prerequisites":["array.index"],"practice":["E-A1-02"],"summary":"为每个首次出现的值留一个位置。","syntax":"首次出现","example":"读数 2、2、4 只保留第一次的 2。","mistake":"改变原始的首次出现顺序。","boundary":"全部相等时只保留一项。","question":"2、2、4 有几个不同值？","options":["2","3"],"answer":0,"explanation":"不同值只有 2 和 4。","open":false,"version":1},{"id":"c.sort","title":"排序","group":"物流区","routes":"E","prerequisites":["array.index"],"practice":["E-A2-01"],"summary":"升序排序让较小的编号排在前面，每个元素都保留。","syntax":"if (a[j] > a[j + 1]) { int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp; }","example":"比较相邻的 4 和 1。交换后，得到 1、4。","mistake":"交换时先覆盖了原值，导致数组里出现原先没有的重复编号。","boundary":"只有一个元素时不用比较。元素相等时保留两份。","question":"将 3、1、3 升序排列后，得到什么？","options":["1、3","1、3、3","3、3、1"],"answer":1,"explanation":"排序改变排列顺序，同时保留每个元素。","open":true,"version":1},{"id":"c.search","title":"有序数组检索","group":"物流区","routes":"E","prerequisites":["array.index"],"practice":["E-A2-02"],"summary":"在有序数组中，可以从左到右查找，也可以按中间值缩小范围。","syntax":"int mid = left + (right - left) / 2;","example":"要在 2、5、8 中找 8，中间值是 5，接下来查右侧。","mistake":"二分查找遇到相等的值就返回，会漏掉左侧更早的匹配。","boundary":"检查目标在两端、重复出现和不存在三种情况。","question":"数组 1、4、4、4 中，4 首次出现的下标是多少？","options":["0","1","2"],"answer":1,"explanation":"数组从下标 0 起算。第一个 4 是第二个元素，下标为 1。","open":true,"version":1},{"id":"c.aggregate","title":"分类汇总","group":"物流区","routes":"E","prerequisites":["c.sort","array.count"],"practice":["E-A2-03"],"summary":"有序序列中，相同值会相邻，可以逐组计数。","syntax":"if (a[i] == current) { ++count; }","example":"在 2、2、5 中，遇到 5 时可以结算值为 2 的这一组。","mistake":"只在值改变时输出，循环结束后就会漏掉最后一组。","boundary":"单个元素和全相同序列都只产生一组。","question":"有序序列 −1、−1、4 共有几组？","options":["一组","两组","三组"],"answer":1,"explanation":"两个 −1 属于同一组，4 单独属于另一组。","open":true,"version":1},{"id":"c.matrix","title":"二维数组","group":"观测区","routes":"E","prerequisites":["array.index"],"practice":["E-A3-01","E-A3-02","E-A3-03"],"summary":"二维数组把由行与列组成的矩阵按行主序存进内存，grid[i][j] 表示第 i 行第 j 列。C11 优先使用定长二维数组（避免 VLA），通过双层循环完成行和、矩阵转置与行优先首次极值定位。","syntax":"#define MAX_R 105\\n#define MAX_C 105\\nint grid[MAX_R][MAX_C];\\nfor (int i = 0; i < r; i++) {\\n    for (int j = 0; j < c; j++) { /* 访问 grid[i][j] */ }\\n}","example":"2×2 独立示例 [[2, 5], [1, 4]]：\\n第 0 行和为 7，转置后第 0 行为 2 1，行优先首次最大值 5 位于 0 起坐标 (0, 1)。","mistake":"算行和时未在每行开始前清零 sum；转置非方阵时把 r/c 上界写反或盲目写 mat[j][i] 越界；求极值时把初值设为 0 或误用 >= 覆盖首次出现的坐标。","boundary":"行号为 0 到 r - 1、列号为 0 到 c - 1；重点核查 1×1、单行、单列、非方阵、全负数矩阵与多个相同最大值。","question":"按行优先顺序查找二维数组的最大值及首次出现坐标时，遇到与当前最大值相等的元素应如何处理？","options":["用 >= 覆写为新坐标","用 > 严格大于，保持首次出现的 0 起坐标不变","把初始最大值固定设为 0"],"answer":1,"explanation":"仅当 grid[i][j] > bestVal 时同步更新值与坐标，可自然守住行优先首次出现位置；同时应以 grid[0][0] 初始化基准值以兼容全负数矩阵。","open":true,"version":1},{"id":"c.functions","title":"函数","group":"自动化工坊","routes":"E","prerequisites":["c.sort","c.matrix"],"practice":["E-A4-01","E-A4-02","E-A4-03"],"summary":"函数将重复操作封装为可复用模块，由调用者传入参数并接收返回值。","syntax":"int to_millivolts(int volts);\\nint result = to_millivolts(5);","example":"#include <stdio.h>\\n\\n/* 定义一个将伏特换算为毫伏的函数 */\\nint to_millivolts(int volts) {\\n    int mv = volts * 1000;\\n    return mv;\\n}\\n\\nint main(void) {\\n    int reading = 5;\\n    /* 调用函数，并用变量接收返回值 */\\n    int result = to_millivolts(reading);\\n    printf(\\"%d V = %d mV\\\\n\\", reading, result);\\n    return 0;\\n}","mistake":"只调用函数又丢弃返回值，或让上一次调用的计数混入下一次。","boundary":"普通 int 形参接收实参的值。数组形参传入首元素地址，必须另传长度，const int * 可防止通过形参改写元素。空数组只处理长度，不读取首元素。","question":"需要将函数的计算结果交给调用者时使用什么？","options":["return","break","continue"],"answer":0,"explanation":"return 将结果交回当前调用点。","open":true,"version":1,"chapters":[{"title":"1. 为什么需要函数？","blocks":[{"code":false,"text":"想象一座浮空城的精密工坊：如果每次需要测量气压、校准电压或换算温度，工匠都要从头现场锻造一套一模一样的齿轮连杆，工坊很快就会堆满重复的废铁，一旦某个零件需要微调，还得满车间逐个返工。\\n\\n在 C 语言里，函数（Function）就是工坊里可反复调用的标准化机械模块：\\n\\n1. 避免重复编写（复用性）：写好一次逻辑，在程序的任何地方都可以按名调用。\\n2. 拆解复杂问题（模块化）：把庞大的任务拆成若干个短小、清晰的小模块，每个模块只做好一件事。\\n3. 独立测试与检修（可维护性）：某个环节出问题时，只需检修对应模块，而不必翻遍整段 main 代码。"}]},{"title":"2. 函数的定义与调用","blocks":[{"code":false,"text":"一个完整的函数分为定义（制造模块）和调用（启动模块）两个阶段。\\n\\n2.1 函数定义的标准结构"},{"code":true,"text":"返回值类型 函数名(参数列表) {\\n    // 函数体：模块内部执行的操作\\n    return 返回结果;\\n}"},{"code":false,"text":"2.2 独立教学示例：伏特转毫伏模块"},{"code":true,"text":"#include <stdio.h>\\n\\n/* 定义一个将伏特换算为毫伏的函数 */\\nint to_millivolts(int volts) {\\n    int mv = volts * 1000;\\n    return mv;\\n}\\n\\nint main(void) {\\n    int reading = 5;\\n    /* 调用函数，并用变量接收返回值 */\\n    int result = to_millivolts(reading);\\n    printf(\\"%d V = %d mV\\\\n\\", reading, result);\\n    return 0;\\n}"},{"code":false,"text":"运行过程直观理解：\\n1. 程序从 main 开始执行，准备原料 reading = 5。\\n2. 执行 to_millivolts(reading) 时，程序暂时跳转到 to_millivolts 模块内部执行。\\n3. 模块算出 5000 后，通过 return 将结果送回调用处，赋值给 result。\\n4. 程序回到 main 继续往下执行 printf。\\n\\n小贴士：如果函数定义写在 main 的后面，需要在 main 之前先写一行函数声明（也叫函数原型），例如 int to_millivolts(int volts);，让编译器提前知道这个模块的接口规格。"}]},{"title":"3. 形参与实参","blocks":[{"code":false,"text":"初学者最容易混淆的两个词，放在工坊里其实非常直观：\\n\\n- 形参（形式参数，Parameter）：写在函数定义括号里的变量，相当于模块外壳上预留的空插槽（如 int volts）。在函数被调用前，它还没有具体数值。\\n- 实参（实际参数，Argument）：写在函数调用括号里的具体值或表达式，相当于你真正插进插槽里的工件（如 reading 或 12）。"},{"code":true,"text":"/* a 和 b 是形参（插槽） */\\nint calc_power(int voltage, int current) {\\n    return voltage * current;\\n}\\n\\nint main(void) {\\n    int v = 24, i = 3;\\n    /* v 和 i 是实参（传入的工件） */\\n    int p1 = calc_power(v, i);\\n    /* 常量或表达式也可以作为实参 */\\n    int p2 = calc_power(12, 2 + 1);\\n    return 0;\\n}"},{"code":false,"text":"匹配铁律：调用时，实参的个数、顺序、类型必须与形参一一对应。把电压插进电流槽，仪表就会得出完全错误的结果。"}]},{"title":"4. 返回值与 `return`","blocks":[{"code":false,"text":"return 是函数的出口阀门，它有两个核心作用：\\n\\n1. 交回结果：把计算好的数值按函数头声明的“返回值类型”交还给调用方。\\n2. 立刻结束函数：只要程序执行到 return，函数就会马上收工返回，它后面的语句在本次调用中绝不会再执行。\\n\\n4.1 提前返回的清晰写法（独立示例：安全等级判定）"},{"code":true,"text":"int safety_tier(int pressure) {\\n    if (pressure < 10) {\\n        return 0; /* 欠压：立刻返回 0 */\\n    }\\n    if (pressure > 90) {\\n        return 2; /* 超压：立刻返回 2 */\\n    }\\n    return 1;     /* 正常：返回 1 */\\n}"},{"code":false,"text":"4.2 不需要返回值的函数：void\\n\\n如果一个模块只负责执行动作（例如打印一条状态播报），不需要向调用方交回计算结果，返回值类型写作 void："},{"code":true,"text":"void print_banner(void) {\\n    printf(\\"[WORKSHOP] System Ready.\\\\n\\");\\n}"},{"code":false,"text":"重要提醒：只要函数头声明了非 void 返回类型（例如 int），就必须保证每一条可能的分支路径都能执行到 return，否则结果将是未定义的垃圾值。"}]},{"title":"5. 普通参数的值传递（Pass by Value）","blocks":[{"code":false,"text":"在 C 语言中，普通的标量参数（int、double、char 等）采用值传递机制。\\n\\n你可以把它想象成复印蓝图：调用函数时，C 语言会把实参的值复印一份放进形参里。函数内部无论怎么修改形参，改的都只是“复印件”，调用方的原始变量纹丝不动。"},{"code":true,"text":"#include <stdio.h>\\n\\nvoid try_boost(int pressure) {\\n    pressure = pressure + 20; /* 只修改了复印件 */\\n    printf(\\"模块内部 pressure = %d\\\\n\\", pressure);\\n}\\n\\nint main(void) {\\n    int raw = 50;\\n    try_boost(raw);\\n    printf(\\"主控原始 raw = %d\\\\n\\", raw); /* 依然是 50！ */\\n    return 0;\\n}"},{"code":false,"text":"输出："},{"code":true,"text":"text\\n模块内部 pressure = 70\\n主控原始 raw = 50"},{"code":false,"text":"正确做法：如果想把修改后的新值带回主控，应该让函数通过 return 返回新值，再由调用方接收："},{"code":true,"text":"int boost(int pressure) {\\n    return pressure + 20;\\n}\\n/* 调用：raw = boost(raw); */"}]},{"title":"6. 数组形参的访问机制","blocks":[{"code":false,"text":"如果把一整排包含成百上千节电池的数组传给函数，C 语言还会把它整个“复印”一遍吗？\\n\\n答案是：不会！\\n\\n出于效率考虑，C 语言在把数组作为参数传入函数时，不会发生整组数组的完整复制，而是把数组第一个元素的内存地址交给函数。\\n\\n6.1 这会带来三个非常关键的结果\\n\\n1. 必须同时传入长度 n：因为函数只拿到了“起始位置”，并不知道这排槽位总共有多长。如果在函数内部写 sizeof(a) / sizeof(a[0])，得到的不是数组长度，而是指针大小除以元素大小——这是一个经典陷阱！\\n2. 原地直接访问，零拷贝开销：函数内通过 a[i] 访问的正是调用方原始数组中的第 i 个元素。\\n3. 只读保护建议加 const：如果函数只需要读取数组、不需要改动它，通常在形参前写 const（如 const int a[]），相当于给原机架加上“只读铅封”，防止手误改坏原始数据。\\n\\n6.2 独立教学示例：统计高温传感器的数量"},{"code":true,"text":"/* 统计温度数组中，严格高于 limit 的传感器个数 */\\nint count_hot_sensors(const int temps[], int n, int limit) {\\n    int hot = 0;\\n    for (int i = 0; i < n; i++) {\\n        if (temps[i] > limit) {\\n            hot++;\\n        }\\n    }\\n    return hot;\\n}"},{"code":false,"text":"边界留意：如果 n == 0（空数组），i < n 一开始就不成立，循环体 0 次执行，函数安全返回 0，不会访问任何非法内存。"}]},{"title":"7. 函数之间的职责分工","blocks":[{"code":false,"text":"当工坊任务变得复杂（例如既要测温、又要算偏移、还要汇报状态），最忌讳把几百行代码揉成一团塞进 main。\\n\\n优秀模块化的核心原则是单一职责（Single Responsibility）：\\n- 一个函数只做好一件事：计算的函数只管算并返回结果，不要在计算函数里夹带 printf 或顺手改别的无关数据。\\n- 主控负责串联与汇合：main（或上层调度函数）负责准备数据、按顺序调用各个独立函数，并把它们的返回值汇合起来完成最终输出。\\n\\n独立教学示例：双模块协作计算温度极差"},{"code":true,"text":"#include <stdio.h>\\n\\n#define MAX_SENSORS 64\\n\\n/* 职责 1：只负责找最低温 */\\nint find_min_temp(const int t[], int n) {\\n    int best = t[0]; /* 用真实首元素初始化，绝不盲目写 0 */\\n    for (int i = 1; i < n; i++) {\\n        if (t[i] < best) {\\n            best = t[i];\\n        }\\n    }\\n    return best;\\n}\\n\\n/* 职责 2：只负责算温度平均值（整数截断演示） */\\nint calc_avg_temp(const int t[], int n) {\\n    int total = 0;\\n    for (int i = 0; i < n; i++) {\\n        total += t[i];\\n    }\\n    return total / n;\\n}\\n\\nint main(void) {\\n    int readings[MAX_SENSORS] = {-12, -5, -20, -8};\\n    int n = 4;\\n\\n    /* 主控分别调用并汇合结果 */\\n    int lowest = find_min_temp(readings, n);\\n    int average = calc_avg_temp(readings, n);\\n\\n    printf(\\"Lowest: %d, Avg: %d\\\\n\\", lowest, average);\\n    return 0;\\n}"},{"code":false,"text":"注意这里用 #define MAX_SENSORS 64 声明定长数组，不使用 int readings[n]; 这种变长数组（VLA），这是工业级 C 代码中更稳健、可移植性更好的做法。"}]},{"title":"8. 常见错误排查与独立自测题","blocks":[{"code":false,"text":"8.1 初学者高频 6 大坑点\\n\\n| 序号 | 常见错误 | 典型症状 | 排错要诀 |\\n| :--- | :--- | :--- | :--- |\\n| 1 | 忘记写 return 或漏掉某分支的 return | 返回随机乱码或编译警告 | 检查 if / else if / else 所有出口是否都有返回值 |\\n| 2 | 把 printf 当成 return | 屏幕打印了数字，但调用方收不到返回值 | 评测驱动只看 return 回传的值，不看函数内擅自打印的内容 |\\n| 3 | 误以为改形参就能改外面的普通变量 | 函数里改了值，回到 main 发现没变 | 牢记普通参数是值传递（复印件），需要新值就 return |\\n| 4 | 在函数内对数组形参用 sizeof | 循环次数固定变成 1 或 2，漏扫数据 | 永远使用额外传入的长度参数 n 控制循环 |\\n| 5 | 混淆 < 与 <= | 恰好等于阈值的边界样本结果差 1 | 逐字核对“严格小于”还是“不超过” |\\n| 6 | 求最值时把初始值设为 0 | 遇到全负数或全正数（求最小值）时结果彻底错误 | 始终以数组首元素 a[0] 初始化最值候选变量 |\\n\\n\\n\\n8.2 独立自测题（请先独立思考，再核对解析）\\n\\n题目 1：值传递追踪\\n阅读下面代码，程序最终输出什么？"},{"code":true,"text":"#include <stdio.h>\\n\\nvoid reset_zero(int x) {\\n    x = 0;\\n}\\n\\nint main(void) {\\n    int gauge = 42;\\n    reset_zero(gauge);\\n    printf(\\"%d\\\\n\\", gauge);\\n    return 0;\\n}"},{"code":false,"text":"- A. 0\\n- B. 42\\n- C. 编译报错\\n- D. 随机值\\n\\n题目 2：数组形参机制\\n关于 C 语言中把数组 int arr[100] 传入函数 int inspect(const int a[], int n)，下列说法正确的是？\\n- A. 调用时会把 100 个整数完整复制一份放进新数组。\\n- B. 在 inspect 内部可以通过 sizeof(a) / sizeof(a[0]) 准确得到 100。\\n- C. 传入的是首元素地址，不发生整组复制，且需依靠参数 n 知道有效长度。\\n- D. 只要在形参写了 int a[]，函数就一定不能处理 n == 0 的情况。\\n\\n题目 3：找最小值陷阱\\n某工位要找出非空温度数组 t[0..n-1] 中的最低温度，已知所有温度都可能高于 0（例如 15, 22, 18）。如果把初始候选值写成 int lowest = 0;，会导致什么后果？\\n\\n题目 4：提前返回追踪\\n函数 classify(int v) 定义如下，调用 classify(10) 的返回值是多少？"},{"code":true,"text":"int classify(int v) {\\n    if (v >= 10) return 100;\\n    if (v > 0) return 50;\\n    return 0;\\n}"},{"code":false,"text":"题目 5：动手小练习（独立场景）\\n请构思一个名为 count_even 的函数（不需要写 main）：接收整型数组 const int a[] 与长度 int n，返回数组中偶数的个数（提示：判断偶数可用 a[i] % 2 == 0，并思考 n == 0 时应返回什么）。\\n\\n\\n\\n8.3 自测题参考解析\\n\\n1. 答案：B（42）  \\n   普通整型参数按值传递，reset_zero 里清零的只是 gauge 的副本，不会影响 main 中的 gauge。\\n2. 答案：C  \\n   数组形参不会完整复制整组数据，只传入起始位置；sizeof(a) 得到的是指针大小而非数组字节数；当 n == 0 时，只要循环条件为 i < n，循环体不执行即可安全返回。\\n3. 解析：由于 15, 22, 18 全都大于 0，比较过程中没有任何元素小于 0，函数最终会错误地返回并不存在于数组中的 0。正确做法是初始化为 int lowest = t[0];。\\n4. 答案：100  \\n   v = 10 满足第一条 v >= 10，执行 return 100; 后函数立即结束，不会再执行第二条判断。\\n5. 参考思路："},{"code":true,"text":"int count_even(const int a[], int n) {\\n       int cnt = 0;\\n       for (int i = 0; i < n; i++) {\\n           if (a[i] % 2 == 0) {\\n               cnt++;\\n           }\\n       }\\n       return cnt;\\n   }"},{"code":false,"text":"当 n == 0 时，循环不执行，直接返回 0。"}]}]},{"id":"c.strings","title":"字符串","group":"通讯塔","routes":"E","prerequisites":["c.functions"],"practice":["E-A5-01","E-A5-02","E-A5-03"],"summary":"C 语言没有单独的字符串基本类型，字符串是以终止符 \'\\\\0\' 结尾的连续 char 数组。处理长度上限为 80 的无空格 ASCII 单词时，需声明定长数组 char buf[81]（遵循 C11，不用 VLA），通过下标访问、长度计算、双端交换与 ASCII 区间判断完成统计与处理。","syntax":"char buf[81];\\nif (scanf(\\"%80s\\", buf) == 1) {\\n    for (int i = 0; buf[i] != \'\\\\0\'; i++) { /* 访问 buf[i] */ }\\n}","example":"独立示例：统计单词中小写元音字母数量：\\nint vowels = 0;\\nfor (int i = 0; word[i] != \'\\\\0\'; i++) {\\n    char c = word[i];\\n    if (c == \'a\' || c == \'e\' || c == \'i\' || c == \'o\' || c == \'u\') vowels++;\\n}","mistake":"只开 char buf[80] 导致满 80 字符时越界；把 \'\\\\0\' 与数字字符 \'0\' 混淆；反转时把下标 len 处的 \'\\\\0\' 换到开头；把区间判断误写成 \'A\' <= c <= \'Z\' 而未用 && 连接。","boundary":"有效字符下标为 0 到 len - 1，下标 len 为终止符 \'\\\\0\'；单字符、满 80 字符、大小写区分（\'a\' != \'A\'）及全数字/全大写/全小写串均需核验。","question":"若输入单词最大长度为 80 个字符，在 C11 中声明字符数组时最少应开辟多少字节，为什么？","options":["80 字节，恰好存放 80 个字符","81 字节，需为末尾终止符 \'\\\\0\' 预留 1 字节","用 char buf[n] 变长数组按需申请即可"],"answer":1,"explanation":"C 字符串必须以 \'\\\\0\' 结尾，80 个可见字符加上 1 字节终止符共需至少 81 字节（char buf[81]），且课程规范不使用 VLA。","open":true,"version":1},{"id":"c.pointers","title":"指针","group":"机械维修区","routes":"E","prerequisites":["c.strings"],"practice":["E-A6-01","E-A6-02","E-A6-03"],"summary":"指针保存目标内存单元的地址，通过解引用 *p 可直接读写调用方原变量。涉及双指针写入须防范同址别名（a == b），涉及数组指针须在解引用前守住空指针与空长度（n <= 0 || p == NULL）。","syntax":"void add_offset(int *p, int delta) {\\n    if (p == NULL) return;\\n    *p += delta;\\n}\\nint read_sum(const int *p, int n) {\\n    if (p == NULL || n <= 0) return 0;\\n    /* 沿 [0, n - 1] 访问 *(p + i) */\\n}","example":"int pressure = 40;\\nint *ptr = &pressure;\\n*ptr = 65; /* pressure 同步变为 65 */","mistake":"把 *p = v 误写成 p = &v（只改了形参指针自身）；同址交换使用无保护异或导致清零；在判空前提前执行 *p 导致空指针解引用；循环写成 i <= n 越界读取。","boundary":"p == NULL 时绝不可解引用；n == 0 时不访问任何元素直接返回 0；a == b 同址交换须保持原值不变；const int *p 保护原数组内容不被改写。","question":"若函数定义为 void tweak(int *p) { int k = 99; p = &k; }，在 main 中执行 int m = 5; tweak(&m);，此时 m 的值是多少？","options":["99","5","0","编译报错"],"answer":1,"explanation":"p = &k 只改变了形参指针 p 自身保存的地址，未通过解引用 *p 写入 m，因此 m 仍为 5。","open":true,"version":1,"chapters":[{"title":"1. 先分清五个核心概念","blocks":[{"code":false,"text":"学习指针最大的障碍，往往是把“门牌号”和“屋里放的东西”混为一谈。把浮空城的内存仓想象成一排带编号的储物格：\\n\\n| 概念 | C 写法示例 | 在内存仓中的对应物 | 说明 |\\n| :--- | :--- | :--- | :--- |\\n| **变量本身** | `int pressure = 40;` | 贴着 `pressure` 标签的储物格里的数值 `40` | 真正存放整数的空间 |\\n| **变量的地址** | `&pressure` | 这个储物格的坐标编号（记作符号地址 `A`） | 取地址运算符 `&` 获取位置 |\\n| **指针变量** | `int *ptr = &pressure;` | 一块专门记录“坐标编号”的小铭牌，上面刻着 `A` | 指针存的是**地址**，不是 `40` 的副本 |\\n| **解引用** | `*ptr` | 顺着铭牌上的坐标 `A`，打开对应的那个储物格 | `*ptr` 就是 `pressure` 本身 |\\n| **通过指针写入** | `*ptr = 65;` | 顺着坐标 `A` 找到原储物格，把里面的 `40` 改成 `65` | 原变量 `pressure` 同步变为 `65` |\\n\\n> **关键认知**：指针变量不是目标数值的“复印件”。修改 `*ptr` 会直接改写原变量；但如果你改的是 `ptr` 自己（例如让 `ptr` 指向别的地址），原变量纹丝不动。\\n\\n---"}]},{"title":"2. 为什么需要指针参数？","blocks":[{"code":false,"text":"在 A4 章节我们学过：普通整型参数按**值传递**，函数收到的只是实参的副本。如果一个函数需要**原地修改调用方的变量**（或者同时改写多个变量），就必须把变量的**地址**传进去。\\n\\n### 独立教学示例：校准气压阀读数（增加偏移量）"},{"code":true,"text":"#include <stdio.h>\\n\\n/* 通过指针将调用方的气压值增加 delta */\\nvoid add_offset(int *gauge_ptr, int delta) {\\n    if (gauge_ptr == NULL) {\\n        return; /* 判空保护：绝不解引用空指针 */\\n    }\\n    *gauge_ptr = *gauge_ptr + delta;\\n}\\n\\nint main(void) {\\n    int boiler_psi = 40;\\n    add_offset(&boiler_psi, 15);\\n    printf(\\"校准后气压: %d\\\\n\\", boiler_psi); /* 输出 55 */\\n    return 0;\\n}"},{"code":false,"text":"**常见反例对照**：如果把函数体误写成 `gauge_ptr = &delta;`，那只是改掉了局部形参 `gauge_ptr` 手里拿的坐标卡片，调用方的 `boiler_psi` 依然是 `40`。\\n\\n---"}]},{"title":"3. 赋值是“值复制”与同址交换（Aliasing）安全","blocks":[{"code":false,"text":"在 C 语言中，执行 `x = y;` 是把 `y` 的值**复制**一份覆盖进 `x`，**`y` 不会被取空**。因此需要互换两处内存的数值时，直接连续赋值会导致前一个值被覆盖丢失，必须借助一个临时变量中转。\\n\\n### 独立教学示例：双缸读数同步倒换与同址安全\\n\\n假设维修站要把两个压力缸的设定值按规则互换（或同步），必须额外思考一个边界：**万一两个指针 `p1`、`p2` 指向的是同一个变量（`p1 == p2`）怎么办？**"},{"code":true,"text":"#include <stdio.h>\\n\\n/* 将两处内存中的较大值放左侧、较小值放右侧（演示双指针与同址保护） */\\nvoid order_desc(int *left, int *right) {\\n    if (left == NULL || right == NULL || left == right) {\\n        return; /* 空指针与同址保护 */\\n    }\\n    if (*left < *right) {\\n        int backup = *left; /* 1. 复制左侧值到临时变量 */\\n        *left = *right;     /* 2. 复制右侧值写入左侧（此时两处暂时相等） */\\n        *right = backup;    /* 3. 把临时备份写入右侧 */\\n    }\\n}"},{"code":false,"text":"**为什么严禁无保护的“异或交换”？**  \\n如果有人写 `*p ^= *q; *q ^= *p; *p ^= *q;`，一旦传入同一变量地址 `(&x, &x)`，第一步 `*p ^= *p` 就会立刻把 `x` 自己和自己异或清零，数据永久损毁！而**三步临时变量法 + `left == right` 保护**既清晰又 100% 安全。\\n\\n---"}]},{"title":"4. 指针与连续数组：基址、偏移与合法访问范围","blocks":[{"code":false,"text":"数组元素在内存中紧挨着排成一排。如果数组首元素地址记为符号 `A`：\\n- `p` 指向第 `0` 个元素（地址 `A + 0`），`*p` 读取第 `0` 个元素。\\n- `p + i` 指向第 `i` 个元素（地址 `A + i`），`*(p + i)` 读取第 `i` 个元素。\\n- **步进单位由类型决定**：对 `const int *p` 来说，`p + 1` 自动前进 **1 个 `int`** 的宽度，绝不需要也不应该手动乘以 `sizeof(int)`。\\n- **只读修饰 `const int *p`**：表示“不能通过 `p` 去修改所指数组的元素”，但可以安全读取，且允许移动指针副本或计算偏移 `p + i`。\\n\\n### 独立教学示例：统计数组中大于阈值的传感器数量（含空指针防护）"},{"code":true,"text":"#include <stdio.h>\\n\\n#define MAX_SLOTS 32\\n\\nint count_above(const int *base, int count, int threshold) {\\n    if (base == NULL || count <= 0) {\\n        return 0; /* 空指针或长度 0：绝不解引用，直接返回 0 */\\n    }\\n    int hits = 0;\\n    for (int i = 0; i < count; i++) {\\n        if (*(base + i) > threshold) {\\n            hits++;\\n        }\\n    }\\n    return hits;\\n}\\n\\nint main(void) {\\n    int logs[MAX_SLOTS] = {12, -3, 25, 8};\\n    printf(\\"超阈数量: %d\\\\n\\", count_above(logs, 4, 10));  /* 输出 2 */\\n    printf(\\"空指针安全: %d\\\\n\\", count_above(NULL, 0, 10)); /* 输出 0 */\\n    return 0;\\n}"},{"code":false,"text":"> **安全红线**：\\n> 1. 合法访问范围严格为偏移 `0` 到 `n - 1`。访问 `*(base + count)` 或 `*(base - 1)` 属于**越界未定义行为**。\\n> 2. 只要 `n == 0` 或 `base == NULL`，**一次解引用都不能发生**（哪怕只写 `int first = *base;` 也会立刻触发崩溃）。\\n> 3. 定长缓冲区遵循 C11 规范使用 `#define` 常量，**不使用 VLA（变长数组）**。\\n\\n---"}]},{"title":"5. 常见错误排查表","blocks":[{"code":false,"text":"| 序号 | 典型错误 | 后果 | 排错要点 |\\n| :--- | :--- | :--- | :--- |\\n| 1 | 写了 `p = &v;` 而不是 `*p = v;` | 调用方变量值完全没变 | 牢记修改目标内存必须加解引用 `*` |\\n| 2 | 写了 `int *t = a; a = b; b = t;` | 只交换了形参指针副本，原变量不动 | 应声明普通 `int temp` 并读写 `*a`、`*b` |\\n| 3 | 同址调用使用异或交换 | 同一变量被自身异或清零 | 永远优先使用临时变量 + `a == b` 保护 |\\n| 4 | 在检查 `n <= 0 \\\\|\\\\| p == NULL` 前先读 `*p` | `n = 0` 且传入 `NULL` 时触发崩溃 | 入口处先拦截空长度与空指针 |\\n| 5 | 循环条件写成 `i <= n` 或从 `i = 1` 起跳 | 越界读写或漏掉首元素 | 合法范围严格为 `for (int i = 0; i < n; i++)` |\\n\\n---"}]},{"title":"6. 独立自测题","blocks":[{"code":false,"text":"### 题目 1：辨析地址与解引用\\n阅读下方代码，最终输出什么？"},{"code":true,"text":"int val = 10;\\nint *p = &val;\\n*p = 25;\\nprintf(\\"%d\\\\n\\", val);"},{"code":false,"text":"- A. `10`\\n- B. `25`\\n- C. 变量 `val` 的地址\\n- D. 编译报错\\n\\n### 题目 2：局部指针重定向陷阱\\n若函数定义为 `void tweak(int *p) { int k = 99; p = &k; }`，在 `main` 中执行 `int m = 5; tweak(&m);`，此时 `m` 的值是多少？\\n- A. `99`\\n- B. `5`\\n- C. `0`\\n- D. 随机值\\n\\n### 题目 3：值复制过程判断\\n设地址 `A` 存 `3`、地址 `B` 存 `8`，执行完 `int tmp = *a; *a = *b;` 这两步（尚未执行第三步 `*b = tmp;`）时，地址 `A`、地址 `B` 与 `tmp` 里的值分别是多少？\\n\\n### 题目 4：空指针边界\\n对接口 `int inspect(const int *p, int n)`，当调用方传入 `inspect(NULL, 0)` 时，为什么把首行写成 `int ans = *p;` 是致命错误？应如何改写？\\n\\n### 题目 5：指针偏移计算\\n若 `arr` 存放 `{6, -2, 9, 4}` 且 `const int *p = arr;`，表达式 `*(p + 2)` 与 `*p + 2` 分别等于多少？\\n\\n---\\n\\n### 自测题参考解析\\n\\n1. **B（`25`）**：`p` 保存 `val` 的地址，`*p = 25` 直接改写 `val` 本身。\\n2. **B（`5`）**：`p = &k` 只改变了形参指针 `p` 自身保存的地址，未通过 `*p` 写入 `m`。\\n3. **解析**：`A` 为 `8`，`B` 仍为 `8`（赋值是复制而非取空），`tmp` 为 `3`。\\n4. **解析**：`p` 为 `NULL` 时任何解引用 `*p` 都会触发非法内存访问（段错误）。应在函数开头先判断 `if (p == NULL || n <= 0) return 0;`。\\n5. **解析**：`*(p + 2)` 读取下标 2 的元素，结果为 `9`；`*p + 2` 先解引用首元素 `6` 再加 `2`，结果为 `8`。"}]}]},{"id":"c.structs","title":"结构体","group":"舰队港口","routes":"E","prerequisites":["c.pointers"],"practice":["E-A7-01","E-A7-02","E-A7-03"],"summary":"结构体（struct）把描述同一对象的多个相关字段封装为一个整体。使用点运算符（.）读写成员，用定长结构体数组管理多条记录，排序时使用整结构体临时变量同步交换并严格分层比较双关键字。","syntax":"struct Crew {\\n    int id;\\n    int energy;\\n};\\nstruct Crew fleet[105];\\n/* 访问 fleet[i].id 与 fleet[i].energy */","example":"struct Crew c = {12, 8};\\nprintf(\\"%d %d\\\\n\\", c.id, c.energy);","mistake":"结构体右花括号后漏写分号；用两个平行数组替代结构体；筛选时把 >= 5 误写为 > 5；双关键字条件漏写主关键字相等前提；排序时只交换了单个成员导致字段错位；使用 VLA。","boundary":"n == 1、全匹配、无匹配（输出 NO）、临界值 energy == 5、全同分与逆序；C11 规范使用定长容量（如 105），禁用 VLA。","question":"按 energy 降序、同 energy 时按 id 升序排列两条记录 A 和 B 时，下列哪条判断正确表达了“B 应排在 A 之前”？","options":["B.energy > A.energy || B.id < A.id","B.energy > A.energy || (B.energy == A.energy && B.id < A.id)","B.energy >= A.energy && B.id < A.id"],"answer":1,"explanation":"只有在主关键字 energy 完全相等时，才启用次关键字 id 升序比较；否则低能量记录可能被误排到高能量之前。","open":true,"version":1,"chapters":[{"title":"1. 为什么需要结构体（`struct`）？","blocks":[{"code":false,"text":"如果港务局只需要记录 100 个货箱的重量，用一个 `int weight[100]` 就够了。但现实中的工程对象往往**同时带有多个紧密关联的属性**：比如一个货运箱既有**箱号 `code`**，又有**载重 `weight`**，还可能有**优先级 `tier`**。\\n\\n如果用多个平行数组（`int codes[100]; int weights[100];`）分开存，一旦排序或交换时漏换了一个数组，箱号和载重就会彻底错位！\\n\\n**结构体（`struct`）**就是把同一对象的多个字段**焊进同一个整体容器**："},{"code":true,"text":"struct Cargo {\\n    int code;\\n    int weight;\\n}; /* 切记：右花括号末尾必须有分号！ */"},{"code":false,"text":"---"}]},{"title":"2. 结构体变量声明与成员访问（`.` 运算符）","blocks":[{"code":false,"text":"定义好类型后，就可以声明该类型的变量，并用点运算符 `.` 读写它的每一个成员：\\n\\n### 独立教学示例：货运箱入库登记"},{"code":true,"text":"#include <stdio.h>\\n\\nstruct Cargo {\\n    int code;\\n    int weight;\\n};\\n\\nint main(void) {\\n    struct Cargo box;\\n    /* 点运算符 . 优先级高于 &，因此 &box.code 取的是成员 code 的地址 */\\n    if (scanf(\\"%d %d\\", &box.code, &box.weight) == 2) {\\n        printf(\\"Cargo #%d -> %d kg\\\\n\\", box.code, box.weight);\\n    }\\n    return 0;\\n}"},{"code":false,"text":"> **提示**：结构体整体支持直接赋值！若有两个同类型变量 `struct Cargo a, b;`，写 `a = b;` 会把 `b` 里的所有成员一次性完整复制给 `a`。\\n\\n---"}]},{"title":"3. 结构体数组与保序筛选","blocks":[{"code":false,"text":"当需要管理多条同构记录时，把结构体放进**定长数组**（避免 VLA）："},{"code":true,"text":"#define MAX_CARGO 105\\nstruct Cargo dock[MAX_CARGO];"},{"code":false,"text":"访问第 `i` 个元素的成员写作 `dock[i].code`、`dock[i].weight`。\\n\\n### 独立教学示例：按原序筛选超重货箱（含空结果 `NONE` 与空格控制）"},{"code":true,"text":"#include <stdio.h>\\n\\n#define MAX_CARGO 105\\n\\nstruct Cargo {\\n    int code;\\n    int weight;\\n};\\n\\nint main(void) {\\n    struct Cargo dock[MAX_CARGO] = {\\n        {101, 40}, {102, 50}, {103, 15}, {104, 80}\\n    };\\n    int n = 4;\\n    int matched = 0;\\n\\n    for (int i = 0; i < n; i++) {\\n        /* 注意临界条件：>= 50 包含恰好等于 50 的货箱 */\\n        if (dock[i].weight >= 50) {\\n            if (matched > 0) {\\n                putchar(\' \'); /* 仅在非首个结果前输出空格，杜绝尾随空格 */\\n            }\\n            printf(\\"%d\\", dock[i].code);\\n            matched++;\\n        }\\n    }\\n\\n    if (matched == 0) {\\n        printf(\\"NONE\\");\\n    }\\n    putchar(\'\\\\n\');\\n    return 0;\\n}"},{"code":false,"text":"**输出**：`102 104`（严格保持输入顺序，临界 `50` 正常入选，零匹配时稳定输出兜底标记）。\\n\\n---"}]},{"title":"4. 结构体整对象交换与双关键字排序","blocks":[{"code":false,"text":"对结构体数组排序时，务必守住两条铁律：\\n\\n1. **整结构体整体交换**：永远用 `struct Cargo tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;`，绝不手工拆开分别交换 `code` 和 `weight`，防止字段分离错位。\\n2. **双关键字必须严格分层**：\\n   - 先比较**第一关键字**（主优先级）；\\n   - **只有当第一关键字完全相等时**，才比较**第二关键字**（平局决胜规则）。\\n\\n### 独立教学示例：航标灯按“亮度降序，同亮度编号升序”排序"},{"code":true,"text":"#include <stdio.h>\\n\\n#define MAX_BEACONS 105\\n\\nstruct Beacon {\\n    int serial;\\n    int lumen;\\n};\\n\\n/* 返回 1 表示 b 应排在 a 之前 */\\nint should_precede(struct Beacon a, struct Beacon b) {\\n    if (b.lumen != a.lumen) {\\n        return b.lumen > a.lumen;   /* 第一关键字：亮度降序 */\\n    }\\n    return b.serial < a.serial;     /* 第二关键字：同亮度编号升序 */\\n}\\n\\nvoid sort_beacons(struct Beacon list[], int n) {\\n    for (int i = 0; i < n - 1; i++) {\\n        int best = i;\\n        for (int j = i + 1; j < n; j++) {\\n            if (should_precede(list[best], list[j])) {\\n                best = j;\\n            }\\n        }\\n        if (best != i) {\\n            struct Beacon tmp = list[i]; /* 整结构体交换 */\\n            list[i] = list[best];\\n            list[best] = tmp;\\n        }\\n    }\\n}"},{"code":false,"text":"> **说明**：只要双关键字比较规则准确且每次移动整个结构体，无论选择排序、冒泡排序、插入排序还是 `<stdlib.h>` 中的 `qsort`，都可以得到完全一致的正确排序结果。\\n\\n---"}]},{"title":"5. 常见错误排查表","blocks":[{"code":false,"text":"| 序号 | 典型错误 | 常见后果 | 排错要点 |\\n| :--- | :--- | :--- | :--- |\\n| 1 | 结构体右花括号后漏写 `;` | `main` 开头出现莫名其妙的语法错误 | 养成写完 `struct Name { ... };` 立刻补分号的习惯 |\\n| 2 | 临界条件把 `>=` 写成 `>` | 恰好等于阈值的记录被漏筛 | 逐字核对“大于等于（不低于）”与“严格大于” |\\n| 3 | 无匹配时什么都不输出或漏掉换行 | 空结果边界用例不通过 | 用 `matched == 0` 专门输出兜底文本 |\\n| 4 | 双关键字条件漏写“主关键字相等”前提 | 主关键字不同的两条记录被次关键字错误翻盘 | 用 `if (a.k1 != b.k1)` 提前分流最不容易写错 |\\n| 5 | 交换时只交换了单个成员 | `id` 与对应数值错位（张冠李戴） | 永远使用同类型结构体临时变量整体交换 |\\n| 6 | 使用 `struct T arr[n];` 变长数组（VLA） | 不符合项目 C11 定长安全规范 | 依据登记容量上限使用定长数组（如 `[105]`） |\\n\\n---"}]},{"title":"6. 独立自测题","blocks":[{"code":false,"text":"### 题目 1：结构体语法细节\\n以下哪段结构体定义能通过 C11 严格编译？\\n- A. `struct Valve { int id; int psi; }`（末尾无分号）\\n- B. `struct Valve { int id, int psi; };`\\n- C. `struct Valve { int id; int psi; };`\\n- D. `struct Valve ( int id; int psi; );`\\n\\n### 题目 2：结构体成员取地址\\n已知 `struct Cargo c;`，以下哪种写法可以正确读入 `c` 的 `weight` 成员？\\n- A. `scanf(\\"%d\\", c.weight);`\\n- B. `scanf(\\"%d\\", &c.weight);`\\n- C. `scanf(\\"%d\\", &c->weight);`\\n- D. `scanf(\\"%d\\", c.&weight);`\\n\\n### 题目 3：保序筛选空格问题\\n为什么在筛选并输出多个编号时，推荐使用“首个直接打印，后续先打印空格再打印编号”而不是“每个编号后面都跟一个空格”？\\n\\n### 题目 4：双关键字错写追踪\\n设有两条航标记录 `A = {serial: 5, lumen: 9}` 与 `B = {serial: 2, lumen: 4}`，要求按 `lumen` 降序、同 `lumen` 按 `serial` 升序。如果有人把“是否把 `B` 排在 `A` 前面”误写成："},{"code":true,"text":"if (B.lumen > A.lumen || B.serial < A.serial)"},{"code":false,"text":"该条件会对 `A` 和 `B` 给出什么结果？错在哪里？\\n\\n### 题目 5：单元素与全同分边界\\n对上面的 `sort_beacons(list, n)`，如果 `n == 1` 或所有航标 `lumen` 全部相等，排序过程会发生越界或死循环吗？最终顺序如何？\\n\\n---\\n\\n### 自测题参考解析\\n\\n1. **C**：成员间用分号分隔，花括号后必须带分号。\\n2. **B**：`c` 是结构体变量（非指针），用 `.` 访问成员，且 `.` 优先级高于 `&`。\\n3. **解析**：后者会在行末多出一个尾随空格，在严格比对输出的评测环境中容易引发格式差异；前置空格法（`if (matched > 0) putchar(\' \');`）可保证首尾干净。\\n4. **解析**：虽然 `B.lumen (4) > A.lumen (9)` 为假，但 `B.serial (2) < A.serial (5)` 为真，导致 `||` 整体为真，错误地把低亮度的 `B` 排到高亮度的 `A` 前面。必须限定只有在 `B.lumen == A.lumen` 时才比较 `serial`。\\n5. **解析**：当 `n == 1` 时外层循环 `i < 0` 直接不执行，安全返回；当所有 `lumen` 相等时，`should_precede` 退化为严格按 `serial` 升序排列，绝无越界或死循环。"}]}]},{"id":"c.files","title":"文件","group":"档案中心","routes":"E","prerequisites":["c.structs"],"practice":["E-A8-01","E-A8-02","E-A8-03"],"summary":"文件读写让程序从标准输入/输出扩展到隔离任务目录内的持久化档案。核心节奏是“开、判、用、关”：用 fopen 按 \\"r\\" 或 \\"w\\" 打开文件，立刻检查返回的 FILE* 是否为 NULL，通过 fscanf/fprintf 读写数据，最后调用 fclose 落盘并释放句柄。","syntax":"FILE *fp = fopen(\\"demo.txt\\", \\"r\\");\\nif (fp == NULL) { /* 缺文件安全处理 */ return 0; }\\n/* fscanf(fp, ...) 或 fprintf(out, ...) */\\nfclose(fp);","example":"独立示例：读取只读档案 log.txt 中的单个正整数并写入双倍结果到 out.txt：\\nFILE *in = fopen(\\"log.txt\\", \\"r\\");\\nif (in == NULL) { puts(\\"MISSING\\"); return 0; }\\nint val = 0;\\nif (fscanf(in, \\"%d\\", &val) == 1) {\\n    FILE *out = fopen(\\"out.txt\\", \\"w\\");\\n    if (out != NULL) { fprintf(out, \\"%d\\\\n\\", val * 2); fclose(out); }\\n}\\nfclose(in);","mistake":"未判空就直接 fscanf 导致崩溃；需要读 input.txt 却误用 scanf；需要写 result.txt 却只用 printf 打印到屏幕；缺文件时先创建了空 result.txt；写入后漏掉换行符或忘记 fclose 导致缓冲区未落盘。","boundary":"仅访问当前隔离任务目录内的相对文件名（如 \\"input.txt\\"、\\"result.txt\\"），禁止父目录遍历或宿主绝对路径；重点核验文件不存在、n=0、全负数、末尾换行及重复运行时文件截断覆盖。","question":"以只读模式调用 fopen(\\"input.txt\\", \\"r\\") 且隔离任务目录中没有该文件时，fopen 会返回什么？下一步最安全的做法是？","options":["自动新建一个空文件，随后直接调用 fscanf","返回 NULL；应先判空按契约输出提示并安全结束，不解引用该指针","直接把标准输入 stdin 当作文件继续读取"],"answer":1,"explanation":"只读模式 \\"r\\" 在文件不存在时返回 NULL，绝不能交给 fscanf 或 fclose；先判空并按题目要求处理是文件编程的第一道安全防线。","open":true,"version":1},{"id":"c.project","title":"综合项目","group":"工程中心","routes":"E","prerequisites":["c.files"],"practice":["E-A9-01","E-A9-02","E-A9-03"],"summary":"综合项目要求把多指标数组统计、非负整数二维矩阵按行聚合、以及开放式命令行状态机（状态变更与契约输出严格分离）组合成可测试、可维护的完整 C 程序。终章为开放项目，不限制 40 行代码，允许不同正确实现。","syntax":"char cmd[16];\\nwhile (scanf(\\"%15s\\", cmd) == 1) {\\n    if (strcmp(cmd, \\"END\\") == 0) break;\\n    /* 按命令契约分派状态更新或输出 */\\n}","example":"独立示例：双态开关计数器（ON 静默加一、SHOW 输出当前计数、STOP 结束）：\\nint active = 0;\\nchar op[16];\\nwhile (scanf(\\"%15s\\", op) == 1 && strcmp(op, \\"STOP\\") != 0) {\\n    if (strcmp(op, \\"ON\\") == 0) active++;\\n    else if (strcmp(op, \\"SHOW\\") == 0) printf(\\"%d\\\\n\\", active);\\n}","mistake":"平局选最早误用 >= 覆盖最早下标/行号；嵌套循环切换新行未清零 rowSum；对非负全 0 矩阵未保持输出 0 0；在静默命令（ADD 或成功 TAKE）额外打印 OK/提示语；把库存恰好归零（stock[k] == v）误判为库存不足。","boundary":"重点核对：n=1、平局并列、全 0 矩阵（输出 0 0）、r,c≤100（已登记上限）、首条命令即 END、仅含静默指令的合法空标准输出，以及库存不足输出 NO 后原库存保持不变。","question":"在 E-A9-03 资源库存管理器中，若输入仅有 ADD 0 5、TAKE 0 5、END，且当前库存恰好扣至 0，程序的标准输出应当是什么？","options":["输出一行 NO","输出一行 OK 和一行 0","标准输出完全为空（合法空输出）"],"answer":2,"explanation":"ADD 与库存充足的 TAKE（含 stock[k] == v 刚好取空）均不产生任何输出，END 仅结束处理，因此标准输出完全为空是唯一符合契约的结果。","open":true,"version":1},{"id":"array.dedup","title":"按首次出现去重","group":"数组工坊","routes":"E","prerequisites":["array.index","c.loops"],"practice":["E-A1-02"],"summary":"外层选择当前项，内层检查之前的项。只有第一次遇到的值会留下。","syntax":"for (int j = 0; j < i; ++j)","example":"访客记录 A、B、A、C。第二个 A 是重复记录，保留 A、B、C。","mistake":"先排序会改变首次出现的顺序。","boundary":"相等的值可以隔得很远，负数也可重复。","question":"访客记录 B、A、B，保留什么顺序？","options":["A、B","B、A","B、B"],"answer":1,"explanation":"先到的是 B，再到的是 A。最后一个 B 已经登记。","open":true,"version":1},{"id":"array.increasing","title":"最长递增区间","group":"数组工坊","routes":"E","prerequisites":["array.index"],"practice":["E-A1-03"],"summary":"连续区间中的下标必须相邻。比较相邻读数，就能判断当前段是否继续。","syntax":"if (a[i] > a[i - 1])","example":"气温 3、6、5、7 中有两个长度相同的递增段，先出现的是 3、6。","mistake":"增加条件用 >，等于时重开一段。","boundary":"只有一个元素时，段长为 1。","question":"读数 2、2、3 的最长递增段是什么？","options":["2、2、3","后两个","只有最后一个"],"answer":1,"explanation":"重复会断开第一段，后两个读数严格递增。","open":true,"version":1},{"id":"array.minimum","title":"最小值候选","group":"数组工坊","routes":"E","prerequisites":["array.initialization"],"practice":["E-A1-04"],"summary":"候选初值取自真实数据，再逐个比较。","syntax":"int candidate = readings[0];","example":"最低温度读数 7、6 中，首项 7 可当初值，随后替换为 6。","mistake":"初值 0 会让所有正数数据得出不存在的最小值。","boundary":"长度 1 时无需比较，首项直接作答。","question":"读数 4、8，候选从 0 开始会发生什么？","options":["正确输出 4","一直保留 0","保留 8"],"answer":1,"explanation":"两个值都比初值大。","open":true,"version":1},{"id":"array.signs","title":"互斥分类","group":"数组工坊","routes":"E","prerequisites":["array.count"],"practice":["E-A1-05"],"summary":"一项只更新一个计数。","syntax":"if (x > 0) { ... } else if (x == 0) { ... } else { ... }","example":"柜台把来客划分成预约、候补、取消三个状态。每条记录只进入一个统计。","mistake":"用了两条独立 if 又把 else 挂错位置，会重复计数。","boundary":"所有项同一类时，其余计数仍要为零。","question":"输入 -3、0、6，非负一共有几项？","options":["1","2","3"],"answer":1,"explanation":"0 和 6 都非负。","open":true,"version":1},{"id":"array.reset","title":"连续状态重置","group":"数组工坊","routes":"E","prerequisites":["array.index","c.conditions"],"practice":["E-A1-06"],"summary":"条件失效时重置当前状态，同时保留已经发现的最佳记录。","syntax":"current = 0;","example":"交通灯的连续绿灯计时遇红灯归零，此前最长值仍留在总表。","mistake":"归零当前状态时又清空了历史最佳值。","boundary":"最后一段要计入结果。","question":"阈值 3，读数 1、2、3、2。最长严格低于阈值的连续段长？","options":["1","2","4"],"answer":1,"explanation":"等于 3 会中断连续状态。","open":true,"version":1},{"id":"array.efficiency","title":"比较数组扫描次数","group":"数组工坊","routes":"E","prerequisites":["array.second_distinct"],"practice":["E-A1-07"],"summary":"先保证正确，再比较两种方案需要完整访问数组多少遍。","syntax":"for (int i = 0; i < n; ++i) { ... }","example":"一遍统计到货件数，再一遍统计缺件。只要两个指标独立，也可以在同一遍维护。","mistake":"用单次墙钟时间替代操作计数容易受到环境干扰。","boundary":"优化后的代码仍要回归全相等、负值等数据。","question":"同一数组分别读两遍和读一遍，哪个访问项数少？","options":["一遍","相同","两遍"],"answer":0,"explanation":"每次完整扫描都访问 n 个元素。","open":true,"version":1},{"id":"array.counterexample","title":"构造最小反例","group":"数组工坊","routes":"E","prerequisites":["array.second_distinct","array.boundaries"],"practice":["E-A1-08"],"summary":"反例需要让实际输出和规则期望产生差异。","syntax":"expected != actual","example":"某程序声称所有偶数都大于零。给它 0 就能推翻这条说法。","mistake":"只重复测试已经通过的公开样例可能无法暴露根因。","boundary":"能用更短输入复现的错误通常更容易定位。","question":"哪份证据能否定“数组一定严格递增”？","options":["1、2、3","5、5","一个元素"],"answer":1,"explanation":"相等的相邻元素打破严格递增。","open":true,"version":1},{"id":"array.energy_core","title":"并行维护数组状态","group":"数组工坊","routes":"E","prerequisites":["array.maximum","array.count","array.reset"],"practice":["E-A1-09"],"summary":"并行维护多个状态时，先写出各自的更新条件。","syntax":"if (a[i] == a[i - 1]) { ... }","example":"温度记录同时保存整天最高温出现次数和最长恒温时段。两项可能发生在不同时间。","mistake":"只数连续的最大值会漏掉其他位置的最大值。","boundary":"所有值相等时，峰值次数和最长相等段都等于 n。","question":"读数 4、1、4、4，峰值次数和最长相等段长？","options":["2 和 2","3 和 2","3 和 3"],"answer":1,"explanation":"4 一共三次，但连续出现最多两次。","open":true,"version":1}]'),rn=["independent","basic","guided"],mn=[0,1,2],P=n=>new TextEncoder().encode(n).length,Fn=8*1024*1024,Q=()=>({mode:"independent",source:null,origin:"system",backups:[],hints:0}),fn=n=>({speed:1,mode:"basic",commands:n?[]:["move"],drafts:{},notes:{},study:{},completions:{},buildings:{},counterexample:null,dataset:null}),xn=()=>({format:"c-genesis-w2b",version:2,players:{engineer:fn(!0),adventurer:fn(!1)}});function cn(n,e){e&&(n.backups=[e,...n.backups].slice(0,3))}const R=n=>typeof n=="string"&&P(n)<=64*1024,Xn=n=>typeof n=="string"&&P(n)<=12e3,Vn=n=>typeof n=="string"&&!!n.trim()&&P(n)<=1024,an=(n,e)=>ve.some(t=>t.id===e&&t.open&&t.routes.includes(n==="engineer"?"E":"K")),C=n=>!!n&&typeof n=="object"&&!Array.isArray(n),G=n=>typeof n=="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(n)&&Number.isFinite(Date.parse(n));function y(n){if(!n)throw new Error("网页备份格式或内容无效。")}function Yn(n){return y(C(n)&&rn.includes(n.mode)),y(n.origin==="system"||n.origin==="player"),y(n.source===null||R(n.source)),y(Array.isArray(n.backups)&&n.backups.length<=3&&n.backups.every(R)),y(Number.isInteger(n.hints)&&Number.isInteger(n.hints)&&Number(n.hints)>=0&&Number(n.hints)<=3),{mode:n.mode,source:n.source,origin:n.origin,backups:n.backups,hints:Number(n.hints)}}function Qn(n,e){const t=e==="engineer",i=fn(t);y(mn.includes(n.speed)&&rn.includes(n.mode)),i.speed=n.speed,i.mode=t?"basic":n.mode,y(Array.isArray(n.commands)&&(t?!n.commands.length:bn(n.commands))),i.commands=n.commands,y(C(n.notes)&&C(n.study));for(const[s,a]of Object.entries(n.notes))y(an(e,s)&&C(a)&&Xn(a.content)&&typeof a.favorite=="boolean"),i.notes[s]={content:a.content,favorite:a.favorite};for(const[s,a]of Object.entries(n.study))y(an(e,s)&&C(a)&&(a.state==="seen"||a.state==="practicing")&&G(a.at)),i.study[s]={state:a.state,at:a.at};return i}function Zn(n,e){return y(C(n)&&G(n.at)),n.archived===!0?(y(e===I&&n.at===sn.ledger[1].at&&n.sha256===null),{at:n.at,sha256:null,archived:!0}):(y(U(e)?n.sha256===null:typeof n.sha256=="string"&&/^[a-f0-9]{64}$/.test(n.sha256)),{at:n.at,sha256:n.sha256})}function ke(n){if(n===null)return null;y(C(n)&&typeof n.input=="string"&&P(n.input)<=1500&&Vn(n.explanation)&&R(n.actual)&&typeof n.expected=="string");const e=tn(n.input);return y(n.input===e.stdin&&n.expected===e.expected&&Nn(n.actual)!==Nn(n.expected)),{input:e.stdin,explanation:n.explanation,actual:n.actual,expected:e.expected}}function Sn(n,e){y(C(n));const t=Qn(n,e),i=e==="engineer";if(y(C(n.drafts)&&C(n.completions)&&C(n.buildings)),n.childCommands!==void 0){y(!i&&C(n.childCommands)),t.childCommands={};for(const[d,u]of Object.entries(n.childCommands))y(U(d)&&$(d,u)),t.childCommands[d]=u}for(const[d,u]of Object.entries(n.drafts))y(i&&W(d)),t.drafts[d]=Yn(u);for(const[d,u]of Object.entries(n.completions)){y(i?W(d):U(d));const c=d;t.completions[c]=Zn(u,c)}const s=Object.keys(t.completions);y(s.every(d=>J(d,s)));const a=new Set(s.map(d=>L.missions[d].blueprint).filter(Boolean));let l=s.reduce((d,u)=>d+L.missions[u].parts,0);for(const[d,u]of Object.entries(n.buildings)){y(Pn(d)&&a.has(d)&&C(u)&&G(u.at));const c=L.buildings[d];y(!("requiresLevels"in c)||c.requiresLevels.every(g=>s.includes(g))),l-=c.cost;const f=u.upgradedAt;f!==void 0&&(y(G(f)&&f>=u.at&&c.upgrade.available&&c.upgrade.requires&&s.includes(c.upgrade.requires)&&typeof c.upgrade.cost=="number"),l-=c.upgrade.cost),t.buildings[d]={at:u.at,...f?{upgradedAt:f}:{}}}return y(l>=0&&(i||n.counterexample===null&&n.dataset===null)),t.counterexample=ke(n.counterexample),y(!t.completions["E-A1-08"]||t.counterexample!==null),y(n.dataset===null||t.buildings["backup-generator"]?.upgradedAt&&typeof n.dataset=="string"&&P(n.dataset)<=1500),n.dataset!==null&&(hn(n.dataset),t.dataset=n.dataset),t}function Oe(n){const e=xn();for(const t of["engineer","adventurer"]){const i=n[t];y(C(i));const s=Qn(i,t),a=t==="engineer"?"E-A1-02":"K-01-01";if(t==="engineer"&&(s.drafts["E-A1-02"]=Yn(i),s.completions[I]={at:sn.ledger[1].at,sha256:null,archived:!0},s.buildings["backup-generator"]={at:sn.ledger[0].at}),i.completion!==null&&(s.completions[a]=Zn(i.completion,a)),i.builtAt!==null){const l=s.completions[a];y(G(i.builtAt)&&l&&i.builtAt>=l.at),s.buildings[t==="engineer"?"radar-station":"robot-station"]={at:i.builtAt}}e.players[t]=s}return e}function Tn(n){return y(C(n)&&C(n.players)),n.format==="c-genesis-w2a"&&n.version===1?Oe(n.players):(y(n.format==="c-genesis-w2b"&&n.version===2),{format:"c-genesis-w2b",version:2,players:{engineer:Sn(n.players.engineer,"engineer"),adventurer:Sn(n.players.adventurer,"adventurer")}})}function An(n="standard"){return n===!0?"experience":n===!1?"standard":n}function Ce(n="standard"){const e=An(n);return e==="review"?"c-genesis-review-unlock":e==="experience"?"c-genesis-w2b-experience":"c-genesis-w2a"}function Ne(n="standard"){const e=An(n),t=e!=="standard",i=Ce(e);let s;const a=()=>s??=new Promise((d,u)=>{const c=indexedDB.open(i,1);c.onupgradeneeded=()=>c.result.createObjectStore("archive"),c.onsuccess=()=>{c.result.onversionchange=()=>{c.result.close(),s=void 0},d(c.result)},c.onerror=()=>{s=void 0,u(c.error)}});async function l(d,u){const c=await a();return new Promise((f,g)=>{const w=c.transaction("archive","readwrite"),E=w.objectStore("archive");let v,k;function T(o,r=!1){try{v=u(o),(d||r)&&E.put(o,"campaign")}catch(m){k=m,w.abort()}}const j=E.get("campaign");j.onsuccess=()=>{if(j.result){T(j.result);return}if(t){T(xn());return}const o=E.get("profiles");o.onsuccess=()=>{try{T(o.result?Tn(o.result):xn(),!!o.result)}catch(r){k=r,w.abort()}}},w.oncomplete=()=>f(v),w.onabort=()=>g(k??w.error??new Error("网页存档操作中止。"))})}return{dbName:i,read:d=>l(!1,u=>u.players[d]),change:(d,u)=>l(!0,c=>u(c.players[d])),revision:()=>l(!1,d=>d.revision),settle:(d,u,c)=>l(!0,f=>f.revision===u?c(f.players[d]):void 0),exportBackup:()=>l(!1,({format:d,version:u,players:c})=>JSON.stringify({format:d,version:u,players:c},null,2)),restoreBackup:d=>{if(P(d)>Fn)throw new Error("网页备份文件过大。");const u=Tn(JSON.parse(d));return l(!0,c=>{c.players=u.players,c.revision=crypto.randomUUID()})}}}const M={adventurer:{id:"adventurer",route:"K",name:"冒险家"},engineer:{id:"engineer",route:"E",name:"专属工程师"}};function V(n,e,t){const i=W(t)?e.drafts[t]??Q():Q(),s=n==="adventurer"&&U(t)?t===Y?e.commands:e.childCommands?.[t]??te(t):e.commands;return{...M[n],speed:e.speed,programMode:n==="engineer"?i.mode:e.mode,commands:s,draft:i.source,draftOrigin:i.origin,hasDraftBackup:i.backups.length>0,hints:i.hints,completed:!!e.completions[t]}}function gn(n,e){const t=e.reduce((i,s)=>({xp:i.xp+s.xp,parts:i.parts+s.parts}),{xp:0,parts:0});return{...ge(t.xp,M[n].route),parts:t.parts}}function K(n,e){const t=[],i=[],s=[],a=[],l=new Set,d=new Set,u={};if(e.completions[I]?.archived)for(const c of sn.evidence.filter(f=>f.kind==="self_reported"))u[c.id]="seen",i.push(c);for(const[c,f]of Object.entries(e.completions)){const g=L.missions[c],{at:w,sha256:E,archived:v}=f;a.push(c),g.blueprint&&l.add(g.blueprint),g.achievement&&d.add(g.achievement),t.push({eventKey:"mission:"+c,kind:"mission",xp:g.xp,parts:g.parts,at:w});for(const k of g.verifiedSkills)u[k]="verified",i.push({id:k,at:w,kind:v?"archived_baseline":E?"browser_wasm":"browser_commands",event:v?"baseline:"+c:E?"wasm-local:"+E:"browser-commands:"+c})}for(const[c,f]of Object.entries(e.buildings)){const g=L.buildings[c];s.push({id:c,level:f.upgradedAt?2:1,slot:g.slot}),t.push({eventKey:"build:"+c,kind:"build",xp:0,parts:-g.cost,at:f.at}),f.upgradedAt&&g.upgrade.cost!==null&&t.push({eventKey:"upgrade:"+c,kind:"upgrade",xp:0,parts:-g.upgrade.cost,at:f.upgradedAt})}for(const[c,f]of Object.entries(e.study)){(!u[c]||u[c]==="seen"&&f.state==="practicing")&&(u[c]=f.state);const g=f.state==="seen"?"read":"practice";i.push({id:c,event:g+":"+c,at:f.at,kind:g})}return t.sort((c,f)=>f.at.localeCompare(c.at)),i.sort((c,f)=>f.at.localeCompare(c.at)),{...gn(n,t),ledger:t,missions:a,blueprints:[...l],buildings:s,achievements:[...d],skills:u,evidence:i,dataset:e.dataset,notes:e.notes}}function Kn(n,e,t,i){const s=K(n,e),a=!e.completions[t];a&&(e.completions[t]={at:new Date().toISOString(),sha256:i});const l=K(n,e),d=L.missions[t],u=W(d.next)||U(d.next);return{game:l,settlement:{awarded:a,levelId:t,xp:a?d.xp:0,parts:a?d.parts:0,before:gn(n,s.ledger),after:gn(n,l.ledger),blueprint:a?d.blueprint:null,achievement:a?d.achievement:null,skills:a?d.verifiedSkills:[],next:d.next,nextUnlocked:u&&J(d.next,l.missions)}}}const De="/",ln=new TextDecoder("utf-8"),Se={"wall-time-limit":"timeout","instruction-limit":"timeout","logical-time-limit":"timeout","memory-limit":"memory_limit","output-limit":"output_limit","filesystem-limit":"output_limit"};function Bn(n){return String(n??"").replace(/\r\n/g,`
`)}function dn(n){return String(n??"").match(/[^\x09-\x0d\x20]+/g)?.join(" ")??""}function q(n){const e=String(n??"").trim();if(!e||e.includes("\0")||e.includes("\\")||/^[A-Za-z]:/.test(e))throw new Error(`Invalid virtual file path: ${n}`);const t=e.replace(/^\/+/,"");if(!t||t.endsWith("/"))throw new Error(`Invalid virtual file path: ${n}`);const i=t.split("/");if(i.some(s=>!s||s==="."||s===".."))throw new Error(`Unsafe virtual file path: ${n}`);return"/"+i.join("/")}function Te(n){if(!n||typeof n!="object")return;const e=Object.entries(n);if(e.length===0)return;const t={};for(const[i,s]of e)t[q(i)]=s;return t}function Ke(n){if(!n||typeof n!="object")return;const e=Te(n.files),t=new Set;if(Array.isArray(n.outputPaths))for(const a of n.outputPaths)t.add(q(a));if(n.expectedFiles&&typeof n.expectedFiles=="object")for(const a of Object.keys(n.expectedFiles))t.add(q(a));if(Array.isArray(n.forbiddenFiles))for(const a of n.forbiddenFiles)t.add(q(a));const i=t.size>0?[...t]:void 0;if(!e&&!i)return;const s={cwd:De};return e&&(s.files=e),i&&(s.outputPaths=i),s}function Be(n){const e={};if(!n||typeof n!="object")return e;for(const[t,i]of Object.entries(n)){const s=q(t);typeof i=="string"?e[s]=i:i instanceof Uint8Array?e[s]=ln.decode(i):ArrayBuffer.isView(i)?e[s]=ln.decode(new Uint8Array(i.buffer,i.byteOffset,i.byteLength)):Array.isArray(i)&&(e[s]=ln.decode(Uint8Array.from(i)))}return e}function Le(n,e){const t=dn(n),i=dn(e);return i!==""?t===""?{ok:!1,status:"no_output",reason:"missing_stdout"}:t!==i?{ok:!1,status:"wrong_answer",reason:"stdout_mismatch"}:{ok:!0,status:"passed",reason:"ok"}:t!==""?{ok:!1,status:"wrong_answer",reason:"unexpected_stdout"}:{ok:!0,status:"passed",reason:"ok"}}function je(n,e){const t=e?.expectedFiles&&typeof e.expectedFiles=="object"?e.expectedFiles:{},i=new Set,s=!!e?.requireTrailingNewline;for(const[l,d]of Object.entries(t)){const u=q(l);if(i.add(u),!Object.prototype.hasOwnProperty.call(n,u))return{ok:!1,status:"no_output",reason:"missing_file",path:u};const c=Bn(n[u]),f=Bn(d),g=dn(c),w=dn(f);if(w!==""&&g==="")return{ok:!1,status:"no_output",reason:"empty_file",path:u};if(g!==w)return{ok:!1,status:"wrong_answer",reason:"file_content_mismatch",path:u};if(s&&f.endsWith(`
`)&&!c.endsWith(`
`))return{ok:!1,status:"wrong_answer",reason:"missing_trailing_newline",path:u}}const a=new Set;if(Array.isArray(e?.forbiddenFiles))for(const l of e.forbiddenFiles)a.add(q(l));if(Array.isArray(e?.outputPaths))for(const l of e.outputPaths){const d=q(l);i.has(d)||a.add(d)}for(const l of a)if(Object.prototype.hasOwnProperty.call(n,l))return{ok:!1,status:"wrong_answer",reason:"forbidden_file_created",path:l};return{ok:!0,status:"passed",reason:"ok"}}function qe(n,e){const t=Be(e?.files),i=Se[e?.termination];if(i)return{status:i,stage:"run",reason:e.termination,files:t};if(e?.termination!=="exited"||e?.code!==0)return{status:"runtime_error",stage:"run",reason:"runtime_error",files:t};const s=Le(e.stdout,n?.expected??"");if(!s.ok)return{status:s.status,stage:s.status==="wrong_answer"?"compare":"run",reason:s.reason,files:t};const a=je(t,n);return a.ok?{status:"passed",stage:"compare",reason:"ok",files:t}:{status:a.status,stage:a.status==="wrong_answer"?"compare":"run",reason:a.reason,path:a.path,files:t}}const Re=3e4;async function Ie(){const n=new URL("./web-engine.js",document.baseURI).href,{createRadarRuntime:e}=await import(n);return e()}async function ze(n,e,t){const i=Ke(t);return i?n.run(e,t.stdin,i):n.run(e,t.stdin)}function Me(n,e){return qe(n,e)}function Ue(n,e,t){return{id:n.id,status:t.status,stdout:e.stdout,stderr:e.stderr,expected:n.expected,elapsedMs:e.durationMs,exitCode:e.code}}function Pe(n={}){const e=n.loadRuntime??Ie;let t,i=Promise.resolve(),s;function a(){typeof window<"u"&&window.clearTimeout(s);const d=t;t=void 0,d&&(i=d.then(u=>{u.dispose()}).catch(()=>{}))}typeof window<"u"&&window.addEventListener("pagehide",a);async function l(d,u,c,f,g){const w={source:"browser_wasm",stage:"prepare",mode:u,status:"unavailable",total:c.length,passed:0};if(typeof window<"u"&&!window.crossOriginIsolated)return{...w,message:"网页托管需要启用跨源隔离响应头。"};typeof window<"u"&&window.clearTimeout(s),t??=i.then(()=>e());const E=t,v=()=>({...w,status:"cancelled"});try{const k=await E;if(t!==E)return v();const T=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(d));if(w.sourceSha256=Array.from(new Uint8Array(T),b=>b.toString(16).padStart(2,"0")).join(""),t!==E)return v();f("compile"),w.stage="compile";const j=performance.now(),o=zn(g),r=he(g),m=o?crypto.randomUUID():"",x=k,p=g?we(g,d,m):void 0,h=r==="sum_ptr"?p?.["player.c"]:r?d:void 0,A=p?await x.compileProject(p,h,r):await k.compile(d);if(w.compileMs=Math.round(performance.now()-j),t!==E)return v();if(!A.success||!A.artifact){if(g)return{...w,status:"compile_error",diagnostics:A.diagnostics?.filter(_=>_.file===(o?"player.c":"main.c")).map(_=>_.message).join(`
`).slice(0,2048)||"请核对函数定义、签名和入口约定。"};const b=A.diagnostics?.map(_=>"main.c:"+(_.line??1)+":"+(_.column??1)+": "+_.message).join(`
`);return{...w,status:"compile_error",diagnostics:(b||A.stderr)?.slice(0,65536)}}if(r){const b="structure"in A?A.structure:void 0;if(b!=="accepted")return{...w,stage:"compare",status:b==="rejected"?"wrong_answer":"unavailable",message:r==="module"?b==="rejected"?"两个模块的返回值须分别用于和与最大值输出。":"本次未判定，未结算。本关无法核验运行时按条件选择函数等复杂写法。请在 main 中直接调用 sum_array 和 max_array，用两个 int 变量接收返回值，再用 printf 依次输出。":r==="sum_ptr"?b==="rejected"?"检测到在空指针或 n <= 0 校验前直接解引用指针 p，请先完成安全判空/长度判断再读取元素。":"本次未判定，未结算。无法核验 sum_ptr 的空指针安全守卫，请先检查 n <= 0 或 p == NULL 再访问数组元素。":r==="struct_crew_array"?b==="rejected"?"请按课程契约定义 struct Crew（含 int id 与 int energy），并使用结构体数组存储与访问两个成员。":"本次未判定，未结算。无法确认结构体数组定义与成员访问，请直接声明 struct Crew 数组并访问 id 与 energy。":b==="rejected"?"请按课程契约定义 struct Crew（含 int id 与 int energy），并通过结构体变量访问 id 与 energy 成员。":"本次未判定，未结算。无法确认 struct Crew 的定义与成员访问，请检查结构体声明与点运算符读写。"}}f("run"),w.stage="run";for(const[b,_]of c.entries()){const O=await ze(k,A.artifact,_);if(t!==E)return v();const B=o?Ae(O.stdout,m):void 0,D=B?{...O,stdout:B.output}:O;let N=Me(_,D);B&&(O.termination==="exited"&&O.code===3?N={...N,status:"wrong_answer",stage:"compare",reason:"driver_exit_3"}:O.termination==="exited"&&O.code===0&&!B.completed&&(N={...N,status:"wrong_answer",stage:"compare",reason:"driver_incomplete"}));const F=b===0?"public":"hidden";if(n.onCaseDiagnostic?.({index:b,caseId:_.id,caseScope:F,status:N.status,reason:N.reason}),b===0&&(w.visible=Ue(_,D,N),Number.isFinite(O.metrics?.cost)&&(w.wasmCost=O.metrics?.cost??void 0)),_.id==="player-replay"&&(w.counterexampleReplayed=N.status==="passed"),N.status!=="passed")return{...w,...g&&b>0?{visible:void 0}:{},status:N.status,stage:N.stage,caseScope:F};w.passed=b+1}return f("compare"),{...w,status:"passed",stage:"compare"}}catch(k){if(t!==E)return v();const T=k instanceof Error?k.message:String(k);return a(),w.stage==="compile"&&/time.?out|timed out/i.test(T)?{...w,status:"compile_timeout",message:"本地编译超过时间限制。"}:{...w,status:w.stage==="prepare"?"unavailable":"engine_error",message:w.stage==="prepare"?"本地编译组件载入失败。请检查静态资源后重试。":"本地编译引擎中断，可再次尝试。"}}finally{t===E&&typeof window<"u"&&(s=window.setTimeout(a,Re))}}return{judge:l,release:a}}const Ln=async()=>{throw new Error("此功能使用桌面判题器。网页版请运行自己的 C 程序。")},un=(n,e)=>J(n,Object.keys(e.completions));function Fe(n){const e=new URLSearchParams(n),t=(e.get("review")??e.get("unlockAll")??"").toLowerCase();return t==="1"||t==="true"?"review":e.get("experience")==="1"?"experience":"standard"}function Xe(n="standard"){const e=An(n),t=e==="experience",i=e==="review",s=t||i,a=Ne(e),l=Pe();let d,u;function c(){u&&(u.cancelled=!0),l.release()}function f(o,r){if(o!==d||r&&r!==d)throw new Error("只能操作当前档案。");return d}function g(o,r=I){if(f(o,"engineer"),!W(r))throw new Error("该任务暂未开放。");return r}function w(o,r=Y){if(f(o,"adventurer"),!U(r))throw new Error("该任务暂未开放。");return r}function E(o,r){if(!s&&!un(o,r))throw new Error("请完成任务前置关卡。")}async function v(o){if(u)throw new Error("判题正在进行。");const r={stage:"prepare",cancelled:!1};u=r;try{return await o(r)}finally{u===r&&(u=void 0)}}const k=o=>o.cancelled||d!=="engineer";function T(o){if(o==="adventurer"||o==="engineer")return o;throw new Error("档案不存在。")}async function j(o){const r=await a.read(o),m=K(o,r),x=o==="engineer"?On(m.missions):Cn(m.missions),p=V(o,r,x),h=Object.values(r.childCommands??{}).some(_=>Array.isArray(_)&&_.length>0),A=o==="engineer"?p.draft!==null||!!p.hasDraftBackup:r.commands.length!==1||h,b=Object.values(r.drafts).some(_=>_.source!==null||_.backups.length>0||_.hints>0);return{...M[o],mission:x,hasDraft:A,speed:p.speed,level:m.level,completed:m.missions.length,completedMissions:[...m.missions],started:m.missions.length>0||A||b||!!r.counterexample||Object.keys(r.study).length>0||Object.keys(r.notes).length>0}}return{browser:{engineeringEntry:I,experience:t,review:i,dbName:a.dbName,backupMaxBytes:Fn,releaseEngine:c,courseLevels:[...Un,...Mn],async openingProfiles(){return Promise.all([j("adventurer"),j("engineer")])},async setOpeningSpeed(o,r){const m=T(o);if(!mn.includes(r))throw new Error("动画速度无效。");await a.change(m,x=>{x.speed=r})},async exportBackup(){if(s)throw new Error(i?"全关卡检视模式使用独立存档，不影响正式存档。":"独立体验档无需导出。");return a.exportBackup()},async restoreBackup(o){if(s)throw new Error("请从正式网页档案入口恢复备份。");c(),await a.restoreBackup(o),d=void 0},async replayCounterexample(o,r,m){const x=g(o,z);if(!R(r)||!r.trim())throw new Error("请先编写可运行的维修程序。");return v(async p=>{const h=await a.revision(),A=await a.read("engineer");if(E(x,A),!A.counterexample||A.counterexample.input!==m)throw new Error("封存反例已更新，请重新载入。");const b=await l.judge(r,"sample",[tn(A.counterexample.input)],O=>{p.stage=O}),_=await a.read("engineer");return k(p)||h!==await a.revision()||_.counterexample?.input!==m?{...b,status:"cancelled"}:b})},async compareEnergy(o,r){const m=g(o,"E-A1-07");if(!R(r)||!r.trim())throw new Error("先在当前工位输入可运行的 C 程序。");return v(async x=>{const p=await a.read("engineer");E(m,p);const h=p.drafts[I]?.source;if(!h?.trim())throw new Error("当前档案没有可运行的首关草稿。");const A=Dn(m).slice(0,1),b=O=>{x.stage=O},_=await l.judge(h,"sample",A,b);if(k(x))throw new Error("本次对照已取消。");return{baseline:_,current:await l.judge(r,"sample",A,b)}})}},profiles:async()=>Object.values(M),async selectProfile(o){const r=T(o);if(d&&d!==r&&!window.confirm("切换到"+M[r].name+"？"))return null;d!==r&&c();const m=await a.read(r);d=r;const x=K(r,m),p=r==="engineer"?On(x.missions):Cn(x.missions);return{profile:V(r,m,p),game:x,engineeringLevel:r==="engineer"?p:void 0,childLevel:r==="adventurer"?p:void 0}},async engineeringProfile(o,r){const m=g(o,r),x=await a.read("engineer");return E(m,x),V("engineer",x,m)},async childProfile(o,r){const m=w(o,r),x=await a.read("adventurer");return E(m,x),V("adventurer",x,m)},async game(o){const r=f(o);return K(r,await a.read(r))},async save(o,r,m){const x=f(o),p=x==="engineer"?g(o,m):void 0,h=x==="adventurer"?w(o,m):void 0;await a.change(x,A=>{p&&E(p,A),h&&h!==Y&&E(h,A);for(const b of Object.keys(r))if(b==="speed"&&r.speed!==void 0&&mn.includes(r.speed))A.speed=r.speed;else if(b==="programMode"&&x==="adventurer"&&r.programMode&&rn.includes(r.programMode))A.mode=r.programMode;else if(b==="commands"&&h&&r.commands&&$(h,r.commands))h===Y?A.commands=r.commands:(A.childCommands??={})[h]=r.commands;else if(b==="draft"&&p&&R(r.draft)){const _=A.drafts[p]??=Q();_.source=r.draft,_.origin="player"}else if(b==="hints"&&p&&Number.isInteger(r.hints)&&r.hints!==void 0&&r.hints>=0&&r.hints<=3){const _=A.drafts[p]??=Q();_.hints=Math.max(_.hints,r.hints)}else throw new Error("存档字段无效或属于另一条路线。")})},async changeEngineeringDraft(o,r,m){const x=g(o,m);return a.change("engineer",p=>{E(x,p);const h=p.drafts[x]??=Q(),A=h.source??on(x,h.mode);if(A!==r.expectedSource)throw new Error("草稿已变化。请等待保存后重试。");const b=A!==""&&h.origin==="player";switch(r.action){case"restore":{const _=h.backups.shift();if(_===void 0)throw new Error("没有可恢复的草稿。");b&&A!==_&&cn(h,A),h.source=_,h.origin="player";break}case"reset":b&&cn(h,A),h.source=on(x,h.mode),h.origin="system";break;case"keep":case"backup":case"apply":if(!rn.includes(r.targetMode)||r.action==="apply"&&b)throw new Error("切换模式需要确认。");r.action==="backup"&&cn(h,A),h.mode=r.targetMode,r.action!=="keep"?(h.source=on(x,h.mode),h.origin="system"):h.source=A;break}return V("engineer",p,x)})},async judgeCode(o,r,m,x){const p=g(o,x);if(!R(r)||!r.trim()||m!=="sample"&&m!=="submit")throw new Error("无效的 C 源码或判题模式。");return v(async h=>{const A=await a.revision(),b=await a.read("engineer");E(p,b);const _=p===z?b.counterexample?.input:void 0;if(p===z&&!_)throw new Error("请先验证并解释反例，再提交维修程序。");const O=Dn(p,_),B=m==="sample"?O.slice(0,1):O;if(k(h))return{source:"browser_wasm",stage:"prepare",mode:m,status:"cancelled",total:B.length,passed:0};const D=await l.judge(r,m,B,X=>{h.stage=X},In(p));if(k(h))return{...D,status:"cancelled"};if(m!=="submit"||D.status!=="passed"||D.passed!==O.length||!D.sourceSha256||s&&!un(p,b))return D;const N=D.sourceSha256,F=await a.settle("engineer",A,X=>{if(!(k(h)||!un(p,X)||_&&X.counterexample?.input!==_))return Kn("engineer",X,p,N)});return F?{...D,...F}:{...D,status:"cancelled"}})},async judgePhase(o){return g(o),u?.stage??null},async cancelJudge(o){g(o),c()},async counterexample(o){const r=g(o,z),m=await a.read("engineer");return E(r,m),m.counterexample},async proveCounterexample(o,r,m){const x=g(o,z);if(!Vn(m))throw new Error("请填写不超过 1024 字节的反例解释。");const p=tn(r);return v(async h=>{const A=await a.revision();if(E(x,await a.read("engineer")),k(h))return{status:"cancelled"};const b=await l.judge(jn(x).guided,"sample",[p],O=>{h.stage=O});if(k(h))return{status:"cancelled"};if(b.status!=="wrong_answer"||!b.visible)return{status:b.status==="passed"?"wrong_answer":b.status,message:b.status==="passed"?"旧程序在这组读数上也正确，请再构造一个反例。":b.message,actual:b.visible?.stdout,expected:p.expected};const _={input:p.stdin,explanation:m.trim(),actual:b.visible.stdout,expected:p.expected};return await a.settle("engineer",A,O=>{if(!k(h))return E(x,O),O.counterexample=_,{status:"passed",proof:_}})??{status:"cancelled"}})},async completeRobot(o,r,m){const x=w(o,m);if(ce(x,r).status!=="passed")throw new Error("机器人还没有到达目标格。");return a.change("adventurer",p=>(E(x,p),Kn("adventurer",p,x,null).settlement))},async build(o,r,m){const x=f(o);if(!Pn(r)||L.buildings[r].route!==M[x].route)throw new Error("建设项目与档案不匹配。");if(m!=="build"&&m!=="upgrade")throw new Error("未知建设操作。");const p=L.buildings[r];return a.change(x,h=>{const A=K(x,h);if(!A.blueprints.includes(r))throw new Error("尚未取得建筑蓝图。");if("requiresLevels"in p&&!p.requiresLevels.every(B=>A.missions.includes(B)))throw new Error("请先完成设施对应的所有任务。");const b=h.buildings[r];if(m==="build"&&b||m==="upgrade"&&b?.upgradedAt)return{changed:!1,cost:0,game:A};const _=m==="build"?p.cost:p.upgrade.cost,O=new Date().toISOString();if(m==="upgrade"&&(!b||!p.upgrade.available||!p.upgrade.requires||!A.missions.includes(p.upgrade.requires)))throw new Error("尚未开放此设施升级。");if(_===null||A.parts<_)throw new Error("工程零件不足。");return b?b.upgradedAt=O:h.buildings[r]={at:O},{changed:!0,cost:_,game:K(x,h)}})},async saveDataset(o,r){const m=f(o,"engineer"),x=hn(r);return a.change(m,p=>{if(!p.buildings["backup-generator"]?.upgradedAt)throw new Error("需建成 Lv.2 备用发电机。");return p.dataset=x.length+`
`+x.join(" "),K(m,p)})},async learn(o,r,m){const x=f(o);if(!an(x,r)||m!=="read"&&m!=="practice")throw new Error("无效的学习事件。");return a.change(x,p=>{const h=m==="read"?"seen":"practicing";return(!p.study[r]||h==="practicing"&&p.study[r].state!==h)&&(p.study[r]={state:h,at:new Date().toISOString()}),K(x,p)})},async note(o,r,m,x){const p=f(o);if(!an(p,r)||!Xn(m)||typeof x!="boolean")throw new Error("无效的技能笔记。");return a.change(p,h=>(h.notes[r]={content:m,favorite:x},K(p,h)))},manualEvidenceEnabled:async()=>!1,manualEditor:async()=>{},manualCampaign:async()=>{},manualScene:async()=>{},dockerReadiness:async()=>({status:"unavailable",reason:"platform",canStart:!1}),onDockerReadiness:()=>()=>{},startDocker:Ln,runFixture:Ln,cancelFixture:async()=>{}}}window.genesis=Xe(Fe(location.search));Gn(()=>import("./main-D1oljtH2.js").then(n=>n.m),__vite__mapDeps([0,1]),import.meta.url);export{Z as K,S as R,Gn as _,_n as a,jn as b,L as c,se as d,fe as e,re as f,ae as g,Ve as h,Ye as i,ie as j,qn as k,ge as l,Rn as m,H as n,ee as o,hn as p,be as q,ve as s};
