(() => {
 const refs={
  sk:["SK하이닉스 · 컨벤셔널 패키지 공정","https://news.skhynix.co.kr/seominsuk-column-types-of-packages-6/"],
  reliability:["SK하이닉스 · 패키지 신뢰성","https://news.skhynix.co.kr/seominsuk-column-package-reliability/"],
  dbg:["DISCO · DBG(선다이싱 후 연삭)","https://www.disco.co.jp/kr/solution/library/dbg/dbg_process.html"],
  grinding:["DISCO · 박형 다이의 가공과 강도","https://www-hq.disco.co.jp/eg/solution/technical_review/doc/TR16-03_Silicon%20wafer%20thinning%2C%20the%20singulation%20process%2C%20and%20die%20strength_20160610.pdf"],
  dicing:["DISCO · 블레이드와 레이저 절단 비교","https://disco.co.jp/jp/ir/movie/doc/E_Tech_Briefing_2022.pdf"],
  daf:["Henkel · 다이 어태치 필름 사례","https://next.henkel-adhesives.com/us/en/products/industrial-adhesives/central-pdp.html/loctite-ablestik-cdf-900/SAP_IB-131493.html"],
  wire:["Amkor · 와이어 본딩 BGA 사례","https://amkor.com/packaging/laminate/cabga/"],
  copper:["Amkor · 구리 와이어 본딩","https://amkor.com/wp-content/uploads/2018/02/CopperWirebond_TS105.pdf"],
  flip:["Amkor · 플립칩 BGA 사례","https://amkor.com/packaging/laminate/fcbga/"],
  underfill:["NAMICS · 플립칩 언더필","https://www.namics.co.jp/products/underfill-flipchip/"],
  qfp:["Amkor · 리드프레임 TQFP 사례","https://amkor.com/packaging/leadframe/tqfp/"],
  trim:["Besi · Trim & Form 장비","https://www.besi.com/products-technology/product-details/product/fico-trim-amp-form-tools/"],
  test:["Amkor · 패키지 테스트","https://amkor.com/test-services/"],
  lab:["NASA JPL · 소자 분석·시험","https://parts.jpl.nasa.gov/analysis-test-laboratory/"]
 };
 const routes={wire:"와이어 본딩 BGA",flip:"플립칩 BGA",qfp:"리드프레임 QFP 예시"};
 const titles=["백그라인딩","다이싱","다이 어태치","와이어 본딩 / 플립칩","몰딩","마킹 및 후처리","싱귤레이션 및 패키지 테스트"];
 const heads=["왜 하는가","들어오는 상태","장비·재료","공정에서 일어나는 변화","나가는 상태","핵심 관리 지표","불량과 확인 방법"];
 const links=(...keys)=>'<div class="card-sources">'+[...new Set(keys)].map(key=>{
  const [name,url]=refs[key];return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
 }).join("")+'</div>';
 const svg=(name,body,height=173)=>'<svg viewBox="0 0 400 '+height+'" class="pa-svg" role="img" aria-label="'+name+'">'+body+'</svg>';
 const rect=(x,y,w,h,cls)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="'+cls+'"/>';
 const text=(x,y,value)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+value+'</text>';
 const path=(line,cls)=>'<path d="'+line+'" class="'+cls+'"/>';
 const dot=(x,y,r,cls)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+cls+'"/>';
 const balls=(xs,y,r=6)=>xs.map(x=>dot(x,y,r,"pa-metal")).join("");
 function purposeDiagram(pathway){
  const signal="M195 68H229Q263 42 283 107H317V137H336";
  const heat="M198 80V123H143V151";
  return svg("다이에서 패키지 기판과 PCB로 이어지는 전기·열 전달 경로",
   rect(64,144,272,12,"pa-board")+balls([98,143,198,257,317],137)+
   rect(68,103,264,22,"pa-board")+rect(82,76,237,27,"pa-mold")+
   rect(136,66,110,24,"pa-die")+rect(136,90,110,9,"pa-adhesive")+
   path("M229 68Q263 42 283 105","pa-wire")+
   path(pathway==="signal"?signal:heat,pathway==="signal"?"pa-signal":"pa-heat")+
   text(198,53,"Si 다이")+text(110,118,"기판")+text(291,116,"보호 구조")+
   text(197,166,"PCB · 패키지 외부와 연결"));
 }
 window.mountPackagingPurpose=root=>{
  root.innerHTML='<section class="panel pa-purpose"><h2>패키징은 왜 할까?</h2>'+
   '<p><strong>EDS 검사 웨이퍼 → 분리된 다이 → 패키지 → PCB.</strong> 보드에 연결할 단자를 만들고, 조립체를 보호하며, 열이 빠져나갈 구조를 설계해.</p>'+
   '<ol class="pa-flow" aria-label="패키징 전후 공정 흐름"><li>EDS 검사 웨이퍼</li><li>개별 다이</li><li>조립된 패키지</li><li>PCB 실장</li></ol>'+
   '<div class="pkg-controls" role="group" aria-label="패키지 경로 선택">'+
   '<button type="button" data-pa-purpose="signal" aria-pressed="true">신호·전원 경로</button>'+
   '<button type="button" data-pa-purpose="heat" aria-pressed="false">열 전달 경로</button></div>'+
   '<div class="ox-grid"><div data-pa-purpose-diagram></div><div class="pa-key"><p data-pa-purpose-copy aria-live="polite"></p>'+
   '<p><strong>기계적 보호</strong> · 몰딩재나 보호 구조가 다이와 접합부를 취급·충격·습기로부터 보호해. 패키지 구성에 따라 밀봉과 열 관리 방식은 달라져.</p></div></div>'+
   links("sk","reliability")+'</section>';
  const buttons=[...root.querySelectorAll("[data-pa-purpose]")];
  function select(key){
   buttons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.paPurpose===key)));
   root.querySelector("[data-pa-purpose-diagram]").innerHTML=purposeDiagram(key);
   root.querySelector("[data-pa-purpose-copy]").textContent=key==="signal"?
    "전기적 연결 · 다이 패드에서 와이어, 패키지 기판, 솔더볼을 거쳐 PCB로 연결되는 BGA 예시야.":
    "열 관리 · 이 예시는 다이 어태치층과 기판을 지나는 경로를 강조해. 다른 구조에서는 히트스프레더·뚜껑 쪽으로 열을 빼기도 해.";
  }
  buttons.forEach(button=>button.onclick=()=>select(button.dataset.paPurpose));select("signal");
 };
 const common={
  grinding:[
   "패키지 높이를 낮추고 적층에 필요한 공간을 확보하려고 웨이퍼의 뒷면을 얇게 가공해. 두께가 줄면 이송 중 휨·파손에 더 민감해질 수 있어.",
   "회로가 형성되고 웨이퍼 검사를 거친 웨이퍼. 제품에 따라 검사와 박형화의 위치는 달라질 수 있어.",
   "활성면 보호 테이프, 진공 척, 연삭 휠. 대표 흐름에서는 활성면을 보호하고 뒷면을 휠에 노출해.",
   "거친 연삭은 제거량을 확보하고 미세 연삭은 뒷면 상태와 두께를 다듬어. 필요한 제품은 후속 응력 완화 또는 손상층 제거를 검토해.",
   "회로면이 보호된 박형 웨이퍼. 이 기본 흐름에서는 다음 다이싱까지 아직 다이가 연결돼 있어.",
   "평균·최소 두께, TTV(최댓값−최솟값), 자유 상태의 휨, 가공 흔적과 미세 균열.",
   "뒷면 줄무늬나 미세 균열 → 휠 마모, 척 지지 불균일, 이전 공정 손상 후보 → 두께 지도, 현미경, 연삭 휠·척 이력과 다이 강도를 함께 확인."
  ],
  dicing:[
   "웨이퍼를 칩마다 나눠 검사 지도와 대응하는 다이를 집어 조립할 수 있게 해.",
   "박형 웨이퍼, 다이 사이의 스크라이브 레인, 사용할 다이의 좌표 정보.",
   "다이싱 테이프와 프레임, 블레이드 또는 레이저 계열 장비. 테이프는 분리된 다이 위치를 잡아줘.",
   "블레이드는 레인을 따라 재료를 잘라 커프를 만들어. 레이저 어블레이션은 표면 쪽 재료를 제거하고, 스텔스 다이싱은 내부 개질 후 테이프 확장 등으로 분리해.",
   "절단된 개별 다이가 테이프 위에 배열된 상태. 다음 단계에서 필요한 다이를 픽업해.",
   "커프 폭과 절단 위치, 앞·뒷면 치핑, 모서리 균열, 픽업 가능한 상태와 다이 파괴 강도.",
   "한쪽 면에 치핑이 몰림 → 절단 상태, 테이프 지지나 앞선 연삭 손상 후보 → 두 면을 광학·단면 관찰하고 강도 평가로 실제 파손 여유 확인."
  ]
 };
 const details={
  attach:[
   "다이가 움직이지 않게 붙이고, 접착층으로 기계적 하중과 열을 전달하는 구조를 만들어.",
   "다이싱 테이프 위의 개별 다이와 기판 또는 리드프레임의 다이 패드.",
   "다이 본더, 픽업 콜릿, 위치 인식 카메라, 다이 어태치 필름(DAF) 또는 디스펜스 접착제. 필름은 두께 확보에, 페이스트는 도포 형상·재료 선택에 유연성이 있어.",
   "다이를 픽업하고 좌표를 정렬해 배치한 뒤 재료에 맞게 경화해. 접착층의 재료와 두께는 지지와 열 저항에 영향을 줘.",
   "다이의 활성면이 위를 향해 붙은 조립체. 위쪽 패드는 다음 와이어 본딩에 열려 있어.",
   "X/Y·회전 위치, 다이 기울기, 접착층 두께와 균일성, 번짐·보이드.",
   "다이가 기울거나 열 저항이 증가 → 접착재 도포 편차·이물·보이드 후보 → 위치 및 높이 측정, 재료에 맞춘 X-ray/SAM과 단면을 비교."
  ],
  flipPlacement:[
   "범프가 붙을 위치를 먼저 맞춰, 다이 아래의 각 단자가 기판에 연결될 준비를 해.",
   "범프가 준비된 다이와 대응 패드를 갖춘 기판.",
   "플립칩 본더, 정렬 카메라와 픽업 헤드. 이 예시는 솔더 범프 접합 경로야.",
   "활성면이 아래를 향하게 다이를 뒤집어 정렬·배치해. 다음 접합 단계에서 기계적 부착과 전기 연결이 함께 이뤄질 수 있어.",
   "기판 패드와 다이 범프가 정렬된 상태.",
   "범프·패드 정렬, 회전 오차와 높이, 접합 전 평탄도와 오염.",
   "단자 배열이 한쪽으로 밀림 → 인식 기준이나 휨·배치 오차 후보 → 정렬 좌표를 다시 보고 접합 뒤 X-ray와 전기 연속성 결과 확인."
  ],
  wire:[
   "다이 위 패드를 기판 또는 리드에 연결해 신호와 전원이 오갈 경로를 만들어.",
   "활성면이 위를 향하고 패드가 노출된 다이.",
   "와이어 본더, 캐필러리, 제품에 맞는 금·구리 등 와이어.",
   "대표 볼 본딩은 볼을 만들어 다이 패드에 1차 접합 → 루프 형성 → 기판/리드의 2차 접합 → 와이어 절단 순서야.",
   "다이와 외부 접속 계층을 연결하는 와이어 루프.",
   "접합 위치·강도, 루프 높이, 패드 손상과 몰딩 중 와이어 스윕 가능성.",
   "접합부 개방 또는 패드 손상 → 오염·본딩 조건·높이 오차 후보 → 광학 검사, 와이어 풀·볼 전단 및 단면. 몰딩 뒤라면 와이어 스윕도 구분."
  ],
  flip:[
   "활성면 아래쪽 전체에 배열된 범프로 칩을 붙이고, 기판에 낮은 높이의 전기 경로를 만들어.",
   "범프와 기판 패드가 맞춰진 뒤집힌 다이.",
   "예시: 솔더 범프 접합·리플로 장비. 제품에 따라 열압착 등 다른 접합 방식과 다른 언더필 공정도 쓸 수 있어.",
   "다이 범프와 기판 패드를 접합해. 예시의 액상 언더필은 그 뒤 다이 아래 틈으로 흘러 들어가 경화하고, 열팽창 차이로 범프에 걸리는 하중을 분산해.",
   "범프로 접합된 다이와 언더필층. 칩 아래 범프와 보드 쪽의 BGA 솔더볼은 다른 연결부야.",
   "범프 높이·연속성·오프셋, 접합과 언더필 충진·경화 상태.",
   "개방·브리지·언더필 보이드 → 접합부 정렬·젖음 또는 충진 문제 후보 → 전기 검사와 X-ray로 범프, SAM 또는 단면으로 언더필 계면을 확인."
  ]
 };
 const molding=[
  "다이·접합부를 감싸 취급 손상과 외부 환경의 영향을 줄이고 패키지 보디를 형성해.",
  "다이와 와이어가 연결된 조립 스트립 또는 접합된 플립칩 기판.",
  "에폭시 몰딩 컴파운드(EMC), 금형, 트랜스퍼 몰딩 장비. 압축 몰딩은 금형 내 재료와 조립체를 눌러 충진하는 별도 구현이야.",
  "대표 트랜스퍼 몰딩에서는 수지가 금형 캐비티 안으로 흐르고 다이 주변을 채운 뒤 경화해. 냉각과 경화 수축, 재료의 열팽창 차이는 휨과 계면 응력에 영향을 줘.",
  "보호 보디가 형성된 조립체. 접합부와 외부 단자가 맡는 역할은 그대로야.",
  "와이어 스윕, 보이드·미충진, 계면 박리와 패키지 휨.",
  "와이어가 밀려 서로 가까워짐 → 몰딩 흐름이나 루프 형상 후보 → X-ray와 전기 단락 확인. 빈 공간·박리는 SAM과 단면을 함께 확인."
 ];
 const qfpFinishing=[
  "제품과 로트를 추적하고 PCB에 납땜할 리드를 준비해.",
  "보조 연결부로 묶인 몰딩 리드프레임 스트립.",
  "레이저 또는 잉크 마킹 장비, Trim & Form 프레스·금형.",
  "식별 정보를 표시하고 보조 연결부를 잘라 리드를 분리하거나, 리드를 요구 형상으로 성형해. 트림·성형과 개별 분리가 같은 금형 사이클에 포함될 수 있어.",
  "마킹과 리드 형상이 준비된 QFP. 개별 분리가 끝나는 시점은 장비 구성에 따라 달라.",
  "마킹 판독성, 리드 휨과 평탄도, 트림 버 및 리드 단락.",
  "리드 한쪽이 높음 → 성형 금형 마모나 취급 변형 후보 → 3D 외관 측정으로 리드 공면성과 단자 간격 확인."
 ];
 const bgaFinishing=[
  "제품과 로트를 추적하고 PCB와 연결할 바닥 단자 배열을 만들어.",
  "기판 상부 조립이 완료되고 바닥 랜드가 노출된 BGA 스트립.",
  "마킹 장비, 플럭스 도포·볼 배치 장비, 리플로 장비.",
  "대표 흐름에서 기판 바닥 패드에 솔더볼을 놓고 리플로해 접합해. 마킹과 볼 부착의 상대 순서는 제품·라인에 따라 달라.",
  "바닥에 BGA 볼 배열과 식별 마킹이 있는 조립체.",
  "볼 누락·브리지, 높이·공면성, 위치 오차 및 마킹 가독성.",
  "솔더볼 하나가 비어 있음 → 볼 공급·배치 또는 접합 젖음 이상 후보 → 광학·높이 검사, 필요시 X-ray로 접합부 확인."
 ];
 const finalSteps=[
  "조립된 제품을 개별 패키지로 준비하고, 조립 중 새로 생긴 전기적·기계적 이상을 확인해.",
  "몰딩·후처리까지 진행한 스트립 또는 개별 분리 직전의 조립체.",
  "예시: 패키지 쏘 또는 리드프레임 절단 금형, 핸들러·테스트 소켓·ATE, 외관 검사기.",
  "앞 공정의 다이싱은 웨이퍼에서 맨 다이를 자르고, 여기서는 조립체를 분리해. 개별 패키지 상태에서 외관·연속성·개방/단락·기능을 검사할 수 있어.",
  "제품 기준에 따라 판정된 패키지. 출하 시험과 샘플 신뢰성 평가는 구분해.",
  "치수·단자 공면성, 외관, 전기 한계값, 기능·속도 옵션과 제조 이력.",
  "EDS 통과 → 조립 → 패키지 테스트에서 개방 검출. 와이어·범프·기판 경로 중 어느 부분인지 전기적 위치를 추적하고 X-ray, SAM 또는 단면으로 확인."
 ];
 const toolNotes=[
  ["보호 테이프","회로가 있는 활성면에 붙여 연삭 중 회로면을 보호하고 박형 웨이퍼를 지지해."],
  ["웨이퍼 척","웨이퍼의 테이프 쪽을 잡고 지지해. 평탄도나 이물이 두께 편차에 영향을 줄 수 있어."],
  ["연삭 휠","웨이퍼 뒷면의 실리콘을 제거해. 휠 상태와 거친·미세 연삭 조건에 따라 뒷면 상태가 달라져."]
 ];
 function grindDiagram(){
  return svg("후면 연삭 휠, 웨이퍼 척과 회로면 보호 테이프",
   rect(48,93,128,38,"pa-die")+rect(223,109,129,22,"pa-die")+
   '<g data-pa-grind-marker="0" class="active">'+rect(48,131,128,7,"pa-adhesive")+rect(223,131,129,7,"pa-adhesive")+'</g>'+
   '<g data-pa-grind-marker="1">'+rect(37,138,150,14,"pa-board")+rect(212,138,151,14,"pa-board")+'</g>'+
   '<g data-pa-grind-marker="2">'+rect(239,50,96,28,"pa-metal")+'</g>'+path("M285 81v24m-4-5 4 5 4-5","pa-outline")+
   text(111,80,"연삭 전")+text(287,40,"연삭 휠")+text(287,124,"박형 웨이퍼")+
   text(200,166,"아래쪽 활성면 · 보호 테이프와 척"));
 }
 function diceDiagram(){
  return svg("웨이퍼의 스크라이브 레인과 테이프 위의 개별 다이",
   [75,121,167].flatMap(x=>[30,63,96].map(y=>rect(x,y,37,25,"pa-die"))).join("")+
   path("M116 20v111 M162 20v111","pa-cut")+path("M63 59h151 M63 92h151","pa-cut")+
   rect(235,98,108,11,"pa-board")+rect(229,88,121,8,"pa-adhesive")+
   rect(237,65,46,23,"pa-die")+rect(294,65,46,23,"pa-die")+
   path("M289 40V73","pa-outline")+text(290,31,"커프")+text(140,147,"평면 · 스크라이브 레인")+
   text(288,129,"다이싱 테이프와 프레임")+text(288,148,"단면 · 분리 후 위치 유지"));
 }
 function packageDiagram(route,phase){
  const flip=route==="flip",qfp=route==="qfp",joint=phase>=3,mold=phase>=4,finished=phase>=5;
  const chipY=flip?77:84,boardY=112;
  const base=qfp?rect(129,boardY,143,9,"pa-metal")+rect(43,boardY,84,8,"pa-metal")+rect(274,boardY,88,8,"pa-metal"):
   rect(49,boardY,306,17,"pa-board");
  const shell=mold?rect(69,53,264,59,"pa-mold"):"";
  const wirePath=path("M143 85Q100 50 88 111 M250 85Q289 50 312 111","pa-wire");
  const bumps=flip?balls([157,181,207,234],106,5):"";
  const inner=flip
   ?(joint?rect(139,102,120,10,"pa-adhesive"):"")+bumps
   :rect(139,105,120,7,"pa-adhesive")+(joint?wirePath:"");
  const terminals=finished?(qfp?path("M43 117H30V135H20 M358 117H370V135H380","pa-wire"):balls([79,128,177,226,275,324],137)):"";
  return svg(routes[route]+"의 "+titles[phase]+" 단면",base+shell+inner+
   rect(139,chipY,120,flip?24:21,"pa-die")+terminals+
   (finished?text(200,46,"제품·로트 식별 표시"):"")+
   text(200,chipY+15,flip?"활성면 ↓":"다이 · 활성면 ↑")+
   (joint?text(200,29,flip?"다이 쪽 범프와 언더필":"다이 윗면 패드와 와이어 루프"):text(200,29,flip?"뒤집힌 다이와 기판 정렬":"정렬된 다이와 접착층"))+
   text(198,163,finished?(qfp?"외부 단자 · 성형된 리드":"외부 단자 · PCB용 BGA 솔더볼"):(qfp?"리드프레임":"패키지 기판")),173);
 }
 function separationDiagram(){
  return svg("웨이퍼 다이싱과 조립 스트립에서 패키지 싱귤레이션 비교",
   [43,96,149].map(x=>rect(x,70,44,26,"pa-die")).join("")+
   rect(38,98,160,8,"pa-adhesive")+
   [232,287,342].map(x=>rect(x,60,38,39,"pa-mold")+rect(x,97,38,10,"pa-board")).join("")+
   path("M279 54v67 M333 54v67","pa-cut")+
   text(111,40,"다이싱 · 맨 다이")+text(304,40,"싱귤레이션 · 조립 패키지")+
   text(200,144,"EDS 통과 → 조립 → 최종 전기검사에서 개방 검출 가능"),158);
 }
 function moldingDefects(){
  const options=[
   ["와이어 스윕",path("M91 102Q104 45 195 66Q223 74 277 102 M125 105Q167 53 200 68Q244 83 300 105","pa-wire"),
    "와이어 루프가 수지 흐름으로 옆으로 밀린 예시. 배선 간 간격이 줄어 단락 위험이 커질 수 있어."],
   ["몰딩 보이드",dot(253,85,14,"pa-empty"),"EMC 내부에 남은 빈 공간. 위치와 크기를 보고, 재료 대비와 검사 한계에 맞게 평가해."],
   ["계면 박리",path("M140 111H251","pa-cut"),"다이 또는 기판과 EMC가 맞닿는 경계가 분리된 예시. SAM으로 후보 영역을 찾고 단면으로 확인할 수 있어."]
  ];
  return '<div class="pa-cards">'+options.map(([title,defect,copy])=>'<article><h4>'+title+'</h4>'+svg(title,
   rect(69,60,264,58,"pa-mold")+rect(138,90,118,24,"pa-die")+rect(62,118,277,14,"pa-board")+defect,144)+
   '<p>'+copy+'</p></article>').join("")+'</div>';
 }
 const inspection=[
  ["광학·높이 검사","표면 치핑, 변형, 리드·볼 누락, 마킹과 높이 편차를 본다.","보디 안에 숨은 접합부나 계면을 직접 볼 수 없다."],
  ["X-ray","솔더볼·범프 배열, 보이드와 와이어 형상을 투영 영상에서 확인한다.","겹쳐 보이는 층과 작은 결함은 한 방향 영상에서 놓칠 수 있다. 다른 각도·CT 등을 검토한다."],
  ["초음파 검사(SAM)","음향 반사 차이로 박리나 보이드 후보를 찾는다.","재료와 깊이에 따라 감도가 달라지고, 전기적 연결 여부는 별도 확인이 필요하다."],
  ["단면 분석","잘라낸 면에서 접착층, 접합부와 결함의 실제 위치를 확인한다.","시편을 파괴하며 선택한 절단면 밖의 결함은 놓칠 수 있다."],
  ["전기 검사","연속성, 개방·단락, 누설과 기능 검사를 통해 실패 경로를 좁힌다.","실패를 알려줘도 어떤 계면이 물리적으로 끊겼는지는 영상과 함께 판단한다."],
  ["와이어 풀·볼 전단","접합부에 하중을 가해 기계적 강도와 파괴 위치를 본다.","파괴형 평가다. 샘플에서 얻은 강도만으로 전 제품의 전기 기능을 판정할 수 없다."]
 ];
 function inspectionView(){
  return '<details class="pa-inspection"><summary>불량 분석에 쓰는 검사법과 한계</summary><div class="ox-cases">'+inspection.map(([name,view,limit])=>
   '<article><h4>'+name+'</h4><p>'+view+'</p><p class="pkg-diagram-note">'+limit+'</p></article>').join("")+
   '</div>'+links("lab","test","reliability")+'</details>';
 }
 function stageData(route,step){
  switch(step){
   case 0:return [common.grinding,["sk","grinding","dbg"]];
   case 1:return [common.dicing,["sk","dicing","grinding"]];
   case 2:return route==="flip"?[details.flipPlacement,["flip"]]:[details.attach,["sk","daf",route]];
   case 3:return route==="flip"?[details.flip,["flip","underfill"]]:[details.wire,["sk","copper",route]];
   case 4:return route==="flip"?[[
    molding[0], "범프 접합과 언더필까지 진행한 플립칩 조립체.",
    "제품에 맞는 보호 보디·캡·몰딩재. 이 도식은 몰딩 보디를 갖춘 예시야.",
    "이 예시의 언더필은 이미 다이 아래에 있고, 몰딩은 주위에 보디를 형성해. 플립칩은 제품에 따라 몰딩 대신 뚜껑·히트스프레더 등으로 구성할 수도 있어.",
    molding[4],"언더필과 보디의 각 계면, 박리·보이드, 휨과 열 경로.",
    "보디 휨 또는 계면 신호 이상 → 열팽창·경화 편차 후보 → 휨 측정과 SAM, 단면으로 발생 위치 확인."
   ],["flip","underfill","reliability"]]:[molding,["sk","reliability",route]];
   case 5:return route==="qfp"?[qfpFinishing,["sk","qfp","trim"]]:[bgaFinishing,["sk",route]];
   default:return [finalSteps,["sk","test","lab"]];
  }
 }
 function extras(route,step){
  if(step===0)return '<h4>백그라인딩 장비 둘러보기</h4><div class="pkg-controls" role="group" aria-label="백그라인딩 장비">'+toolNotes.map(([name],i)=>
   '<button type="button" data-pa-grind="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join("")+
   '</div><p data-pa-grind-copy aria-live="polite">'+toolNotes[0][1]+'</p>'+
   '<div class="pa-cards"><article><h4>기본 흐름</h4><p>뒷면 연삭 → 박형 웨이퍼 이송 → 다이싱으로 완전히 분리.</p></article>'+
   '<article><h4>DBG</h4><p>앞면에서 부분 절단 → 뒷면 연삭이 홈 깊이에 도달하면서 다이 분리. 얇은 웨이퍼 상태로 다이싱하는 부담을 줄일 수 있어.</p></article></div>';
  if(step===3)return '<h4>두 BGA 경로의 접속부 비교</h4><div class="pa-cards">'+["wire","flip"].map(key=>
   '<article><h4>'+routes[key]+'</h4>'+packageDiagram(key,3)+'<p>'+(key==="wire"?
    "다이 위 패드에서 와이어가 옆의 기판 패드까지 이어져. 패드 주변 공간과 루프 형상을 관리해.":
    "다이 아래에서 범프 배열과 기판 패드를 맞춰. 미세 접합 정렬과 기판 평탄도를 관리해.")+'</p></article>').join("")+'</div>';
  if(step===4)return '<h4>몰딩 관련 불량을 따로 보기</h4>'+moldingDefects()+
   (route==="flip"?'<p class="pkg-diagram-note">와이어 스윕 그림은 와이어 본딩 경로의 참고 사례야.</p>':"");
  if(step===5)return '<div class="pa-cards">'+["qfp","wire"].map(key=>
   '<article><h4>'+(key==="qfp"?"QFP · 리드 성형":"BGA · 바닥 솔더볼")+'</h4>'+packageDiagram(key,5)+'</article>').join("")+'</div>'+
   '<p class="pkg-diagram-note">그림은 아래 공개 패키지 구조에 대응하는 대표 흐름이야. 모델별 실제 작업 순서는 공정 공개 자료가 있는 범위에서만 확인할 수 있어.</p>';
  if(step===6)return separationDiagram()+
   '<p><strong>생산 검사와 신뢰성 평가</strong> · 제품별 최종 전기검사는 개별 제품의 판정에 쓰일 수 있어. 신뢰성 평가는 정해진 샘플과 스트레스 조건에서 시간에 따른 열화나 고장 가능성을 확인해.</p>';
  return "";
 }
 window.mountConventionalAssembly=(root,initialRoute)=>{
  let route=initialRoute,step=0,timer;
  root.innerHTML='<div class="pa-assembly"><p>조립 경로를 고르고 각 단계의 목적, 단면과 검사 데이터를 확인해.</p>'+
   '<div class="pkg-controls" role="group" aria-label="조립 경로">'+Object.entries(routes).map(([key,name])=>
    '<button type="button" data-pa-route="'+key+'" aria-pressed="'+(key===route)+'">'+name+'</button>').join("")+'</div>'+
   '<div class="pkg-controls pa-stage-list" role="group" aria-label="조립 공정 7단계">'+titles.map((name,i)=>
    '<button type="button" data-pa-stage="'+i+'" aria-pressed="'+(i===0)+'">'+(i+1)+'. '+name+'</button>').join("")+'</div>'+
   '<div class="pkg-controls"><button type="button" data-pa-back>이전</button><button type="button" data-pa-play aria-pressed="false">재생</button>'+
    '<button type="button" data-pa-next>다음</button><output data-pa-counter aria-live="polite"></output></div>'+
   '<div data-pa-stage-content></div>'+inspectionView()+'</div>';
  const routeButtons=[...root.querySelectorAll("[data-pa-route]")],stageButtons=[...root.querySelectorAll("[data-pa-stage]")];
  const play=root.querySelector("[data-pa-play]"),back=root.querySelector("[data-pa-back]"),next=root.querySelector("[data-pa-next]");
  const content=root.querySelector("[data-pa-stage-content]");
  function pause(){
   clearInterval(timer);timer=undefined;play.textContent="재생";play.setAttribute("aria-pressed","false");
  }
  function draw(){
   const [data,sourceKeys]=stageData(route,step);
   const title=step===2&&route==="flip"?"다이 어태치 · 범프 접합 전 정렬":titles[step];
   routeButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.paRoute===route)));
   stageButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===step)));
   back.disabled=step===0;next.disabled=step===titles.length-1;
   root.querySelector("[data-pa-counter]").textContent=(step+1)+" / "+titles.length+" · "+routes[route];
   const graphic=step===0?grindDiagram():step===1?diceDiagram():packageDiagram(route,step);
   content.innerHTML='<h4 class="pa-stage-title">'+title+'</h4>'+graphic+
    '<dl class="ox-defs pa-stage-notes">'+heads.map((label,i)=>'<dt>'+label+'</dt><dd>'+data[i]+'</dd>').join("")+'</dl>'+
    extras(route,step)+'<p class="pkg-diagram-note">교육용 단면 · 축척과 장비 조건은 실제 양산 사양을 나타내지 않아.</p>'+links(...sourceKeys);
   const grindButtons=[...content.querySelectorAll("[data-pa-grind]")];
   grindButtons.forEach((button,i)=>button.onclick=()=>{
    grindButtons.forEach(control=>control.setAttribute("aria-pressed",String(control===button)));
    content.querySelectorAll("[data-pa-grind-marker]").forEach(marker=>marker.classList.toggle("active",Number(marker.dataset.paGrindMarker)===i));
    content.querySelector("[data-pa-grind-copy]").textContent=toolNotes[i][1];
   });
  }
  routeButtons.forEach(button=>button.onclick=()=>{pause();route=button.dataset.paRoute;draw()});
  stageButtons.forEach((button,i)=>button.onclick=()=>{pause();step=i;draw()});
  back.onclick=()=>{pause();step--;draw()};
  next.onclick=()=>{pause();step++;draw()};
  play.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(step===titles.length-1){step=0;draw()}
   play.textContent="일시정지";play.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!root.isConnected){pause();return}
    step++;draw();if(step===titles.length-1)pause();
   },2200);
  };
  draw();
 };
})();
