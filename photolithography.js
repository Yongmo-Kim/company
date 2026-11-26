(() => {
 const references = {
  samsung:["삼성반도체 · 포토 공정","https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-4-photolithography-laying-the-blueprint/"],
  resist:["ASU NanoFab · 양성·음성 감광막","https://cores.research.asu.edu/semiconductor-device-processing/nanofab/capabilities/lithography/"],
  acid:["Cornell · 감광막의 PAG와 산 확산","https://ecommons.cornell.edu/bitstream/handle/1813/33898/mek97.pdf"],
  track:["TEL · LITHIUS 코터·디벨로퍼","https://www.tel.com/product/lithius.html"],
  optics:["ASML · 투영 렌즈와 반사 거울","https://www.asml.com/technology/lithography-principles/lenses-and-mirrors"],
  rayleigh:["ASML · Rayleigh 해상도 관계식","https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion"],
  nxe:["ASML · EUV 플랫폼","https://www.asml.com/en/products/euv-lithography-systems"],
  focus:["RIT · 초점–노광량 매트릭스와 CD-SEM","https://repository.rit.edu/ritamec/vol10/iss1/2/"],
  inspection:["KLA · 결함 검사와 리뷰","https://ir.kla.com/news-events/press-releases/detail/43/kla-announces-new-defect-inspection-and-review-portfolio"],
  overlay:["ASML · 오버레이와 계측","https://www.asml.com/technology/lithography-principles/measuring-accuracy"]
 };
 const names = ["감광막 패턴 원리","트랙과 노광 장비","해상도와 공정창 비교","계측과 결함 분석"];
 const panel = (title,body) => '<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg = (label,body,height=155) => '<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+label+'">'+body+'</svg>';
 const rect = (x,y,width,height,style) => '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" class="'+style+'"/>';
 const label = (x,y,body) => '<text x="'+x+'" y="'+y+'" text-anchor="middle">'+body+'</text>';
 const sources = (...keys) => '<div class="card-sources">'+keys.map(key=>{
  const [title,url]=references[key];
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
 }).join("")+'</div>';
 const openings = [[117,49],[234,49]];
 const blocked = [[32,85],[166,68],[283,85]];
 const strips = (segments,y,height,style) => segments.map(([x,width])=>rect(x,y,width,height,style)).join("");
 function crossSection(stage,tone="positive"){
  const developed = stage>=4;
  const resist = tone==="positive"?blocked:openings;
  const substrate = rect(32,102,336,32,"ox-si")+label(200,123,"Si 웨이퍼");
  const film = stage===5?strips(blocked,82,20,"ox-oxide"):rect(32,82,336,20,"ox-oxide");
  const pr = developed?strips(resist,60,22,"photo-resist"):rect(32,60,336,22,"photo-resist");
  const latent = stage===2||stage===3?strips(openings,60,22,"photo-latent"):"";
  const exposure = stage===2?strips(blocked,28,8,"ox-device")+
   '<path class="photo-rays" d="M142 20V57m-4-5 4 5 4-5 M259 20V57m-4-5 4 5 4-5"/>'+
   label(200,16,"빛과 마스크의 투영 패턴"):"";
  const caption = ["감광막(PR)을 균일하게 도포","소프트베이크 · 용매 제거","노광 · 감광막에 잠상 형성","노광 후 베이크 · 화학 반응 진행","현상 · 가공할 하부막 노출","식각 · 하부막으로 패턴 전사"][stage];
  return svg(caption,substrate+film+pr+latent+exposure+label(200,151,caption),159);
 }
 function purpose(){
  return panel("포토 공정은 왜 할까?",'<p><strong>웨이퍼의 어느 부분을 가공할지 정하기 위해</strong> 감광막(PR)에 패턴을 만든다. 감광막이 열린 위치를 이용해 다음 공정에서 회로 모양을 하부막에 옮길 수 있다.</p>'+
   '<div class="ox-apps ox-purposes">'+[
    [0,"도포 직후","감광막이 하부막 전체를 덮고 있다."],
    [4,"노광·현상 후","양성 감광막 예시에서 빛을 받은 부분이 열리고 하부막이 드러난다."],
    [5,"다음 식각 후","열린 위치의 하부막이 제거된다. 감광막으로 덮인 부분은 보호된다."]
   ].map(([step,title,body])=>'<article><h4>'+title+'</h4>'+crossSection(step)+'<p>'+body+'</p></article>').join("")+'</div>'+
   '<div class="photo-legend"><span class="photo-legend-pr">감광막</span><span class="photo-legend-film">하부막</span><span class="photo-legend-si">실리콘</span></div>'+sources("samsung","resist"));
 }
 const stages=[
  ["도포","스핀 코터에서 액상 감광제를 펴 바른다. 점도·회전 조건·용매 증발이 막 두께와 균일도를 좌우한다. 다음 단계로 연속적인 감광막을 넘긴다."],
  ["소프트베이크","도포한 막의 용매를 줄이고 막을 안정화한다. 너무 많은 잔류 용매는 화학 반응과 현상 거동을 바꿀 수 있다."],
  ["정렬·노광","정렬 마크로 이전 층과 좌표를 맞춘 뒤 패턴을 투영한다. 이때 생기는 잠상은 노광부의 화학 상태 차이다. 막이 뚫리는 것은 현상 단계다."],
  ["노광 후 베이크","화학증폭형 감광막 예에서 광산발생제(PAG)가 노광 중 만든 산이 베이크 중 반응을 촉진한다. 산 확산이 과도하면 경계가 흐려지고 CD와 선 가장자리 거칠기가 달라질 수 있다."],
  ["현상","양성 공정의 대표 예에서는 노광부가, 음성 공정의 대표 예에서는 비노광부가 제거된다. 남은 감광막이 하부막을 가공하는 다음 공정의 마스크 역할을 한다."]
 ];
 function resistView(){
  return panel("감광막 위에서 일어나는 다섯 단계",'<div class="ox-controls"><label>감광막 예시 <select data-photo-tone><option value="positive">양성</option><option value="negative">음성</option></select></label>'+
   '<button type="button" data-photo-play aria-pressed="false">재생</button>'+
   '<label class="ox-range">공정 단계 <input type="range" data-photo-stage min="0" max="4" step="1" value="0"></label></div>'+
   '<div data-photo-section></div><div class="photo-legend"><span class="photo-legend-pr">감광막</span><span class="photo-legend-latent">노광으로 화학 상태가 바뀐 영역</span><span class="photo-legend-film">하부막</span></div>'+
   '<p class="ox-reading" data-photo-stage-name aria-live="polite"></p><p data-photo-stage-copy></p>'+
   '<p class="ox-note">교육용 단면 · 빛이 도달하는 위치는 양성·음성 예시에서 같다. 그림에 표시된 패턴 극성과 베이크 흐름은 감광막 화학에 따라 달라질 수 있다.</p>'+sources("samsung","resist","acid"));
 }
 function bindResist(root){
  const slider=root.querySelector("[data-photo-stage]");
  const tone=root.querySelector("[data-photo-tone]");
  const play=root.querySelector("[data-photo-play]");
  let timer;
  function draw(){
   const step=Number(slider.value);
   const [name,copy]=stages[step];
   slider.setAttribute("aria-valuetext",name);
   root.querySelector("[data-photo-section]").innerHTML=crossSection(step,tone.value);
   root.querySelector("[data-photo-stage-name]").textContent=(step+1)+" / 5 · "+name;
   root.querySelector("[data-photo-stage-copy]").textContent=copy;
  }
  function pause(){
   clearInterval(timer);
   timer=undefined;
   play.textContent="재생";
   play.setAttribute("aria-pressed","false");
  }
  play.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(slider.value==="4"){slider.value="0";draw()}
   play.textContent="일시정지";
   play.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!slider.isConnected){pause();return}
    slider.value=Number(slider.value)+1;
    draw();
    if(slider.value==="4")pause();
   },1350);
  };
  slider.oninput=()=>{pause();draw()};
  tone.onchange=draw;
  draw();
  return pause;
 }
 const modules=[
  ["스핀 코터","트랙 · 감광제를 회전 중인 웨이퍼에 분배한다. 목표 막 두께와 가장자리 비드, 입자를 확인한다."],
  ["핫·칠 플레이트","트랙 · 코팅 후 용매를 줄이고, 노광 후에는 감광막의 화학 반응을 진행한다. 칠 플레이트에서 정해진 온도로 식혀 열 이력을 맞춘다."],
  ["광원","스캐너 · ArF는 193 nm 엑시머 레이저를, EUV는 13.5 nm 광원을 사용한다."],
  ["레티클","스캐너 · 인쇄할 패턴을 담은 마스크다. 대표 ArF 액침은 투과형, EUV는 다층막 반사형 마스크를 사용한다."],
  ["투영 광학계","스캐너 · 마스크 패턴을 축소해 웨이퍼에 맺는다. ArF 액침에서는 최종 렌즈와 웨이퍼 사이에 물을 두며, EUV는 진공 광로와 다층 반사경을 사용한다."],
  ["웨이퍼 스테이지","스캐너 · 노광 중 웨이퍼를 이동시키고 레티클의 스캔과 동기화한다."],
  ["정렬·초점 측정","스캐너 · 정렬 마크 좌표와 웨이퍼 높이를 측정해 층간 위치와 초점을 보정한다."],
  ["현상·린스","트랙 · 현상액으로 해당 영역의 감광막을 제거하고 린스·건조한다. 현상 편차와 건조 중 패턴 붕괴를 점검한다."]
 ];
 function opticsDiagram(euv){
  return svg(euv?"EUV 반사형 광학계 개념":"ArF 액침 DUV 광학계와 액침수 위치",
   (euv?
    '<path class="photo-rays" d="M62 28L156 51 239 20 279 84 206 126"/>'+
    '<path class="ox-wafer" d="M137 53l40-8 M219 19l40 2 M271 68l17 30"/>'+
    label(72,19,"13.5 nm 광원")+label(105,76,"반사 레티클")+label(296,49,"투영 거울")+label(197,92,"진공 광로")
    :'<path class="photo-rays" d="M170 26v98 M200 26v98 M230 26v98"/>'+
    rect(131,43,138,10,"ox-device")+'<ellipse class="ox-si" cx="200" cy="78" rx="54" ry="13"/>'+
    rect(161,102,78,17,"ox-oxide")+label(200,20,"193 nm ArF 광원")+label(93,52,"투과 레티클")+label(108,82,"투영 렌즈")+label(273,115,"액침수"))+
   '<path class="ox-wafer" d="M42 128H357"/>'+label(200,149,"웨이퍼"),158);
 }
 function equipmentView(){
  return panel("웨이퍼가 트랙과 스캐너 사이를 이동하는 순서",
   '<ol class="photo-flow" aria-label="웨이퍼 이동 경로">'+[
    ["트랙","도포·소프트베이크"],["스캐너","정렬·노광"],["트랙","노광 후 베이크·현상"]
   ].map(([tool,operation],i)=>'<li data-photo-flow="'+i+'" class="'+(i===0?"active":"")+'"><strong>'+tool+'</strong><span>'+operation+'</span></li>').join("")+'</ol>'+
   '<div class="ox-part-controls photo-device-nav" role="group" aria-label="트랙과 스캐너 모듈">'+modules.map(([name],index)=>
    '<button type="button" data-photo-module="'+index+'" aria-pressed="'+(index===0)+'">'+name+'</button>').join("")+
   '</div><p data-photo-module-detail aria-live="polite">'+modules[0][1]+'</p>'+sources("track","optics"))+
   '<div class="ox-grid">'+panel("ArF 액침 DUV",opticsDiagram(false)+
   '<p>193 nm · 투과형 레티클과 굴절 광학계. 최종 렌즈와 웨이퍼 사이의 물로 유효 NA를 높인다.</p>')+
   panel("EUV",opticsDiagram(true)+'<p>13.5 nm · 반사형 레티클과 다층 반사경. EUV 흡수를 줄이기 위해 광로를 진공으로 유지한다.</p>')+'</div>'+
   panel("층간 정렬 오차 · 오버레이",svg("기준 레이어와 새 레이어의 오버레이 타깃 오차",
    '<rect x="132" y="26" width="104" height="88" class="photo-window-cross"/>'+
    '<rect x="163" y="47" width="64" height="57" class="ox-oxide"/>'+
    '<path class="ox-dash" d="M184 20V121 M123 70H243 M195 37V118 M146 75H255"/>'+
    label(67,50,"이전 층 외곽")+label(308,84,"새 층 마크")+label(200,142,"중심 위치 차이 Δx, Δy"))+
    '<p>이전 층과 새 패턴의 상대 위치 오차를 X·Y 성분으로 측정한다. 한 층의 선폭(CD)이 맞아도, 두 층이 어긋나면 콘택트나 배선 연결이 불량해질 수 있다.</p>'+sources("overlay","optics","nxe"));
 }
 function bindEquipment(root){
  const buttons=[...root.querySelectorAll("[data-photo-module]")];
  const flow=[...root.querySelectorAll("[data-photo-flow]")];
  buttons.forEach((button,index)=>button.onclick=()=>{
   buttons.forEach(control=>control.setAttribute("aria-pressed",String(control===button)));
   flow.forEach((step,i)=>step.classList.toggle("active",index===1?i!==1:i===(index===0?0:index===7?2:1)));
   root.querySelector("[data-photo-module-detail]").textContent=modules[index][1];
  });
 }
 const platforms = [
  ["ArF 액침 DUV",193,1.35],["EUV NXE",13.5,.33],["High-NA EUV EXE",13.5,.55]
 ];
 function modelView(){
  return panel("Rayleigh 해상도 비교",
   '<p class="ox-equation">CD ≈ k₁λ / NA</p><p>λ는 광원의 파장, NA는 투영계의 수치개구야. k₁은 패턴과 공정·해상도 향상 기법에 따라 달라지는 무차원 계수야.</p>'+
   '<div class="ox-controls"><label>노광 조건 <select data-photo-platform>'+platforms.map(([name],index)=>'<option value="'+index+'">'+name+'</option>').join("")+'</select></label>'+
   '<label>k₁ <select data-photo-k><option>0.25</option><option selected>0.33</option><option>0.40</option><option>0.50</option></select></label></div>'+
   '<p class="ox-reading photo-values" data-photo-cd aria-live="polite"></p>'+
   '<p class="ox-note">공개 플랫폼의 대표 파장과 NA를 조합한 계산이다. k₁ 조건을 바꿔 값을 비교할 수 있으며, 이 계산값만으로 실제 양산 선폭을 예측할 수는 없다.</p>'+sources("rayleigh","optics","nxe"))+
   panel("초점·노광량 공정창",
    '<p>공정창은 허용 기준을 만족하는 초점·노광량 조합의 범위야. 여기서는 <strong>목표 CD 40 nm ±2 nm</strong>만 기준으로 사용한다. 실제 평가는 측벽·높이·결함 기준도 함께 적용해.</p>'+
    '<div class="ox-controls"><label class="ox-range">상대 초점 <input type="range" min="-100" max="100" value="0" step="10" data-photo-focus></label>'+
    '<label class="ox-range">상대 노광량 <input type="range" min="80" max="120" value="100" step="2" data-photo-dose></label></div>'+
    '<p class="ox-reading photo-values" data-photo-window-value aria-live="polite"></p>'+
    '<div class="ox-grid"><div data-photo-window></div><div data-photo-profile></div></div>'+
    '<p class="ox-note">색칠된 셀은 CD 허용 범위, 테두리가 있는 사각형은 선택한 조건이다. 양성 감광막의 남은 선을 가정한 교육용 데이터이며, 초점·노광량은 상대 척도다.</p>'+sources("focus"));
 }
 function demoCD(focus,dose){
  const relativeFocus=focus/100;
  return 40-.22*(dose-100)+4.5*relativeFocus*relativeFocus+.65*relativeFocus;
 }
 function bindModel(root){
  const platform=root.querySelector("[data-photo-platform]"),factor=root.querySelector("[data-photo-k]");
  const focus=root.querySelector("[data-photo-focus]"),dose=root.querySelector("[data-photo-dose]");
  function resolution(){
   const [,wavelength,na]=platforms[platform.value];
   root.querySelector("[data-photo-cd]").textContent=
    "λ "+wavelength+" nm · NA "+na+" · 계산 CD "+(Number(factor.value)*wavelength/na).toFixed(1)+" nm";
  }
  function windowPlot(){
   const selectedFocus=Number(focus.value),selectedDose=Number(dose.value);
   const cd=demoCD(selectedFocus,selectedDose);
   const meets=Math.abs(cd-40)<=2;
   focus.setAttribute("aria-valuetext",String(selectedFocus));
   dose.setAttribute("aria-valuetext",selectedDose+"%");
   root.querySelector("[data-photo-window-value]").textContent=
    "초점 "+selectedFocus+" · 상대 노광량 "+selectedDose+"% · CD "+cd.toFixed(1)+" nm · "+(meets?"허용 범위 내":"허용 범위 밖");
   const cellX=i=>60+i*14,cellY=i=>190-i*7;
   const cells=Array.from({length:21},(_,row)=>Array.from({length:21},(_,column)=>{
    const passed=Math.abs(demoCD(-100+column*10,80+row*2)-40)<=2;
    return rect(cellX(column),cellY(row),14,7,passed?"photo-window-cell photo-window-pass":"photo-window-cell");
   }).join("")).join("");
   const cursor=rect(cellX((selectedFocus+100)/10),cellY((selectedDose-80)/2),14,7,"photo-window-cross");
   root.querySelector("[data-photo-window]").innerHTML=svg("초점과 노광량별 CD 허용 범위",cells+cursor+
    label(30,54,"120%")+label(30,123,"100%")+label(30,194,"80%")+
    label(67,218,"−100")+label(207,218,"0")+label(347,218,"100")+label(207,240,"상대 초점")+label(207,34,"상대 노광량별 CD 공정창"),250);
   const width=cd*2.7,taper=4+Math.abs(selectedFocus)*.15;
   const left=200-width/2,right=200+width/2;
   root.querySelector("[data-photo-profile]").innerHTML=svg("선택한 조건에서 현상된 감광막 단면",
    rect(40,152,320,55,"ox-si")+rect(40,133,320,19,"ox-oxide")+
    '<path class="photo-resist" d="M'+(left-taper)+' 133L'+left+' 72H'+right+'L'+(right+taper)+' 133Z"/>'+
    '<path class="ox-dash" d="M'+left+' 50V72 M'+right+' 50V72"/><path class="ox-guide" d="M'+left+' 59H'+right+'"/>'+
    label(200,46,"상부 CD "+cd.toFixed(1)+" nm")+label(200,187,"Si 웨이퍼")+label(200,231,"현상 후 감광막 · 개념 단면"),250);
  }
  [platform,factor].forEach(control=>control.oninput=resolution);
  [focus,dose].forEach(control=>control.oninput=windowPlot);
  resolution();
  windowPlot();
 }
 const checks=[
  ["가장자리 선폭 편차","웨이퍼 중앙과 가장자리의 CD가 다르다.","가장자리 PR 두께 차이, 베이크 온도 편차, 웨이퍼 높이 또는 초점 보정 문제.","현상 후 CD 맵을 도포 후 막 두께·베이크 이력·초점 맵과 겹쳐 비교한다. 같은 방향 편차가 모듈을 옮겨도 유지되는지 확인한다."],
  ["필드마다 같은 위치에 결함","노광 필드 안의 같은 좌표에서 결함이 반복된다.","레티클 결함이나 오염, 설계·OPC 취약 패턴, 필드 내 반복 광학 편차.","결함을 웨이퍼 좌표와 레티클 좌표로 겹쳐 보고, 마스크 검사와 동일 패턴의 CD-SEM 결과를 비교한다."],
  ["이전 층과 한 방향으로 어긋남","오버레이 벡터가 여러 필드에서 같은 방향을 가리킨다.","정렬 기준 오프셋, 정렬 마크 비대칭, 장비 매칭 또는 웨이퍼 변형.","X·Y 벡터를 웨이퍼·필드 단위로 분리하고, 다른 마크나 기준 장비의 계측값과 비교한다."],
  ["홀 미개방 또는 브리지","일부 홀에 PR이 남거나 인접한 선끼리 이어진다.","국부 노광량·초점 변동, 레지스트 확률적 변동, 현상 편차 또는 오염.","CD-SEM으로 홀 잔사와 연결부를 확인하고, 초점·노광량 매트릭스 및 결함 위치의 반복성을 비교한다."]
 ];
 const defects=[
  ["CD · 임계 치수","선폭·홀 지름처럼 공정에서 관리하는 치수다. CD-SEM으로 목표 치수와 위치별 편차를 확인한다.",
   rect(97,58,50,57,"photo-resist")+rect(253,58,50,57,"photo-resist")+
   '<path class="ox-guide" d="M97 48H147 M97 42V55 M147 42V55"/>'+label(122,36,"선폭")],
  ["오버레이","서로 다른 층의 패턴이 어긋난 정도다. 오버레이 계측기는 정렬 타깃에서 X·Y 오차를 제공한다.",
   '<rect x="151" y="29" width="80" height="80" class="photo-window-cross"/>'+rect(182,51,61,61,"ox-oxide")+
   '<path class="ox-dash" d="M191 26V117 M212 46V121"/>'+label(295,77,"층간 위치 차이")],
  ["LER · 선 가장자리 거칠기","한쪽 가장자리 위치가 선을 따라 얼마나 흔들리는지 보여줘. CD-SEM 영상에서 가장자리 좌표를 추적한다.",
   '<path class="photo-resist" d="M91 52L115 48 136 54 156 47 176 53 207 50 225 55 254 47 273 52 305 48V105H91Z"/>'+
   '<path class="ox-dash" d="M89 49H311"/>'+label(198,129,"가장자리의 위치 변동")],
  ["브리지","떨어져야 할 감광막 선이 붙어 틈이 막힌 결함이다. 검사가 후보를 찾고 리뷰 영상으로 연결 여부를 확인한다.",
   rect(121,36,36,80,"photo-resist")+rect(243,36,36,80,"photo-resist")+rect(154,65,93,20,"photo-resist")+label(200,135,"두 선이 이어진 부분")],
  ["홀 미개방","떨어져 나가야 할 PR이 홀에 남은 결함이다. 결함 검사와 국부 CD-SEM 리뷰로 열린 홀과 비교한다.",
   rect(80,28,240,86,"photo-resist")+
   '<circle cx="130" cy="71" r="18" class="ox-si"/><circle cx="200" cy="71" r="18" class="ox-si"/><circle cx="270" cy="71" r="14" class="photo-latent"/>'+
   label(130,135,"정상 홀")+label(270,135,"미개방")],
  ["패턴 쓰러짐","현상 후 린스·건조에서 모세관력으로 가늘고 높은 PR 구조가 기울거나 붙는 결함이다.",
   rect(68,105,264,21,"ox-oxide")+
   '<path class="photo-resist" d="M96 105V32h24v73 M178 105l40-72 22 11-41 61 M257 105l-20-53 21-9 24 62"/>'+
   label(108,144,"정상")+label(235,144,"기울거나 서로 붙음")]
 ];
 function metrologyView(){
  return panel("무엇을 측정하고 어떤 결함을 찾나",
   '<div class="ox-apps ox-purposes">'+defects.map(([title,description,diagram])=>
    '<article><h4>'+title+'</h4>'+svg(title+" 교육용 도식",diagram,150)+'<p>'+description+'</p></article>').join("")+'</div>'+
   '<p class="ox-note">CD-SEM은 국부 치수와 형상, 오버레이 계측은 층간 위치, 결함 검사는 웨이퍼 전반의 후보 좌표를 제공한다. 교육용 도식의 색과 축척은 개념 표현이다.</p>'+
   sources("focus","overlay","inspection"))+
   panel("결함 분석 사례 · 교육용 예시",'<div class="ox-cases">'+checks.map(([title,observation,cause,test])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측 데이터</dt><dd>'+observation+'</dd>'+
    '<dt>가능한 원인</dt><dd>'+cause+'</dd><dt>확인할 측정</dt><dd>'+test+'</dd></dl></details>').join("")+'</div>');
 }
 const views=[[resistView,bindResist],[equipmentView,bindEquipment],[modelView,bindModel],[metrologyView]];
 let active=0;
 window.mountPhotolithography=root=>{
  root.innerHTML='<header class="ox-heading"><h2>포토 공정</h2><p>감광막에서 시작해 하부막에 회로 패턴을 옮기는 과정</p></header>'+purpose()+
   '<div class="ox-tabs" role="tablist" aria-label="포토 공정 학습">'+names.map((name,index)=>
    '<button type="button" id="photo-tab-'+index+'" role="tab" aria-controls="photo-content">'+name+'</button>').join("")+
   '</div><div class="ox-content" id="photo-content" role="tabpanel" tabindex="0"></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#photo-content");
  let cleanup;
  function select(index){
   cleanup?.();
   active=index;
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
