// Exact C5 pair blocker catalog and shallow conflict sunflower transfer.
// Input JSON array of {label,P} integer coords, optionally rational strings "num/den".
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function integ(P){let rows=P.map(p=>p.map(s=>String(s).split('/').map(BigInt))),D=1n;for(let p of rows)for(let x of p)if(x.length>1)D=D*x[1]/gcd(D,x[1]);return rows.map(p=>p.map(x=>x[0]*(D/(x[1]||1n))))}
function* comb(A,k,l=0,J=[]){if(!k){yield J;return}for(let i=l;i<=A.length-k;i++)yield*comb(A,k-1,i+1,[...J,A[i]])}
const mask=J=>J.reduce((m,i)=>m|1<<i,0),pc=m=>m?1+pc(m&(m-1)):0,sub=(a,b)=>a.map((x,i)=>x-b[i]),sq=x=>x.reduce((s,y)=>s+y*y,0n);
function d3([a,b,c]){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function d4([a,b,c,d]){const m=(i,j)=>a[i]*b[j]-a[j]*b[i],z=(i,j)=>c[i]*d[j]-c[j]*d[i];return m(0,1)*z(2,3)-m(0,2)*z(1,3)+m(0,3)*z(1,2)+m(1,2)*z(0,3)-m(1,3)*z(0,2)+m(2,3)*z(0,1)}
function det(P,J,sphere){let a=P[J[0]],M=J.slice(1).map(i=>{let x=sub(P[i],a);if(sphere)x.push(sq(x));return x});return sphere?d4(M):d3(M)}
function getCatalog(P,L){let all=new Set,checks=0;for(let J of comb(L,4)){let a=sg(det(P,J,false)),inside=[];assert(a,'affine GP');for(let i of L)if(!J.includes(i)){let b=sg(det(P,[...J,i],true));checks++;assert(b,'sphere GP');if(a*b<0)inside.push(i)}if(inside.length>5)continue;
 for(let k=2;k<=5;k++)if(inside.length<=k&&k-inside.length<=4)for(let F of comb(J,k-inside.length))all.add(mask([...inside,...F]));
 }return {all,checks}}
function project(P,p,q,L){let d=sub(P[q],P[p]),K=d.findIndex(x=>x!==0n),U=(K+1)%3,V=(K+2)%3,t=BigInt(sg(d[K]));
 let rows=new Map;
 for(let i of L)if(i!==p&&i!==q){let e=sub(P[i],P[p]);rows.set(i,[(2n*(d[K]*e[U]-e[K]*d[U]))*t,(2n*(d[K]*e[V]-e[K]*d[V]))*t,(d[K]*sq(e)-e[K]*sq(d))*t])}
 return rows}
const rat=(a,b)=>b<0n?[-a,-b]:[a,b],cmp=(a,b)=>sg(a[0]*b[1]-a[1]*b[0]);
function fm(C){let low=null,high=null,lo=[],hi=[];
 function put(a,t){if(!a)return t>0n;let r=rat(t,a);if(a>0n){if(!high||cmp(r,high)<0)high=r}else if(!low||cmp(r,low)>0)low=r;return !high||!low||cmp(low,high)<0}
 for(let [a,b,t] of C)if(b>0n)hi.push([a,b,t]);else if(b<0n)lo.push([a,b,t]);else if(!put(a,t))return false;
 for(let a of lo)for(let b of hi)if(!put(b[1]*a[0]-a[1]*b[0],b[1]*a[2]-a[1]*b[2]))return false;return true}
const det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
function conflict(rows,J){let [a,b,c]=J.map(i=>rows.get(i)),w=[det2(b,c),det2(c,a),det2(a,b)];assert(w.every(x=>x!==0n),'projected normals parallel');if(!(w.every(x=>x>0n)||w.every(x=>x<0n)))return null;if(w[0]<0n)w=w.map(x=>-x);
 let rhs=w[0]*a[2]+w[1]*b[2]+w[2]*c[2];assert(rhs!==0n,'three projected boundaries concurrent');return rhs<0n?w:null}
function each({label,P}){
 P=integ(P);let n=P.length,L=P.map((_,i)=>i),{all,checks}=getCatalog(P,L),fullMask=mask(L),counts=[0,0,0,0,0,0],summary={label,n,catalogChecks:checks,counts,minimalSets:[0,0,0,0],minimalFeasibilityChecks:0,skipDominated:0,conflictTests:0,sunflowerTriples:0,shallowByDepth:[0,0,0,0],sunflowerByDepth:[0,0,0,0],witnesses:[],sampleChecks:0};
 for(let m of all)counts[pc(m)]++;
 for(let [p,q] of comb(L,2)){
  let own=(1<<p)|(1<<q),other=L.filter(i=>i!==p&&i!==q),rows=project(P,p,q,L),test=(D,retained=fullMask)=>fm([...rows].filter(([i])=>!(D>>i&1)&&(retained>>i&1)).map(([,r])=>r)),ms=[];
  let from=[...all].filter(s=>(s&own)===own).map(s=>s^own).sort((a,b)=>pc(a)-pc(b)||a-b);
  let wanted=[];for(let D of from)if(!wanted.some(F=>(F&D)===F))wanted.push(D);
  for(let r=0;r<=3;r++)for(let D of comb(other,r)){let m=mask(D);if(ms.some(F=>(F&m)===F)){summary.skipDominated++;continue}summary.minimalFeasibilityChecks++;if(test(m)){ms.push(m);summary.minimalSets[r]++;}}
  assert(JSON.stringify(ms.slice().sort((a,b)=>a-b))===JSON.stringify(wanted.slice().sort((a,b)=>a-b)),'minimal blocker two methods disagree');
  if(ms.includes(0)||ms.length<3)continue;
  let sfDepth=99,shDepth=99,sunflower=null,branch=null;
  for(let F of comb(ms,3)){let [a,b,c]=F,ab=a&b;if(ab!==(a&c)||ab!==(b&c))continue;summary.sunflowerTriples++;let r=Math.max(...F.map(pc));if(r<sfDepth){sfDepth=r;sunflower={F,core:ab};}}
  for(let J of comb(other,3)){
    summary.conflictTests++;let w=conflict(rows,J);if(!w)continue;let C=mask(J),Ds=J.map(i=>ms.find(D=>(D&C)===(1<<i)));if(Ds.some(d=>d===undefined))continue;
    let r=Math.max(...Ds.map(pc));if(r<shDepth){shDepth=r;branch={J,Ds,w:w.map(String)};}
  }
  if(sfDepth<99)assert(shDepth<=sfDepth,'sunflower did not force conflict');
  for(let r=1;r<=3;r++){if(sfDepth<=r)summary.sunflowerByDepth[r]++;if(shDepth<=r)summary.shallowByDepth[r]++}
  if(!branch)continue;
  let C=mask(branch.J),E=(branch.Ds.reduce((s,d)=>s|d,0))&~C,must=own|C;assert(pc(E)<=3*shDepth-3&&!(E&must),'deletion size');
  let retained=fullMask&~E;assert(!test(0,retained),'not missing');for(let i of other)if(retained>>i&1)assert(test(1<<i,retained)===branch.J.includes(i),'not exactly strong');
  for(let s=0;s<4;s++){
    let J=other.filter(i=>!(E>>i&1)&&!(must>>i&1)&&((i*157+s*89)%7)<s+2),M=must|mask(J);
    assert(!test(0,M),'sample missing');summary.sampleChecks++;
    for(let i of other)if(M>>i&1){assert(test(1<<i,M)===branch.J.includes(i),'sample strong');summary.sampleChecks++}
  }
  let sfWitness=null;if(sunflower){
    let petals=sunflower.F.map(D=>D^sunflower.core),found=null;
    for(let a of other.filter(i=>petals[0]>>i&1))for(let b of other.filter(i=>petals[1]>>i&1))for(let c of other.filter(i=>petals[2]>>i&1)){let w=conflict(rows,[a,b,c]);if(w&&!found)found={J:[a,b,c],w:w.map(String)}}
    assert(found,'sunflower explicit Helly triple absent');let E=(sunflower.F.reduce((s,d)=>s|d,0))&~mask(found.J),retained=fullMask&~E;assert(!test(0,retained),'sunflower missing');for(let i of found.J)assert(test(1<<i,retained),'sunflower unlocker');
    sfWitness={...sunflower,...found,E,depth:sfDepth}
  }
  summary.witnesses.push({p,q,depth:shDepth,mins:ms,branch,E,sfWitness});
 }
 return summary
}
const fs=require('fs');const stocks=process.argv.slice(2).flatMap(s=>{let a=JSON.parse(fs.readFileSync(s,'utf8'));return Array.isArray(a)?a:[a]});console.log(JSON.stringify(stocks.map(each),null,2));