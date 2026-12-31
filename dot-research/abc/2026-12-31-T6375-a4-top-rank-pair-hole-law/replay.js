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
 let per=[];
 for(let i=0;i<n;i++){let q=region(1<<i);sumC+=q.co;sumH+=q.H;sumChi+=q.chi;per.push(q)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let q=region((1<<i)|(1<<j));sumPairC+=q.co;sumPairH+=q.H;sumPairChi+=q.chi;F+=q.co>0}
 let euler=(k-1)*sumChi-k*(k-1)/2+V[k-2].length,bound=(k-1)*sumC-k*(k-1)/2+V[k-2].length;
 if(sumPairChi!==euler||sumPairH>(k-1)*sumH||F>bound)throw Error(JSON.stringify({k,sumPairChi,euler,sumPairH,sumH,F,bound}));
 rows.push({k,cells:C.length,edges:E[k].length,vertices:vert.length,Vlow:V[k-2].length,sumC,sumH,sumChi,sumPairC,sumPairH,sumPairChi,F,bound,per});
 }
 return {n,signChecks,lineChecks,rows}
}
function main(){
 let generic=[[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]],[[39831154,-1409087,34479156],[-36725118,72606468,51125116],[-57641436,-64508289,76399715],[-36724872,80165115,67037592],[-41886489,10930924,23741478],[-30648478,37655066,17816409],[-59939665,-69901660,80653323],[76215710,10083153,58128096],[36810282,2504975,34267246],[-35166604,37766625,22977263],[-34623229,97193531,150672097],[-24432909,37922095,15108971],[-63530663,-73460059,83908965],[50572586,2555248,39944092]],[[5032,-6195,5640],[9740,-9704,18177],[8766,-9927,16592],[-1883,6647,5372],[2099,6860,5416],[153,727,774],[-6364,-5954,6754],[6402,-2953,5622]],[[4058,9869,18767],[3602,4045,659],[-7248,8769,14528],[-9065,2851,16676],[-3370,3201,5442],[6280,-9225,12784],[-3367,6992,3780],[-6404,-4388,-3082],[-9459,-1325,7649],[1117,7785,2888]],[[2454,5858,79360],[-969,-5606,55508],[913,2228,57837],[-8959,3674,58427],[269,-6425,87738],[2918,-8715,-48029],[4952,4507,81504],[9033,2769,-71610],[-5098,9456,-73878],[1257,363,-10681],[3875,-3454,-2452],[-292,8674,12985]],[[1896,-2957,1776],[7892,3563,8333],[12,-7261,4774],[-7929,3303,8101],[1003,-5032,2693],[-7562,-8133,12538],[5027,8272,8569],[-1836,-7651,5590],[-4386,-4738,4201],[-4192,5273,4990],[179,3232,378],[-2734,-6896,5564],[-8404,3800,9469],[5522,-34,3474],[-5415,-9449,12708],[-9636,5591,13409]],[[-6046,2548,2040],[-2005,-3869,-7208],[-7606,9987,19318],[-5453,-7076,11407],[4761,-1675,-2393],[-25,4855,-6969],[4838,-4666,-2508],[-7953,1852,15073],[-9197,7754,5117],[6343,-2458,8970],[8072,7036,3069],[-6422,-587,9758],[-5635,-6913,9044],[-3568,6289,2948],[-7237,7401,1419],[696,6637,12174],[5590,8606,17324],[-3919,8655,8341]],[[-3656,599,61650],[-3161,-4760,74674],[-124,2266,-34187],[-2406,-4736,50459],[-6109,4634,-78506],[1750,-1757,-53715],[8710,2291,70628],[-5205,3673,-68136]],[[8547,7475,12630],[8966,-9545,16743],[-2588,3389,2125],[-4623,6950,7197],[7430,4538,7075],[-8937,-245,7962],[8204,-7710,11706],[-2293,-9601,10288],[-6028,-303,3497],[2337,-4888,2109]],[[-7952,-2714,1798],[4311,-5136,716],[-7376,-2979,2157],[-6382,2286,4671],[-2307,-8536,9412],[9192,-9951,17572],[6851,-4576,13285],[-1098,3132,-2406],[-8631,4311,18018],[1189,6306,12611],[-3622,3408,-5504],[-1516,-531,7620]]],near=[[[-1000,-1000,0],[1000,-1000,0],[0,1000,0],[0,0,1000],[2,-96,-1161]],[[-1000,-1000,0],[1000,-1000,0],[0,1000,0],[0,0,1000],[46,52,-1067],[-69,21,-1096]],[[-1000,-1000,0],[1000,-1000,0],[0,1000,0],[0,0,1000],[-67,47,-1181],[-38,-14,-1120],[-15,0,-1182],[-39,-35,-1030]],[[-1000,-1000,0],[1000,-1000,0],[0,1000,0],[0,0,1000],[-92,36,-1107],[24,17,-1067],[23,25,-1029],[-72,18,-1194],[48,7,-1007],[3,-84,-1163],[-73,-69,-1151],[32,-65,-1006]],[[-1000,-1000,0],[1000,-1000,0],[0,1000,0],[0,0,1000],[84,25,-1033],[86,-53,-1014],[61,-51,-1077],[-4,-30,-1056],[39,73,-1080],[-56,45,-1044],[34,-92,-1050],[-74,-15,-1093],[-93,41,-1194],[-56,-86,-1165],[35,81,-1002],[71,-9,-1101]]],flip=[[[-30,0,0],[0,12,1],[30,0,0],[-3,-7,0],[3,27,-40],[-7,-32,-39]],[[-30,0,0],[0,12,-1],[30,0,0],[-3,-7,0],[3,27,-40],[-7,-32,-39]]],stats={banks:0,triChecks:0,adjacencies:0};
 function upper(Praw){
  let P=Praw.map(p=>p.map(BigInt)),n=P.length,xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),det=(i,j,k,l)=>-xy(j,k,l)*P[i][2]+xy(i,k,l)*P[j][2]-xy(i,j,l)*P[k][2]+xy(i,j,k)*P[l][2],sg=x=>x<0n?-1:x>0n?1:0;
  let hull=new Set(),exposed=new Set(),ed=new Set();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let c=0;for(let k=0;k<n;k++)if(k!==i&&k!==j&&xy(i,j,k)>0n)c++;if(c===0||c===n-2){hull.add(i);hull.add(j)}}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let d=xy(i,j,k),upper=true;for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let s=det(i,j,k,l);stats.triChecks++;if(!s||!d)throw Error("generic");if(sg(s)*sg(d)>0)upper=false}if(upper){exposed.add(i);exposed.add(j);exposed.add(k);for(let e of [[i,j],[i,k],[j,k]])ed.add(e.join(","))}}
  const B=[...exposed].filter(i=>!hull.has(i)),H=B.length,hh=[...ed].filter(e=>e.split(",").map(Number).every(i=>hull.has(i))),inc=ed.size-hh.length,A=audit(Praw,[n-1]).rows[0];
  if(ed.size!==2*hull.size+3*H-3||inc<3*H||A.sumH!==H||A.sumPairH!==(n-1)*H-inc||A.sumPairH>(n-4)*H)throw Error("upper adjacency formula");
  stats.banks++;stats.adjacencies+=ed.size;
  return {n,hull:[...hull].sort((a,b)=>a-b),bounded:B.sort((a,b)=>a-b),edges:[...ed].sort(),inc,H,pairH:A.sumPairH,regionPairC:A.sumPairC,regionPairChi:A.sumPairChi,F:A.F}
 }
 let G=generic.map(P=>({P,R:upper(P)})),N=near.map(P=>({P,R:upper(P)})),F=flip.map(P=>({P,R:upper(P)}));
 if(F[0].R.pairH!==3||F[1].R.pairH!==4||F[0].R.H!==2||F[1].R.H!==2)throw Error("bad flip");
 let changes=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)for(let l=k+1;l<6;l++){
 let ids=[i,j,k,l],D=P=>{let q=P.map(v=>v.map(BigInt)),a=q[i],u=q[j].map((x,p)=>x-a[p]),v=q[k].map((x,p)=>x-a[p]),w=q[l].map((x,p)=>x-a[p]);return u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0])};let x=D(flip[0]),y=D(flip[1]);if(x*y<0n)changes.push({ids,x:String(x),y:String(y)})}
 if(changes.length!==1||changes[0].ids.join(",")!=="0,1,2,3")throw Error("unexpected flip count");
 return {stats,generic:G,near:N,flip:F,changes}
}
console.log(JSON.stringify(main(),null,2));