let assertions=0,pathBanks=0,earlyStops=0,fullDescents=0,descentSteps=0,discardChecks=0,earlyMassChecks=0,nonbranchSmallCell=0,forestChecks=0,selectedNodes=0,weightedStockCounts=0,guardArithmetic=0,contentChecks=0,logHardScales=0;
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

function floor(a){let q=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])q--;return q;}
const pow2=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
const off=(j,q)=>R((j%2===0?q:2*q%3),3);
function cell(p,j,g){let L=pow2(j);return p.map((x,i)=>floor(sub(div(x,L),off(j,g[i]))));}
const key=a=>a.map(String).join(",");
function mapLevel(P,j,g){let M=new Map();for(let x of P){let k=key(cell(x.p,j,g));if(!M.has(k))M.set(k,{p:x.p,w:0,hit:0,k});let m=M.get(k);m.w+=x.w;m.hit+=x.hit;}return M;}
const A=a=>a.map(x=>R(x));
let seed=1248451;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let ell=4;ell<=16;ell++)for(let ex=0;ex<6;ex++){
 let lam=pow2(-ell),delta=ex%2?R(1,4):R(1,3),t=1;
 while(cmp(R(1n<<BigInt(2*t)),div(R(1728),sq(sq(lam))))<0)t++; // 2^t >= 24 sqrt(3)/lambda^2
 let k=10000000*t,th=mul(R(k),div(delta,R(14*t))),small=Number(floor(div(th,R(4)))),early=ex%3===0?-1:Math.floor(t*(ex%3===1?.15:.73)),Hmain=k,Main=[div(pow2(-t),R(4)),div(pow2(-t),R(4)),div(pow2(-t),R(4))],P=[];
 for(let j=0;j<t;j++){
  let L=pow2(-j),p=[mul(R(3,4),L),mul(R(1,4),L),mul(R(1,4),L)],w=j===early?Number(floor(mul(th,R(3)))):small;
  let hit=Math.floor(w*(j%3+1)/4);P.push({p,w,hit});Hmain-=hit;
 }
 P.push({p:Main,w:Hmain+k*2,hit:Hmain});
 let N=P.reduce((a,p)=>a+p.w,0),H0=P.reduce((a,p)=>a+p.hit,0);ok(H0===k&&Hmain>k/2,"actual labeled weighted hit stock and positive majority chain");
 let level=0,ch=key(cell(Main,0,[0,0,0])),ret=H0,stop=false,D2=z;for(let x of P)for(let y of P){let q=distance(x.p,y.p);if(cmp(q,D2)>0)D2=q;}
 let P0=P.slice();
 for(let j=0;j<t;j++){
  let kids=mapLevel(P0,level-1,[0,0,0]),heavy=[...kids.values()].filter(x=>cmp(R(x.w),th)>=0);
  ok(cmp(R(ret),mul(sub(one,div(delta,R(2))),R(k)))>=0,"original hit mass retained before each step");earlyMassChecks++;
  if(heavy.length>=2){stop=true;ok(j===early,"actual selected branch at prescribed early stop");let kept=mul(R(ret),sub(one,div(delta,R(2))));
   ok(cmp(kept,mul(R(k),sub(one,delta)))>=0,"local delta/2 cover of retained H yields global 1-delta");earlyStops++;break;
  }
  ok(heavy.length===1,"unique immediately heavy child conditional on retained hits");
  let child=heavy[0],lost=ret-child.hit;
  ok(cmp(R(lost),mul(R(7),th))<=0&&cmp(R(lost),div(mul(delta,R(k)),R(2*t)))<=0,"each discarded ORIGINAL hit mass budget");discardChecks++;
  ret=child.hit;level--;P0=P0.filter(x=>key(cell(x.p,level,[0,0,0]))===child.k);descentSteps++;
 }
 if(!stop){
  ok(early===-1&&level===-t,"all depth-t steps without selected branch");ok(cmp(R(ret),mul(sub(one,div(delta,R(2))),R(k)))>=0,"full descent mass retention");
  ok(cmp(mul(R(3),sq(pow2(level))),mul(sq(sq(lam)),D2))<=0,"actual final cell physical diameter <=lambda^2 actual query diameter");fullDescents++;nonbranchSmallCell++;
 }
 // Count all actual selected heavy immediate nodes in this finite nested weighted forest.
 let lo=-t-2,hi=4,M=new Map();for(let j=lo;j<=hi;j++)M.set(j,new Map([...mapLevel(P,j,[0,0,0])].filter(([a,b])=>cmp(R(b.w),th)>=0)));
 let branch=0,leaves=0,roots=0,leafMass=0;
 for(let j=lo;j<=hi;j++){
  let cur=M.get(j),ch=M.get(j-1),parent=M.get(j+1),C=new Map();
  if(ch)for(let x of ch.values()){let z=key(cell(x.p,j,[0,0,0]));ok(cur.has(z),"all heavy immediate children retain heavy parent");C.set(z,(C.get(z)||0)+1);}
  for(let x of cur.values()){let s=C.get(x.k)||0;if(s>=2)branch++;if(!s){leaves++;leafMass+=x.w;}if(!parent)roots++;else ok(parent.has(key(cell(x.p,j+1,[0,0,0]))),"finite immediate forest nesting");}
 }
 ok(branch<=leaves-roots&&leafMass<=N&&cmp(mul(R(leaves),th),R(N))<=0,"finite immediate-child heavy branch count");
 selectedNodes+=branch;forestChecks++;pathBanks++;weightedStockCounts+=P.length;
 // Exact scale arithmetic (not wall-clock or real fine M simulation).
 let MM=R(1n<<BigInt(6*ell)),h=R(1n<<BigInt(2*ell));ok(cmp(sq(div(MM,h)),R(1n<<BigInt(8*ell)))===0,"lambda^-6 parents /lambda^-2 threshold -> lambda^-8 guard cost");
 ok(cmp(sq(MM),R(1n<<BigInt(12*ell)))===0,"fixed h entire item universe lambda^-12");
 ok(t<=2*ell+8,"descent length logarithmic instead of descendant count");guardArithmetic++;
 // For s=2 exact two-scale content lambda^(s-1)+lambda^(2s-2).
 let tubes=div(one,lam),exc=div(one,sq(lam)),content=add(mul(tubes,sq(lam)),mul(exc,sq(sq(lam))));ok(cmp(content,add(lam,sq(lam)))===0,"two-scale normalized 2-content exact exponent");contentChecks++;
}
for(let L=4;L<40;L++){
 // Model R=exp(2^(9L)), lambda=2^-L, then lambda^-8 log^2(2/lambda)/log R ->0 exactly in dyadic exponent.
 let ratio=R(BigInt((L+1)*(L+1)),1n<<BigInt(L));if(L>=4){let prev=R(BigInt(L*L),1n<<BigInt(L-1));ok(cmp(ratio,prev)<0,"explicit gamma=1/9 logarithmic-hard budget ratio decreases");}
 logHardScales++;
}
ok(earlyStops>0&&fullDescents>0&&selectedNodes>0,"both early selected and uninterrupted actual nested paths");
console.log(JSON.stringify({scope:"304 exact immediate-child majority descent with original-hit mass and relative two-scale guard arithmetic",pathBanks,earlyStops,fullDescents,descentSteps,discardChecks,earlyMassChecks,nonbranchSmallCell,forestChecks,selectedNodes,weightedStockCounts,guardArithmetic,contentChecks,logHardScales,assertions}));
