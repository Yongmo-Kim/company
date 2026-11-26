const fs = require("fs");
let code = fs.readFileSync("app.js", "utf8");

const oldCode = `  techTabs:data.tech.map(([name,meta,what,,,parts],index)=>({
   key:(item.key==="Applied Materials"?(["cvd","pvd","cmp"][index]||"equipment"+index):"equipment"+index),name,category:name,meta,description:what,parts
  })),
  techUnits:data.tech.map(([name,meta,what,keyTech,interviewPoint,,sourceUrl,secondarySource],index)=>({
   tabKey:(item.key==="Applied Materials"?(["cvd","pvd","cmp"][index]||"equipment"+index):"equipment"+index),category:name,unitName:name,badge:meta,what,keyTech,interviewPoint,
   sourceUrl,source:"기업 공식 기술 자료",secondarySource
  })),`;

const newCode = `  const equipKeyMap = {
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
  })),`;

// Replace lines around companies[item.key]
const targetLoop = ` companies[item.key]={
  name:item.name,displayName:item.name===item.key?item.name:item.name+" · "+item.key,
  code:item.code,market:item.market,aliases:item.aliases,stockSymbol:item.market+"-"+item.code,
  overview:item.overview,source:"공식 제품·사업 자료",sourceUrl:item.url,updated:"2026-11-25",
  note:"연결 재무 및 공식 장비 자료",newsQuery:item.query,equipment:data,asOf:data.rows.at(-1)[0],
  finance:data.rows.map(([date,sales,profit])=>[Number(date.slice(0,4)),sales*10,profit*10]),
  financeUnit:data.currency+" 억",
  financeFacts:[["본사 / 거점",data.headquarters,data.site],["회계 기준",...data.basis.split(" · ")]],
  financeSources:[[data.history,"과거 결산 자료"],...(data.prior?[[data.prior,"추가 비교 공시"]]:[]),[data.results,"최근 연간 실적 원문"]],
  techTabs:data.tech.map(([name,meta,what,,,parts],index)=>({
   key:(item.key==="Applied Materials"?(["cvd","pvd","cmp"][index]||"equipment"+index):"equipment"+index),name,category:name,meta,description:what,parts
  })),
  techUnits:data.tech.map(([name,meta,what,keyTech,interviewPoint,,sourceUrl,secondarySource],index)=>({
   tabKey:(item.key==="Applied Materials"?(["cvd","pvd","cmp"][index]||"equipment"+index):"equipment"+index),category:name,unitName:name,badge:meta,what,keyTech,interviewPoint,
   sourceUrl,source:"기업 공식 기술 자료",secondarySource
  })),`;

if (code.includes(targetLoop)) {
  code = code.replace(targetLoop, newCode);
  fs.writeFileSync("app.js", code, "utf8");
  console.log("REPLACED_EQUIP_KEYS_SUCCESS");
} else {
  // Try regex replace
  const reg = /companies\[item\.key\]=\{[\s\S]*?techUnits:data\.tech\.map\([\s\S]*?\)\),/;
  if (reg.test(code)) {
    code = code.replace(reg, newCode);
    fs.writeFileSync("app.js", code, "utf8");
    console.log("REGEX_REPLACED_EQUIP_KEYS_SUCCESS");
  } else {
    console.log("LOOP_NOT_FOUND");
  }
}
