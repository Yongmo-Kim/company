(() => {
 const refs={
  samsung:["삼성반도체 · 웨이퍼 제조","https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-1-what-is-a-wafer/"],
  sumco:["SUMCO · 잉곳 성장과 웨이퍼 생산","https://www.sumcosi.com/english/products/process/"],
  siltronic:["Siltronic · CZ·FZ와 웨이퍼 제조 장비","https://www.siltronic.com/fileadmin/investorrelations/2026/Q1/20260429_SiltronicInvestorPresentation_.pdf"],
  fz:["Siltronic · FZ 웨이퍼 적용처","https://www.siltronic.com/en/products/special-products.html"],
  ttv:["BYU Cleanroom · 웨이퍼 품질 지표","https://www.cleanroom.byu.edu/node/82"],
  semi:["SEMI · Bow와 Warp 측정 표준","https://store-us.semi.org/products/mf139000-semi-mf1390-test-method-for-measuring-bow-and-warp-on-silicon-wafers-by-automated-noncontact-scanning"],
  glossary:["SEMI · 웨이퍼 형상 용어","https://www.semi.org/sites/semi.org/files/2024-05/CompilationTerms0324.pdf"]
 };
 const names=["결정 성장 · CZ와 FZ","절단·연마·세정","품질 측정 · TTV와 휨","결함 분석과 원인 추적"];
 const panel=(title,body)=>'<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg=(title,body,height=180)=>'<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+title+'">'+body+'</svg>';
 const rect=(x,y,w,h,style)=>'<rect class="'+style+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const path=(d,style)=>'<path class="'+style+'" d="'+d+'"/>';
 const text=(x,y,label)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>';
 const dot=(x,y,r,style)=>'<circle class="'+style+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 const sources=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [label,url]=refs[key];return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
 }).join("")+'</div>';
 function purpose(){
  const sketches=[
   ["다결정 실리콘 원료",path("M94 111L111 69 166 79 184 116Z M214 111L246 57 288 71 306 116Z","ox-si")+
    path("M104 94L146 94 165 78 M233 92L260 87 290 108","ox-guide")],
   ["단결정 잉곳",rect(87,56,222,63,"ox-si")+'<ellipse class="ox-guide" cx="309" cy="87" rx="19" ry="31"/>'+
    '<ellipse class="ox-si" cx="87" cy="87" rx="19" ry="31"/>'+path("M90 66H305 M90 111H305","wafer-median")],
   ["절단된 원판",path("M94 80Q200 47 306 80V98Q200 138 94 98Z","ox-si")+
    path("M101 85l32 4 13-3 22 6 29-2 20 5 37-9 14 1 30-5","ox-guide")],
   ["연마·세정 웨이퍼",path("M88 81Q200 47 312 81V93Q200 133 88 93Z","ox-si")+
    path("M92 81Q200 113 308 81","wafer-median")+path("M240 48l9-13m6 19 15-5","dep-beam")]
  ];
  return panel("웨이퍼는 왜 이렇게 만들까?",'<p><strong>트랜지스터와 배선을 반복해서 만들 수 있는 실리콘 기판</strong>이 필요해. 정제된 다결정 실리콘을 단결정 잉곳으로 키우고, 얇게 잘라 평평하게 가공해.</p>'+
   '<div class="photo-flow wafer-purpose-flow">'+sketches.map(([title,body])=>'<article><h4>'+title+'</h4>'+svg(title,body,135)+'</article>').join("")+'</div>'+
   '<dl class="ox-defs"><dt>단결정</dt><dd>정해진 결정 방향이 이어져 결정 방향에 민감한 산화·식각·이온주입을 예측하고 소자의 전기적 특성을 일정하게 관리하기 좋아.</dd>'+
   '<dt>평탄도와 두께</dt><dd>표면 높이가 달라지면 포토의 초점 관리가 어려워져. 두께가 들쭉날쭉하면 웨이퍼 고정과 이송, 후속 가공에 영향을 줄 수 있어.</dd>'+
   '<dt>낮은 오염도</dt><dd>입자나 금속 오염은 패턴 결함과 전기적 이상을 만들 수 있어. 세정 후 표면 상태와 기판 특성을 확인해.</dd></dl>'+sources("samsung","sumco"));
 }
 function stageControl(key,max,title){
  return '<div class="ox-controls"><button type="button" data-wafer-play="'+key+'" aria-pressed="false">재생</button>'+
   '<label class="ox-range">'+title+' <input type="range" min="0" max="'+max+'" value="0" data-wafer-step="'+key+'"></label></div>'+
   '<div data-wafer-drawing></div><p class="ox-reading" data-wafer-stage-title aria-live="polite"></p><p data-wafer-stage-copy></p>';
 }
 function bindStages(root,key,stages,diagram){
  const input=root.querySelector('[data-wafer-step="'+key+'"]'),button=root.querySelector('[data-wafer-play="'+key+'"]');
  let timer;
  function draw(){
   const step=Number(input.value),[title,body]=stages[step];
   input.setAttribute("aria-valuetext",title);
   root.querySelector("[data-wafer-drawing]").innerHTML=diagram(step);
   root.querySelector("[data-wafer-stage-title]").textContent=(step+1)+" / "+stages.length+" · "+title;
   root.querySelector("[data-wafer-stage-copy]").textContent=body;
  }
  function pause(){clearInterval(timer);timer=undefined;button.textContent="재생";button.setAttribute("aria-pressed","false")}
  button.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(input.value===input.max){input.value="0";draw()}
   button.textContent="일시정지";button.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!input.isConnected){pause();return}
    input.value=Number(input.value)+1;draw();if(input.value===input.max)pause();
   },1200);
  };
  input.oninput=()=>{pause();draw()};draw();return pause;
 }
 const growth=[
  ["원료 용융","고순도 다결정 실리콘을 석영 도가니에서 녹인다. 필요하면 도펀트 종류와 농도를 조절해 목표 비저항 범위를 맞춘다."],
  ["종결정 접촉","방향이 정해진 종결정을 용융 실리콘 표면에 닿게 한 뒤 들어 올린다. 새로 굳는 Si는 종결정의 격자 방향을 따라 자란다."],
  ["직경 확장","좁게 성장시킨 부분 뒤에 직경을 늘리는 어깨를 만든다. 인상 속도와 계면의 열 균형을 조절해 목표 직경에 도달한다."],
  ["일정 직경 성장","성장 계면의 열 조건, 인상 속도와 회전으로 용융액의 흐름과 온도 분포를 관리한다. 직경 제어와 도펀트·산소 분포는 각각 확인한다."],
  ["성장 종료","끝부분 직경을 줄이며 결정을 용융액에서 분리한다. 냉각 뒤 사용할 구간을 고르고 가공한다."]
 ];
 function czDiagram(step){
  const crystals=["","M193 125H207V161H193Z","M192 86H208V112L242 161H158L192 112Z",
   "M192 50H208V72L242 95V161H158V95L192 72Z","M192 25H208V46L242 67V116L208 145H192L158 116V67L192 46Z"];
  const holder=[84,111,72,36,12][step];
  return svg("CZ 인상기 단면과 "+growth[step][0],
   path("M95 142V184Q95 212 129 212H270Q305 212 305 184V142","ox-guide")+
   path("M102 161H298V183Q298 205 267 205H132Q102 205 102 183Z","ox-device")+
   path("M200 7V"+(holder+11),"ox-guide")+rect(190,holder,20,13,"ox-si")+
   (crystals[step]?path(crystals[step],"ox-si"):"")+
   path("M262 124V67m-5 6 5-6 5 6 M221 56q24-13 34 8","dep-beam")+
   text(302,71,"인상 ↑")+text(261,52,"회전")+text(93,holder+12,"종결정·홀더")+
   path("M118 "+(holder+9)+"H189","ox-guide")+text(200,192,"용융 실리콘")+text(308,226,"석영 도가니"),235);
 }
 function fzDiagram(){
  return svg("도가니 없이 용융 구간을 이동시키는 FZ 구조",
   rect(172,30,56,67,"ox-si")+rect(172,109,56,68,"ox-oxide")+rect(172,95,56,16,"ox-device")+
   path("M132 86H161 M239 86H268 M132 118H161 M239 118H268 M271 143V62m-4 5 4-5 4 5","dep-beam")+
   text(199,23,"다결정 공급봉")+text(199,101,"용융대")+text(301,53,"이동 ↑")+text(103,105,"유도 가열 코일")+
   text(199,195,"성장한 단결정"),208);
 }
 function growthView(){
  return panel("CZ · 용융 실리콘에서 단결정을 끌어 올리기",stageControl("cz",4,"결정 성장 단계")+
   '<p class="ox-note">교육용 도식 · 인상 속도, 열장, 결정 치수의 축척을 나타내지 않는다.</p>'+sources("sumco","siltronic"))+
   panel("FZ · 좁은 용융 구간을 이동시키기",fzDiagram()+
   '<p>유도 가열로 실리콘 봉의 좁은 부분만 녹이고, 용융 구간을 이동시켜 종결정부터 단결정을 자라게 한다. 용융 Si가 석영 도가니에 닿지 않아 도가니에서 유입되는 산소를 줄일 수 있어.</p>'+
   '<dl class="ox-defs"><dt>CZ</dt><dd>석영 도가니의 용융액에서 인상한다. 도가니는 산소 유입 경로가 될 수 있고, 웨이퍼의 대표적인 양산 방식이다.</dd>'+
   '<dt>FZ</dt><dd>도가니 없이 국부 용융대를 이동한다. 낮은 산소 농도와 높은 비저항이 필요한 전력 소자·고전압 응용 등에 쓰이는 사례가 있다.</dd>'+
   '<dt>방향과 도핑</dt><dd>종결정의 결정 방향과 도펀트로 설정하는 전기적 특성은 따로 관리한다. 제품별 결정 방향과 비저항 요구를 각각 확인한다.</dd></dl>'+sources("fz","sumco"));
 }
 const forming=[
  ["잉곳 치수 가공","쓸 수 있는 잉곳 구간을 골라 외경을 일정하게 맞춘다. 결정 방향을 확인한 뒤 제품에서 요구하는 방향 기준을 가공한다."],
  ["와이어 절단","여러 가닥으로 배치한 와이어가 잉곳을 얇은 원판으로 자른다. 표면에 주기적인 절단 흔적과 가공 손상층이 남을 수 있다."],
  ["모서리 가공","날카로운 모서리를 둥글게 가공해 취급 중 치핑과 균열 위험을 줄인다. 둘레와 노치 근처의 형상을 따로 검사한다."],
  ["평탄 가공","래핑이나 연삭으로 목표 두께에 접근하고 앞뒷면의 평행도를 개선한다. 이 기계 가공도 표면 아래에 손상을 남길 수 있다."],
  ["화학적 손상층 제거","화학 식각으로 앞선 가공에서 생긴 손상층을 제거한다. 제거량이 위치마다 다르면 두께 편차가 달라질 수 있다."],
  ["최종 연마·세정","화학기계적 연마로 표면을 매끄럽게 하고 세정으로 잔류 입자와 오염을 줄인다. 최종 두께·형상·표면 품질을 검사한다."]
 ];
 function formingDiagram(step){
  if(step===0)return svg("원통 잉곳의 외경과 절단 예정선",rect(82,57,226,67,"ox-si")+
   '<ellipse class="ox-guide" cx="308" cy="90" rx="21" ry="33"/><ellipse class="ox-si" cx="82" cy="90" rx="21" ry="33"/>'+
   [108,144,180,216,252,288].map(x=>path("M"+x+" 54v73","wafer-median")).join("")+
   text(201,39,"직경을 가공한 단결정 잉곳")+text(200,157,"점선 · 원판으로 절단할 위치"));
  const top=[,79,83,91,95,100][step],bottom=[,137,134,132,129,126][step];
  const shape=step===1?"M42 82l21-5 27 3 24-3 22 6 24-4 28 3 23-5 26 5 28-4 24 5 27-4 37 3v55H42Z":
   "M52 "+top+"H348Q363 "+top+" 363 "+(top+14)+"V"+(bottom-12)+"Q363 "+bottom+" 348 "+bottom+"H52Q37 "+bottom+" 37 "+(bottom-12)+"V"+(top+14)+"Q37 "+top+" 52 "+top+"Z";
  const damage=step<=3?path("M51 "+(top+10)+"H349","dep-beam wafer-damage"):"";
  const saw=step===1?path("M69 36V70 M129 36V70 M189 36V70 M249 36V70 M309 36V70","ox-guide")+text(199,26,"배열된 와이어"):"";
  const rounding=step===2?path("M350 78l20-22 M50 78L30 56","dep-beam")+text(200,51,"둥글게 다듬은 모서리"):"";
  const polish=step===5?path("M112 67H287","wafer-median")+text(200,55,"연마된 표면과 세정"):"";
  return svg(forming[step][0]+" 웨이퍼 단면",path(shape,"ox-si")+damage+saw+rounding+polish+
   text(199,119,"Si 웨이퍼")+text(200,159,step<=3?"강조선 · 가공 손상층 개념":"교육용 · 실제 두께와 축척 다름"));
 }
 function formingView(){
  return panel("얇게 자른 원판을 공정용 기판으로 만들기",stageControl("forming",5,"가공 단계")+
   '<p class="ox-note">업체와 제품에 따라 가공 순서와 방식이 달라질 수 있다. 그림의 거칠기와 손상층 깊이는 교육용 표현이다.</p>'+sources("sumco","siltronic"))+
   '<div class="ox-grid">'+panel("와이어 절단 직후",formingDiagram(1)+'<p>거친 절단면과 가공 손상층을 평탄 가공·화학 식각으로 줄여.</p>')+
   panel("최종 연마·세정 후",formingDiagram(5)+'<p>평평한 표면과 좁은 두께 편차를 확보하고, 남은 입자와 오염을 확인해.</p>')+'</div>'+
   panel("웨이퍼 방향은 어떻게 맞출까?",svg("원형 웨이퍼의 방향 기준 노치",
    path("M193 139A58 58 0 1 1 207 139L200 130Z","ox-si")+path("M201 140H287L313 108","ox-guide")+
    text(324,101,"노치")+text(200,83,"웨이퍼 정면")+text(200,165,"웨이퍼 기준 방향"),174)+
    '<p>노치는 이송·정렬 장비가 웨이퍼 방향을 확인하는 기준이야. 노치와 결정 방향의 관계, 치수, 허용 오차는 제품 사양에 따라 확인해.</p>'+sources("samsung","sumco"));
 }
 const metrics=[
  ["TTV","측정 위치에서 얻은 두께의 최댓값 − 최솟값. 앞면과 뒷면의 간격이 얼마나 달라지는지 본다."],
  ["Bow","자유 상태에서 웨이퍼 중간면의 중심이 기준면에서 얼마나 벗어났는지 보는 부호 있는 값."],
  ["Warp","자유 상태의 웨이퍼 중간면에서 기준면에 대한 가장 높은 위치와 가장 낮은 위치의 높이 차이. 중심만으로 형상을 설명하기 어려울 수 있다."],
  ["거칠기·입자","거칠기는 작은 영역에서의 표면 높이 변화, 입자는 표면 위 이물이다. AFM 등의 미세 높이 측정과 광학 산란 검사 결과를 각각 본다."],
  ["비저항","기판의 전기적 성질이다. 4점 탐침으로 얻은 저항과 웨이퍼 두께에 맞는 보정을 사용하고, 위치별 도핑이나 전기 특성 편차를 확인한다."]
 ];
 function qualityView(){
  return panel("두께 편차와 휨은 서로 다른 값",
   '<div class="ox-part-controls" role="group" aria-label="두께와 휨 비교 예시">'+
   '<button type="button" data-wafer-example="bend">두께는 균일 · 전체가 휘어 있음</button>'+
   '<button type="button" data-wafer-example="thickness">중간면은 평평 · 두께만 달라짐</button>'+
   '<button type="button" data-wafer-example="saddle">중심 변위는 0 · 안장형</button></div>'+
   '<div class="etch-controls wafer-quality-controls">'+[
    ["ttv","두께 편차",0,24,0],["bend","중심 휨",-24,24,16],["saddle","안장형 변형",0,18,0]
   ].map(([key,title,min,max,value])=>'<label>'+title+' <output data-wafer-value="'+key+'">'+value+' µm</output>'+
    '<input type="range" min="'+min+'" max="'+max+'" value="'+value+'" data-wafer-quality="'+key+'"></label>').join("")+'</div>'+
   '<p class="ox-reading" data-wafer-quality-result aria-live="polite"></p><div data-wafer-profile></div>'+
   '<div class="ox-grid"><div data-wafer-thickness-map></div><div data-wafer-median-map></div></div>'+
   '<p class="ox-note">교육용 모델 · 고정된 기준면과 원형 영역을 사용했다. 두께는 같은 위치의 앞·뒷면 간격, 중간면은 두 높이의 평균이다. 여기서 계산한 Bow·Warp는 표준 계측 결과가 아니다. 실제 값은 자유 상태 유지, 기준면 설정, 중력 보정 및 가장자리 제외 조건 등에 영향을 받는다.</p>'+
   sources("ttv","semi","glossary"))+
   panel("어떤 측정값을 봐야 할까?",'<dl class="ox-defs">'+metrics.map(([title,copy])=>'<dt>'+title+'</dt><dd>'+copy+'</dd>').join("")+
    '</dl><p>두께 지도는 앞뒷면 간격의 분포이고, 높이 지도는 기준면에 대한 위치를 나타내. 앞면 높이 지도 하나만으로 두께 편차와 웨이퍼 전체의 휨을 분리하기 어렵다.</p>'+sources("ttv","semi"));
 }
 function bindQuality(root){
  const controls=[...root.querySelectorAll("[data-wafer-quality]")];
  const examples={bend:[0,16,0],thickness:[20,0,0],saddle:[0,0,15]};
  const mapGrid=Array.from({length:21},(_,i)=>i-10).flatMap(y=>
   Array.from({length:21},(_,i)=>i-10).filter(x=>x*x+y*y<=100).map(x=>[x/10,y/10]));
  function draw(){
   const [ttv,bend,saddle]=controls.map(input=>{
    const value=Number(input.value);
    root.querySelector('[data-wafer-value="'+input.dataset.waferQuality+'"]').textContent=value+" µm";
    input.setAttribute("aria-valuetext",value+" µm");return value;
   });
   const thickness=x=>100+ttv*x/2;
   const median=(x,y)=>bend*(1-x*x-y*y)+saddle*(x*x-y*y);
   const heights=mapGrid.map(([x,y])=>median(x,y));
   const low=Math.min(...heights),high=Math.max(...heights);
   const digits=number=>number.toLocaleString("ko-KR",{maximumFractionDigits:1});
   root.querySelector("[data-wafer-quality-result]").textContent="TTV "+digits(thickness(1)-thickness(-1))+" µm · Bow 예시 "+digits(median(0,0))+
    " µm · Warp 예시 "+digits(high-low)+" µm";
   const locations=Array.from({length:41},(_,i)=>-1+i/20);
   const position=x=>52+(x+1)*148;
   const middle=x=>100-median(x,0)*1.7;
   const half=x=>18+(thickness(x)-100)*.75;
   const points=(list,offset)=>list.map(x=>position(x)+","+(middle(x)+offset(x))).join(" ");
   root.querySelector("[data-wafer-profile]").innerHTML=svg("웨이퍼 단면과 중간면, 고정 기준면 비교",
    '<polygon class="ox-si" points="'+points(locations,x=>-half(x))+' '+points(locations.toReversed(),half)+'"/>'+
    '<polyline class="wafer-median" points="'+points(locations,()=>0)+'"/>'+path("M40 100H360","wafer-reference")+
    text(200,25,"중심을 지나는 단면 · 수직 변화 확대")+text(200,171,"보라색 점선 중간면 · 검정/흰 점선 기준면"),183);
   function map(values,min,max,style,title){
    const squares=mapGrid.map(([x,y],i)=>{
     const opacity=max===min ? .45 : .15+.78*(values[i]-min)/(max-min);
     return '<g opacity="'+opacity+'">'+rect(197+x*60,74+y*60,6,6,style)+'</g>';
    }).join("");
    return svg(title,squares+text(200,163,title)+text(200,178,digits(min)+" ~ "+digits(max)+" µm · 진할수록 높음"),190);
   }
   root.querySelector("[data-wafer-thickness-map]").innerHTML=map(mapGrid.map(([x])=>thickness(x)),thickness(-1),thickness(1),"wafer-thickness-band","두께 지도");
   root.querySelector("[data-wafer-median-map]").innerHTML=map(heights,low,high,"wafer-shape-band","중간면 높이 지도");
  }
  controls.forEach(input=>input.oninput=draw);
  root.querySelectorAll("[data-wafer-example]").forEach(button=>button.onclick=()=>{
   controls.forEach((input,i)=>input.value=examples[button.dataset.waferExample][i]);draw();
  });
  draw();
 }
 const checks=[
  ["절단 방향의 주기적인 줄무늬","웨이퍼가 잘린 방향과 평행한 흔적이 일정한 간격으로 반복된다.","와이어 진동·마모, 공급 속도 변동, 장비 가이드 흔들림, 뒤쪽 가공의 반복 자국.","절단 후와 연마 후의 표면 지도를 비교해 자국이 생긴 시점을 확인한다. 줄 간격을 와이어·이송 이력과 대조하고 현미경으로 긁힘과 높이 변화를 구분한다."],
  ["모서리 치핑 또는 미세 균열","가장자리나 노치 근처에 깨짐 또는 가느다란 균열이 있다.","모서리 가공 조건, 절단에서 남은 손상, 이송 로봇이나 캐리어의 접촉.","가공 전후 가장자리 이미지를 같은 각도로 비교한다. 균열이 생긴 각도와 노치·캐리어 접촉 위치 및 장비 이력을 확인한다."],
  ["연마 후 한쪽이 더 두꺼움","앞뒷면 간격을 직접 측정한 지도에서 한쪽이 일정하게 더 두껍다.","평탄 가공에서 남은 기울기, 연마 압력 편차, 패드 마모 또는 측정 설정.","연마 전후 두께 지도를 비교한다. 시료를 회전해 다시 측정하고 두꺼운 쪽이 시료 좌표를 따르는지 장비 좌표를 따르는지 본다."],
  ["두께는 균일한데 자유 상태에서 휘어짐","TTV가 작아도 앞면과 뒷면 높이가 같은 방향으로 휘는 중간면이 보인다.","앞뒷면 응력 차이, 열 이력, 후속 박막 응력, 지지 상태나 중력 보정 차이.","양면 높이로 중간면을 다시 계산한다. 같은 유지·지지 조건에서 공정 전후 Bow·Warp와 열 이력, 막 구성의 변화를 비교한다."],
  ["세정 뒤에도 같은 위치에 입자가 반복","세정 뒤 서로 다른 웨이퍼에서 비슷한 좌표의 광학 산란 신호가 반복된다.","노즐·척에서의 재오염, 건조 자국, 캐리어 접촉 또는 입자로 분류된 미세 흠집.","세정 전후 입자 지도, 웨이퍼 방향과 장비 좌표를 맞춰 비교한다. 현미경으로 실제 입자와 흠집을 구분하고 노즐·척·캐리어 이력을 확인한다."]
 ];
 function diagnosisView(){
  return panel("언제 생겼는지부터 좁히기",
   '<p>관측 위치를 웨이퍼의 노치 기준으로 맞추고, 공정 전후 같은 위치를 비교해. 두께 편차인지, 웨이퍼 휨인지, 표면의 입자나 자국인지에 따라 확인할 계측이 달라져.</p>'+
   '<div class="ox-cases">'+checks.map(([title,observation,cause,test])=>'<details><summary>'+title+
    '</summary><dl class="ox-defs"><dt>관측</dt><dd>'+observation+'</dd><dt>가능한 원인</dt><dd>'+cause+
    '</dd><dt>확인할 측정</dt><dd>'+test+'</dd></dl></details>').join("")+'</div>'+
   '<p class="ox-note">교육용 사례 · 한 가지 형상이나 지도만으로 원인을 확정할 수 없다.</p>'+sources("sumco","semi","glossary"));
 }
 const views=[
  [growthView,root=>bindStages(root,"cz",growth,czDiagram)],
  [formingView,root=>bindStages(root,"forming",forming,formingDiagram)],
  [qualityView,bindQuality],
  [diagnosisView]
 ];
 let active=0;
 window.mountWaferManufacturing=root=>{
  root.innerHTML='<header class="ox-heading"><h2>웨이퍼 제조</h2><p>실리콘 단결정 성장부터 표면 가공과 품질 판정까지</p></header>'+
   purpose()+'<div class="ox-tabs" role="tablist" aria-label="웨이퍼 제조 학습">'+names.map((name,i)=>
    '<button type="button" id="wafer-tab-'+i+'" role="tab" aria-controls="wafer-content">'+name+'</button>').join("")+
   '</div><div id="wafer-content" class="ox-content" role="tabpanel" tabindex="0"></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#wafer-content");
  let cleanup;
  function select(index){
   cleanup?.();active=index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(i===index));button.tabIndex=i===index?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [render,bind]=views[index];content.innerHTML=render();cleanup=bind?.(content);
  }
  buttons.forEach((button,index)=>{
   button.onclick=()=>{if(index!==active)select(index)};
   button.onkeydown=event=>{
    const next={ArrowLeft:(index+3)%4,ArrowRight:(index+1)%4,Home:0,End:3}[event.key];
    if(next===undefined)return;
    event.preventDefault();select(next);buttons[next].focus();
   };
  });
  select(active);
 };
})();
