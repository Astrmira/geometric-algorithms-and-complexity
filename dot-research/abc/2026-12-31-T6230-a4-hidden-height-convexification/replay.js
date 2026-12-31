function main(){
const P=[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]].map(p=>p.map(BigInt)),n=P.length,aId=2,bId=9;
const sg=x=>x<0n?-1:x>0n?1:0,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(!b)throw Error("division by zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),eq=(p,q)=>!cp(p[0],q[0])&&!cp(p[1],q[1]),area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
let stats={constraints:0,exposureClips:0,arrangementLines:0,splits:0,detSigns:0,traceSignReads:0,traceMasks:0,strictExposureChecks:0};
function lin(ids,cs){let z=[0n,0n,0n];for(let [t,i] of ids.entries()){if(i===aId)z[0]+=cs[t];else if(i===bId)z[1]+=cs[t];else z[2]+=cs[t]*P[i][2]}return z}
function val(p,l){let [x,y]=p;return R(l[0]*x[0]*y[1]+l[1]*y[0]*x[1]+l[2]*x[1]*y[1],x[1]*y[1])}
function signs(poly,l){return poly.map(p=>{let [x,y]=p;return sg(l[0]*x[0]*y[1]+l[1]*y[0]*x[1]+l[2]*x[1]*y[1])})}
function clip(poly,l){
 let out=[],v=poly.map(p=>val(p,l));
 for(let i=0;i<poly.length;i++){
 let j=(i+1)%poly.length,p=poly[i],q=poly[j],s=sg(v[i][0]),t=sg(v[j][0]);if(s>=0)out.push(p);
 if(s*t<0){let r=dv(v[i],su(v[i],v[j]));out.push(p.map((x,k)=>ad(x,mu(r,su(q[k],x)))))}
 }
 out=out.filter((p,i)=>!i||!eq(p,out[i-1]));if(out.length>1&&eq(out[0],out.at(-1)))out.pop();return out
}
let constraints=[],trips=[],quads=[],qIndex=new Map();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 let D=area(i,j,k);if(!D)throw Error("projection degenerate");trips.push([i,j,k,sg(D)]);
 for(let l=k+1;l<n;l++){let ids=[i,j,k,l],c=lin(ids,[-area(j,k,l),area(i,k,l),-area(i,j,l),area(i,j,k)]);qIndex.set(ids.join(","),quads.length);quads.push({ids,c})}
}
for(let i=0;i<n;i++)for(let [j,k,l,d] of trips)if(![j,k,l].includes(i)){
 let D=area(j,k,l),s=BigInt(sg(D)),w=[area(k,l,i)*s,area(l,j,i)*s,area(j,k,i)*s];if(w.some(x=>x<=0n))continue;
 let c=lin([i,j,k,l],[-abs(D),...w]);constraints.push({ids:[i,j,k,l],c});
}
stats.constraints=constraints.length;
let bounds=Array.from({length:2},()=>[null,null]),boundWitness=Array.from({length:2},()=>[null,null]);
for(let {ids,c} of constraints)for(let j=0;j<2;j++)if(c[j]&&!c[1-j]){let v=R(-c[2],c[j]),k=c[j]>0n?0:1;if(bounds[j][k]===null||(k===0?cp(v,bounds[j][k])>0:cp(v,bounds[j][k])<0)){bounds[j][k]=v;boundWitness[j][k]=ids}}
if(bounds.flat().some(x=>x===null))throw Error("unbounded domain");
let [[xmin,xmax],[ymin,ymax]]=bounds,domain=[[xmin,ymin],[xmax,ymin],[xmax,ymax],[xmin,ymax]];
for(let {c} of constraints){let S=signs(domain,c);if(S.some(x=>x<0)){if(!S.some(x=>x>0))throw Error("empty strict feasible region");domain=clip(domain,c);stats.exposureClips++}}
let lines=quads.filter(Q=>{let s=signs(domain,Q.c);return s.includes(1)&&s.includes(-1)});stats.arrangementLines=lines.length;
let cells=[domain];
for(let Q of lines){let next=[];for(let poly of cells){let s=signs(poly,Q.c);if(s.includes(1)&&s.includes(-1)){next.push(clip(poly,Q.c),clip(poly,Q.c.map(x=>-x)));stats.splits++}else next.push(poly)}cells=next}
function centroid(poly){return [0,1].map(j=>dv(poly.reduce((s,p)=>ad(s,p[j]),R(0n)),R(BigInt(poly.length))))}
let triReads=trips.map(([i,j,k,s])=>{
 let reads=[];
 for(let l=0;l<n;l++)if(![i,j,k].includes(l)){let ids=[i,j,k,l],par=1;for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)if(ids[u]>ids[v])par=-par;
 reads.push({l,idx:qIndex.get(ids.slice().sort((a,b)=>a-b).join(",")),s:s*par})}
 return {ties:[i,j,k],reads}
});
function oracle(sample){
 for(let Q of constraints){if(val(sample,Q.c)[0]<=0n)throw Error("not all exposed");stats.strictExposureChecks++}
 let [x,y]=sample,XX=x[0]*y[1],YY=y[0]*x[1],DD=x[1]*y[1],ori=quads.map(Q=>{let [a,b,c]=Q.c,S=sg(a*XX+b*YY+c*DD);stats.detSigns++;if(!S)throw Error("cell centroid not generic");return S});
 let E=Array.from({length:n},()=>new Uint8Array(n)),expo=new Set(),pairCount=0;
 for(let {ties,reads} of triReads){let L=[];for(let q of reads){if(ori[q.idx]*q.s<0)L.push(q.l);stats.traceSignReads++}
 if(L.length>4)continue;
 for(let t=0;t<8;t++){let S=[...L,...ties.filter((_,j)=>t>>j&1)];if(S.length>4)continue;stats.traceMasks++;if(S.length===1)expo.add(S[0]);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let a=S[i],b=S[j];if(!E[a][b]){E[a][b]=E[b][a]=1;pairCount++}}}
 }
 if(expo.size!==n)throw Error("not actually all exposed");
 let missing=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!E[i][j])missing.push([i,j]);
 if(pairCount+missing.length!==n*(n-1)/2)throw Error("bad pair count");
 return {pairCount,missing};
}
let hist={},best=-1,bestSample=null,cellData=[];
for(let poly of cells){let sample=centroid(poly),O=oracle(sample);hist[O.pairCount]=(hist[O.pairCount]??0)+1;if(O.pairCount>best){best=O.pairCount;bestSample=sample.map(a=>a.map(String))}
 cellData.push({sample:sample.map(a=>a.map(String)),F4:O.pairCount,missing:O.missing})
}
if(best!==77)throw Error("Unexpected max "+best);
return {P:P.map(p=>p.map(String)),moving:[aId,bId],bounds:bounds.map(v=>v.map(w=>w.map(String))),boundWitness,domain:domain.map(p=>p.map(q=>q.map(String))),arrangementLines:lines.map(Q=>({ids:Q.ids,c:Q.c.map(String)})),hist,best,bestSample,cellCount:cells.length,stats,cellData}
}
console.log(JSON.stringify(main(),null,2));