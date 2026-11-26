(() => {
 const refs={
  samsung:["삼성반도체 · 금속 배선", "https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-7-metal-interconnects-electrical-highways/"],
  plating:["Lam Research · SABRE 구리 전해도금", "https://www.lamresearch.com/product/sabre/"],
  pvd:["Applied Materials · Endura PVD", "https://www.appliedmaterials.com/us/en/product-library/endura-pvd.html"],
  cmp:["Applied Materials · 다마신 CMP와 결함", "https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-solves-critical-copper-challenges-new-mirra/"],
  cobalt:["Applied Materials · 코발트 콘택트와 배선", "https://www.appliedmaterials.com/us/en/product-library/cobalt-product-suite.html"],
  ruthenium:["imec · 루테늄 반다마신 연구", "https://www.imec-int.com/en/articles/semi-damascene-metallization-inflection-point-back-end-line-processing"],
  rc:["Kapur 외 · 미세 Cu 배선 저항 모델", "https://web.stanford.edu/class/ee311/NOTES/Kapur1.pdf"],
  em:["MIT · 구리 배선 신뢰성", "https://dspace.mit.edu/entities/publication/3a94ab34-02ef-4451-94d9-f017e2fa4ca3"],
  package:["Lam Research · 첨단 패키징", "https://www.lamresearch.com/products/our-solutions/packaging-solutions/"]
 };
 const names=["배선 형성 · 듀얼 다마신","장비와 배선 재료","저항·정전용량·지연","결함 분석과 신뢰성"];
 const panel=(title,body)=>'<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg=(title,body,height=165)=>'<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+title+'">'+body+'</svg>';
 const rect=(x,y,w,h,style)=>'<rect class="'+style+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const path=(d,style)=>'<path d="'+d+'" class="'+style+'"/>';
 const text=(x,y,label)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>';
 const sources=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [label,url]=refs[key];return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
 }).join("")+'</div>';
 const legend='<div class="photo-legend"><span class="metal-key-cu">구리·도체</span><span class="metal-key-liner">배리어·라이너·시드</span><span class="metal-key-ild">층간 절연막</span></div>';
 const route=[
  ["콘택트","소자의 단자와 첫 배선층을 수직으로 이어.","M65 153V115"],
  ["하부 금속층 M1","같은 층에서 신호·전원을 옆 방향으로 연결해.","M65 115H144"],
  ["층간 비아","하부 M1과 상부 M2를 수직으로 이어.","M144 115V66"],
  ["상부 금속층 M2","위층에서 다른 위치로 경로를 이어. 그림에서는 반대편 비아와 콘택트를 통해 두 번째 소자에 닿아.","M144 66H260V115H335V153"]
 ];
 function routeDiagram(stage){
  const device=x=>rect(x-27,145,54,22,"ox-si")+rect(x+4,139,14,9,"ox-device");
  return svg("두 소자를 연결하는 콘택트, M1, 비아와 M2",
   rect(33,50,334,94,"ox-oxide")+rect(33,144,334,23,"ox-si")+device(65)+device(335)+
   rect(60,115,10,36,"metal-cu")+rect(330,115,10,36,"metal-cu")+
   rect(56,111,94,9,"metal-cu")+rect(255,111,89,9,"metal-cu")+
   rect(139,65,10,49,"metal-cu")+rect(255,65,10,49,"metal-cu")+rect(132,61,142,10,"metal-cu")+
   route.map(([, ,d],i)=>path(d,i<=stage?"metal-route active":"metal-route")).join("")+
   text(200,40,"상부 배선 M2")+text(193,104,"층간 절연막")+text(108,139,"M1")+text(284,139,"M1")+
   text(65,187,"소자 A")+text(335,187,"소자 B")+text(210,157,"실리콘"),199);
 }
 function purpose(){
  return panel("금속 배선은 왜 할까?",'<p><strong>웨이퍼 위의 소자를 연결해 신호와 전원을 필요한 곳으로 전달하려고</strong> 금속 배선을 만들어. 금속선은 같은 층을, 콘택트와 비아는 위아래를 이어 줘.</p>'+
   '<div class="ox-controls"><button type="button" data-metal-route-play>경로 재생</button>'+
   '<label class="ox-range">연결 단계 <input type="range" min="0" max="3" value="0" data-metal-route-step></label></div>'+
   '<div data-metal-route-drawing></div><p data-metal-route-detail aria-live="polite"></p>'+
   '<p class="ox-note">강조선은 전기적으로 연결된 경로를 순서대로 보여준다. 전자의 이동 속도나 방향을 모사한 그림이 아니다.</p>'+sources("samsung"));
 }
 function playStages(button,control,draw,playLabel="재생"){
  let timer;
  function pause(){
   clearInterval(timer);timer=undefined;
   button.textContent=playLabel;button.setAttribute("aria-pressed","false");
  }
  button.setAttribute("aria-pressed","false");
  button.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(control.value===control.max){control.value="0";draw()}
   button.textContent="일시정지";button.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!control.isConnected){pause();return}
    control.value=Number(control.value)+1;draw();
    if(control.value===control.max)pause();
   },1100);
  };
  control.oninput=()=>{pause();draw()};
  return pause;
 }
 function bindPurpose(root){
  const step=root.querySelector("[data-metal-route-step]"),button=root.querySelector("[data-metal-route-play]");
  function draw(){
   const stage=Number(step.value),[name,description]=route[stage];
   step.setAttribute("aria-valuetext",name);
   root.querySelector("[data-metal-route-drawing]").innerHTML=routeDiagram(stage);
   root.querySelector("[data-metal-route-detail]").textContent=name+" · "+description;
  }
  playStages(button,step,draw,"경로 재생");draw();
 }
 const process=[
  ["층간 절연막 형성","기존 금속층 위에 층간 절연막을 만든다. 아래층 금속은 필요한 위치의 비아를 통해서만 연결한다."],
  ["비아와 트렌치 가공","절연막에 깊은 비아와 얕은 배선 홈을 만든다. 비아 우선 공정은 비아를, 트렌치 우선 공정은 배선 홈을 먼저 가공하는 대표 흐름이다."],
  ["배리어·라이너·시드 형성","배리어는 Cu 확산을 줄이고, 라이너는 재료 조합에 따라 접착·계면 특성을 돕는다. 시드층은 도금에 필요한 연속적인 전도 경로를 제공한다."],
  ["구리 전해도금","전해액 속 Cu 이온을 환원해 홈을 채운다. 이 단계에서 표면의 구리 과잉막이 두 배선을 이어 놓고 있다."],
  ["CMP로 표면 제거","구리 과잉막과 노출된 라이너·배리어를 연마한다. 홈에 들어간 구리가 남고 옆 배선과 전기적으로 분리된다."],
  ["다음 배선층 형성","캡과 다음 절연막을 형성한 뒤 배선·비아 가공을 반복할 수 있다. 어느 층을 연결할지는 비아 위치가 정한다."]
 ];
 const cavities=["M100 55H175V81H150V131H126V81H100Z","M226 55H301V81H276V131H252V81H226Z"];
 function damasceneDrawing(stage){
  const hasGrooves=stage>=1,filled=stage>=3;
  const shells=hasGrooves?cavities.map(d=>path(d,stage===1?"etch-void":"metal-liner")).join(""):"";
  const inner=stage>=2?[
   "M105 55H170V76H145V126H131V76H105Z","M231 55H296V76H271V126H257V76H231Z"
  ].map(d=>path(d,filled?"metal-cu":"etch-void")).join(""):"";
  const seed=stage===2?path("M100 54H175 M226 54H301","dep-beam"):"";
  const overburden=stage===3?rect(35,43,330,13,"metal-cu")+text(200,30,"CMP 전 · 두 홈이 표면 구리로 이어짐"):"";
  const cap=stage===5?rect(35,36,330,19,"ox-oxide")+path("M35 54H365","ox-guide")+text(200,25,"다음 층의 절연막"):"";
  return svg(process[stage][0]+" 단면",rect(35,55,330,76,"ox-oxide")+rect(35,131,330,25,"ox-si")+
   rect(102,131,70,13,"metal-cu")+rect(229,131,70,13,"metal-cu")+shells+inner+seed+overburden+cap+
   (stage===4?text(200,28,"CMP 후 · 구리가 홈에만 남아 배선이 분리됨"):"")+text(200,177,process[stage][0]),186);
 }
 function processView(){
  return panel("같은 단면에서 배선이 남는 순서",
   '<div class="ox-controls"><button type="button" data-metal-process-play>재생</button>'+
   '<label class="ox-range">공정 단계 <input type="range" min="0" max="5" value="0" data-metal-process-step></label></div>'+
   '<div data-metal-process-drawing></div>'+legend+'<p class="ox-reading" data-metal-process-title aria-live="polite"></p><p data-metal-process-detail></p>'+
   '<p class="ox-note">교육용 단면 · 층 두께와 배리어·라이너·시드 구성은 장비, 재료, 공정에 따라 달라진다.</p>'+sources("plating","cmp"))+
   '<div class="ox-grid">'+panel("CMP 직전",damasceneDrawing(3)+'<p>전해도금에서 구리가 홈을 넘쳐 표면 전체를 덮고 있어.</p>')+
   panel("CMP 직후",damasceneDrawing(4)+'<p>절연막 위의 과잉막을 걷어내면 홈 안의 배선만 전기적으로 분리돼 남아.</p>')+'</div>';
 }
 function bindProcess(root){
  const step=root.querySelector("[data-metal-process-step]"),button=root.querySelector("[data-metal-process-play]");
  function draw(){
   const stage=Number(step.value),[title,copy]=process[stage];
   step.setAttribute("aria-valuetext",title);
   root.querySelector("[data-metal-process-drawing]").innerHTML=damasceneDrawing(stage);
   root.querySelector("[data-metal-process-title]").textContent=(stage+1)+" / 6 · "+title;
   root.querySelector("[data-metal-process-detail]").textContent=copy;
  }
  const stop=playStages(button,step,draw);draw();return stop;
 }
 const tools=[
  ["배리어·시드 증착","막이 비아 바닥과 옆면을 연속적으로 덮어야 해. 바닥과 측벽 두께를 단면 TEM으로 비교하고, 시드가 끊기거나 입구가 좁아지는지 확인해.",
   rect(100,29,200,14,"metal-cu")+path("M148 52v42 M200 52v42 M252 52v42","dep-beam")+
   rect(64,100,272,34,"ox-oxide")+path("M150 100H250V128H150Z","metal-liner")+
   path("M157 100H243V121H157Z","etch-void")+text(200,21,"타깃 · 대표 PVD 배치")+text(200,154,"단면의 바닥·측벽 연속성"),["pvd"]],
  ["구리 전해도금 셀","전해액의 Cu 이온을 웨이퍼 표면에서 환원해 구리를 쌓아. 첨가제와 전류 분포를 이용해 바닥부터 채우는 조건을 만들 수 있어. 입구가 먼저 닫히거나 시드가 끊기면 안쪽에 보이드가 남을 수 있어.",
   rect(65,36,270,103,"ox-si")+rect(107,53,186,8,"metal-cu")+rect(96,113,207,15,"ox-oxide")+
   path("M160 113H242V125H160Z","metal-cu")+path("M150 70v34 M200 70v34 M250 70v34","dep-beam")+
   text(200,27,"Cu 이온이 있는 전해액")+text(200,155,"웨이퍼의 시드층을 전극으로 사용"),["plating"]],
  ["CMP 헤드와 패드","캐리어 헤드가 압력을 가하고, 회전 플래튼의 패드와 슬러리가 막을 제거해. 잔류 구리는 종료점과 오버폴리시가 부족할 때 남을 수 있고, 과하게 연마하면 디싱과 침식이 늘 수 있어.",
   rect(108,39,184,36,"ox-device")+rect(116,80,168,9,"ox-si")+
   rect(60,110,280,10,"ox-oxide")+rect(60,121,280,16,"metal-cu")+
   path("M151 77v23 M200 77v23 M249 77v23","dep-beam")+
   text(200,61,"캐리어 헤드 · 압력")+text(322,101,"슬러리")+text(200,155,"패드와 회전 플래튼"),["cmp"]]
 ];
 function cmpDefect(erosion){
  const baseline=path("M44 72H355","ox-dash");
  return svg(erosion?"밀집 배선 영역에서 낮아진 절연막":"절연막 사이에 움푹 파인 구리선",
   (erosion?path("M44 72H125L146 91H254L275 72H355V126H44Z","ox-oxide")+
     [154,186,218].map(x=>rect(x,91,20,35,"metal-cu")).join("")
    :rect(44,72,311,54,"ox-oxide")+path("M137 72Q200 102 263 72V126H137Z","metal-cu"))+
   baseline+text(200,48,erosion?"밀집 영역의 절연막과 배선 높이 저하":"구리선 중앙의 높이 저하")+
   text(200,151,"점선 · 연마 전 기준 높이"),160);
 }
 function levels(){
  const rows=[
   ["칩 내부 BEOL","소자 위 다층 금속선과 비아로 칩 내부 회로를 연결해.","M72 124V100H158V66H264V100H327V124","소자 위 · M1 / 비아 / M2"],
   ["패키징 RDL","패키지의 배선층에서 다이 패드의 위치를 원하는 범프 위치로 재배치해.","M72 106H224V69H328","다이 패드에서 범프 위치로"],
   ["HBM의 TSV","실리콘 다이를 수직으로 관통해 적층 다이 사이의 연결 경로를 만들어.","M195 58V127","실리콘을 통과하는 수직 전극"]
  ];
  return '<div class="ox-apps ox-purposes">'+rows.map(([name,copy,route,caption])=>'<article><h4>'+name+'</h4>'+
   svg(name+" 위치 개념도",rect(46,52,308,82,name.includes("TSV")?"ox-si":"ox-oxide")+
    path(route,"metal-route active")+text(200,152,caption),163)+'<p>'+copy+'</p></article>').join("")+'</div>';
 }
 function equipmentView(){
  return panel("배선을 채우고 분리하는 장비",
   '<div class="ox-part-controls" role="group" aria-label="배선 공정 장비">'+["증착 챔버","전해도금 셀","CMP 헤드"].map((title,i)=>
    '<button type="button" data-metal-tool="'+i+'" aria-pressed="'+(i===0)+'">'+title+'</button>').join("")+
   '</div><div data-metal-tool-content></div>')+
   '<div class="ox-grid">'+panel("디싱 · 금속 중앙이 파임",cmpDefect(false)+'<p>넓은 구리선의 가운데가 주변 절연막보다 낮아져.</p>')+
   panel("침식 · 밀집 영역 전체가 낮아짐",cmpDefect(true)+'<p>조밀한 배선 영역에서 절연막과 배선의 높이가 주변보다 낮아져.</p>')+'</div>'+
   panel("금속은 어디에 쓰일까?",'<dl class="ox-defs">'+
    '<dt>Cu · 구리</dt><dd>칩 내부 다마신 배선의 대표 재료야. 확산을 줄이는 배리어와 전해도금용 시드가 함께 사용될 수 있어.</dd>'+
    '<dt>W · 텅스텐</dt><dd>좁은 콘택트·플러그에 적용된 재료야. 콘택트 전체 저항은 충진 금속뿐 아니라 하부 계면에도 영향을 받아.</dd>'+
    '<dt>Co · 코발트</dt><dd>장비사가 공개한 콘택트와 국부 배선용 통합 공정 사례가 있어. 적용 범위는 제품 설계와 공정에 따라 달라져.</dd>'+
    '<dt>Ru · 루테늄</dt><dd>imec이 미세 배선 저항 저감을 위한 반다마신 연구 결과를 공개했어. 연구 결과의 조건을 각 회사의 양산 배선에 일반화할 수는 없어.</dd></dl>'+sources("cobalt","ruthenium","plating"))+
   panel("같은 금속 연결, 서로 다른 위치",levels()+sources("samsung","package"));
 }
 function bindEquipment(root){
  const buttons=[...root.querySelectorAll("[data-metal-tool]")];
  function select(index){
   buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
   const [name,copy,diagram,links]=tools[index];
   root.querySelector("[data-metal-tool-content]").innerHTML='<h4>'+name+'</h4>'+svg(name+" 개념도",diagram)+
    '<p>'+copy+'</p>'+sources(...links);
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i));select(0);
 }
 const rcVariables=[
  ["length","길이 L",5,100,5,25,"µm"],["width","폭 W",25,150,5,50,"nm"],
  ["height","두께 H",30,180,5,80,"nm"],["space","이웃 배선 간격 S",25,160,5,50,"nm"],
  ["dielectric","상대 유전율 εᵣ",2,4,.2,3,""]
 ];
 function rcValues(length,width,height,space,dielectric){
  const l=length*1e-6,w=width*1e-9,h=height*1e-9,s=space*1e-9;
  const r=1.68e-8*l/(w*h);
  const c=8.8541878128e-12*dielectric*h*l/s;
  return {r,c,tau:r*c*1e12};
 }
 function rcView(){
  return panel("배선이 길고 좁으면 신호는 어떻게 달라질까?",
   '<p class="ox-equation">R = ρL / (W×H)　 C ≈ ε₀εᵣHL/S　 τ = RC</p>'+
   '<div class="etch-controls">'+rcVariables.map(([id,name,min,max,step,value,unit])=>'<label>'+name+' <output data-metal-value="'+id+'">'+value+' '+unit+'</output>'+
    '<input type="range" data-metal-rc="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>').join("")+'</div>'+
   '<p class="ox-reading dep-readout" data-metal-rc-results aria-live="polite"></p><div class="ox-grid"><div data-metal-rc-section></div><div data-metal-rc-plot></div></div>'+
   '<p>R은 길이가 늘거나 단면이 좁아지면 커져. 옆면끼리 마주 보는 배선은 같은 조건에서 간격이 좁거나 유전율이 높을수록 결합 정전용량이 커져. 그림은 옆 선을 교류 접지로 놓은 단일 극 RC의 계단 응답을 보여줘.</p>'+
   '<p class="ox-note">교육용 근사 · Cu 벌크 저항률 1.68×10⁻⁸ Ω·m, 평행한 옆면 한 쌍의 C, 집중 RC 모델을 사용한다. 프린징, 상하층과의 결합, 비아·드라이버·부하, 분포 RC를 생략했다. 실제 미세 배선에서는 배리어가 Cu 단면을 줄이고 표면·결정립 산란이 유효 저항률을 높일 수 있다.</p>'+
   sources("rc"));
 }
 function bindRC(root){
  const controls=[...root.querySelectorAll("[data-metal-rc]")];
  const base=rcValues(...rcVariables.map(row=>row[5]));
  const fmt=value=>value.toLocaleString("ko-KR",{maximumSignificantDigits:4});
  function draw(){
   const values=controls.map((input,index)=>{
    const value=Number(input.value);
    const amount=value+(rcVariables[index][6]?" "+rcVariables[index][6]:"");
    input.setAttribute("aria-valuetext",amount);
    root.querySelector('[data-metal-value="'+input.dataset.metalRc+'"]').textContent=amount;
    return value;
   });
   const [,width,height,space]=values;
   const {r,c,tau}=rcValues(...values);
   const half=tau*Math.log(2);
   root.querySelector("[data-metal-rc-results]").textContent="저항 "+fmt(r)+" Ω · 옆선 결합 "+fmt(c*1e15)+" fF · 50% 도달 "+fmt(half)+" ps";
   const w=width*.67,h=height*.63,s=space*.55,a=200-s/2-w;
   root.querySelector("[data-metal-rc-section]").innerHTML=svg("폭, 두께와 간격을 반영한 두 금속선의 단면",
    rect(38,34,324,143,"ox-oxide")+rect(a,160-h,w,h,"metal-cu")+rect(200+s/2,160-h,w,h,"metal-cu")+
    path("M"+a+" 170h"+w+" M"+(200-s/2)+" 157h"+s,"ox-guide")+
    text(a+w/2,193,"폭 "+width+" nm")+text(200,147,"간격 "+space)+text(200,218,"두께 "+height+" nm · 가로 단면"),228);
   const limit=4*Math.max(tau,base.tau),x=t=>52+t/limit*308,y=v=>177-v*134;
   const curve=(constant,style)=>'<polyline class="'+style+'" points="'+Array.from({length:101},(_,i)=>{
    const t=i*limit/100;return x(t)+","+y(1-Math.exp(-t/constant));
   }).join(" ")+'"/>';
   root.querySelector("[data-metal-rc-plot]").innerHTML=svg("선택 조건과 기본 조건의 50% 신호 도달 시간",
    path("M52 43V177H360 M52 "+y(.5)+"H360","ox-guide")+path("M"+x(half)+" "+y(.5)+"V177","ox-dash")+
    curve(base.tau,"ox-line ox-wet dep-reference")+curve(tau,"ox-line ox-dry")+
    text(31,y(.5)+4,"50%")+text(31,48,"100%")+text(182,25,"출력 전압 · 정규화")+text(206,202,"시간 · 0 – "+fmt(limit)+" ps")+
    text(206,218,"실선 선택값 · 점선 초기값"),228);
  }
  controls.forEach(input=>input.oninput=draw);draw();
 }
 const cases=[
  ["비아 체인 저항 증가","여러 비아를 직렬로 잇는 테스트 구조의 저항이 기준보다 높다.","비아 바닥에 남은 절연막, 시드 불연속, 충진 보이드, 계면 저항 상승.","단일 비아 또는 켈빈 구조의 저항과 체인 저항을 비교한다. 단면 SEM/TEM으로 홀 바닥의 잔류막과 Cu 충진 상태를 확인한다."],
  ["배선 간 단락","분리돼야 할 두 배선 사이에서 낮은 저항이 측정된다.","CMP 뒤에 남은 Cu 과잉막, 국부 충진 잔사, 포토·식각 단계에서 이어진 패턴.","단락 위치를 결함 지도와 겹쳐 본다. 표면 리뷰와 단면을 통해 절연막 위 잔류 구리와 절연막 아래의 패턴 브리지를 구분한다."],
  ["CMP 후 특정 패턴에서 높이 감소","넓은 배선의 중앙이나 조밀한 배열의 높이가 떨어진다.","구리선 자체의 디싱, 패턴 밀집 영역의 침식, 압력·슬러리·오버폴리시 조건.","주변 절연막을 기준으로 단면과 표면 높이 맵을 비교한다. Cu 중앙만 낮으면 디싱, 절연막과 Cu가 함께 낮으면 침식을 의심한다."],
  ["전류 스트레스 후 저항이 점진적으로 증가","초기 저항은 정상이었는데 일정 전류·온도의 스트레스 동안 저항이 오른다.","전류가 흐를 때 금속 원자가 이동하고, 원자 플럭스가 불균일한 곳에 보이드가 생기는 일렉트로마이그레이션이 후보야. 자체 발열과 기존 충진 결함도 영향을 줄 수 있어.","스트레스 전후 저항, 전류 밀도·온도와 저항 상승 시간을 비교한다. 극성과 위치별 단면을 분석해 원래 있던 충진 보이드와 스트레스 중 자란 보이드를 구분한다."]
 ];
 function reliabilityView(){
  const diagram=svg("전류 스트레스 전의 배선과 스트레스 후 비아 근처 보이드",
   rect(40,38,320,50,"ox-oxide")+rect(75,57,250,14,"metal-cu")+rect(98,71,15,15,"metal-cu")+
   rect(40,103,320,50,"ox-oxide")+rect(75,122,250,14,"metal-cu")+rect(98,136,15,15,"metal-cu")+
   path("M96 122Q120 119 133 131Q125 138 108 135L97 136Z","etch-void")+
   path("M121 129L156 110","dep-beam")+text(166,118,"보이드")+text(200,27,"스트레스 전")+text(252,169,"스트레스 후 · 국부 단면 감소"),178);
  return panel("일렉트로마이그레이션 · 금속 원자가 이동할 때",diagram+
   '<p>높은 전류 밀도에서는 이동하는 전자와 금속 원자의 상호작용이 원자 이동을 유도할 수 있어. 이동량이 위치에 따라 달라지면 어느 곳에서는 원자가 부족해 보이드가 자라고, 전류가 지나는 단면이 줄어 저항이 증가해.</p>'+
   '<p class="ox-note">보이드 위치는 구조와 전류 방향, 계면에 따라 달라진다. 그림은 발생 위치를 설명하는 교육용 예다.</p>'+sources("em","rc"))+
   panel("결함별로 확인할 데이터",'<div class="ox-cases">'+cases.map(([title,observation,hypothesis,test])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측 데이터</dt><dd>'+observation+'</dd>'+
    '<dt>가능한 원인</dt><dd>'+hypothesis+'</dd><dt>확인할 측정</dt><dd>'+test+'</dd></dl></details>').join("")+'</div>'+
   '<p class="ox-note">교육용 사례 · 단면은 내부 형상, 전기 측정은 연결의 성능, 높이 지도는 표면의 위치별 변화를 보여준다.</p>'+sources("cmp","em"));
 }
 const views=[[processView,bindProcess],[equipmentView,bindEquipment],[rcView,bindRC],[reliabilityView]];
 let active=0;
 window.mountMetalInterconnect=root=>{
  root.innerHTML='<header class="ox-heading"><h2>금속 배선</h2><p>소자에서 콘택트와 다층 배선을 거쳐 이어지는 연결</p></header>'+
   purpose()+'<div class="ox-tabs" role="tablist" aria-label="금속 배선 공정 학습">'+names.map((name,i)=>
    '<button type="button" id="metal-tab-'+i+'" role="tab" aria-controls="metal-content">'+name+'</button>').join("")+
   '</div><div id="metal-content" class="ox-content" role="tabpanel" tabindex="0"></div>';
  bindPurpose(root);
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#metal-content");
  let cleanup;
  function select(index){
   cleanup?.();active=index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(index===i));
    button.tabIndex=index===i?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [view,bind]=views[index];content.innerHTML=view();
   cleanup=bind?.(content);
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
