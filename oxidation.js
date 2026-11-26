(() => {
 const links = {
  samsung: ["삼성반도체 · 산화 공정", "https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-2-oxidation-to-protect-the-wafer/"],
  growth: ["Mines · 실리콘 소모와 산화막 성장", "https://sif.mines.edu/oxidation/"],
  paper: ["Deal & Grove (1965) · 원 논문", "https://doi.org/10.1063/1.1713945"],
  table: ["옥스퍼드 공개 강의 · 산화 계수 표", "https://indico.global/event/17624/contributions/150820/attachments/69804/135407/Process%20fabrication%20III_EGV.pdf#page=42"],
  thin: ["Massoud & Plummer · 초박막 성장", "https://scholars.duke.edu/publication/686514"],
  furnace: ["Georgia Tech · 산화 장비", "https://sums.gatech.edu/articles/ProOxide"],
  rto: ["University of Kentucky · 급속 열처리 장비", "https://cense.engr.uky.edu/equipment/rapid-thermal-processing"],
  cv: ["Tektronix · 게이트 절연막 C–V 계측", "https://www.tek.com/en/documents/application-note/gate-dielectric-capacitance-voltage-characterization-using-model-4200"],
  highk: ["Intel · High-k 게이트 절연막 연구", "https://www.intel.com/pressroom/kits/advancedtech/doodle/ref_HiK-MG/high-k.htm"],
  films: ["Cornell NanoScale Facility · 산화 및 박막", "https://www.cnf.cornell.edu/sites/default/files/inline-files/CNFNanoCoursesSection3.pdf"]
 };
 const tabs = ["산화막 성장 원리", "건식·습식 산화와 장비", "성장 모델과 조건 비교", "막질·계측·결함 분석"];
 const sources = (...keys) => '<div class="card-sources">'+keys.map(key => {
  const [title, url] = links[key];
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
 }).join("")+'</div>';
 const panel = (title, body) => '<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg = (label, body, height = 250) =>
  '<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+label+'">'+body+'</svg>';
 const text = (x, y, label, attributes = "") => '<text x="'+x+'" y="'+y+'" '+attributes+'>'+label+'</text>';
 function purposeView() {
  const center = 'text-anchor="middle"';
  const insulation = svg("게이트 전극과 실리콘 채널을 분리하는 산화막 단면",
   '<rect class="ox-si" x="28" y="83" width="344" height="48" rx="4"/>'+
   '<rect class="ox-oxide" x="125" y="63" width="150" height="20"/>'+
   '<rect class="ox-device" x="125" y="31" width="150" height="32" rx="3"/>'+
   '<path class="ox-purpose-field" d="M153 58v40l-4-5m4 5 4-5 M200 58v40l-4-5m4 5 4-5 M247 58v40l-4-5m4 5 4-5"/>'+
   text(200,49,"게이트 전극",center)+text(199,76,"SiO₂",center)+text(200,119,"Si 채널",center),148);
  const masking = svg("산화막이 열린 부분에만 이온이 주입되는 단면",
   '<rect class="ox-si" x="28" y="88" width="344" height="43" rx="4"/>'+
   '<path class="ox-oxide" d="M28 61H142V88H28Z M258 61H372V88H258Z"/>'+
   '<path class="ox-purpose-ion" d="M78 39v17l-4-5m4 5 4-5 M175 39v57l-4-5m4 5 4-5 M200 39v61l-4-5m4 5 4-5 M225 39v57l-4-5m4 5 4-5 M322 39v17l-4-5m4 5 4-5"/>'+
   '<ellipse class="ox-device" cx="200" cy="112" rx="43" ry="8"/>'+
   text(200,28,"이온 주입",center)+text(85,78,"보호막",center)+text(314,78,"보호막",center)+text(200,143,"열린 영역에 주입",center),148);
  const sacrifice = svg("손상된 실리콘을 산화막으로 바꾸고 제거하는 세 단계 단면",
   '<path class="ox-si" d="M20 81H122V118H20Z M149 96H251V118H149Z M278 96H380V118H278Z"/>'+
   '<path class="ox-device" d="M20 81H122V96H20Z"/>'+
   '<path class="ox-oxide" d="M149 62H251V96H149Z"/>'+
   '<path class="ox-dash" d="M14 81H127 M144 81H256 M273 81H386"/>'+
   text(71,48,"손상된 표면",center)+text(200,48,"산화막 성장",center)+text(329,48,"산화막 제거",center)+
   text(135,108,"→",center)+text(264,108,"→",center)+text(200,139,"점선 · 산화 전 표면",center),148);
  const purposes = [
   ["칩에 남겨서 절연",insulation,"게이트와 실리콘 채널 사이에 절연막을 두면 전류 누설을 억제하면서, 게이트 전기장으로 채널의 전류를 조절할 수 있어."],
   ["가공할 곳만 열어 두기",masking,"산화막에 창을 내면 열린 부분에만 이온을 주입할 수 있어. 덮인 부분을 보호하려면 이온의 종류와 에너지에 맞춰 산화막 두께를 정해야 해."],
   ["손상된 표면층 제거",sacrifice,"손상된 실리콘 표면층을 산화막으로 바꾼 뒤 그 막을 벗겨내면, 산화에 소모된 실리콘 깊이만큼 원래 표면층을 제거할 수 있어. 이게 희생 산화야."]
  ];
  return panel("산화 공정은 왜 할까?",
   '<p>실리콘 표면 일부를 산소나 수증기와 반응시켜 <strong>이산화규소(SiO₂)</strong>를 만든다. 이 막을 어디에 쓰느냐에 따라 필요한 두께와 막질이 달라져.</p>'+
   '<div class="ox-apps ox-purposes">'+purposes.map(([title,diagram,description])=>
    '<article><h4>'+title+'</h4>'+diagram+'<p>'+description+'</p></article>').join("")+'</div>'+
   '<p><strong>어떤 산화 방식을 고를까?</strong> 얇은 막의 두께를 세밀하게 맞출 때는 성장 속도가 느린 건식을, 두꺼운 보호막을 빠르게 만들 때는 습식을 검토해. 아래 탭에서 막이 자라는 원리와 두 방식의 차이를 볼 수 있어.</p>'+
   sources("samsung","growth"));
 }
 const stages = [
  "공급 · 퍼니스의 O₂ 또는 H₂O가 웨이퍼 표면까지 이동한다. 웨이퍼 둘레의 기체 흐름이 충분하지 않으면 표면 농도가 벌크 기체 농도와 달라질 수 있다.",
  "확산 · 표면에 도달한 산화종이 기존 SiO₂ 내부를 통과한다. 막이 두꺼워질수록 계면까지 가는 경로가 길어지고 농도 구배에 따른 전달 저항이 커진다.",
  "계면 반응 · 산화종이 Si/SiO₂ 계면에서 실리콘과 반응한다. 습식 반응에서 생성되는 H₂는 반응 영역 밖으로 이동한다.",
  "성장 · 실리콘이 소모되면서 계면은 아래로 이동한다. 생성된 SiO₂가 차지하는 부피가 더 커서 기체 쪽 표면은 위로 올라간다."
 ];
 const applications = [
  ["게이트 산화막", "게이트 전극 형성 전 채널 위에 절연층을 만든다. 낮은 계면 결함과 누설, 목표 전기적 두께가 중요하다.", "게이트 전극", "SiO₂"],
  ["스크린 산화막", "이온주입 전에 얇게 형성한다. 입사 이온의 산란으로 결정 채널링을 줄이고 표면을 보호할 수 있다. 막 두께는 주입 깊이와 선량에 영향을 준다.", "↓ 이온주입 ↓", "스크린막"],
  ["패드 산화막", "질화막 형성 전 Si 위에 깐다. 예를 들어 소자 격리 플로에서 질화막과 Si 사이 응력 및 계면 상태를 관리한다.", "Si₃N₄", "패드막"],
  ["희생 산화막", "표면 손상이나 오염이 있는 Si 일부를 산화시킨 후 해당 막을 제거한다. 제거 전후 Si 치수 변화도 관리한다.", "성장 → 제거", "희생막"],
  ["High-k 게이트 스택", "Hf계 high-k 막과 Si 쪽의 얇은 SiOₓ 계면층을 함께 사용할 수 있다. 각 층이 직렬 유전체로 작용하므로 물리적 두께와 등가 산화막 두께(EOT)가 달라진다.", "High-k", "계면층"]
 ];
 function growthView() {
  return panel("산화종에서 SiO₂ 계면까지",
   '<div class="ox-controls"><label>산화 분위기 <select data-growth-gas><option value="dry">건식 O₂</option><option value="wet">습식 H₂O</option></select></label>'+
   '<button type="button" data-ox-play aria-pressed="false">재생</button><label class="ox-range">학습 시간 <input type="range" min="0" max="100" value="0" data-growth-time></label></div>'+
   '<div data-growth-svg></div><p class="ox-reading" data-growth-readout></p><p data-growth-stage></p>'+
   '<p class="ox-note">색과 입자 이동 속도, 시간 및 단면 축척은 학습용 표현이다. 약 44%의 Si 소모 비율은 평탄한 실리콘의 열산화에 대한 부피 환산값이다.</p>'+sources("samsung","growth"))+
   '<div class="ox-grid">'+panel("건식 반응", '<p class="ox-equation">Si + O₂ → SiO₂</p><p>기체에서 공급된 산소가 산화막을 통과한 후 기판과 반응한다. 열산화는 기판의 Si를 산화막에 포함시킨다.</p>')+
   panel("습식 반응", '<p class="ox-equation">Si + 2H₂O → SiO₂ + 2H₂</p><p>수증기가 산화제로 작용한다. 막 성장과 함께 생성된 수소는 반응 영역 밖으로 이동한다.</p>')+'</div>'+
   panel("열산화와 산화막 증착의 차이",
    '<dl class="ox-defs"><dt>열산화</dt><dd>Si/SiO₂ 계면에서 기판 Si를 소비하며 막이 자란다. Si 위에 양질의 계면이 필요할 때 고려한다.</dd>'+
    '<dt>CVD</dt><dd>기체 전구체가 표면에서 연속 반응해 산화막을 쌓는다. 산화막을 만드는 Si는 주로 전구체에서 공급되므로 열산화의 44% 소모식을 적용할 수 없다.</dd>'+
    '<dt>ALD</dt><dd>전구체를 번갈아 공급하고 퍼지해 표면 반응을 반복한다. 막 두께와 깊은 구조의 피복을 제어하는 데 유리하며 초기 핵생성과 계면 반응을 따로 평가한다.</dd></dl>'+sources("films"))+
   panel("공정 흐름에서 산화막이 맡는 역할",'<div class="ox-apps">'+applications.map(([name,description,top,film]) =>
    '<article><h4>'+name+'</h4>'+svg(name+' 단면',
     '<rect class="ox-si" x="80" y="55" width="240" height="38"/><rect class="ox-oxide" x="80" y="40" width="240" height="15"/>'+
     '<rect class="ox-device" x="80" y="15" width="240" height="25"/>'+text(200,32,top,'text-anchor="middle"')+
     text(200,52,film,'text-anchor="middle" class="ox-small"')+text(200,79,"Si 기판",'text-anchor="middle"'),100)+
     '<p>'+description+'</p></article>').join("")+'</div>'+sources("films","highk"));
 }
 function bindGrowth(root) {
  const input = root.querySelector("[data-growth-time]");
  const gas = root.querySelector("[data-growth-gas]");
  const play = root.querySelector("[data-ox-play]");
  const asset = root.querySelector("[data-growth-svg]");
  const readout = root.querySelector("[data-growth-readout]");
  const stage = root.querySelector("[data-growth-stage]");
  let frame;
  function draw() {
   const progress = Number(input.value) / 100;
   const thickness = 100 * progress;
   const top = 135 - thickness * .56, bottom = 135 + thickness * .44;
   const steps = ["표면으로 공급", "산화막 내부 확산", "Si/SiO₂ 계면 반응", "막 성장 및 계면 이동"];
   const step = Math.min(3,Math.floor(progress * 4));
   const gasName = gas.value === "wet" ? "H₂O" : "O₂";
   const particles = [0,.31,.61].map((offset,index) => {
    const y = 33 + ((progress * 5 + offset) % 1) * (bottom - 33);
    return '<circle class="ox-particle" cx="'+(122+index*46)+'" cy="'+y+'" r="5"/>';
   }).join("");
   asset.innerHTML = svg("산화막 표면과 실리콘 계면이 이동하는 단면",
    '<rect class="ox-si" x="50" y="'+bottom+'" width="218" height="'+(220-bottom)+'"/>'+
    '<rect class="ox-oxide" x="50" y="'+top+'" width="218" height="'+(bottom-top)+'"/>'+
    '<path class="ox-dash" d="M35 135H276"/><path class="ox-guide" d="M268 '+top+'H280V78H288 M268 '+bottom+'H280V181H288"/>'+
    particles+text(50,25,gasName+' · 기체 영역')+text(290,82,"SiO₂ 표면")+text(290,139,"원래 Si 표면")+
    text(290,185,"Si/SiO₂ 계면")+text(68,212,"Si 기판")+text(50,240,steps[step]));
   readout.textContent = "형성된 SiO₂ "+thickness+" nm · Si 소모 약 "+(thickness*.44).toFixed(1)+" nm · 표면 상승 약 "+(thickness*.56).toFixed(1)+" nm";
   stage.textContent = stages[step];
  }
  function pause() {
   cancelAnimationFrame(frame);
   frame = undefined;
   play.textContent = "재생";
   play.setAttribute("aria-pressed","false");
  }
  play.onclick = () => {
   if(frame !== undefined) { pause(); return; }
   if(Number(input.value) === 100)input.value = 0;
   const initial = Number(input.value),start = performance.now();
   play.textContent = "일시정지";
   play.setAttribute("aria-pressed","true");
   function tick(now) {
    if(!input.isConnected) { pause(); return; }
    input.value = Math.min(100,Math.floor(initial+(now-start)/100));
    draw();
    if(Number(input.value) === 100)pause();
    else frame = requestAnimationFrame(tick);
   }
   frame = requestAnimationFrame(tick);
  };
  input.oninput = () => { pause(); draw(); };
  gas.onchange = draw;
  draw();
 }
 const furnaceParts = [
  ["가스 유입부", "유량 제어기로 O₂ 또는 수증기 공급 계통의 유량을 관리한다. 수증기 분압과 산화 분위기 전환 시점이 성장에 영향을 준다.", 190, 29],
  ["석영 튜브", "고온 공정 공간을 형성한다. 튜브 내부 오염, 누설과 표면 침착물은 입자와 분위기 편차로 이어질 수 있다.", 91, 85],
  ["웨이퍼 보트", "여러 웨이퍼를 높이별로 지지한다. 보트 위치, 웨이퍼 간격과 더미 웨이퍼가 열 및 기체 전달에 영향을 준다.", 186, 124],
  ["가열 구역", "상·중·하 구역의 히터가 축방향 온도 편차를 줄인다. 설정 온도와 웨이퍼의 실제 온도 이력은 구분해서 평가한다.", 52, 124],
  ["온도 센서", "열전대로 가열 구역 온도를 측정해 제어기에 전달한다. 보정 상태와 설치 위치에 따라 웨이퍼 온도와 편차가 있을 수 있다.", 288, 128],
  ["배기부", "남은 산화제와 부산물이 빠져나간다. 배기·압력 안정성과 역류 가능성은 공정 분위기 재현성에 영향을 준다.", 193, 217]
 ];
 function equipmentView() {
  const tube = svg("수직 배치 산화 퍼니스 단면",
   '<rect class="ox-device" x="45" y="51" width="34" height="140" rx="8"/>'+
   '<rect class="ox-device" x="249" y="51" width="34" height="140" rx="8"/>'+
   '<rect class="ox-guide" x="90" y="45" width="148" height="157" rx="16"/>'+
   '<path class="ox-guide" d="M190 13V45 M193 202V230 M233 128H290 M125 74V177H204V74"/>'+
   [85,102,119,136,153,170].map(y=>'<path class="ox-wafer" d="M120 '+y+'H214"/>').join("")+
   furnaceParts.map(([name,,x,y],index)=>'<g data-ox-marker="'+index+'"><circle cx="'+x+'" cy="'+y+'" r="9"/>'+
    text(x,y+4,index+1,'text-anchor="middle" class="ox-small"')+'</g>').join(""));
  const rto = svg("램프 가열식 급속 열산화 장비 단면",
   '<rect class="ox-guide" x="32" y="22" width="336" height="151" rx="12"/>'+
   [85,140,195,250,305].map(x=>'<circle class="ox-particle" cx="'+x+'" cy="54" r="8"/><path class="ox-dash" d="M'+x+' 67v43"/>').join("")+
   '<path class="ox-wafer" d="M71 119H330"/><path class="ox-guide" d="M111 120V147 M294 120V147 M201 147V126"/>'+
   text(43,41,"램프 어레이")+text(78,111,"단일 웨이퍼")+text(211,154,"온도 관측부"),185);
  return '<div class="ox-grid">'+panel("수직 배치 퍼니스",tube+
   '<div class="ox-part-controls" role="group" aria-label="퍼니스 구성 요소">'+furnaceParts.map(([name],i)=>
    '<button type="button" data-ox-part="'+i+'" aria-pressed="'+(i===0)+'">'+(i+1)+'. '+name+'</button>').join("")+
   '</div><p data-ox-part-detail aria-live="polite">'+furnaceParts[0][1]+'</p>'+sources("furnace"))+
   panel("급속 열산화 RTO",rto+'<p>램프로 웨이퍼 한 장을 빠르게 가열·냉각하는 구성의 예다. 고온 유지 시간을 줄여 접합 도펀트가 퍼지는 등 후속 열 영향을 줄일 수 있다.</p>'+
   '<p>퍼니스는 한 회에 여러 장을 처리하고 배치 내 균일도가 중요하다. RTO의 생산성은 가열 시간 외에 한 장씩 이송하는 시간과 장비 구성에 좌우된다. 급격한 온도 변화에서는 방사율 보정과 웨이퍼 가장자리 열 손실을 확인한다.</p>'+sources("rto"))+'</div>'+
   panel("조건을 같게 두면 무엇이 달라지나",
    '<div class="ox-compare"><article><h4>같은 온도 · 같은 시간</h4><p>공개된 모델 조건에서 습식의 막이 더 두껍게 성장한다. 막 내부 산화종 농도와 확산이 성장률에 영향을 준다. 건식은 성장 속도가 느려 얇은 막의 목표 두께를 제어하기 좋다.</p></article>'+
    '<article><h4>같은 목표 두께</h4><p>같은 온도라면 습식은 목표 두께까지의 고온 유지 시간이 짧은 경우가 많다. 전체 열 예산은 승온·냉각도 포함한다. 전기적 민감도가 높은 계면에서는 건식 산화와 후속 열처리 조건을 함께 검토한다.</p></article>'+
    '<article><h4>공정 선택 예</h4><p>얇은 계면 절연막에서는 두께 제어와 계면 품질을 우선한다. 두꺼운 보호·마스킹막에서는 성장 시간과 처리량의 비중이 커진다. 누설, 절연 파괴, 응력과 후속 공정 호환성을 함께 확인한다.</p></article></div>'+
    sources("samsung","growth"));
 }
 function bindEquipment(root) {
  const selectPart = button => {
   const index = Number(button.dataset.oxPart);
   root.querySelectorAll("[data-ox-part]").forEach(part=>part.setAttribute("aria-pressed",String(part===button)));
   root.querySelectorAll("[data-ox-marker]").forEach(marker=>marker.classList.toggle("active",Number(marker.dataset.oxMarker)===index));
   root.querySelector("[data-ox-part-detail]").textContent = furnaceParts[index][1];
  };
  root.querySelectorAll("[data-ox-part]").forEach(button=>button.onclick=()=>selectPart(button));
  selectPart(root.querySelector("[data-ox-part]"));
 }
 // Deal–Grove table for Si (111): [A in µm, B in µm²/h].
 const coefficients = {
  1000: [[.165,.0117],[.226,.287]],
  1100: [[.090,.027],[.110,.510]],
  1200: [[.040,.045],[.050,.720]]
 };
 const format = (number,digits=1) => number.toLocaleString("ko-KR",{maximumFractionDigits:digits});
 function modelView() {
  return panel("Deal–Grove 성장 모델",
   '<p class="ox-equation">x² + Ax = B(t + τ)</p>'+
   '<dl class="ox-defs"><dt>x, xᵢ (µm)</dt><dd>현재 및 초기 막 두께</dd><dt>t, τ (h)</dt><dd>등온 산화 시간과 초기막의 등가 시간. τ = (xᵢ² + Axᵢ) / B.</dd>'+
   '<dt>A (µm)</dt><dd>선형항과 포물선항의 상대 크기를 정하는 길이 척도</dd>'+
   '<dt>B (µm²/h)</dt><dd>포물선 성장 계수. B/A (µm/h)는 얇은 막에서의 선형 성장률이다.</dd></dl>'+
   '<p>성장률은 dx/dt = B/(A + 2x)다. x ≪ A이면 계면 반응 쪽 저항의 영향이 커지고, x ≫ A이면 막 내부 확산 저항이 지배적이다. 그래프의 다이아몬드는 x = A인 비교 지점이며 실제 전환은 연속적이다.</p>'+sources("paper","table","thin"))+
   panel("건식·습식 성장 곡선",
    '<div class="ox-controls"><label>온도 <select data-ox-temp><option>1000</option><option>1100</option><option>1200</option></select> °C</label>'+
    '<label>초기막 <select data-ox-initial><option>30</option><option>5</option><option>100</option></select> nm</label>'+
    '<label class="ox-range">산화 시간 <input data-ox-time type="range" min="0" max="240" value="60"></label>'+
    '<label>목표 두께 <select data-ox-target><option>100</option><option selected>250</option><option>500</option><option>1000</option></select> nm</label></div>'+
    '<div class="ox-chart-key"><span class="ox-key-dry">건식 O₂</span><span class="ox-key-wet">습식 H₂O</span><span>◆ x = A</span><span>│ 선택 시간</span></div>'+
    '<div data-ox-chart></div><div data-ox-model-results></div>'+
    '<p class="ox-note">Si (111) · 건식 O₂ 분압 1 atm · 습식 H₂O 분압 약 640 Torr. 공개 계수의 온도만 제공하며 초기막을 두 분위기에서 같게 놓고 τ를 계산한다. 원 논문의 건식 초기 지연 보정값을 그대로 사용하지 않는다.</p>'+
    '<p class="ox-note">교육용 등온 계산이다. 특히 30 nm 미만의 초기 건식 산화에서는 성장률이 모델보다 빠를 수 있다. 승온·냉각, 결정 방향, 도핑과 공정 장비 조건은 이 계산에 포함되지 않는다.</p>'+sources("paper","table","thin"));
 }
 function bindModel(root) {
  const temp = root.querySelector("[data-ox-temp]");
  const initial = root.querySelector("[data-ox-initial]");
  const time = root.querySelector("[data-ox-time]");
  const target = root.querySelector("[data-ox-target]");
  function draw() {
   const start = Number(initial.value)/1000,minute = Number(time.value),goal = Number(target.value)/1000;
   const curves = coefficients[temp.value].map(([a,b],i)=>{
    const offset = start*start+a*start;
    const thickness = minutes => (Math.sqrt(a*a+4*(b*minutes/60+offset))-a)/2;
    const minutesAt = value => ((value*value+a*value-offset)/b)*60;
    return {a,b,thickness,minutesAt,kind:i?"wet":"dry",name:i?"습식 H₂O":"건식 O₂"};
   });
   const limit = Math.ceil(Math.max(...curves.map(curve=>curve.thickness(240)))*10)/10;
   const x = value => 53+value/240*322;
   const y = value => 212-value/limit*180;
   const grid = Array.from({length:5},(_,i)=>{
    const elapsed = i*60,value = limit*i/4;
    return '<path class="ox-dash" d="M53 '+y(value)+'H375 M'+x(elapsed)+' 32V212"/>'+
     text(48,y(value)+4,format(value*1000,0),'text-anchor="end"')+
     text(x(elapsed),229,elapsed,'text-anchor="middle"');
   }).join("");
   const paths = curves.map(curve=>{
    const points = Array.from({length:61},(_,i)=>x(i*4)+","+y(curve.thickness(i*4))).join(" ");
    const cross = curve.minutesAt(curve.a);
    const marker = cross>=0&&cross<=240?'<text class="ox-model-marker ox-'+curve.kind+'" x="'+x(cross)+'" y="'+(y(curve.a)+4)+'" text-anchor="middle">◆</text>':"";
    return '<polyline class="ox-line ox-'+curve.kind+'" points="'+points+'"/>'+marker+
     '<circle class="ox-model-marker ox-'+curve.kind+'" cx="'+x(minute)+'" cy="'+y(curve.thickness(minute))+'" r="4"/>';
   }).join("");
   root.querySelector("[data-ox-chart]").innerHTML = svg("건식·습식 산화막 두께와 산화 시간 그래프",
    grid+text(28,19,"두께 (nm)")+text(214,246,"산화 시간 (분)",'text-anchor="middle"')+
    '<path class="ox-guide" d="M53 32V212H375 M'+x(minute)+' 32V212"/>'+paths);
   const result = curves.map(curve=>{
    const thickness = curve.thickness(minute);
    const toGoal = curve.minutesAt(goal);
    return '<article><h4>'+curve.name+'</h4><p class="ox-reading">'+format(thickness*1000)+' nm</p>'+
     '<p>목표 '+format(goal*1000,0)+' nm · '+(toGoal<=0?"초기막이 목표에 도달함":format(toGoal)+'분')+'</p>'+
     '<p>A '+curve.a+' µm · B '+curve.b+' µm²/h · B/A '+format(curve.b/curve.a,3)+' µm/h</p></article>';
   }).join("");
   root.querySelector("[data-ox-model-results]").innerHTML =
    '<h4>'+temp.value+' °C에서 '+minute+'분 산화</h4><div class="ox-compare">'+result+'</div>';
  }
  [temp,initial,time,target].forEach(input=>input.oninput=draw);
  draw();
 }
 const cases = [
  ["웨이퍼 가장자리만 얇음","교육용 두께 지도에서 중앙은 100 nm, 가장자리는 93–96 nm다.","가장자리 열 손실, 가스 전달 차이, 웨이퍼 취급 또는 두께 측정 시 가장자리 모델의 편향.","동일 위치를 다시 찍어 재현성을 확인한다. 웨이퍼를 회전해 챔버 좌표와 웨이퍼 좌표 중 어느 쪽을 따라가는지 비교하고, 온도와 가스 이력을 확인한다."],
  ["보트 상단·하단 두께가 다름","교육용 슬롯 평균은 상단 105 nm, 중앙 101 nm, 하단 96 nm다.","축방향 온도 프로파일, 산화종 소비에 따른 농도 변화, 로딩과 더미 구성 차이.","수직 위치별 온도 및 유량 기록과 슬롯 맵을 맞춘다. 같은 웨이퍼 그룹의 위치를 바꿔 차이가 슬롯을 따라가는지 확인한다."],
  ["목표 두께는 맞는데 누설 증가","교육용 사례에서 평균 두께는 목표 범위지만 같은 전계에서 전류 밀도 J가 증가한다.","국부 박막부, 전기적 결함, 오염, 전극 가장자리 누설 또는 테스트 구조 차이.","같은 면적·전계를 사용해 J–E를 비교한다. 두께 맵, 다중 주파수 C–V, 파괴 전계 분포와 전극 면적·둘레 의존성을 교차 확인한다."],
  ["산화 후 특정 위치에 결함 반복","교육용 결함 맵에서 웨이퍼 노치 기준 같은 위치에 점 결함이 반복된다.","보트 접촉, 로봇 이송, 앞 공정 결함과 장비 내부 입자 낙하.","산화 전후 결함 지도를 정렬하고 형상 리뷰를 한다. 장비 좌표, 슬롯 번호와 로봇 경로를 교차해 접촉·오염 발생 시점을 좁힌다."]
 ];
 function metrologyView() {
  const map = svg("교육용 타원편광 두께 지도",
   '<circle class="ox-device" cx="200" cy="97" r="66"/><circle class="ox-oxide" cx="200" cy="97" r="48"/><circle class="ox-si" cx="200" cy="97" r="32"/>'+
   text(200,101,"100 nm",'text-anchor="middle"')+text(200,46,"93–96 nm",'text-anchor="middle"')+
   text(200,182,"예시 · 가장자리 박막화",'text-anchor="middle"'),193);
  const cv = svg("교육용 MOS C–V 편이 및 곡선 늘어짐",
   '<path class="ox-guide" d="M57 27V144H349"/>'+
   '<path class="ox-line ox-dry" d="M65 43H143 C175 43 168 116 215 123H339"/>'+
   '<path class="ox-line ox-wet" d="M65 43H168 C218 43 222 109 260 123H339"/>'+
   text(66,24,"정전용량")+text(314,165,"게이트 전압",'text-anchor="end"')+text(215,88,"이동·늘어짐"),193);
  const iv = svg("교육용 MOS J–E 누설 및 파괴 개념",
   '<path class="ox-guide" d="M57 27V144H349"/>'+
   '<path class="ox-line ox-dry" d="M63 131 Q231 131 272 115 T312 39"/>'+
   '<path class="ox-line ox-wet" d="M63 112 Q203 108 240 79 T266 33"/>'+
   text(63,24,"log J")+text(339,165,"전계 E",'text-anchor="end"')+text(276,49,"파괴"),193);
  return '<div class="ox-grid ox-metrology">'+
   panel("타원편광법 · 두께와 균일도",map+'<p>반사 뒤 편광 상태 변화(Ψ, Δ)를 광학 모델에 맞춰 두께를 추정한다. 같은 웨이퍼 여러 지점의 두께 차이가 웨이퍼 내 균일도이고, 슬롯·웨이퍼 평균의 차이는 웨이퍼 간 균일도다.</p><p>표면 거칠기와 다층막의 굴절률 모델이 맞지 않으면 추정 두께가 달라질 수 있다.</p>')+
   panel("MOS C–V · 계면과 전하",cv+'<p>산화막 정전용량과 C–V 곡선의 전압 편이로 전기적 두께와 전하 영향을 본다. 평탄대 전압 이동은 고정 전하 등을 반영하고, 늘어짐과 주파수 분산은 계면 트랩 평가에 활용한다.</p><p>일함수·도핑·측정 주파수도 곡선에 영향을 주므로 기준 소자 및 다중 주파수 결과와 비교한다.</p>'+sources("cv"))+
   panel("MOS I–V · 누설과 절연 파괴",iv+'<p>전압을 걸어 누설과 급격한 전류 상승을 측정한다. 비교할 때는 전극 면적으로 정규화한 전류 밀도 J와 막 두께를 고려한 전계를 함께 사용한다.</p><p>높은 누설은 터널링, 국부 결함과 가장자리 누설 등 여러 원인에서 생긴다. 전압 스윕 조건과 파괴 분포도 기록한다.</p>')+'</div>'+
   panel("결함 분석 사례 · 교육용 예시",'<div class="ox-cases">'+cases.map(([title,observed,causes,checks])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측 데이터</dt><dd>'+observed+'</dd>'+
    '<dt>가능한 원인</dt><dd>'+causes+'</dd><dt>확인할 측정</dt><dd>'+checks+'</dd></dl></details>').join("")+'</div>');
 }
 const views = [[growthView,bindGrowth],[equipmentView,bindEquipment],[modelView,bindModel],[metrologyView,null]];
 let activeTab = 0;
 window.mountOxidation = root => {
  root.innerHTML = '<header class="ox-heading"><h2>산화 공정</h2><p>실리콘 표면의 반응에서 퍼니스 제어와 막질 판정까지</p></header>'+
   purposeView()+
   '<div class="ox-tabs" role="tablist" aria-label="산화 공정 학습">'+tabs.map((name,index)=>
    '<button type="button" id="ox-tab-'+index+'" role="tab" data-ox-tab="'+index+'" aria-controls="ox-content">'+name+'</button>').join("")+
   '</div><div id="ox-content" class="ox-content" role="tabpanel" tabindex="0"></div>';
  const buttons = [...root.querySelectorAll("[data-ox-tab]")];
  const content = root.querySelector("#ox-content");
  function select(index) {
   activeTab = index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(i===index));
    button.tabIndex = i===index?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [render,bind] = views[index];
   content.innerHTML = render();
   bind?.(content);
  }
  buttons.forEach((button,i)=>{
   button.onclick = () => { if(i!==activeTab)select(i); };
   button.onkeydown = event => {
    const next = {ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    select(next);
    buttons[next].focus();
   };
  });
  select(activeTab);
 };
})();
