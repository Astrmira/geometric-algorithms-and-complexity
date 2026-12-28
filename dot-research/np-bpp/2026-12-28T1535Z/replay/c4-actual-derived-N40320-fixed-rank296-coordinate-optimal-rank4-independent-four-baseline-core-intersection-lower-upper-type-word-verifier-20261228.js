
function audit(T,R,C20,C4,S){
 const ns=T.types.map(t=>BigInt(t[0])),bs=T.types.map(t=>t[1]),rankB=xs=>{let B=[];for(let v of xs){for(let x of B)if((v^x)<v)v^=x;if(v){B.push(v);B.sort((a,b)=>a>b?-1:a<b?1:0)}}return B},
 reduce=(v,B)=>{for(let x of B)if((v^x)<v)v^=x;return v},
 span=(xs)=>{let A=new Set([0n]);for(let v of xs)for(let a of [...A])A.add(v^a);return [...A].filter(x=>x)},
 event=i=>{const ids=R.row_types[i][0],P=span(ids.map(j=>ns[j]));for(let mask=0;mask<8;mask++){let q=0n,c=0;for(let z=0;z<3;z++)if(mask>>z&1){q^=ns[ids[z]];c^=1^bs[ids[z]]}if(!q&&c)return null}return P};
 let H=[],cert=[];
 for(const row of C20.rounds){
   const raw=row.coreRows.map(event);if(raw.some(x=>!x))throw Error("empty core event");
   const P=raw.map(A=>span(A.map(v=>reduce(v,H))));
   // Three mutually disjoint rank2 planes rank5: each plane requires two axes, no common axes; six independent required in rank5 impossible.
   if(P.length!==3||P.some(A=>A.length!==3)||P.some((A,i)=>P.some((B,j)=>i!==j&&A.some(x=>B.includes(x))))||rankB(P.flat()).length!==5)throw Error("baseline lower core shape")
   const H1=rankB([...H,...raw.flat()]);if(H1.length-H.length!==5)throw Error("baseline rank");
   cert.push({rows:row.coreRows,start:H.length,grow:H1.length-H.length,rank:5});H=H1;
 }
 if(H.length!==20||cert.length!==4||!C20.Hbasis.every(x=>reduce(BigInt(x),H)===0n))throw Error("baseline lower proof");
 // Independent terminal rank4 witness: every nonempty event's image equals span of subset of stored quotient axes.
 let H4=rankB(C4.Hbasis.map(BigInt)),Q=C4.terminalBasis.map(BigInt);if(H4.length!==4||rankB(Q).length!==213||rankB([...H4,...Q]).length!==217)throw Error("rank4 basis")
 let nonemptyMass=0,emptyMass=0;
 for(let i=0;i<R.row_types.length;i++){
   let P=event(i),m=R.row_types[i][1];
   if(!P){emptyMass+=m;continue}
   let Pr=span(P.map(v=>reduce(v,H4))),A=Pr.filter(v=>Q.some(q=>reduce(q,H4)===v));
   if(A.length!==rankB(Pr).length||rankB(A).length!==rankB(Pr).length)throw Error("not coordinate terminal")
   nonemptyMass+=m;
 }
 if(nonemptyMass+emptyMass!==40320)throw Error("coverage");
 const phase=BigInt(S.phaseHex),bits=T.types.map(([n,b])=>(BigInt(n)&phase).toString(2).split("").reduce((u,x)=>u^Number(x),b)),w=bits.reduce((s,x,i)=>s+x*T.types[i][2],0);
 let hist=[0,0,0,0];for(let [ids,m] of R.row_types)hist[ids.reduce((s,i)=>s+bits[i],0)]+=m;
 if(bits.join("")!==S.typeBits||w!==13440||hist[1]!==40320)throw Error("independent word");
 return {lowerCertificate:cert,lowerBound:4,upperBound:H4.length,exactMinimum:4,nonemptyMass,emptyMass,W:w,hist,typeBitsVerified:true,scope:"derived chart only"}
}

if(typeof process!='undefined'){const fs=require('fs');let I=process.argv.slice(2).map(x=>JSON.parse(fs.readFileSync(x,'utf8')));console.log(JSON.stringify(audit(...I)));}
