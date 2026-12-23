/* ===== 상황과 글 목록의 단일 원본: 메인의 카드, 검색, 카테고리 페이지가 모두 이 파일을 읽어요. =====
   글이나 상황을 추가할 때는 이 파일만 고쳐요. u 에는 글 파일 이름을 적어요. */
var SITUATIONS=[
 {id:"finding",name:"Finding a home",guides:[
   {g:"Searching for a home",t:"How to find an English-friendly real estate agent",k:"agent broker realtor"},
   {g:"Searching for a home",t:"Housing apps in Korea: what they do and where they fall short",k:"app zigbang dabang"},
   {g:"Searching for a home",t:"Viewing checklist: what to check before you say yes",k:"viewing visit checklist"},
   {g:"Searching for a home",t:"Your real monthly cost: deposit, rent, maintenance fee, agent fee",k:"cost budget fee deposit monthly rent"},
   {g:"Searching for a home",t:"What to do when your deposit is short",k:"deposit short wolse"},
   {g:"Searching for a home",t:"If a landlord refuses a foreign tenant",k:"refuse discrimination landlord"},
   {g:"Signing the lease",t:"How to read a property registry (deungi-bu)",k:"registry deungibu mortgage ownership",hot:1,hotk:"Before you pay",hotd:"Check who owns the home and what debts are on it before you hand over a deposit."},
   {g:"Signing the lease",t:"Reading your lease clause by clause",k:"lease contract clause terms"},
   {g:"Signing the lease",t:"Questions to ask before you sign",k:"questions sign contract"},
   {g:"Signing the lease",t:"Jeonse, wolse, banjeonse: what each lease type means",k:"jeonse wolse banjeonse types"},
   {g:"Signing the lease",t:"Renewals and rent increases",k:"renewal rent increase"},
   {g:"Signing the lease",t:"Deposit return guarantee and jeonse fraud warning signs",k:"guarantee fraud insurance hug"}]},
 {id:"moving",name:"Moving soon",guides:[
   {g:"",t:"Moving types compared: basic, semi-packing, full-packing",k:"mover types packing yongdal"},
   {g:"",t:"How to get a quote without surprise fees",k:"quote estimate extra fee",hot:1,hotk:"Moving",hotd:"What to confirm in writing so the price on moving day matches the price you were quoted."},
   {g:"",t:"How to check that a mover is licensed",k:"license permit insurance mover"},
   {g:"",t:"Moving day checklist, including photos to take",k:"moving day checklist photo"},
   {g:"",t:"If something is damaged or lost",k:"damage lost claim compensation"},
   {g:"",t:"English-friendly movers in the Seoul area",k:"english mover seoul"}]},
 {id:"settling",name:"Just moved in",guides:[
   {g:"",t:"Report your new address within 15 days of moving in",k:"address report 15 days place of stay change alien registration jeonip",hot:1,hotk:"Deadline",hotd:"The step with a deadline and a fine. How to file it, where, and what it also protects."},
   {g:"",t:"Getting a fixed date stamp to protect your deposit",k:"fixed date hwakjeong deposit protection"},
   {g:"",t:"Talking to your landlord: example messages in English and Korean",k:"landlord message talk korean"}]},
 {id:"leaving",name:"Leaving Korea",guides:[
   {g:"",t:"When and how to give notice to your landlord",k:"notice move out landlord"},
   {g:"",t:"Getting your deposit back",k:"deposit return refund"},
   {g:"",t:"What to do with your belongings: sell, donate, dispose",k:"sell donate bulky waste furniture"},
   {g:"",t:"Shipping things home",k:"ship abroad international"},
   {g:"",t:"Cancellation checklist: phone, utilities, bank",k:"cancel phone bank utilities checklist"},
   {g:"",t:"Restoration costs and the move-out inspection",k:"restoration repair move out inspection"}]},
 {id:"life",name:"Daily life tips",tip:1,guides:[
   {g:"Home life",t:"Sorting and recycling rules",k:"recycling sorting trash garbage"},
   {g:"Home life",t:"What to do with food waste",k:"food waste"},
   {g:"Home life",t:"Where to buy trash bags",k:"trash bag volume based"},
   {g:"Home life",t:"How to report bulky waste",k:"bulky waste furniture"},
   {g:"Home life",t:"How to read your maintenance fee bill",k:"maintenance fee bill statement"},
   {g:"Home life",t:"Reading electricity, gas and water bills",k:"electricity gas water bill"},
   {g:"Home life",t:"Setting up internet",k:"internet wifi setup"},
   {g:"Apps and shopping",t:"How to use Danggeun (Karrot)",k:"danggeun karrot secondhand"},
   {g:"Apps and shopping",t:"Online shopping in Korea",k:"online shopping coupang order"},
   {g:"Apps and shopping",t:"Using delivery apps",k:"delivery app order"},
   {g:"Apps and shopping",t:"Receiving parcels",k:"parcel delivery pickup"},
   {g:"Neighborhood",t:"Public help lines for foreign residents (1345, 1372)",k:"help line 1345 1372 support"},
   {g:"Neighborhood",t:"Using a hospital or pharmacy",k:"hospital pharmacy clinic"}]}
];
