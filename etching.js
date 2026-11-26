(() => {
 const references={
  samsung:["삼성반도체 · 식각 공정","https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-5-etching-a-circuit-pattern/"],
  lam:["Lam Research · 식각의 기본 원리","https://newsroom.lamresearch.com/etch-essentials-semiconductor-manufacturing/?blog=true"],
  michigan:["미시간대 LNF · 재료별 식각과 선택비","https://lnf.engin.umich.edu/etching/"],
  utah:["유타대 NanoFab · 습식과 XeF₂ 건식 식각","https://www.nanofab.utah.edu/silicon-drie-icp-rie-xef2-dry-isotropic-or-wet-chemical-acid-base-thick-or-thin-filmetching/"],
  asu:["ASU NanoFab · 플라즈마 건식 식각","https://cores.research.asu.edu/semiconductor-device-processing/nanofab/capabilities/dry-etch/"],
  nand:["TEL · 3D NAND 채널 홀 개발 사례","https://www.tel.com/news/product/2023/20230609_001.html"],
  tsv:["Lam Research · Syndion 실리콘 깊은 식각","https://www.lamresearch.com/product/syndion-product-family/"]
 };
 const titles=["식각 원리 · 습식과 건식","장비와 공정 변수","식각률·선택비·형상 비교","결함 분석 · 3D NAND와 HBM"];
 const sources=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [name,url]=references[key];
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
 }).join("")+'</div>';
 const panel=(title,body)=>'<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg=(title,body,height=165)=>'<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+title+'">'+body+'</svg>';
 const rect=(x,y,w,h,style)=>'<rect class="'+style+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const text=(x,y,label)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+label+'</text>';
 const path=(d,style)=>'<path d="'+d+'" class="'+style+'"/>';
 const openings=[[117,166],[234,283]];
 const mask=[[32,85],[166,68],[283,85]];
 let sectionID=0;
 const stackLegend='<div class="photo-legend etch-keys"><span class="photo-legend-pr">감광막</span><span class="photo-legend-film">목표막</span><span class="etch-key-stop">식각 정지막</span><span class="photo-legend-si">Si 기판</span></div>';
 function section({depth=0,lateral=0,pr=1,stopLoss=0,caption,moving=false,wet=false}){
  const top=62,bottom=top+40*depth;
  const holes=depth||stopLoss?openings.map(([left,right])=>{
   const floor=bottom+12*stopLoss;
   if(!lateral)return "M"+left+" "+top+"V"+floor+"H"+right+"V"+top+"Z";
   const side=14*lateral;
   return "M"+left+" "+top+"H"+right+" Q"+(right+side)+" "+(top+4)+" "+(right+side)+" "+(top+depth*18)+
    " Q"+(right+side)+" "+floor+" "+(right-4)+" "+floor+" H"+(left+4)+
    " Q"+(left-side)+" "+floor+" "+(left-side)+" "+(top+depth*18)+
    " Q"+(left-side)+" "+(top+4)+" "+left+" "+top+"Z";
  }).join(" "):"";
  const molecules=moving?openings.map(([left,right])=>{
   const x=(left+right)/2;
   if(wet)return '<circle class="etch-reaction" cx="'+x+'" cy="'+(30+15*depth)+'" r="5"/>'+
    path("M"+(x-12)+" 39q12 0 12 "+(14+22*depth),"ox-guide");
   return path("M"+x+" 23V"+(bottom-8)+"m-4-6 4 6 4-6","photo-rays")+
    '<circle class="etch-reaction" cx="'+(x+12)+'" cy="'+(31+20*depth)+'" r="4"/>';
  }).join(""):"";
  const cut="etch-cut-"+sectionID++;
  return svg(caption,rect(32,114,336,28,"ox-si")+
   '<defs><mask id="'+cut+'" maskUnits="userSpaceOnUse" x="32" y="62" width="336" height="52"><rect x="32" y="62" width="336" height="52" fill="white"/>'+
   (holes?'<path fill="black" d="'+holes+'"/>':"")+'</mask></defs>'+
   '<g mask="url(#'+cut+')">'+rect(32,62,336,40,"ox-oxide")+rect(32,102,336,12,"etch-stop")+'</g>'+
   mask.map(([x,w])=>rect(x,top-22*pr,w,22*pr,"photo-resist")).join("")+
   molecules+text(200,133,"Si 기판")+text(200,157,caption));
 }
 function purpose(){
  const examples=[
   ["포토 현상 직후","감광막의 열린 두 위치에 목표막이 드러나 있어.",0,1],
   ["노출된 목표막 식각","열린 부분에서 목표막을 제거해 감광막 모양을 하부막에 옮겨.",1,.68],
   ["감광막 제거 후","식각 뒤 별도 박리 공정에서 남은 감광막을 제거해. 하부막의 패턴은 남아.",1,0]
  ];
  return panel("식각 공정은 왜 할까?",'<p><strong>포토 공정에서 감광막에 만든 모양을 실제 재료에 옮기려고</strong> 식각을 해. 같은 좌표에서 감광막이 열어 둔 위치를 따라 목표막을 제거하는 과정이야.</p>'+
   '<div class="ox-apps ox-purposes">'+examples.map(([title,copy,depth,pr])=>
    '<article><h4>'+title+'</h4>'+section({depth,pr,caption:title})+'<p>'+copy+'</p></article>').join("")+'</div>'+
   stackLegend+'<p><strong>무엇을 남기거나 열까?</strong> 게이트처럼 돌출 구조를 만들 때는 보호된 재료가 남고, 콘택트 홀처럼 깊이를 뚫을 때는 아래 전극까지 닿는 통로를 만들어. 정지막은 목표막보다 느리게 제거되는 층의 예시야.</p>'+sources("samsung","michigan"));
 }
 const principles={
  dry:["건식 플라즈마 식각","라디칼은 목표 재료와 화학적으로 반응하고, 시스에서 가속된 이온은 웨이퍼 쪽으로 방향성 있게 입사한다. 바닥에서 반응을 돕거나 측벽 보호층을 선택적으로 제거할 수 있어서 좁은 홀과 수직 측벽을 만들기 유리하다."],
  wet:["습식 화학 식각","액상 식각제가 노출된 표면에 공급돼 반응하고, 형성된 부산물은 액상으로 이동한다. 등방성인 경우 아래와 옆으로 함께 깎여 마스크 아래 언더컷이 생긴다. 재료 선택성이 좋고 옆면 손실을 허용할 수 있는 잔류막 제거 등에 적합하다."]
 };
 function principleView(){
  return panel("같은 마스크에서 깊이와 옆 방향 식각 비교",
   '<div class="ox-controls"><label>식각 방식 <select data-etch-mode><option value="dry">방향성 건식</option><option value="wet">등방성 습식</option></select></label>'+
   '<button type="button" data-etch-play aria-pressed="false">재생</button>'+
   '<label class="ox-range">교육용 진행률 <input data-etch-progress type="range" min="0" max="100" value="0"></label></div>'+
   '<div data-etch-principle-svg></div>'+stackLegend+'<p data-etch-direction class="ox-reading" aria-live="polite"></p><p data-etch-principle-copy></p>'+
   '<p class="ox-note">그림은 대표 형상을 보여준다. KOH 계열의 결정질 Si 습식 식각은 결정면에 따라 속도가 달라질 수 있고, XeF₂ 기상 Si 건식 식각처럼 등방성이 큰 건식 공정도 있다.</p>'+sources("samsung","utah","lam"))+
   '<div class="ox-grid">'+Object.values(principles).map(([title,copy])=>panel(title,'<p>'+copy+'</p>')).join("")+'</div>';
 }
 function bindPrinciple(root){
  const mode=root.querySelector("[data-etch-mode]"),step=root.querySelector("[data-etch-progress]");
  const play=root.querySelector("[data-etch-play]");
  let frame;
  function draw(){
   const progress=Number(step.value)/100,wet=mode.value==="wet";
   const lateral=(wet?35:2)*progress,pr=1-(wet?.15:.35)*progress;
   root.querySelector("[data-etch-principle-svg]").innerHTML=section({
    depth:progress,lateral:lateral/35,pr,caption:principles[mode.value][0],moving:true,wet
   });
   step.setAttribute("aria-valuetext",step.value+"%");
   root.querySelector("[data-etch-direction]").textContent="깊이 "+Math.round(progress*100)+" nm · 옆 방향 손실 "+lateral.toFixed(1)+" nm/면 · 마스크 "+Math.round(pr*100)+"% 남음";
   root.querySelector("[data-etch-principle-copy]").textContent=principles[mode.value][1];
  }
  function pause(){
   cancelAnimationFrame(frame);
   frame=undefined;
   play.textContent="재생";
   play.setAttribute("aria-pressed","false");
  }
  play.onclick=()=>{
   if(frame!==undefined){pause();return}
   if(step.value==="100")step.value="0";
   const start=performance.now(),initial=Number(step.value);
   play.textContent="일시정지";
   play.setAttribute("aria-pressed","true");
   function tick(now){
    if(!step.isConnected){pause();return}
    const next=Math.min(100,Math.floor(initial+(now-start)/55));
    if(next!==Number(step.value)){step.value=next;draw()}
    if(next===100)pause();
    else frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick);
  };
  step.oninput=()=>{pause();draw()};
  mode.onchange=draw;
  draw();
  return pause;
 }
 const chamberParts=[
  ["가스 유입부","공정 가스와 유량을 제어한다. 가스 조합에 따라 반응종의 종류가 바뀌고, 가스 분포는 웨이퍼 내 균일도에 영향을 준다.",196,24],
  ["플라즈마 소스","예시 ICP 구조에서 RF 코일은 전자를 가열해 가스를 해리·이온화한다. 소스 전력은 플라즈마 밀도와 반응종 공급에 영향을 준다.",91,55],
  ["RF 바이어스","척의 바이어스가 웨이퍼 앞 시스의 전기장을 바꿔 이온 입사 에너지를 조절한다. 소스와 별도로 제어할 수 있는 구조에서도 두 변수의 효과는 완전히 독립적이지 않다.",235,196],
  ["웨이퍼 척","정전척이 웨이퍼를 고정한다. 가장자리 링과 척의 상태는 끝단의 이온 방향과 식각 균일도에 영향을 줄 수 있다.",227,150],
  ["온도 제어부","척의 냉각 회로와 후면 열전달로 웨이퍼 온도를 제어한다. 온도는 표면 반응과 측벽 보호막의 형성·제거에 영향을 준다.",112,170],
  ["배기·압력 제어","펌프와 압력 제어 밸브가 부산물을 제거하고 압력을 일정하게 유지한다. 압력이 바뀌면 충돌 빈도와 이온 각도 분포도 달라질 수 있다.",325,126]
 ];
 const endpointSteps=[
  ["주 식각","목표막이 아직 남아 있다. 플라즈마의 특정 발광 신호를 시간에 따라 추적한다. 신호는 목표막과 반응하면서 생기는 종이나 공정 가스의 상태를 반영할 수 있다."],
  ["종료점 검출","목표막이 사라지고 다른 재료가 노출되기 시작하면 발광 신호가 달라질 수 있다. 개구 면적이 작은 패턴은 신호가 약해 정해진 시간이나 보완 계측을 함께 쓴다."],
  ["오버에치","웨이퍼 내에서 늦게 열리는 위치의 잔막을 제거하기 위해 일정 시간을 더 식각한다. 이 시간 동안 먼저 열린 위치의 정지막과 마스크가 더 소모될 수 있다."]
 ];
 function equipmentView(){
  const graphic=svg("ICP 플라즈마 식각 챔버와 웨이퍼 척 단면",
   '<rect class="ox-guide" x="62" y="42" width="256" height="146" rx="16"/>'+
   path("M196 12V42 M96 55h192 M116 64h153 M318 126h51 M235 187v20","ox-guide")+
   '<ellipse class="etch-reaction" cx="190" cy="102" rx="89" ry="29" opacity=".38"/>'+
   rect(110,143,162,12,"ox-si")+rect(103,155,177,17,"ox-device")+
   path("M111 165H258 M83 171h36","ox-guide")+text(186,106,"플라즈마")+text(184,139,"웨이퍼")+
   chamberParts.map(([, ,x,y],i)=>'<g data-ox-marker="'+i+'"><circle cx="'+x+'" cy="'+y+'" r="10"/>'+text(x,y+4,i+1)+'</g>').join(""),218);
  return '<div class="ox-grid">'+panel("플라즈마 식각 챔버",graphic+
   '<div class="ox-part-controls" role="group" aria-label="챔버 구성 요소">'+chamberParts.map(([name],i)=>
    '<button type="button" data-etch-part="'+i+'" aria-pressed="'+(i===0)+'">'+(i+1)+'. '+name+'</button>').join("")+
   '</div><p data-etch-part-detail aria-live="polite">'+chamberParts[0][1]+'</p>'+sources("asu","lam"))+
   panel("목표막에 따라 반응이 달라지는 이유",'<dl class="ox-defs">'+
    '<dt>유전체</dt><dd>SiO₂ 계열에서는 불화탄소 플라즈마가 제거 반응에 필요한 종과 측벽을 보호하는 중합층을 만들 수 있다. 방향성 이온으로 홀 바닥의 보호막을 제어한다.</dd>'+
    '<dt>실리콘</dt><dd>불소계 화학이 휘발성 실리콘 불화물을 형성한다. 할로겐계 반응과 측벽 보호를 조합해 실리콘 패턴의 방향성을 조절할 수도 있다.</dd>'+
    '<dt>도체</dt><dd>재료별로 휘발성 부산물을 만들 수 있는 화학이 다르다. 예를 들어 알루미늄에는 염소계 식각을 쓸 수 있다. 같은 가스 계열을 모든 금속에 적용할 수는 없다.</dd></dl>'+
    '<p class="ox-note">공개 공정 원리를 설명한 예시다. 개별 장비의 압력·가스 유량·전력 레시피는 포함하지 않는다.</p>'+sources("michigan","asu"))+'</div>'+
   panel("언제 식각을 멈출까?",'<div class="ox-part-controls" role="group" aria-label="식각 종료 단계">'+endpointSteps.map(([title],i)=>
    '<button type="button" data-etch-end="'+i+'" aria-pressed="'+(i===0)+'">'+title+'</button>').join("")+
    '</div><div data-etch-end-graphic></div><p data-etch-end-detail aria-live="polite"></p>'+
    '<p class="ox-note">종료점 전후의 신호가 증가할지 감소할지는 어떤 파장의 어떤 종을 관측하느냐에 따라 달라진다. 그래프는 신호가 감소하는 교육용 예시다.</p>'+sources("asu"));
 }
 function bindEquipment(root){
  const parts=[...root.querySelectorAll("[data-etch-part]")],markers=[...root.querySelectorAll("[data-ox-marker]")];
  const controls=[...root.querySelectorAll("[data-etch-end]")];
  function selectPart(index){
   parts.forEach((button,i)=>button.setAttribute("aria-pressed",String(index===i)));
   markers.forEach((marker,i)=>marker.classList.toggle("active",index===i));
   root.querySelector("[data-etch-part-detail]").textContent=chamberParts[index][1];
  }
  function selectEndpoint(index){
   controls.forEach((button,i)=>button.setAttribute("aria-pressed",String(index===i)));
   const glow=[54,182,254][index],width=[128,72,90][index];
   root.querySelector("[data-etch-end-graphic]").innerHTML=svg("시간에 따른 발광 신호와 선택한 식각 단계",
    rect(glow,30,width,88,"photo-window-pass")+path("M54 30V118H352 M182 30V118 M254 30V118","ox-guide")+
    path("M54 48Q106 43 176 50C205 49 215 93 254 94H350","photo-rays")+
    text(68,23,"발광 신호")+text(117,138,"주 식각")+text(213,138,"종료점 검출")+text(302,138,"오버에치"),150);
   root.querySelector("[data-etch-end-detail]").textContent=endpointSteps[index][1];
  }
  parts.forEach((button,index)=>button.onclick=()=>selectPart(index));
  controls.forEach((button,index)=>button.onclick=()=>selectEndpoint(index));
  selectPart(0);
  selectEndpoint(0);
 }
 const stack={target:120,mask:45,stop:25};
 const variables=[
  ["rate","목표막 식각률",30,180,5,100,"nm/분"],
  ["mask","목표막 : 마스크 선택비",1,15,1,6,"∶1"],
  ["stop","목표막 : 정지막 선택비",1,30,1,12,"∶1"],
  ["over","기준 시간 대비 추가 식각 시간 (오버에치) ",-40,80,5,20,"%"]
 ];
 function modelView(){
  return panel("멈추는 시간과 선택비를 바꾸면",
   '<p>교육용 적층 · 목표막 '+stack.target+' nm · 감광막 '+stack.mask+' nm · 정지막 '+stack.stop+' nm. 열린 위치에서 목표막이 모두 제거되는 시점을 기준 시간으로 사용한다.</p>'+
   '<dl class="ox-defs"><dt>식각률</dt><dd>재료가 단위 시간에 제거되는 두께(nm/분).</dd>'+
   '<dt>선택비</dt><dd>목표막 식각률 ÷ 비교 대상 재료의 식각률. 높을수록 목표막을 제거하는 동안 다른 층이 덜 깎인다.</dd></dl>'+
   '<div class="etch-controls">'+variables.map(([key,name,min,max,increment,value,unit])=>
    '<label>'+name+' <output data-etch-output="'+key+'">'+value+' '+unit+'</output>'+
    '<input type="range" data-etch-variable="'+key+'" min="'+min+'" max="'+max+'" step="'+increment+'" value="'+value+'"></label>').join("")+
   '</div><strong class="etch-status" data-etch-model-status aria-live="polite"></strong>'+
   '<div class="ox-grid"><div data-etch-model-svg></div><div data-etch-model-values></div></div>'+stackLegend+
   '<p class="ox-note">고정된 식각률과 수직 형상을 가정한다. 음수 추가 시간은 기준보다 일찍 멈춘 경우다. 마스크나 정지막이 전부 소모되면 이후 패턴 손상과 기판 식각은 이 모델로 계산하지 않는다.</p>'+sources("michigan","lam"));
 }
 function bindModel(root){
  const inputs=[...root.querySelectorAll("[data-etch-variable]")];
  const precision=value=>value.toLocaleString("ko-KR",{maximumFractionDigits:1});
  function draw(){
   const [rate,maskRatio,stopRatio,extra]=inputs.map((input,i)=>{
    const value=Number(input.value);
    const display=value+" "+variables[i][6];
    input.setAttribute("aria-valuetext",display);
    root.querySelector('[data-etch-output="'+input.dataset.etchVariable+'"]').textContent=display;
    return value;
   });
   const nominal=stack.target/rate,time=nominal*(1+extra/100);
   const depth=Math.min(stack.target,rate*time),residue=stack.target-depth;
   const remainingMask=Math.max(0,stack.mask-rate*time/maskRatio);
   const stopLoss=Math.min(stack.stop,Math.max(0,time-nominal)*rate/stopRatio);
   const status=[
    residue>1e-8?"목표막 잔사 남음":"열린 위치의 목표막 제거 완료",
    remainingMask===0?"마스크 소진 · 패턴 손상 가능":null,
    stopLoss===stack.stop?"정지막 관통 · 기판 노출":null
   ].filter(Boolean).join(" · ");
   root.querySelector("[data-etch-model-status]").textContent=status;
   root.querySelector("[data-etch-model-svg]").innerHTML=section({
    depth:depth/stack.target,pr:remainingMask/stack.mask,stopLoss:stopLoss/stack.stop,caption:"조작 결과 · 식각 단면"
   });
   root.querySelector("[data-etch-model-values]").innerHTML='<dl class="ox-defs">'+[
    ["목표막이 열리는 기준 시간",precision(nominal*60)+"초"],["실제 설정 시간",precision(time*60)+"초"],
    ["가공 깊이",precision(depth)+" nm"],["남은 목표막",precision(residue)+" nm"],
    ["남은 마스크",precision(remainingMask)+" nm"],["정지막 손실",precision(stopLoss)+" nm"]
   ].map(([title,value])=>'<dt>'+title+'</dt><dd>'+value+'</dd>').join("")+'</dl>';
  }
  inputs.forEach(input=>input.oninput=draw);
  draw();
 }
 const defects=[
  ["언더컷","마스크 아래쪽까지 옆으로 깎여 실제 폭이 마스크 개구보다 커진다.","M158 53Q130 61 133 92Q138 107 159 108H240Q265 107 267 90Q269 63 242 53Z","마스크 아래의 옆 방향 손실"],
  ["보잉","홀 중간이 위·아래보다 넓어진다. 깊이별 CD를 비교하면 가장 불룩한 위치가 보인다.","M158 53H242Q275 91 242 132H158Q125 91 158 53Z","중간 CD가 커짐"],
  ["틸팅","홀이 깊어질수록 중심 위치가 옆으로 이동한다. 단면에서 기준 수직선과 홀 중심축을 비교한다.","M156 53H226L251 132H178Z","상부와 하부의 중심이 어긋남"],
  ["바닥 미개방","일부 홀에 목표막이 남아 아래 층이 드러나지 않는다. 깊이와 잔류막을 같이 측정한다.","M158 53H242V112H158Z","홀 바닥에 목표막 잔류"]
 ];
 const cases=[
  ["홀 바닥만 덜 열림","상부 CD는 정상인데 단면 SEM에서 바닥 잔류막이 보인다.","홀 바닥으로의 이온·라디칼 전달 부족, 높은 패턴 밀도의 국부 식각률 저하, 종료가 너무 빠름.","밀도가 다른 위치의 단면 SEM과 깊이별 CD를 비교하고, 엔드포인트 기록과 실제 후속 정지막 노출을 맞춰 본다."],
  ["중간이 불룩한 홀","홀 중간 CD가 입구와 바닥보다 크다.","측벽 보호막이 깊이별로 달라짐, 이온 산란 또는 전하 축적.","상·중·하부 CD와 최대 보잉 위치를 여러 깊이·위치에서 비교한다. 마스크가 닳아 입구가 넓어진 경우와 구분한다."],
  ["홀 축이 한쪽으로 기울어짐","위와 아래의 홀 중심이 한 방향으로 이동해 있다.","이온 입사 각도 편향, 웨이퍼 가장자리 전기장, 마스크 형상 비대칭.","서로 직교하는 단면과 웨이퍼 중심·가장자리 지도를 비교한다. 비슷한 위치의 마스크 형상과 척·가장자리 링 이력도 확인한다."],
  ["마스크 소모가 크거나 정지막 손실이 큼","일부 위치의 감광막이 거의 사라지거나 정지막이 얇아졌다.","목표막 대비 낮은 선택비, 얇은 초기 마스크, 과도한 오버에치.","식각 전후 막 두께와 실제 RF 인가 시간을 비교하고, 정지막 손실이 먼저 열린 위치에 집중됐는지 맵으로 확인한다."]
 ];
 function defectView(){
  const defectsHtml=defects.map(([title,copy,hole,caption])=>'<article><h4>'+title+'</h4>'+
   svg(title+" 식각 단면",rect(48,53,304,79,"ox-oxide")+rect(48,42,110,11,"photo-resist")+rect(242,42,110,11,"photo-resist")+
    path(hole,"etch-void")+text(200,154,caption),165)+'<p>'+copy+'</p></article>').join("");
  const maskLoss=svg("식각 전과 후의 마스크 손실 비교",
   rect(39,92,140,39,"ox-oxide")+rect(221,92,140,39,"ox-oxide")+
   rect(39,56,140,36,"photo-resist")+rect(221,79,140,13,"photo-resist")+
   path("M216 56H366","ox-dash")+text(109,36,"초기 마스크")+text(291,36,"식각 후 마스크")+text(200,148,"점선 · 초기 높이"));
  const measure=svg("식각 단면의 상중하부 CD, 깊이, 측벽 각도",
   rect(39,37,323,105,"ox-oxide")+path("M139 37H257L237 124H158Z","etch-void")+
   path("M143 55H253 M149 80H247 M155 110H239 M283 37V124 M275 37H291 M275 124H291","ox-guide")+
   path("M235 126v-25m0 25 8-22","photo-rays")+
   text(195,52,"상부 CD")+text(194,77,"중간 CD")+text(194,107,"하부 CD")+text(306,86,"깊이")+
   text(251,158,"측벽 각도")+text(96,136,"바닥 잔류막"));
  const nand=svg("3D NAND의 유전체 적층을 관통하는 채널 홀",
   Array.from({length:8},(_,i)=>rect(51,35+i*12,298,12,i%2?"etch-stop":"ox-oxide")).join("")+
   path("M175 35H225L216 130H184Z","etch-void")+text(200,153,"산화막·질화막 적층 예시"));
  const tsv=svg("HBM의 실리콘 TSV 홀과 절연 라이너",
   rect(51,35,298,98,"ox-si")+path("M173 35H227V119Q227 126 215 126H185Q173 126 173 119Z","ox-oxide")+
   path("M180 35H220V117Q220 119 214 119H186Q180 119 180 117Z","etch-void")+text(290,88,"Si")+text(200,153,"홀 가공 후 라이너 형성"));
  return panel("식각 형상의 다섯 가지 문제",'<div class="ox-apps ox-purposes">'+defectsHtml+
   '<article><h4>마스크 소모</h4>'+maskLoss+'<p>마스크가 얇아지거나 모서리가 후퇴하면 열린 폭과 목표막 형상이 달라질 수 있다.</p></article></div>'+sources("michigan","lam"))+
   panel("단면을 어디서 재야 할까?",measure+'<p>CD는 상·중·하부 폭을 기록하고, 깊이는 원래 표면에서 홀 바닥까지 잰다. 측벽 각도는 기준면을 명시한다. 정지막 위 목표막이 남았는지는 바닥 잔류막으로 따로 확인한다.</p>')+
   '<div class="ox-grid">'+panel("3D NAND · 깊은 채널 홀",nand+
    '<p>산화막·질화막 등 유전체 적층을 관통하는 홀을 가공한다. 깊이별 CD와 측벽 형상, 바닥 개방을 관리하고 이후 채널 형성 공정으로 넘긴다.</p>'+
    '<p>TEL은 2023년 극저온 유전체 식각 개발 사례에서 약 10 µm 깊이를 33분에 가공했다고 발표했다. 공개 개발 결과이며 양산 표준 조건과는 구분된다.</p>'+sources("nand"))+
    panel("HBM · 실리콘 TSV",tsv+'<p>실리콘 기판에 깊은 홀을 만드는 DRIE 사례다. 깊이 균일도와 측벽 스캘럽은 후속 피복에 영향을 준다. 홀 가공 뒤 절연 라이너·배리어·시드를 형성하고 구리를 충진한다.</p>'+sources("tsv","utah"))+'</div>'+
   panel("결함 원인을 좁히는 순서 · 교육용 사례",'<div class="ox-cases">'+cases.map(([title,observed,cause,check])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측</dt><dd>'+observed+'</dd><dt>가능한 원인</dt><dd>'+cause+
    '</dd><dt>확인할 측정</dt><dd>'+check+'</dd></dl></details>').join("")+'</div>');
 }
 const views=[[principleView,bindPrinciple],[equipmentView,bindEquipment],[modelView,bindModel],[defectView]];
 let activeTab=0;
 window.mountEtching=root=>{
  root.innerHTML='<header class="ox-heading"><h2>식각 공정</h2><p>감광막의 열린 위치에서 재료를 제거해 회로 모양을 옮기는 과정</p></header>'+
   purpose()+'<div class="ox-tabs" role="tablist" aria-label="식각 공정 학습">'+titles.map((title,index)=>
    '<button type="button" id="etch-tab-'+index+'" role="tab" aria-controls="etch-content">'+title+'</button>').join("")+
   '</div><div class="ox-content" id="etch-content" role="tabpanel" tabindex="0"></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#etch-content");
  let cleanup;
  function select(index){
   cleanup?.();
   activeTab=index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(i===index));
    button.tabIndex=i===index?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [render,bind]=views[index];
   content.innerHTML=render();
   cleanup=bind?.(content);
  }
  buttons.forEach((button,index)=>{
   button.onclick=()=>{if(index!==activeTab)select(index)};
   button.onkeydown=event=>{
    const next={ArrowLeft:(index+3)%4,ArrowRight:(index+1)%4,Home:0,End:3}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    select(next);
    buttons[next].focus();
   };
  });
  select(activeTab);
 };
})();
