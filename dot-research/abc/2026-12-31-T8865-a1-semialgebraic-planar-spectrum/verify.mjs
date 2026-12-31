let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
let state=0xb5cc921a;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function cmp(a,b){return le(a,b)?eq(a,b)?0:-1:1}
function mod(a){let z=a[0]%a[1];if(z<0n)z+=a[1];return Q(z,a[1])}
function cq(a,b){return cmp(a,b)}
function cutCoord(P,cut){const B=P.map((a,i)=>({a:mod(sub(a,cut)),i})).sort((a,b)=>cq(a.a,b.a));let F=[];
 for(let j=0;j<B.length;j++){const a=B[j].a,b=j+1<B.length?B[j+1].a:add(B[0].a,Q(1));F.push({x:mod(div(add(a,b),Q(2))),after:B[(j+1)%B.length].i})}
 F.sort((a,b)=>cq(a.x,b.x));let label=F.at(-1).after;if(eq(F[0].x,Q(0)))label=F[0].after; // cut at boundary generic mostly excluded by caller.
 return{F,order:[label,...F.map(x=>x.after)]}}
function circDist(a,b){let d=mod(sub(a,b));return le(d,Q(1,2))?d:sub(Q(1),d)}
function win(P,u){const d=P.map(a=>circDist(a,u));let k=0;for(let j=1;j<P.length;j++)if(le(d[j],d[k]))k=j;return k}
function dist(P,Qp){const F=cutCoord(P,Q(0)).F.concat(cutCoord(Qp,Q(0)).F).map(x=>x.x).concat([Q(0),Q(1)]).sort(cq);
 let s=Q(0);for(let j=0;j<F.length-1;j++){const m=div(add(F[j],F[j+1]),Q(2));if(win(P,m)!==win(Qp,m))s=add(s,sub(F[j+1],F[j]));}return s}
let planar={banks:0,smallBallPairs:0,sameOrderPairs:0,evenMidpointChecks:0,commonCutChecks:0};
for(let N=2;N<=20;N++)for(let bank=0;bank<25;bank++){
 let vals=new Set();while(vals.size<N)vals.add(rand(10000));const P=[...vals].map(x=>Q(x,10000));
 const sorted=P.slice().sort(cq),b=cutCoord(P,Q(0)).F.map(x=>x.x);
 // determine largest winner interval and reference midpoint cut.
 let arcs=b.map((x,j)=>mod(sub(b[(j+1)%N],x))),i=0;for(let j=1;j<N;j++)if(le(arcs[i],arcs[j]))i=j;
 const cut=mod(add(b[i],div(arcs[i],Q(2)))),label=win(P,cut);
 let stocks=[];
 for(let j=0;j<12;j++){
  const U=P.map(a=>mod(add(a,Q(rand(21)-10,10000*N))));if(new Set(U.map(a=>a.join('/'))).size!==N)continue;
  if(le(dist(P,U),Q(1,8*N))){A(win(U,cut)===label);planar.commonCutChecks++;stocks.push(U)}
 }
 for(let j=0;j<stocks.length;j++)for(let k=0;k<j;k++){
  const U=stocks[j],V=stocks[k],C=cutCoord(U,cut),D=cutCoord(V,cut),dd=dist(U,V);A(le(dd,Q(1,4*N)));planar.smallBallPairs++;
  if(N%2===0){const alt=C.F.reduce((s,e,i)=>add(s,i%2?e.x:neg(e.x)),Q(0));A(eq(alt,Q(1,2)));planar.evenMidpointChecks++}
  if(C.order.join(',')===D.order.join(',')){
   const dif=C.F.map((a,j)=>{let x=sub(a.x,D.F[j].x);return x[0]<0n?neg(x):x});
   A(dif.every(x=>le(x,dd))&&le(dd,sum(dif)));planar.sameOrderPairs++;
  }
 }
 planar.banks++;
}
// Exact rational polygon area clipping for independent 2D cube metric controls.
function clean(P){return P.filter((v,i)=>!v.every((x,j)=>eq(x,P[(i+P.length-1)%P.length][j])))}
function clip(P,n){if(!P.length)return P;let O=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],x=dot(n,a),y=dot(n,b),inside=x[0]>=0n,jinside=y[0]>=0n;if(inside)O.push(a);if(inside!==jinside){const t=div(x,sub(x,y));O.push(va(a,scale(vs(b,a),t)))}}return clean(O)}
function area(P){if(P.length<3)return Q(0);const z=sum(P.map((a,i)=>sub(mul(a[0],P[(i+1)%P.length][1]),mul(a[1],P[(i+1)%P.length][0]))));return div(z[0]<0n?neg(z):z,Q(2))}
function cubeMetric(P,V){let vol=Q(0),all=Q(0);for(let i=0;i<P.length;i++)for(let j=0;j<V.length;j++){let C=[[Q(-1),Q(-1)],[Q(1),Q(-1)],[Q(1),Q(1)],[Q(-1),Q(1)]];
 for(let k=0;k<P.length;k++)if(k!==i)C=clip(C,vs(P[i],P[k]));
 for(let k=0;k<V.length;k++)if(k!==j)C=clip(C,vs(V[j],V[k]));
 const v=area(C);all=add(all,v);if(i!==j)vol=add(vol,v);
 }A(eq(all,Q(4)),'exact cube label-cell intersections cover whole cube up to boundaries');return div(vol,Q(4))}
function f(x){return Number(x[0])/Number(x[1])}
function angle(P){return P.map(a=>Math.atan2(f(a[1]),f(a[0]))/(2*Math.PI))}
function angleDistance(P,V){const pa=angle(P).map(x=>(x+1)%1),qa=angle(V).map(x=>(x+1)%1);
 const toAng=S=>{let p=S.slice().sort((a,b)=>a-b);return p.map((x,i)=>((x+(i===p.length-1?p[0]+1:p[i+1]))/2)%1)};
 let b=[0,1,...toAng(pa),...toAng(qa)].sort((a,b)=>a-b);let D=0;
 function best(a,t){let d=a.map(x=>Math.min(Math.abs(x-t),1-Math.abs(x-t)));return d.indexOf(Math.min(...d))}
 for(let j=0;j+1<b.length;j++)if(best(pa,(b[j]+b[j+1])/2)!==best(qa,(b[j]+b[j+1])/2))D+=b[j+1]-b[j];return D}
let cube={banks:0,triangleChecks:0,ratioMin:10,ratioMax:0};
function unitStock(n){let P=[];while(P.length<n){let t=Q(rand(41)-20,7),D=add(Q(1),sq(t)),p=[div(sub(Q(1),sq(t)),D),div(mul(Q(2),t),D)];if(!P.some(v=>p.every((x,i)=>eq(x,v[i]))))P.push(p)}return P}
for(let i=0;i<80;i++){let n=2+rand(6),P=unitStock(n),Qp=unitStock(n),R=unitStock(n),dPQ=cubeMetric(P,Qp),dPR=cubeMetric(P,R),dRQ=cubeMetric(R,Qp),d=angleDistance(P,Qp);A(le(dPQ,add(dPR,dRQ)));A(eq(cubeMetric(P,P),Q(0)));A(f(dPQ)+1e-12>=d/2&&f(dPQ)<=2*d+1e-12);if(d){cube.ratioMin=Math.min(cube.ratioMin,f(dPQ)/d);cube.ratioMax=Math.max(cube.ratioMax,f(dPQ)/d)}
 cube.banks++;cube.triangleChecks++;
}
console.log(JSON.stringify({assertions,planar,cube},null,2));
