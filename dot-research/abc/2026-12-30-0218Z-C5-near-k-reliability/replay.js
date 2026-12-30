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

const cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function cellEuler(N,r,equator=-1){
 const m=N.length,A=Array.from({length:m},(_,i)=>i),cells=[new Map,new Map,new Map];let signs=0;
 for(let [i,j] of comb(A,2)){let v=cross3(N[i],N[j]),z=(1<<i)|(1<<j);assert(v.some(c=>c!==0n),'parallel normals');
  let neg=0,pos=0;
  for(let k of A)if(k!==i&&k!==j){let s=sg(dot3(v,N[k]));signs++;assert(s,'three normals dependent');if(s<0)neg|=1<<k;else pos|=1<<k;}
  for(let m0 of [neg,pos])for(let a of [-1,0,1])for(let b of [-1,0,1]){
    let M=m0,Z=0;if(a<0)M|=1<<i;else if(a===0)Z|=1<<i;if(b<0)M|=1<<j;else if(b===0)Z|=1<<j;
    if(equator>=0&&(M>>equator&1))continue;
    let dep=pc(M),dim=2-pc(Z);assert(dim>=0,'dim');
    if(dep<=r)cells[dim].set(M+','+Z,dep)
  }
 }
 let χ=[],Φ=[],acc=0;for(let k=0;k<=r;k++){let cnt=cells.map(M=>[...M.values()].filter(j=>j<=k).length),e=cnt[0]-cnt[1]+cnt[2];χ.push(e);acc+=e;Φ.push(acc)}
 return {χ,Φ,cellCounts:cells.map(M=>M.size),signs}
}
function reliability(mins,r){let M=new Map;for(let D of mins){if(pc(D)>r)continue;let delta=new Map([[D,1]]);for(let [E,c] of M){let I=E|D;if(pc(I)<=r)delta.set(I,(delta.get(I)||0)-c)}for(let [I,c] of delta){let v=(M.get(I)||0)+c;if(v)M.set(I,v);else M.delete(I)}}
 let F=[];for(let i=0;i<=r;i++)F.push([...M].reduce((s,[D,c])=>s+c*Math.max(0,i+1-pc(D)),0));return F
}
function allTrace(P,L,kmax){
 let B=Array.from({length:kmax+1},()=>new Set),h=Array.from({length:kmax+1},()=>new Set),full=Array.from({length:kmax+1},()=>new Set),checks=0,B0=new Set;
 const add=(S,j=0)=>{let m=mask(S);if(pc(m)<=kmax)B[pc(m)].add(m)};
 for(let J of comb(L,4)){let s=sg(det(P,J,false)),inside=[],outside=[];assert(s,'affine GP');for(let i of L)if(!J.includes(i)){let t=sg(det(P,[...J,i],true));checks++;assert(t,'sphere GP');(s*t<0?inside:outside).push(i)}
  for(let T of [inside,outside])for(let d=0;d<=Math.min(4,kmax-T.length);d++)for(let U of comb(J,d)){let m=mask([...T,...U]);full[pc(m)].add(m);if(T===inside){add([...T,...U]);B0.add(m)}}
 }
 let sphereOnly=B.map(s=>s.size);
 for(let J of comb(L,3)){let neg=[],pos=[];for(let i of L)if(!J.includes(i)){let s=sg(det(P,[...J,i],false));assert(s,'plane GP');(s<0?neg:pos).push(i)}
  for(let T of [neg,pos])for(let d=0;d<=Math.min(3,kmax-T.length);d++)for(let U of comb(J,d)){let m=mask([...T,...U]);h[pc(m)].add(m);full[pc(m)].add(m);add([...T,...U])}
 }
 assert(B.every((x,i)=>x.size===sphereOnly[i]),'equator adds near traces unexpectedly');return {B,h,full,checks}
}
function each({label,P}){
 P=integ(P);let n=P.length,L=P.map((_,i)=>i),rmax=3,kmax=rmax+2,{B,h,full,checks}=allTrace(P,L,kmax);
 let sums=[0,0,0,0],Ψ=[0,0,0,0],sphereSums=[0,0,0,0],pairChecks=0,planeChecks=0,eulerSigns=0,phiMax=[0,0,0,0],minsCounts=[0,0,0,0],bothMono=0,positiveExcess=[0,0,0,0];
 let traceMasks=B.slice(2).flatMap(x=>[...x]);
 for(let [p,q] of comb(L,2)){
  let own=(1<<p)|(1<<q),rows=project(P,p,q,L),N=[...rows.values()].map(([a,b,c])=>[-a,-b,c]),eq=N.length,origMasks=traceMasks.filter(m=>(m&own)===own).map(m=>m^own).sort((a,b)=>pc(a)-pc(b)||a-b),mins=[];
  for(let D of origMasks)if(!mins.some(E=>(D&E)===E)){mins.push(D);minsCounts[pc(D)]++}
  let f=reliability(mins,rmax),actual=cellEuler([...N,[0n,0n,1n]],rmax,eq),S2=cellEuler(N,rmax);
  assert(JSON.stringify(f)===JSON.stringify(actual.Φ),'near reliability vs Euler '+label+' '+p+' '+q+' '+f+' '+actual.Φ);
  let both= mins.length<=2;if(both)bothMono++;
  for(let i=0;i<=rmax;i++){assert(f[i]>=0,'negative cumulative');if(both)assert(f[i]<=i+1,'two-minimum bound');sums[i]+=f[i];sphereSums[i]+=S2.Φ[i];phiMax[i]=Math.max(phiMax[i],f[i]);if(f[i]>i+1)positiveExcess[i]++}
  pairChecks++;eulerSigns+=actual.signs+S2.signs;
 }
 for(let p of L){let rest=L.filter(i=>i!==p),N=rest.map(i=>sub(P[i],P[p])),conflicts=[];
  for(let J of comb(rest,4)){let w=J.map((_,i)=>(i%2?-1n:1n)*d3(J.filter((_,k)=>k!==i).map(j=>sub(P[j],P[p]))));planeChecks++;assert(w.every(x=>x!==0n),'plane GP');if(w.every(x=>x>0n)||w.every(x=>x<0n))conflicts.push(mask(J))}
  let mins=[];for(let r=0;r<=rmax;r++)for(let J of comb(rest,r)){let D=mask(J);if(mins.some(E=>(E&D)===E))continue;if(conflicts.every(F=>F&D))mins.push(D)}
  let f=reliability(mins,rmax),actual=cellEuler(N,rmax);assert(JSON.stringify(f)===JSON.stringify(actual.Φ),'North pair reliability vs Euler');for(let i=0;i<=rmax;i++)Ψ[i]+=f[i];eulerSigns+=actual.signs;
 }
 let result=[],err=n;for(let j=1;j<=kmax-1;j++)assert(h[j].size===(Ψ[j-1]||0)+(Ψ[j-2]||0)+2-2*j*j,'halfspace Ψ exact identity');
 for(let k=2;k<=kmax;k++){
  let hprev=h[k-1].size;err+=Ψ[k-2]-(k-1)*n-k*(k-1)/2+1-hprev;
  let clean=sums[k-2]-Ψ.slice(0,k-2).reduce((a,b)=>a+b,0)-(k*(k-1)/2-1)*(n-k+1);assert(clean===B[k].size,'clean identity');let pred=sums[k-2]+err;assert(pred===B[k].size,'near transfer identity '+label+' '+JSON.stringify({k,pred,b:B[k].size,err,sum:sums[k-2],Ψ,hprev}));
  let Ppred=sphereSums[k-2]-k*(k-1)/2*n+n;assert(Ppred===full[k].size,'Biswas full formula');
  result.push({k,b:B[k].size,projective:full[k].size,h:h[k].size,nearSum:sums[k-2],sphereSum:sphereSums[k-2],Ψ:Ψ[k-2],error:err,excess:positiveExcess[k-2],phiMax:phiMax[k-2]})
 }
 return {label,n,checks,pairChecks,planeChecks,eulerSigns,minsCounts,bothMono,results:result}
}
const fs=require('fs');const stocks=process.argv.slice(2).flatMap(f=>{let v=JSON.parse(fs.readFileSync(f,'utf8'));return Array.isArray(v)?v:[v]});console.log(JSON.stringify(stocks.map(each),null,2));