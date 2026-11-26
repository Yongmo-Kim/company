(() => {
 const refs={
  sk:["SK하이닉스 · HBM, TSV와 MR-MUF","https://news.skhynix.co.kr/future-talents-class-ep1/"],
  hbm3e:["SK하이닉스 · 12단 HBM3E 양산 발표","https://news.skhynix.co.kr/12hi-hbm3e-production/"],
  lam:["Lam Research · HBM 공정 기술","https://newsroom.lamresearch.com/high-bandwidth-memory-explained-semi-101"],
  etch:["Lam Research · 실리콘 깊은 식각","https://www.lamresearch.com/product/syndion-product-family/"],
  plate:["Lam Research · Cu 전해도금","https://www.lamresearch.com/product/sabre/"],
  thin:["DISCO · 박형화와 다이 강도","https://www-hq.disco.co.jp/eg/solution/technical_review/doc/TR16-03_Silicon%20wafer%20thinning%2C%20the%20singulation%20process%2C%20and%20die%20strength_20160610.pdf"],
  ncf:["삼성반도체 · HBM3E와 TC-NCF 사례","https://semiconductor.samsung.com/news-events/news/samsung-develops-industry-first-36gb-hbm3e-12h-dram/"],
  cowos:["TSMC · CoWoS-S 실리콘 인터포저","https://www.tsmc.com/english/dedicatedFoundry/technology/cowos"],
  test:["Amkor · 테스트 서비스","https://amkor.com/test-services/"],
  inspection:["NASA JPL · 분석과 시험","https://parts.jpl.nasa.gov/analysis-test-laboratory/"]
 };
 const steps=[
  ["DRAM 웨이퍼·베이스 다이 준비","메모리와 외부 인터페이스를 맡을 부품을 준비한다.",
   "DRAM 회로가 형성된 웨이퍼와 베이스 다이용 웨이퍼의 공정·검사 정보를 받는다.",
   "이 단계의 그림은 기능 구분을 보여준다. 베이스 다이는 스택과 외부 인터페이스 사이의 신호를 연결하며 세대와 제품에 따라 로직 구성이 다르다.",
   "ATE·프로버로 전기적 기준을 확인하고 다이 좌표와 결과를 기록한다. 준비·검사 시점은 업체별로 다르다.",
   "후속 박형화·개별화·적층에서 사용할 웨이퍼와 다이 정보.",
   "검사에서 통과해도 조립 후 접합 품질까지 확정되지 않는다. 기능 검사와 위치·로트 추적 정보를 별도로 유지한다.",["sk","lam"]],
  ["실리콘 내부 TSV 형성","DRAM 칩 내부를 통과할 수직 도체를 만든다.",
   "TSV 위치가 패터닝된 웨이퍼. 도식은 앞면에서 블라인드 비아를 만든 뒤 뒤에서 노출하는 예시다.",
   "깊은 Si 홀, 절연 라이너, 배리어·시드, Cu 충진, 표면 Cu 제거가 이어진다. DRAM 공정 중 어느 시점에 TSV를 넣는지는 통합 방식에 따라 달라진다.",
   "깊은 식각 장비가 홀을 만들고, 증착 장비가 측벽·바닥을 코팅한다. 전해도금으로 Cu를 채우고 CMP로 표면 과잉막을 제거할 수 있다.",
   "실리콘 안에 구리 TSV가 형성된 상태. 블라인드 비아의 끝은 뒷면에서 아직 덮여 있다.",
   "라이너 불연속은 Si 쪽 누설, 배리어 불연속은 금속 확산 위험, 시드 단절과 Cu 보이드는 높은 저항·개방으로 이어질 수 있다. 단면 SEM/TEM과 저항·누설 측정을 연결한다.",["lam","etch","plate"]],
  ["박형화·TSV 끝단 노출","적층 높이를 줄이고 다음 다이와 이어질 TSV 접속면을 만든다.",
   "앞면에서 TSV를 형성했지만 뒷면 실리콘이 비아 끝을 덮고 있는 웨이퍼.",
   "활성면 쪽을 임시 접착층과 캐리어로 지지한 채 뒷면 Si를 줄인다. 벌크 연삭 뒤 추가 Si 제거와 평탄화로 끝단을 노출하고 높이를 맞추는 대표 흐름이다.",
   "백그라인더가 제거량을 확보한다. 후속 식각·평탄화 방식은 공정 구성에 따라 달라진다.",
   "노출된 TSV 끝단이 있는 박형 웨이퍼. 캐리어의 분리 시점은 뒷면 공정·이송 방식에 따라 달라진다.",
   "끝단 미노출, 돌출 높이 편차, TTV, 휨, 미세 균열을 확인한다. 표면 높이 측정과 접속 저항을 비교하면 개방 후보를 좁힐 수 있다.",["lam","thin"]],
  ["접속부 형성·다이 분리","드러난 TSV를 접합 패드에 연결하고, 적층할 다이를 개별화한다.",
   "박형 웨이퍼와 노출된 TSV 끝단, 검사 지도.",
   "적용 예에서는 뒷면 절연층을 패터닝하고 RDL로 위치를 옮긴 뒤 패드·UBM·마이크로범프를 형성한다. RDL과 UBM은 구현에 따라 달라진다.",
   "배선·범프 장비가 금속 접속부를 만들고 다이싱 장비가 웨이퍼를 분리한다. 픽업에서는 다이 지도와 좌표를 연결한다.",
   "상하 접속부를 갖춘 개별 DRAM 다이와 베이스 다이.",
   "범프 공면성·치핑·다이 휨·패드 표면을 확인한다. 사용 가능한 다이를 고를 때 검사 상태와 이력을 함께 확인한다.",["lam","thin","sk"]],
  ["베이스 위 정렬·적층","베이스 다이 위로 DRAM 다이를 정렬해 수직 연결을 준비한다.",
   "적층 대상 DRAM 다이와 베이스 다이. 접합면에는 대응하는 범프와 패드가 있다.",
   "DRAM 다이를 한 장씩 정렬·배치한다. TSV는 다이 내부를 통과하고 마이크로범프는 인접 다이의 경계를 잇는다.",
   "다이 본더가 위치·회전·높이를 제어한다. 선택한 층 아래 접합부를 확대해서 두 층의 접속을 확인한다.",
   "수직 접속부가 정렬된 적층체. 화면의 네 DRAM층은 구조를 설명하는 예시다.",
   "접합부 오프셋과 높이 편차는 개방/브리지 위험을 높인다. 배치 로그와 높이 지도, 국부 단면을 비교한다.",["sk","lam"]],
  ["접합·층간 공간 보호","전기 접합을 형성하고 범프 주변의 좁은 간격을 보호한다.",
   "정렬된 DRAM 다이와 베이스 다이. 접합법에 따라 층간 재료를 넣는 순서가 달라진다.",
   "MR-MUF 예시는 적층 뒤 일괄 리플로로 솔더 접합을 형성하고, 몰디드 언더필로 좁은 공간을 채운다. TC-NCF는 필름을 사용하고 열·압력을 적용해 접합한다.",
   "리플로·몰딩 장비 또는 열압착 본더가 열과 압력, 충진 시점을 제어한다. 공개 제품 사례의 공정 파라미터는 이 도식에 사용하지 않는다.",
   "다이가 전기적으로 연결되고 층간 보호층이 형성된 스택.",
   "젖음·개방·브리지, 충진 보이드, 박리와 휨을 본다. 전기 측정과 X-ray/SAM을 함께 확인하고 필요시 단면 분석을 한다.",["sk","hbm3e","ncf"]],
  ["HBM 스택 검사·판정","조립 과정에서 새로 생긴 연결 이상을 통합 전에 걸러낸다.",
   "접합·충진이 완료된 HBM 스택과 이전 다이 검사 이력.",
   "스택 단위 전기 검사로 연결과 응답을 확인한다. 통합 패키지에서는 GPU–HBM 가로 경로와 시스템 수준의 동작을 다시 확인할 수 있다.",
   "테스터, 검사 인터페이스, 영상·계면 검사 장비를 제품별로 사용한다.",
   "판정을 마친 HBM 스택. 적층 전 다이, HBM 스택, 2.5D 통합 결과는 서로 다른 검사 시점이다.",
   "전기 검사는 개방·단락을 찾지만 물리적 위치를 단독 확정하기 어렵다. X-ray는 접합·충진 형상, SAM은 계면 박리 후보, 단면은 선택 위치의 실제 구조를 확인한다.",["lam","test","inspection"]]
 ];
 const rowTitles=["왜 하는가","들어오는 상태","추가·제거된 재료","장비의 역할","나가는 상태","불량과 확인할 측정"];
 const views=["HBM 스택 조립","GPU·HBM 2.5D 통합","신호·전원·열과 불량"];
 const svg=(name,body,height=217)=>'<svg class="pa-svg hbm-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+name+'">'+body+'</svg>';
 const rect=(x,y,w,h,cls)=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const path=(d,cls)=>'<path class="'+cls+'" d="'+d+'"/>';
 const dot=(x,y,r,cls)=>'<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 const text=(x,y,value)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+value+'</text>';
 const links=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [name,url]=refs[key];return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
 }).join("")+'</div>';
 const bar=(attr,group,entries,active)=>'<div class="pkg-controls hbm-controls" role="group" aria-label="'+group+'">'+entries.map(([key,title])=>
  '<button type="button" '+attr+'="'+key+'" aria-pressed="'+(key===active)+'">'+title+'</button>').join("")+'</div>';
 const readings=(labels,values)=>'<dl class="ox-defs pa-stage-notes">'+labels.map((name,i)=>'<dt>'+name+'</dt><dd>'+values[i]+'</dd>').join("")+'</dl>';
 const legend='<div class="photo-legend hbm-key"><span class="hbm-key-si">Si 다이</span><span class="hbm-key-tsv">구리 TSV·배선</span><span class="hbm-key-bump">층간 마이크로범프</span><span class="hbm-key-fill">절연·층간 보호재</span></div>';
 const tsvStages=[
  ["깊은 Si 홀 식각","마스크 개구를 통해 실리콘을 가공해. 깊이, 측벽 형상과 바닥 상태가 뒤의 피복에 영향을 준다."],
  ["절연 라이너","측벽·바닥을 절연막으로 덮어 Cu가 실리콘에 직접 닿지 않게 해."],
  ["배리어·시드","배리어는 확산을 줄이고 시드는 도금 전류를 전달해. 바닥 시드가 끊기거나 측벽이 얇으면 충진 불량이 날 수 있어."],
  ["Cu 전해도금","Cu가 홀 안을 채우고 표면에는 과잉 Cu가 남을 수 있어. 입구가 일찍 닫히면 내부 보이드가 생길 수 있어."],
  ["과잉 Cu 제거","CMP의 대표 예에서는 표면 과잉 Cu와 필요 없는 표면 금속을 제거해. 이 단계에서 반대쪽 실리콘에 덮인 TSV는 아직 드러나지 않았어."]
 ];
 function tsvDiagram(index){
  const trench=(x,y,width,bottom,style)=>path("M"+x+" "+y+"H"+(x+width)+"V"+(bottom-9)+"Q"+(x+width)+" "+bottom+" "+(x+width-10)+" "+bottom+
   "H"+(x+10)+"Q"+x+" "+bottom+" "+x+" "+(bottom-9)+"Z",style);
  return svg(tsvStages[index][0]+" 단면",
   rect(53,60,294,109,"hbm-si")+trench(156,60,88,151,index===0?"hbm-void":"hbm-insulator")+
   (index>=1?trench(163,60,74,143,index===1?"hbm-void":"hbm-barrier"):"")+
   (index>=2?trench(169,60,62,136,"hbm-copper"):"")+
   (index===2?trench(173,60,54,131,"hbm-void"):"")+
   (index===3?rect(53,47,294,13,"hbm-copper")+text(200,38,"과잉 Cu"):"")+
   text(106,127,"실리콘")+text(200,190,"반대쪽에는 Si가 남아 있음")+text(200,208,tsvStages[index][0]));
 }
 function waferGraphic(step){
  if(step===0)return svg("DRAM 웨이퍼와 베이스 다이 검사 흐름",
   '<circle cx="103" cy="96" r="58" class="hbm-si"/>'+
   [71,93,115].flatMap(x=>[72,94,116].map(y=>rect(x,y,18,18,"hbm-insulator"))).join("")+
   rect(93,94,18,18,"hbm-bump")+path("M171 95H231m-5-4 5 4-5 4","hbm-outline")+
   rect(251,77,93,42,"hbm-base")+text(102,29,"DRAM 웨이퍼")+text(298,101,"베이스 다이")+text(200,176,"웨이퍼 검사에서 다이 좌표와 판정을 기록"),187);
  if(step===2)return svg("활성면 캐리어 지지와 뒷면 TSV 끝단 노출",
   rect(65,120,270,46,"hbm-si")+rect(65,166,270,7,"hbm-insulator")+rect(65,173,270,17,"hbm-base")+
   [141,198,255].map(x=>rect(x,116,9,50,"hbm-copper")).join("")+
   path("M65 71H335 M65 120H335","hbm-outline")+path("M201 82V109m-5-5 5 5 5-5","hbm-outline")+
   text(200,60,"박형화 전 뒷면")+text(275,107,"TSV 끝단 노출")+text(200,185,"임시 캐리어")+text(101,158,"Si"),204);
  return svg("노출된 TSV에 RDL, UBM과 범프가 연결된 다이",
   [63,224].map(x=>rect(x,90,110,60,"hbm-si")+rect(x,83,110,7,"hbm-insulator")+
    rect(x+45,90,9,60,"hbm-copper")+rect(x+45,79,36,5,"hbm-copper")+
    rect(x+64,73,17,6,"hbm-barrier")+dot(x+73,67,7,"hbm-bump")).join("")+
   path("M199 67V161","hbm-cut")+text(198,53,"다이 분리")+text(105,24,"RDL · UBM")+text(299,36,"마이크로범프")+
   path("M104 30L134 76 M302 42V59","hbm-outline")+text(201,171,"공정 적용 예시 · RDL 및 UBM"),182);
 }
 const stackGeom={left:231,width:119,baseY:147,pitch:24,chip:17,viaX:296};
 function stackLayers(count,selected,joined,filled){
  const {left,width,baseY,pitch,chip,viaX}=stackGeom;
  let drawing=rect(left,baseY,width,20,"hbm-base")+rect(viaX,baseY,6,19,"hbm-copper")+
   text(left+29,baseY+14,"베이스");
  for(let i=1;i<=count;i++){
   const y=baseY-i*pitch;
   drawing+= (filled?rect(left,y+chip,width,pitch-chip,"hbm-insulator"):"")+
    rect(left,y,width,chip,"hbm-si")+
    [267,viaX,322].map(x=>rect(x,y,6,chip,"hbm-copper")+
     (joined?rect(x-1,y+chip,8,pitch-chip,"hbm-bump"):dot(x+3,y+chip+2,3,"hbm-bump"))).join("")+
    '<rect class="hbm-layer-outline'+(selected===i?' active':'')+'" x="'+left+'" y="'+y+'" width="'+width+'" height="'+pitch+'"/>'+
    text(left+23,y+12,"DRAM "+i);
  }
  return drawing;
 }
 function stackDrawing(step,layer){
  const count=step===4?layer:4;
  return svg(steps[step][0]+" HBM 스택",
   stackLayers(count,layer,step>=5,step>=5)+
   text(115,66,step===4?"현재 배치한 층":step===5?"접합과 층간 보호":"스택 검사")+
   path("M151 90H199L230 "+(stackGeom.baseY-layer*stackGeom.pitch+12),"hbm-outline")+
   text(116,131,"아래 인터페이스 확대")+text(200,191,"베이스 다이와 DRAM 4층 이내 · 교육용"),203);
 }
 function interfaceZoom(layer,misalign){
  const shift=misalign?36:0;
  const topX=64+shift;
  return svg("DRAM "+layer+"층에서 아래 다이로 연결되는 TSV와 미세 접합부",
   rect(49,110,303,45,layer===1?"hbm-base":"hbm-si")+
   rect(topX,41,267,47,"hbm-si")+
   [137,196,256].map(x=>rect(x+shift,42,10,44,"hbm-insulator")+
    rect(x+shift+2,42,6,46,"hbm-copper")+rect(x+shift-2,87,14,7,"hbm-barrier")+
    dot(x+shift+5,100,7,"hbm-bump")+rect(x-3,108,16,5,"hbm-barrier")+rect(x+2,113,6,40,"hbm-copper")).join("")+
   text(95+shift,62,"상부 DRAM")+text(290,143,layer===1?"베이스":"아래 DRAM")+
   text(202,26,"구리 TSV · 다이 내부")+text(200,178,misalign?"오프셋 예시 · 범프와 하부 패드가 어긋남":"범프 · 다이 사이 경계")+text(201,198,"확대 개념도 · 축척 없음"),207);
 }
 const joining=[
  ["MR-MUF","정렬·적층 → 매스 리플로 → 몰디드 언더필","스택의 범프를 일괄 리플로로 접합한 뒤 다이 사이의 공간을 충진한다. 리플로 중 스택 정렬 유지와 충진 균일도·휨이 중요하다.","hbm3e"],
  ["TC-NCF","필름 준비 → 위치 정렬 → 열·압력 접합","비전도성 필름을 사용한다. 열·압력이 걸리는 접합부와 필름이 동시에 변하므로 필름 잔사·보이드·압력 균일도와 국부 온도 이력을 관리한다.","ncf"]
 ];
 function joiningPanel(index){
  const [title,flow,body,source]=joining[index];
  return '<h4>'+title+'</h4><p class="ox-reading">'+flow+'</p>'+
   svg(title+" 층간 재료와 접합부 개념도",
    rect(65,54,269,28,"hbm-si")+rect(65,104,269,27,"hbm-si")+
    rect(65,82,269,22,index?"hbm-ncf":"hbm-insulator")+
    [132,200,268].map(x=>rect(x,81,12,24,"hbm-bump")).join("")+
    (index?path("M118 17V44 M199 17V44 M281 17V44","hbm-heat"):path("M347 93H295","hbm-outline"))+
    text(200,151,index?"열·압력과 필름":"몰디드 언더필이 범프 주변을 충진"),160)+
   '<p>'+body+'</p><p class="pkg-diagram-note">비교는 마이크로범프를 쓰는 대표 예시다. Cu·절연체 계면을 직접 접합하는 하이브리드 본딩은 별도 구조다.</p>'+links(source);
 }
 const integration=[
  ["실리콘 인터포저 준비","미세 가로 배선(RDL)과 실리콘을 아래로 통과하는 인터포저 TSV를 구분해. 이 예시는 실리콘 인터포저형의 개념도야."],
  ["GPU·HBM을 나란히 접합","완성된 HBM 스택과 GPU를 인터포저의 접속 패드에 맞춰 붙여. HBM 내부 적층은 이미 끝난 상태야."],
  ["패키지 기판에 연결","인터포저 아래 접합부를 통해 유기 패키지 기판으로 이어. 기판 비아는 유기층 사이를 잇고, 실리콘을 관통하는 인터포저 TSV와 위치와 재료가 달라."],
  ["PCB 연결·통합 검사","패키지 하단의 BGA 솔더볼이 PCB 단자로 이어져. 칩–인터포저 미세 접합부, 기판 하부 솔더볼과 시스템 테스트 경로를 구분해."]
 ];
 const traces={
  data:["데이터 신호","GPU 패드에서 인터포저의 가로 금속 배선을 거쳐 HBM 베이스 다이로 연결돼. 상부 DRAM까지는 스택 내부의 TSV와 층간 접합부가 수직 경로를 이뤄."],
  power:["전원·접지","전원은 PCB에서 BGA 볼·기판 비아·인터포저 TSV를 거쳐 스택에 공급돼. 접지·귀환도 별도의 연속 경로가 필요해. 이 그림에서는 주황이 공급, 보라가 귀환이야."],
  heat:["열 전달","열은 DRAM·로직과 주변 재료로 퍼져. 예시에서는 상부 냉각부 쪽과 기판 쪽 열 경로를 함께 보여줘. 재료와 냉각 설계에 따라 상대적인 흐름이 달라져."]
 };
 const failures=[
  ["TSV 충진 보이드",299,105,"DRAM 다이 내부의 Cu TSV","높은 비아 저항 또는 간헐적 개방이 생길 수 있어. 위치별 전기 저항과 국부 단면을 비교해.",
   "X-ray의 대비·해상도로 미세 결함을 놓칠 수 있다. 필요한 위치를 정해 SEM/TEM 단면을 확인해."],
  ["층간 범프 개방",299,120,"두 다이 사이 접합부","저항 증가나 특정 층 채널의 개방으로 나타날 수 있어. 접합 높이, 젖음과 오프셋 후보를 살펴봐.",
   "전기 검사가 실패 층을 좁혀 주지만 미접합면의 상태를 확정하려면 단면과 위치 교차 확인이 필요해."],
  ["범프 브리지",312,144,"인접 범프 사이","다른 신호 또는 전원·접지가 연결돼 단락이 날 수 있어.",
   "전기적 단락 경로와 X-ray의 금속 형상을 대조해. 투영 영상에서 층이 겹치면 추가 각도나 단면을 확인해."],
  ["층간 충진 보이드",248,96,"층간 보호재 내부","국부 충진 공백이 열·기계 조건에 영향을 줄 수 있어.",
   "SAM이나 적합한 영상의 이상 위치를 비교해. 재료와 두께에 따라 감도가 달라지므로 필요한 경우 단면으로 확인해."],
  ["휨·계면 박리",240,199,"인터포저–기판 인접부의 예시","열팽창 차이로 휨이 커지거나 계면이 분리될 수 있어. 스택 내부의 계면도 별도 후보야.",
   "온도별 높이·휨 지도와 SAM을 비교하고, 박리 위치와 전기 결과가 일치하는지 확인해."]
 ];
 function integrationDrawing(step,mode,focus=-1){
  const gpu=step>=1?rect(56,123,116,44,"hbm-base")+text(112,149,"GPU / 로직")+
   [80,112,144].map(x=>rect(x,167,8,12,"hbm-bump")).join(""):"";
  const memory=step>=1?stackLayers(4,0,true,true)+[267,296,322].map(x=>rect(x,167,8,12,"hbm-bump")).join(""):"";
  const substrate=step>=2?rect(35,205,330,30,"hbm-board")+[267,322].map(x=>rect(x,207,7,28,"hbm-sub-via")).join("")+
   [80,145,268,322].map(x=>rect(x,195,8,10,"hbm-bump")).join("")+
   text(113,228,"패키지 기판")+text(305,227,"유기 기판 비아"):"";
  const pcb=step===3?[67,115,167,218,271,325].map(x=>dot(x,243,8,"hbm-bump")).join("")+
   rect(28,251,344,16,"hbm-board")+text(79,264,"PCB")+text(146,249,"BGA 솔더볼"):"";
  const overlays={
   data:path("M116 144V185H299","hbm-trace hbm-data")+path("M299 185V51","hbm-trace hbm-vertical"),
   horizontal:path("M116 144V185H299V157","hbm-trace hbm-data"),
   vertical:path("M299 157V51","hbm-trace hbm-vertical"),
   power:path("M271 260V183H270V52","hbm-trace hbm-power")+path("M325 52V260","hbm-trace hbm-return"),
   heat:path("M147 142L147 83V41m-6 8 6-8 6 8 M269 77L269 40m-6 8 6-8 6 8 M85 146L67 221m-3-9 3 9 7-6","hbm-heat")
  };
  const callout=focus<0?"":dot(failures[focus][1],failures[focus][2],9,"hbm-fault");
  return svg("GPU와 HBM이 실리콘 인터포저, 패키지 기판 및 PCB에 연결된 개념도",
   rect(48,179,305,17,"hbm-interposer")+path("M80 185H325","hbm-rdl")+
   [267,322].map(x=>rect(x,181,7,15,"hbm-copper")).join("")+
   gpu+memory+substrate+pcb+
   text(145,192,"실리콘 인터포저 · RDL")+text(304,191,"인터포저 TSV")+
   (mode==="heat"?rect(56,25,294,9,"hbm-board")+text(203,18,"상부 냉각부 예시"):"")+
   (overlays[mode]||"")+callout+
   text(200,289,"대표 단면 · 축척 없음"),299);
 }
 function introduction(){
  return '<section class="panel pa-purpose"><h3>HBM은 왜 위로 쌓고, GPU 옆에는 왜 나란히 놓을까?</h3>'+
   '<p><strong>스택 내부는 위아래로, 인터포저 위에서는 옆으로.</strong> DRAM을 쌓으면 패키지의 같은 바닥 면적에서 더 많은 메모리를 담을 수 있어. 완성된 HBM 스택과 GPU를 가까이 놓으면 인터포저의 짧고 촘촘한 가로 배선으로 넓은 데이터 인터페이스를 구성할 수 있어.</p>'+
   integrationDrawing(3,"data")+'<p class="pkg-diagram-note">시안: GPU–인터포저–베이스 다이의 가로 경로. 앰버: HBM 스택 내부의 수직 접속.</p>'+links("sk","cowos")+'</section>';
 }
 function stackView(){
  return '<p>웨이퍼 준비부터 판정을 마친 스택까지. TSV 형성, 박형화와 범프 접합은 각각 다른 단계야.</p>'+
   bar("data-hbm-step","HBM 스택 7단계",steps.map(([title],i)=>[i,(i+1)+". "+title]),0)+
   '<div class="pkg-controls hbm-controls"><button type="button" data-hbm-prev>이전</button>'+
   '<button type="button" data-hbm-play aria-pressed="false">자동 재생</button><button type="button" data-hbm-next>다음</button>'+
   '<output data-hbm-step-count aria-live="polite"></output></div><div data-hbm-stack-content></div>';
 }
 function bindStack(root){
  const host=root.querySelector("[data-hbm-stack-content]"),stages=[...root.querySelectorAll("[data-hbm-step]")];
  const play=root.querySelector("[data-hbm-play]"),previous=root.querySelector("[data-hbm-prev]"),next=root.querySelector("[data-hbm-next]");
  let step=0,layer=1,tsv=0,join=0,misalign=false,timer;
  function pause(){
   clearInterval(timer);timer=undefined;play.textContent="자동 재생";play.setAttribute("aria-pressed","false");
  }
  function drawDetail(focus){
   const [title,...info]=steps[step],sourceKeys=info.pop();
   const tsvTools=step===1?bar("data-hbm-tsv","TSV 형성 세부 단계",tsvStages.map(([name],i)=>[i,name]),tsv)+
    '<p data-hbm-tsv-copy aria-live="polite">'+tsvStages[tsv][1]+'</p>':"";
   const drawing=step===1?tsvDiagram(tsv):step>=4?stackDrawing(step,layer):waferGraphic(step);
   const zoom=step>=4?'<section class="panel hbm-subpanel"><h4>선택한 층의 아래 접합부 확대</h4>'+
    bar("data-hbm-layer","DRAM 층 선택",Array.from({length:4},(_,i)=>[i+1,"DRAM "+(i+1)+"층"]),layer)+
    bar("data-hbm-align","접합 정렬 비교",[[0,"정렬 상태"],[1,"정렬 오차 예시"]],misalign?1:0)+
    interfaceZoom(layer,misalign)+'<p><strong>DRAM '+layer+'층 ↔ '+(layer===1?"베이스 다이":"DRAM "+(layer-1)+"층")+
    '</strong> · 보라 범프가 다이 경계를, 구리색 TSV가 다이 내부를 연결해.</p></section>':"";
   host.innerHTML='<h4 data-hbm-stage-title>'+title+'</h4>'+tsvTools+drawing+legend+readings(rowTitles,info)+zoom+
    (step===5?'<section class="panel hbm-subpanel">'+bar("data-hbm-join","층간 접합 방식 비교",joining.map(([name],i)=>[i,name]),join)+joiningPanel(join)+'</section>':"")+
    (step===6?'<ol class="pa-flow"><li>적층 전 다이 검사</li><li>적층 완료 HBM 검사</li><li>GPU와 통합한 뒤 패키지 검사</li></ol>':"")+
    '<p class="pkg-diagram-note">대표 학습 흐름 · 층수, 치수와 검사 조건은 제품별 양산 사양을 나타내지 않아.</p>'+links(...sourceKeys);
   if(focus)host.querySelector(focus)?.focus({preventScroll:true});
  }
  function draw(){
   stages.forEach((button,index)=>button.setAttribute("aria-pressed",String(index===step)));
   root.querySelector("[data-hbm-step-count]").textContent=(step+1)+" / "+steps.length;
   previous.disabled=step===0;next.disabled=step===steps.length-1;drawDetail();
  }
  host.onclick=event=>{
   const button=event.target.closest("[data-hbm-tsv],[data-hbm-layer],[data-hbm-join],[data-hbm-align]");
   if(!button)return;
   const attr=[...button.attributes].find(item=>item.name.startsWith("data-hbm-"));
   const value=Number(attr.value);
   switch(attr.name){
    case "data-hbm-tsv":tsv=value;break;
    case "data-hbm-layer":layer=value;break;
    case "data-hbm-join":join=value;break;
    case "data-hbm-align":misalign=Boolean(value);break;
   }
   drawDetail('button['+attr.name+'="'+value+'"]');
  };
  stages.forEach((button,i)=>button.onclick=()=>{pause();step=i;draw()});
  previous.onclick=()=>{pause();step--;draw()};next.onclick=()=>{pause();step++;draw()};
  play.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(step===steps.length-1){step=0;draw()}
   play.textContent="일시정지";play.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!root.isConnected){pause();return}
    step++;draw();if(step===steps.length-1)pause();
   },2150);
  };
  draw();return pause;
 }
 function integrationView(){
  return '<section class="panel hbm-subpanel"><h4>2.5D 통합 순서 · 실리콘 인터포저 예시</h4>'+
   bar("data-hbm-integration","2.5D 조립 단계",integration.map(([name],i)=>[i,(i+1)+". "+name]),0)+
   bar("data-hbm-link","연결 경로 강조",[["none","전체 구조"],["horizontal","GPU–HBM 가로"],["vertical","HBM 내부 수직"]],"none")+
   '<div data-hbm-integration-content></div><p>CoWoS-S는 실리콘 인터포저를 사용한 공개 사례야. CoWoS-R·L 등은 인터포저 구성이 다를 수 있어.</p>'+links("cowos")+'</section>';
 }
 function bindIntegration(root){
  const stages=[...root.querySelectorAll("[data-hbm-integration]")],paths=[...root.querySelectorAll("[data-hbm-link]")];
  let stage=0,mode="none";
  function draw(){
   stages.forEach((button,i)=>button.setAttribute("aria-pressed",String(stage===i)));
   paths.forEach(button=>{
    button.disabled=stage===0&&button.dataset.hbmLink!=="none";
    button.setAttribute("aria-pressed",String(button.dataset.hbmLink===mode));
   });
   const [title,body]=integration[stage];
   root.querySelector("[data-hbm-integration-content]").innerHTML='<h4>'+title+'</h4>'+
    integrationDrawing(stage,mode)+'<p>'+body+'</p>'+
    (mode==="horizontal"?'<p>GPU → 인터포저 상면 RDL → HBM 베이스 다이.</p>':
     mode==="vertical"?'<p>베이스 다이 → 접합부 → DRAM 내부 TSV → 상부 DRAM.</p>':"");
  }
  stages.forEach((button,i)=>button.onclick=()=>{stage=i;if(stage===0)mode="none";draw()});
  paths.forEach(button=>button.onclick=()=>{mode=button.dataset.hbmLink;draw()});
  draw();
 }
 function analysisView(){
  return '<section class="panel hbm-subpanel"><h4>같은 단면에서 세 가지 경로 보기</h4>'+
   bar("data-hbm-trace","데이터·전원·열 경로",Object.entries(traces).map(([key,[name]])=>[key,name]),"data")+
   '<div data-hbm-trace-content></div><p class="pkg-diagram-note">애니메이션은 연결 경로를 강조하는 표현이야. 실제 전자·신호 속도나 특정 제품의 배선, 정량적 열 해석을 재현하지 않아.</p>'+links("sk","cowos")+'</section>'+
   '<section class="panel hbm-subpanel"><h4>불량이 생기는 위치와 검사 방법</h4>'+
   bar("data-hbm-fault","불량 위치 선택",failures.map(([name],i)=>[i,name]),0)+
   '<div data-hbm-fault-content></div>'+links("inspection","test","lam")+'</section>';
 }
 function bindAnalysis(root){
  const traceButtons=[...root.querySelectorAll("[data-hbm-trace]")],faultButtons=[...root.querySelectorAll("[data-hbm-fault]")];
  function trace(key){
   traceButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.hbmTrace===key)));
   root.querySelector("[data-hbm-trace-content]").innerHTML=integrationDrawing(3,key)+'<p>'+traces[key][1]+'</p>';
  }
  function fault(index){
   faultButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
   const [, , ,position,observation,test]=failures[index];
   root.querySelector("[data-hbm-fault-content]").innerHTML=integrationDrawing(3,"none",index)+
    readings(["발생 위치","검사에서 보이는 현상","추가로 확인할 데이터"],[position,observation,test])+
    '<p class="pkg-diagram-note">표시 위치와 검사 결과는 교육용 사례야.</p>';
  }
  traceButtons.forEach(button=>button.onclick=()=>trace(button.dataset.hbmTrace));
  faultButtons.forEach((button,i)=>button.onclick=()=>fault(i));
  trace("data");fault(0);
 }
 const chapters=[[stackView,bindStack],[integrationView,bindIntegration],[analysisView,bindAnalysis]];
 window.mountHbmAssembly=root=>{
  root.innerHTML='<div class="hbm-assembly">'+introduction()+
   '<div class="pkg-controls hbm-controls" role="tablist" aria-label="HBM 조립 학습">'+views.map((name,i)=>
    '<button type="button" role="tab" id="hbm-chapter-'+i+'" aria-controls="hbm-content">'+name+'</button>').join("")+
   '</div><div id="hbm-content" class="hbm-content" role="tabpanel" tabindex="0"></div></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#hbm-content");
  let cleanup,active;
  function activate(index){
   if(active===index)return;
   cleanup?.();active=index;
   buttons.forEach((button,i)=>{button.setAttribute("aria-selected",String(i===index));button.tabIndex=i===index?0:-1});
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [render,bind]=chapters[index];content.innerHTML=render();cleanup=bind(content);
  }
  buttons.forEach((button,i)=>{
   button.onclick=()=>activate(i);
   button.onkeydown=event=>{
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[event.key];
    if(next===undefined)return;
    event.preventDefault();activate(next);buttons[next].focus();
   };
  });
  activate(0);
 };
})();
