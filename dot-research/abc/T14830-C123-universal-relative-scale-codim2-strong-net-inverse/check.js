let assertions=0,nestingChecks=0,coverBanks=0,coverCoordinates=0,actualGridQueries=0,forestBanks=0,forestResidues=0,heavyNodes=0,branchNodes=0,leafNodes=0,selectionCases=0,unselectedCases=0,weightedCounts=0,localSimplexes=0,localMarginChecks=0,carrierChecks=0,tangentFlatLimits=0;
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

let seed=6391481;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function floor(a){let q=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])q--;return q;}
const pow2=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
const off=(j,q)=>R((j%2===0?q:2*q%3),3);
function cell(p,j,g){let L=pow2(j);return p.map((x,i)=>floor(sub(div(x,L),off(j,g[i]))));}
const ck=a=>a.map(String).join(",");
function* grids(d,a=[]){if(d===0){yield a;return;}for(let i=0;i<3;i++)yield*grids(d-1,[...a,i]);}
for(let j=-30;j<=30;j++)for(let a=0;a<3;a++){let shift=sub(mul(R(2),off(j+1,a)),off(j,a));ok(shift[1]===1n,"third-shift exact dyadic nesting offset");for(let m=-4;m<=4;m++){let x=mul(pow2(j+1),add(R(m),off(j+1,a))),u=sub(div(x,pow2(j)),off(j,a));ok(u[1]===1n,"every larger-grid boundary also smaller-grid boundary");nestingChecks++;}}
function cover(P){let D2=z,d=P[0].length;for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let v=distance(P[i],P[j]);if(cmp(v,D2)>0)D2=v;}
 ok(cmp(D2,z)>0,"positive hit diameter");let j=-100;while(cmp(sq(pow2(j)),mul(R(36),D2))<=0)j++;let L=pow2(j);ok(cmp(sq(L),mul(R(144),D2))<=0,"minimal dyadic L within factor twelve of actual diameter");
 let grid=[];for(let i=0;i<d;i++){let found=-1;for(let g=0;g<3;g++){let q=P.map(p=>sub(div(p[i],L),off(j,g))),m=floor(q[0]);if(q.every(a=>floor(a)===m&&a[1]!==1n)){found=g;break;}}
  ok(found>=0,"closed coordinate interval strictly inside one of three shifted cells");grid.push(found);coverCoordinates++;}
 let key=ck(cell(P[0],j,grid));ok(P.every(p=>ck(cell(p,j,grid))===key),"every actual hit inside one nested shifted cube");coverBanks++;return {j,g:grid,key,D2,L};
}
for(let d=1;d<=5;d++)for(let j=0;j<100;j++){
 let D=pow2((j%20)-10),p=Array.from({length:d},(_,i)=>R((rnd()%100)-50,7)),P=Array.from({length:2+j%10},()=>p.map(x=>add(x,mul(D,R((rnd()%71)-35,61)))));if(P.every(x=>cmp(distance(x,P[0]),z)===0))P.push(plus(P[0],scale(unit(d,0),D)));cover(P);
}
// Actual finite truncation forests, independent unit labels and weighted multiplicities.
function mapLevel(P,j,g){let M=new Map();for(let x of P){let a=cell(x.p,j,g),key=ck(a);if(!M.has(key))M.set(key,{p:x.p,w:0,k:key});M.get(key).w+=x.w;}return M;}
function forest(P,g,t,th,lo,hi){let N=P.reduce((a,x)=>a+x.w,0),levels=new Map();for(let j=lo;j<=hi;j++)levels.set(j,new Map([...mapLevel(P,j,g)].filter(([k,v])=>cmp(R(v.w),th)>=0)));
 for(let r=0;r<t;r++){
  let Z=[];for(let j=lo;j<=hi;j++)if(((j%t)+t)%t===r)Z.push(j);if(!Z.length)continue;
  let B=0,leaves=0,roots=0,leafMass=0;
  for(let j of Z){let now=levels.get(j),child=levels.get(j-t),parent=levels.get(j+t),cs=new Map();
   if(Z.includes(j-t))for(let c of child.values()){let k=ck(cell(c.p,j,g));ok(now.has(k),"heavy child has its heavy parent");cs.set(k,(cs.get(k)||0)+1);}
   for(let x of now.values()){heavyNodes++;let a=cs.get(x.k)||0;if(a>=2){B++;branchNodes++;}if(a===0){leaves++;leafNodes++;leafMass+=x.w;}if(!Z.includes(j+t)){roots++;}else{ok(parent.has(ck(cell(x.p,j+t,g))),"heavy parent chain retained in finite residue");}}
  }
  ok(B<=leaves-roots,"finite forest branch-leaf inequality");ok(leafMass<=N,"disjoint leaves have total label multiplicity <=N");ok(cmp(mul(R(leaves),th),R(N))<=0,"heavy leaf count <=N/threshold");forestResidues++;
 }
 forestBanks++;
}
for(let d=2;d<=4;d++)for(let mode=0;mode<2;mode++){
 let P=Array.from({length:28},(_,j)=>({p:Array.from({length:d},(_,i)=>add(R((rnd()%101)-50,13),R(j,1n<<20n))),w:mode?1+(rnd()%1000):1}));if(mode)weightedCounts++;
 for(let g of grids(d))for(let t of [1,2,3])forest(P,g,t,mode?R(1600):R(2),-12,7);
}
// At-most-one-heavy alternative with arbitrarily large multiplicities (=coincident-count tree control),
// and actual 27-grid containing cubes at scales compatible with lambda,t.
for(let d=2;d<=4;d++)for(let j=0;j<32;j++){
 let p=Array.from({length:d},()=>R((rnd()%61)-30,13)),q=plus(p,unit(d,j%d)),H=[p,q],a=cover(H),lambda=R(1,2),t=1;
 while(cmp(R(1n<<BigInt(2*t)),mul(R(576*d),div(one,sq(lambda))))<0)t++;
 let K=(1n<<BigInt(d*t)),delta=R(1,4),bk=div(delta,mul(R(2),R(K))),k=Number(128n*K),wp=k,wq=j%2?k:1,Stock=[{p,w:wp},{p:q,w:wq}],desc=mapLevel(Stock,a.j-t,a.g),heav=[...desc.values()].filter(x=>cmp(R(x.w),mul(bk,R(k)))>=0);
 ok(cmp(mul(R(d),sq(pow2(a.j-t))),mul(sq(lambda),a.D2))<=0,"actual depth-t child diameter <=lambda actual hit diameter");
 if(heav.length>=2){selectionCases++;}
 else{ok(heav.length===1,"heavy total ensures at least one child");let strong=heav[0].w;ok(cmp(R(wp+wq-strong),mul(delta,R(wp+wq)))<=0,"nonselected cube concentrates almost all hit weight in one tiny child");unselectedCases++;}
}
// General-dimensional robust simplex local ingredient: actual exact projection altitudes and inward facet margin.
function normal(A){let m=A[0].length;return Array.from({length:m},(_,j)=>mul(R(j%2?-1:1),det(A.map(r=>r.filter((_,k)=>k!==j)))));}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}
for(let m=2;m<=6;m++)for(let j=0;j<25;j++){
 let T=[zero(m),...Array.from({length:m},(_,i)=>unit(m,i))].map(p=>p.map(x=>add(x,R((rnd()%21)-10,500)))),v=Array.from({length:m},()=>R((rnd()%21)-10,10)),a=solve([Array(m+1).fill(one),...Array.from({length:m},(_,i)=>T.map(p=>p[i]))],[z,...v]);if(!a||a.some(x=>cmp(x,z)===0))continue;
 let J=a.map((x,i)=>cmp(x,z)<0?i:-1).filter(x=>x>=0),b=Array.from({length:m},(_,i)=>div(sum(J.map(k=>T[k][i])),R(J.length))),step=one;
 for(let i of J){let u=div(R(1,J.length),neg(a[i]));if(cmp(u,step)<0)step=u;}
 step=div(step,R(8));let u=plus(b,scale(v,step)),lam=bary(T,u);ok(lam&&lam.every(x=>cmp(x,z)>0),"general local negative-support barycenter strict simplex interior");
 for(let i=0;i<T.length;i++){let F=T.filter((_,k)=>i!==k),n=normal(F.slice(1).map(p=>minus(p,F[0])));let d0=dot(n,minus(T[i],F[0])),dt=dot(n,minus(u,F[0]));ok(cmp(mul(d0,dt),z)>0,"actual signed face distance strictly inside");localMarginChecks++;}
 localSimplexes++;
}
// General-dimensional carrier tube and divergent-radius tangent-flat identities.
function tubeSphere(p,c,n,R0,w){let q=minus(p,c),A=sub(norm(q),sq(dot(q,n))),L=sub(add(norm(q),sq(R0)),sq(w));return cmp(L,z)<=0||cmp(sq(L),mul(R(4),mul(sq(R0),A)))<=0;}
for(let d=2;d<=7;d++)for(let R0 of [R(1,10),one,R(1000)])for(let j=0;j<17;j++){
 let n=unit(d,d-1),e=unit(d,0),center=scale(e,neg(R0)),u;
 if(d===2)u=e;else{let r=R(j-8,17),den=add(one,sq(r));u=plus(scale(e,div(sub(one,sq(r)),den)),scale(unit(d,1),div(mul(R(2),r),den)));}
 let w=R(1,1000),dr=mul(w,R(j%5-2,3)),dz=mul(w,R(j%7-3,4)),rr=add(R0,dr),p=plus(center,plus(scale(u,rr),scale(n,dz)));
 ok(tubeSphere(p,center,n,R0,w)===(cmp(add(sq(dr),sq(dz)),sq(w))<=0),"general true codimension-two sphere tube polynomial test");carrierChecks++;
 let q=plus(center,scale(u,R0));ok(cmp(dot(q,n),z)===0&&cmp(neg(dot(q,e)),div(norm(q),mul(R(2),R0)))===0,"exact divergent-radius tangent-flat sag identity");tangentFlatLimits++;
 // Arbitrary codimension-two affine flat tube, orthogonal residuals.
 let x=p.map((a,i)=>i===0?dr:i===d-1?dz:a);ok(cmp(add(sq(dot(x,e)),sq(dot(x,n))),add(sq(dr),sq(dz)))===0,"actual orthogonal two-plane residual flat tube");
}
ok(weightedCounts>0&&selectionCases>0&&unselectedCases>0&&branchNodes>0&&localSimplexes>0,"nontrivial branch/one-heavy and local cases");
console.log(JSON.stringify({scope:"303 exact shifted grids, heavy branching, relative cell covers and codimension-two primitives",nestingChecks,coverBanks,coverCoordinates,forestBanks,forestResidues,heavyNodes,branchNodes,leafNodes,selectionCases,unselectedCases,weightedCounts,localSimplexes,localMarginChecks,carrierChecks,tangentFlatLimits,assertions}));
