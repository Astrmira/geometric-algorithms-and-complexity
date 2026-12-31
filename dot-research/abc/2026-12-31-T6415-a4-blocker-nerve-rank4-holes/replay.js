function audit(Praw,K=[2,3,4,5]){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,sg=x=>x<0n?-1:x>0n?1:0,pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),det=(i,j,k,l)=>-xy(j,k,l)*P[i][2]+xy(i,k,l)*P[j][2]-xy(i,j,l)*P[k][2]+xy(i,j,k)*P[l][2];
 let M=Array.from({length:n+1},()=>new Set()),V=Array.from({length:n+1},()=>[]),E=Array.from({length:n+1},()=>[]),signChecks=0,lineChecks=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let d=xy(i,j,k),L=0;if(!d)throw Error("collinear");for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let x=det(i,j,k,l);if(!x)throw Error("coplanar");if(sg(x)*sg(d)<0)L|=1<<l;signChecks++}
  let p=pop(L);V[p].push(L);for(let s=0;s<8;s++){let m=L|((s&1)<<i)|(((s>>1)&1)<<j)|(((s>>2)&1)<<k);M[pop(m)].add(m)}
 }
 const R=(a,b)=>b<0n?[-a,-b]:[a,b],cp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let d=P[j].map((x,k)=>x-P[i][k]),D=d[0]**2n+d[1]**2n,events=[],L=0;
 for(let k=0;k<n;k++)if(k!==i&&k!==j){let u=P[k].map((x,l)=>x-P[i][l]),a=u[2]*D-d[2]*(d[0]*u[0]+d[1]*u[1]),b=D*(d[1]*u[0]-d[0]*u[1]);lineChecks++;if(!b){if(!a)throw Error("permanent tie");if(a<0n)L|=1<<k}else {events.push({t:R(-a,b),k,b});if(b>0n)L|=1<<k}}
 events.sort((a,b)=>cp(a.t,b.t));function add(){let k=pop(L)+1;E[k].push({L,A:L|1<<i,B:L|1<<j})}
 add();for(let t=0;t<events.length;t++){if(t&&cp(events[t-1].t,events[t].t)===0)throw Error("non-generic roots");let {k,b}=events[t];if(b>0n)L&=~(1<<k);else L|=1<<k;add()}
 }
 let rows=[];
 for(let k of K.filter(k=>k<n)){
 let C=[...M[k]],map=new Map(C.map((m,i)=>[m,i])),adj=C.map(()=>[]);
 for(let e of E[k]){let a=map.get(e.A),b=map.get(e.B);if(a===undefined||b===undefined)throw Error("edge cells missing");adj[a].push(b);adj[b].push(a)}
 let vert=[...V[k-1],...V[k-2]],sumC=0,sumH=0,sumChi=0,sumPairC=0,sumPairH=0,sumPairChi=0,F=0;
 function region(req){
  let ok=C.map(m=>(m&req)===req),vc=ok.filter(Boolean).length,ec=E[k].filter(e=>(e.L&req)===req).length,fc=vert.filter(L=>(L&req)===req).length,chi=vc-ec+fc,co=0;
  for(let i=0;i<C.length;i++)if(ok[i]){co++;ok[i]=false;let st=[i];while(st.length){let j=st.pop();for(let l of adj[j])if(ok[l]){ok[l]=false;st.push(l)}}}
  let H=co-chi;if(H<0)throw Error("negative hole");
  return {co,H,chi}
 }
 let per=[],pair=[];
 for(let i=0;i<n;i++){let q=region(1<<i);sumC+=q.co;sumH+=q.H;sumChi+=q.chi;per.push(q)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let q=region((1<<i)|(1<<j));pair.push({i,j,...q});sumPairC+=q.co;sumPairH+=q.H;sumPairChi+=q.chi;F+=q.co>0}
 let euler=(k-1)*sumChi-k*(k-1)/2+V[k-2].length,bound=(k-1)*sumC-k*(k-1)/2+V[k-2].length;
 if(sumPairChi!==euler||sumPairH>(k-1)*sumH||F>bound)throw Error(JSON.stringify({k,sumPairChi,euler,sumPairH,sumH,F,bound}));
 rows.push({k,cells:C.length,edges:E[k].length,vertices:vert.length,Vlow:V[k-2].length,sumC,sumH,sumChi,sumPairC,sumPairH,sumPairChi,F,bound,per,pair});
 }
 return {n,signChecks,lineChecks,rows}
}
function main(){
const banks=[[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]],[[39831154,-1409087,34479156],[-36725118,72606468,51125116],[-57641436,-64508289,76399715],[-36724872,80165115,67037592],[-41886489,10930924,23741478],[-30648478,37655066,17816409],[-59939665,-69901660,80653323],[76215710,10083153,58128096],[36810282,2504975,34267246],[-35166604,37766625,22977263],[-34623229,97193531,150672097],[-24432909,37922095,15108971],[-63530663,-73460059,83908965],[50572586,2555248,39944092]],[[5032,-6195,5640],[9740,-9704,18177],[8766,-9927,16592],[-1883,6647,5372],[2099,6860,5416],[153,727,774],[-6364,-5954,6754],[6402,-2953,5622]],[[4058,9869,18767],[3602,4045,659],[-7248,8769,14528],[-9065,2851,16676],[-3370,3201,5442],[6280,-9225,12784],[-3367,6992,3780],[-6404,-4388,-3082],[-9459,-1325,7649],[1117,7785,2888]],[[2454,5858,79360],[-969,-5606,55508],[913,2228,57837],[-8959,3674,58427],[269,-6425,87738],[2918,-8715,-48029],[4952,4507,81504],[9033,2769,-71610],[-5098,9456,-73878],[1257,363,-10681],[3875,-3454,-2452],[-292,8674,12985]],[[1896,-2957,1776],[7892,3563,8333],[12,-7261,4774],[-7929,3303,8101],[1003,-5032,2693],[-7562,-8133,12538],[5027,8272,8569],[-1836,-7651,5590],[-4386,-4738,4201],[-4192,5273,4990],[179,3232,378],[-2734,-6896,5564],[-8404,3800,9469],[5522,-34,3474],[-5415,-9449,12708],[-9636,5591,13409]],[[-6046,2548,2040],[-2005,-3869,-7208],[-7606,9987,19318],[-5453,-7076,11407],[4761,-1675,-2393],[-25,4855,-6969],[4838,-4666,-2508],[-7953,1852,15073],[-9197,7754,5117],[6343,-2458,8970],[8072,7036,3069],[-6422,-587,9758],[-5635,-6913,9044],[-3568,6289,2948],[-7237,7401,1419],[696,6637,12174],[5590,8606,17324],[-3919,8655,8341]],[[-3656,599,61650],[-3161,-4760,74674],[-124,2266,-34187],[-2406,-4736,50459],[-6109,4634,-78506],[1750,-1757,-53715],[8710,2291,70628],[-5205,3673,-68136]],[[8547,7475,12630],[8966,-9545,16743],[-2588,3389,2125],[-4623,6950,7197],[7430,4538,7075],[-8937,-245,7962],[8204,-7710,11706],[-2293,-9601,10288],[-6028,-303,3497],[2337,-4888,2109]],[[-7952,-2714,1798],[4311,-5136,716],[-7376,-2979,2157],[-6382,2286,4671],[-2307,-8536,9412],[9192,-9951,17572],[6851,-4576,13285],[-1098,3132,-2406],[-8631,4311,18018],[1189,6306,12611],[-3622,3408,-5504],[-1516,-531,7620]],[[5555,1394,-42604],[-9442,-1698,-81672],[4600,-3906,55583],[8279,7422,-79417],[276,-3209,73393],[-9037,-965,-52633],[-7881,1724,-65757],[-9969,-6798,39305],[5353,7961,33147],[-5935,7605,31356],[-2686,9822,107753],[2079,6242,-27590],[-2958,7746,-84043],[-1106,-799,-67663],[9917,-1791,95582],[-4613,-9363,-23766]],[[7517,-6813,10527],[3199,-9271,10205],[8505,1045,6526],[4502,821,2796],[-9388,-4155,10856],[8950,523,8281],[-2148,5099,3268],[8153,-7578,12190],[-7725,3317,8007],[-802,5574,3990],[7097,6426,9812],[-836,4227,1834],[-837,6620,5051],[8456,4718,9220],[-5371,4644,5109],[8362,-7803,13688],[3828,-6842,6976],[-6178,1221,4739]],[[-9331,-3004,9398],[-7811,1479,7014],[9906,9925,26633],[-1010,3185,1955],[-6553,-617,14150],[-1313,7332,-4126],[5784,6664,9888],[8379,5240,41]],[[-56,6558,-11833],[-8456,922,-88461],[141,-6353,-21107],[-6467,-71,-95801],[-2886,8669,87265],[-3093,921,-32534],[-2163,-6229,-85347],[-1001,-7756,6142],[4533,6334,2310],[2623,-3164,-11053]],[[2923,-5860,42632],[3699,-7117,-70540],[5914,6927,67299],[-158,-9746,13213],[-9181,-3021,733],[-7903,-7744,-18695],[6525,1981,103637],[8531,8164,16476],[8915,-6297,110676],[-8084,-3206,-12714],[1784,8605,76884],[-1059,-8695,-47756],[-5816,1285,-69053],[-2460,-6990,-69645],[-3756,3415,-67605],[-1638,4010,-74260],[-7485,2434,70941],[7010,-4190,-11261]],[[9117,-1427,72943],[9740,-404,50649],[8695,-3282,19739],[1985,5229,-36239],[-7292,-2728,11096],[-9595,-9917,-80954],[-5597,-1394,49483],[4585,9452,75743],[1972,3439,22711],[525,-9440,-2994],[989,1415,-48052],[1879,-288,-14552]],[[1479,-7581,9299],[4475,-2661,-5373],[-3287,-5200,12724],[-8046,-751,14371],[-7997,-2198,8848],[5958,5114,16032],[5759,9711,7703],[3629,-5083,4986],[7660,-949,9829],[7603,1574,4555],[4847,8867,11996],[-2578,9301,1433],[1673,-3720,2603],[8352,1848,16061],[3134,5571,5829],[4272,8542,9839],[4212,9695,14917],[-3125,-1580,-90]],[[-100,0,0],[100,0,0],[0,200,0],[10,100,10],[0,50,12]]],stats={banks:banks.length,capSigns:0,pairLevelChecks:0,markedEdges:0,doubleMarked:0,overfull:0,chargeChecks:0,nervePairs:0,nerveEdges:0,nerveTriangles:0,nerveBoundaryRanks:0},results=[];
const ass=(x,s)=>{if(!x)throw Error(s)},sg=x=>x<0n?-1:x>0n?1:0,pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};
for(let Praw of banks){
 let P=Praw.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),det=(i,j,k,l)=>-xy(j,k,l)*P[i][2]+xy(i,k,l)*P[j][2]-xy(i,j,l)*P[k][2]+xy(i,j,k)*P[l][2],
 traces=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let s=sg(xy(i,j,k)),L=0;ass(s!==0,"projection generic");for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let d=det(i,j,k,l);stats.capSigns++;ass(d!==0n,"space generic");if(sg(d)*s<0)L|=1<<l}
 for(let m=0;m<8;m++)traces.add(L|((m&1)<<i)|(((m>>1)&1)<<j)|(((m>>2)&1)<<k))}
 let A=audit(Praw,n<=8?Array.from({length:n-2},(_,i)=>i+2):[2,3,4]),find=(k,i,j)=>A.rows.find(r=>r.k===k).pair.find(q=>q.i===i&&q.j===j);
 let exposed=Array.from({length:n},(_,i)=>traces.has(1<<i)),ap=Array.from({length:n},(_,i)=>exposed[i]?[]:Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&traces.has((1<<i)|(1<<j)))),markedDegree=Array(n).fill(0),double=[],single=[],T3=[],mHist=[0,0,0,0],F2=0;
 function endpointBlock(p,a,b,c){let s=sg(xy(a,b,c));return sg(xy(a,b,p))===s&&sg(xy(b,c,p))===s&&sg(xy(c,a,p))===s&&sg(det(a,b,c,p))===s}
 function crossBlock(i,j,a,b){let s1=sg(xy(i,j,a)),s2=sg(xy(i,j,b)),s3=sg(xy(a,b,i)),s4=sg(xy(a,b,j));if(s1===s2||s3===s4)return false;
 let d=P[j].map((x,k)=>x-P[i][k]),e=P[b].map((x,k)=>x-P[a][k]),u=P[a].map((x,k)=>x-P[i][k]),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],D=cr(d,e),t=cr(u,e),s=cr(u,d);
 // at crossing segment ij height - ab height = (zi-za)+t/D*dz-s/D*ez.
 let x=(P[i][2]-P[a][2])*D+t*d[2]-s*e[2];return sg(x)*sg(D)>=0}
 function nerve(M,req,k){
  const out=all^req,N=[],hit=m=>M.some(s=>(m&s)===s);
  for(let m=out;;m=(m-1)&out){if(pop(m)===k-2&&hit(m))N.push(m);if(!m)break}
  let V=N.length;if(!V)return {C:0,H:0};stats.nervePairs++;
  let adj=N.map(()=>[]),edges=new Map();for(let i=0;i<V;i++)for(let j=i+1;j<V;j++)if(hit(N[i]&N[j])){edges.set(i+","+j,edges.size);adj[i].push(j);adj[j].push(i)}
  stats.nerveEdges+=edges.size;let seen=new Set(),C=0;for(let i=0;i<V;i++)if(!seen.has(i)){C++;seen.add(i);let L=[i];while(L.length){let u=L.pop();for(let j of adj[u])if(!seen.has(j)){seen.add(j);L.push(j)}}}
  let piv=new Map();for(let i=0;i<V;i++)for(let j=i+1;j<V;j++)if(edges.has(i+","+j))for(let l=j+1;l<V;l++)if(hit(N[i]&N[j]&N[l])){
   stats.nerveTriangles++;let z=(1n<<BigInt(edges.get(i+","+j)))^(1n<<BigInt(edges.get(i+","+l)))^(1n<<BigInt(edges.get(j+","+l)));
   while(z){let k=z.toString(2).length-1;if(piv.has(k))z^=piv.get(k);else{piv.set(k,z);break}}
  }
  stats.nerveBoundaryRanks+=piv.size;return {C,H:edges.size-V+C-piv.size}
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let req=(1<<i)|(1<<j),masks=[...traces].filter(x=>(x&req)===req).map(x=>x^req),M=masks.filter(m=>!masks.some(t=>t!==m&&(t&m)===t)),s=Math.min(...M.map(pop)),m1=M.filter(m=>pop(m)===1),m2=M.filter(m=>pop(m)===2);
  if(s===0)F2++;if(s===1){mHist[m1.length]++;ass(m1.length<=3,"m1>3")}
  for(let k of [2,3,4]){let q=find(k,i,j),C=k<=2?(s===0?1:0):k===3?(s===0?1:s===1?m1.length:0):(s===0?1:s===1?1+m2.length:s===2?m2.length:0),H=k===4&&s===1&&m1.length===3?1:0;stats.pairLevelChecks++;ass(q.co===C&&q.H===H,"bad first levels")}
  if(n<=8)for(let k=2;k<n;k++){let q=find(k,i,j),r=nerve(M,req,k);ass(q.co===r.C&&q.H===r.H,"nerve mismatch")}
  if(s===1&&m1.length===3){
   let S=m1.map(m=>Math.log2(m)).sort((a,b)=>a-b),blocks=[],cross=0;
   for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(![i,j].includes(a)&&![i,j].includes(b)){if(crossBlock(i,j,a,b))cross++;for(let c=b+1;c<n;c++)if(![i,j].includes(c)&&(endpointBlock(i,a,b,c)||endpointBlock(j,a,b,c)))blocks.push([a,b,c]);}
   ass(!cross&&blocks.length===1&&blocks[0].join(",")===S.join(","),"bad unique triangle");
   let marks=[i,j].filter(p=>endpointBlock(p,...S));ass(marks.length>=1&&marks.every(p=>!exposed[p]),"bad marks");
   for(let p of marks){markedDegree[p]++;stats.markedEdges++}
   if(marks.length===2){double.push({i,j,S});stats.doubleMarked++}else single.push({p:marks[0],i,j,S});
   T3.push({i,j,S,marks})
  }
 }
 let cap=ap.map((a,i)=>exposed[i]?0:3-a.length),over=markedDegree.map((d,i)=>d>cap[i]),charge=Array(n).fill(0),dbl=Array(n).fill(0);
 for(let e of single)charge[e.p]++;
 for(let {i,j,S} of double){dbl[i]++;dbl[j]++;ass(!(over[i]&&over[j]),"both overfull");charge[over[i]?j:over[j]?i:charge[i]<=charge[j]?i:j]++}
 for(let i=0;i<n;i++){if(over[i]){stats.overfull++;ass(markedDegree[i]===cap[i]+1&&dbl[i]===1,"overfull structure")}
 ass(dbl[i]<=1&&charge[i]<=cap[i],"charge failure");stats.chargeChecks++}
 let defect=cap.reduce((s,x)=>s+x,0),q=A.rows.find(r=>r.k===4);ass(q.sumPairH===T3.length&&T3.length<=defect,"bad T3 total");
 results.push({n,P:Praw,F2,defect,mHist,T3,markedDegree,cap,charge,over,q4:{F:q.F,Q:q.sumPairChi,H:q.sumPairH}})
}
return {stats,results}
}
console.log(JSON.stringify(main(),null,2));