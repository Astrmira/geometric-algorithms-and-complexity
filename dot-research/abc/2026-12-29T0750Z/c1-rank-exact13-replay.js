"use strict";
const fixtures=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sub=(a,b)=>a.map((v,i)=>v-b[i]),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sg=x=>x<0n?-1:x>0n?1:0;
function circ(P,a,b,c,d){const p=P[a],u=sub(P[b],p),v=sub(P[c],p),w=sub(P[d],p),C=[cr(v,w),cr(w,u),cr(u,v)],D=dot(u,C[0]),e=[b,c,d].map(j=>dot(P[j],P[j])-dot(p,p));if(!D)throw "coplanar quadruple";
 let h=[0,1,2].map(j=>dot(e,C.map(v=>v[j])));return {D,h,p};}
function side(q,s){return sg(s.D)*sg((dot(q,q)-dot(s.p,s.p))*s.D-dot(sub(q,s.p),s.h));}
function compare(P,Q){let n=P.length,det=0,sides=0,zero=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  let p=circ(P,a,b,c,d),q=circ(Q,a,b,c,d);det++;
  if(sg(p.D)!==sg(q.D))throw "affine sign changed";
  for(let j=0;j<n;j++)if(j!==a&&j!==b&&j!==c&&j!==d){let u=side(P[j],p),v=side(Q[j],q);if(!u||u!==v)throw "power sign changed";sides++;}
 }
 return {supports:det,offSupportSides:sides,allVertexOrthantsUnchanged:16*det};
}

const data=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]],"opt4":[3434590],"opt8":[12810,16907,2100304,6324356]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]],"opt4":[4805323,5853771],"opt8":[1393,1396,4700,5209,5212,5457,5460,7104,9521,9524,17776,21034,21048,21080,21560,25392,25904,53800,66649,66897,67627,67875,68177,68512,82488,83000,99409,100897,101024,131629,131756,132141,132185,132201,132268,132297,132433,132449,132545,133163,133673,133800,134185,134312,135756,136265,136513,140329,140577,140833,141857,141984,148009,148024,148136,148521,148536,148648,164945,164961,165057,168516,169025,173089,197705,197953,199201,199233,199328,205889,230465,262748,263257,263260,263505,263508,279128,279640,279888,336390,344600,394284,394313,394316,394561,394564,395785,396297,396300,401926,402945,402948,403969,410121,410122,410136,410248,411144,418306,419328,426564,427073,427076,434692,524660,524784,529344,532788,532912,589867,590115,623137,655403,655913,656425,664097,664193,664224,668161,688169,688209,688225,688321,692289,696353,729601,753697,753729,787032,787280,787544,787792,852504,853016,860688,917515,918025,918040,918152,918537,918540,918552,918664,926209,926224,926336,950281,950337,1050992,1059120,1116449,1116576,1181737,1181864,1378592,1378824,1378880,1387008,1393160,1443880,1444128,1444360,1452544,1458696,1638689,1703977,1900832,1901064,1909248,1966090,1966120,1966344,1966368,1966600,1967112,1974784,1998856,1998912,2097724,2097756,2098236,2098265,2098513,2099737,2114104,2114616,2130516,2229321,2229569,2230793,2238977,2262081,2376216,2621748,2621872,2621977,2752523,2753033,2753281,2753545,2761217,2785289,2785313,2785345,2884120,2884632,3148080,3213600,3278888,3279136,4195417,4195665,4195777,4195780,4196395,4196643,4197280,4197312,4197792,4199745,4199748,4203555,4205073,4211256,4211768,4227780,4228177,4228193,4228289,4228292,4229824,4231748,4232257,4232260,4236321,4244160,4248128,4262560,4262592,4293697,4326473,4326721,4328001,4328128,4334625,4334628,4334657,4336129,4336641,4359233,4465158,4473354,4473368,4481538,4490305,4718635,4718883,4719552,4720064,4726819,4726946,4727313,4751441,4751553,4751556,4751568,4751584,4752064,4752576,4755521,4759569,4759681,4759712,4763649,4858369,4858881,4882497,4890625,4980747,4980874,4981272,4981784,4989456,5245217,5245344,5507360,5507840,5573120,5767457,5767616,5800128,6029322,6029336,6029576,6029600,6029632,6031616,6037760,6062088,6062144,6070272,6094856,6160392,6325313,6326785,6815755,6816003,6848672,7342368,7864577,7864640,7880960,7897152,8126720,8455249,8470578,8471088,8471600,8520785,8520801,8520897,8520928,8524356,8524865,8528929,8529025,8529056,8532993,8586305,8587267,8587777,8588289,8594433,8601603,8602113,8602625,8634369,8716806,8716820,8717332,8733200,8733712,8782860,8782881,8782884,8782913,8782916,8791041,8791044,8848388,9241104,9241616,9635841,9765380,9765440,9767424,9781760,9830976,9831488,9832456,9846792,9897984,10289664,10354696,10420224,10518580,10616839,10617349,10617861,10617889,10617921,10618883,10619393,10619905,10626049,10633219,10633729,10634241,10649605,10665985,10880001,10880004,11141123,11141633,11142145,11173889,12582951,12583078,12583110,12584017,12584995,12585122,12587078,12589059,12592145,12599331,12599346,12599458,12599856,12600368,12603395,12615844,12615876,12636161,12650499,12664835,12715073,12723201,12845063,12845078,12845190,12845574,12845588,12846086,12846100,12847107,12849158,12861443,12861954,12861968,12862480,12877844,12877956,12976134,12977156,13107235,13369347,13369474,13369872,13370384,13632192,13632704,13893638,13895682,13895936,13910018,13910272,13926404,13928448,13942784,14417922,14418176,14450688,14680071,14682115,14696451,15204355]}],E=[1n,128n,16384n],pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function support(P){let n=P.length,out=[],grad=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 let sup=[a,b,c,d],S=circ(P,a,b,c,d),B=sup.reduce((a,j)=>a|(1<<j),0),I=0,pos=0;for(let i=0;i<n;i++){if(B&(1<<i)){let g=sg(S.D)*sg(2n*S.D*dot(P[i],E)-dot(S.h,E));if(!g)throw "tangent denominator";if(g>0)pos|=1<<i;grad++;}else{let g=side(P[i],S);if(!g)throw "cospherical";if(g<0)I|=1<<i;}}
 out.push({sup,B,I,pos});
}
return {out,grad};}
function certificate(V,S,k){
 let C=V.filter(v=>!(v.I&S)&&pop(v.I)+pop(v.B&~S)===k-1&&pop(v.B&S)>=2).map(v=>{let L=[];for(let m=v.B&S;m;m&=m-1){let i=31-Math.clz32(m&-m);L.push(2*i+((v.pos&(1<<i))?0:1));}return {...v,L};});
 let n=48,G=Array.from({length:n},()=>[]);
 for(let j=0;j<C.length;j++)for(let a of C[j].L)for(let b of C[j].L)if(a!==b)G[a].push([b^1,j]);
 function path(a,b){let Q=[a],p=new Map([[a,null]]);for(let j=0;j<Q.length;j++){let x=Q[j];if(x===b){let P=[];for(let y=b;p.get(y);){let [q,i]=p.get(y);P.push({from:q,to:y,support:C[i].sup,interior:C[i].I,literals:C[i].L});y=q;}return P.reverse();}for(let [y,i] of G[x])if(!p.has(y)){p.set(y,[x,i]);Q.push(y);}}return null;}
 let forced=[];for(let i=0;i<24;i++)if(path(2*i,2*i+1)&&path(2*i+1,2*i))forced.push(i);
 let bad=C.find(v=>v.L.filter(a=>forced.includes(a>>1)).length>=3);
 if(!bad)throw "certificate no contradiction";
 let proofs=bad.L.filter(a=>forced.includes(a>>1)).slice(0,3).map(a=>({literal:a,forward:path(a,a^1),back:path(a^1,a)}));
 // Independent validation of each implication path, without trusting BFS labels.
 for(let pr of proofs)for(let [f,t,path0] of [[pr.literal,pr.literal^1,pr.forward],[pr.literal^1,pr.literal,pr.back]]){
  let a=f;for(let step of path0){let ss=step.support.reduce((v,i)=>v|(1<<i),0),v=V.find(v=>v.B===ss),b=step.to^1;
   if(!v||v.I&S||pop(v.I)+pop(v.B&~S)!==k-1||step.from!==a||step.from===b)throw "not old capacity support";
   for(let literal of [a,b]){let i=literal>>1;if(!(S&v.B&(1<<i))||Number(!(v.pos&(1<<i)))!==(literal&1))throw "invalid directed literal";}
   a=step.to;
  }
  if(a!==t)throw "path end incorrect";
 }
 return {S,k,capacitySupports:C.length,forcedHalfSites:forced,bad,threePaths:proofs};
}
function verts(P){
 const n=P.length,out=[],seen=new Set;
 function vertex(s){let I=0,B=0,pos=0,tan=0;
 for(let i=0;i<n;i++){let w=side(P[i],s);if(w<0)I|=1<<i;else if(!w){B|=1<<i;let g=sg(s.D)*sg(2n*s.D*dot(P[i],E)-dot(s.h,E));if(g>0)pos|=1<<i;else if(!g)tan|=1<<i;}}
 if(pop(B)>4||pop(B)<3||pop(tan)>1)throw "not finite GP";
 let key=[I,B,pos,tan].join(",");if(!seen.has(key)){seen.add(key);out.push({I,B,pos,tan});}}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
   for(let d=c+1;d<n;d++)vertex(circ(P,a,b,c,d));
   let p=P[a],u=sub(P[b],p),v=sub(P[c],p),w=E,C=[cr(v,w),cr(w,u),cr(u,v)],D=dot(u,C[0]),g=[dot(P[b],P[b])-dot(p,p),dot(P[c],P[c])-dot(p,p)];if(!D)throw "non-generic line direction";
   for(let j=0;j<n;j++){let q=[...g,2n*dot(P[j],E)],h=[0,1,2].map(k=>dot(q,C.map(x=>x[k])));vertex({D,h,p});}
 }
 return out;
}

function replay(){
 let f=data[1],P=f.points.map(v=>v.map(BigInt)),V=verts(P),F=support(P);
 const low={k:4,S:6101582,D:2,X:1048644,H:858632},high={k:8,S:1378880,D:0,X:1048640,H:330240};
 // X = rank 1, H = rank 1/2, all other singly selected ranks 0.
 function maskRank(t,i){let B=1<<i;if(!(t.S&B))return [];if(t.D&B)return [0,2];if(t.X&B)return [2];if(t.H&B)return [1];return [0];}
 let pairChecks=[];
 for(let i=0;i<24;i++){let l=maskRank(low,i),h=maskRank(high,i);if(h.some(r=>!l.includes(r)))throw "not a literal nested pair";if(l.length||h.length)pairChecks.push({label:i,low:l,high:h});}
 if(pairChecks.reduce((s,a)=>s+a.low.length,0)!==13||pairChecks.reduce((s,a)=>s+a.high.length,0)!==6)throw "wrong cost";
 let records=[];
 for(let t of [low,high]){
 let counts={all:0,m0:0,m1:0,m2:0,m3:0,threeSite:0,fourSite:0,tangentDouble:0,tangentSingle:0,tight:0},min=null,tightExample=null;
 for(let v of V){if(v.I&t.S)continue;let m=pop(v.I)+pop(v.B&~t.S),lim=t.k-m;if(lim<1)throw "not an old valid net";
 let A=v.B&t.S&~t.D,p=A&v.pos,tan=A&v.tan,n=A&~(p|tan);
 let P2=2*pop(p&t.X)+pop(p&t.H)+2*pop(n&~(t.X|t.H))+pop(n&t.H)+2*pop(tan&~t.H)+pop(tan&t.H)+2*pop(v.B&v.tan&t.D);
 let slack=2*lim-P2;if(slack<0)throw "rank support certificate violated";
 counts.all++;counts["m"+m]=(counts["m"+m]||0)+1;if(pop(v.B)===3)counts.threeSite++;else counts.fourSite++;
 if(v.B&v.tan&t.D)counts.tangentDouble++;if(tan)counts.tangentSingle++;
 if(slack===0){counts.tight++;if(!tightExample)tightExample={...v,m,P2,lim};}
 if(min===null||slack<min)min=slack;
 }
 records.push({configuration:t,counts,minimumDoubleScaledSlack:min,tightExample});
 }
 // Validate exact small expanded representative tolerance/nesting in sample
 // of large multiplicities, without exhaustive reconstruction of giant nets.
 let cloudControls=[],den=1n<<256n;
 for(let ell of [65,129,257]){
 const T=BigInt(ell-1),D=den*T,Q=P.map(p=>p.map(x=>x*D));
 const pts=P.map(p=>Array.from({length:ell},(_,j)=>p.map((a,i)=>a*D+(2n*BigInt(j)-T)*E[i])));
 let chosen=pts.map((q,i)=>q[(13*i+ell)%ell]);let signs=compare(P,chosen);
 let intervals=pts.map(q=>[dot(q[0],E),dot(q[ell-1],E)]).sort((x,y)=>x[0]<y[0]?-1:1);
 for(let i=1;i<intervals.length;i++)if(intervals[i-1][1]>=intervals[i][0])throw "overlap projection";
 let selectedLow=new Set,selectedHigh=new Set;
 for(let a of pairChecks){for(let r of a.low)selectedLow.add(a.label+":"+Number(T*BigInt(r)/2n));for(let r of a.high)selectedHigh.add(a.label+":"+Number(T*BigInt(r)/2n));}
 if(selectedHigh.size!==6||selectedLow.size!==13||[...selectedHigh].some(x=>!selectedLow.has(x)))throw "not nested";
 for(let q of pts)for(let p of q)if(p.length!==3)throw "wrong dimension";
 cloudControls.push({ell,sites:24*ell,selectedLow:[...selectedLow],selectedHigh:[...selectedHigh],completeRepresentativeSigns:signs,distinctProjectionIntervals:24});
 }
 // Coefficient arithmetic for compact slack LP.
 const coeffBound=1n<<21n,detBound=720n*coeffBound**6n,maxProjSlackNumerator=2n*dot(E,E);
 if(detBound>=1n<<136n||maxProjSlackNumerator*(1n<<136n)>=1n<<256n)throw "insufficient explicit tolerance";
 return {seed:12,refinedVertexPatterns:V.length,derivativesChecked:F.grad,configurations:records,rankPair:pairChecks,controls:cloudControls,LPdeterminantBound:detBound.toString(),projectionSlackNumerator:maxProjSlackNumerator.toString()};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
