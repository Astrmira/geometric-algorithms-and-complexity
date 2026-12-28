
// Fixed deterministic derived type-only coordinate quotient census. No raw.
function run(TObj,RObj){
 const norm=TObj.types.map(t=>BigInt(t[0])),off=TObj.types.map(t=>t[1]),mult=TObj.types.map(t=>t[2]),R=RObj.row_types,dim=TObj.rank;
 const bit=x=>x.toString(2).length-1;
 function add(B,x){while(x){let p=bit(x);if(B.has(p))x^=B.get(p);else{B.set(p,x);return true}}return false}
 function reduce(B,x){for(const p of [...B.keys()].sort((a,b)=>b-a))if(x>>BigInt(p)&1n)x^=B.get(p);return x}
 function rank(xs){let B=new Map();for(let x of xs)add(B,x);return B.size}
 function spanSmall(xs){let S=new Set([0n]);for(let x of xs)for(let y of [...S])S.add(x^y);return [...S].filter(x=>x).sort((a,b)=>a<b?-1:a>b?1:0)}
 const h=x=>"0x"+x.toString(16),key=P=>P.map(h).join(",");
 let total=0,counts=Array(norm.length).fill(0),originalRanks=[0,0,0],eventMass=[0,0,0],always=0,emptyTypes=0,eventRows=[],badZero=0;
 for(let r=0;r<R.length;r++){
   let [ids,m]=R[r],ns=ids.map(i=>norm[i]),bs=ids.map(i=>off[i]);
   if(ns.reduce((x,y)=>x^y,0n)!==0n||bs.reduce((x,y)=>x^y,0)!==1)throw Error("actual odd row identity "+r);
   total+=m;ids.forEach(i=>counts[i]+=m);
   let P=spanSmall(ns),rankP=rank(ns);originalRanks[rankP]+=m;
   // Consistency of actual exact bad event normal requirements z(n)=1-off.
   let piv=new Map(),contradiction=false;
   for(let i=0;i<3;i++){
     let v=ns[i],c=1^bs[i];while(v){let p=bit(v);if(!piv.has(p)){piv.set(p,[v,c]);break}let [a,b]=piv.get(p);v^=a;c^=b}
     if(!v&&c){contradiction=true;break}
   }
   if(contradiction){always+=m;emptyTypes++;continue}
   if(rankP===0)badZero+=m;
   eventMass[rankP]+=m;eventRows.push({r,P,m});
 }
 if(total!==40320||counts.some((x,i)=>x!==3*mult[i])||mult.reduce((a,b)=>a+b,0)!==40320||rank(norm)!==dim||badZero)throw Error("coverage");
 const active=rank(eventRows.flatMap(E=>E.P));
 let H=new Map(),rounds=[],tests=0;
 function projItems(){
   let out=new Map();
   for(const E of eventRows){let P=spanSmall(E.P.map(v=>reduce(H,v)));
      if(P.length){let k=key(P);if(!out.has(k))out.set(k,{P,source:E.r,orig:E.P});}
   }return [...out.values()];
 }
 function recognize(items){
   tests++;
   let forced=new Set(),cnt=new Map();
   for(const {P} of items){if(P.length===1)forced.add(P[0]);else if(P.length===3)for(let a of P)cnt.set(a,(cnt.get(a)||0)+1);else throw Error("rank>2 plane")}
   for(const [a,c] of cnt)if(c>=2)forced.add(a);
   let A=new Set(forced),overfull=0;
   for(const {P} of items)if(P.length===3){
      let F=P.filter(a=>forced.has(a));if(F.length>2){overfull++;continue}
      for(let a of P)if(F.length<2&&!F.includes(a))F.push(a);F.forEach(a=>A.add(a))
   }
   let d=rank([...A]);return {ok:!overfull&&d===A.size,axisCount:A.size,axisRank:d,forced:forced.size,overfull,A:[...A]}
 }
 function minimal(items){
   let M=[...items];for(let i=0;i<M.length;){let K=M.filter((_,j)=>j!==i);if(!recognize(K).ok)M=K;else i++}
   if(recognize(M).ok||M.some((_,i)=>!recognize(M.filter((_,j)=>i!==j)).ok))throw Error("not minimal");
   return M
 }
 let items=projItems(),init=recognize(items);const initial={distinctRank1:items.filter(x=>x.P.length===1).length,distinctRank2:items.filter(x=>x.P.length===3).length,forced:init.forced,overfull:init.overfull,axisCount:init.axisCount,axisRank:init.axisRank,compatible:init.ok};
 while(true){
   items=projItems();let R0=recognize(items);
   if(R0.ok){
      const terminalMass=[0,0,0];
      for(const E of eventRows){
        let P=spanSmall(E.P.map(v=>reduce(H,v))),r=rank(P);terminalMass[r]+=E.m;
        if(P.length){let A=P.filter(x=>R0.A.includes(x));if(A.length!==r||rank(A)!==r)throw Error("terminal actual plane not coordinate")}
      }
      return {status:"COORDINATE_COMPATIBLE",scope:"fixed derived type+row rank5-core first relation label actual pin, no raw,no target,no retune,no phase solver",dim,active,types:norm.length,rows:R.length,total,originalRanks,always,emptyTypes,eventRows:eventRows.length,eventMass,initial,rounds,maxCoreRank:Math.max(0,...rounds.map(r=>r.qrank)),Hrank:H.size,Hbasis:[...H.values()].map(h),terminalRank:rank(R0.A),terminalMass,terminalPlaneCounts:[items.filter(x=>x.P.length===1).length,items.filter(x=>x.P.length===3).length],terminalBasis:R0.A.map(h),recognitions:tests,physicalCoverage:always+terminalMass.reduce((a,b)=>a+b,0)}
   }
   const C=minimal(items),before=H.size,qr=rank(C.flatMap(E=>E.P));
   const shape=C.length===3&&C.every(E=>E.P.length===3)&&qr===5&&C.every((A,i)=>C.every((B,j)=>i===j||!A.P.some(v=>B.P.includes(v))));
   if(!shape||rounds.length>=20)return {status:shape?"UNKNOWN_FIXED_CAP":"UNKNOWN_CHANGED_CORE_SHAPE",dim,active,types:norm.length,rows:R.length,total,originalRanks,always,emptyTypes,eventRows:eventRows.length,eventMass,initial,rounds,Hrank:H.size,Hbasis:[...H.values()].map(h),stoppedCore:{rows:C.map(E=>E.source),qr,planeSizes:C.map(E=>E.P.length)},recognitions:tests,physicalCoverage:always+eventMass.reduce((a,b)=>a+b,0)};
   let rel=[];for(let a of C[0].P)for(let b of C[1].P)for(let c of C[2].P)if((a^b^c)===0n)rel.push([a,b,c]);
   if(rel.length!==1)throw Error("rank5 core relation not unique");
   const pin=C[0].orig.filter(v=>reduce(H,v)===rel[0][0]);if(pin.length!==1)throw Error("unique actual local lift");
   add(H,pin[0]);if(H.size!==before+1)throw Error("rank1 pin increment");
   rounds.push({before,qrank:qr,after:H.size,coreRows:C.map(E=>E.source),coreCount:C.length,chosenActualPin:h(pin[0]),coreRelation:rel[0].map(h),priorOverfull:R0.overfull,priorAxisCount:R0.axisCount,priorAxisRank:R0.axisRank,priorForced:R0.forced});
 }
}

if(typeof process!='undefined'){const fs=require('fs');console.log(JSON.stringify(run(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),JSON.parse(fs.readFileSync(process.argv[3],'utf8')))));}
