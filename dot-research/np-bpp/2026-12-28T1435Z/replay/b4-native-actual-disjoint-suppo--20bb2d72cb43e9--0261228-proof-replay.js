"use strict";
function bits(x){let a=[];for(let j=0;x;j++,x>>=1n)if(x&1n)a.push(j);return a}
function parity(x){let p=0;for(;x;x&=x-1n)p^=1;return p}
function rank(A){let b=new Map;for(let x of A)while(x){let j=x.toString(2).length-1;if(b.has(j))x^=b.get(j);else{b.set(j,x);break}}return b.size}
function caseRun(k,m){
 const e=Array.from({length:k},(_,j)=>1n<<BigInt(j)),h=Array.from({length:m},(_,i)=>1n<<BigInt(k+2*i)),p=Array.from({length:m},(_,i)=>1n<<BigInt(k+2*i+1)),W=(1<<k),mask=BigInt(W-1);
 const u=(i,w,s)=>p[i]^BigInt(w)^(s?h[i]:0n);let labels=[...e,...h],rows=[];
 for(let i=0;i<m;i++){for(let s=0;s<2;s++)for(let w=0;w<W;w++){labels.push(u(i,w,s));if(w){let j=31-Math.clz32(w&-w);rows.push([u(i,w,s),u(i,w^(1<<j),s),e[j]])}}rows.push([u(i,0,0),u(i,0,1),h[i]])}
 if(new Set(labels.map(String)).size!==labels.length||new Set(rows.map(row=>row.map(String).sort().join(","))).size!==rows.length)throw Error("proper");
 const index=new Map(labels.map((x,j)=>[String(x),j])),deg=Array(labels.length).fill(0);
 let eq=rows.map(row=>{if(new Set(row.map(String)).size!==3||row.reduce((a,b)=>a^b,0n)!==0n)throw Error("rows");return row.reduce((a,b)=>{let j=index.get(String(b));deg[j]++;return a^(1n<<BigInt(j))},0n)});
 if(rank(eq)!==rows.length||rank(labels)!==k+2*m||deg.some(x=>!x))throw Error("rank");
 const Y=y=>{let b=e.reduce((x,z)=>x^z,0n)^h.reduce((x,z)=>x^z,0n);return parity(y&b)};if(rows.some(row=>row.filter(a=>!Y(a)).length!==1))throw Error("YES");
 let cnt=new Map;for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){let x=String(labels[i]^labels[j]);cnt.set(x,(cnt.get(x)||0)+2)}
 let max=Math.max(...cnt.values()),heavy=[...cnt].filter(([s,n])=>2*n>max).map(([s])=>BigInt(s)),outside=Math.max(...[...cnt].filter(([s])=>BigInt(s)&~mask).map(([,n])=>n));if(heavy.length!==W-1||heavy.some(x=>x&~mask)||rank(heavy)!==k)throw Error("blind heavy");
 let projected=[...new Set(labels.map(a=>String(a&~mask))).values()].map(BigInt).filter(x=>x!==0n);if(projected.length!==3*m||rank(projected)!==2*m)throw Error("ear quotient");
 // Fano before pin: contract actual point p0, then select the 7 nonzero differences in e1,e2,h0
 let S=[];for(let a=1;a<8;a++){let x=p[0]^(a&1?e[0]:0n)^(a&2?e[1]:0n)^(a&4?h[0]:0n);if(!index.has(String(x)))throw Error("Fano label");S.push(x)}
 let dif=S.map(x=>x^p[0]);if(rank(dif)!==3||new Set(dif.map(String)).size!==7)throw Error("Fano");
 // Pin k-1 shared basis bits; verify complete planar K4-book graph incidence on high labels.
 let Wsmall=mask^e[k-1],B=new Map([[String(e[k-1]),3n]]);for(let i=0;i<m;i++){let c=1n<<BigInt(2+2*i),d=1n<<BigInt(3+2*i);B.set(String(h[i]),c^d);B.set(String(p[i]),1n^c)}
 let Q=[...new Set(labels.map(x=>String(x&~Wsmall)))].map(BigInt).filter(x=>x!==0n),edges=[];
 for(let a of Q){let v=0n;for(let j of bits(a)){let x=B.get(String(1n<<BigInt(j)));if(x===undefined)throw Error("basis");v^=x}let t=bits(v);if(t.length!==2)throw Error("not graphic");edges.push(t)}
 if(Q.length!==1+5*m||rank(Q)!==1+2*m||new Set(edges.map(e=>e.join(","))).size!==edges.length)throw Error("K4 book");
 function physFactor(a,y,v){let d=BigInt(deg[index.get(String(a))]),x=1-y;return x?v**(3n*d)*(1n+v*v)**(2n*d):(2n*v)**(2n*d)}
 let partitions=[],factorChecks=0;
 for(let v of [1n,2n]){let Z=0n;for(let z=0;z<W;z++){let total=e.reduce((r,a)=>r*physFactor(a,parity(a&BigInt(z)),v),1n);for(let i=0;i<m;i++){let direct=0n,resp=0n;for(let hh=0;hh<2;hh++)for(let pp=0;pp<2;pp++){let a=physFactor(h[i],hh,v);for(let w=0;w<W;w++)for(let s=0;s<2;s++)a*=physFactor(u(i,w,s),pp^(s&hh)^parity(BigInt(w&z)),v);direct+=a}
 for(let hh=0;hh<2;hh++){let a=physFactor(h[i],hh,v),Fp=[1n,1n],Fq=[1n,1n];for(let t=0;t<2;t++)for(let w=0;w<W;w++){Fp[t]*=physFactor(u(i,w,0),t^parity(BigInt(w&z)),v);Fq[t]*=physFactor(u(i,w,1),t^parity(BigInt(w&z)),v)}resp+=a*(Fp[0]*Fq[hh]+Fp[1]*Fq[hh^1])}
 if(direct!==resp)throw Error("ear response");factorChecks++;total*=resp}Z+=total}if(v===1n&&Z!==(1n<<BigInt(k+2*m+6*rows.length)))throw Error("full odd count");partitions.push({Y:String(v),partition:String(Z)})}
 return{k,m,logicalLabels:labels.length,logicalRows:rows.length,physicalN:21*rows.length,rankRows:rank(eq),logicalNullity:k+2*m,allYESRows:rows.length,heavyShiftCount:heavy.length,maxOverlap:max,maxOutsideOverlap:outside,pinnedAllRank:k,earCount:m,K4bookRank:1+2*m,K4bookLabels:Q.length,regularPinRank:k-1,FanoBefore:true,factorChecks,partitions}
}
JSON.stringify({cases:[[2,6],[3,6],[3,8]].map(([k,m])=>caseRun(k,m))},null,2)