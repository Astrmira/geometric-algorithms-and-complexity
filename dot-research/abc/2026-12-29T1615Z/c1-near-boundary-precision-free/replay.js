"use strict";
function ck(v,m){if(!v)throw Error(m)}
let E=704,D=1n<<BigInt(E),D2=D*D;
function dy(e,m=1n){return m*(1n<<BigInt(E-e))}
function divfloor(a,b){let q=a/b,r=a%b;return r<0n?q-1n:q}
function clog2(x){let n=x.toString(2).length-1;return x===(1n<<BigInt(n))?n:n+1}
function Hfloor(x){return E-clog2(x)}
function cmpH4(x,k){ // x^4 <= 2^(-k)
 let a=x*x;a*=a;let e=4*E-k;return e>=0?a<=(1n<<BigInt(e)):false;
}
function Hcell(x){let k=4*Hfloor(x);while(cmpH4(x,k+1))k++;return k}
function cell(y,d,g){let sg=g===0?0n:d%2===0?1n:-1n;if(d>=0)return divfloor(3n*y*(1n<<BigInt(d))-sg*D,3n*D);let Z=D*(1n<<BigInt(-d));return divfloor(3n*y-sg*Z,3n*Z)}
function upperBelow(c,d,g,y){let sg=g===0?0n:d%2===0?1n:-1n;let a=3n*(c+1n)+sg;if(d>=0)return a*D<3n*y*(1n<<BigInt(d));return a*D*(1n<<BigInt(-d))<3n*y}
let roots=[0n,dy(9,3n),dy(180),dy(500),dy(3)-dy(25),dy(2)-dy(120),dy(15)+dy(42)];
let Elist=[5,6,7,8,9,10,13,16,22,31,49,80,130,181,260,350,501,610],P=[];
for(let j=0;j<roots.length;j++)for(let ell of [-2,-1])for(let e of Elist)for(let k=0;k<2;k++){
 let x=dy(e+5,31n-BigInt(3*k)),z=x/(1n<<BigInt(1-ell)),y=roots[j]+z;
 P.push({x,y,kind:'near',base:j});
}
for(let j=0;j<roots.length;j++)for(let k=0;k<10;k++)P.push({x:dy(8+k),y:roots[j],kind:'anchor',base:j});
// A root with no coincident stock label and a heavy outer population: force a
// genuine large population loss, not just the zero-root-cell convention.
let special=dy(7,5n)+dy(35);roots.push(special);
for(let k=0;k<48;k++)P.push({x:dy(10,BigInt(48-k)),y:special+dy(12,BigInt(48-k)),kind:'large-loss',base:7});
P.push({x:0n,y:0n,kind:'sample-origin',base:-1});
P=P.map((p,id)=>({...p,id,h:p.x>0n?Hfloor(p.x):null,hc:p.x>0n?Hcell(p.x):null}));
let counts=[new Map(),new Map()],M=P.length,dmin=-8,dmax=E+32;
for(let g of [0,1])for(let d=dmin;d<=dmax;d++){let a=new Map();for(let p of P){let k=cell(p.y,d,g).toString();a.set(k,(a.get(k)||0)+1)}counts[g].set(d,a)}
function pop(g,d,y){return counts[g].get(d)?.get(cell(y,d,g).toString())||0}
function power(Q,p){let x=p.x,y=p.y,s=Q.s,An=Q.An,Ad=Q.Ad;
 let gn=2n*An*x*D-x*x*Ad,gd=Ad*D2,hd=(D2+y*y)*(D2+s*s),hn=4n*D*(y*(D2+s*s)-s*(D2+y*y));
 return {gn,gd,hn,hd,sign:hn*gd-gn*hd};
}
function literal(Q,p){let x=p.x,y=p.y,s=Q.s,An=Q.An,Ad=Q.Ad;
 let aN=(x*Ad-An*D)**2n,aD=D2*Ad*Ad,
  bN=(D2-y*y)**2n+(2n*D*y+D2+y*y)**2n,bD=(D2+y*y)**2n,
  rN=(An*An+2n*Ad*Ad)*(D2+s*s)+4n*D*s*Ad*Ad,rD=Ad*Ad*(D2+s*s);
 return aN*bD*rD+bN*aD*rD-rN*aD*bD}
function domain(Q,p){return p.x<=Q.v&&p.y>=Q.c&&p.y<=Q.d}
function trace(Q,p){return domain(Q,p)&&power(Q,p).sign<0n}
let C={labels:M,queries:0,physicalPowers:0,literalPowers:0,nearMarks:0,highMarks:0,lowMarks:0,zeroFineHigh:0,nonzeroFineHigh:0,shiftedMarks:0,rootPathChecks:0,siteLossChecks:0,candidateEll:0,nodeBelow:0,nodeMembership:0,windowCutChecks:0,windowPairChecks:0,commonPathPairs:0,commonPathDomains:0,privateMarks:0,privateOutsideX:0,privateOutsideY:0,nonrootPrivate:0,multiNodePairs:0};
C.siteFullLossBudget=0;C.maxSiteLossLevels=0;C.fullHighBudget=0;for(let p of P)for(let g of [0,1]){let hits=0;for(let j=dmin+3;j<=dmax-3;j++){let a=pop(g,j-3,p.y),b=pop(g,j+3,p.y);if(a>0&&b*4<=a*3)hits++;}ck(hits<=6*Math.ceil(Math.log(M)/(-Math.log(0.75))),'all site loss scales telescope');C.siteFullLossBudget++;C.maxSiteLossLevels=Math.max(C.maxSiteLossLevels,hits);}
let Qs=[];
for(let s0 of roots)for(let sh of [0n,dy(40)])for(let ell of [-2,-1])for(let v of [dy(3),dy(4),dy(14),dy(100)]){
 let s=s0+sh,An=2n*(D2-s*s),Ad=D2*(1n<<BigInt(-ell)),c=s===0n?0n:s/2n,d=s+(v===dy(3)?dy(13):v===dy(4)?dy(7):v===dy(14)?dy(35):dy(80));
 let Q={s,An,Ad,ell,v,c,d,marks:[[],[]],high:[[],[]]};ck(v*Ad<=An*D,'v in decreasing branch');C.queries++;
 for(let p of P){let z=p.y-s,Z=power(Q,p);C.physicalPowers++;if((p.id+Qs.length)%17===0){ck((literal(Q,p)<0n)===(Z.sign<0n),'independent cylinder literal sign');C.literalPowers++}
  if(!domain(Q,p)||p.x===0n||4n*p.x>3n*v||z<=0n||Z.sign>=0n||32n*Z.hn*Z.gd<Z.gn*Z.hd)continue;
  ck(p.x*Q.Ad<=2n*Q.An*D&&s*z<=D2-s*s,'actual dominant first-degree coefficients');
  let a=p.x,b=z*(1n<<BigInt(-ell));ck(64n*b>=a&&b<=64n*a,'near literal dominant width');C.nearMarks++;
  let j=Hfloor(z),g=cell(s,j-3,0)===cell(p.y,j-3,0)?0:1;ck(cell(s,j-3,g)===cell(p.y,j-3,g),'two grids contain segment');ck(cell(s,j+3,g)!==cell(p.y,j+3,g),'fine cells separate');if(g===1)C.shiftedMarks++;
  let coarse=pop(g,j-3,s),fine=pop(g,j+3,s),py=pop(g,j+3,p.y),K=2;ck(coarse>0&&py>0,'nonempty coarse and mark fine');
  if((fine<<K)<coarse){
   Q.high[g].push({p,j});C.highMarks++;if(fine===0)C.zeroFineHigh++;else C.nonzeroFineHigh++;
   for(let p2 of P)if(p2.hc===p.hc){ck(p2.x<=Q.v,'fine horizontal window fully inside actual X cutoff');C.windowCutChecks++}
  }else{
   C.lowMarks++;ck((py<<K)<=((1<<K)-1)*coarse,'site loses specified fraction');C.siteLossChecks++;
   // |j-(Hstar-xi)| <= width constant. Use floors, difference <=8.
   ck(Math.abs(j-(p.h-Q.ell))<=8,'candidate ell in fixed finite interval');C.candidateEll++;
   let dep=p.h-Q.ell+16,rootCell=cell(s,dep,g);ck(upperBelow(rootCell,dep,g,p.y),'assigned root cell strictly below mark');C.nodeBelow++;
   let dist=cell(p.y,dep,g)-rootCell;ck(dist>0n&&dist<=(1n<<24n),'constant candidate cells');C.nodeMembership++;
   Q.marks[g].push({p,dep,rootCell,j})
  }
 }
 for(let g of [0,1]){
  let js=new Set(Q.high[g].map(z=>z.j)),full=0;for(let k=dmin+3;k<=dmax-3;k++){let a=pop(g,k-3,s),b=pop(g,k+3,s);if(a>0&&4*b<a)full++;}ck(full<=6*(1+Math.ceil(Math.log2(M)/2)),'all root high scales telescope including zero tail');C.fullHighBudget++;
  ck(js.size<=6*(1+Math.ceil(Math.log2(M)/2)),'query high-loss path budget');C.rootPathChecks++;
 }
 Qs.push(Q);
}
function sw(A){let n=0;for(let i=1;i<A.length;i++)n+=A[i].t!==A[i-1].t;return n}
let maxSw=0,maxPairNodes=0,maxHighSw=0;
for(let i=0;i<Qs.length;i++)for(let j=i+1;j<Qs.length;j++){
 let a=Qs[i],b=Qs[j];if(a.ell!==b.ell)continue;
 for(let g of [0,1]){
  let M=[];for(let [u,v,t] of [[a,b,0],[b,a,1]])for(let z of u.marks[g]){
   if(cell(v.s,z.dep,g)!==z.rootCell)continue;C.commonPathDomains++;ck(z.p.y>v.s&&z.p.y>=v.c,'other root cell below mark; actual lower angular cutoff valid');ck(z.dep===z.p.h-u.ell+16,'node depth from fixed H floor');
   if(!trace(v,z.p)){M.push({...z,t});C.privateMarks++;if(z.p.x>v.v)C.privateOutsideX++;if(z.p.y>v.d)C.privateOutsideY++}
  }
  if(!M.length)continue;C.commonPathPairs++;
  M.sort((a,b)=>a.dep-b.dep||(a.p.x>b.p.x?-1:a.p.x<b.p.x?1:0)||a.p.id-b.p.id);
  for(let k=1;k<M.length;k++)ck(M[k-1].p.x>=M[k].p.x,'shared path H order global decreasing X');
  let s1=sw(M);ck(s1<=5,'physical clipped shared path alternations');maxSw=Math.max(maxSw,s1);
  let nodes=new Set(M.map(z=>z.dep)).size;maxPairNodes=Math.max(maxPairNodes,nodes);if(nodes>1){C.multiNodePairs++;C.nonrootPrivate+=M.length}
 }
 // High windows in common fixed horizontal group: suffix in X and actual
 // angular cutoff. Sort by Y; compare to other's clipped original trace.
 let keys=new Set(a.high.flat().map(z=>z.p.hc));
 for(let hc of keys){
  let A=a.high.flat().filter(z=>z.p.hc===hc),B=b.high.flat().filter(z=>z.p.hc===hc);if(!B.length)continue;let W=[];
  for(let [u,v,t] of [[A,b,0],[B,a,1]])for(let z of u)if(!trace(v,z.p))W.push({...z,t});
  W.sort((a,b)=>a.p.y<b.p.y?-1:a.p.y>b.p.y?1:a.p.id-b.p.id);let ns=sw(W);ck(ns<=5,'actual high-window suffix private alternation');C.windowPairChecks++;maxHighSw=Math.max(maxHighSw,ns)
 }
}
ck(C.highMarks>0&&C.lowMarks>0&&C.shiftedMarks>0&&C.commonPathPairs>0&&C.privateMarks>0&&C.multiNodePairs>0&&C.privateOutsideX>0&&C.privateOutsideY>0,'nonvacuous actual controls');
let a0=dy(9,30n),a1=dy(9,31n),vc=(a0+a1)/2n;ck(a0<=vc&&vc<a1&&Hcell(a0)===Hcell(a1)&&4n*a0>3n*vc,'without fixed corner trim a cut-crossing cell really exists');C.untrimmedCounterControl=1;
let result={checks:C,summary:{dyadicExponent:E,roots:roots.length,maxSw,maxHighSw,maxPairNodes}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;