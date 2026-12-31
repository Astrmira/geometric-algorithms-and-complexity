// Actual ball incidence controls for restriction to a distinct-label stock
// sample. Pair codegree counts indexed rows, including identical samples.
function assert(x,m){if(!x)throw Error(m)}
const P=[];for(let x=0;x<14;x++)for(let y=0;y<13;y++)for(let z=0;z<2;z++)P.push([x,y,z]);
const S=P.map((p,i)=>(p[0]+p[1]+p[2])%2===0),N=P.length;
function inside(p,c,r2){return p.reduce((s,x,i)=>s+(x-c[i])**2,0)<r2}
const rows=[];for(let x=1;x<14;x+=2)for(let y=1;y<13;y+=2)for(const r2 of [13,21,34,51]){
 const c=[x,y,0],I=P.map((p,i)=>inside(p,c,r2)?i:-1).filter(i=>i>=0);
 if(I.length>=24)rows.push(I)
}
function co(bank){const m=new Map();for(const I of bank)for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){
 const k=I[i]+":"+I[j];m.set(k,(m.get(k)||0)+1)}return m}
const sampled=rows.map(I=>I.filter(i=>S[i])),C=co(rows),D=co(sampled);
for(const [p,l] of D)assert(l<=C.get(p),"actual pair codegree cannot rise");
const stockControl={N,m:S.filter(Boolean).length,M:rows.length,originalPairs:C.size,samplePairs:D.size,lambda:Math.max(...C.values()),sampleLambda:Math.max(...D.values()),minRow:Math.min(...rows.map(I=>I.length)),minSample:Math.min(...sampled.map(I=>I.length))};
// Strict true line-ball intervals with exact endpoints at half-grid; a
// radius between consecutive sites implements each requested interval.
const Q=Array.from({length:900},(_,i)=>4*i),sample=q=>(q/4)%2===0;
function row(a,b){const c=2*(a+b),r=2*(b-a)+1;return Q.map((x,i)=>Math.abs(x-c)<r?i:-1).filter(i=>i>=0)}
const rel=[];for(let a=0;a+79<Q.length;a+=70)rel.push(row(a,a+79));
const rs=rel.map(A=>A.filter(i=>sample(Q[i])));let pairChecks=0,maxFull=0,maxSample=0;
for(let i=0;i<rel.length;i++)for(let j=i+1;j<rel.length;j++){
 const A=rel[i].filter(x=>rel[j].includes(x)).length,B=rs[i].filter(x=>rs[j].includes(x)).length;
 assert(A<=10&&B<=5&&B<rs[i].length&&B<rs[j].length,"actual relative overlap and indexed distinctness");
 assert(2*B<=A+1,"balanced physical intersection discrepancy");maxFull=Math.max(maxFull,A);maxSample=Math.max(maxSample,B);pairChecks++;
}
const old=[row(0,20),row(0,21)],news=old.map(A=>A.filter(i=>sample(Q[i])));
assert(old[0].length!==old[1].length&&news[0].join(",")===news[1].join(","),"actual indexed duplicate after sampling");
const dupC=co(old),dupD=co(news);assert([...dupD.values()].every(x=>x===2)&&[...dupD].every(([p,l])=>l<=dupC.get(p)),"duplicate counted twice");
const answer={stockControl,relative:{rows:rel.length,pairChecks,maxFull,maxSample,minSample:Math.min(...rs.map(x=>x.length))},duplicate:{fullSizes:old.map(x=>x.length),sampleSizes:news.map(x=>x.length),samplePairs:dupD.size}};
if(typeof module!=="undefined")module.exports=answer;if(typeof console!=="undefined")console.log(JSON.stringify(answer,null,2));
