'use strict';
// Actual signal network, P-M-M blocks, masked Fano local physical conditional cost.
const lines=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){const r=[a-1,b-1,(a^b)-1].sort((u,v)=>u-v);if(!lines.some(x=>x.join(",")===r.join(",")))lines.push(r)}const red=lines[0];
function test(L,yes){const S=3*L;let n=S,rows=[],assign=Array(S).fill(1);if(yes)assign.fill(0);function xor(vs){for(let w=0;w<8;w++)if(((w&1)^((w>>1)&1)^((w>>2)&1)))rows.push(vs.map((v,i)=>[v,1-((w>>i)&1)]))}
 for(let i=0;i<S;i++)if(i%3!==0){const X=Array.from({length:7},()=>n++),T=Array.from({length:7},()=>n++);for(let u=0;u<7;u++){assign[X[u]]=+red.includes(u);assign[T[u]]=0}for(let j=0;j<7;j++){const P=[];for(let k=0;k<3;k++){const u=X[lines[j][k]],p=n++;if(j===0&&k===0){const h=n++;xor([u,T[j],h]);xor([h,i,p]);assign[h]=assign[u];assign[p]=assign[h]^assign[i]}else{xor([u,T[j],p]);assign[p]=assign[u]}P.push(p)}const signs=P.map((_,k)=>yes&&j===0&&k===0?0:1);rows.push(P.map((p,k)=>[p,signs[k]]),P.map((p,k)=>[p,1-signs[k]]))}}
 for(let i=0;i<S;i+=3){const a=n++,b=n++;assign[a]=assign[b]=0;for(let s=0;s<2;s++)for(let t=0;t<2;t++)rows.push([[i,0],[a,s],[b,t]])}
 for(let i=0;i<S-1;i++){const a=n++,b=n++;assign[a]=assign[b]=0;for(let z=0;z<2;z++)rows.push([[i,0],[i+1,1],[a,z]],[[i,1],[i+1,0],[b,z]])}
 if(n!==83*L-2||rows.length!==220*L-4||rows.some(r=>new Set(r.map(a=>a[0])).size!==3))throw Error("actual count");
 const C=w=>{let c=0;for(let i=0;i<S;i++){const s=(w>>i)&1;c+=i%3===0?s:yes?s:1-s;if(i+1<S)c+=s^((w>>(i+1))&1)}return c};let opt=99;for(let w=0;w<1<<S;w++)opt=Math.min(opt,C(w));
 const bad=rows.filter(r=>!r.some(([v,b])=>assign[v]===b)).length;if(opt!==(yes?0:L)||bad!==opt)throw Error("actual opt upper");
 return {L,signedYES:yes,signalWords:1<<S,variables:n,physicalRows:rows.length,allZeroCost:C(0),allOneCost:C((1<<S)-1),exactSignalMinCut:opt,physicalBackfillBad:bad,disjointPinAdjacentModuleLower:yes?0:L,allPass:true}
}
const o=[1,2,4].flatMap(L=>[test(L,false),test(L,true)]);if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
