'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}


const sq=x=>mul(x,x),cube=x=>mul(sq(x),x),p4=x=>sq(sq(x)),p5=x=>mul(p4(x),x);
function sinUp(d){let x=mul(Q(d,180),Q(22,7));return add(sub(x,div(cube(x),Q(6))),div(p5(x),Q(120)));}
function sinLo(d){let x=mul(Q(d,180),Q(3));return sub(x,div(cube(x),Q(6)));}
function scalarCertificate(){
 let bLo=Q(23,10),bHi=Q(47,20),ALo=sub(bLo,ONE),AHi=sub(bHi,ONE),cert=[];
 function gt(name,a,b){assert(cmp(a,b)>0,name);cert.push({name,lhs:a.join('/'),rhs:b.join('/')});}
 const pol=x=>add(sub(cube(x),mul(Q(3),x)),ONE);
 const rLo=Q(1532088886237n,1000000000000n),rHi=Q(1532088886238n,1000000000000n);
 gt('rho root positive upper',pol(rHi),Z);gt('rho root negative lower',Z,pol(rLo));gt('beta lower bound',sq(rLo),bLo);gt('beta upper bound',bHi,sq(rHi));
 gt('Umax <1',ONE,mul(HALF,sub(bHi,div(ONE,bHi))));
 gt('rho0-1 <27/50',sq(Q(77,50)),bHi);
 gt('small-s cross angle<60',Q(3,4),mul(bHi,sq(Q(27,50))));
 const gammaLower=s=>div(sub(ONE,mul(AHi,sq(s))),mul(Q(2),s)),
       GcrossLower=s=>sub(ONE,mul(HALF,mul(bHi,sq(s)))),
       phiCosUpper=s=>div(sub(AHi,sq(s)),mul(Q(2),s));
 gt('small-s gamma angle<60',gammaLower(Q(27,50)),HALF);
 gt('t>2/3',div(Q(5,4),bHi),Q(4,9));
 // c_Gamma <= (t^2+17/40)/(2t) on t in [2/3,1], a convex function.
 for(let t of [Q(2,3),ONE])gt('Gamma cosine upper <3/4',Q(3,4),div(add(sq(t),Q(17,40)),mul(Q(2),t)));
 gt('Gamma cosine lower >-3/4',div(sub(Q(4,9),Q(27,20)),Q(4,3)),Q(-3,4));
 gt('beta^3<14 sufficient t derivative',Q(14),cube(bHi));
 // Sequential interval angle proof. Upper sine polynomial uses x<1
 // with pi<22/7, lower uses pi>3 and alternating Taylor.
 gt('gamma(.6)<65 degrees',gammaLower(Q(3,5)),sinUp(25));
 gt('G(.6)<55 degrees',GcrossLower(Q(3,5)),sinUp(35));
 gt('phi(.6)>30 degrees',Q(3,4),sq(phiCosUpper(Q(3,5))));
 gt('gamma(.7)<80 degrees',gammaLower(Q(7,10)),sinUp(10));
 gt('G(.7)<70 degrees',GcrossLower(Q(7,10)),sinUp(20));
 gt('phi(.7)>50 degrees',sub(ONE,sq(Q(31,40))),sq(phiCosUpper(Q(7,10))));
 gt('gamma(.8)<90 degrees',gammaLower(Q(4,5)),Z);
 gt('G(.8)<80 degrees',GcrossLower(Q(4,5)),sinUp(10));
 gt('phi(.8)>60 degrees',HALF,phiCosUpper(Q(4,5)));
 gt('gamma(.85)<90 degrees',gammaLower(Q(17,20)),Z);
 gt('G(.85)<85 degrees',GcrossLower(Q(17,20)),sinUp(5));
 gt('phi(.85)>65 degrees',sinLo(25),phiCosUpper(Q(17,20)));
 gt('gamma(.9)<95 degrees',gammaLower(Q(9,10)),mul(Q(-1),sinLo(5)));
 gt('G(.9)<90 degrees',GcrossLower(Q(9,10)),Z);
 gt('phi cos(.9)<=.3',add(Q(3,10),Q(1,1000000)),phiCosUpper(Q(9,10)));
 // Use strict upper 0.301 to keep all later monotonic inequalities robust.
 gt('sin phi(.9)>.95',sub(ONE,sq(Q(301,1000))),sq(Q(19,20)));
 gt('phi derivative bound<G derivative lower',mul(bLo,Q(9,10)),div(bHi,mul(Q(2),mul(Q(81,100),Q(19,20)))));
 return cert;
}
// Cyclotomic exact arithmetic for the boundary lower bank. zeta=e^{i20deg},
// minimal polynomial zeta^6-zeta^3+1. All coordinates and squared distances
// are represented by integral vectors of degree <=5.
const C0=Array(6).fill(0n),C1=[1n,0n,0n,0n,0n,0n],Cz=[0n,1n,0n,0n,0n,0n];
const cadd=(a,b)=>a.map((x,i)=>x+b[i]),csub=(a,b)=>a.map((x,i)=>x-b[i]),ceq=(a,b)=>a.every((x,i)=>x===b[i]);
function cmul(a,b){let p=Array(11).fill(0n);for(let i=0;i<6;i++)for(let j=0;j<6;j++)p[i+j]+=a[i]*b[j];for(let i=10;i>=6;i--){p[i-3]+=p[i];p[i-6]-=p[i];p[i]=0n;}return p.slice(0,6);}
const zp=[C1];for(let i=1;i<=18;i++)zp.push(cmul(zp[i-1],Cz));
assert(ceq(zp[18],C1)&&ceq(cmul(zp[9],Cz),csub(C0,Cz)),'zeta root unity');
function conj(a){return a.reduce((s,x,i)=>cadd(s,zp[(18-i)%18].map(z=>z*x)),C0);}
function cd2(a,b){let d=csub(a,b);return cmul(d,conj(d));}
function boundary(){
 let P=[C0,C1,zp[8]],q1=zp[3],q2=zp[5],qp=zp[13],
 q0a=csub(cadd(C1,zp[8]),zp[3]),q0b=csub(cadd(C1,zp[8]),zp[5]),Qq=[q1,q2,qp,q0a,q0b];
 let beta=cd2(q2,P[1]),kappa=cd2(q0a,C0),dd=Qq.map(q=>P.map(p=>cd2(q,p)));
 const names=d=>ceq(d,C0)?'zero':ceq(d,C1)?'one':ceq(d,beta)?'beta':ceq(d,kappa)?'kappa':null;
 const table=dd.map(a=>a.map(names));assert(table.every(r=>r.every(x=>x!==null)),'literal table exact');
 assert(table.map(r=>r.join(',')).join(';')==='one,one,beta;one,beta,one;one,beta,beta;kappa,beta,one;kappa,one,beta','boundary distance identities');
 // Symbolic distance ratio beta^3-6 beta^2+9 beta-1 =0 follows rho^3-3rho+1.
 // Check directly from the complex coordinate bank.
 let p=csub(cadd(csub(cmul(cmul(beta,beta),beta),cmul(cmul(beta,beta),[6n,0n,0n,0n,0n,0n])),cmul(beta,[9n,0n,0n,0n,0n,0n])),C1);
 assert(ceq(p,C0),'beta algebraic identity');
 // q1/q2 tie with central site, fixed order prefers both endpoints over central.
 let priority=[1,2,0],rank={zero:0,kappa:1,one:2,beta:3},wins=table.map(r=>priority.reduce((w,i)=>rank[r[i]]<rank[r[w]]?i:w,priority[0]));
 assert(wins.join(',')==='1,2,0,0,0','boundary tie winners');
 let branches=[
  [0,0,1,1,2],[0,0,2,0,2],
  [1,1,0,1,2],[1,1,2,1,3],
  [2,0,0,0,2],[2,0,1,0,4]
 ];
 let checks=0;
 for(let [first,anchor,second,i,j] of branches){assert(wins[i]!==wins[j],'different fixed winners');assert(ceq(dd[i][first],dd[anchor][first])&&ceq(dd[j][first],dd[anchor][first]),'same adaptive first exact distance');assert(ceq(dd[i][second],dd[j][second]),'same adaptive second exact distance');checks+=4;}
 return {table,wins,branches,checks,beta:beta.map(String),kappa:kappa.map(String),coordinates:P.concat(Qq).map(a=>a.map(String))};
}

function physicalBanks(){
 const dot=(v,w)=>v.reduce((s,x,i)=>add(s,mul(x,w[i])),Z),scale=(v,s)=>v.map(x=>mul(x,s)),minus=(v,w)=>v.map((x,i)=>sub(x,w[i])),dist=(v,w)=>dot(minus(v,w),minus(v,w));
 const unit=t=>[div(sub(ONE,sq(t)),add(ONE,sq(t))),div(mul(Q(2),t),add(ONE,sq(t)))];
 const dirs=Array.from({length:41},(_,i)=>unit(Q(i-20,4))).concat([[Q(-1),Z]]);
 const radii=[Q(3,5),Q(4,5),ONE,Q(5,4),Q(3,2)],Rlow=Q(1532088886237n,1000000000000n),BLo=sq(Rlow);
 let banks=0,truePairs=0,wholeBankChecks=0,compatibleZero=0,min=Q(1000000);
 function nearest(P,q){let d=P.map((x,i)=>({i,d:dist(x,q)})).sort((a,b)=>cmp(a.d,b.d));return cmp(d[0].d,d[1].d)<0&&cmp(d[0].d,ONE)<=0?d[0].i:-1;}
 const qBank=radii.flatMap(r=>dirs.map(d=>scale(d,r)));
 for(let a of [ONE,Q(11,10),Q(6,5)])for(let b of [a, add(a,Q(1,10))])for(let d of dirs){
  if(cmp(d[0],Z)>=0||cmp(d[1],Z)<=0)continue;
  const P=[[Z,Z],[a,Z],scale(d,b)];
  if(cmp(dist(P[1],P[2]),sq(a))<0)continue;banks++;
  let inner=[],external=[];
  for(let q of qBank){
   if(nearest(P,q)===2){
    const refl=[q[0],mul(Q(-1),q[1])],w=nearest(P,refl);
    if(w===0)inner.push([q,refl]);
   }
   if(nearest(P,q)===1)external.push(q);
  }
  for(let [q,qp] of inner)for(let qa of external){let vals=[];
   for(let p of P){let ds=[q,qp,qa].map(z=>dist(z,p)).sort(cmp);if(eq(ds[0],Z)){vals.push(Q(1000000));compatibleZero++;}else vals.push(div(ds[2],ds[0]));}
   const V=vals.reduce((a,b)=>cmp(a,b)>=0?a:b,Z);assert(cmp(V,BLo)>0,'literal possible-winner mirror cannot share report below threshold');if(cmp(V,min)<0)min=V;
   assert(eq(dist(q,P[0]),dist(qp,P[0]))&&eq(dist(q,P[1]),dist(qp,P[1])),'literal exact mirror');wholeBankChecks+=3;truePairs++;
  }
 }
 return {banks,truePairs,wholeBankChecks,zeroDistances:compatibleZero,minimumSquaredRatio:min.join('/')};
}
function run(){let cert=scalarCertificate(),b=boundary(),p=physicalBanks();return {cert,boundary:b,physical:p,stats:{exactScalarInequalities:cert.length,cyclotomicDistanceIdentities:15,cyclotomicAdaptiveChecks:b.checks,possibleWinnerBanks:p.banks,physicalMirrorWitnessTriples:p.truePairs,physicalChecks:p.wholeBankChecks}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));