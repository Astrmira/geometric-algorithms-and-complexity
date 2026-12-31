function main(){
let stats={asserts:0,triples:0,capScoreSigns:0,throughCells:0,throughScoreSigns:0};
function ass(x,s){stats.asserts++;if(!x)throw Error(s)}
for(let n=3;n<=100;n++){
 let total=n*(n-1)/2,F2=3*n-6;if(total-F2<=n-1)ass(n<=7,"F2 arithmetic");
 if(n>=4){let F3=6*n-18;if(total-F3<=n-1)ass(n<=11,"F3 arithmetic")}
}
ass(3*75>16*14,"comparison");ass(5*14>3*22,"second constant");ass(2*14>3*9,"small case");
const stocks=[[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]],[[39831154,-1409087,34479156],[-36725118,72606468,51125116],[-57641436,-64508289,76399715],[-36724872,80165115,67037592],[-41886489,10930924,23741478],[-30648478,37655066,17816409],[-59939665,-69901660,80653323],[76215710,10083153,58128096],[36810282,2504975,34267246],[-35166604,37766625,22977263],[-34623229,97193531,150672097],[-24432909,37922095,15108971],[-63530663,-73460059,83908965],[50572586,2555248,39944092]]].map(P=>P.map(p=>p.map(BigInt))),sg=x=>x<0n?-1:x>0n?1:0;
function hardGraph(dep,W,b){
 let n=W.length,edges=[],forest=Array.from({length:n},()=>[]),cycle=null;
 function path(i,j,prev=-1){if(i===j)return[i];for(let k of forest[i])if(k!==prev){let p=path(k,j,i);if(p)return[i,...p]}return null}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(2*(dep[i][j]-Math.max(W[i],W[j]))>2*b){
  edges.push([i,j]);let p=path(i,j);if(p){if(!cycle)cycle=[...p,i]}else{forest[i].push(j);forest[j].push(i)}
 }
 return {edges,cycle}
}
function unweighted(P){
 let n=P.length,dep=Array.from({length:n},()=>Array(n).fill(n)),xy=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),
 det=(i,j,k,l)=>-xy(j,k,l)*P[i][2]+xy(i,k,l)*P[j][2]-xy(i,j,l)*P[k][2]+xy(i,j,k)*P[l][2];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  stats.triples++;let d=xy(i,j,k),L=[];ass(d!==0n,"collinear");for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let x=det(i,j,k,l);stats.capScoreSigns++;ass(x!==0n,"coplanar");if(sg(x)*sg(d)<0)L.push(l)}
  for(let q=0;q<8;q++){let M=[...L,...[i,j,k].filter((_,t)=>q>>t&1)];for(let a=0;a<M.length;a++)for(let b=a+1;b<M.length;b++)dep[M[a]][M[b]]=dep[M[b]][M[a]]=Math.min(dep[M[a]][M[b]],M.length)}
 }
 let W=Array(n).fill(1),G=hardGraph(dep,W,2.5);ass(G.edges.length>n-1&&G.cycle!==null,"not a strict forest obstruction");
 return {n,hard:G.edges.length,cycle:G.cycle}
}
let uniform=stocks.map(unweighted);ass(uniform[0].hard===20&&uniform[1].hard===27,"bad hard totals");
// Real paraboloid 28-macro weighted certificate: tie-line inventory sufficient by all-lower-exposed lemma.
const P=[["-43541078421308","73755248213092"],["-5968358377008","23899163415198"],["-5968475847095","23898762358671"],["-5968096105183","23900058846718"],["-65455933408249","3234461616877"],["-65455275321073","3234009382199"],["-65455134472388","3233912600158"],["-5688953286781","24862766121693"],["-5689281680236","24861599126288"],["-5689543505350","24860668702641"],["126911682523964","-136385416994996"],["126911706262116","-136385445365977"],["126911817559414","-136385578384303"],["123542157536189","-132394276422612"],["123540861150661","-132392749470942"],["123542030042455","-132394126253617"],["-29741226526550","-14067115485000"],["-29741309229663","-14065846231360"],["-29741210829441","-14067356335637"],["-29534668687474","-16333863678967"],["-29534887171270","-16332037303774"],["-29534610561068","-16334349567602"],["-59168471584685","140738966607051"],["-59168144055706","140737946295714"],["-59168661005917","140739556636561"],["-11356070835532","32692337730257"],["-11355893082812","32692115314032"],["-11356540064489","32692924859856"]].map(p=>p.map(BigInt)),W=[480,480,480,420,480,500,400,420,420,500,773,127,440,753,500,127,620,380,380,733,127,480,380,480,480,253,627,460],n=P.length,Z=P.map(p=>p[0]**2n+p[1]**2n),abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},cp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
let dep=Array.from({length:n},()=>Array(n).fill(W.reduce((s,x)=>s+x,0)));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],dz=Z[j]-Z[i],D=dx*dx+dy*dy;ass(D>0n,"same projections");
 let B=[],rows=[];
 for(let k=0;k<n;k++)if(k!==i&&k!==j){let x=P[k][0]-P[i][0],y=P[k][1]-P[i][1],a=(Z[k]-Z[i])*D-dz*(dx*x+dy*y),b=D*(dy*x-dx*y);rows.push([k,a,b]);if(b)B.push(R(-a,b))}
 B.sort(cp);B=B.filter((x,k)=>!k||cp(x,B[k-1]));
 let T=B.length?[ad(B[0],R(-1n)),...B.slice(1).map((x,k)=>mu(ad(x,B[k]),R(1n,2n))),ad(B.at(-1),R(1n))]:[R(0n)];
 for(let t of T){stats.throughCells++;let v=W[i]+W[j];for(let [k,a,b] of rows){let s=a*t[1]+b*t[0];stats.throughScoreSigns++;if(s<=0n)v+=W[k]}dep[i][j]=dep[j][i]=Math.min(dep[i][j],v)}
}
let G=hardGraph(dep,W,2720);ass(G.edges.length===1&&G.edges[0].join(",")==="18,23"&&G.cycle===null,"wrong weighted hard graph");
return {stats,uniform,weighted:{n,W,total:W.reduce((s,x)=>s+x,0),budget:2720,edges:G.edges,hardPairMin:dep[18][23],singleEndpointFee:dep[18][23]-Math.max(W[18],W[23]),specialFeeLower:dep[18][23]-W[18]-W[23]+Math.min(W[18],W[23])/2}}
}
console.log(JSON.stringify(main(),null,2));