"use strict";
// Exact integer directional/scale upper integration (run with Node).
const Q=1000000000n,R=8192n,M=512n,G=2048n,bn=11n,bd=6n,S=10n**16n;
const ceil=(a,b)=>(a+b-1n)/b,f=x=>x>0n?x*x:0n,chk=(x,t)=>{if(!x)throw Error(t)};
chk(3n*577350n**2n < 10n**12n && 3n*577351n**2n > 10n**12n,"sqrt inverse brackets");
const nn=2679491n,dd=10000000n,td=M*dd;
chk((2n*dd-nn)**2n>3n*dd**2n,"truncated endpoint");
const cells=[];
for(let j=0n;j<M;j++){
 const u=j*nn,v=u+nn;
 const X=ceil(Q*(td*td-u*u),td*td+u*u);
 const Yu=ceil(Q*577351n*2n*v*td,1000000n*(td*td+v*v));
 const Yl=Q*577350n*2n*u*td/(1000000n*(td*td+u*u));
 const mass=Q*12n*nn*113n*td/(355n*(td*td+v*v));
 cells.push([X+Yu,X-Yl,2n*Yu,mass]);
}
const table=[];
for(let h=0n;h<=R;h++){
 let areaMass=0n;
 for(const [pa,pb,pc,w] of cells){
  let a=Q-ceil(h*pa,R),b=Q-ceil(h*pb,R),c=Q-ceil(h*pc,R);
  if(a<=0n||b<=0n||c<=0n)continue;
  const val=4n*a*b-f(a+b-c)+f(a-b-c)+f(b-a-c);
  chk(val>=0n && val<=3n*Q*Q,"area");
  areaMass+=w*val;
 }
 const miss=Q-areaMass/(3n*Q*Q); // upper bound in Q units
 const disc=ceil(2n*h*Q,10000n*R); // 4096 equally spaced hex orientations, Lipschitz error <=0.0002 r
 table.push(miss+disc>Q?Q:miss+disc);
}
for(let h=1;h<table.length;h++)chk(table[h]>=table[h-1],"monotone bound");
const sm=Number(ceil(R*bd**4n,bn**4n));chk(table[sm]*4n<Q,"small tail");
let sum=0n;
for(let i=0n;i<G;i++){
 const tN=bd*G+i*(bn-bd),tD=bd*G;
 let value=S,w=ceil((bn-bd)*S,bd);
 for(let j=0n;j<25n;j++){
  const h=Number(ceil(R*tD*bd**j,tN*bn**j));
  const term=ceil(w*table[h],Q);value+=term;
  w=ceil(term*bn,bd);
 }
 // k>=26, using q<=1/4 from i>=4 => 26-4=22 small factors for first omitted term.
 const tail=ceil(S*(bn-bd)*bn**25n*4n,bd**25n*(4n*bd-bn)*4n**22n);sum+=value+tail;
}
const integralUpper=ceil(sum*(bn-bd),bd*G);
let logLower=0n;for(let e=1n;e<=11n;e+=2n)logLower+=S*2n*(bn-bd)**e/(e*(bn+bd)**e);
const expect=ceil(integralUpper*S,logLower);
const coeff=4n*S+ceil(4n*bn*expect,bn-bd);
const phase=100016n;chk(phase**4096n * bd > bn*100000n**4096n,"4096-phase inflation");
const det=ceil(100001n*(4n*S+ceil(4n*bn*expect*phase,(bn-bd)*100000n)+S/100000n),100000n);
chk(coeff*1000n<40979n*S && det*1000n<40986n*S,'advertised strict bounds');
const fmt=v=>Number(v)/Number(S);
console.log(JSON.stringify({radial:Number(R),directional:Number(M),phaseIntegrationIntervals:Number(G),constructivePhases:4096,orientations:4096,discreteExistenceCoefficUpper:fmt(coeff),expectDiameterUpper:fmt(expect),phaseRoundedConstructUpper:fmt(det),integralUpper:fmt(integralUpper),logLower:fmt(logLower),gridMissAtTailBound:Number(table[sm])/Number(Q)},null,2));