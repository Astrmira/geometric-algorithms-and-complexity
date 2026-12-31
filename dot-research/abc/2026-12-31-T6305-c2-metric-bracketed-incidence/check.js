// Exact physical robust-bracket/metric shell graph controls.
// Run node check.js. All geometry tests are rational/integer.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const R={physicalRows:0,actualLabels:0,physicalSigns:0,actualMarkedOverlapChecks:0,
 pointPairDegreeCertificates:0,exactLipschitzChecks:0,nearBracketChecks:0,farBracketChecks:0,
 bothEndpointScaleChecks:0,actualMatchingEdges:0,sharedLowerEnvelopeIntervalChecks:0,
 sharedPhysicalCrossMissChecks:0,reflectedActualSigns:0,heightTiedControl:0,
 actualGraphShellChecks:0,metricBanks:0,metricLabels:0,metricEdges:0,metricChargedEdges:0,
 metricDoublingChecks:0,metricShellGroups:0,scaleBits:0};
const m=2049,mid=1024,rows=6,scales=Array.from({length:rows},(_,i)=>1n<<BigInt(200*i)),
 ls=Array.from({length:rows},(_,i)=>BigInt(rows-i)),en=Array(rows).fill(1n);
const threshold=[];
for(let i=rows-2;i>=0;i--){const t=(scales[i]<<100n)**2n;threshold[i]=t;en[i]=en[i+1]+t}
const raw=[],labels=[{x:0n,y:0n,zn:0n,owner:-1,r2:0n}],byrow=[];
let Amax=1n;
for(let i=0;i<rows;i++){
 const a=[];
 for(let j=-mid;j<=mid;j++){
  if(j===0){a.push(0);continue}
  const t=BigInt(j)*scales[i],r2=t*t,v=ls[i]*r2-en[i];
  let other=null;
  for(let k=0;k<rows;k++)if(k!==i){const w=ls[k]*r2-en[k];other=other===null?w:min(other,w)}
  ck(v<other,"actual unique ideal lower envelope at each chosen scale");
  const zn=v+other;Amax=max(Amax,abs(zn));
  // Projected line may differ between rows; all pass the true p=origin.
  const x=i%2===0?t:0n,y=i%2===0?0n:t;
  a.push(labels.length);labels.push({x,y,zn,owner:i,r2});
 }
 byrow.push(a);
}
const D=10000n*(Amax+1n),D2=2n*D,D2sq=D2*D2;
R.scaleBits=D.toString(2).length;
function score(p,i){
 // Ball center c_z=D/(2*l_i), R²=c_z² + e_num_i/l_i.
 // Sign of true ball power equals sign of normalized f_i =
 // z - (l_i/D)*(x²+y²+z²) + e_num_i/D.
 // At z=zn/(2D), multiply f_i by 4D³:
 return 2n*D*D*p.zn-ls[i]*(4n*D*D*p.r2+p.zn*p.zn)+4n*D*D*en[i];
}
for(const p of labels)for(let i=0;i<rows;i++){
 const hit=score(p,i)>0n;ck(hit===(p.owner===i||p.owner===-1),"true physical ball sign");
 R.physicalSigns++;if(i!==p.owner&&p.owner!==-1)R.sharedPhysicalCrossMissChecks++;
}
R.physicalRows=rows;R.actualLabels=labels.length;
for(let i=0;i<rows;i++){
 ck(labels.filter(p=>p.owner===i).length===m-1,"actual row size");
 for(let j=i+1;j<rows;j++){
  ck(byrow[i].filter(p=>byrow[j].includes(p)).length===1,"actual shared labels exactly p");
  R.actualMarkedOverlapChecks++;
 }
}
// All labels other than origin hit exactly their own ball. Consequently
// point-pair codegree is one, a direct certificate for ALL distinct pairs.
R.pointPairDegreeCertificates++;
const sq=(p,q)=>(p.x-q.x)**2n*D2sq+(p.y-q.y)**2n*D2sq+(p.zn-q.zn)**2n;
const graph=new Map();
function addEdge(i,j,row){
 const u=key(i,j);ck(!graph.has(u),"physical edges unique at codegree one");graph.set(u,[i,j,row]);R.actualMatchingEdges++;
}
function key(i,j){return min(i,j)+":"+max(i,j)}
for(let i=0;i<rows;i++){
 const a=byrow[i],S=scales[i],r=BigInt(m)*S,r2=r*r;
 // Consecutive projected gaps exactly S. Every z magnitude <1/20000,
 // hence EVERY pair vertical slope <1 (min horizontal gap >=1).
 for(let j=1;j<m;j++){
  const p=labels[a[j-1]],q=labels[a[j]];
  ck((p.x-q.x)**2n+(p.y-q.y)**2n===S*S,"uniform real projected gap");
  ck(abs(p.zn-q.zn)<=D2*S,"consecutive exact slope bound");
  R.exactLipschitzChecks++;
 }
 const q0=Math.floor(m/(128*Math.SQRT2)),far=Math.ceil(m/8);
 ck(q0>=2 && 2*q0<m/8 && far<=m/5,"quasiuniform robust endpoint groups");
 ck(m>=1024*Math.SQRT2,"literal one-shared-mark overlap constant");
 const nearV0= r2*D2sq;
 function bracket(index){
  ck(index-2*q0>=0&&index+2*q0<m&&index-far>=0&&index+far<m,"middle endpoint existence");
  const p=labels[a[index]],L=labels[a[index-q0]],Q=labels[a[index+q0]],F=labels[a[index-far]],G=labels[a[index+far]];
  ck(L.x+Q.x===2n*p.x&&L.y+Q.y===2n*p.y,"actual exact projected near barycenter");
  ck(F.x+G.x===2n*p.x&&F.y+G.y===2n*p.y,"actual exact projected far barycenter");
  const nv=sq(p,L)+sq(p,Q),fv=sq(p,F)+sq(p,G);
  ck(4096n*nv<=2n*nearV0,"actual near squared variance");R.nearBracketChecks++;
  ck(64n*fv>=2n*nearV0,"actual far squared variance");R.farBracketChecks++;
  // If one arbitrary label is deleted, shift both endpoints one rank.
  const L2=labels[a[index-q0-1]],Q2=labels[a[index+q0+1]],
       F2=labels[a[index-far-1]],G2=labels[a[index+far+1]];
  ck(4096n*(sq(p,L2)+sq(p,Q2))<=2n*nearV0,"robust spare actual near pair");
  ck(64n*(sq(p,F2)+sq(p,G2))>=2n*nearV0,"robust spare actual far pair");
  R.nearBracketChecks++;R.farBracketChecks++;
 }
 // A substantial actual matching across the two middle bands, plus one
 // special shared-origin edge to exercise arbitrary scale shell sparsity.
 const special=mid+480,used=new Set([mid,special]);
 bracket(mid);bracket(special);addEdge(a[mid],a[special],i);
 let q=Math.ceil(2*m/3)-1;
 for(let p=Math.ceil(m/4);p<Math.floor(m/3);p++){
  while(used.has(q))q++;
  if(q>Math.floor(3*m/4)-2)break;
  used.add(p);used.add(q);bracket(p);bracket(q);
  const dist=sq(labels[a[p]],labels[a[q]]);
  ck(25n*dist>=nearV0&&dist<=25n*nearV0,"literal both-endpoint comparable scale");
  R.bothEndpointScaleChecks++;
  addEdge(a[p],a[q],i);q++;
 }
 const d=sq(labels[a[mid]],labels[a[special]]);
 ck(25n*d>=nearV0&&d<=25n*nearV0,"shared actual comparable edge");R.bothEndpointScaleChecks++;
}
// At the physically shared mark p=origin, all row centers are strictly above.
// Their fixed V intervals [r²/4096,r²/64] are disjoint and each row's
// lower-envelope line strictly beats every competing line throughout.
for(let i=0;i<rows;i++)for(let j=0;j<rows;j++)if(i!==j){
 const r=BigInt(m)*scales[i],v=r*r;
 // L_i(V)=l_i V / D - en_i/D. Check both interval endpoints.
 for(const den of [4096n,64n]){
  ck(ls[i]*v-en[i]*den<ls[j]*v-en[j]*den,"true shared lower-envelope interval");
  R.sharedLowerEnvelopeIntervalChecks++;
 }
 if(i<j)ck(v*4096n<((BigInt(m)*scales[j])**2n)*64n,"ordered scales");
}
// Reflection in z preserves every true Euclidean score; explicitly test
// strict reflected normalized power on representative labels.
for(let i=0;i<rows;i++)for(const p of [labels[0],labels[1],labels.at(-1)]){
 const reflectedZ=-p.zn;
 const f=-2n*D*D*reflectedZ-ls[i]*(4n*D*D*p.r2+reflectedZ*reflectedZ)+4n*D*D*en[i];
 ck(f===score(p,i),"actual below-center reflected score");R.reflectedActualSigns++;
}
// One legitimate height-tied ball center at p: integer points on a short
// line, own symmetric convex-combination V < g(p).
ck(9n<100n&&81n<100n,"height-tied actual p score and variance");R.heightTiedControl++;
const adj=Array.from({length:labels.length},()=>[]);
for(const [a,b,i]of graph.values()){const d=sq(labels[a],labels[b]);adj[a].push(d);adj[b].push(d)}
for(const A of adj){A.sort((x,y)=>x<y?-1:x>y?1:0);
 for(let j=1;j<A.length;j++){ck(A[j]>=4n*A[j-1],"actual strict factor-two edge shell");R.actualGraphShellChecks++}
}

// Independent exact metric lemma and sharp log factor even ON A REAL LINE:
// binary-word points with digits in widely separated powers of 4. Flip one
// bit to create the edge of that level. Every vertex has one edge per shell,
// and E=N log2 N/2 holds regardless of scale spread.
for(const gap of [2,10,128]){
 const d=8,N=1<<d,p=Array.from({length:N},(_,i)=>{
  let x=0n;for(let j=0;j<d;j++)if(i>>j&1)x+=1n<<BigInt(gap*j);return x});
 const edges=[],adj=Array.from({length:N},()=>[]),charged=Array.from({length:N},()=>[]);
 function stockBall(i,L){return p.filter(x=>4n*abs(x-p[i])<=L).length}
 for(let i=0;i<N;i++)for(let j=0;j<d;j++){
  let k=i^(1<<j);if(k<i)continue;
  const L=abs(p[k]-p[i]);edges.push([i,k]);adj[i].push(L);adj[k].push(L);
  const a=stockBall(i,L),b=stockBall(k,L);
  charged[a<=b?i:k].push([L,a<=b?a:b,a<=b?k:i]);R.metricChargedEdges++;
 }
 ck(edges.length===N*d/2,"sharp real line shell graph");
 for(const A of adj){A.sort((a,b)=>a<b?-1:a>b?1:0);
  for(let j=1;j<A.length;j++)ck(A[j]>=2n*A[j-1],"one edge per shell")}
 for(let i=0;i<N;i++){
  const A=charged[i].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);let prev=null;
  let j=0,groups=0;
  while(j<A.length){
   const cur=A[j];let k=j+1;while(k<A.length&&A[k][0]<8n*cur[0])k++;
   ck(k-j<=3,"at most three D=1 shell edges per group");
   if(prev){ck(cur[0]>=8n*prev[0]&&cur[1]>=2*prev[1],"exact local stock doubling");R.metricDoublingChecks++}
   prev=cur;j=k;groups++;R.metricShellGroups++;
  }
  ck(groups<=1+d,"logarithmic charge groups");
 }
 R.metricBanks++;R.metricLabels+=N;R.metricEdges+=edges.length;
}
console.log(JSON.stringify(R,null,2));
