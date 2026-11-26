(() => {
 const refs={
  samsung:["삼성반도체 · 증착과 이온주입", "https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-6-deposition-and-ion-implantation-for-the-electrical-properties/"],
  oxidation:["Mines · 열산화와 실리콘 소모", "https://sif.mines.edu/oxidation/"],
  pvd:["Applied Materials · Endura PVD", "https://www.appliedmaterials.com/us/en/product-library/endura-pvd.html"],
  cvd:["Applied Materials · Producer CVD", "https://www.appliedmaterials.com/kr/ko/semiconductor/products/create/dielectrics-deposition/producer-cvd.html"],
  ald:["Lam Research · Striker ALD", "https://www.lamresearch.com/product/striker-product-family/"],
  tsv:["Lam Research · 첨단 패키징", "https://www.lamresearch.com/products/our-solutions/packaging-solutions/"],
  implant:["Chenming Hu · 도핑과 소자 가공", "https://people-ece.vse.gmu.edu/~qli/ECE584/BookChapters/Chenming-Hu_ch3.pdf"],
  anneal:["University of Florida · 채널링과 붕소 활성화", "https://swamp.mse.ufl.edu/wp-content/uploads/sites/286/2020/06/camillocastillo_r.pdf"]
 };
 const names=["증착 원리 · PVD/CVD/ALD","증착 장비와 막질","이온주입 원리와 장비","조건 비교와 결함 분석"];
 const panel=(title,body)=>'<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg=(title,body,height=165)=>'<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+title+'">'+body+'</svg>';
 const rect=(x,y,w,h,style)=>'<rect class="'+style+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const path=(d,style)=>'<path d="'+d+'" class="'+style+'"/>';
 const label=(x,y,body)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+body+'</text>';
 const dot=(x,y,r,style)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+style+'"/>';
 const sources=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [name,url]=refs[key];
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
 }).join("")+'</div>';
 const choiceBar=(attribute,group,choices)=>'<div class="ox-part-controls photo-device-nav" role="group" aria-label="'+group+'">'+choices.map((name,i)=>
  '<button type="button" '+attribute+'="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join("")+'</div>';
 function purpose(){
  return panel("증착과 이온주입은 왜 할까?",'<div class="ox-grid">'+
   '<article><h4>증착 · 표면 위에 기능성 박막을 만든다</h4>'+svg("기판 위 기능성 박막의 위치",
    rect(50,101,300,39,"ox-si")+rect(50,75,300,26,"ox-oxide")+rect(118,63,164,12,"etch-stop")+
    rect(130,42,140,21,"photo-resist")+label(200,33,"배선에 쓰이는 금속막")+label(200,93,"층간 절연막")+label(200,128,"Si 웨이퍼")+
    label(200,157,"금속막 아래 · 배리어/시드층 예시"))+
   '<p>층간 절연막은 배선을 전기적으로 분리해. 금속막은 신호를 전달하고, 배리어는 금속 확산을 막으며, 시드층은 후속 도금의 전도 경로를 만들어. 하드마스크는 식각할 영역을 정할 때 쓸 수 있어.</p></article>'+
   '<article><h4>이온주입 · 기판 안에 도펀트 분포를 만든다</h4>'+svg("실리콘 내부에 주입된 도펀트 분포",
    rect(50,72,300,68,"ox-si")+path("M154 40V87m-5-5 5 5 5-5 M200 40V87m-5-5 5 5 5-5 M246 40V87m-5-5 5 5 5-5","dep-beam")+
    [[145,98],[163,112],[180,94],[195,103],[202,120],[218,95],[231,109],[248,98]].map(([x,y])=>dot(x,y,4,"dep-dopant")).join("")+
    label(200,30,"가속된 도펀트 이온")+label(200,156,"기판 내부의 주입 영역"))+
   '<p>가속한 이온을 실리콘 안에 넣어, 웰이나 소자 영역의 전기적 성질을 조절해. 후속 열처리는 주입 손상을 줄이고 도펀트가 전기적으로 작용하도록 활성화해.</p></article></div>'+
   '<p><strong>산화 공정과 연결</strong> · 열산화는 기판의 실리콘 일부를 소모해 SiO₂를 성장시켜. 대표적인 증착은 타깃이나 전구체에서 공급된 재료로 표면 위에 막을 형성해.</p>'+sources("samsung","oxidation"));
 }
 const methods=[
  {name:"PVD",profile:[100,26,55],phases:[
   ["플라즈마 생성","Ar 가스를 이온화한다."],["타깃 충돌","전기장으로 가속된 Ar 이온이 타깃을 때린다."],
   ["타깃 원자 이동","튀어나온 타깃 원자가 웨이퍼로 이동한다. 입사 방향과 구조의 가림 효과에 따라 피복이 달라진다."],["금속막 형성","상부·측벽·바닥에 쌓인 두께를 단면에서 비교한다."]]},
  {name:"CVD",profile:[100,71,65],phases:[
   ["전구체 공급","휘발성 전구체와 반응물을 챔버에 공급한다."],["표면으로 전달","기체가 구조 내부까지 들어간다. PECVD에서는 플라즈마가 반응종 형성을 돕는다."],
   ["표면 반응","전구체가 표면에서 반응해 고체막이 자란다. LPCVD는 저압에서 운용되며 공정에 따라 열로 반응을 진행한다."],["부산물 배기","휘발성 부산물을 빼내고 막 두께와 응력을 확인한다."]]},
  {name:"ALD",profile:[100,96,93],phases:[
   ["전구체 A 공급","표면 반응 자리에 흡착한다. 충분히 노출되면 가능한 표면 반응이 포화된다."],["첫 퍼지","남은 전구체와 부산물을 빼내 기상 반응을 줄인다."],
   ["반응물 B 공급","흡착된 종과 반응해 막을 성장시키고 다음 사이클에서 반응할 표면을 만든다."],["두 번째 퍼지","잔류 반응물과 부산물을 제거한다. 깊은 홀에서는 노출과 퍼지의 충분한 시간이 필요하다."]]}
 ];
 function trench(title,thickness,particles="",close=false){
  const [top,wall,bottom]=thickness;
  return svg(title,
   path("M35 66H126V115H274V66H365V143H35Z","ox-si")+
   (top?rect(35,66-top,91,top,"ox-oxide")+rect(274,66-top,91,top,"ox-oxide"):"")+
   (wall?rect(126,66,wall,49,"ox-oxide")+rect(274-wall,66,wall,49,"ox-oxide"):"")+
   (bottom?rect(126,115-bottom,148,bottom,"ox-oxide"):"")+
   (close?path("M126 65Q161 61 190 71H210Q239 61 274 65V78H126Z","ox-oxide")+
    label(200,100,"남은 보이드"):particles+label(62,59-top,"상부")+label(97,95,"측벽")+label(200,134,"바닥"))+
   label(200,158,"트렌치 단면 · 교육용"),165);
 }
 function principleView(){
  return panel("같은 트렌치, 다른 막 피복",
   '<div class="ox-controls"><label>증착 방식 <select data-dep-method>'+methods.map(({name},i)=>'<option value="'+i+'">'+name+'</option>').join("")+'</select></label>'+
   '<button type="button" data-dep-play aria-pressed="false">재생</button>'+
   '<label class="ox-range">공정 단계 <input data-dep-step type="range" min="0" max="3" value="0"></label></div>'+
   '<div data-dep-trench></div><p class="ox-reading" data-dep-stage aria-live="polite"></p><p data-dep-explain></p>'+
   '<p class="dep-readout" data-dep-coverage></p><p class="ox-note">피복 비율은 상부를 100으로 정규화한 교육용 예시다. ALD는 마지막 퍼지까지 한 사이클이며 실제 사이클당 성장량을 나타내지 않는다. PVD·CVD·ALD의 피복은 재료와 구조 및 조건에 따라 달라진다.</p>'+
   sources("pvd","cvd","ald"))+
   panel("피복과 갭필을 따로 보는 이유",trench("트렌치 입구가 닫히고 내부에 보이드가 남은 단면",[10,12,5],"",true)+
    '<p><strong>단차 피복성</strong>은 측벽·바닥 두께가 상부 두께와 얼마나 비슷한지 나타내고, <strong>갭필</strong>은 빈 공간을 얼마나 완전하게 채웠는지를 말해. 입구가 먼저 닫히면 빈 공간(보이드)이나 맞닿는 경계(심)가 남을 수 있어.</p>');
 }
 function bindPrinciple(root){
  const method=root.querySelector("[data-dep-method]"),step=root.querySelector("[data-dep-step]"),play=root.querySelector("[data-dep-play]");
  function draw(){
   const {name,profile,phases}=methods[method.value],index=Number(step.value);
   const amount=name==="ALD"?[0,0,1,1][index]:[0,0,.4,1][index];
   const species=name==="ALD"?["전구체 A","퍼지","반응물 B","퍼지"][index]:name==="PVD"?["Ar 플라즈마","타깃","타깃 원자","형성된 막"][index]:["전구체","활성종","표면 반응","부산물 배기"][index];
   const particles=label(200,24,species)+[146,173,200,227,254].map((x,i)=>dot(x,39+(i%2)*11,3,index%2?"photo-latent":"dep-dopant")).join("");
   root.querySelector("[data-dep-trench]").innerHTML=trench(name+" 박막 형성 단계",profile.map(value=>value*.15*amount),particles);
   const [title,copy]=phases[index];
   step.setAttribute("aria-valuetext",title);
   root.querySelector("[data-dep-stage]").textContent=(index+1)+" / 4 · "+title;
   root.querySelector("[data-dep-explain]").textContent=copy;
   root.querySelector("[data-dep-coverage]").textContent=amount?
    "최종 형상 비교 기준 · 상부 "+profile[0]+" / 측벽 "+profile[1]+" / 바닥 "+profile[2]:"박막 성장 전 · 상부·측벽·바닥 두께는 아직 0";
  }
  const pause=playStages(play,step,draw);
  method.onchange=()=>{pause();step.value="0";draw()};
  draw();
  return pause;
 }
 const chambers=[
  [["타깃","막의 원료를 공급해. 타깃 마모는 웨이퍼로 도달하는 금속 분포에 영향을 줘.",200,47],
   ["마그네트론","타깃 근처에 전자를 오래 머물게 해 방전을 유지하고 스퍼터링 효율을 높여.",287,28],
   ["Ar 플라즈마","Ar 이온이 타깃에 에너지를 전달해 금속 원자를 방출시켜.",139,91],
   ["웨이퍼 바이어스","일부 이온화 PVD 구성에서 입사 이온의 에너지·방향을 조절해. 과하면 재스퍼터링이나 손상이 늘 수 있어.",246,137]],
  [["가스 분배부","웨이퍼 전면에 전구체를 고르게 공급해. 흐름과 전구체 고갈은 두께 편차에 연결돼.",150,50],
   ["RF 전극","가스를 활성화해 낮은 기판 온도에서도 반응을 진행할 수 있게 해. RF와 압력 변화는 조성·응력에도 영향을 줘.",240,69],
   ["웨이퍼 히터","표면 반응 속도와 막질에 영향을 주는 기판 온도를 관리해.",186,140],
   ["배기","부산물과 남은 반응 기체를 배출하고 챔버 압력을 유지해.",338,124]],
  [["전구체 A 밸브","표면을 포화시킬 만큼 A를 공급해. 깊은 구조에서는 내부에 충분히 도달할 시간을 고려해.",118,38],
   ["반응물 B 밸브","별도 공급 라인에서 B를 펄스 주입해 A가 반응한 표면을 다시 바꿔.",280,38],
   ["반응 공간","웨이퍼 온도가 너무 낮으면 응축, 너무 높으면 전구체 분해가 생길 수 있어. 자기제한 거동을 확인해.",202,96],
   ["퍼지·배기","두 공급 단계 사이의 기체와 부산물을 빼내. 퍼지가 부족하면 기상 반응이나 입자가 생길 수 있어.",338,124]]
 ];
 const chamberNames=["PVD","PECVD","ALD"];
 function chamberDrawing(index){
  const hardware=[
   rect(113,40,174,14,"ox-device")+path("M139 30h122 M151 76v45 M201 76v45 M251 76v45","dep-beam")+
    label(200,87,"스퍼터링 입자"),
   rect(99,44,202,13,"ox-device")+path("M105 68H295 M128 74v26 M201 74v26 M272 74v26","dep-beam")+label(200,107,"활성 반응종"),
   path("M118 28V72H168 M280 28V72H232","ox-guide")+dot(151,91,5,"dep-dopant")+dot(230,91,5,"photo-latent")+
    label(200,115,"A와 B를 번갈아 공급")
  ][index];
  return svg(chamberNames[index]+" 챔버 개념도",'<rect class="ox-guide" x="62" y="23" width="256" height="134" rx="12"/>'+
   rect(101,124,198,11,"ox-si")+rect(107,135,186,11,"ox-oxide")+path("M318 124h39","ox-guide")+hardware+
   chambers[index].map(([, ,x,y],i)=>'<g data-ox-marker="'+i+'">'+dot(x,y,9,"")+label(x,y+4,i+1)+'</g>').join(""),172);
 }
 function equipmentView(){
  const tsv=svg("TSV 벽의 절연 라이너, 배리어, 시드와 후속 구리 충진",
   rect(40,47,320,89,"ox-si")+rect(126,47,148,79,"ox-oxide")+rect(135,47,130,70,"etch-stop")+
   rect(142,47,116,63,"photo-resist")+rect(149,47,102,56,"ox-device")+
   label(200,32,"Cu 충진 · 후속 도금")+label(75,98,"Si")+label(200,153,"벽에서 안쪽으로 · 라이너 → 배리어 → 시드"));
  const gaa=svg("나노시트의 네 면을 감싸는 박막",
   [49,89,129].map(y=>rect(99,y-5,202,23,"ox-oxide")+rect(105,y,190,13,"ox-si")).join("")+
   label(200,27,"각 나노시트를 감싸는 기능성 막"),165);
  return panel("방식을 선택해 챔버 내부를 살펴보기",choiceBar("data-dep-chamber","증착 장비",chamberNames)+
   '<div data-dep-chamber-content></div>'+sources("pvd","cvd","ald"))+
   '<div class="ox-grid">'+panel("HBM · TSV의 벽을 먼저 준비",tsv+'<p><strong>절연 라이너 → 배리어·시드 → 구리 충진</strong> 순서를 구분해. 라이너는 실리콘과 금속을 절연하고, 배리어는 확산을 줄이며, 시드는 도금 전류가 흐를 길을 만들어. 이 얇은 층이 연속적으로 형성된 뒤 별도 도금 공정이 홀을 채워.</p>'+sources("tsv","ald"))+
   panel("GAA · 3차원 형상 위의 막",gaa+'<p>나노시트의 윗면·아랫면·옆면에 필요한 유전체나 금속막의 두께가 일정해야 해. 가려진 영역에도 전구체가 도달하고 부산물이 빠져나갈 수 있는지 확인해. 이 요구가 높은 단차 피복성을 가진 증착을 검토하는 이유야.</p>'+sources("ald"))+'</div>'+
   panel("막질을 무엇으로 확인할까?",'<dl class="ox-defs">'+
    '<dt>엘립소미터</dt><dd>빛의 편광 변화를 광학 모델에 맞춰 두께와 굴절률을 추정해. 두께 지도에서 웨이퍼 전면 균일도를 확인해.</dd>'+
    '<dt>단면 SEM/TEM</dt><dd>트렌치 안의 바닥·측벽 피복과 보이드를 보고, TEM은 매우 얇은 층과 계면도 관찰하는 데 활용해.</dd>'+
    '<dt>시트저항</dt><dd>전도성 박막의 전기적 저항(Ω/□)을 확인해. 두께뿐 아니라 저항률·막 연속성도 영향을 주므로 두께 지도와 비교해.</dd>'+
    '<dt>웨이퍼 곡률·조성</dt><dd>곡률 변화로 평균 막 응력을 추정하고, 필요하면 조성 분석으로 불순물과 화학 상태를 확인해. 압력·온도·전구체 조건이 여러 지표를 함께 바꿀 수 있어.</dd></dl>');
 }
 function bindEquipment(root){
  const methods=[...root.querySelectorAll("[data-dep-chamber]")],content=root.querySelector("[data-dep-chamber-content]");
  function select(index){
   methods.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
   const parts=chambers[index];
   content.innerHTML=chamberDrawing(index)+choiceBar("data-dep-part","챔버 구성 요소",parts.map(([name],i)=>(i+1)+". "+name))+
    '<p data-dep-part-copy aria-live="polite"></p>';
   const buttons=[...content.querySelectorAll("[data-dep-part]")],markers=[...content.querySelectorAll("[data-ox-marker]")];
   function selectPart(part){
    buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===part)));
    markers.forEach((marker,i)=>marker.classList.toggle("active",i===part));
    content.querySelector("[data-dep-part-copy]").textContent=parts[part][1];
   }
   buttons.forEach((button,i)=>button.onclick=()=>selectPart(i));
   selectPart(0);
  }
  methods.forEach((button,i)=>button.onclick=()=>select(i));
  select(0);
 }
 const beamline=[
  ["이온 소스","원료에서 도펀트 이온을 만들고 추출해 빔을 형성해."],
  ["분석 자석","자기장 속에서 이온의 궤적을 분리해 원하는 질량 대 전하비의 이온을 골라."],
  ["가속·감속부","전위차로 운동 에너지를 맞춰. 같은 도펀트와 기판을 비교할 때 에너지가 높으면 보통 평균 주입 깊이가 커져."],
  ["웨이퍼 스테이지","웨이퍼를 놓고 빔을 주사해 선량을 맞춰. 틸트·회전으로 결정축과 입사 방향의 관계를 조절해."],
  ["후속 열처리","별도 열처리 장비에서 격자 손상을 완화하고 일부 도펀트를 전기적으로 활성화해. 온도·시간에 따라 농도 분포가 변할 수도 있어."]
 ];
 function implantView(){
  return panel("이온이 웨이퍼에 들어가기까지",'<div class="ox-controls">'+
   '<button type="button" data-imp-play aria-pressed="false">재생</button><label class="ox-range">빔라인 단계 <input type="range" min="0" max="4" value="0" data-imp-step></label></div>'+
   '<div data-imp-beamline></div>'+choiceBar("data-imp-part","이온주입과 후속 열처리",beamline.map(([name])=>name))+
   '<p class="ox-reading" data-imp-stage aria-live="polite"></p><p data-imp-copy></p>'+sources("samsung","implant"))+
   panel("에너지·선량·채널링을 따로 조절하기",
    '<p><strong>에너지(keV)</strong>는 주입 깊이 분포에, <strong>선량(ions/cm²)</strong>은 단위 면적에 넣는 총 이온 수에 관련돼. 아래는 도펀트나 장비를 지정하지 않은 상대 척도야.</p>'+
    '<div class="etch-controls"><label>상대 에너지 <input type="range" min="20" max="80" value="40" data-imp-energy></label>'+
    '<label>상대 선량 <input type="range" min="50" max="160" value="100" data-imp-dose></label>'+
    '<label>빔과 결정축 <select data-imp-angle><option value="tilted">기울인 입사 예</option><option value="aligned">결정축에 가까운 입사 예</option></select></label></div>'+
    '<p data-imp-reading class="ox-reading dep-readout" aria-live="polite"></p><div class="ox-grid"><div data-imp-profile></div><div data-imp-lattice></div></div>'+
    '<p class="ox-note">교육용 모델 · 기울인 입사의 곡선(점선)과 비교해. 결정축에 가까운 입사에서는 일부 이온이 원자열 사이를 더 멀리 지나가 깊은 꼬리가 생길 수 있어. 상대 깊이와 농도는 실제 nm나 접합 깊이를 뜻하지 않아.</p>'+sources("implant","anneal"))+
   panel("열처리 전후를 무엇으로 볼까?",'<dl class="ox-defs">'+
    '<dt>격자 회복</dt><dd>충돌로 생긴 결함을 줄이는 과정이야. 남은 손상은 전기적 특성에 영향을 줄 수 있어.</dd>'+
    '<dt>활성화</dt><dd>도펀트가 전기적으로 기여하는 비율이 달라져. 주입한 원자의 총량과 활성 도펀트의 양을 구분해.</dd>'+
    '<dt>재분포</dt><dd>열처리 중 도펀트가 퍼질 수 있어. 활성화와 별개로 깊이 분포를 전후 비교해.</dd>'+
    '<dt>SIMS와 시트저항</dt><dd>SIMS는 깊이별 화학적 도펀트 농도를 보고, 시트저항은 활성 농도·이동도·분포가 합쳐진 전기적 결과를 보여줘. 두 측정만으로 활성 농도 프로파일을 바로 확정할 수는 없어.</dd></dl>'+
    sources("implant","anneal"));
 }
 function bindImplant(root){
  const stage=root.querySelector("[data-imp-step]"),play=root.querySelector("[data-imp-play]");
  const buttons=[...root.querySelectorAll("[data-imp-part]")];
  function drawStage(){
   const index=Number(stage.value),[name,copy]=beamline[index];
   const x=48+76*index,beam=Math.min(x,276);
   stage.setAttribute("aria-valuetext",name);
   buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
   root.querySelector("[data-imp-stage]").textContent=(index+1)+" / 5 · "+name;
   root.querySelector("[data-imp-copy]").textContent=copy;
   root.querySelector("[data-imp-beamline]").innerHTML=svg("이온 소스부터 후속 열처리까지의 단계",
    path("M48 76H276","ox-dash")+path("M48 76H"+beam,"dep-beam")+
    Array.from({length:5},(_,i)=>dot(48+76*i,76,i===index?10:6,i===index?"dep-dopant":"ox-device")).join("")+
    path("M292 76h43m-6-4 6 4-6 4","ox-guide")+
    label(48,109,"이온 소스")+label(124,109,"분석 자석")+label(200,109,"가속부")+label(276,109,"웨이퍼")+label(352,109,"열처리")+
    label(x,44,index===4?"별도 장비":"이온 빔"),128);
  }
  const pause=playStages(play,stage,drawStage);
  buttons.forEach((button,index)=>button.onclick=()=>{pause();stage.value=index;drawStage()});
  drawStage();
  const energy=root.querySelector("[data-imp-energy]"),dose=root.querySelector("[data-imp-dose]"),angle=root.querySelector("[data-imp-angle]");
  const gaussian=(x,mean,spread)=>Math.exp(-.5*((x-mean)/spread)**2);
  function unitArea(values){
   const area=values.reduce((sum,value,index)=>sum+value*(index===0||index===values.length-1 ? .5 : 1),0);
   return values.map(value=>value/area);
  }
  function drawDistribution(){
   const e=Number(energy.value),d=Number(dose.value),channeled=angle.value==="aligned";
   const mean=12+e*.52,spread=6+e*.055;
   const samples=Array.from({length:101},(_,i)=>i);
   const base=unitArea(samples.map(i=>gaussian(i,mean,spread)));
   const tail=unitArea(samples.map(i=>gaussian(i,mean+17,spread*1.55)));
   const active=base.map((value,i)=>channeled ? .72*value+.28*tail[i] : value);
   const x=i=>60+i*2.98,concentrationY=value=>211-value*7.2;
   const y=value=>concentrationY(value*d*2.5);
   const line=(values,style)=>'<polyline points="'+values.map((value,i)=>x(i)+","+y(value)).join(" ")+'" class="'+style+'"/>';
   const grid=[0,25,50,75,100].map(i=>path("M"+x(i)+" 38V211","ox-dash")+label(x(i),228,i)).join("");
   const concentrations=[0,6,12,18,24].map(value=>{
    const point=concentrationY(value);
    return path("M60 "+point+"H358","ox-dash")+label(42,point+4,value);
   }).join("");
   root.querySelector("[data-imp-profile]").innerHTML=svg("깊이별 화학 농도의 상대 곡선",
    grid+concentrations+path("M60 38V211H358","ox-guide")+
    line(base,"ox-line ox-wet dep-reference")+line(active,"ox-line ox-dry")+
    label(75,25,"상대 농도")+label(210,246,"상대 깊이"),253);
   const crystal=Array.from({length:6},(_,row)=>Array.from({length:6},(_,column)=>
    dot(88+column*43,64+row*24,5,"ox-si")).join("")).join("");
   const beam=channeled?"M194 30V205m-5-6 5 6 5-6":"M151 30L191 84 169 109 205 134m-8-1 8 1-4-7";
   root.querySelector("[data-imp-lattice]").innerHTML=svg("실리콘 원자열과 이온 경로 개념도",
    crystal+path(beam,"dep-beam")+label(200,25,"실리콘 원자열 · 개념도")+
    label(200,224,channeled?"원자열 사이로 더 깊게 이동":"결정축에서 벗어나 산란 가능성 증가"),253);
   energy.setAttribute("aria-valuetext",String(e));dose.setAttribute("aria-valuetext",String(d));
   root.querySelector("[data-imp-reading]").textContent=
    "상대 에너지 "+e+" · 상대 선량 "+d+" · "+(channeled?"깊은 채널링 꼬리 표시":"기울임 기준 곡선과 겹침");
  }
  [energy,dose,angle].forEach(input=>input.oninput=drawDistribution);
  drawDistribution();
  return pause;
 }
 const cases=[
  ["트렌치 가운데 심이나 보이드","단면 SEM에서 입구가 닫혔는데 내부에 빈 영역이 보인다.","입구 쪽 성장 과다, 깊이 방향 전구체 고갈, 시드 불연속 또는 후속 충진 조건.","상·중·하부 막 두께와 입구 개구를 비교한다. 초기 박막 단계와 후속 충진 단계의 별도 단면을 확보해 언제 빈 공간이 시작됐는지 확인한다."],
  ["웨이퍼 가장자리 두께 편차","두께 지도에서 중앙은 목표 안에 있지만 가장자리만 두께가 달라진다.","가스 분포, 가장자리 열 손실, 타깃 마모나 척 상태.","같은 웨이퍼를 다시 측정하고 광학 모델을 확인한다. 가스·온도 기록을 두께 지도와 비교하고 전도막이면 시트저항 지도까지 겹쳐 본다."],
  ["SIMS 농도 곡선의 깊은 꼬리","주입 직후 피크는 비슷하지만 깊은 곳에서 농도가 예상보다 높다.","결정 채널링, 주입 전 스크린막 차이 또는 SIMS 깊이 보정 문제. 열처리 뒤의 시료라면 확산도 고려한다.","주입 직후와 열처리 뒤 시료를 분리하고, 틸트·회전·기판 방향과 스크린막 이력을 비교한다. SIMS의 깊이축을 표준 시료로 확인한다."],
  ["SIMS는 비슷한데 열처리 후 시트저항이 높음","화학적 도펀트 농도는 기준과 유사하지만 시트저항이 증가한다.","낮은 활성화, 잔류 격자 손상에 따른 낮은 이동도, 측정 접촉이나 구조 차이.","같은 구조의 4점 탐침 결과를 다시 확인하고 열 이력을 비교한다. 필요하면 캐리어 농도와 이동도를 별도로 측정해 원인을 구분한다."]
 ];
 function diagnosisView(){
  return panel("측정값을 연결해 원인 좁히기",'<p>단면은 형상, 두께 지도는 위치 편차, SIMS는 화학 농도, 시트저항은 전기적 결과를 보여줘. 두 가지 이상을 비교해 원인 후보를 좁혀.</p>'+
   '<div class="ox-cases">'+cases.map(([title,observed,cause,check])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측 데이터</dt><dd>'+observed+'</dd>'+
    '<dt>가능한 원인</dt><dd>'+cause+'</dd><dt>확인할 측정</dt><dd>'+check+'</dd></dl></details>').join("")+'</div>'+
   '<p class="ox-note">실측값을 사용하지 않은 교육용 사례다.</p>'+sources("cvd","ald","implant","anneal"));
 }
 const views=[[principleView,bindPrinciple],[equipmentView,bindEquipment],[implantView,bindImplant],[diagnosisView]];
 let active=0;
 window.mountDeposition=root=>{
  root.innerHTML='<header class="ox-heading"><h2>증착·이온주입</h2><p>웨이퍼 표면에 막을 쌓고, 내부의 전기적 성질을 조절하는 공정</p></header>'+
   purpose()+'<div class="ox-tabs" role="tablist" aria-label="증착과 이온주입 학습">'+names.map((name,i)=>
    '<button type="button" id="dep-tab-'+i+'" role="tab" aria-controls="dep-content">'+name+'</button>').join("")+
   '</div><div id="dep-content" class="ox-content" role="tabpanel" tabindex="0"></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#dep-content");
  let cleanup;
  function select(index){
   cleanup?.();
   active=index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(index===i));
    button.tabIndex=index===i?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [view,bind]=views[index];
   content.innerHTML=view();
   cleanup=bind?.(content);
  }
  buttons.forEach((button,index)=>{
   button.onclick=()=>{if(index!==active)select(index)};
   button.onkeydown=event=>{
    const next={ArrowLeft:(index+3)%4,ArrowRight:(index+1)%4,Home:0,End:3}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    select(next);
    buttons[next].focus();
   };
  });
  select(active);
 };
})();
 function playStages(button,input,draw){
  let schedule;
  function pause(){clearInterval(schedule);schedule=undefined;button.textContent="재생";button.setAttribute("aria-pressed","false")}
  button.onclick=()=>{
   if(schedule!==undefined){pause();return}
   if(input.value===input.max){input.value="0";draw()}
   button.textContent="일시정지";
   button.setAttribute("aria-pressed","true");
   schedule=setInterval(()=>{
    if(!input.isConnected){pause();return}
    input.value=Number(input.value)+1;
    draw();
    if(input.value===input.max)pause();
   },1200);
  };
  input.oninput=()=>{pause();draw()};
  return pause;
 }
