// Exact weighted downward cap / planar projection depth controls.
// Coordinates are common-denominator-scaled integers; all comparisons BigInt.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const chk=(c,s)=>{if(!c)throw Error(s)},dd=(a,b)=>a[0]*b[1]-b[0]*a[1],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
function angle(a,b){const h=x=>x[1]>0n||x[1]===0n&&x[0]>0n?0:1;let x=h(a)-h(b);if(x)return x;let d=dd(a,b);return d>0n?-1:d<0n?1:0}
function ray(x,y){let g=gcd(x,y);return [x/g,y/g]}
function mid(a,b){return dd(a,b)>0n?[a[0]+b[0],a[1]+b[1]]:[-a[1],a[0]]}
let out={planarDirections:0,downwardSlopes:0,cofacialEquivalenceChecks:0,exactTraceLiftChecks:0,virtualCenterpointBanks:0,upperAllPairBanks:0,upperTripleFacets:0,weakProjectionLiftChecks:0,examples:[]};
function planar(P,Q,W){let rays=new Map();for(let a of P.concat(Q))for(let b of Q){let x=a[0]-b[0],y=a[1]-b[1];if(x!==0n||y!==0n)for(let r of [ray(-y,x),ray(y,-x)])rays.set(r.join(','),r)}
 let R=[...rays.values()].sort(angle),D=R.length?[...R,...R.map((a,i)=>mid(a,R[(i+1)%R.length]))]:[[1n,0n]];
 let best=Infinity,which;for(let n of D){let values=Q.map(p=>dot(n,p)),th=values.reduce((a,b)=>a<b?a:b),mask=P.map(p=>dot(n,p)>=th),mass=mask.reduce((s,x,i)=>s+(x?W[i]:0),0);if(mass<best){best=mass;which={n,th,mask}}out.planarDirections++}
 return {best,...which}
}
function down(P,Q,W){let map=new Map();for(let a of P.concat(Q))for(let b of Q){let A=a[0]-b[0],B=a[1]-b[1],C=a[2]-b[2];if(A===0n&&B===0n)continue;let g=gcd(gcd(A,B),C);A/=g;B/=g;C/=g;if(A<0n||A===0n&&B<0n){A=-A;B=-B;C=-C}map.set([A,B,C].join(','),[A,B,C])}
 let L=[...map.values()],best=Infinity,bestSlope,seen=new Set();
 function test(a,b,d){if(d<0n){a=-a;b=-b;d=-d}let g=gcd(gcd(a,b),d);a/=g;b/=g;d/=g;let key=[a,b,d].join(',');if(seen.has(key))return;seen.add(key);let V=Q.map(p=>p[2]*d-a*p[0]-b*p[1]),th=V.reduce((a,b)=>a>b?a:b),mass=P.reduce((s,p,i)=>s+(p[2]*d-a*p[0]-b*p[1]<=th?W[i]:0),0);if(mass<best){best=mass;bestSlope=[a,b,d,th]}out.downwardSlopes++}
 function around(a,b,d,dirs){if(d<0n){a=-a;b=-b;d=-d}test(a,b,d);for(let [x,y] of dirs){let M=0n;for(let [A,B,C] of L){let v=abs(A*x+B*y);if(v>M)M=v}let e=2n*(M+1n);test(a*e+x,b*e+y,d*e)}}
 let intersects=false,vertices=new Set();for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let [A,B,C]=L[i],[a,b,c]=L[j],d=A*b-B*a;if(d===0n)continue;intersects=true;let X=C*b-B*c,Y=A*c-C*a;if(d<0n){X=-X;Y=-Y;d=-d}let g=gcd(gcd(X,Y),d);X/=g;Y/=g;d/=g;let key=[X,Y,d].join(',');if(vertices.has(key))continue;vertices.add(key);
  let rays=new Map();for(let [a,b,c] of L)if(a*X+b*Y===c*d)for(let r of [ray(-b,a),ray(b,-a)])rays.set(r.join(','),r);let R=[...rays.values()].sort(angle);around(X,Y,d,R.map((r,k)=>mid(r,R[(k+1)%R.length])))
 }
 if(!intersects){if(!L.length)test(0n,0n,1n);else for(let [A,B,C] of L)around(A*C,B*C,A*A+B*B,[[A,B],[-A,-B]])}
 return {best,slope:bestSlope}
}
function weighted(P){return P.map((_,i)=>1+(i*7)%5)}
function support(P,a,b,c,d=1n){return P.every(p=>p[2]*d<=a*p[0]+b*p[1]+c)}
function equivalence(P,Q,W,F){let pl=planar(P,Q,W),D=down(P,Q,W);chk(pl.best===D.best,'cofacial exact depth equality');out.cofacialEquivalenceChecks++;
 let [a,b,c,d]=F,M=1n;for(let p of P){let v=dot(pl.n,p)-pl.th,def=a*p[0]+b*p[1]+c-d*p[2];if(v<0n&&def>=M*(-v))M=def/(-v)+1n}
 let mask=P.map(p=>d*p[2]<=a*p[0]+b*p[1]+c+M*(dot(pl.n,p)-pl.th));chk(mask.every((x,i)=>x===pl.mask[i]),'explicit exact halfplane-to-downcap trace');out.exactTraceLiftChecks+=P.length;return D.best
}
let seed=676123;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let z=0;z<15;z++){
 let a=BigInt(next()%5-2),b=BigInt(next()%5-2),c=BigInt(next()%5),P=[[-12n,-6n,a*(-12n)+b*(-6n)+c],[12n,-6n,a*12n+b*(-6n)+c],[0n,18n,b*18n+c]];
 while(P.length<8){let x=BigInt(next()%31-15),y=BigInt(next()%31-15),h=BigInt(1+next()%10);let p=[x,y,a*x+b*y+c-h];if(!P.some(r=>r.join(',')===p.join(',')))P.push(p)}
 let W=weighted(P),F=[a,b,c,1n];chk(support(P,...F),'upper supporting graph');let Y=P[0].map((v,i)=>(v+P[1][i]+P[2][i])/3n);chk(Y[2]===a*Y[0]+b*Y[1]+c,'virtual point on face');
 equivalence(P,[Y],W,F);equivalence(P,[P[0],P[1]],W,F);equivalence(P,P.slice(0,3),W,F);
}
// Explicit projection dimension one and zero controls, where the slope arrangement is parallel or empty.
for(let P of [[[0n,0n,0n],[0n,0n,7n],[0n,0n,10n]], [[-4n,0n,2n],[0n,0n,2n],[4n,0n,2n],[-2n,0n,-3n],[2n,0n,-2n]]]){
 let W=weighted(P),z=P.reduce((a,p)=>p[2]>a?p[2]:a,P[0][2]),F=[0n,0n,z,1n],Q=P.filter(p=>p[2]===z);equivalence(P,Q,W,F)
}
function faces(P){let F=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let A=P[i],B=P[j],C=P[k],u=B.map((v,j)=>v-A[j]),v=C.map((v,j)=>v-A[j]),d=u[0]*v[1]-u[1]*v[0];if(!d)continue;let a=u[2]*v[1]-u[1]*v[2],b=u[0]*v[2]-u[2]*v[0],c=A[2]*d-a*A[0]-b*A[1];if(d<0n){a=-a;b=-b;c=-c;d=-d}if(support(P,a,b,c,d))F.push({idx:[i,j,k],plane:[a,b,c,d]})}return F}
function convexContains(P,q){if(P.length===0)return false;let S=P.map(p=>[p[0],p[1]]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0),T=[];for(let p of S)if(!T.length||T.at(-1).join(',')!==p.join(','))T.push(p);S=T;if(S.length===1)return S[0][0]===q[0]&&S[0][1]===q[1];
 let orient=(a,b,c)=>dd([b[0]-a[0],b[1]-a[1]],[c[0]-a[0],c[1]-a[1]]),build=S=>{let H=[];for(let p of S){while(H.length>1&&orient(H.at(-2),H.at(-1),p)<=0n)H.pop();H.push(p)}return H};
 let L=build(S),U=build(S.slice().reverse()),H=L.slice(0,-1).concat(U.slice(0,-1));if(H.length===2){let a=H[0],b=H[1];return orient(a,b,q)===0n&&dot([q[0]-a[0],q[1]-a[1]],[q[0]-b[0],q[1]-b[1]])<=0n}
 return H.every((a,i)=>orient(a,H[(i+1)%H.length],q)>=0n)
}
for(let z=0;z<12;z++){let P=[];while(P.length<7){let x=BigInt(next()%13-6),y=BigInt(next()%13-6);if(P.some(p=>p[0]===3n*x&&p[1]===3n*y))continue;let zz=z%2===0?-x*x-y*y:BigInt(next()%31-15);P.push([3n*x,3n*y,3n*zz])}
 let W=weighted(P),total=W.reduce((a,b)=>a+b,0),F=faces(P);if(!F.length)continue;
 let best=0;for(let {idx,plane} of F){let Q=idx.map(i=>P[i]),D=equivalence(P,Q,W,plane);best=Math.max(best,D);out.upperTripleFacets++}
 chk(3*best>=total,'upper face depth >=1/3');out.virtualCenterpointBanks++;
 if(z%2===0){let max=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)max=Math.max(max,down(P,[P[i],P[j]],W).best);chk(3*max>=total,'all-upper pair depth >=1/3');out.upperAllPairBanks++}
 if(F.length>=2){let A=F[0].idx,B=F.at(-1).idx,Q=[A,B].map(I=>P[0].map((_,j)=>I.reduce((s,i)=>s+P[i][j],0n)/3n));let ids=[...new Set(A.concat(B))],maxAvoid=0;for(let m=0;m<(1<<P.length);m++){let S=P.filter((_,i)=>m>>i&1);if(Q.some(q=>convexContains(S,q)))continue;let w=W.reduce((s,x,i)=>s+((m>>i&1)?x:0),0);maxAvoid=Math.max(maxAvoid,w)}
 let d=down(P,ids.map(i=>P[i]),W).best;chk(d>=total-maxAvoid,'weak projection lift');out.weakProjectionLiftChecks++;if(out.examples.length<4)out.examples.push({P:P.map(p=>p.map(String)),W,upperTripleDepth:best,weakPairMaxAvoid:maxAvoid,actualCombinedDepth:d,total})
 }
}
console.log(JSON.stringify(out,null,2));