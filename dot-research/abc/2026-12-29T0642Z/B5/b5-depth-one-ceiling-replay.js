// Standalone Node.js; no dependencies.
const run=function(){
 const ck=(ok,s)=>{if(!ok)throw Error(s)},pc=q=>{let c=0;for(;q;q&=q-1)c++;return c};
 let orders=0,diagonalChecks=0;function order(P,R){if(R.length){for(let x of R)order(P.concat(x),R.filter(y=>y!==x));return}let E=[];for(let i=0;i<5;i++)E.push([P[i],P[(i+2)%5]]);const pos=x=>P.indexOf(x),cross=(p,q)=>{let [a,b]=p.map(pos).sort((x,y)=>x-y),[c,d]=q.map(pos);return new Set([...p,...q]).size===4&&(a<c&&c<b)!==(a<d&&d<b)};let Q=[0],seen=new Set(Q);for(let j=0;j<Q.length;j++)for(let i=0;i<5;i++)if(!seen.has(i)&&cross(E[i],E[Q[j]])){seen.add(i);Q.push(i)}ck(seen.size===5,"disconnected crossings");let bip=false;for(let z=0;z<32;z++)if(E.every(([a,b])=>((z>>a)&1)!==((z>>b)&1)))bip=true;ck(!bip,"even diagonal constraints");orders++;diagonalChecks+=E.length}order([],Array.from({length:5},(_,i)=>i));
 let types=[],data={};for(let l=1;l<=4;l++)for(let r=l;r<=4;r++)if(l+r>=3){let S=l+r-2,g=l*r-S;ck(3*g<=5*S,"general density");if(l!==4||r!==4)ck(5*g<=7*S,"non44 density");types.push([S,g,l,r])}
 let feasible=[];function rec(i,S,g,c44,v){if(i>=types.length){if(g>=28)feasible.push({S,g,c44,multiplicity:v});return}const [w,b,l,r]=types[i];for(let n=0;n*w+S<=18;n++)rec(i+1,S+w*n,g+b*n,c44+(l===4&&r===4?n:0),v.concat(n))}rec(0,0,0,0,[]);
 for(let a of feasible)ck(a.c44===3||(a.c44===2&&a.g===28),"unexpected viable expensive pattern");
 let minima={};for(let k=5;k<=8;k++){let best=Infinity,c=0;for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let d=0;d<=4;d++){let e=k-a-b-d;if(e<0||e>4||a+b>4||d+e>4||a+d>4||b+e>4)continue;best=Math.min(best,a*e+b*d);c++}
 ck(best>=1,"no repeated pair");minima[k]={minimumSharedCrossEdges:best,validJointTables:c}}
 return {cyclicOrderChecks:orders,diagonals:diagonalChecks,types:types.map(([w,g,l,r])=>({l,r,incidenceExcess:w,demandGain:g})),allArityFamiliesRemainingAtN11:feasible,pairedEightSiteSplits:minima,scope:"The exact maximum for unbounded-budget depth one is not determined; this proves at most ten. Explicit K5 witness included in proof."}
};
console.log(JSON.stringify(run(), null, 2));
