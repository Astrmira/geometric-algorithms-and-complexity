// Onion-chain automaton and triangle-local annotation controls.
let seed=172301,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,sources:0,layersMax:0,chains:0,chainsPerLayerMax:0,insideChains:0,outsideChains:0,onLayerChains:0,splitIntervals:0,liftNeg:0,liftPos:0,antiReverse:0,leftInversions:0,subsets:0,wrongGuessChecks:0,wrongGuessAccepted:0,annotationMasks:0,annotationValid:0,triangles:0,triangleCorners:0,referenceGaps:0,priceChecks:0};
function o(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}function d(a,b){return(a[0]-b[0])**2+(a[1]-b[1])**2}function vec(a,b){return[b[0]-a[0],b[1]-a[1]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}function cr(a,b){return a[0]*b[1]-a[1]*b[0]}
function half(a){return a[1]>0||(a[1]===0&&a[0]>=0)?0:1}function ang(a,b){return half(a)-half(b)||-Math.sign(cr(a,b))}function tx(base,a){return[dot(base,a),cr(base,a)]}function rel(base,a,b){return ang(tx(base,a),tx(base,b))}
function quad(a){return a[0]>0&&a[1]>=0?0:a[0]<=0&&a[1]>0?1:a[0]<0&&a[1]<=0?2:3}
function hull(P,ids){let S=ids.slice().sort((i,j)=>P[i][0]-P[j][0]||P[i][1]-P[j][1]),L=[],R=[];if(S.length<3)return S;
 for(let i of S){while(L.length>1&&o(P[L.at(-2)],P[L.at(-1)],P[i])<=0)L.pop();L.push(i)}
 for(let i of S.slice().reverse()){while(R.length>1&&o(P[R.at(-2)],P[R.at(-1)],P[i])<=0)R.pop();R.push(i)}
 return L.slice(0,-1).concat(R.slice(0,-1))
}
function peel(P){let rem=P.map((_,i)=>i),layers=[];function on(a,b,c){return o(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1])}
function t(i,a,b){let k=P[a][0]!==P[b][0]?0:1;return(P[i][k]-P[a][k])/(P[b][k]-P[a][k])}
while(rem.length){let H=hull(P,rem),L=[];if(H.length<=1)L=H;else if(H.length===2)L=rem.slice().sort((i,j)=>t(i,H[0],H[1])-t(j,H[0],H[1]));else for(let i=0;i<H.length;i++){let a=H[i],b=H[(i+1)%H.length];L.push(...rem.filter(v=>v!==b&&on(P[a],P[b],P[v])).sort((i,j)=>t(i,a,b)-t(j,a,b)))}layers.push(L);rem=rem.filter(i=>!L.includes(i))}return layers}
function stock(b){let P=[];function square(r,s,off){let H=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let i=0;i<4;i++){let a=H[i],c=H[(i+1)%4],N=1+rnd(2);for(let j=0;j<=N;j++){let t=j/(N+1),x=Math.round(a[0]+t*(c[0]-a[0])),y=Math.round(a[1]+t*(c[1]-a[1]));P.push([x+s*y+off,y])}}}square(120,b%3-1,0);if(b%2===0)square(24,b%3-1,2);if(b%3===0)for(let i=-3;i<=3;i++)P.push([i+1,2*i+1]);else if(b%3===1)P.push([1,2]);return P}
function makeChains(P,layers,s,base){
 let chains=[];
 for(let L of layers){let seq=L.slice(),type;
 if(L.includes(s)){let i=L.indexOf(s);seq=L.slice(i+1).concat(L.slice(0,i));type="on"}
 else if(L.length>=3&&L.every((v,i)=>o(P[v],P[L[(i+1)%L.length]],P[s])>0))type="inside";
 else type="outside";
 if(!seq.length)continue;let R=[],current=[],dir=0,q0=-1;
 for(let v of seq){let a=vec(P[s],P[v]),q=quad(tx(base,a)),sign=current.length?Math.sign(rel(base,vec(P[s],P[current.at(-1)]),a)):0;
 if(current.length&&(q!==q0||(dir&&sign&&sign!==dir))){R.push(current);current=[];dir=0;sign=0}
 if(sign)dir=sign;current.push(v);q0=q}
 if(current.length)R.push(current);
 for(let T of R){if(T.length>1&&rel(base,vec(P[s],P[T[0]]),vec(P[s],P[T.at(-1)]))>0)T.reverse();ck(T.every((v,i)=>i===0||rel(base,vec(P[s],P[T[i-1]]),vec(P[s],P[v]))<=0),"chain angular monotone");
 ck(T.every(v=>quad(tx(base,vec(P[s],P[v])))===quad(tx(base,vec(P[s],P[T[0]])))),"quadrant");chains.push(T)}
 stats.chainsPerLayerMax=Math.max(stats.chainsPerLayerMax,R.length);stats[type==="inside"?"insideChains":type==="on"?"onLayerChains":"outsideChains"]+=R.length;
 }
 ck(chains.flat().length===P.length-1&&new Set(chains.flat()).size===P.length-1,"partition");stats.chains+=chains.length;return chains
}
function chainData(P,s,base,T,order){
 let m=T.length,C=Array(P.length);
 for(let v of order){let U=[];for(let j=0;j<m;j++)if(d(P[v],P[T[j]])<d(P[s],P[T[j]]))U.push(j+1);if(!U.length){C[v]=null;continue}
 let shifts=U.map(i=>{let a=vec(P[s],P[v]),b=vec(P[s],P[T[i-1]]);ck(dot(a,b)>0,"positive");let q=rel(base,a,b),z=cr(b,a);return q>0&&z<0?-1:q<0&&z>0?1:0});
 ck(shifts.every(q=>q===shifts[0]),"unique lift");let shift=shifts[0];if(shift<0)stats.liftNeg++;if(shift>0)stats.liftPos++;
 let l=U[0],r=U.at(-1),split=false,a=0,b=0;
 if(!U.every((x,i)=>x===l+i)){split=true;stats.splitIntervals++;ck(l===1&&r===m,"split end pieces");while(U.includes(a+1))a++;while(U.includes(m-b))b++;ck(a+b===U.length,"exact two end runs")}
 C[v]={l,r,split,a,b,shift,U}
 }
 let N=order.filter(v=>C[v]&&!C[v].split).sort((v,w)=>C[v].shift-C[w].shift||order.indexOf(v)-order.indexOf(w));
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){stats.antiReverse++;if(C[N[j]].l<C[N[i]].l){stats.leftInversions++;ck(C[N[j]].r>=C[N[i]].r,"anti reverse")}}
 return {T,m,C,order}
}
function guess(C,N){let a=0,b=0;for(let v of N){let r=C.C[v];if(r&&r.split){a=Math.max(a,r.a);b=Math.max(b,r.b)}}function close(p){while(p<C.m&&(p<a||p+1>C.m-b))p++;return p}
 let p=close(0),x=[];for(let j=-1;j<=1;j++){for(let v of N){let r=C.C[v];if(r&&!r.split&&r.shift===j&&r.l<=p+1)p=close(Math.max(p,r.r))}x.push(p)}
 return{a,b,x1:x[0],x2:x[1],end:x[2]}
}
function mach(C,g){let {a,b,x1,x2}=g,m=C.m;function close(p){while(p<m&&(p<a||p+1>m-b))p++;return p}
 let initial=[close(0),x1,x2,a===0?1:0,b===0?1:0],end=[x1,x2,m,1,1];
 function next(z,v){if(!z)return null;let r=C.C[v];if(!r)return z.slice();let w=z.slice();if(r.split){if(r.a>a||r.b>b)return null;if(r.a===a)w[3]=1;if(r.b===b)w[4]=1}
 else {let j=r.shift+1;if(r.l<=w[j]+1)w[j]=close(Math.max(w[j],r.r))}return w}
 return{init:initial,end,next}
}
function eq(a,b){return !!a&&!!b&&a.length===b.length&&a.every((x,i)=>x===b[i])}
function run(M,N){let z=M.init;for(let v of N)z=M.next(z,v);return z}
function prepare(P,layers,s){let base;if(layers[0].includes(s)){let i=layers[0].indexOf(s);base=vec(P[s],P[layers[0][(i+1)%layers[0].length]])}
 else {let b=0;while(P.some((p,i)=>i!==s&&cr([1,b],vec(P[s],p))===0))b++;base=[1,b]}
 let order=P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>rel(base,vec(P[s],P[i]),vec(P[s],P[j])));
 let chains=makeChains(P,layers,s,base).map(T=>chainData(P,s,base,T,order));return{P,s,base,order,chains}
}
function subsetTest(Q){
 let {P,s,order,chains}=Q,n=P.length,limit=n<=10?(1<<(n-1)):250;
 for(let b=0;b<limit;b++){let N=order.filter((v,i)=>n<=10?!!(b&(1<<i)):rnd(1009)<500);stats.subsets++;
 for(let C of chains){let truth=C.T.every(t=>N.some(v=>d(P[v],P[t])<d(P[s],P[t]))),g=guess(C,N),M=mach(C,g),z=run(M,N);ck(eq(z,M.end)===truth,"chain automaton exact");ck((g.end===C.m)===truth,"lift group exact");
 if(b%11===0){let g0={a:rnd(C.m+1),b:rnd(C.m+1),x1:rnd(C.m+1),x2:rnd(C.m+1)},M0=mach(C,g0);stats.wrongGuessChecks++;if(eq(run(M0,N),M0.end)){stats.wrongGuessAccepted++;ck(truth,"false acceptance")}}
 }
 }
}
for(let b=0;b<30;b++){let P=stock(b),layers=peel(P),Q=P.map((_,s)=>prepare(P,layers,s));stats.layersMax=Math.max(stats.layersMax,layers.length);for(let q of Q){subsetTest(q);stats.sources++}stats.banks++}
console.log(JSON.stringify({...stats,assertions},null,2));