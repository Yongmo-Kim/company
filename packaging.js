(() => {
 "use strict";
 const newsroom="https://news.skhynix.co.kr/";
 const sources={
  types:["후공정 3편 · 패키지의 종류","seominsuk-column-types-of-packages-1/"],
  types2:["후공정 4편 · 패키지의 종류","seominsuk-column-types-of-packages-2/"],
  assembly:["후공정 6편 · 컨벤셔널 패키지 공정","seominsuk-column-types-of-packages-6/"],
  wafer:["후공정 7편 · 웨이퍼 레벨 패키지 공정","seominsuk-column-wafer-level-package/"],
  wafer2:["후공정 8편 · 웨이퍼 레벨 패키지 공정","seominsuk-column-wafer-level-package-2/"],
  reliability:["후공정 11편 · 패키지 신뢰성","seominsuk-column-package-reliability/"],
  advanced:["패키징 X파일 2편 · 3D 이종집적","packaging-x-files-ep2/"],
  hbm:["12단 HBM3E 양산 발표","12hi-hbm3e-production/"]
 };
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
 const cite=keys=>'<div class="card-sources">'+keys.map(key=>{
  const [title,path]=sources[key];
  return '<a href="'+newsroom+path+'" target="_blank" rel="noopener noreferrer">SK하이닉스 · '+escape(title)+'</a>';
 }).join("")+'</div>';
 const parts={
  die:["반도체 다이","회로가 형성된 실리콘 조각입니다. 다이 패드가 외부 접속의 출발점입니다.","#3570ac"],
  wire:["본딩 와이어","다이 윗면 패드와 리드 또는 기판 패드를 연결합니다. 루프의 형상과 접합 상태가 중요합니다.","#ffd070"],
  lead:["리드프레임","금속 리드가 외부 단자와 전류 경로를 함께 제공합니다. 가운데 다이 패들은 다이를 지지합니다.","#c78e45"],
  substrate:["패키지 기판","도체층과 절연층을 적층합니다. 배선과 비아를 이용해 좁은 다이 쪽 접점을 기판 바닥의 넓은 배열로 연결합니다.","#3a9a86"],
  balls:["외부 솔더볼","패키지와 시스템 PCB를 잇는 단자입니다. 접합부는 전기 연결과 기계적 고정을 함께 담당합니다.","#f6b65c"],
  lands:["랜드 단자","패키지 바닥의 평평한 금속 패드입니다. 패키지 자체에 솔더볼 배열이 달린 BGA와 외부 단자 형태가 다릅니다.","#f6b65c"],
  mold:["몰딩재","다이와 와이어 등을 감싸 보호합니다. 팬아웃 예시에서는 몰딩재가 다이 밖까지 배선할 수 있는 면도 제공합니다.","#40536d"],
  ceramic:["세라믹 보디","세라믹 몸체가 절연 및 기계적 지지 구조를 형성합니다. 실제 열 경로와 봉지 방식은 설계에 따라 달라집니다.","#8696b4"],
  lid:["뚜껑","캐비티형 예시에서 다이를 덮는 보호 구조입니다. 모든 세라믹 패키지가 이 형태인 것은 아닙니다.","#8a9ab1"],
  bumps:["내부 범프","다이 아래에서 맞은편 기판 또는 다이의 패드와 접속합니다. 이 그림의 외부 BGA 솔더볼과는 연결 위치가 다릅니다.","#f1a14a"],
  fill:["언더필","범프 사이 공간을 채워 열팽창 차이로 인한 응력을 분산하는 보강 재료입니다.","#786aba"],
  rdl:["재배선층 · RDL","추가 금속 배선으로 기존 패드에서 새로운 단자 위치까지 경로를 만듭니다. 범프의 금속 접합 자체와는 역할이 다릅니다.","#65cfc4"],
  bridge:["인터포저","나란히 놓인 다이 사이에서 밀도 높은 배선을 제공하는 중간 연결 구조입니다.","#418f9a"],
  logic:["로직 다이","2.5D 예시에서 HBM과 가로 배선으로 연결되는 별도 다이입니다.","#3570ac"],
  dram:["적층 DRAM 다이","메모리 다이를 위아래로 쌓습니다. 그림의 층수와 두께는 교육용으로 단순화했습니다.","#577bd2"],
  tsv:["TSV · 수직관통전극","실리콘을 관통하는 전기 경로입니다. 다이 사이의 접합부와 함께 적층 방향으로 신호와 전원을 전달할 수 있습니다.","#e9ae49"],
  base:["베이스 다이","HBM 스택 아래에서 상부 DRAM과 외부 인터페이스를 연결합니다. 세대별 회로 구성은 달라질 수 있습니다.","#286a9b"],
  board:["시스템 PCB","완성된 패키지가 실장되는 외부 보드입니다. 패키지 기판과 시스템 PCB는 서로 다른 층입니다.","#4a6b58"]
 };
 const conventional=[
  ["lead","리드프레임형","플라스틱 패키지 · 금속 리드","DIP·QFP·TSOP는 단자 배치와 실장 형태가 다른 리드프레임 계열 사례입니다. 그림은 측면 리드를 사용하는 구조의 예입니다.",
   "얇은 금속판에서 만들기 때문에 구조가 비교적 단순합니다. 교차가 필요한 신호를 다른 배선층으로 피할 수 없고, 외부 단자는 보통 가장자리 공간을 사용합니다."],
  ["bga","서브스트레이트형 BGA","플라스틱 패키지 · 바닥 솔더볼","다이에서 나온 신호를 다층 기판으로 분배하고 바닥의 솔더볼로 전달합니다. 그림의 내부 접속은 와이어 본딩입니다.",
   "같은 영역에서 배선이 교차해야 하면 한 경로를 비아로 다른 층에 옮길 수 있습니다. 바닥 면적을 단자로 사용하지만 기판의 제작과 조립은 복잡해집니다."],
  ["lga","서브스트레이트형 LGA","플라스틱 패키지 · 바닥 랜드","BGA와 마찬가지로 바닥에 격자형 단자가 배치되지만 패키지 쪽 단자는 솔더볼 대신 평평한 랜드입니다.",
   "기판 내부의 접속 방식과 외부 단자 형태는 독립적으로 읽어야 합니다. LGA라는 이름만으로 내부가 와이어 본딩인지 플립칩인지 알 수 없습니다."],
  ["ceramic","세라믹 패키지","보디 재료 · 캐비티형 예시","이 예에서는 세라믹 보디 내부의 캐비티에 다이를 두고 와이어로 연결합니다.",
   "세라믹은 열 및 신뢰성이 중요한 설계에서 고려할 수 있지만 재료와 공정 비용도 함께 봐야 합니다. 보디 재료만으로 실제 방열 성능을 확정할 수 없습니다."]
 ];
 const advanced=[
  ["fanin","Fan-In","웨이퍼 레벨 · 다이 안쪽 단자","다이 위에 재배선층과 솔더볼을 형성하고, 개별화 뒤 외부 단자가 다이 외곽 안쪽에 남습니다.",
   "경로가 짧고 면적을 줄일 수 있지만 단자를 놓을 수 있는 면적이 다이 크기로 제한됩니다. PCB와의 열팽창 차이도 보드 접합부 신뢰성에 영향을 줍니다."],
  ["fanout","Fan-Out","웨이퍼 레벨 · 다이 바깥 재배선","예시 공정에서는 개별 다이를 캐리어에 재배열하고 몰딩으로 재구성한 면 위에 RDL을 형성합니다.",
   "볼을 다이 바깥까지 배치할 수 있습니다. 재구성 과정에서는 다이 위치 오차와 휨을 관리해야 하며, 실제 공정 순서는 Fan-Out 구현 방식별로 다릅니다."],
  ["flip","플립칩 BGA","내부 접속 · 범프 / 외부 단자 · BGA","다이의 활성면을 아래로 향하게 해 범프를 기판에 접합합니다. 바닥에는 보드와 연결되는 별도의 BGA 볼이 있습니다.",
   "와이어 루프를 거치는 경로와 달리 범프를 통해 바로 기판으로 내려갈 수 있습니다. 미세 범프의 접합 상태와 열팽창 차이에 따른 응력도 검토합니다."],
  ["interposer","2.5D 통합","여러 다이 · 가로 연결","예시에서는 로직과 HBM을 인터포저 위에 나란히 두고, 인터포저의 배선이 두 부품 사이를 연결합니다.",
   "인터포저 위의 가로 연결과 HBM 스택 내부의 수직 연결을 나눠서 보면 됩니다. 인터포저와 패키지 기판은 서로 다른 연결 계층입니다."],
  ["hbm","3D 적층 · HBM","여러 DRAM 다이 · 수직 연결","DRAM 다이가 위아래로 쌓이며 TSV와 다이 간 접합이 스택의 전기 경로를 형성합니다.",
   "SK하이닉스는 12단 HBM3E에 Advanced MR-MUF를 적용했다고 발표했습니다. 그림에는 해당 발표의 층수와 제조 치수를 재현하지 않았습니다."]
 ];
 const boxes=(xs,y,r=8)=>xs.map(x=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join("");
 const rect=(x,y,w,h,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
 const line=points=>'<polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
 const board=rect(60,245,520,31);
 const substrate=rect(113,183,414,35);
 const balls=boxes([149,206,263,320,377,434,491],231);
 const mold=rect(113,85,414,98,12);
 const die=rect(215,127,210,36);
 const wires='<path d="M230 129 Q204 78 152 183 M410 129 Q436 78 488 183" stroke="currentColor" stroke-width="4" fill="none"/>';
 const packages={
  lead:{layers:[["mold",mold],["board",board],["lead",rect(225,172,190,12)+line("152,183 100,183 79,214 65,214 65,245")+line("488,183 540,183 561,214 575,214 575,245")],["die",die],["wire",wires]],path:"230,129 200,110 152,183 100,183 79,214 65,214 65,257"},
  bga:{layers:[["mold",mold],["board",board],["substrate",substrate],["balls",balls],["die",die],["wire",wires]],path:"230,129 200,110 152,183 152,196 206,196 206,257"},
  lga:{layers:[["mold",mold],["board",board],["substrate",substrate],["lands",[149,206,263,320,377,434,491].map(x=>rect(x-10,218,20,8,2)).join("")],["die",die],["wire",wires]],path:"230,129 200,110 152,183 152,196 206,196 206,226"},
  ceramic:{layers:[["board",board],["ceramic",rect(115,179,410,42)+rect(115,105,32,74)+rect(493,105,32,74)],["lid",rect(115,92,410,13)],["die",die],["wire",wires],["lands",[149,206,263,320,377,434,491].map(x=>rect(x-10,221,20,8,2)).join("")]],path:"230,129 200,110 152,183 152,197 206,197 206,229"},
  flip:{layers:[["board",board],["substrate",substrate],["balls",balls],["fill",rect(215,160,210,23)],["die",die],["bumps",boxes([233,277,320,363,407],173,6)]],path:"233,145 233,193 206,193 206,257"},
  rdl:{layers:[["die",rect(173,113,294,65)],["rdl",line("247,178 247,193 178,193 178,215")+line("394,178 394,193 462,193 462,215")],["bumps",boxes([178,462],222,8)]],path:"247,160 247,193 178,193 178,229"},
  fanin:{layers:[["board",board],["die",rect(173,115,294,70)],["rdl",line("243,177 243,199 209,199 209,219")+line("397,177 397,199 431,199 431,219")],["balls",boxes([209,266,320,374,431],231)]],path:"243,162 243,199 209,199 209,257",outline:[173,467]},
  fanout:{layers:[["board",board],["mold",rect(110,118,420,69)],["die",rect(225,118,190,69)],["rdl",line("260,180 260,199 150,199 150,219")+line("381,180 381,199 490,199 490,219")],["balls",boxes([150,206,263,320,377,434,490],231)]],path:"260,163 260,199 150,199 150,257",outline:[225,415]},
  interposer:{layers:[["board",board],["substrate",substrate],["balls",balls],["bridge",rect(130,153,380,19)],["logic",rect(147,91,155,53)],["base",rect(364,126,116,18)],["dram",[72,88,104].map(y=>rect(364,y,116,12)).join("")],["tsv",line("414,75 414,126")],["bumps",boxes([175,220,265,390,425,460],148,4)]],path:"220,118 220,162 425,162 425,135",vertical:"414,79 414,135"},
  hbm:{layers:[["substrate",rect(135,203,370,27)],["base",rect(210,165,220,29)],["dram",[53,81,109,137].map(y=>rect(210,y,220,20)).join("")],["tsv",[243,320,397].map(x=>line(x+",56 "+x+",165")).join("")],["bumps",[77,105,133,161,198].map(y=>boxes([243,320,397],y,4)).join("")],["fill",rect(194,52,13,142)+rect(433,52,13,142)]],path:"320,59 320,215"}
 };
 const wireSteps=[
  ["박막화와 다이 분리","회로가 형성된 웨이퍼 → 뒷면을 연삭하고 다이 경계를 따라 절단 → 개별 다이.","절단부 균열과 다이 뒷면 손상, 두께 균일도를 확인합니다.",["die"]],
  ["다이 부착","분리된 다이 → 리드프레임 또는 기판의 지정 위치에 부착 → 다이 위치 고정.","다이 위치·회전과 접착층의 균일성을 확인합니다.",["die","lead","substrate","ceramic"]],
  ["와이어 본딩","부착된 다이의 패드 → 와이어로 리드 또는 기판 패드에 연결 → 전기 경로 형성.","접합 강도, 루프 높이, 인접 와이어 간격을 확인합니다.",["wire"]],
  ["보호와 개별화","접속된 조립체 → 설계에 맞춰 몰딩·봉지하고 개별화 → 독립된 패키지.","대표 BGA 흐름에서는 외부 볼 부착도 수행합니다. 휨, 박리, 단자 상태를 확인합니다.",["mold","lid","balls","lands"]],
  ["최종 검사와 실장","완성된 패키지 → 기능과 전기 특성 검사 → 양품 선별 후 고객 보드에 실장 가능.","그림의 시스템 PCB는 실장 위치를 보여 줍니다. 패키지 최종 검사 자체의 접촉부는 검사 소켓입니다.",["board"]]
 ];
 const flipSteps=[
  ["범프 형성과 개별화","웨이퍼 상태의 다이 패드에 범프를 형성하고 다이로 분리합니다.","범프 높이와 정렬 기준, 표면 이상을 확인합니다.",["die","bumps"]],
  ["뒤집어 정렬·접합","범프가 기판을 향하게 뒤집고 패드에 정렬해 접합합니다.","접합 누락·브리지와 정렬 오차를 확인합니다.",["substrate","bumps"]],
  ["접합부 보강","설계에 맞는 언더필을 적용해 범프 주변을 채웁니다.","비어 있는 공간과 계면 박리, 경화 후 휨을 확인합니다. 언더필 방식별로 공정 순서가 달라질 수 있습니다.",["fill"]],
  ["외부 단자와 검사","패키지 외부 BGA 볼을 형성하고 기능·전기 특성을 검사합니다.","다이 아래의 내부 범프와 보드에 실장할 외부 솔더볼은 위치와 역할이 다릅니다.",["balls"]]
 ];
 const waferSteps={
  rdl:[
   ["기존 패드 확인","웨이퍼 위 원래 다이 패드의 위치를 확인합니다.","패드 위 보호층과 후속 접촉 개구의 위치를 확인합니다.",["die"]],
   ["배선 위치 변경","절연층과 금속 재배선으로 원하는 위치에 단자를 만들어 줍니다.","금속 배선의 단선·단락과 패드 정렬을 확인합니다.",["rdl"]],
   ["후속 접속 준비","새 단자를 후속 본딩 또는 범프 접속에 활용합니다.","재배선이 끝났다고 완성 패키지가 되는 것은 아닙니다.",["bumps"]]
  ],
  fanin:[
   ["웨이퍼에서 재배선","원래 다이 패드와 외부 단자를 배선으로 연결합니다.","외부 단자의 위치가 다이 외곽 안쪽에 들어가야 합니다.",["die","rdl"]],
   ["솔더볼 형성","재배선이 만든 단자 위치에 볼을 형성합니다.","볼 위치·높이 균일성과 인접 단자 간격을 확인합니다.",["balls"]],
   ["개별화","웨이퍼를 절단해 개별 패키지로 분리합니다.","다이의 외곽 크기가 패키지 배치에 직접 영향을 줍니다.",["die"]]
  ],
  fanout:[
   ["다이 분리·재배열","분리된 다이를 캐리어 위에 간격을 두고 놓습니다.","다이 위치 오차가 후속 패드 정렬에 영향을 줍니다.",["die"]],
   ["몰딩으로 재구성","다이 사이를 몰딩재로 채워 배선할 수 있는 면을 형성합니다.","몰딩 후 다이 위치 변동과 휨을 확인합니다.",["mold"]],
   ["다이 밖으로 배선","RDL을 다이 외곽 바깥까지 내보내 솔더볼 배치 영역을 늘립니다.","다이와 몰딩재 경계에서 배선 신뢰성과 정렬을 확인합니다.",["rdl","balls"]],
   ["개별화","재구성된 웨이퍼를 개별 팬아웃 패키지로 분리합니다.","대표 예시이며 실제 순서는 공정 방식에 따라 달라집니다.",["mold","die","rdl","balls"]]
  ],
  interposer:[
   ["배선 구조 준비","인터포저와 패키지 기판의 접속 위치를 정합니다.","로직–HBM 가로 연결과 보드 쪽 연결을 별도로 봅니다.",["bridge","substrate"]],
   ["다이와 스택 접합","로직 다이와 이미 조립된 HBM 스택을 나란히 올려 접합합니다.","서로 다른 부품의 정렬 및 미세 접합 상태를 확인합니다.",["logic","dram","base","bumps"]],
   ["조립 후 연결 검증","가로 인터포저 배선과 HBM 내부 수직 경로가 함께 동작하는지 확인합니다.","이 순서는 구성 관계를 설명한 예시입니다.",["bridge","tsv"]]
  ],
  hbm:[
   ["TSV가 있는 다이","실리콘을 관통하는 전극을 이용해 다이를 수직으로 연결할 준비를 합니다.","다이 내부 TSV와 다이 사이 접합은 서로 다른 구간입니다.",["dram","tsv"]],
   ["베이스 위에 적층","DRAM 다이를 베이스 다이 위에 쌓고 각 층의 전기 접속을 형성합니다.","열, 정렬, 다이 두께와 휨이 적층 건전성에 영향을 줍니다.",["base","dram","bumps"]],
   ["층간 공간 보강","층간 공간을 보호 재료로 채우는 방식이 쓰일 수 있습니다.","SK하이닉스 12단 HBM3E의 공시된 기술 사례는 Advanced MR-MUF입니다.",["fill"]]
  ]
 };
 const defects=[
  ["접합 오픈·쇼트",["wire","bumps","balls","lands","lead","rdl","tsv"],"서로 연결되어야 할 경로가 끊기거나, 분리되어야 할 단자 사이가 연결됩니다.","연속성·기능 검사로 전기적 이상을 찾을 수 있습니다. 정확한 물리 위치와 원인은 영상 또는 단면 분석 등으로 좁힙니다."],
  ["솔더 접합 보이드",["bumps","balls"],"솔더 접합 안에 빈 공간이 남을 수 있습니다. 위치와 분포를 함께 봐야 합니다.","X-ray 영상으로 접합 내부의 밀도 차이를 관찰할 수 있습니다. 구조와 해상도에 따라 검출이 달라집니다."],
  ["계면 박리",["mold","fill","ceramic","substrate"],"접착된 두 재료의 경계가 벌어지는 현상입니다. 열 또는 습기 스트레스 이후 계면 상태가 바뀔 수 있습니다.","초음파 현미경(SAM)은 계면에서 나타나는 반사 차이를 보는 방법입니다. 전기적 영향은 별도로 확인합니다."],
  ["패키지 휨",["substrate","mold","die","bridge","dram","ceramic"],"재료별 열팽창이나 수축 차이로 패키지가 휘면 접합부가 균일하게 맞닿기 어려워질 수 있습니다.","높이·평탄도 측정으로 변형을 확인합니다. 실장 온도에서의 변화를 판단하려면 해당 온도 조건의 측정이 필요합니다."]
 ];
 const views=[["structure","구조·신호"],["assembly","조립 공정"],["compare","설계 비교"],["defects","불량·검사"]];
 const hbmViews=[["structure","구조"],["assembly","조립 공정"]];
 const components={
  tsv:["TSV","수직 전기 통로","실리콘을 관통하는 도체가 다이의 위아래를 전기적으로 이어 줘.","다이 내부의 TSV와 다이 사이의 접합부는 서로 다른 위치에 있어. HBM 스택이나 실리콘 인터포저에서 사용되는 사례가 있어.",["hbm","interposer"],"https://news.skhynix.co.kr/future-talents-class-ep1/","SK하이닉스 · HBM과 TSV"],
  rdl:["RDL · 재배선","금속 배선층","다이 위에 금속 배선층을 추가해 원래 패드 위치에서 원하는 단자 위치로 전기적 경로를 옮겨.","Fan-Out은 이 배선을 다이 바깥까지 확장할 수 있어. RDL 처리 뒤 다이를 분리해 컨벤셔널 조립으로 이어가는 구현도 있어.",["fanin","fanout"],"https://research.tsmc.com/page/off-chip-interconnect/19.html","TSMC · 첨단 패키징용 RDL"],
  microbump:["마이크로범프","미세 접속 단자","두 다이 또는 다이와 인터포저가 맞닿는 경계에서 패드끼리 이어 주는 작은 접속부야.","HBM의 범프는 DRAM 다이 사이를 연결해. 패키지 바닥에서 PCB와 만나는 BGA 솔더볼은 다른 접속부야.",["hbm","interposer"],"https://news.skhynix.co.kr/future-talents-class-ep1/","SK하이닉스 · 스택의 층간 접속"],
  hybrid:["하이브리드 본딩","직접 접합 방식","평탄하게 준비한 두 표면을 맞대서 금속 패드와 주변 절연막을 직접 접합하는 방식이야.","두 면의 구리 패드가 전기 경로를 만들고, 주변 절연막도 계면에서 접합돼. 미세 피치에서는 표면 평탄도, 입자 관리와 패드 정렬이 중요해.",[],"https://www.imec-int.com/en/expertise/cmos-advanced/connect/3d-integration","imec · 3D 통합과 직접 접합"],
  interposerPart:["인터포저","중간 연결 구조물","나란히 놓인 로직과 메모리 등 여러 칩 사이에 촘촘한 배선을 제공하는 구조물이야.","실리콘 인터포저와 RDL 기반 인터포저처럼 구현이 다양해. 실리콘형의 TSV는 위아래로, 상면의 배선은 칩 사이에서 가로로 연결돼.",["interposer"],"https://www.tsmc.com/english/dedicatedFoundry/technology/cowos","TSMC · CoWoS 인터포저 구조"]
 };
 const libraryGroups={
  conventional:[["플라스틱 패키지",["lead","bga","lga"]],["보디 재료 비교",["ceramic"]]],
  advanced:[["패키지 구조",["fanin","fanout","flip","interposer","hbm"]],["기반 기술·구성 요소",["tsv","rdl","microbump","hybrid","interposerPart"]]]
 };
 const button=(type,key,label,active,cls="")=>'<button type="button" class="'+cls+'" data-pkg-'+type+'="'+key+'" aria-pressed="'+active+'">'+escape(label)+'</button>';
 function diagram(model,highlight,visible,signal){
  const layerMarkup=model.layers.filter(([key])=>!visible||visible.includes(key)).map(([key,geometry])=>
   '<g data-pkg-part="'+key+'" class="pkg-layer'+(highlight.includes(key)?' is-highlighted':'')+'" '+
   'fill="'+parts[key][2]+'" color="'+parts[key][2]+'"><title>'+escape(parts[key][0])+'</title>'+geometry+'</g>'
  ).join("");
  const outline=model.outline?'<path class="pkg-outline" d="'+model.outline.map(x=>"M"+x+" 95V237").join(" ")+'"/>'+
   '<text class="pkg-svg-label" x="320" y="88" text-anchor="middle">다이 외곽</text>':"";
  const signalMarkup=signal?'<g class="pkg-signal">'+line(model.path)+'</g>'+
   (model.vertical?'<g class="pkg-signal pkg-signal-vertical">'+line(model.vertical)+'</g>':""):"";
  return '<svg class="pkg-diagram" viewBox="0 38 640 251" role="img" aria-label="패키지 단면 학습용 개념도">'+layerMarkup+outline+signalMarkup+'</svg>'+
   '<p class="pkg-diagram-note">학습용 개념도 · 축척 없음</p>';
 }
 function comparison(){
  return '<div class="pkg-explanation"><h3>배선층이 하나일 때와 여러 개일 때</h3>'+
   '<p>리드프레임의 한 금속층에서 서로 다른 두 신호를 같은 지점에서 교차시키면 접속됩니다. 다층 기판은 한 신호를 다른 층에 내려보냈다가 되돌릴 수 있습니다.</p>'+
   '<div class="pkg-compare">'+[
    ["단일 금속층","충돌 지점에서 경로를 다시 배치해야 해요.",'<path d="M18 60H182 M100 14V106" stroke="#f4b358" stroke-width="5"/><circle cx="100" cy="60" r="10" fill="#de5353"/>'],
    ["다층 기판","두 점은 비아입니다. 점선 구간은 다른 배선층을 지납니다.",'<path d="M18 60H182 M100 14V35 M100 85V106" stroke="#f4b358" stroke-width="5"/><path d="M100 35V85" stroke="#47c6cf" stroke-width="5" stroke-dasharray="5 5"/><circle cx="100" cy="35" r="5" fill="#47c6cf"/><circle cx="100" cy="85" r="5" fill="#47c6cf"/>']
   ].map(([title,desc,drawing])=>'<div><h4>'+title+'</h4><svg viewBox="0 0 200 120" role="img" aria-label="'+title+' 배선 평면 개념도">'+drawing+'</svg><p>'+desc+'</p></div>').join("")+'</div>'+
   '<p>외부 단자도 위치가 다릅니다. QFP 같은 측면 리드형은 가장자리에서 바깥으로 연결하고, BGA는 패키지 바닥을 이용해 단자를 면으로 배치합니다.</p>'+cite(["types"])+'</div>';
 }
 function fanComparison(){
  return '<div class="pkg-explanation"><h3>다이 외곽선으로 보는 Fan-In과 Fan-Out</h3>'+
   '<div class="pkg-compare">'+[["fanin","Fan-In"],["fanout","Fan-Out"]].map(([key,label])=>
    '<div><h4>'+label+'</h4>'+diagram(packages[key],["rdl","balls"],null,true)+'</div>'
   ).join("")+'</div><p>Fan-In의 볼은 다이 외곽선 안에 배치됩니다. Fan-Out은 몰딩으로 확보한 주변 면을 이용해 재배선과 볼을 다이 밖까지 확장할 수 있습니다.</p>'+cite(["types","wafer2"])+'</div>';
 }
 function compareSections(title,examples,description,sourceKeys){
  return '<div class="pkg-explanation"><h3>'+escape(title)+'</h3><div class="pkg-compare">'+examples.map(([key,label,highlight])=>
   '<div><h4>'+escape(label)+'</h4>'+diagram(packages[key],highlight,null,true)+'</div>'
  ).join("")+'</div><p>'+escape(description)+'</p>'+cite(sourceKeys)+'</div>';
 }
 function componentView(key,component){
  const [name,,,detail,related,url,source]=component;
  const block=(x,y,w,h,cls)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="'+cls+'"/>';
  const label=(x,y,caption)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+caption+'</text>';
  const diagrams={
   tsv:()=>block(72,38,256,95,"pa-die")+block(185,38,30,95,"pa-adhesive")+block(194,38,12,95,"pa-metal")+
    label(132,90,"Si 다이")+label(200,25,"윗면")+label(201,153,"아랫면")+label(266,92,"Cu TSV"),
   rdl:()=>block(74,80,252,51,"pa-die")+block(74,63,252,17,"pa-adhesive")+block(128,65,15,19,"pa-metal")+
    '<path class="pa-wire" d="M135 68V54H268V39"/>'+block(253,32,30,7,"pa-metal")+
    label(129,106,"기존 패드")+label(198,43,"RDL")+label(288,22,"재배치 단자"),
   microbump:()=>block(82,34,236,38,"pa-die")+block(82,111,236,35,"pa-die")+
    [140,200,260].map(x=>block(x-10,68,20,7,"pa-metal")+'<circle cx="'+x+'" cy="91" r="13" class="pa-adhesive"/>'+block(x-10,104,20,8,"pa-metal")).join("")+
    label(200,24,"상부 다이")+label(200,165,"하부 다이")+label(323,94,"층간 범프"),
   hybrid:()=>block(75,36,250,39,"pa-die")+block(75,75,250,38,"pa-adhesive")+block(75,113,250,38,"pa-die")+
    [145,200,255].map(x=>block(x-9,75,18,38,"pa-metal")).join("")+
    '<path class="pa-outline" stroke-dasharray="4 3" d="M75 94H325"/>'+
    label(200,25,"위·아래 Cu 패드와 절연막을 맞댐")+label(225,166,"점선 · 직접 접합 계면"),
   interposerPart:()=>block(57,36,110,44,"pa-die")+block(232,36,110,44,"pa-die")+block(58,98,284,37,"pa-board")+
    '<path class="pa-wire" d="M116 79V104H281V79 M151 104V135 M250 104V135"/>'+
    label(112,62,"로직 다이")+label(287,62,"메모리")+label(200,154,"중간 구조물 · 인터포저")
  };
  const rdlSteps=key==="rdl"?'<details class="pa-inspection"><summary>RDL 형성 공정</summary><ol>'+
   waferSteps.rdl.map(([title,change,check])=>'<li><strong>'+escape(title)+'</strong><p>'+escape(change)+'</p><p>'+escape(check)+'</p></li>').join("")+
   '</ol>'+cite(["wafer","wafer2"])+'</details>':"";
  return '<svg class="pa-svg" viewBox="0 0 400 176" role="img" aria-label="'+escape(name)+' 개념 단면">'+diagrams[key]()+'</svg>'+
   '<p class="pkg-tradeoff">'+escape(detail)+'</p>'+rdlSteps+
   (related.length?'<div class="pkg-controls" role="group" aria-label="이 요소가 쓰이는 구조">'+related.map(id=>
    button("type",id,advanced.find(item=>item[0]===id)[1]+" 보기",false)).join("")+'</div>':"")+
   '<div class="card-sources"><a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(source)+'</a></div>';
 }
 function mountPackaging(container){
  container.innerHTML='<div data-pkg-purpose></div><div data-pkg-library-view></div>';
  const root=container.querySelector("[data-pkg-library-view]");
  window.mountPackagingPurpose(container.querySelector("[data-pkg-purpose]"));
  let family="conventional",type="lead",view="assembly",part=null,signal=false,step=0,defect=0;
  function render(focus){
   const list=family==="conventional"?conventional:advanced;
   const component=components[type];
   const hasDetailedAssembly=view==="assembly"&&(family==="conventional"||type==="flip");
   const [,name,category,description,tradeoff]=component?[type,...component]:list.find(item=>item[0]===type);
   const model=packages[type];
   const steps=waferSteps[type]||(type==="flip"?flipSteps:wireSteps);
   const partKeys=Array.from(new Set((model?.layers||[]).map(([key])=>key))).reverse();
   const selected=part||partKeys[0];
   const relatedDefects=defects.filter(([,keys])=>keys.some(key=>partKeys.includes(key)));
   let content;
   if(component){
    content=componentView(type,component);
   }else if(view==="structure"&&type==="hbm"){
    content='<figure class="pkg-hbm-reference"><img src="./hbm-reference.png" width="600" height="329" alt="HBM DRAM 적층과 로직 다이, GPU가 인터포저와 패키지 기판 위에 연결된 단면도"></figure>';
   }else if(view==="structure"){
    content='<div class="pkg-workspace"><div class="pkg-figure">'+diagram(model,[selected],null,signal)+'</div>'+
     '<div class="pkg-inspect"><h3>부품을 선택해 보세요</h3><div class="pkg-controls">'+partKeys.map(key=>
      button("part",key,parts[key][0],key===selected)).join("")+'</div><div class="pkg-explanation" aria-live="polite"><h4>'+
      escape(parts[selected][0])+'</h4><p>'+escape(parts[selected][1])+'</p></div>'+
     button("signal","toggle","신호 경로 보기",signal)+(type==="interposer"&&signal?'<p class="pkg-diagram-note">시안은 인터포저 가로 연결, 앰버는 HBM 내부 수직 연결</p>':"")+'</div></div>';
   }else if(hasDetailedAssembly){
    content='<div data-conventional-assembly></div>';
   }else if(view==="assembly"&&type==="hbm"){
    content='<div data-hbm-assembly></div>';
   }else if(view==="assembly"){
    const [title,change,check,keys]=steps[step];
    const visible=steps.slice(0,step+1).flatMap(item=>item[3]);
    content='<div class="pkg-controls pkg-step-list" aria-label="조립 단계">'+steps.map(([label],i)=>
     button("step",i,(i+1)+". "+label,step===i)).join("")+'</div>'+
     '<div class="pkg-workspace"><div class="pkg-figure">'+diagram(model,keys,visible,false)+'</div>'+
     '<div class="pkg-explanation"><h3>'+escape(title)+'</h3><p>'+escape(change)+'</p><h4>확인할 품질 항목</h4><p>'+escape(check)+'</p>'+
     '<p class="pkg-diagram-note">대표 조립 흐름입니다. 일부 단계와 세부 조건은 제품과 제조 방식에 따라 달라집니다.</p>'+
     cite(type==="hbm"?["hbm"]:family==="advanced"?["wafer","wafer2"]:["assembly"])+'</div></div>';
   }else if(view==="compare"){
    if(type==="flip"){
     content=compareSections("같은 BGA, 다른 다이 접속 방식",[
      ["bga","와이어 본딩 BGA",["wire","balls"]],["flip","플립칩 BGA",["bumps","balls"]]
     ],"와이어 본딩은 다이의 윗면에서 기판으로 경로가 우회합니다. 플립칩은 다이 아래 범프에서 기판으로 연결합니다. 두 예시의 외부 접속은 모두 BGA 솔더볼입니다.",["types"]);
    }else if(type==="interposer"||type==="hbm"){
     content=compareSections("패키지 안의 가로 연결과 스택 안의 수직 연결",[
      ["interposer","2.5D · 로직과 HBM",["bridge","logic"]],["hbm","3D · HBM 내부",["tsv","dram"]]
     ],"2.5D 예시의 시안 경로는 인터포저 위의 가로 연결이고, 앰버 경로는 HBM 스택 안쪽의 수직 연결입니다. 오른쪽에서는 스택의 내부 구조를 확대해 봅니다.",["advanced","hbm"]);
    }else{
     content=family==="conventional"?comparison():fanComparison();
    }
   }else{
    const [label,keys,what,check]=relatedDefects[defect];
    content='<div class="pkg-controls" aria-label="불량 유형">'+relatedDefects.map(([label],i)=>
     button("defect",i,label,i===defect)).join("")+'</div>'+
     '<div class="pkg-workspace"><div class="pkg-figure">'+diagram(model,keys,null,false)+'</div>'+
     '<div class="pkg-explanation"><h3>'+escape(label)+'</h3><p>'+escape(what)+'</p><h4>검사와 해석</h4><p>'+escape(check)+'</p>'+
     '<p class="pkg-diagram-note">강조 색은 확인할 후보 영역입니다. 특정 제품의 불량 데이터를 나타내지 않습니다.</p>'+cite(["reliability"])+'</div></div>';
   }
   const panelName=hasDetailedAssembly?(type==="flip"?name:"Conventional Packaging")+" · 조립 공정":name;
   root.innerHTML='<div class="pkg-top"><h2>패키징 기술 학습</h2>'+
    '<div class="pkg-controls" role="group" aria-label="패키징 학습 분류">'+
    button("family","conventional","Conventional Packaging",family==="conventional","pkg-family")+
    button("family","advanced","Advanced Packaging",family==="advanced","pkg-family")+'</div>'+
    '<p>SK하이닉스 후공정 3편은 컨벤셔널과 웨이퍼 레벨 공정을 비교합니다. 여기서 Advanced는 웨이퍼 레벨과 다이 통합을 함께 공부하는 메뉴 이름입니다.</p>'+cite(["types"])+'</div>'+
    '<div class="pkg-layout"><div class="pkg-library" aria-label="패키징 학습 항목 선택">'+libraryGroups[family].map(([label,keys])=>
     '<div class="pkg-library-group" role="group" aria-label="'+escape(label)+'"><h3>'+escape(label)+'</h3>'+
     keys.map(key=>components[key]?[key,...components[key]]:list.find(item=>item[0]===key)).map(([key,title,meta])=>
      '<button type="button" data-pkg-type="'+key+'" aria-pressed="'+(key===type)+'"><strong>'+escape(title)+'</strong><small>'+escape(meta)+'</small></button>'
     ).join("")+'</div>'
    ).join("")+'</div><section class="panel pkg-panel" aria-label="'+escape(panelName)+'">'+
    '<h3 class="pkg-title">'+escape(panelName)+'</h3>'+
    (hasDetailedAssembly?'':component?'<small>'+escape(category)+'</small><p>'+escape(description)+'</p>':'<small>'+escape(category)+'</small><p>'+escape(description)+'</p>'+
     '<p class="pkg-tradeoff"><strong>설계에서 고려할 점</strong> '+escape(tradeoff)+'</p>')+
    (component?'':'<div class="pkg-controls pkg-views" role="group" aria-label="학습 화면">'+(type==="hbm"?hbmViews:views).map(([key,label])=>button("view",key,label,key===view)).join("")+'</div>')+
    content+(component?'':cite(type==="hbm"?["hbm","types2"]:type==="interposer"?["advanced","types2"]:["types"]))+'</section></div>';
   if(hasDetailedAssembly)window.mountConventionalAssembly(root.querySelector("[data-conventional-assembly]"),type==="flip"?"flip":type==="lead"?"qfp":"wire");
   const hbmAssembly=root.querySelector("[data-hbm-assembly]");
   if(hbmAssembly)window.mountHbmAssembly(hbmAssembly);
   if(focus)root.querySelector(focus)?.focus({preventScroll:true});
  }
  root.onclick=event=>{
   const control=event.target.closest("[data-pkg-family],[data-pkg-type],[data-pkg-view],[data-pkg-part],[data-pkg-signal],[data-pkg-step],[data-pkg-defect]");
   if(!control)return;
   const data=control.dataset;
   if(data.pkgFamily){family=data.pkgFamily;type=family==="conventional"?"lead":"fanin";view=family==="conventional"?"assembly":"structure";part=null;signal=false;step=defect=0}
   if(data.pkgType){
    if(components[type])view="structure";
    type=data.pkgType;
    if(type==="hbm"&&!hbmViews.some(([key])=>key===view))view="structure";
    part=null;signal=false;step=defect=0;
   }
   if(data.pkgView)view=data.pkgView;
   if(data.pkgPart){if(view!=="structure")return;part=data.pkgPart}
   if(data.pkgSignal)signal=!signal;
   if(data.pkgStep!==undefined)step=Number(data.pkgStep);
   if(data.pkgDefect!==undefined)defect=Number(data.pkgDefect);
   const attr=Array.from(control.attributes).find(attribute=>attribute.name.startsWith("data-pkg-"));
   render('button['+attr.name+'="'+attr.value+'"]');
  };
  render();
 }
 window.mountPackaging=mountPackaging;
})();
