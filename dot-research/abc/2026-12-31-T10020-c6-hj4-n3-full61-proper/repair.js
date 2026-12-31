const oldLog=console.log;console.log=t=>{let r=JSON.parse(t);if(r.final||r.fixedBad||r.skip)oldLog(JSON.stringify({p:r.p,hit:r.hit??null,fixedBad:r.fixedBad,skip:r.skip,steps:r.steps,checks:r.checks}));};
const REMOVED=-1;const P=[["-2935556793020","64765029692","-1373076904123","1000000000000"],["-1485194152853","127980847147","-634825331930","500000000000"],["-2782224560613","113184578758","-2955775843185","1000000000000"],["-560099467307","27634837190","-601222662810","200000000000"],["-1442009052647","138201155475","-750219730426","500000000000"],["-2874066985303","363333135288","-1394225885493","1000000000000"],["-2775054364779","248379954456","-2851483689755","1000000000000"],["-2776916967337","258736882732","-2872858657098","1000000000000"],["-2757102408910","932836756285","-1923248672553","1000000000000"],["-2734336236835","996919887285","-1902624499711","1000000000000"],["-2534474979615","2078910351236","-1482838197769","1000000000000"],["-49256266281","60342358719","-25474516281","20000000000"],["-2768239534904","1013112130025","-1940755275446","1000000000000"],["-2719238314050","1017693299855","-1892352015409","1000000000000"],["-2563162769791","1887558182526","-1624088712570","1000000000000"],["-2472328318569","2400642935950","-1491387762132","1000000000000"],["-2758853079925","-49484843198","-1540238953902","1000000000000"],["-2784095693685","-10005570923","-1431695494301","1000000000000"],["-271940717917","-5051800155","-282537528209","100000000000"],["-2723509043026","-55234264665","-2935169620328","1000000000000"],["-2739621292289","122448000984","-1628448864704","1000000000000"],["-686408195093","30730295427","-381729996419","250000000000"],["-2673403813860","121197643800","-2734383348999","1000000000000"],["-2669430033983","122492722503","-2772568929419","1000000000000"],["-2674990784618","717154391970","-1925098265577","1000000000000"],["-2663745650215","803131230933","-1917298134722","1000000000000"],["-2497362430481","1948199111024","-1510839363226","1000000000000"],["-2404614766225","2716993333242","-1296459617499","1000000000000"],["-2667068060723","802719910323","-1965269786109","1000000000000"],["-2664647497124","865974573845","-1943200950869","1000000000000"],["-1265619860343","846980747169","-842131203738","500000000000"],["-2439243137046","2305238308471","-1511202615731","1000000000000"],["-2336148273178","-681869840202","-1965818843571","1000000000000"],["-2259690555049","-690521031752","-1942000764103","1000000000000"],["-1420922431935","-1990980837474","-1559690548179","1000000000000"],["-15836266281","-60730016281","-24906516281","20000000000"],["-2372842659045","-340096151710","-1974736639346","1000000000000"],["-575082049919","-119352749410","-486730492986","250000000000"],["-1598155972867","-1484724560861","-1634661931175","1000000000000"],["-556259039346","-1088998686654","-704322618991","500000000000"],["-2464170812109","138627881052","-1966369256250","1000000000000"],["-2422770340974","164694540232","-1961749676113","1000000000000"],["-2193784059743","123589469769","-1897699106539","1000000000000"],["-2085980081294","159287121973","-1868735528990","1000000000000"],["-2506196098532","232927383961","-2008739923806","1000000000000"],["-1222749741643","141944835606","-982251084135","500000000000"],["-2276443472537","350839392799","-1941207927860","1000000000000"],["-2178208952580","433509376398","-1881516165421","1000000000000"],["-2342360973322","-658916816497","-1974427777779","1000000000000"],["-1129857354505","-345074968693","-971556237271","500000000000"],["-1645600206348","-1622570970549","-1772703556346","1000000000000"],["-1201867241399","-2197974880455","-1589759428975","1000000000000"],["-2319456342430","-461100650382","-2007525984613","1000000000000"],["-1143355396939","-251077674178","-979991077539","500000000000"],["-1753591345622","-1276419402132","-1803387347881","1000000000000"],["-1311165138527","-1950971697637","-1627719089413","1000000000000"],["-2426872892630","53998078162","-2008682549775","1000000000000"],["-2383703522219","55716929650","-1971017267033","1000000000000"],["-2178521105549","-154461691529","-1942457085581","1000000000000"],["-2022260513463","-92612958213","-1884887793896","1000000000000"],["-2398769312285","137528172232","-2042570761630","1000000000000"],["-2396134047393","166767493784","-1965342292686","1000000000000"],["-2329040532659","123641304088","-2132785703446","1000000000000"],["-2116884670513","118188406855","-1946680126975","1000000000000"]].map(p=>p.map(BigInt)),L=[[0,16,32,48],[1,17,33,49],[2,18,34,50],[3,19,35,51],[4,20,36,52],[5,21,37,53],[6,22,38,54],[7,23,39,55],[8,24,40,56],[9,25,41,57],[10,26,42,58],[11,27,43,59],[12,28,44,60],[13,29,45,61],[14,30,46,62],[15,31,47,63],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[16,20,24,28],[17,21,25,29],[18,22,26,30],[19,23,27,31],[32,36,40,44],[33,37,41,45],[34,38,42,46],[35,39,43,47],[48,52,56,60],[49,53,57,61],[50,54,58,62],[51,55,59,63],[0,20,40,60],[1,21,41,61],[2,22,42,62],[3,23,43,63],[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[16,17,18,19],[20,21,22,23],[24,25,26,27],[28,29,30,31],[32,33,34,35],[36,37,38,39],[40,41,42,43],[44,45,46,47],[48,49,50,51],[52,53,54,55],[56,57,58,59],[60,61,62,63],[0,17,34,51],[4,21,38,55],[8,25,42,59],[12,29,46,63],[0,5,10,15],[16,21,26,31],[32,37,42,47],[48,53,58,63],[0,21,42,63]].map(e=>e.filter(q=>q!==REMOVED));
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const primitive=a=>{let d=a.reduce((s,x)=>gcd(s,x),0n)||1n;return a.map(x=>x/d)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),neg=a=>a.map(x=>-x),nonzero=a=>a.some(x=>x!==0n),sg=x=>x<0n?-1:x>0n?1:0;
function det3(A){return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])}
function cross4(a,b,c){return primitive([0,1,2,3].map(i=>(i%2?-1n:1n)*det3([a,b,c].map(r=>r.filter((_,j)=>j!==i)))))}
function* comb(n,k,start=0,I=[]){if(!k){yield I;return}for(let i=start;i<=n-k;i++)yield* comb(n,k-1,i+1,[...I,i])}
let checks=0;function ck(x,msg){checks++;if(!x)throw Error(msg)}
function facets(A,B){const V=[...A,...B].map(i=>P[i]);if(![...comb(V.length,4)].some(I=>dot(cross4(...I.slice(0,3).map(i=>V[i])),V[I[3]])!==0n)){let w=null;for(let I of comb(V.length,3)){let z=cross4(...I.map(i=>V[i]));if(nonzero(z)){w=z;break}}if(!w){outer:for(let I of comb(V.length,2))for(let z of P){let x=cross4(V[I[0]],V[I[1]],z);if(nonzero(x)){w=x;break outer}}}ck(w&&V.every(z=>dot(w,z)===0n),"low-rank affine plane");return {F:[w,neg(w)],raw:2}}let F=new Map,raw=0;
 for(let I of comb(V.length,3)){let n=cross4(...I.map(i=>V[i]));if(!nonzero(n))continue;
  for(let w of [n,neg(n)]){let av=A.map(i=>dot(w,P[i])),bv=B.map(i=>dot(w,P[i]));if(av.every(x=>x>=0n)&&av.some(x=>x===0n)&&bv.every(x=>x<=0n)){raw++;F.set(w.join(','),w)}}
 }
 return {F:[...F.values()],raw};
}
const fmt=z=>z.map(String),axis=i=>[0,1,2,3].map(j=>i===j?1n:0n);
function allClauses(p,target,bad){
 const targets=Array.isArray(target[0])?target:[target],required=(i,j)=>targets.some(([a,b])=>a===i&&b===j);
 const I=L.map((a,i)=>a.includes(p)?i:-1).filter(i=>i>=0),C=[];
 for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){
  if(!I.includes(i)&&!I.includes(j))continue;if(bad.some(([a,b])=>a===i&&b===j)&&!required(i,j))continue;
  let A=L[i],B=L[j];if(!A.includes(p))[A,B]=[B,A];let share=B.includes(p);A=A.filter(x=>x!==p);B=B.filter(x=>x!==p);
  if(share)for(let [U,V] of [[A,B],[B,A]]){let f=facets(U,V);ck(f.F.length>0,"facets");C.push({i,j,U,V,F:f.F,local:true})}
  else {let f=facets(B,A);ck(f.F.length>0,"facets");C.push({i,j,U:B,V:A,F:f.F,local:required(i,j)})}
 }
 return {I,C}
}
function solve(p,I,C){
 const planes=[],map=new Map,masks=[];
 function put(w){let flip=w.find(x=>x!==0n)<0n;if(flip)w=neg(w);let key=w.join(',');if(!map.has(key)){map.set(key,planes.length);planes.push(w)}return [map.get(key),flip]}
 const [wIdx]=put(axis(3));for(let k=0;k<3;k++)put(axis(k));
 for(let f of C){let N=0n,Q=0n;for(let w of f.F){let [k,b]=put(w);if(b)Q|=1n<<BigInt(k);else N|=1n<<BigInt(k)}masks.push({N,Q})}
 for(let i of I){let A=L[i].filter(x=>x!==p),w=null;if(A.length===3)w=cross4(...A.map(q=>P[q]));else for(let z of P){let a=cross4(P[A[0]],P[A[1]],z);if(nonzero(a)){w=a;break}}ck(w&&nonzero(w),"noncollinear opposite plane");put(w)}
 let total=0,indep=0,orders=0,probes=0,hit=null,n=planes.length,WM=1n<<BigInt(wIdx),bit=planes.map((_,i)=>1n<<BigInt(i)),ALL=(1n<<BigInt(n))-1n;
 if(n>80)return {n,skip:true};
 outer:for(let C of comb(n,3)){total++;let z0=cross4(...C.map(i=>planes[i]));if(!nonzero(z0))continue;indep++;
  let b0=0n,g0=0n,Z=[];for(let i=0;i<n;i++){let s=sg(dot(planes[i],z0));if(s){g0|=bit[i];if(s<0)b0|=bit[i]}else Z.push(i)}
  for(let i of C)for(let j of C)if(j!==i){orders++;let a=planes[i],b=planes[j],z1=cross4(a,b,z0),z2=cross4(a,z0,z1),z3=a;let groups=[g0,0n,0n,0n],B=b0;
   for(let u of Z){let r=planes[u];let s=sg(dot(r,z1)),k=1;if(!s){s=sg(dot(r,z2));k=2}if(!s){s=sg(dot(r,z3));k=3}ck(s!==0,"basis sign");groups[k]|=bit[u];if(s<0)B|=bit[u]}
   for(let t=0;t<16;t++){probes++;let N=B;for(let k=0;k<4;k++)if(t>>k&1)N^=groups[k];if(N&WM)continue;if(!masks.every(m=>(N&m.N)||((ALL^N)&m.Q)))continue;
    let Z4=[z0,z1,z2,z3].map((z,k)=>t>>k&1?neg(z):z),D=1n;for(let r of planes)for(let z of Z4)D+=abs(dot(r,z));let X=[0,1,2,3].map(k=>Z4.reduce((s,z,h)=>s+z[k]*D**BigInt(3-h),0n));ck(X[3]>0n,"finite positive w");ck(planes.every((r,k)=>sg(dot(r,X))===(N&bit[k]?-1:1)),"exact chamber");hit=primitive(X);break outer
   }
  }
 }
 return {n,total,indep,orders,probes,hit:hit?.map(String)??null,planes:planes.map(fmt)};
}
function cross3(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dir(a,b){return primitive([0,1,2].map(k=>b[k]*a[3]-a[k]*b[3]))}
function sep3(G){let z=[0n,0n,0n];for(let [i,j] of comb(G.length,2)){let w=primitive(cross3(G[i],G[j]));if(!nonzero(w))continue;for(let v of [w,neg(w)])if(G.every(g=>dot(g,v)>=0n))z=z.map((x,k)=>x+v[k])}return G.every(g=>dot(g,z)>0n)}
function fixedTargetOK(p,target){for(let [i,j] of (Array.isArray(target[0])?target:[target])){let A=L[i],B=L[j];if(A.includes(p)&&B.includes(p))continue;if(!A.includes(p))[A,B]=[B,A];A=A.filter(x=>x!==p);let s=A.filter(x=>B.includes(x));let G=s.length?A.filter(x=>x!==s[0]).map(x=>dir(P[s[0]],P[x])).concat(B.filter(x=>x!==s[0]).map(x=>dir(P[x],P[s[0]]))):B.flatMap(q=>A.map(r=>dir(P[q],P[r])));if(!sep3(G))return {i,j,s}}return null}
function run(p,target,bad){
 let fixedBad=fixedTargetOK(p,target);if(fixedBad){console.log(JSON.stringify({p,target,fixedBad}));return;}
 let {I,C}=allClauses(p,target,bad),active=C.map((q,i)=>(I.length<=4?q.local:(Array.isArray(target[0])?target:[target]).some(([a,b])=>a===q.i&&b===q.j))?i:-1).filter(i=>i>=0),steps=[];
 for(let it=0;it<22;it++){
 let t=Date.now(),r=solve(p,I,active.map(i=>C[i]));if(r.skip){console.log(JSON.stringify({p,target,skip:r.n,active}));break}
 let violated=r.hit?C.map((q,i)=>q.F.some(w=>dot(w,r.hit.map(BigInt))<0n)?-1:i).filter(i=>i>=0):[];
 let info={p,target,it,m:C.length,active:active.map(i=>({idx:i,i:C[i].i,j:C[i].j,U:C[i].U,V:C[i].V,facets:C[i].F.length})),n:r.n,total:r.total,indep:r.indep,orders:r.orders,probes:r.probes,hit:r.hit?true:null,violated:violated.length,ms:Date.now()-t};console.log(JSON.stringify(info));
 if(r.hit&&!violated.length){let X=r.hit.map(BigInt);for(let e=5;e<=40;e++){let d=10n**BigInt(e),Y=X.slice(0,3).map(x=>{let v=x*d;return (v<0n?-1n:1n)*((abs(v)+X[3]/2n)/X[3])}).concat([d]);if(C.every(q=>q.F.some(w=>dot(w,Y)<0n))){r.hit=primitive(Y).map(String);break}}}
 if(!r.hit||!violated.length){console.log(JSON.stringify({final:true,p,target,active,steps:it,hit:r.hit,proof:active.map(i=>({i:C[i].i,j:C[i].j,U:C[i].U,V:C[i].V,F:C[i].F.map(fmt)})),checks}));break}
 let keys=new Set(r.planes.map(z=>z.join(',')));let newCnt=i=>C[i].F.filter(w=>{let z=w.find(x=>x!==0n)<0n?neg(w):w;return !keys.has(z.join(','))}).length;
 // Prefer least additional planes, then fewest facets. All branches remain exact.
 violated.sort((i,j)=>newCnt(i)-newCnt(j)||C[i].F.length-C[j].F.length||i-j);let k=violated[0];ck(!active.includes(k),"active satisfied");active.push(k)
 }
}
const bad=[[9,25]];
const tasks=[[41,[9,25]]];for(let [p,t] of tasks)run(p,t,bad);