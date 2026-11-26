(() => {
 const refs={
  samsung:["삼성반도체 · EDS와 패키지 검사","https://semiconductor.samsung.com/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-8-eds-electrical-die-sorting-for-the-perfect-chips/"],
  ate:["Advantest · ATE 테스트 시스템","https://www3.advantest.com/documents/11348/146262/pdf_V93000_rev.01.30.2015.pdf/2d06c512-8fb7-436d-98f9-241be4f206f9"],
  prober:["ACCRETECH · 웨이퍼 프로버","https://www.accretech.com/en/product/semicon/faq/prober.html"],
  probe:["FormFactor · 프로브 팁과 접촉 저항","https://www.formfactor.com/wp-content/uploads/S01_03_Kister_SWTW20071.pdf"]
 };
 const names=["검사 원리와 신호 경로","장비와 접촉","웨이퍼 맵과 수율","이상 분석과 재검사"];
 const panel=(title,body)=>'<section class="panel ox-panel"><h3>'+title+'</h3>'+body+'</section>';
 const svg=(title,body,height=190)=>'<svg class="ox-svg" viewBox="0 0 400 '+height+'" role="img" aria-label="'+title+'">'+body+'</svg>';
 const rect=(x,y,w,h,kind)=>'<rect class="'+kind+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
 const path=(d,kind)=>'<path class="'+kind+'" d="'+d+'"/>';
 const text=(x,y,label)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>';
 const sources=(...keys)=>'<div class="card-sources">'+keys.map(key=>{
  const [title,url]=refs[key];return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
 }).join("")+'</div>';
 const cells=[];
 for(let y=-5;y<=5;y++){
  for(let x=-5;x<=5;x++){
   if((Math.abs(x)+.5)**2+(Math.abs(y)+.5)**2<=5.7**2)cells.push({x,y});
  }
 }
 function waferOverview(){
  return svg("웨이퍼의 다이 중 검사 대상으로 선택한 부분",
   '<circle cx="200" cy="83" r="67" class="ox-si"/>'+
   cells.map(({x,y})=>rect(195+x*11,78+y*11,10,10,"ox-oxide")).join("")+
   rect(195,78,10,10,"ox-device")+
   path("M205 83H278L306 59","ox-guide")+text(330,51,"다이 하나")+
   text(200,174,"웨이퍼 위에는 같은 회로가 여러 개 배열돼"),182);
 }
 const stages=[
  ["웨이퍼 정렬","프로버가 척 위의 웨이퍼와 프로브 팁을 관찰해 좌표와 높이를 맞춘다. 좌표가 틀리면 다른 다이나 패드 가장자리를 누를 수 있다."],
  ["프로브 팁 접촉","척을 올려 팁이 다이 패드에 닿게 한다. 안정적인 접촉인지 먼저 확인한다. 팁 오염과 패드 상태는 접촉 저항에 영향을 준다."],
  ["전원·신호 인가","ATE가 정해진 테스트 순서에 따라 전원과 입력 신호를 보낸다. 신호는 인터페이스와 프로브카드를 통해 다이에 전달된다."],
  ["응답 측정","테스터가 전류·누설 또는 테스트 신호에 대한 응답을 읽어 조건과 한계값에 맞는지 확인한다."],
  ["결과 기록","다이 좌표와 테스트 사이트, 판정 분류(bin), 실패 항목을 기록한다. 재검사가 있으면 최초 판정과 최종 판정을 함께 관리할 수 있다."]
 ];
 function testDiagram(stage){
  const top=stage===0?130:115;
  const signal=stage===2?path("M167 39V75L165 93V109m-4-5 4 5 4-5 M232 39V75L234 93V109m-4-5 4 5 4-5","eds-signal")
   :stage===3?path("M165 109V92L167 75V42m-4 5 4-5 4 5 M234 109V92L232 75V42m-4 5 4-5 4 5","eds-signal"):"";
  const marked=stage===4?rect(154,top-7,86,26,"photo-window-pass"):"";
  return svg(stages[stage][0]+" 설비 단면",
   rect(126,19,148,25,"ox-device")+rect(98,64,204,15,"ox-oxide")+
   path("M143 78l22 35 M255 78l-21 35","eds-probe")+
   rect(119,top,160,23,"ox-si")+rect(151,top-3,29,4,"metal-cu")+rect(222,top-3,29,4,"metal-cu")+
   rect(100,top+23,199,12,"ox-device")+marked+signal+
   text(201,35,"ATE 테스터")+text(201,75,"프로브카드")+text(58,105,"프로브 팁")+path("M90 102H156","ox-guide")+
   text(312,top+12,"다이 패드")+path("M279 "+(top+8)+"L250 "+(top-1),"ox-guide")+
   text(201,top+17,"다이")+text(201,top+33,"웨이퍼 척"),180);
 }
 function purpose(){
  return panel("EDS는 왜 할까?",'<p><strong>패키징 전에 웨이퍼 위의 다이를 전기적으로 검사</strong>하고, 제품별 검사 기준을 통과한 다이를 선별해. 웨이퍼 단계의 결과를 좌표와 함께 남기면 어떤 다이를 다음 공정으로 보낼지 판단할 수 있어.</p>'+
   '<div class="ox-grid"><div>'+waferOverview()+'</div><div>'+testDiagram(1)+'</div></div>'+
   '<p><strong>웨이퍼 검사 → 조립·패키징 → 패키지 검사.</strong> EDS의 통과는 그 웨이퍼 검사 기준을 충족했다는 뜻이야. 조립한 뒤에는 조립 상태와 전기 특성을 다시 검사해.</p>'+sources("samsung"));
 }
 function principleView(){
  return panel("팁 접촉에서 검사 결과 기록까지",'<div class="ox-controls">'+
   '<button type="button" data-eds-play aria-pressed="false">재생</button><label class="ox-range">검사 단계 <input type="range" min="0" max="4" value="0" data-eds-step></label></div>'+
   '<div data-eds-diagram></div><p class="ox-reading" data-eds-stage aria-live="polite"></p><p data-eds-stage-copy></p>'+
   '<p class="ox-note">교육용 단면 · 팁의 접촉 변위와 재생 시간, 신호 화살표는 실제 장비의 깊이·속도·시간을 나타내지 않는다.</p>'+sources("samsung","ate"))+
   '<div class="ox-grid">'+panel("접촉 확인",'<p>테스트 채널과 패드가 연결되는지 확인한다. 접촉이 불안정하면 실제 소자가 정상이어도 응답이 왜곡될 수 있어.</p>')+
   panel("누설·전류 측정",'<p>정의된 조건에서 공급 전류나 핀 누설을 읽고 한계값과 비교해. 정적 전기 특성을 확인하는 단계야.</p>')+
   panel("기능 검사",'<p>입력 패턴을 넣은 뒤 출력과 타이밍이 기대 결과에 맞는지 확인해. 예를 들어 메모리는 정해진 주소에 데이터를 쓰고 읽는 검사 흐름을 사용할 수 있어.</p>')+'</div>';
 }
 function bindPrinciple(root){
  const input=root.querySelector("[data-eds-step]"),play=root.querySelector("[data-eds-play]");
  let timer;
  function draw(){
   const i=Number(input.value),[name,copy]=stages[i];
   input.setAttribute("aria-valuetext",name);
   root.querySelector("[data-eds-diagram]").innerHTML=testDiagram(i);
   root.querySelector("[data-eds-stage]").textContent=(i+1)+" / 5 · "+name;
   root.querySelector("[data-eds-stage-copy]").textContent=copy;
  }
  function pause(){clearInterval(timer);timer=undefined;play.textContent="재생";play.setAttribute("aria-pressed","false")}
  play.onclick=()=>{
   if(timer!==undefined){pause();return}
   if(input.value==="4"){input.value="0";draw()}
   play.textContent="일시정지";play.setAttribute("aria-pressed","true");
   timer=setInterval(()=>{
    if(!input.isConnected){pause();return}
    input.value=Number(input.value)+1;draw();if(input.value==="4")pause();
   },1100);
  };
  input.oninput=()=>{pause();draw()};draw();return pause;
 }
 const equipment=[
  ["ATE · 자동 테스트 장비","전원·전압·패턴을 보내고 다이의 전기 응답을 읽는다. 제품별 프로그램이 전류 한계, 시간과 출력 판정을 정의한다.","테스트 채널별 결과, 전류·누설 단위와 테스트 시점",2,"ate"],
  ["프로버 · 웨이퍼 위치와 온도 제어","웨이퍼를 척에 고정하고, 좌표·높이·회전 및 온도를 관리한다. 팁을 기준 패드에 여러 번 재현성 있게 닿게 한다.","정렬 지도, 척 높이·온도, 접촉 흔적의 위치",0,"prober"],
  ["프로브카드 · 다이 패드와의 전기 접촉","테스터의 채널을 탐침 팁에 연결한다. 팁 오염·마모와 패드 위치 오차가 접촉 저항을 높이거나 측정 흔들림을 만들 수 있다.","팁·패드 이미지, 사이트별 접촉 로그, 접촉 저항과 세정 이력",1,"probe"]
 ];
 function equipmentView(){
  return panel("누가 신호를 보내고, 누가 접촉을 맞출까?",'<div class="ox-part-controls" role="group" aria-label="웨이퍼 검사 장비">'+equipment.map(([name],i)=>
   '<button type="button" data-eds-equipment="'+i+'" aria-pressed="'+(i===0)+'">'+name.split(" · ")[0]+'</button>').join("")+
   '</div><div data-eds-equipment-detail></div><button type="button" data-eds-tse>TSE 핵심 기술 분석 · 프로브카드 보기</button>')+
   panel("접촉 저항이 판정에 영향을 주는 이유",'<p>팁과 패드의 접촉 저항이 높아지면 전류가 흐를 때 접촉부 전압 강하가 커질 수 있어. 신호 연결 여부를 먼저 확인하고, 실패가 특정 테스터 채널·프로브 사이트에 집중되는지 봐.</p>'+
    '<p>패드 가장자리 접촉, 오염막, 팁 마모는 비슷한 이상을 만들 수 있어. 현미경 이미지, 접촉 저항과 재접촉 결과를 함께 비교해.</p>'+sources("probe","prober"));
 }
 function bindEquipment(root,openTse){
  const buttons=[...root.querySelectorAll("[data-eds-equipment]")];
  function select(index){
   buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
   const [name,copy,measurement,stage,source]=equipment[index];
   root.querySelector("[data-eds-equipment-detail]").innerHTML='<h4>'+name+'</h4>'+testDiagram(stage)+
    '<p>'+copy+'</p><p><strong>확인 데이터</strong> · '+measurement+'</p>'+sources(source);
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i));
  root.querySelector("[data-eds-tse]").onclick=openTse;select(0);
 }
 const mapStates={
  pass:["통과","✓","PASS"],
  fail:["실패","×","FAIL"],
  unseen:["미검사","·","미배정"],
  retest:["재검사 대기","R","보류"]
 };
 const patterns=[
  ["가장자리 집중","가장자리 일부에서 누설 실패가 늘어난 교육용 사례. 공정 편차와 온도·접촉 영향을 함께 검토해."],
  ["특정 사이트 반복","사이트 4에 연결된 다이에서 접촉 실패가 반복되는 교육용 사례. 장비 채널과 팁 상태를 먼저 비교해."],
  ["산발적 분포","웨이퍼 전반에 기능 실패가 흩어진 교육용 사례. 좌표만으로 한 가지 공통 원인을 정하기 어려워."]
 ];
 function mapData(pattern){
  return cells.map(({x,y},i)=>{
   const site=1+(x+6)%2+2*((y+6)%2);
   const hash=(i*53+23)%97;
   const edge=x*x+y*y>=17;
   const isFail=pattern===0?edge&&hash%4!==0:pattern===1?site===4:hash%7===0;
   const failure=pattern===0?"누설 전류 한계 초과":pattern===1?"접촉 확인 실패":"기능 패턴 응답 불일치";
   const state=hash%19===0?"unseen":hash%13===0?"retest":isFail?"fail":"pass";
   return {x,y,site,key:x+":"+y,hash,state,reason:{
    pass:"모든 예시 검사 항목 통과",fail:failure,unseen:"검사 로그 없음",retest:"초기 접촉 확인 실패"
   }[state],history:state==="retest"?"초기 접촉 실패 → 재검사 대기":"첫 시도",bin:state==="pass"?"1":state==="fail"?String(pattern+2):"—"};
  });
 }
 function mapView(){
  return panel("다이 좌표에 남기는 검사 결과",
   '<div class="ox-controls"><label>교육용 웨이퍼 패턴 <select data-eds-pattern>'+patterns.map(([title],i)=>'<option value="'+i+'">'+title+'</option>').join("")+'</select></label></div>'+
   '<p data-eds-map-explain></p><div class="eds-legend">'+Object.entries(mapStates).map(([key,[title,mark]])=>
    '<span class="eds-'+key+'">'+mark+' '+title+'</span>').join("")+'</div>'+
   '<div class="ox-grid"><div><div class="eds-map" data-eds-map role="group" aria-label="교육용 웨이퍼 다이 지도"></div>'+
   '<p class="ox-note">다이를 클릭하거나 포커스 후 방향키로 주변 다이를 탐색할 수 있어.</p></div>'+
   '<div class="eds-map-details"><h4>선택 다이</h4><div data-eds-die aria-live="polite"></div>'+
   '<button type="button" data-eds-retest hidden>교육용 재검사 실행</button><h4>통과율 집계</h4><div data-eds-yield aria-live="polite"></div></div></div>'+
   '<p class="ox-note">통과율 = 최종 통과 ÷ 최종 검사 완료. 완료는 통과와 실패의 합이며 미검사와 재검사 대기는 제외한다. 재검사가 끝난 다이는 최종 판정으로 한 번만 집계한다. Bin 번호와 결과는 실제 생산 데이터가 아닌 교육용 예시다.</p>'+
   sources("samsung"));
 }
 function bindMap(root){
  const pattern=root.querySelector("[data-eds-pattern]"),map=root.querySelector("[data-eds-map]");
  const retest=root.querySelector("[data-eds-retest]");
  let dies=[],selected;
  function stats(){
   const pass=dies.filter(die=>die.state==="pass").length;
   const fail=dies.filter(die=>die.state==="fail").length;
   const unseen=dies.filter(die=>die.state==="unseen").length;
   const pending=dies.filter(die=>die.state==="retest").length;
   const done=pass+fail;
   root.querySelector("[data-eds-yield]").innerHTML='<p class="ox-reading">'+(100*pass/done).toFixed(1)+'% · '+pass+' / '+done+'</p>'+
    '<p>통과 '+pass+' · 실패 '+fail+' · 미검사 '+unseen+' · 재검사 대기 '+pending+'</p>';
  }
  function select(die,focus=false){
   selected=die;
   for(const button of map.querySelectorAll("[data-eds-die-key]")){
    const active=button.dataset.edsDieKey===die.key;
    button.setAttribute("aria-pressed",String(active));
    button.tabIndex=active?0:-1;
    if(active&&focus)button.focus();
   }
   const [state,,group]=mapStates[die.state];
   root.querySelector("[data-eds-die]").innerHTML='<dl class="ox-defs">'+[
    ["다이 좌표",die.x+", "+die.y],["테스트 사이트",die.site],["검사 상태",state],["판정 분류",group+" · Bin "+die.bin],
    ["검사 결과",die.reason],["검사 이력",die.history]
   ].map(([title,value])=>'<dt>'+title+'</dt><dd>'+value+'</dd>').join("")+'</dl>';
   retest.hidden=die.state!=="retest";
  }
  function render(focus=false){
   map.innerHTML=dies.map(die=>{
    const [state,mark]=mapStates[die.state];
    return '<button type="button" class="eds-'+die.state+'" style="grid-column:'+(die.x+6)+';grid-row:'+(die.y+6)+'"'+
     ' data-eds-die-key="'+die.key+'" aria-label="다이 '+die.x+', '+die.y+' · '+state+'">'+mark+'</button>';
   }).join("");
   select(selected,focus);stats();
  }
  function reset(){
   dies=mapData(Number(pattern.value));
   selected=dies.find(die=>die.key==="0:0");
   root.querySelector("[data-eds-map-explain]").textContent=patterns[pattern.value][1];
   render();
  }
  map.onclick=event=>{
   const button=event.target.closest("[data-eds-die-key]");
   if(button)select(dies.find(die=>die.key===button.dataset.edsDieKey));
  };
  map.onkeydown=event=>{
   const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
   if(!direction)return;
   event.preventDefault();
   const [dx,dy]=direction;
   const next=dies.find(die=>die.x===selected.x+dx&&die.y===selected.y+dy);
   if(next)select(next,true);
  };
  retest.onclick=()=>{
   if(selected.state!=="retest")return;
   const passes=selected.hash%3!==0;
   selected.state=passes?"pass":"fail";selected.bin=passes?"1":"5";
   selected.reason=passes?"재접촉 후 예시 검사 기준 충족":"재접촉 후에도 전기 한계 초과";
   selected.history="초기 접촉 실패 → 재검사 "+(passes?"통과":"실패");
   render(true);
  };
  pattern.onchange=reset;reset();
 }
 const checks=[
  ["특정 프로브 사이트에서만 실패 반복","웨이퍼 좌표가 달라도 같은 사이트에서 실패율이 높다.","특정 팁 오염·마모, 프로브카드 경로 또는 ATE 채널 문제. 공정 이상이 우연히 사이트 패턴과 겹칠 수도 있다.","사이트별 접촉·전기 로그를 비교한다. 생산 절차가 허용하는 검증에서 다른 정상 사이트나 기준 다이로 교차 확인한다."],
  ["재접촉 후 같은 다이가 통과","처음 접촉 확인에서 실패했지만 같은 다이의 재검사 결과는 통과다.","불안정한 팁 접촉이나 패드 표면 오염, 초기 위치 편차, 경계값 근처의 다이 특성.","최초와 재검사를 덮어쓰지 말고 둘 다 보관한다. 접촉 저항, 팁과 패드 자국, 재접촉 전후의 전기값을 비교한다."],
  ["웨이퍼 가장자리에 누설 실패가 집중","다른 사이트에서도 웨이퍼 가장자리에서 같은 누설 항목이 자주 실패한다.","막질이나 공정 균일도 편차, 가장자리 척 온도 편차, 접촉 상태 또는 취급 오염.","누설 맵을 온도·접촉 로그와 포개고 동일 항목이 여러 웨이퍼에서도 반복되는지 본다. 공정 계측 및 패드 이미지와 교차 확인한다."],
  ["접촉 정상인데 기능 검사만 실패","접촉과 기본 전원 확인은 통과했지만 특정 패턴의 응답이 반복해서 다르다.","실제 소자·배선 불량, 테스트 타이밍 또는 전압 설정, 장비 채널 신호 품질.","패턴별 최초 실패 지점, 다른 전압·타이밍의 검사 결과, 기준 다이 응답을 비교해 장비 문제와 다이 문제의 후보를 좁힌다."]
 ];
 function diagnosisView(){
  return panel("실제 다이 불량과 검사 이상을 어떻게 구분할까?",
   '<p>웨이퍼 좌표에 반복되는지, 테스트 사이트를 따라 반복되는지, 같은 다이를 재검사해도 재현되는지 순서대로 비교해.</p>'+
   '<div class="ox-cases">'+checks.map(([title,observed,cause,measure])=>
    '<details><summary>'+title+'</summary><dl class="ox-defs"><dt>관측 데이터</dt><dd>'+observed+'</dd>'+
    '<dt>가능한 원인</dt><dd>'+cause+'</dd><dt>확인할 측정</dt><dd>'+measure+'</dd></dl></details>').join("")+'</div>'+
   '<p class="ox-note">교육용 사례 · 맵의 형태만으로 실패 원인을 확정할 수 없다.</p>'+sources("samsung","probe","prober"));
 }
 const views=[[principleView,bindPrinciple],[equipmentView,bindEquipment],[mapView,bindMap],[diagnosisView]];
 let active=0;
 window.mountEDS=(root,openTse)=>{
  root.innerHTML='<header class="ox-heading"><h2>EDS · 웨이퍼 전기 검사</h2><p>프로브로 다이를 검사하고 결과를 좌표별로 선별하는 과정</p></header>'+
   purpose()+'<div class="ox-tabs" role="tablist" aria-label="EDS 공정 학습">'+names.map((name,i)=>
    '<button type="button" id="eds-tab-'+i+'" role="tab" aria-controls="eds-content">'+name+'</button>').join("")+
   '</div><div id="eds-content" class="ox-content" role="tabpanel" tabindex="0"></div>';
  const buttons=[...root.querySelectorAll('[role="tab"]')],content=root.querySelector("#eds-content");
  let cleanup;
  function select(index){
   cleanup?.();active=index;
   buttons.forEach((button,i)=>{
    button.setAttribute("aria-selected",String(index===i));button.tabIndex=i===index?0:-1;
   });
   content.setAttribute("aria-labelledby",buttons[index].id);
   const [render,bind]=views[index];content.innerHTML=render();cleanup=bind?.(content,openTse);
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
