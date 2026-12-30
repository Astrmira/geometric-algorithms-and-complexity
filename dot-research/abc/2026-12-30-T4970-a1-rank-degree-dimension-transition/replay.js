'use strict';const result=(()=>{

let stats={asserts:0,banks:0,baseRectangles:0,physicalLabels:0,queryComparisons:0,geometricQueries:0,boundaryQueries:0,heavyQueries:0,wholeTraceCount:0,subsetChecks:0,parameterBanks:0,rankOneChecks:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||'assert')},range=n=>Array.from({length:n},(_,i)=>i),sum=A=>A.reduce((a,b)=>a+b,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),N=a=>dot(a,a),pop=m=>{let n=0;while(m){m&=m-1;n++}return n},sx=x=>x.map(String);
let banks=[],params=[];
function oneBank(D,r,k,pad,exhaustive){
let L=4**D,rect=[];
for(let h=0;h<=D;h++){let U=4**h,V=4**(D-h),dx=L/U,dy=L/V;for(let u=0;u<U;u++)for(let v=0;v<V;v++){let a=h?u%4:0,b=D-h?v%4:0;if(a===b)rect.push([u*dx,(u+1)*dx,v*dy,(v+1)*dy])}}
let m=rect.length;assert(m===(D+1)*4**(D-1)&&new Set(rect.map(p=>p.join(','))).size===m,'exact base stock count');stats.baseRectangles+=m;
let raw=rect.map(([a,b,c,d])=>[2*a,-2*b,2*c,-2*d]),values=range(4).map(j=>[...new Set(raw.map(p=>p[j]))].sort((a,b)=>a-b)),ranks=raw.map(p=>p.map((x,j)=>values[j].indexOf(x))),J=Math.max(...values.map(v=>v.length-1)),powers=range(J+1).map(e=>8n**BigInt(e)),A=powers[J],O=6n*A,Q=BigInt(10*k),w=[],physical=[];
for(let i=0;i<m;i++){let v=ranks[i].map(e=>powers[e]-O);for(let j=0;j<k;j++){let z=v.map((x,h)=>Q*x+(h===0?BigInt(j):0n));w.push(z);physical.push([z,N(z)])}}
for(let j=1;j<=pad;j++){let z=[BigInt(j),0n,0n,0n];w.push(z);physical.push([z,N(z)])}
assert(w.every(p=>N(p)>0n)&&new Set(w.map(p=>p.join(','))).size===m*k+pad,'actual inversion sites distinct and nonzero');stats.physicalLabels+=w.length;
let tests=[];if(exhaustive){for(let x=0;x<=2*L;x++)for(let y=0;y<=2*L;y++)tests.push([x,y])}
else{for(let x of [0,1,2,3,L-2,L-1,L,L+1,2*L-2,2*L-1,2*L])for(let y of [0,L,2*L])tests.push([x,y]);
for(let a=0;a<10;a++){let xx=0,yy=0,digits=range(D).map(j=>(j*j+3*a*j+a)%4);for(let j=0;j<D;j++){xx=4*xx+digits[j];yy=4*yy+(j===D-1?0:digits[D-2-j])}tests.push([2*xx+1,2*yy+1],[2*xx,2*yy+1],[2*xx+1,2*yy])}}
let traceSet=new Map(),queryData=[],maxCover=0,directChecks=0;for(let [x,y] of tests){let real=rect.map(([a,b,c,d])=>2*a<x&&x<2*b&&2*c<y&&y<2*d),labels=range(m).filter(i=>real[i]),cut=[x,-x,y,-y].map((v,j)=>{let rank=-1;for(let h=0;h<values[j].length;h++)if(values[j][h]<v)rank=h;return rank});
if(cut.some(e=>e<0)){assert(!labels.length,'empty original strict coordinate range');continue}if(!labels.length)continue;
let f=cut.map(e=>powers[J-e]),B=O*sum(f)-5n*A;assert(B>0n,'common outside point');let Y=-2n*B*Q; // q=f/Y, source0
for(let i=0;i<physical.length;i++){let [z,n]=physical[i],expected=i<m*k&&real[Math.floor(i/k)],pass=-dot(f,z)>B*Q;assert(pass===expected,'physical inverted exact strict comparison');stats.queryComparisons++;
// direct Euclidean squared-distance comparison after denominator clearing. Test all small-bank comparisons and all first+last labels, all present labels, padding, every 31st label in larger banks.
if(exhaustive||i<2||i>=physical.length-2||expected||i%31===0){let near=f.map((v,j)=>v*n-Y*z[j]),far=f.map(v=>v*n);assert((N(near)<N(far))===expected&&N(near)!==N(far),'actual rational Euclidean comparison strictly correct');directChecks++}}
stats.geometricQueries++;if(!(x%2)||!(y%2))stats.boundaryQueries++;if(labels.length>=r)stats.heavyQueries++;maxCover=Math.max(maxCover,labels.length);
let key=labels.join(',');if(!traceSet.has(key)){traceSet.set(key,labels);if(exhaustive||labels.length>=r)queryData.push({queryGrid:[x,y],labels,cut,queryNumerator:sx(f),queryDenominator:String(Y)})}}
let best=null,optimal=[];if(exhaustive){stats.wholeTraceCount+=traceSet.size;assert(m<=20);let heavy=[...traceSet.values()].filter(L=>L.length>=r).map(L=>L.reduce((s,i)=>s|(1<<i),0));best=m+1;for(let mask=0;mask<(1<<m);mask++){stats.subsetChecks++;if(pop(mask)>best||!heavy.every(e=>e&mask))continue;if(pop(mask)<best){best=pop(mask);optimal=[]}optimal.push(mask)}
assert(best>=m/2,'Pach-Tardos explicit small core lower verified');}
if(!exhaustive)assert(maxCover>=r,'nontrivial actual heavy sample');
banks.push({D,r,k,pad,m,J,rect:exhaustive?rect:undefined,rankExponents:exhaustive?ranks:undefined,labels:w.length,tests:tests.length,actualQueries:queryData.length,distinctTraces:traceSet.size,maxCover,directChecks,best,optimal:exhaustive?optimal:undefined,queryData});stats.banks++}
oneBank(2,2,1,0,true);oneBank(2,2,2,3,true);oneBank(2,2,5,7,true);oneBank(3,2,2,5,false);oneBank(4,2,1,3,false);oneBank(5,3,1,4,false);
function base(j){return (3n*j-3n)*4n**(3n*j-5n)}
for(let M of [1n,5n,12n,13n,20n,100n,1000n,10000n,100000n,10000000n,10n**30n])for(let t0 of [1n,2n,3n,5n,10n,50n,100n,M/2n,M]){let t=t0;if(t<1n||t>M)continue;let j=1n;function k(a){return (t+a-1n)/a}while(k(j+1n)*base(j+1n)<=M)j++;if(j===1n){assert(M<12n*t,'first core absent gives bounded M/t');params.push({M:String(M),t:String(t),j:1,circleLower:String(M/t)});continue}
let n=base(j),k0=k(j);assert(n*k0<=M&&k(j+1n)*base(j+1n)>M&&base(j+1n)<=128n*n&&128n*n*k0>M,'max-scale and exact constant ratio');assert(2n*base(j+1n)*t>M&&2n*t+M<=t*2n**(8n*j),'integer log bound');let f=M*j/t;f=f<M?f:M;assert(256n*n>=f,'integer lower coefficient');params.push({M:String(M),t:String(t),j:String(j),N:String(n),k:String(k0),pad:String(M-n*k0)});stats.parameterBanks++}
for(let M=1;M<=20;M++)for(let t=1;t<=M;t++){let best=0;for(let p=0;p<=M;p++){let pos=p,neg=M-p,c=(pos>=t?1:0)+(neg>=t?1:0);best=Math.max(best,c)}assert(best===Math.min(2,Math.floor(M/t)));stats.rankOneChecks++}
return {stats,banks,params};
})();console.log(JSON.stringify(result));
