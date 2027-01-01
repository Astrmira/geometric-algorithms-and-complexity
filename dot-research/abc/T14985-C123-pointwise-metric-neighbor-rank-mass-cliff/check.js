let assertions=0,metricCovers=0,closedCorners=0,shiftEndpointChecks=0,actualQueryBanks=0,queryCenters=0,rankChecks=0,tiedRanks=0,outsideSubtractions=0,actualOutsideCounts=0,comparisonBalls=0,comparisonCoreChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

function floor(a){let q=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])q--;return q;}
const pow2=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
const off=(j,a)=>R(j%2===0?a:2*a%3,3);
function chooseGrid(x,r){let j=0;while(cmp(pow2(j),mul(R(12),r))<=0)j++;while(cmp(pow2(j-1),mul(R(12),r))>0)j--;
 let L=pow2(j),g=[],K=[];
 ok(cmp(L,mul(R(12),r))>0&&cmp(L,mul(R(24),r))<=0,"side bracket");
 for(let i=0;i<x.length;i++){let z0=sub(x[i],r),z1=add(x[i],r),good=[];
   for(let u=0;u<3;u++){let a=floor(sub(div(z0,L),off(j,u))),b=floor(sub(div(z1,L),off(j,u)));if(a===b)good.push([u,a]);shiftEndpointChecks++;}
   ok(good.length>=2,"at least two closed-interval covering shifts");g.push(good[0][0]);K.push(good[0][1]);}
 const member=y=>y.every((v,i)=>floor(sub(div(v,L),off(j,g[i])))===K[i]),anchor=K.map((a,i)=>mul(add(R(a),off(j,g[i])),L));
 ok(member(x),"center contained");
 for(let signs of tuples(x.map(_=>[-1,1]))){let y=x.map((v,i)=>add(v,mul(R(signs[i]),r)));ok(member(y),"closed coordinate corner actually covered");closedCorners++;}
 let upper=mul(R(576*x.length),sq(r));
 for(let a of tuples(x.map(_=>[0,1]))){let y=anchor.map((v,i)=>add(v,mul(R(a[i]),L)));ok(cmp(distance(x,y),upper)<=0,"actual full cell endpoint enlarged radius");}
 metricCovers++;
 return {member,upper};
}
let seed=517819;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let d of [1,2,3,4])for(let i=0;i<100;i++){
 let x=Array.from({length:d},()=>R((rnd()%201)-100,1n<<BigInt(rnd()%12))),r=R(1+rnd()%15,1n<<BigInt(rnd()%13));
 if(i%5===0)x=Array.from({length:d},(_,k)=>mul(R(k-2,3),pow2((rnd()%13)-6)));
 chooseGrid(x,r);
}
const V=(...a)=>a.map(x=>Array.isArray(x)?x:R(x));
for(let d of [2,3]){
 let P=[...tuples(Array.from({length:d},()=>[-3,-2,-1,0,1,2,3].map(q=>R(q,3))))];
 for(let a=0;a<18;a++){
  let isHalf=a%3===0,center=Array.from({length:d},()=>R((rnd()%13)-6,6)),rad=R(2+rnd()%6,6),normal=Array.from({length:d},()=>R((rnd()%5)-2)),offset=R((rnd()%9)-4,3),closed=a%2===0;
  let inside=x=>{let s=isHalf?cmp(dot(normal,x),offset):cmp(distance(center,x),sq(rad));return closed?s<=0:s<0;}
  let H=P.filter(inside);if(H.length<2)continue;actualQueryBanks++;
  for(let hit of H.filter((_,i)=>i%Math.max(1,Math.floor(H.length/9))===0)){
    let sort=H.map(x=>distance(x,hit)).sort(cmp);queryCenters++;
    for(let k of [2,3,5,8,16,32].filter(k=>k<=H.length)){
      let r2=sort[k-1];ok(cmp(r2,z)>0,"distinct hit rank m>=2");
      let actual=H.filter(x=>cmp(distance(x,hit),r2)<=0).length;ok(actual>=k&&H.filter(x=>cmp(distance(x,hit),r2)<0).length<k,"true rank and ties");rankChecks++;if(actual>k)tiedRanks++;
      // Exact rational radius with closed squared neighborhood at least rank radius, at most twice.
      let r=one;while(cmp(sq(r),r2)<0)r=mul(R(2),r);while(cmp(sq(div(r,R(2))),r2)>=0)r=div(r,R(2));
      ok(cmp(sq(r),r2)>=0&&cmp(sq(r),mul(R(4),r2))<0,"dyadic enclosing radius of exact rank");
      let G=chooseGrid(hit,r),A=P.filter(G.member),AH=A.filter(inside),outside=A.filter(x=>!inside(x));
      ok(AH.length>=actual&&A.length-AH.length===outside.length,"subtract all query hits from actual cell");outsideSubtractions++;
      ok(outside.every(x=>cmp(distance(x,hit),G.upper)<=0),"genuine outside labels in enlarged physical neighborhood");actualOutsideCounts+=outside.length;
    }
  }
 }
}
for(let C of [0,1,100,1000000])for(let R0 of [1,2,5,100])for(let z0 of [R(0),R(1,3),R(2,3),R(1)]){
 let r=R(R0),c=V(C,0,0),x=plus(c,V(z0,0,0));if(cmp(r,z0)<=0)continue;
 let t=sub(r,z0),P=[];for(let v of tuples([[-3,-2,-1,0,1,2,3],[-2,-1,0,1,2],[-2,-1,0,1,2]]))P.push(plus(x,scale(v.map(q=>R(q,4)),t)));
 let H=P.filter(w=>cmp(distance(w,c),sq(r))<=0);
 for(let w of P)if(cmp(distance(w,x),sq(t))<0)ok(cmp(distance(w,c),sq(r))<0,"actual inward centered comparison ball containment");
 comparisonBalls++;
 for(let eta of [R(1,10),R(1,4),R(1,2),R(3,4)]){
   let core2=sq(mul(t,sub(one,eta))),n=P.filter(w=>cmp(distance(w,x),core2)<=0).length,inside=H.filter(w=>cmp(distance(w,x),core2)<=0).length;
   ok(n===inside,"all local core labels actual query hits");let sorted=H.map(w=>distance(w,x)).sort(cmp);
   if(n>0)ok(cmp(sorted[n-1],core2)<=0&&(n===sorted.length||cmp(sorted[n],core2)>0),"exact mth core rank iff squared distance cutoff");
   comparisonCoreChecks++;
 }
}
const result={metricCovers,closedCorners,shiftEndpointChecks,actualQueryBanks,queryCenters,rankChecks,tiedRanks,outsideSubtractions,actualOutsideCounts,comparisonBalls,comparisonCoreChecks,assertions};
console.log(JSON.stringify(result));
