"use strict";
const report="https://kind.krx.co.kr/external/2026/03/18/000935/20260318004540/11011.htm";
const earlier="https://kind.krx.co.kr/external/2024/03/19/000906/20240319003858/11011.htm";
const companies={TSE:{name:"티에스이",code:"131290",source:"제31기 사업보고서",sourceUrl:report,asOf:"2025-12-31",updated:"2026-11-25",verified:true,note:"연결 연간 실적 · 제품 비중은 별도 기준",
 finance:[[2021,3077,546],[2022,3392.64,566.46,531.63,4356.01,1050.27,3305.74],[2023,2491.48,-23.80,-20.95,4431.21,952.97,3478.24],[2024,3480.53,398.99,450.32,5194.08,1197.10,3996.98],[2025,4289.01,491.72,400.44,6080.26,1434.62,4645.64]],
 shares:[["프로브카드",46.1],["인터페이스 보드",30.4],["테스트 소켓",13.6],["OLED 검사장비",9.8],["기타",0.1]],staff:985,rd:null,
 products:[["프로브카드","웨이퍼 테스트","프로브 팁을 웨이퍼 패드에 접촉시켜 칩을 절단하기 전에 전기 특성을 검사한다. 미세 피치에서는 팁 정렬 오차와 접촉 저항의 편차가 측정 재현성을 좌우한다."],["인터페이스 보드","최종 테스트","테스터 채널과 검사 대상 패키지 사이에서 신호와 전원을 분배한다. 고밀도 PCB에서는 비아와 커넥터의 임피던스 불연속, 리턴 경로, 전원 노이즈를 함께 검토한다."],["테스트 소켓","최종 테스트","교체 가능한 접촉부로 패키지 단자와 보드를 연결한다. 반복 삽입 뒤에도 접촉 저항이 일정해야 하며 온도 변화에 따른 변형도 고려한다."]],
 sections:{
 "기업 개요":[["주식회사 티에스이 · TSE Co., Ltd.","코스닥 131290 · 보고서 제출 당시 대표이사 김철호·김명진. 본점은 충남 천안시 서북구 직산읍 군수1길 189. 연구소·생산시설별 역할은 확인 필요."],["1995 · 설립","8월 31일 반도체 검사장비 및 주변기기 사업으로 출발."],["2011 · 기업공개","1월 5일 기업공개."],["2025 · 연결 범위","엘디티 편입. 주요 관계사로 지엠테스트, 타이거일렉, 메가터치 등이 있다."]],
 "공급망":[["검사 부품 → 직접 수요 → 최종 수요","프로브카드와 테스트 인터페이스는 반도체 제조·검사 현장에 공급된다. 서버·모바일 기기의 칩 수요는 간접 수요다."],["고객 집중 위험 · 분석","고객의 검사 장비 도입이나 제품 전환이 지연되면 인터페이스 발주 시점도 바뀔 수 있다. 직접 고객 실명·고객별 비중·지역별 비중은 확인 필요."]],
 "기술·연구개발":[["Signal Integrity · 신호 무결성","전송선 폭과 기준면이 바뀌면 반사가 발생한다. 보드와 소켓을 합친 채널의 삽입손실·반사손실을 주파수별로 보면 불량 칩과 측정 경로 문제를 구분하는 데 도움이 된다."],["Power Integrity · 전원 무결성","동시 스위칭 때 전원 전압이 흔들리면 정상 칩도 타이밍 검사에서 실패할 수 있다. 디커플링 위치와 전류 귀환 경로를 함께 검토한다."],["접촉 구조 특허 · 공식 공시","2025년 모듈 조립형 테스트 소켓 및 반도체 소자 테스트용 프로브 헤드 등록 기록이 있다. 등록 사실만으로 양산 적용 여부를 판단할 수 없다."]],
 "경쟁사":[["프로브카드 · 국내","피엠티, 마이크로투나노, 코리아인스트루먼트가 피엠티 공시의 비교 대상이다. 기업 전체 매출에는 다른 제품도 포함될 수 있어 제품별 매출·고객 인증·접촉 방식 기준으로 비교한다."]],
 "성장성":[["HBM · 웨이퍼 테스트","분석 및 전망 — 여러 다이를 적층하면 불량 다이 한 개의 비용 영향이 커진다. 적층 전 선별 강화는 프로브카드 수요 요인이지만 실제 매출은 고객 인증과 검사 방식에 달려 있다."],["AI 반도체 · 최종 테스트","고속 I/O와 큰 전류를 다루는 패키지는 보드·소켓의 신호 및 전원 특성 검증을 요구한다. 특정 제품 채택·증설 규모는 확인 필요."]],
 "리스크·SWOT":[["강점","분석 · 웨이퍼 및 패키지 양쪽 검사 단계에 제품이 있다."],["약점","분석 · 검사 조건이 고객별로 달라 설계와 인증 비용이 반복될 수 있다."],["기회","분석 · 미세 피치와 고속화가 접촉 구조 및 보드 설계의 부가가치를 높일 수 있다."],["위협","분석 · 고객 투자 축소, 단가 인하 및 경쟁사의 인증 획득은 물량과 마진에 영향을 줄 수 있다."]],
 "직무 분석":[["보드 설계 · 전공 연계 분석","고속 디지털 신호의 에지와 전송선 반사를 함께 다룬다. RF 전공은 S파라미터 해석에, 디지털 회로 지식은 타이밍 마진 분석에 연결된다. 연습 과제는 PCB 배선 변경 전후 아이 다이어그램 비교."],["소켓·프로브 개발 · 전공 연계 분석","미세 피치의 접촉력과 저항을 반복 측정하고 온도별 분포를 비교한다. 기구 공차와 재료 특성, 신뢰성 평가 지식이 중요하다."],["검증 엔지니어링 · 전공 연계 분석","오실로스코프·TDR·네트워크 분석기는 파형·불연속 위치·손실을 관찰하는 일반적인 계측기다. 공식 공고 기준 직무명·근무지·필수 도구·KPI는 확인 필요."]],
 "급여·근무 환경":[["직원 1인 평균 급여 · 4,700만 원","2025년 직원 현황 기준. 공제 전 근로소득 기준이며 복리후생비와 퇴직급여충당금은 제외. 신입 초봉·성과급 기준은 확인 필요."],["평균 근속 · 5년 3개월","2025년 말 직원 985명. 시차출퇴근제 사용자는 637명으로 집계됐다. 개별 직무 적용 여부는 채용 시 확인해야 한다."]]},
 questions:[["웨이퍼 검사와 패키지 검사에서 TSE 제품은 어떻게 달라지나요?","검사 대상 → 접촉 방식 → 프로브카드와 보드·소켓의 역할 순으로 설명하세요."],["고속 보드의 측정 파형이 흔들리면 무엇부터 확인하나요?","측정 기준면과 프로브 보정, 리턴 경로, 반사와 전원 노이즈를 차례로 점검하세요."],["TSE에 지원한 이유를 전공 프로젝트와 연결해 보세요.","선택한 제품 하나와 직접 측정한 지표, 문제 해결 경험을 연결하세요."]] }};
const menus=["대시보드","핵심 기술 분석","주식시장","최신 뉴스"];
const industries={
 semiconductor:{label:"반도체 밸류체인",defaultCompany:"TSE",categories:[
  {key:"fabless",name:"Fabless",description:"팹리스 · 설계"},
  {key:"manufacturing",name:"Manufacturing / IDM",description:"칩 제조 · 파운드리"},
  {key:"osat",name:"OSAT",description:"패키징·테스트 · 후공정"},
  {key:"suppliers",name:"Suppliers",description:"소재·부품·장비"}
 ]},
 defense:{label:"방위산업 밸류체인",defaultCompany:"LIG",categories:[
  {key:"aerospace",name:"Aerospace & Space",description:"항공·우주"},
  {key:"missiles",name:"Missiles & Radar",description:"유도무기·센서"},
  {key:"land",name:"Land Systems",description:"지상·기동무기"},
  {key:"electronics",name:"Defense Electronics / C4I",description:"방산전자·지휘통제통신"}
 ]}
};
const ligReport="https://kind.krx.co.kr/external/2026/03/23/001725/20260323007318/11011.htm";
const ligHistory="https://kind.krx.co.kr/external/2024/05/30/000072/20240530000142/99667.htm";
const ligCareer="https://lignex1.recruiter.co.kr/mrs2/attachFile/downloadFile?fileUid=a42f42ee-3a2b-47fe-aaca-cc2f23b1c728.pdf";
const ligProducts="https://www.ligdefenseaerospace.com/business/gddWpnList.do";
companies.LIG={
 name:"LIG넥스원",displayName:"LIG D&A · 구 LIG넥스원",market:"KOSPI",code:"079550",
 source:"2025년 사업보고서",sourceUrl:ligReport,asOf:"2025-12-31",updated:"2026-11-25",verified:true,
 note:"연결 연간 실적 · 직원 수는 등기임원 제외 · R&D는 보조금 차감 전",
 finance:[[2021,18221.94,972.01],[2022,22207.52,1791.12],[2023,23085.71,1863.78],[2024,32763.40,2233.89],[2025,43069.36,3194.42]],
 staff:5382,rd:"1,649.63억 원",newsQuery:'"LIG넥스원" OR "LIG D&A" OR "LIG 디펜스"',
 directory:{industry:"defense",category:"missiles",relatedCategories:["aerospace","electronics"],
  role:"정밀유도 · 감시정찰 · 방산전자",products:"천궁-II · L-SAM · 비궁",tags:["체계종합","항공전자","C4I"]},
 brief:[
  ["기업 개요",["사업의 뿌리는 1976년이며 현 법인은 1998년 설립됐다. LIG 계열로 2004년 LG이노텍 방산 부문을 양수했고, 2026년 3월 31일 LIG Defense&Aerospace로 사명을 바꿨다.","2025년 말 직원 5,382명. 판교와 용인·대전은 연구개발 거점, 구미는 생산·시험 거점이며 김천과 진해에도 생산시설이 있다."],[[ligReport,"사업보고서"],["https://www.thessen-lig.com/svcShowWebZinDetail.do?contentsSeq=1093","회사 사업장 소개"],["https://www.ligdefenseaerospace.com/","공식 홈페이지"]]],
  ["사업 분야와 주요 제품",["정밀타격 포트폴리오에는 천궁-II와 L-SAM 관련 사업, 비궁이 있다. 이외 감시정찰, 지휘통제·통신, 항공전자·전자전 사업을 운영한다.","취업 준비에서는 제품명과 함께 해당 공고가 체계종합, 구성품 설계, 생산기술, 품질 중 무엇을 담당하는지 확인하면 업무 범위를 좁힐 수 있다."],[[ligProducts,"공식 제품 포트폴리오"],[ligReport,"사업 부문 공시"]]],
  ["고객과 공급망",["2025년 공시상 매출 비중은 방위사업청 46.4%, 국방과학연구소 12.0%, 한국항공우주산업 6.6%다. 전체 연결 매출 중 수출 비중은 19.9%다.","사우디아라비아와 이라크의 천궁-II 공급 계약이 공시됐다. 계약 규모·수주잔고·해당 연도 매출은 각각 다른 지표다. 국가별 당기 의존도는 확인 필요."],[[ligReport,"매출처·수출·수주 공시"]]],
  ["산업 구조와 경쟁 구도",["LIG D&A의 비교 기준은 유도무기·감시정찰·항공전자 등 체계와 구성품이다. 한화시스템의 레이다·항공전자, 미국 Raytheon의 통합 방공 제품군과 분야별로 비교할 수 있다.","한국항공우주산업은 항공 부문 비교 대상으로 볼 수 있으며, 2025년 공시에는 LIG의 거래처로도 기재된다. 매출 규모만으로 직접 경쟁 또는 시장점유율을 판단하기 어렵다."],[[ligReport,"사업 영역과 주요 매출처"],["https://www.hanwhasystems.com/upload/202605/3f78b266de5a44c39960f85fba30a93a.pdf","한화시스템 공시"],["https://www.rtx.com/raytheon/what-we-do/integrated-air-and-missile-defense","Raytheon 제품군"]]],
  ["핵심 기술과 연구개발",["2025년 말 공시에 연구개발 인력 3,198명, 등록 특허 2,486건이 기재됐다. 공개 연구 분야는 감시정찰, 미사일시스템, C5ISR, 위성·무인 분야를 포함한다.","체계종합 직무의 공통 기반은 요구사항 추적, 모듈 간 인터페이스 관리, 시험 결과 검증이다. 자소서에는 일반 프로젝트에서 발견한 결함과 재현·검증 과정을 설명할 수 있다."],[[ligReport,"연구개발 및 지식재산 공시"]]],
  ["인재상과 직무 가이드",["LIG 그룹은 개방과 긍정, 혁신 추구, 지속 성장을 핵심 가치로 소개한다. 공식 채용 자료에는 체계종합, HW 설계·검증, SW 등 직무가 제시됐다.","체계종합은 팀 간 요구사항 충돌을 해결한 경험, HW는 회로 설계와 측정 결과, SW는 테스트와 오류 재현 경험을 활용해 지원서 문단을 작성할 수 있다. 근무지는 공고별 확인."],[[ligCareer,"공식 채용 직무 자료"],["https://www.thessen-lig.com/svcShowWebZinDetail.do?contentsSeq=1362","그룹 핵심 가치"]]]
 ],
 financeSources:[[ligHistory,"2021–2023년 연결 공시"],[ligReport,"2023–2025년 연결 공시"]]
};
companies.TSE.directory={
 industry:"semiconductor",
 category:"suppliers",
 role:"부품 · 검사장비",
 products:"프로브카드 · 인터페이스 보드 · 테스트 소켓",
 tags:["EDS · 웨이퍼 테스트","최종 테스트"]
};
const stages=["설계","전공정","웨이퍼 테스트","패키징","최종 테스트","완제품"];
const $=s=>document.querySelector(s), out=$("#screen");
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
let id=Object.keys(companies)[0],page=0,c=companies[id],state=read("si."+id);
function save(){try{localStorage.setItem("si."+id,JSON.stringify(state))}catch{alert("브라우저 저장 공간을 사용할 수 없습니다. JSON으로 백업하세요.")}}
function card(title,body){return '<section class="panel"><h2>'+esc(title)+'</h2>'+body+'</section>'}
function detail(title,body){return '<details><summary>'+esc(title)+'</summary><p>'+esc(body)+'</p></details>'}
function link(url,title){try{if(!["https:","http:"].includes(new URL(url).protocol))return ""}catch{return ""}return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+'</a>'}
function pick(key,targetPage=page===2?2:0){
 id=key;c=companies[id];state=read("si."+id);
 activeTechSub=(c.techTabs||techTabs)[0].key;
 page=targetPage;
 $("#matches").replaceChildren();$("#search").value="";
 if(activeIndustry!==c.directory.industry){
  activeIndustry=c.directory.industry;
  activeCategory=c.directory.category;
  renderCategories();
 }else if(!belongsToCategory(c,activeCategory)){
  activeCategory=c.directory.category;
  renderDock();
 }
 render();
}
function choices(target,keys){target.replaceChildren();for(const key of keys){const b=document.createElement("button");b.textContent=key+" · "+companies[key].name;b.onclick=()=>pick(key);target.append(b)}}
let activeIndustry=c.directory.industry;
let activeCategory=c.directory.category;
function belongsToCategory(company,category){
 const entry=company.directory;
 return entry?.industry===activeIndustry&&(entry.category===category||Boolean(entry.relatedCategories?.includes(category)));
}
function renderCategories(){
 const filters=$("#categories");
 filters.replaceChildren();
 const industry=industries[activeIndustry];
 document.documentElement.dataset.industry=activeIndustry;
 $("#directory-context").textContent=industry.label;
 for(const button of $("#industries").children){
  button.setAttribute("aria-pressed",String(button.dataset.industry===activeIndustry));
 }
 for(const category of industry.categories){
  const button=document.createElement("button");
  button.type="button";
  button.dataset.category=category.key;
  button.title=category.description;
  button.textContent=category.name;
  filters.append(button);
 }
 if(activeIndustry==="semiconductor"){
  const study=document.createElement("button");
  study.type="button";
  study.dataset.category="process-study";
  study.className="study-filter";
  study.textContent="8대 공정";
  filters.append(study);
 }
 filters.onclick=event=>{
  const button=event.target.closest("[data-category]");
  if(!button||button.dataset.category===activeCategory)return;
  const wasStudying=activeCategory==="process-study";
  activeCategory=button.dataset.category;
  renderDock();
  if(wasStudying||activeCategory==="process-study")render();
 };
 renderDock();
}
$("#industries").onclick=event=>{
 const button=event.target.closest("[data-industry]");
 if(button&&button.dataset.industry!==activeIndustry)pick(industries[button.dataset.industry].defaultCompany);
};
function renderDock(){
 const directory=$("#companies");
 directory.replaceChildren();
 for(const filter of $("#categories").children){
  filter.setAttribute("aria-pressed",String(filter.dataset.category===activeCategory));
 }
 directory.hidden=activeCategory==="process-study";
 if(directory.hidden)return;
 for(const [key,company] of Object.entries(companies)){
  const entry=company.directory;
  if(!belongsToCategory(company,activeCategory))continue;
  const button=document.createElement("button");
  button.type="button";
  button.className="chip-card";
  button.dataset.company=key;
  button.innerHTML='<span class="chip-icon" aria-hidden="true"></span><span class="chip-copy"><small>'+
   esc(entry?.role)+'</small><strong>'+esc(key)+' <span>'+esc(company.name)+'</span></strong><span class="chip-products">'+
   esc(entry?.products)+'</span><span class="process-tags">'+(entry?.tags||[]).map(tag=>'<span>'+esc(tag)+'</span>').join("")+'</span></span>';
  button.onclick=()=>pick(key);
  directory.append(button);
 }
 if(!directory.childElementCount)directory.innerHTML='<p class="empty-dock">이 분류에 등록된 기업이 없습니다.</p>';
 markCompany();
}
function markCompany(){
 for(const button of $("#companies").querySelectorAll("button")){
  if(button.dataset.company===id)button.setAttribute("aria-current","true");
  else button.removeAttribute("aria-current");
 }
}
$("#search").oninput=e=>{const q=e.target.value.trim().toLowerCase(),keys=Object.keys(companies).filter(k=>[k,companies[k].name,companies[k].displayName,companies[k].code,...(companies[k].aliases||[])].join(" ").toLowerCase().includes(q));choices($("#matches"),q?keys:[]);if(q&&!keys.length)$("#matches").textContent="검색 결과 없음"};
const themeButton=$("#theme");
function setTheme(theme){
 const night=theme==="dark";
 document.documentElement.dataset.theme=night?"dark":"light";
 themeButton.setAttribute("aria-pressed",String(night));
 themeButton.textContent=night?"주간 모드":"야간 모드";
}
setTheme(localStorageTheme());
function localStorageTheme(){const stored=read("si.theme");return stored==="light"?"light":"dark"}
themeButton.onclick=()=>{
 const theme=document.documentElement.dataset.theme==="dark"?"light":"dark";
 setTheme(theme);
 try{localStorage.setItem("si.theme",JSON.stringify(theme))}catch{}
 if(page===2)render();
};
function chart(column,bars=false,rows=c.finance){
 const unit=c.financeUnit||"억 원";
 const values=rows.map(row=>row[column]);
 const low=Math.min(0,...values),high=Math.max(0,...values),span=high-low||1;
 const y=value=>132-112*(value-low)/span;
 const x=index=>62+(rows.length===1?176:352*index/(rows.length-1));
 const baseline=y(0),key="trend-"+column;
 const points=values.map((value,index)=>x(index)+","+y(value)).join(" ");
 const defs='<defs><linearGradient id="'+key+'" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="var(--chart-start)"/><stop offset="1" stop-color="var(--chart-end)"/></linearGradient><linearGradient id="'+key+'-area" x2="0" y2="1"><stop stop-color="var(--chart-end)" stop-opacity=".22"/><stop offset="1" stop-color="var(--chart-end)" stop-opacity="0"/></linearGradient></defs>';
 const grid=[high,(high+low)/2,low].map(value=>'<path class="chart-grid" d="M55 '+y(value)+'H440"/><text x="48" y="'+(y(value)+4)+'" text-anchor="end">'+Math.round(value).toLocaleString("ko-KR")+'</text>').join("");
 const line=bars?"":'<polygon fill="url(#'+key+'-area)" points="'+x(0)+','+baseline+' '+points+' '+x(rows.length-1)+','+baseline+'"/><polyline class="chart-glow" fill="none" stroke="url(#'+key+')" stroke-width="3" points="'+points+'"/>';
 const marks=rows.map((row,index)=>{
  const value=values[index],px=x(index),py=y(value);
  const mark=bars?'<rect class="chart-glow" x="'+(px-13)+'" y="'+Math.min(baseline,py)+'" width="26" height="'+Math.max(1,Math.abs(baseline-py))+'" rx="4" fill="url(#'+key+')"/>':'<circle class="chart-glow" cx="'+px+'" cy="'+py+'" r="4.5" fill="url(#'+key+')"/>';
  return '<g tabindex="0"><title>'+row[0]+'년 · '+value.toLocaleString("ko-KR")+' '+unit+'</title>'+mark+'<text x="'+px+'" y="157" text-anchor="middle">'+row[0]+'</text></g>';
 }).join("");
 return '<svg class="trend-chart" viewBox="0 0 460 172" role="img" aria-label="'+(bars?"연간 영업이익":"연간 매출액")+' 추이, '+unit+'">'+defs+grid+line+marks+'</svg>';
}
function dash(){
 if(!c.finance?.length)return card("기업 요약",'<p>'+esc(c.overview)+'</p>');
 const latest=c.finance.at(-1),previous=c.finance.at(-2);
 const percent=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1,signDisplay:"exceptZero"});
 const unit=c.financeUnit||"억 원";
 const amount=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:c.financeUnit?2:0});
 const stats=[
  ["연결 매출액",amount.format(latest[1]),unit],
  ["연결 영업이익",amount.format(latest[2]),unit],
  ["영업이익률",(100*latest[2]/latest[1]).toFixed(1),"%"],
  ["매출 성장률",percent.format(100*(latest[1]/previous[1]-1)),"%"],
  ...(c.financeFacts||[["직원 수",c.staff?.toLocaleString("ko-KR")??"확인 필요","명"],["연구개발비",c.rd??"확인 필요",""]])
 ];
 return '<div class="stats">'+stats.map(([name,value,unit])=>'<section class="panel stat"><h2>'+esc(name)+'</h2><div class="stat-reading"><strong>'+esc(value)+'</strong><span>'+esc(unit)+'</span></div></section>').join("")+'</div><div class="chart-grid-layout">'+card("연결 매출 추이 · "+unit,chart(1))+card("연결 영업이익 추이 · "+unit,chart(2,true))+'</div>';
}
function mix(){let start=0;const colors=["#22d3ee","#4088fa","#9b85ed","#5fb89a","#aaa"];const stops=c.shares.map((s,i)=>{const old=start;start+=s[1];return colors[i]+" "+old+"% "+start+"%"});return card("제품별 매출 비중 · 별도",'<div class="ring" style="background:conic-gradient('+stops.join(",")+')"></div>'+c.shares.map((s,i)=>'<span style="color:'+colors[i]+'">●</span> '+esc(s[0])+' '+s[1]+'%　').join(""))}
function products(){return c.products.map(([p,s,d])=>{
 const notes=c.productNotes?.[p]||[];
 const engineering=window.equipmentEngineering?.[id]?.[p];
 if(!engineering)return '<details><summary>'+esc(p)+' · '+esc(s)+'</summary><p>'+esc(d)+'</p>'+notes.map(([label,text])=>'<h3>'+esc(label)+'</h3><p>'+esc(text)+'</p>').join("")+'</details>';
 const [hardware,mechanism,yieldControl,applications,...sources]=engineering;
 const sections=[["하드웨어 구조",hardware],["공정 메커니즘",mechanism],["양산 난제 해결",yieldControl],["핵심 적용처",applications]];
 return '<details class="equipment-product"><summary>'+esc(p)+' · '+esc(s)+'</summary><div class="product-engineering"><p>'+esc(d)+'</p>'+
  sections.map(([label,body])=>'<section><h3>'+label+'</h3><p>'+esc(body)+'</p></section>').join("")+
  '<div class="card-sources">'+sources.map(([url,label])=>link(url,label)).join("")+'</div></div></details>';
}).join("")}
function newsBox(){return card("기업 뉴스",'<button id="refresh">새로고침</button><div id="feed" aria-live="polite">기사 불러오는 중…</div>')}
async function news(force=false){const target=$("#feed"),key="si.news."+id,cache=read(key),company=c;const q=company.newsQuery??(company.name+' OR "'+id+' 반도체" OR ('+company.name+' 프로브카드)');const url="https://news.google.com/search?q="+encodeURIComponent(q)+"&hl=ko&gl=KR&ceid=KR:ko";
function show(items,time,msg){
 const seen=new Set();
 const sorted=items.slice().sort((a,b)=>Date.parse(b.pubDate)-Date.parse(a.pubDate)).filter(a=>{
  const title=String(a.title||"").replace(/ - [^-]+$/,"").trim().toLowerCase();
  if(!title||seen.has(title))return false;
  seen.add(title);return true;
 }).slice(0,8);
 target.innerHTML='<p>'+msg+(time?' · '+esc(new Date(time).toLocaleString("ko-KR")):'')+'</p>'+
  sorted.map(a=>'<p>'+link(a.link,a.title)+' <small>'+esc(a.author||String(a.title).split(" - ").slice(1).at(-1)||"언론사 미표기")+' · '+esc(a.pubDate)+'</small></p>').join("")+
  link(url,"Google 뉴스 검색");
}
const bundled=window.companyNews?.[id]||JSON.parse($("#news-seed").textContent)[id];
const latest=bundled&&(!cache.time||bundled.time>cache.time)?bundled:cache;
const available=Array.isArray(latest.items)&&latest.items.length>0;
if(available)show(latest.items,latest.time,latest===bundled?"배포 시 수집한 기사":"저장된 기사");
if(!force&&available&&Date.now()-latest.time<1800000)return;
const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);try{const rss=url.replace("/search?","/rss/search?");const res=await fetch("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent(rss),{signal:controller.signal});const data=await res.json();if(!res.ok||data.status!=="ok"||!Array.isArray(data.items))throw Error();const items=data.items.slice(0,8),time=Date.now();if(!items.length&&available){show(latest.items,latest.time,"신규 조회 결과 없음 · 마지막 수집 기사");return}try{localStorage.setItem(key,JSON.stringify({items,time}))}catch{}show(items,time,items.length?"최근 조회":"검색 결과 없음")}catch{show(available?latest.items:[],latest.time,available?"실시간 갱신 실패 · 마지막 수집 기사":"조회 실패 · 저장된 기사 없음")}finally{clearTimeout(timer)}}
function check(key,label){return '<label><input type="checkbox" data-key="'+key+'" '+(state[key]?'checked':'')+'> '+esc(label)+'</label>'}
function area(key,label){return '<label>'+esc(label)+'<textarea data-key="'+key+'">'+esc(state[key])+'</textarea></label>'}
function progress(){const keys=["task0","task1","task2",...c.questions.map((_,i)=>"done"+i)];return Math.round(100*keys.filter(k=>state[k]===true).length/keys.length)+"%"}
function notes(){return card("학습 진행률",'<b id="progress">'+progress()+'</b>'+["제품의 검사 단계 설명","재무 추이 확인","직무와 전공 경험 연결"].map((s,i)=>check("task"+i,s)).join(""))+card("지원 기록",'<label>지원 상태 <select data-key="status">'+["관심","지원 준비","지원 완료","면접","전형 종료"].map(s=>'<option '+(state.status===s?'selected':'')+'>'+s+'</option>').join("")+'</select></label>'+area("memo","기업 메모"))+card("북마크",Object.entries(state.books||{}).map(([u,t])=>'<p>'+link(u,t)+'</p>').join("")||"저장한 기사 없음")+card("개인 기록 백업",'<button id="export">JSON 내보내기</button><label>기업 기록 가져오기 <input id="import" type="file" accept=".json"></label>')}
function finance(){return card("연결 연간 실적 · 억 원",'<label>회계연도 <select id="year">'+c.finance.toReversed().map(r=>'<option>'+r[0]+'</option>').join("")+'</select></label><div id="numbers"></div>')+card("매출 추이",chart(1))+card("영업이익 추이",chart(2,true))+mix()}
function numbers(){const i=c.finance.findIndex(a=>a[0]===+$("#year").value),r=c.finance[i];$("#numbers").innerHTML=["매출","영업이익","당기순이익","자산","부채","자본"].map((s,j)=>s+"　"+(r[j+1]?.toLocaleString()??"확인 필요")).join("　·　")+"<p>영업이익률 "+(r[2]/r[1]*100).toFixed(1)+"%　부채비율 "+(r[6]?(r[5]/r[6]*100).toFixed(1)+"%":"확인 필요")+"</p>"}
function profileCards(){
 const entries=c.brief||[
  ["기업 개요",c.sections["기업 개요"].map(([title,body])=>title+" · "+body),[[c.sourceUrl,c.source]]],
  ["사업 분야와 주요 제품",[c.businessReview.overview],[[c.businessReview.previous,"2024년 사업보고서"],[c.sourceUrl,c.source]],products()],
  ["고객과 공급망",c.sections["공급망"].map(([,body])=>body),[[c.sourceUrl,c.source]]],
  ["산업 구조와 경쟁 구도",c.sections["경쟁사"].map(([,body])=>body),[["https://kind.krx.co.kr/external/2026/04/09/001129/20260409002592/10001.htm","비교기업 공시"]]],
  ["핵심 기술과 연구개발",c.sections["기술·연구개발"].map(([title,body])=>title+" · "+body),[[c.sourceUrl,c.source]]],
  ["인재상과 직무 가이드",[c.career.text,...c.sections["직무 분석"].map(([title,body])=>title+" · "+body)],[[c.career.url,"공식 채용 자료"]]]
 ];
 return '<div class="profile-grid">'+entries.map(([title,paragraphs,sources,extra])=>
  card(title,paragraphs.map(body=>'<p>'+esc(body)+'</p>').join("")+(typeof extra==="function"?extra():extra||"")+
   '<div class="card-sources">'+sources.map(([url,label])=>link(url,label)).join("")+'</div>')
 ).join("")+'</div>';
}
const stockPeriods={day:"일봉",week:"주봉",month:"월봉"};
let stockPeriod="day";
let equipmentStockView="market";
let stopStockRefresh;
const stockIr={
 ASML:"https://www.investor.asml.com/share-information",
 AMAT:"https://ir.appliedmaterials.com/stock-information/stock-quote-and-chart/",
 LRCX:"https://investor.lamresearch.com/faqs",
 KLAC:"https://ir.kla.com/stock-data/quote",
 "8035":"https://www.tel.com/ir/stocks/info/index.html"
};
function stockMarket(){
 const code=encodeURIComponent(c.code);
 const overseas=Boolean(c.stockSymbol),tokyo=c.market==="TSE";
 const hasMarketWidget=overseas&&!tokyo;
 const naver="https://stock.naver.com/domestic/stock/"+code+"/price";
 const tradingView="https://kr.tradingview.com/symbols/"+(c.stockSymbol||"KRX-"+code)+"/";
 const caption=overseas?(tokyo?"TYO":c.market)+": "+c.code+" · "+(tokyo?"JPY":"USD"):"KRX "+c.code+" · "+(c.market||"KOSDAQ");
 const links=overseas
  ?link("https://www.google.com/finance/quote/"+code+":"+(tokyo?"TYO":c.market),"구글 파이낸스 바로가기")+
   link(tradingView,"TradingView 글로벌 차트 열기")+link(stockIr[c.code],"공식 IR 주가 정보")
  :link(naver,"네이버 증권 바로가기")+link(tradingView,"TradingView 상세 차트");
 const tabs=Object.entries(stockPeriods).map(([period,label])=>
  '<button type="button" data-period="'+period+'" aria-pressed="'+(period===stockPeriod)+'">'+label+'</button>'
 ).join("");
 const views=hasMarketWidget?'<div class="stock-views" role="group" aria-label="시세 표시 방식">'+
  '<button type="button" data-stock-view="market" aria-pressed="'+(equipmentStockView==="market")+'">장중 시세</button>'+
  '<button type="button" data-stock-view="history" aria-pressed="'+(equipmentStockView==="history")+'">저장본 · 이평선 4개</button></div>':"";
 return card("주식시장 · "+c.name,
  '<div class="stock-toolbar"><p class="stock-caption">'+esc(caption)+'</p>'+
  '<div class="stock-periods" role="group" aria-label="캔들 차트 기간">'+tabs+'</div></div>'+
  views+
  '<div id="stock-widget" class="stock-chart">'+(overseas?"":link(naver,"네이버 증권에서 차트 열기"))+'</div>'+
  '<p id="stock-status" class="stock-status" role="status"></p>'+
  '<div class="stock-links">'+links+'</div>');
}
function mountStockChart(){
 const host=$("#stock-widget"),chartLink=host.querySelector("a"),status=$("#stock-status");
 const companyName=c.name,code=encodeURIComponent(c.code);
 const views=$(".stock-views");
 let requestId=0;
 let stopWidget;
 let stopSnapshotRefresh;
 function loadChart(announce){
  if(!chartLink){
   stopWidget?.();
   if(!views||equipmentStockView==="history"){
    host.replaceChildren();
    drawEquipmentHistory(stockPeriod,host,status);
   }else{
    stopWidget=mountMarketWidget(host,status,stockPeriod);
   }
   return;
  }
  const request=++requestId;
  const period=stockPeriod;
  const image=new Image();
  image.alt=companyName+" "+stockPeriods[period]+" 캔들 차트 · 네이버페이 증권";
  image.decoding="async";
  if(announce){
   chartLink.textContent="";
   status.textContent=stockPeriods[period]+" 차트를 불러오는 중…";
  }
  image.onload=()=>{
   if(request!==requestId)return;
   chartLink.replaceChildren(image);
   status.textContent="네이버페이 증권 · "+stockPeriods[period]+" 차트";
  };
  image.onerror=()=>{
   if(request!==requestId)return;
   status.textContent=chartLink.querySelector("img")
    ?"차트 갱신에 실패했어요. 마지막으로 불러온 차트를 표시합니다."
    :"차트 이미지를 불러오지 못했어요. 아래 링크에서 종목을 확인할 수 있어요.";
  };
  image.src="https://ssl.pstatic.net/imgfinance/chart/item/candle/"+period+"/"+code+".png?t="+Math.floor(Date.now()/60000);
 }
 const periods=$(".stock-periods");
 periods.onclick=event=>{
  const button=event.target.closest("[data-period]");
  if(!button||button.dataset.period===stockPeriod)return;
  stockPeriod=button.dataset.period;
  for(const tab of periods.children)tab.setAttribute("aria-pressed",String(tab===button));
  loadChart(true);
 };
 if(views)views.onclick=event=>{
  const button=event.target.closest("[data-stock-view]");
  if(!button||button.dataset.stockView===equipmentStockView)return;
  equipmentStockView=button.dataset.stockView;
  for(const tab of views.children)tab.setAttribute("aria-pressed",String(tab===button));
  loadChart(true);
 };
 loadChart(true);
 if(!chartLink){
  if(!views)stopSnapshotRefresh=refreshStockSnapshot(()=>loadChart(false));
  stopStockRefresh=()=>{stopWidget?.();stopSnapshotRefresh?.()};
  return;
 }
 const timer=setInterval(()=>{if(!document.hidden)loadChart(false)},60000);
 stopStockRefresh=()=>{clearInterval(timer);requestId++};
}
function refreshStockSnapshot(onUpdate){
 if(!/^https?:$/.test(location.protocol))return;
 const controller=new AbortController();
 let pending=false;
 async function refresh(){
  if(pending||document.hidden)return;
  pending=true;
  try{
   const response=await fetch("./equipment-quotes.js",{cache:"no-store",signal:controller.signal});
   if(!response.ok)return;
   const contents=await response.text();
   const payload=contents.match(/^window\.equipmentQuotes\s*=\s*(\{[\s\S]*\});\s*$/);
   const rows=payload&&JSON.parse(payload[1])["8035.T"];
   if(!rows?.length||controller.signal.aborted)return;
   const previous=window.equipmentQuotes?.["8035.T"]?.at(-1);
   const latest=rows.at(-1);
   if((previous&&latest[0]<previous[0])||JSON.stringify(previous)===JSON.stringify(latest))return;
   window.equipmentQuotes={...window.equipmentQuotes,"8035.T":rows};
   onUpdate();
  }catch{
   // The most recent available snapshot stays visible during a failed refresh.
  }finally{pending=false}
 }
 refresh();
 const timer=setInterval(refresh,60000);
 return ()=>{clearInterval(timer);controller.abort()};
}
function mountMarketWidget(host,status,period){
 const company=c,symbol=company.market+":"+company.code;
 const frameHost=document.createElement("div");
 frameHost.className="tradingview-widget-container stock-market-embed";
 const widget=document.createElement("div");
 widget.className="tradingview-widget-container__widget";
 const attribution=document.createElement("div");
 attribution.className="tradingview-widget-copyright";
 attribution.innerHTML=link("https://www.tradingview.com/symbols/"+company.stockSymbol+"/","TradingView · "+symbol);
 const script=document.createElement("script");
 script.src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
 script.async=true;
 script.textContent=JSON.stringify({
  autosize:true,symbol,interval:{day:"D",week:"W",month:"M"}[period],
  timezone:"exchange",theme:document.documentElement.dataset.theme,style:"1",
  locale:"kr",allow_symbol_change:false,support_host:"https://www.tradingview.com",
  studies:["STD;Moving_Average"]
 });
 const feed="Cboe One 지연 시세";
 status.textContent="TradingView · "+feed+" · 차트 불러오는 중…";
 let closed=false;
 function cleanup(){
  closed=true;
  clearTimeout(timeout);
  frameHost.removeEventListener("load",onLoad,true);
 }
 function fallback(){
  if(closed)return;
  cleanup();
  host.replaceChildren();
  drawEquipmentHistory(period,host,status);
  status.textContent="장중 차트 연결 실패 · "+status.textContent;
 }
 function onLoad(event){
  if(closed||event.target.tagName!=="IFRAME")return;
  clearTimeout(timeout);
  status.textContent="TradingView · "+feed+" · 장중 최신 값은 위젯에서 확인";
 }
 const timeout=setTimeout(fallback,12000);
 frameHost.addEventListener("load",onLoad,true);
 script.onerror=fallback;
 host.replaceChildren(frameHost);
 frameHost.append(widget,attribution,script);
 return cleanup;
}
const techTabs=[
 {key:"probe",icon:"🔬",name:"프로브카드 (Probe Card)",category:"프로브카드",meta:"매출 46.1% · 웨이퍼 EDS 검사",diagram:"웨이퍼 검사 · 프로브카드 단면도"},
 {key:"socket",icon:"🔌",name:"테스트 소켓 (Test Socket)",category:"테스트 소켓",meta:"매출 13.6% · 패키지 최종 검사",diagram:"패키지 검사 · 러버 소켓 단면도"},
 {key:"board",icon:"🎛️",name:"인터페이스 보드 (Hi-Fix)",category:"인터페이스 보드",meta:"매출 30.4% · 테스터 신호 연결"}
];
let activeTechSub="probe";
function techAnalysis(){
 if(!c.techUnits?.length)return card("핵심 기술 분석","<p>이 기업의 단위 기술 분석은 아직 등록되지 않았어요. 대시보드에서 공개 자료를 확인할 수 있어요.</p>");
 const subNav='<div class="tech-subnav" role="tablist" aria-label="반도체 핵심 제품군 선택">'+(c.techTabs||techTabs).map(tab=>{
  const selected=tab.key===activeTechSub;
  return '<button type="button" class="tech-subbtn" id="tech-tab-'+tab.key+'" data-tech-sub="'+tab.key+
   '" role="tab" aria-selected="'+selected+'" tabindex="'+(selected?0:-1)+'" aria-controls="tech-content">'+
   '<span class="tech-sub-title">'+(tab.icon?'<span aria-hidden="true">'+esc(tab.icon)+'</span>':'')+'<span>'+esc(tab.name)+'</span></span>'+
   '<span class="tech-sub-meta">'+esc(tab.meta)+'</span></button>';
 }).join("")+'</div>';
 return subNav+'<section id="tech-content" class="tech-content" role="tabpanel" tabindex="0" aria-labelledby="tech-tab-'+activeTechSub+'">'+techPanel()+'</section>';
}
function techPanel(){
 const tab=(c.techTabs||techTabs).find(item=>item.key===activeTechSub);
 const units=c.techUnits.filter(unit=>unit.tabKey?unit.tabKey===tab.key:unit.category.startsWith(tab.category));
 const diagramFiles = {
    "Applied Materials": { file: "amat-diagram.html", tag: "AMAT 핵심 3대 장비 구조 개념도" },
    "ASML": { file: "asml-diagram.html", tag: "ASML 리소그래피 광학 개념도" },
    "Lam Research": { file: "lam-diagram.html", tag: "LAM 식각 메커니즘 개념도" },
    "KLA": { file: "kla-diagram.html", tag: "KLA 공정 제어 및 계측 개념도" },
    "Tokyo Electron": { file: "tel-diagram.html", tag: "TEL 트랙 및 식각 개념도" }
  };
  const customDiag = diagramFiles[id];
  const introduction = customDiag
    ? '<div class="tech-3d-panel"><div class="tech-3d-head"><div><span class="tech-3d-tag">'+customDiag.tag+'</span><h3>'+esc(tab.name)+'</h3></div>'+
      '<small>도면 부품을 클릭하면 공정 메커니즘과 엔지니어링 스펙이 표시됩니다.</small></div>'+
      '<iframe src="./'+customDiag.file+'?mode='+tab.key+'" class="tech-3d-iframe" style="height:530px;" title="'+esc(tab.name)+'"></iframe></div>'
    : tab.parts?memoryDiagram(tab):tab.diagram
  ? '<div class="tech-3d-panel"><div class="tech-3d-head"><div><span class="tech-3d-tag">학습용 구조 개념도</span><h3>'+esc(tab.diagram)+'</h3></div>'+
    '<small>층을 선택하면 각 부품의 역할이 나옵니다. 개별 제품 사양은 공시와 카탈로그에서 확인하세요.</small></div>'+
    '<iframe src="./probe-diagram.html?mode='+tab.key+'&amp;embed=1" class="tech-3d-iframe" title="'+esc(tab.diagram)+'"></iframe></div>'
  : card("인터페이스 보드의 신호 경로",
    '<p>자동 검사 장비(ATE)에서 나온 신호와 전원이 보드의 커넥터와 배선을 지나 소켓 및 패키지 단자에 도달합니다.</p>'+
    '<ol class="tech-signal-path"><li>테스터</li><li>커넥터</li><li>인터페이스 보드</li><li>소켓</li><li>패키지</li></ol>');
 return introduction+(id==="TSE"?'<p class="tech-intro">매출 비중은 제31기 TSE 별도 기준의 제품군 전체 비중입니다.</p>':"")+
  '<section class="tech-group"><h2>'+esc(units[0]?.category||tab.name)+'</h2><div class="tech-grid">'+units.map(unit=>
   '<article class="panel tech-card"><h3>'+esc(unit.unitName)+'</h3><span class="tech-badge">'+esc(unit.badge)+'</span>'+
   '<dl><dt>어떤 기술인가</dt><dd>'+esc(unit.what)+'</dd><dt>핵심 기술과 난이도</dt><dd>'+esc(unit.keyTech)+'</dd>'+
   '<dt>'+(c.equipment?"직무 면접 포인트":"면접·자기소개서 포인트")+'</dt><dd>'+esc(unit.interviewPoint)+'</dd></dl>'+
   '<p class="tech-source">공개 근거 · '+link(unit.sourceUrl,unit.source)+(unit.secondarySource?' · '+link(unit.secondarySource,"추가 기술 자료"):'')+'</p>'+
   (unit.note?'<p class="tech-note">'+esc(unit.note)+'</p>':"")+'</article>'
  ).join("")+'</div></section>';
}
function memoryDiagram(tab){
 return card(tab.name+" 구조와 동작",
  '<p class="tech-intro">'+esc(tab.description)+(c.equipment?' 공정 단계를 선택하면 역할을 확인할 수 있어요.':' 각 부품을 선택하면 역할을 확인할 수 있어요.')+'</p>'+
  (c.equipment?'<div id="equipment-stage">'+equipmentDiagram(tab,0)+'</div>':"")+
  '<div class="memory-map memory-'+tab.key+'" role="group" aria-label="학습용 개념도">'+tab.parts.map(([name],index)=>
   '<button type="button" data-memory-part="'+index+'" aria-pressed="'+(index===0)+'" aria-controls="memory-explanation">'+esc(name)+'</button>'
  ).join("")+'</div><small class="memory-scale">학습용 개념도 · 축척 없음</small>'+
  '<p id="memory-explanation" class="memory-explanation" aria-live="polite">'+esc(tab.parts[0][1])+'</p>');
}
function equipmentDiagram(tab,step){
 const optical=/노광|EUV|코터|스테이지/.test(tab.name);
 const inspection=/YieldStar|검사|리뷰|계측/.test(tab.name);
 const etch=/식각/.test(tab.name);
 const before='<path d="M33 104H99 M138 104H203 M240 104H304" stroke="var(--accent)" stroke-width="13"/>';
 const after='<path d="M33 104H99V124H138V104H203V124H240V104H304" fill="none" stroke="var(--accent)" stroke-width="4"/>';
 const wafer='<rect x="33" y="112" width="270" height="24" rx="4" fill="var(--surface)" stroke="var(--accent)"/>';
 let picture;
 if(inspection){
  const marks=step===2?'<path d="M106 87L136 60 M204 97L236 67" stroke="var(--accent)" stroke-width="2"/>':"";
  picture='<ellipse cx="165" cy="102" rx="116" ry="36" fill="var(--surface)" stroke="var(--accent)"/>'+marks+
   (step?'<circle cx="106" cy="87" r="5" fill="var(--accent)"/><circle cx="204" cy="97" r="5" fill="var(--accent)"/>':"")+
   (step===1?'<path d="M78 38L106 86 M165 25V92 M242 37L204 97" fill="none" stroke="var(--accent)" stroke-dasharray="5 5"/>':"");
 }else{
  const rays=step===1?'<path d="M80 34V94 M125 34V94 M170 34V94 M215 34V94 M260 34V94" stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 5"/>':"";
  picture=wafer+(optical?'<rect x="80" y="22" width="180" height="12" fill="var(--active)" stroke="var(--accent)"/>':"")+rays+
   (etch&&step===2?after:step===2||etch?before:"");
 }
 return '<svg viewBox="0 0 338 158" role="img" aria-label="'+esc(tab.parts[step][0])+'">'+picture+'</svg>';
}
const processGuide=[
 ["웨이퍼 제조","Wafer","회로를 만들 실리콘 기판을 준비해요.","단결정 잉곳을 얇게 절단하고 연마해 평탄한 웨이퍼를 만듭니다. 이후 회로 형성 공정은 이 웨이퍼 위에서 진행됩니다.",1,"what-is-a-wafer"],
 ["산화","Oxidation","실리콘 표면에 산화막을 형성해요.","열산화는 실리콘 표면이 산소나 수증기와 반응하면서 SiO₂를 성장시키는 방식입니다. 용도에 따라 절연층이나 공정 보호층으로 사용됩니다.",2,"oxidation-to-protect-the-wafer"],
 ["포토","Photolithography","빛으로 회로 패턴을 감광막에 옮겨요.","웨이퍼에 포토레지스트를 바르고 마스크 패턴을 노광·현상합니다. 남은 감광막은 이후 식각이나 이온 주입에서 필요한 영역을 가립니다.",4,"photolithography-laying-the-blueprint"],
 ["식각","Etch","패턴에 따라 필요한 부분의 막을 제거해요.","감광막이나 하드마스크가 덮지 않은 부분을 제거해 아래 층으로 패턴을 옮깁니다. 제거 대상과 마스크·하부막의 식각 속도 차이는 선택비라고 합니다.",5,"etching-a-circuit-pattern"],
 ["증착·이온 주입","Deposition / Implantation","박막을 더하고 필요한 영역의 전기적 성질을 바꿔요.","증착은 절연체·도체 등 재료를 얇은 층으로 쌓습니다. 이온 주입은 도펀트를 실리콘에 넣어 특정 영역의 전기적 성질을 조절합니다.",6,"deposition-and-ion-implantation-for-the-electrical-properties"],
 ["금속 배선","Metal Interconnect","소자들을 전기적으로 연결해 회로를 완성해요.","금속 배선이 같은 층의 소자를 연결하고, 비아가 서로 다른 층을 이어 줍니다. 저항과 기생 정전용량은 신호 지연에 영향을 미칩니다.",7,"metal-interconnects-electrical-highways"],
 ["EDS","Electrical Die Sorting","패키징 전 웨이퍼 위에서 다이를 검사해요.","프로브카드의 팁이 웨이퍼 패드에 접촉하면 테스터가 전기 신호를 보내고 응답을 측정합니다. 그 결과를 바탕으로 다음 공정에 보낼 다이를 선별합니다.",8,"eds-electrical-die-sorting-for-the-perfect-chips"],
 ["패키징","Packaging","다이를 보호하고 외부와 연결할 수 있게 조립해요.","웨이퍼를 다이로 분리한 뒤 기판 등에 연결하고 보호 구조를 형성합니다. 조립 후에는 패키지 상태에서 기능과 전기 특성을 다시 검사할 수 있습니다.",9,"packaging-to-protect-the-chips-from-external-elements"]
];
let activeProcess=0;
const processSource="https://semiconductor.samsung.com/support/tools-resources/fabrication-process/";
function processStudy(){
 return '<section class="process-study" aria-labelledby="study-title"><h1 id="study-title">반도체 8대 공정</h1>'+
  '<p class="study-intro">웨이퍼부터 패키지까지 이어지는 학습 순서예요. 실제 제조에서는 포토·식각·증착 같은 공정이 여러 번 반복돼요.</p>'+
  '<div class="study-steps" role="group" aria-label="공정 순서">'+processGuide.map(([name,english],i)=>
   '<button type="button" data-study-step="'+i+'" aria-pressed="'+(i===activeProcess)+'" aria-controls="study-detail"><small>'+
   String(i+1).padStart(2,"0")+' · '+esc(english)+'</small><strong>'+esc(name)+'</strong></button>'
  ).join("")+'</div><div id="study-detail">'+processLesson()+'</div></section>';
}
function processLesson(){
 const [name,english,summary,body,part,slug]=processGuide[activeProcess];
 if(name==="웨이퍼 제조")return '<div id="wafer-study"></div>';
 if(name==="패키징")return '<div id="packaging-study"></div>';
 if(name==="산화")return '<div id="oxidation-study"></div>';
 if(name==="포토")return '<div id="photo-study"></div>';
 if(name==="식각")return '<div id="etch-study"></div>';
 if(name==="증착·이온 주입")return '<div id="deposition-study"></div>';
 if(name==="금속 배선")return '<div id="metal-study"></div>';
 if(name==="EDS")return '<div id="eds-study"></div>';
 const url=processSource+"eight-essential-semiconductor-fabrication-processes-part-"+part+"-"+slug+"/";
 return card(name+" · "+english,'<p class="study-summary">'+esc(summary)+'</p><p>'+esc(body)+'</p>'+
  '<div class="card-sources">'+link(url,"삼성반도체 공정 설명")+'</div>');
}
function mountProcessLesson(){
 const packaging=$("#packaging-study");
 if(packaging)window.mountPackaging(packaging);
 const oxidation=$("#oxidation-study");
 if(oxidation)window.mountOxidation(oxidation);
 const photo=$("#photo-study");
 if(photo)window.mountPhotolithography(photo);
 const etch=$("#etch-study");
 if(etch)window.mountEtching(etch);
 const deposition=$("#deposition-study");
 if(deposition)window.mountDeposition(deposition);
 const metal=$("#metal-study");
 if(metal)window.mountMetalInterconnect(metal);
 const eds=$("#eds-study");
 if(eds)window.mountEDS(eds,()=>pick("TSE",1));
 const wafer=$("#wafer-study");
 if(wafer)window.mountWaferManufacturing(wafer);
}
function render(){
 stopStockRefresh?.();
 stopStockRefresh=undefined;
 const study=activeCategory==="process-study";
 $(".company-heading").hidden=study;
 $("nav").hidden=study;
 $("#source").hidden=study;
 if(study){
  out.innerHTML=processStudy();
  mountProcessLesson();
  return;
 }
 $("nav").innerHTML=menus.map((name,index)=>'<button type="button" data-page="'+index+'" '+(page===index?'aria-current="page"':'')+'>'+name+'</button>').join("");
 $("#context").textContent=(c.market||"KOSDAQ")+" "+c.code+(c.asOf?" · "+c.asOf.slice(0,4)+"년 결산":" · 반도체 장비");
 $("#company-title").textContent=c.displayName||c.name+" · "+id;
 $("#company-summary").textContent=c.directory?.products||"";
 $("#source").innerHTML=link(c.sourceUrl,c.source)+(c.stockSymbol?" · 기업 공식 자료":" · 공식 공시")+" · "+esc(c.note)+" · 데이터 업데이트 "+esc(c.updated);
 const financeLinks=(c.financeSources||[[earlier,"2022년 비교 수치 공시"],[c.sourceUrl,c.source],["https://file.alphasquare.co.kr/media/pdfs/company-report/_250725%20%ED%8B%B0%EC%97%90%EC%8A%A4%EC%9D%B4_%EC%98%A8%EB%9D%BC%EC%9D%B8_%EC%A0%95%ED%99%8D%EC%8B%9D_1283_Online%20report%20_%206_10p_%ED%8B%B0%EC%97%90%EC%8A%A4%EC%9D%B4.pdf","2021년 실적 · LS증권 자료"]])
  .map(([url,label])=>link(url,label)).join("");
 out.innerHTML=page===0?'<section class="finance-overview" aria-label="재무 추이">'+dash()+
  '<div class="card-sources">'+financeLinks+'</div></section>'+profileCards()+newsBox():[null,techAnalysis,stockMarket,newsBox][page]();
 markCompany();
 if(page===2)mountStockChart();
 const refresh=$("#refresh");
 if(refresh){refresh.onclick=()=>news(true);news()}
}
function drawEquipmentHistory(period,target,status){
 const ticker=c.code+(c.market==="TSE"?".T":""),rows=window.equipmentQuotes?.[ticker];
 if(!rows?.length){status.textContent="저장된 시세가 없습니다. 아래 링크에서 종목을 확인할 수 있어요.";return}
 const bars=[];
 for(const [date,open,high,low,close,volume] of rows){
  const day=new Date(date+"T00:00:00Z");
  day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);
  const key=period==="day"?date:period==="month"?date.slice(0,7):day.toISOString().slice(0,10);
  const last=bars.at(-1);
  const amount=Number.isFinite(volume)?volume:null;
  if(last?.key===key){
   last.high=Math.max(last.high,high);
   last.low=Math.min(last.low,low);
   last.close=close;
   last.volume=last.volume===null||amount===null?null:last.volume+amount;
  }else bars.push({key,open,high,low,close,volume:amount});
 }
 const visible=bars.slice(-52),offset=bars.length-visible.length;
 const averages=[[5,"#f46687"],[20,"#d99a20"],[60,"#268e67"],[120,"#9260d1"]].map(([length,color])=>({
  length,color,values:visible.map((_,index)=>{
   const end=offset+index+1;
   return end<length?null:bars.slice(end-length,end).reduce((sum,bar)=>sum+bar.close,0)/length;
  })
 }));
 const highest=visible.reduce((best,bar)=>bar.high>best.high?bar:best);
 const lowest=visible.reduce((best,bar)=>bar.low<best.low?bar:best);
 const averageValues=averages.flatMap(line=>line.values.filter(Number.isFinite));
 const min=Math.min(lowest.low,...averageValues),max=Math.max(highest.high,...averageValues);
 const y=value=>36+(max-value)/(max-min||1)*166;
 const x=index=>59+index*565/Math.max(1,visible.length-1);
 const maxVolume=Math.max(1,...visible.map(bar=>bar.volume??0));
 const currency=c.market==="TSE"?"JPY":"USD";
 const price=value=>value.toLocaleString("ko-KR",{maximumFractionDigits:2});
 const shortVolume=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1});
 const candles=visible.map((b,i)=>{
  const px=x(i),color=b.close>=b.open?"#e45b58":"#428be8";
  const volumeHeight=46*(b.volume??0)/maxVolume;
  const tooltip=[b.key,"시 "+price(b.open),"고 "+price(b.high),"저 "+price(b.low),"종 "+price(b.close),"거래량 "+(b.volume===null?"미제공":b.volume.toLocaleString("ko-KR"))].join(" · ");
  const volume=b.volume===null?"":'<rect class="stock-volume" x="'+(px-3)+'" y="'+(269-volumeHeight)+'" width="6" height="'+volumeHeight+'"/>';
  return '<g fill="'+color+'" stroke="'+color+'"><title>'+esc(tooltip)+'</title><path d="M'+px+' '+y(b.high)+'V'+y(b.low)+'"/><rect x="'+(px-3)+'" y="'+Math.min(y(b.open),y(b.close))+'" width="6" height="'+Math.max(1,Math.abs(y(b.open)-y(b.close)))+'"/>'+volume+'</g>';
 }).join("");
 const grid=Array.from({length:5},(_,i)=>{
  const value=max-(max-min)*i/4,py=y(value);
  return '<path class="stock-gridline" d="M51 '+py+'H631"/><text x="640" y="'+(py+4)+'">'+price(value)+'</text>';
 }).join("");
 const dateGrid=[0,.25,.5,.75,1].map(fraction=>{
  const index=Math.round(fraction*(visible.length-1)),px=x(index);
  return '<path class="stock-gridline" d="M'+px+' 30V269"/><text text-anchor="middle" x="'+px+'" y="289">'+visible[index].key+'</text>';
 }).join("");
 const lines=averages.map(({color,values,length})=>'<polyline data-ma="'+length+'" fill="none" stroke="'+color+'" stroke-width="1.5" vector-effect="non-scaling-stroke" points="'+values.map((value,index)=>value===null?"":x(index)+","+y(value)).filter(Boolean).join(" ")+'"/>').join("");
 const extreme=(bar,high)=>{
  const px=x(visible.indexOf(bar)),py=y(high?bar.high:bar.low);
  const labelX=Math.max(116,Math.min(565,px));
  return '<g class="stock-extreme"><text text-anchor="middle" x="'+px+'" y="'+(py+(high?-3:12))+'">'+(high?"↓":"↑")+'</text><text text-anchor="middle" x="'+labelX+'" y="'+(py+(high?-16:25))+'">'+(high?"최고 ":"최저 ")+price(high?bar.high:bar.low)+'</text></g>';
 };
 const legend=averages.map(({length,color})=>'<span><i style="--ma-color:'+color+'"></i>MA '+length+'</span>').join("");
 const last=rows.at(-1);
 status.textContent="Yahoo Finance · "+stockPeriods[period]+" 차트 · 저장본 "+last[0]+" · "+currency+
  (c.market==="TSE"&&/^https?:$/.test(location.protocol)?" · 게시된 시세 갱신 자동 확인":"");
 target.innerHTML='<div class="stock-legend">'+legend+'</div><svg viewBox="0 0 720 298" preserveAspectRatio="none" role="img" aria-label="'+esc(c.name+" "+stockPeriods[period]+" 캔들 및 거래량")+'"><g class="stock-axis">'+grid+dateGrid+
  '<path class="stock-gridline" d="M51 218H631 M51 269H631"/><text x="7" y="237">거래량</text><text x="640" y="230">'+(maxVolume>1?shortVolume.format(maxVolume):"")+'</text></g>'+candles+lines+extreme(highest,true)+extreme(lowest,false)+'</svg>';
}
$("nav").onclick=event=>{
 const button=event.target.closest("[data-page]");
 if(!button)return;
 page=Number(button.dataset.page);
 render();
 $("nav [aria-current]").focus({preventScroll:true});
};
function selectTechTab(button){
 if(button.dataset.techSub===activeTechSub)return;
 activeTechSub=button.dataset.techSub;
 for(const tab of out.querySelectorAll("[data-tech-sub]")){
  const selected=tab===button;
  tab.setAttribute("aria-selected",String(selected));
  tab.tabIndex=selected?0:-1;
 }
 const panel=$("#tech-content");
 panel.setAttribute("aria-labelledby",button.id);
 panel.innerHTML=techPanel();
}
out.onclick=event=>{
 const step=event.target.closest("[data-study-step]");
 if(step){
  activeProcess=Number(step.dataset.studyStep);
  for(const button of out.querySelectorAll("[data-study-step]"))button.setAttribute("aria-pressed",String(button===step));
  $("#study-detail").innerHTML=processLesson();
  mountProcessLesson();
  return;
 }
 const button=event.target.closest("[data-tech-sub]");
 if(button)selectTechTab(button);
 const part=event.target.closest("[data-memory-part]");
 if(part){
  const tab=c.techTabs.find(item=>item.key===activeTechSub);
  for(const control of out.querySelectorAll("[data-memory-part]"))control.setAttribute("aria-pressed",String(control===part));
  $("#memory-explanation").textContent=tab.parts[Number(part.dataset.memoryPart)][1];
  if(c.equipment)$("#equipment-stage").innerHTML=equipmentDiagram(tab,Number(part.dataset.memoryPart));
 }
};
out.onkeydown=event=>{
 const button=event.target.closest("[data-tech-sub]");
 if(!button||!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
 event.preventDefault();
 const tabs=Array.from(out.querySelectorAll("[data-tech-sub]"));
 const offset=event.key==="ArrowLeft"?-1:1;
 const next=event.key==="Home"?0:event.key==="End"?tabs.length-1:(tabs.indexOf(button)+offset+tabs.length)%tabs.length;
 selectTechTab(tabs[next]);
 tabs[next].focus();
};
function backup(){$("#export").onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({company:id,version:1,state},null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download=id+"-취업기록.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};$("#import").onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(data.company!==id||data.version!==1||!data.state||typeof data.state!=="object"||Array.isArray(data.state))throw Error();const next={};for(const [k,v] of Object.entries(data.state)){if(/^(memo|status|answer\d+)$/.test(k)&&typeof v==="string"||/^(task|done)\d+$/.test(k)&&typeof v==="boolean")next[k]=v;if(k==="books"&&v&&typeof v==="object")next.books=Object.fromEntries(Object.entries(v).filter(([u,t])=>typeof t==="string"&&/^https?:\/\//.test(u)))}if(confirm("이 기업의 개인 기록을 백업 내용으로 교체할까요?")){state=next;save();render()}}catch{alert("현재 기업의 올바른 백업 파일을 선택하세요.")}}}
companies.TSE.career={text:"TSE는 개발직의 설계 대상으로 검사장비, 인터페이스 보드, 프로브카드를 소개한다. 공식 채용 페이지에는 대구 반도체검사디자인센터 공고가 게시됐다. 공고별 모집 기간과 근무지를 확인하세요.",url:"https://tse21.ninehire.site/recruit"};
companies.TSE.businessReview={
 title:"2025년, 어떤 제품이 성장을 이끌었나",
 overview:"TSE 본사의 매출은 약 2,210억 원에서 3,112억 원으로 늘었다. 증가액 약 902억 원 중 약 632억 원이 프로브카드에서 나왔다. 제품별 매출 차이로 계산하면 본사 매출 증가분의 약 70%다.",
 previous:"https://kind.krx.co.kr/external/2025/03/19/000823/20250319003707/11011.htm",
 items:[["프로브카드","803억 → 1,434억 원. 본사 매출 비중도 36.3%에서 46.1%로 높아졌다."],["인터페이스 보드","676억 → 946억 원. 매출은 늘었지만 비중은 30.6%에서 30.4%로 거의 같았다."],["테스트 소켓","396억 → 424억 원. 절대 매출 증가와 비중 하락(17.9% → 13.6%)이 동시에 나타났다."]]
};
companies.TSE.productNotes={
 "프로브카드":[["왜 필요한가","웨이퍼 위 다이를 패키징 전에 선별하면 불량 다이에 후속 공정 비용을 쓰는 일을 줄일 수 있다. 테스트 장비의 전기 신호가 패드까지 도달하려면 프로브 팁이 정해진 위치와 힘으로 접촉해야 한다."],["기술과 직무","팁의 높이 편차가 크면 같은 웨이퍼에서도 접촉이 불안정해진다. 평가 엔지니어라면 반복 접촉 전후의 저항 분포와 패드 흔적을 비교해 칩 불량과 접촉 불량을 구분할 수 있다."],["회사에서 확인할 근거","2025년 사업보고서 특허 목록에 반도체 소자 테스트용 프로브 헤드가 있다. 면접에서는 등록 사실과 실제 고객 제품 적용 여부를 구분해 설명한다."]],
 "인터페이스 보드":[["신호 경로","테스터에서 출발한 신호가 커넥터, PCB 배선과 비아, 소켓을 거쳐 패키지 단자에 도달한다. 경로의 임피던스가 갑자기 달라지는 위치에서는 신호가 반사된다."],["전공 경험 연결","RF 실험 경험은 반사손실과 삽입손실 해석에, 디지털 설계 경험은 수신단의 타이밍 여유 판단에 연결된다. 프로젝트에서는 변경한 배선과 측정 기준면을 명시하고 전후 파형을 비교한다."],["공식 직무와의 연결","TSE 채용 사이트가 개발직의 설계 대상으로 소개하는 제품이다. 사용하는 CAD와 계측기 모델은 지원 공고에서 확인한다."]],
 "테스트 소켓":[["검사 결과가 틀릴 수 있는 이유","패키지가 정상이어도 소켓 접점이 닳거나 이물질이 끼면 저항이 커질 수 있다. 같은 칩을 기준 소켓에서 다시 측정하면 칩과 지그 중 어느 쪽을 더 조사할지 좁힐 수 있다."],["설계의 절충점","접촉력을 키우면 전기적 접촉은 안정될 수 있지만 패키지와 접점의 기계적 부담도 커진다. 온도별 저항, 반복 횟수별 편차, 단자 흔적을 함께 평가한다."],["공식 기술 근거","2025년 사업보고서에 모듈 조립형 테스트 소켓 등록 기록이 있다. 설계 면접에서는 접촉부를 교체할 때 정렬과 전기 경로를 어떻게 유지할지 설명해 볼 수 있다."]]
};
const tseIr="https://kind.krx.co.kr/external/dst/irReference/18890/%5BTSE%5D%202026%EB%85%84%20IR%20BOOK_260703_F.pdf";
companies.TSE.techUnits=[
 {
  category:"프로브카드 (Probe Card · 매출 비중 46.1%)",
  unitName:"메모리 프로브카드 (Memory Probe Card)",
  badge:"웨이퍼 EDS 테스트",
  source:"TSE 공식 IR · 프로브카드와 MEMS 개발",sourceUrl:tseIr,
  what:"웨이퍼 위에서 메모리 다이의 접점에 탐침을 접촉시켜 테스터와 칩을 전기적으로 연결한다. 패키징 전에 불량 다이를 선별하며, 병렬 검사에서는 한 번의 접촉으로 여러 다이를 평가할 수 있다.",
  keyTech:"미세 피치에서는 팁 위치와 높이, 누르는 힘, 접촉 저항을 함께 관리한다. 많은 채널을 동시에 검사할수록 접촉 편차와 채널 간 간섭을 억제하기가 어려워진다.",
  interviewPoint:"HBM처럼 여러 다이를 적층하는 제품에서 적층 전 선별이 왜 중요한지 설명해 보자. 정상 다이가 실패할 때 접촉 저항 분포와 반복 접촉에 따른 변화를 비교하면 칩 불량과 접촉 불량을 구분할 수 있다.",
  note:"동시 측정 다이 수와 특정 HBM 제품 공급 여부는 공개 근거에서 확인되지 않았습니다."
 },
 {
  category:"프로브카드 (Probe Card · 매출 비중 46.1%)",
  unitName:"SoC 프로브카드 (System-on-Chip)",
  badge:"비메모리 웨이퍼 검사",
  source:"제31기 사업보고서 · 프로브카드 제품군",sourceUrl:report,
  what:"일반적으로 AP·GPU 등 로직 칩의 웨이퍼 단계에서 테스터와 다이의 접점을 연결한다. 고속 입출력 신호를 측정할 때는 카드와 탐침을 포함한 경로 전체가 측정 결과에 영향을 준다.",
  keyTech:"임피던스 불연속과 리턴 경로를 관리해 반사와 크로스토크를 줄인다. 전기적 성능을 검증하는 동시에 많은 접점에 균일한 접촉력을 유지해야 한다.",
  interviewPoint:"측정 파형이 나빠지면 보드·탐침·웨이퍼 중 어디에서 문제가 생겼는지 어떻게 구분할지 설명해 보자. 기준면 설정, TDR, 반사·삽입손실을 순서대로 연결할 수 있다.",
  note:"SoC 프로브카드의 일반 설계 분석입니다. TSE의 개별 SoC 프로브카드 모델과 AP·GPU 납품은 해당 공시에서 확인되지 않았습니다."
 },
 {
  category:"프로브카드 (Probe Card · 매출 비중 46.1%)",
  unitName:"STO 프로브 유닛 (Space Transformer Unit)",
  badge:"미세 피치 변환",
  source:"TSE 공식 IR · Space Transformer 및 STO-ML",sourceUrl:tseIr,
  what:"탐침 쪽의 촘촘한 접점 배열을 보드에서 배선할 수 있는 더 넓은 배열로 바꾸는 중간 기판이다. 서로 다른 피치를 연결하면서 신호와 전원 경로를 제공한다.",
  keyTech:"미세 배선과 다층 기판의 정렬, 평탄도, 기판과 접촉부의 열팽창 차이가 주요 설계 변수다. 기판 재료와 배선 방식은 제품별로 달라질 수 있다.",
  interviewPoint:"온도 변화에서 피치 또는 평탄도 오차가 커지면 어떤 접점부터 불안정해질지 설명하고, 온도별 접촉 저항과 치수의 비교 시험을 제안해 보자."
 },
 {
  category:"테스트 소켓 (Test Socket · 매출 비중 13.6%)",
  unitName:"실리콘 러버 소켓 (Silicone Rubber Socket)",
  badge:"패키지 최종 테스트",
  source:"제31기 사업보고서 · 러버 소켓 관련 등록 특허 목록",sourceUrl:report,
  what:"탄성을 가진 도전성 접촉부를 압착해 패키지 단자와 검사 보드를 연결하는 소켓 방식이다. 탄성체의 변형으로 단자와의 접촉을 유지한다.",
  keyTech:"짧은 접촉 경로, 압축 후 복원력, 반복 사용에 따른 접촉 저항 편차를 함께 검증한다. 신호 손실과 단자 손상은 소켓 구조와 압착 조건에 따라 달라진다.",
  interviewPoint:"러버와 포고 핀을 고속 신호 손실, 내구성, 단자 자국 세 기준으로 비교해 보자. 같은 패키지로 반복 삽입 전후의 저항과 삽입손실을 비교하는 실험으로 연결할 수 있다.",
  note:"요청에 포함된 ELTIS 명칭은 확인한 공식 자료에서 TSE 상표로 검증되지 않았습니다."
 },
 {
  category:"인터페이스 보드 (Interface Board · 매출 비중 30.4%)",
  unitName:"하이픽스형 인터페이스 보드 (Hi-Fix / Interface Board)",
  badge:"신호·전원 분배",
  source:"제31기 사업보고서 · Interface Board 제품군",sourceUrl:report,
  what:"테스터와 소켓 사이에서 패키지 단자로 검사 신호와 전원을 전달하는 인터페이스다. 다층 PCB를 사용해 제한된 공간에서 여러 채널의 배선과 전원 분배를 구성한다.",
  keyTech:"고속 배선에서는 임피던스, 리턴 경로, 스큐와 크로스토크를 관리한다. 전원부는 부하 전류가 달라질 때의 전압 강하와 노이즈가 규격을 벗어나지 않게 설계한다.",
  interviewPoint:"동시 스위칭 시 전압 드롭을 관찰한 경험이 있다면 측정 지점, 디커플링이나 전원 경로 변경, 변경 전후 결과 순서로 정리해 보자.",
  note:"Hi-Fix는 검사 보드 유형 설명에 사용했습니다. TSE 개별 모델의 50층 이상 사양은 해당 공시에서 확인되지 않았습니다."
 }
];
const skReport="https://kind.krx.co.kr/external/2026/03/17/000735/20260317002879/11011.htm";
const skEarlier="https://kind.krx.co.kr/external/2025/05/08/000671/20250508001514/10002.htm";
const skHbm="https://news.skhynix.co.kr/12hi-hbm3e-production/";
const skDram="https://news.skhynix.co.kr/1c-ddr5-development/";
const skNand="https://news.skhynix.co.kr/mass-production-of-321-layer-nand/";
const skPkgCareer="https://news.skhynix.co.kr/ambassador-job-report-ep2/";
const skFabCareer="https://news.skhynix.co.kr/ambassador-job-log-ep1/";
companies["SK hynix"]={
 name:"SK하이닉스",market:"KOSPI",code:"000660",asOf:"2025-12-31",updated:"2026-11-25",
 source:"SK하이닉스 제78기 사업보고서",sourceUrl:skReport,verified:true,
 note:"연결 실적·연구개발비 총지출액 · 직원은 지배회사 공시 기준",
 finance:[[2021,429977.92,124103.40],[2022,446215.68,68094.17],[2023,327657.19,-77303.13],[2024,661929.60,234673.19],[2025,971466.75,472063.19]],
 financeSources:[[skEarlier,"2021–2024 연결 실적 비교"],[skReport,"2025년 연결 사업보고서"]],
 staff:34549,rd:"6.73조 원",newsQuery:'"SK하이닉스" OR "SK hynix"',
 directory:{industry:"semiconductor",category:"manufacturing",role:"메모리 IDM",products:"HBM · DRAM · NAND Flash · SSD",tags:["메모리 설계","웨이퍼 제조","패키징·테스트"]},
 brief:[
  ["기업 개요",["SK하이닉스는 메모리 연구·설계부터 제조까지 수행한다. 현 법인의 설립일은 1949년이며, 1983년 현대전자산업으로, 2012년 SK하이닉스로 사명을 변경했다. 2025년 말 공시 직원은 34,549명이다.","이천은 본사이자 생산 거점, 청주도 국내 생산 거점이다. 중국 우시·충칭·다롄에는 연결 생산시설이 있다. 회사는 청주 M15X를 DRAM 생산기지로 발표했다."],[[skReport,"제78기 사업보고서"],["https://news.skhynix.co.kr/m15x/","청주 M15X 공식 발표"]]],
  ["사업 분야와 주요 제품",["DRAM은 휘발성 메모리로 서버·PC·모바일의 동작 데이터를 처리한다. HBM은 DRAM 다이를 쌓아 높은 대역폭을 제공하는 계열이다. NAND는 전원이 꺼져도 데이터를 보존하며 SSD의 저장 매체로 쓰인다.","2025년 연결 매출은 97.15조 원, 영업이익은 47.21조 원이다. 2023년 영업적자에서 2024년 흑자 전환했고 2025년에 이익이 더 늘었다."],[[skReport,"연결 손익 및 주요 제품"],[skHbm,"12단 HBM3E 양산 발표"],[skNand,"321단 NAND 양산 발표"]]],
  ["고객과 공급망",["제품별로 수요 경로가 다르다. HBM은 가속기와 함께 패키징되는 메모리이고, 서버 DRAM은 메모리 모듈, NAND는 SSD 등 스토리지 제품을 통해 공급된다.","고객별 HBM 공급 모델과 매출 의존도는 이 데이터에서 확인된 수치가 없다. 파트너십이나 공동 공급 발표를 전체 매출 비중으로 해석하면 안 된다."],[[skReport,"매출 및 판매 경로 공시"],[skHbm,"공급 계획 및 양산 발표"]]],
  ["산업 구조와 경쟁 구도",["메모리 IDM의 역할은 소자·회로 설계, 웨이퍼 제조, 패키징과 테스트를 연결하는 것이다. DRAM과 HBM은 대역폭·전력·검증, NAND와 SSD는 용량·내구성·컨트롤러까지 제품군별로 비교해야 한다.","DRAM은 삼성전자·Micron, NAND·SSD는 삼성전자·Kioxia·Micron 등을 제품별 비교 대상으로 볼 수 있다. 시장점유율과 제품 우열은 비교 기준과 조사 시점에 따라 달라진다."],[[skReport,"사업과 시장 환경"],["https://www.micron.com/products/memory","Micron 메모리 제품"],["https://www.kioxia.com/en-jp/business.html","Kioxia 사업 소개"]]],
  ["핵심 기술과 연구개발",["회사는 12단 HBM3E 양산 돌입, 1c DDR5 개발, 321단 NAND 양산 돌입을 각각 발표했다. 발표 시점과 개발·양산 상태는 해당 기사 기준으로 구분했다.","기술 탭에서 HBM 적층, DRAM 셀, NAND·SSD의 구조를 선택해 살펴볼 수 있다."],[[skHbm,"HBM3E"],[skDram,"1c DDR5 개발 발표"],[skNand,"321단 NAND"]]],
  ["인재상과 직무 가이드",["PKG개발에는 접합·열·기계적 신뢰성, 소자 직무에는 트랜지스터·메모리 셀의 전기적 특성, 양산기술에는 공정 변동과 수율 원인 분석이 연결된다.","면접에서는 본인이 바꾼 공정 또는 시험 조건, 관측한 지표, 원인 가설, 검증 결과 순서로 경험을 설명해 보자. 모집 직무와 근무지는 개별 공고를 확인한다."],[[skPkgCareer,"PKG개발 직무"],[skFabCareer,"양산기술 직무"],["https://news.skhynix.co.kr/ambassador-job-log-ep5/","소자 직무"]]]
 ],
 techTabs:[
  {key:"hbm",name:"HBM",category:"HBM",icon:"▤",meta:"DRAM 적층 · TSV · 패키징",
   description:"HBM은 DRAM의 한 계열입니다. 여러 다이를 쌓고 연결하는 구조에 초점을 맞춰 따로 살펴봅니다.",
   parts:[["DRAM 다이","데이터를 저장하는 DRAM 다이가 여러 층으로 적층됩니다."],["TSV 수직 연결","실리콘을 관통하는 연결을 통해 적층 다이 간 신호와 전원 경로를 구성합니다."],["베이스 다이","하단에서 적층 메모리와 패키지 쪽 연결을 중계합니다. 기능 구성은 세대 및 설계에 따라 달라집니다."]]},
  {key:"dram",name:"DRAM",category:"DRAM",icon:"▦",meta:"셀 구조 · 읽기 · 리프레시",
   description:"한 개 DRAM 셀과 읽기 경로를 단순화한 그림입니다.",
   parts:[["워드라인","선택한 행의 접근 트랜지스터를 켭니다."],["접근 트랜지스터","워드라인이 활성화되면 저장 커패시터와 비트라인을 연결합니다."],["저장 커패시터","전하로 정보를 저장합니다. 전하가 시간이 지나며 줄어들어 주기적으로 복원해야 합니다."],["비트라인·감지 증폭기","셀을 읽을 때 생기는 작은 전압 변화를 감지해 값을 판별하고 셀의 내용을 복원합니다."]]},
  {key:"nand",name:"NAND / SSD",category:"NAND",icon:"▥",meta:"3D NAND · 주소 매핑 · 오류 정정",
   description:"SSD가 호스트 요청을 NAND 읽기·쓰기로 변환하는 경로입니다.",
   parts:[["호스트 요청","운영체제가 논리 주소 단위로 데이터를 읽거나 쓰도록 요청합니다."],["SSD 컨트롤러","논리 주소를 물리 위치에 매핑하고 오류 정정, 가비지 컬렉션, 마모 분산을 관리합니다."],["3D NAND 셀 배열","여러 높이에 셀을 배치하고 수직 채널을 통해 연결합니다. 데이터는 전원이 꺼져도 보존됩니다."]]}
 ],
 techUnits:[
  {category:"HBM · 적층 DRAM",unitName:"TSV와 Advanced MR-MUF",badge:"적층·패키징",source:"SK하이닉스 12단 HBM3E 양산 발표",sourceUrl:skHbm,
   what:"DRAM 다이를 쌓고 TSV로 수직 연결한다. 회사는 해당 12단 제품에 Advanced MR-MUF를 적용했다고 발표했다.",
   keyTech:"적층 높이가 늘어나면 다이 두께·뒤틀림, 접합 결함, 열 전달 경로를 함께 관리해야 한다.",
   interviewPoint:"PKG개발 관점에서 동일 패키지 높이에서 적층 수가 늘면 어떤 공정 변동을 관리해야 할까? 다이 두께·휨 측정과 열사이클 후 접합 검증을 연결해 설명해 보자.",
   note:"공식 시점 · 2024년 9월 12단 HBM3E 양산 돌입 발표. 모든 HBM 모델의 사양을 의미하지 않습니다."},
  {category:"DRAM · 전하 저장",unitName:"1T1C 셀과 리프레시",badge:"소자·회로·공정",source:"SK하이닉스 1c DDR5 개발 발표",sourceUrl:skDram,
   what:"일반적인 DRAM 셀은 접근 트랜지스터와 저장 커패시터로 구성된다. 저장 전하가 줄면 센스 앰프가 상태를 읽고 복원하는 리프레시가 필요하다.",
   keyTech:"셀 미세화에서 저장 전하와 누설, 읽기 감지 여유를 동시에 관리한다. 1c DDR5는 회사가 공개한 공정 개발 사례다.",
   interviewPoint:"소자·양산기술 관점에서 온도가 오르면 데이터 보존 시간이 왜 줄 수 있을까? 온도별 보존 시간 분포와 불량 지도를 함께 확인하는 방법을 설명해 보자.",
   note:"1c DDR5 링크는 2024년 개발 발표입니다. 세부 셀 형상은 일반 원리로 설명합니다."},
  {category:"NAND·SSD · 비휘발성 저장",unitName:"3D NAND 적층과 SSD 컨트롤러",badge:"공정·펌웨어·검증",source:"SK하이닉스 321단 NAND 양산 발표",sourceUrl:skNand,
   what:"3D NAND는 수직 방향으로 셀을 쌓는다. SSD 컨트롤러는 호스트의 논리 주소 요청을 NAND 페이지·블록 동작으로 변환한다.",
   keyTech:"높은 적층에서 수직 채널 균일성이 중요하다. SSD는 오류 정정과 마모 분산으로 신뢰성을 관리하고, 유효 데이터 이동으로 지연이 커질 수 있다.",
   interviewPoint:"SSD 검증 관점에서 적은 데이터만 반복해서 써도 실제 NAND 쓰기량이 늘 수 있는 이유를 매핑과 가비지 컬렉션으로 설명해 보자.",
   note:"공식 시점 · 회사는 2024년 321단 1Tb TLC NAND 양산 돌입을 발표했습니다. 이 도식은 특정 SSD 제품 사양이 아닙니다."}
 ]
};
const equipmentCompanies=[
 {
  key:"ASML",name:"ASML",code:"ASML",market:"NASDAQ",aliases:["에이에스엠엘"],
  tags:["노광","EUV","DUV"],
  summary:"EUV·DUV 노광 장비",
  overview:"노광 시스템으로 마스크의 회로 패턴을 웨이퍼의 감광막에 전사한다. ASML은 EUV와 DUV 노광 장비를 모두 공급한다.",
  products:"EUV 및 DUV 스캐너, 노광 성능과 공정 제어를 돕는 계측·소프트웨어.",
  distinction:"포토 단계에서 패턴을 노광하는 시스템이 중심이다. 감광액을 바르고 현상하는 코터·디벨로퍼와는 하는 일이 다르다.",
  url:"https://www.asml.com/en/products",query:'ASML (EUV OR lithography OR 노광)'
 },
 {
  key:"Applied Materials",name:"어플라이드 머티어리얼즈",code:"AMAT",market:"NASDAQ",aliases:["어플라이드","어플라이드머티어리얼즈"],
  tags:["증착","CMP","이온 주입"],
  summary:"증착·CMP·이온 주입 등 공정 장비",
  overview:"웨이퍼 위에 재료를 형성하고, 특정 영역의 성질을 바꾸며, 표면을 평탄하게 만드는 여러 분야의 장비를 공급한다.",
  products:"CVD·PVD·ALD 증착 장비, 화학기계적 평탄화(CMP), 이온 주입 등.",
  distinction:"증착은 재료를 더하고, 이온 주입은 기판 내부 도펀트 분포를 바꾸며, CMP는 표면 단차를 낮춘다. 한 회사가 서로 다른 목적의 장비를 공급하는 사례다.",
  url:"https://www.appliedmaterials.com/content/applied-materials/us/en/product-library",query:'"Applied Materials" OR "어플라이드 머티어리얼즈"'
 },
 {
  key:"Lam Research",name:"램리서치",code:"LRCX",market:"NASDAQ",aliases:["램 리서치","Lam"],
  tags:["식각","증착","세정"],
  summary:"식각·증착·세정 장비",
  overview:"패턴에 맞춰 막을 제거하는 식각, 박막을 형성하는 증착, 공정 잔류물을 제거하는 세정 등 웨이퍼 제조 장비를 공급한다.",
  products:"플라즈마 식각, 박막 증착, 감광막 제거 및 웨이퍼 세정 시스템.",
  distinction:"식각은 제거 속도만으로 평가하기 어렵다. 목표막과 주변 재료 간 선택비, 패턴 깊이에 따른 형상, 웨이퍼 균일도를 함께 본다.",
  url:"https://www.lamresearch.com/products/our-processes/",query:'"Lam Research" OR "램리서치"'
 },
 {
  key:"KLA",name:"KLA",code:"KLAC",market:"NASDAQ",aliases:["케이엘에이","KLA-Tencor"],
  tags:["결함 검사","계측","공정 제어"],
  summary:"웨이퍼 검사·계측 장비",
  overview:"웨이퍼의 결함을 찾아내고 패턴의 치수나 정렬 상태를 측정해 공정 변동과 수율 문제를 파악하도록 돕는다.",
  products:"웨이퍼·레티클 검사, 결함 리뷰, 패턴 계측 및 공정 제어 소프트웨어.",
  distinction:"검사는 결함의 위치를 찾는 데, 계측은 치수나 정렬을 정량적으로 확인하는 데 목적이 있다. 두 결과를 함께 보면 공정 문제를 좁히기 쉽다.",
  url:"https://ir.kla.com/sec-filings/all-sec-filings/content/0000319201-26-000027/klac-20260630.htm",query:'(KLA OR KLAC) (semiconductor OR 반도체)'
 },
 {
  key:"Tokyo Electron",name:"도쿄일렉트론",code:"8035",market:"TSE",aliases:["TEL","도쿄 일렉트론","동경일렉트론"],
  tags:["코터·디벨로퍼","식각","증착·세정"],
  summary:"포토 트랙·식각·증착·세정 장비",
  overview:"포토레지스트 도포와 현상, 식각, 증착, 세정 등 여러 웨이퍼 공정에 장비를 공급한다.",
  products:"코터·디벨로퍼, 플라즈마 식각기, 증착·세정 장비, 웨이퍼 프로버 및 접합 관련 장비.",
  distinction:"포토 트랙은 스캐너 전후에서 감광막 도포와 현상을 담당한다. ASML의 노광 시스템과 같은 포토 흐름에 속하지만 담당 단계가 다르다.",
  url:"https://www.tel.com/product/all/index.html",query:'"Tokyo Electron" OR "도쿄일렉트론"'
 }
];
for(const item of equipmentCompanies){
 const data=window.equipmentProfiles[item.key];
 const profile=window.equipmentBriefs[item.key];
 const annual=[profile.annual,profile.annualLabel||"FY2026 10-K"];
 const market=[profile.marketSource||data.results,"공식 실적·매출 자료"];
 const catalog=[profile.catalog,"공식 제품 자료"];
 const jobs=[profile.jobs,"공식 채용 페이지"];
  const equipKeyMap = {
    "ASML": ["euv", "duv", "metro"],
    "Applied Materials": ["cvd", "pvd", "cmp"],
    "Lam Research": ["harc", "conductor", "clean"],
    "KLA": ["bbp", "ebeam", "overlay"],
    "Tokyo Electron": ["track", "cryo", "furnace"]
  };
  const equipKeys = equipKeyMap[item.key];
  companies[item.key]={
  name:item.name,displayName:item.name===item.key?item.name:item.name+" · "+item.key,
  code:item.code,market:item.market,aliases:item.aliases,stockSymbol:item.market+"-"+item.code,
  overview:item.overview,source:"공식 제품·사업 자료",sourceUrl:item.url,updated:"2026-11-25",
  note:"연결 재무 및 공식 장비 자료",newsQuery:item.query,equipment:data,asOf:data.rows.at(-1)[0],
  finance:data.rows.map(([date,sales,profit])=>[Number(date.slice(0,4)),sales*10,profit*10]),
  financeUnit:data.currency+" 억",
  financeFacts:[["본사 / 거점",data.headquarters,data.site],["회계 기준",...data.basis.split(" · ")]],
  financeSources:[[data.history,"과거 결산 자료"],...(data.prior?[[data.prior,"추가 비교 공시"]]:[]),[data.results,"최근 연간 실적 원문"]],
  techTabs:data.tech.map(([name,meta,what,,,parts],index)=>({
   key:(equipKeys?(equipKeys[index]||"equipment"+index):"equipment"+index),name,category:name,meta,description:what,parts
  })),
  techUnits:data.tech.map(([name,meta,what,keyTech,interviewPoint,,sourceUrl,secondarySource],index)=>({
   tabKey:(equipKeys?(equipKeys[index]||"equipment"+index):"equipment"+index),category:name,unitName:name,badge:meta,what,keyTech,interviewPoint,
   sourceUrl,source:"기업 공식 기술 자료",secondarySource
  })),
  directory:{industry:"semiconductor",category:"suppliers",role:"반도체 장비",products:item.summary,tags:item.tags},
  products:profile.products,
  brief:[
   ["기업 개요",profile.overview,[annual,profile.korea?[profile.korea,"한국 법인·거점"]:jobs]],
   ["사업 분야와 주요 제품",profile.business,[market,catalog],products],
   ["고객과 공급망",profile.customers,[annual,profile.customerSource?[profile.customerSource,"공개 협력·고객 자료"]:market]],
   ["산업 구조와 경쟁 구도",profile.rivals,[catalog,annual]],
   ["핵심 기술과 연구개발",profile.research,[market,profile.patent?[profile.patent,"공개 특허 원문"]:catalog]],
   ["인재상과 직무 가이드",profile.career,[jobs]]
  ]
 };
}
renderCategories();
render();
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("pointermove",event=>{
 if(event.pointerType!=="mouse"||reduceMotion.matches)return;
 const panel=event.target.closest(".panel,.chip-card");
 if(!panel)return;
 const rect=panel.getBoundingClientRect();
 const x=(event.clientX-rect.left)/rect.width;
 const y=(event.clientY-rect.top)/rect.height;
 panel.style.setProperty("--spot-x",x*100+"%");
 panel.style.setProperty("--spot-y",y*100+"%");
 panel.style.setProperty("--tilt-x",(0.5-y)*2+"deg");
 panel.style.setProperty("--tilt-y",(x-0.5)*2+"deg");
},{passive:true});
