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

const choose=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return a};
function each({label,P}){
 P=integ(P);let n=P.length,L=P.map((_,i)=>i),{all,checks}=getCatalog(P,L),summary={label,n,catalogChecks:checks,pairChecks:0,deleteChecks:0,conflictChecks:0,transversalChecks:0,coverChecks:0,coefficientChecks:0,phiHist:[{},{}],M:[0,0],pairMax:[0,0],sharp:[0,0],actualB:[0,0],pairSum:[0,0],graphs:[0,0],graphSizes:[{},{}]};
 for(let a of all)if(pc(a)===4||pc(a)===5)summary.actualB[pc(a)-4]++;
 for(let [p,q] of comb(L,2)){
  summary.pairChecks++;let own=(1<<p)|(1<<q),other=L.filter(i=>i!==p&&i!==q),rows=project(P,p,q,L),test=D=>fm([...rows].filter(([i])=>!(D>>i&1)).map(([,r])=>r)),ms=[],Dlist=[];
  let from=[...all].filter(s=>(s&own)===own).map(s=>s^own).sort((a,b)=>pc(a)-pc(b)||a-b),wanted=[];
  for(let D of from)if(!wanted.some(F=>(F&D)===F))wanted.push(D);
  for(let d=0;d<=3;d++)for(let D of comb(other,d)){let m=mask(D),good=test(m);summary.deleteChecks++;
   assert(good===wanted.some(w=>(w&m)===w),'physical trace vs full deletion FM');
   Dlist.push({m,d,good});if(good&&!ms.some(F=>(F&m)===F))ms.push(m);
  }
  let conflicts=[];for(let J of comb(other,3)){summary.conflictChecks++;let w=conflict(rows,J);if(w)conflicts.push(J);}
  const coeff=r=>Dlist.filter(D=>D.good&&D.d<=r).reduce((s,D)=>s+((r-D.d)%2?-1:1)*choose(n-4-D.d,r-D.d),0);let p1=coeff(1),p2=coeff(2);
  for(let r=2;r<=3;r++){
   let index=r-2,mr=ms.filter(x=>pc(x)<=r),ds=Dlist.filter(D=>D.d<=r),G=new Set,shallow=false,dcounts=Array(r+1).fill(0);
   for(let {d,good} of ds)if(good)dcounts[d]++;
   let phi=dcounts.reduce((s,d,j)=>s+d*((r-j)%2?-1:1)*choose(n-4-j,r-j),0);summary.coefficientChecks++;assert(phi>=0&&phi<=choose(r+2,2),'binomial coefficient');
   summary.pairSum[index]+=phi;
   for(let J of conflicts){let C=mask(J),missing=J.filter(i=>!mr.some(D=>(D&C)===(1<<i)));if(!missing.length){shallow=true;break;}
    let e=C^(1<<missing[0]);assert(mr.every(D=>D&e),'pair transversal');summary.transversalChecks++;G.add(e);
   }
   if(shallow){summary.M[index]++;continue;}
   summary.graphs[index]++;summary.graphSizes[index][G.size]=(summary.graphSizes[index][G.size]||0)+1;
   for(let D of ds){assert(D.good===[...G].every(e=>!!(D.m&e)),'graph/actual deletion disagreement');summary.coverChecks++;}
   summary.phiHist[index][phi]=(summary.phiHist[index][phi]||0)+1;summary.pairMax[index]=Math.max(summary.pairMax[index],phi);
   assert(phi<=(r===2?4:6),'no shallow bound'); if(r===2){assert(2*phi+p1<=8,'mixed 4');summary.mixed4=(summary.mixed4||0)+1;summary.mixed4Tight=(summary.mixed4Tight||0)+(2*phi+p1===8?1:0);}else {assert(4*phi+2*p2+p1<=24,'mixed 5');summary.mixed5=(summary.mixed5||0)+1;summary.mixed5Tight=(summary.mixed5Tight||0)+(4*phi+2*p2+p1===24?1:0);}
   if(phi===(r===2?4:6))summary.sharp[index]++;
   if(r===2&&phi===4){assert(G.size===2,'r2 exact 2K2');let [e,f]=[...G];assert(!(e&f),'2K2 overlap');}
   if(!mr.length)continue;
   let T0=mr[0],t=pc(T0),J=other.filter(i=>T0>>i&1),outside=other.filter(i=>!(T0>>i&1)),coef=0;
   for(let a=0;a<1<<t;a++){let U=mask(J.filter((x,j)=>a>>j&1));if([...G].some(e=>(e&U)===e))continue;
    let N=0;for(let e of G)if(e&U)N|=e&~T0;let e=t-pc(U)+pc(N),k=r-e,h=pc(U)-2;
    assert(e>=t,'minimum cover');
    if(k>=0)coef+=h===-2?k+1:h===-1?1:(k%2?-1:1)*choose(h,k);
   }
   assert(phi===coef,'graph conditional coefficient disagree');summary.coefficientChecks++;
  }
 }
 return summary
}

const fs=require("fs");const stocks=process.argv.slice(2).flatMap(f=>{let x=JSON.parse(fs.readFileSync(f,"utf8"));return Array.isArray(x)?x:[x]});console.log(JSON.stringify(stocks.map(each),null,2));
