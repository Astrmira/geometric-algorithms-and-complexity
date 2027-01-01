let assertions=0,forestBanks=0,heavyCells=0,minimalCells=0,nontrivialGuards=0,queryChecks=0,deepLabels=0,insideCorners=0,powerChecks=0,shallowChecks=0,projectionChecks=0,alignedCircleChecks=0,dimensionCollapseChecks=0,negativeCarrierChecks=0;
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
const key=k=>k.map(String).join(",");
function cube(p,j){let L=pow2(j);return p.map(x=>floor(div(x,L)));}
function guard(P,T){
  let M=new Map(),all=[];
  for(let j=-4;j<=8;j++){let G=new Map();for(let i=0;i<P.length;i++){let k=cube(P[i],j),s=key(k);if(!G.has(s))G.set(s,{j,k,ids:[]});G.get(s).ids.push(i);}
    for(let [s,c] of G)if(c.ids.length>=T){M.set(j+":"+s,c);all.push(c);}
  }
  if(T>1)ok(all.every(c=>c.j>-4),"smallest cells contain at most one");
  let leaves=all.filter(c=>c.j===-4||!all.some(d=>d.j===c.j-1&&key(cube(P[d.ids[0]],c.j))===key(c.k)));
  let S=new Set(leaves.map(c=>c.ids[0]));ok(S.size===leaves.length,"distinct leaves");ok(S.size*T<=P.length,"leaf disjoint budget");
  for(let c of all){ok(c.ids.some(i=>S.has(i)),"every heavy cell has selected descendant");heavyCells++;}
  let count=0;for(let c of leaves)count+=c.ids.length;
  ok(new Set(leaves.flatMap(c=>c.ids)).size===count,"pairwise disjoint leaves");
  forestBanks++;minimalCells+=leaves.length;if(T>1)nontrivialGuards++;
  return S;
}
function boxstock(d,m){return [...tuples(Array.from({length:d},()=>Array.from({length:m},(_,i)=>R(2*i-m+1,2))))];}
function exactInside(p,B,closed=true){if(B.half){let t=cmp(dot(B.n,p),B.a);return closed?t<=0:t<0;}let t=cmp(distance(p,B.c),sq(B.r));return closed?t<=0:t<0;}
function deep(p,B,beta,D2){let depth2=mul(sq(beta),D2);
  if(!exactInside(p,B))return false;
  if(B.half){let g=sub(B.a,dot(B.n,p));return cmp(g,z)>=0&&cmp(sq(g),mul(depth2,norm(B.n)))>=0;}
  let t=distance(p,B.c),s=sub(add(sq(B.r),t),depth2);
  // r - sqrt(t)>=sqrt(depth2) iff r^2-t-depth2>=2 sqrt(t*depth2).
  s=sub(sub(sq(B.r),t),depth2);return cmp(s,z)>=0&&cmp(sq(s),mul(R(4),mul(t,depth2)))>=0;
}
function qcheck(P,B,k,alpha,beta,rect=false,closed=true){
  let H=P.map((p,i)=>exactInside(p,B,closed)?i:-1).filter(i=>i>=0);if(H.length<k)return;
  let d=P[0].length,D2=z;if(rect){D2=sum(Array.from({length:d},(_,j)=>{let q=H.map(i=>P[i][j]),lo=q.reduce((a,b)=>cmp(a,b)<0?a:b),hi=q.reduce((a,b)=>cmp(a,b)>0?a:b);return sq(sub(lo,hi));}));}
  else for(let [i,j] of choose(H.length,2)){let t=distance(P[H[i]],P[H[j]]);if(cmp(t,D2)>0)D2=t;}
  if(cmp(D2,z)<=0)return;let HD=H.filter(i=>deep(P[i],B,beta,D2));if(cmp(R(HD.length),mul(alpha,R(H.length)))<0)return;
  let C=d===2?100:1000,t;
  let power=one;for(let l=0;l<d;l++)power=mul(power,beta);
  t=div(mul(mul(alpha,power),R(k)),R(C));let T=Number(-floor(neg(t)));
  let S=T===1?new Set(P.map((_,i)=>i)):guard(P,T);
  ok(H.some(i=>S.has(i)),"actual query hit");
  let j=0,bd=mul(sq(beta),D2);while(cmp(mul(R(4*d),sq(pow2(j))),bd)>0)j--;while(cmp(mul(R(4*d),sq(pow2(j+1))),bd)<=0)j++;
  ok(cmp(mul(R(16*d),sq(pow2(j))),bd)>0&&cmp(mul(R(4*d),sq(pow2(j))),bd)<=0,"dyadic radius bracket");
  let G=new Map();for(let i of HD){let K=cube(P[i],j),s=key(K);if(!G.has(s))G.set(s,{K,ids:[]});G.get(s).ids.push(i);}
  let largest=[...G.values()].sort((a,b)=>b.ids.length-a.ids.length)[0];ok(largest.ids.length>=T,"pigeonhole depth threshold");
  ok(cmp(mul(R(G.size),power),R(C))<=0,"deep occupied cube bound");
  let L=pow2(j);for(let a of tuples(Array.from({length:d},()=>[0,1]))){
    let corner=largest.K.map((v,q)=>mul(R(v+BigInt(a[q])),L));ok(exactInside(corner,B,false),"even closed cell corners strictly inside");insideCorners++;
  }
  let all=P.map((p,i)=>key(cube(p,j))===key(largest.K)?i:-1).filter(i=>i>=0);ok(all.some(i=>S.has(i)),"deep heavy cube selected");
  queryChecks++;deepLabels+=HD.length;
}
for(let d of [2,3]){
  let P=boxstock(d,d===2?24:12),k=d===2?425:1600;
  qcheck(P,{c:zero(d),r:R(50)},k,R(9,10),one,true);
  qcheck(P,{half:true,n:unit(d,0),a:R(40)},k,R(9,10),one,true,false);
  qcheck(P,{c:zero(d),r:R(100)},k,one,one,true,false);
  let Q=boxstock(d,5);
  for(let r of [R(3),R(5),R(9)])for(let beta of [R(1,2),R(1,4)])for(let closed of [false,true]){
    qcheck(Q,{c:zero(d),r},3,R(1,5),beta,false,closed);
    qcheck(Q,{half:true,n:unit(d,0),a:r},3,R(1,5),beta,true,closed);
  }
}
function eq(a,b){return a.every((x,i)=>cmp(x,b[i])===0);}
function powerBound(c,r,x){
  let d0=sub(norm(c),sq(r)),A2=add(add(one,mul(R(4),norm(c))),sq(d0)),dist2=distance(x,c),s=sub(sub(mul(R(9),A2),sq(r)),dist2);
  ok(cmp(norm(x),one)<=0,"normalized hit region");ok(cmp(s,z)>=0&&cmp(sq(s),mul(R(4),mul(sq(r),dist2)))>=0,"r+norm<=3A");powerChecks++;
}
for(let C of [0,1,7,1000,100000000])for(let r of [R(1,3),R(2),R(C+1),R(3*C+1,3)])for(let x of [[z,z,z],[one,z,z],[R(3,5),R(4,5),z],[z,z,R(-1,3)]]){
  powerBound([z,z,R(C)],r,x);
  powerBound([R(C,3),R(-C,7),R(C,2)],r,x);
}
const circ=t=>{let d=add(one,sq(t));return [div(sub(one,sq(t)),d),div(mul(R(2),t),d)];};
for(let bank of [1,3,10,100,1000000]){
  let rho=R(1,2),v=mul(rho,div(sub(R(bank),R(1,bank)),R(2))),r=mul(rho,div(add(R(bank),R(1,bank)),R(2))),c=[z,z,r],z0=sub(r,v),h0=add(sq(rho),sq(z0));
  let n=[z,z,neg(mul(R(2),r)),one],d0=z,n2=norm(n),anchor=[z,z,z0,h0],e0=unit(4,0),e1=unit(4,1);
  const ell=y=>add(dot(n,y),d0),proj=y=>minus(y,scale(n,div(ell(y),n2)));
  ok(cmp(ell(anchor),z)===0,"actual circle boundary plane");
  for(let L of [10,100,1000]){
    let lambda=R(1,L),beta=sq(lambda),eta=div(beta,mul(R(100),n2)),tiltedAnchor=plus(anchor,scale(n,eta)),t0=plus(e0,scale(n,eta)),t1=minus(e1,scale(n,mul(R(2),eta)));
    ok(eq(proj(tiltedAnchor),anchor),"projection anchor");
    ok(eq(minus(proj(plus(tiltedAnchor,t0)),proj(tiltedAnchor)),e0)&&eq(minus(proj(plus(tiltedAnchor,t1)),proj(tiltedAnchor)),e1),"projection tangents");
    projectionChecks+=3;
    for(let t of [-3,-2,-1,0,1,2,3].map(q=>R(q,3))){
      let [u,w]=scale(circ(t),rho),x0=[u,w,z0],x=plus(c,scale(minus(x0,c),div(sub(r,beta),r))),dist2=distance(x,c),pwr=sub(dist2,sq(r));
      ok(cmp(distance(x0,c),sq(r))===0,"true boundary circle point");
      ok(cmp(dist2,sq(sub(r,beta)))===0&&cmp(distance(x,x0),sq(beta))===0,"actual inner shallow depth");
      let A2=add(one,mul(R(4),norm(c)));ok(cmp(sq(pwr),mul(R(9),mul(sq(beta),A2)))<=0,"normalized power strip");shallowChecks++;
      powerBound(c,r,x);
      let zl=lift(x),zp=lift(x0),realA=plus(tiltedAnchor,plus(scale(t0,u),scale(t1,w)));
      ok(eq(proj(realA),zp)&&cmp(ell(zp),z)===0,"exact projected actual circle");
      ok(cmp(distance(zl,realA),mul(R(100),sq(beta)))<=0,"near tilted affine flat");
      let pr=proj(zl);ok(cmp(ell(pr),z)===0&&cmp(distance(pr,zl),mul(R(144),sq(beta)))<=0,"actual shallow projection bound");
      ok(cmp(distance(zl,zp),mul(R(100),sq(beta)))<=0,"uniform aligned circle lift closeness");
      ok(cmp(distance(x,x0),sq(lambda))<=0,"physical circle closeness");alignedCircleChecks++;projectionChecks+=2;
    }
    let degTangent0=n,degTangent1=e0;
    ok(eq(proj(plus(anchor,degTangent0)),anchor)&&eq(minus(proj(plus(anchor,degTangent1)),anchor),e0),"dimension collapse");
    dimensionCollapseChecks++;
  }
}
for(let L of [10,100,1000,10000]){
  let lambda=R(1,L),beta=sq(lambda),c=zero(3),r=one,z0=add(one,beta),anchor=[z,z,z0,one],R2=sub(one,sq(z0));
  ok(cmp(R2,z)<0,"negative carrier radius squared");
  // The exact projected plane is height=1, vertical spatial coordinate z=z0 beyond the physical pole.
  for(let t of [-2,-1,0,1,2].map(q=>mul(R(q,4),lambda))){
    let [u,w]=circ(t),x0=[w,z,u],x=scale(x0,sub(one,beta)),zl=lift(x),a=[x[0],x[1],z0,one];
    ok(cmp(distance(x,c),sq(sub(one,beta)))===0,"shallow near tangent");
    ok(cmp(distance(zl,a),mul(R(100),sq(beta)))<=0,"actual near negative formal circle lifted plane");
    ok(cmp(distance(x,anchor.slice(0,3)),mul(R(100),sq(lambda)))<=0,"point-ball degenerate carrier");negativeCarrierChecks++;
  }
}
const result={forestBanks,heavyCells,minimalCells,nontrivialGuards,queryChecks,deepLabels,insideCorners,powerChecks,shallowChecks,projectionChecks,alignedCircleChecks,dimensionCollapseChecks,negativeCarrierChecks,assertions};
console.log(JSON.stringify(result));
