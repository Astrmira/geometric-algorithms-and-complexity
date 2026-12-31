const V=[[-1000,-852,-1000,-869],[-1000,-829,747,-1000],[-1000,146,1000,404],[-1000,533,-949,1000],[-157,-1000,-1000,-812],[-535,-1000,-436,-1000],[120,-1000,1000,-393],[-348,-1000,898,1000],[1000,861,-1000,-311],[1000,883,-728,-1000],[1000,-913,1000,-660],[1000,-847,-853,1000],[248,1000,-1000,28],[-287,1000,837,-1000],[-790,1000,1000,-748],[-932,1000,-542,1000]].map(x=>x.map(BigInt)),pi=[2,3,0,1],Z=BigInt,abs=x=>x<0n?-x:x;let checks=0;function ck(z,m){checks++;if(!z)throw Error(m)}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function prim(x){let g=x.reduce((s,v)=>gcd(s,v),0n)||1n;if(x.at(-1)<0n)g=-g;return x.map(v=>v/g)}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function det(a){if(a.length===1)return a[0][0];return a[0].reduce((s,x,i)=>s+(i%2?-1n:1n)*x*det(a.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n)}
function cross(a){return [...a[0].keys()].map(j=>(j%2?-1n:1n)*det(a.map(r=>r.filter((_,k)=>k!==j))))}
function* comb(n,k,start=0,I=[]){if(!k){yield I;return}for(let i=start;i<=n-k;i++)yield* comb(n,k-1,i+1,[...I,i])}
let L=[...Array.from({length:4},(_,i)=>Array.from({length:4},(_,t)=>4*i+pi[t])),...Array.from({length:4},(_,j)=>Array.from({length:4},(_,t)=>4*t+pi[j])),Array.from({length:4},(_,i)=>4*i+pi[i])].map(x=>x.slice());
let full=V.map(x=>[...x,1n]),facets=[];for(let I of comb(16,4)){let n=cross(I.map(i=>full[i]));ck(n.some(x=>x!==0n),"4 aff independent");let z=full.map(q=>dot(n,q));if(z.every(x=>x>=0n)||z.every(x=>x<=0n)){if(z.some(x=>x>0n))n=n.map(x=>-x);ck(z.filter(x=>x===0n).length===4,"simplex facet");facets.push({I,n})}}
for(let I of comb(16,5))ck(det(I.map(i=>full[i]))!==0n,"5 affine GP");
const key=x=>[...x].sort((a,b)=>a-b).join(',');for(let a of L)ck(facets.some(f=>key(f.I)===key(a)),"HJ named facet");let S=L.map(a=>det(a.map(i=>V[i])));ck(S.every(x=>x<0n)||S.every(x=>x>0n),"all9 same oriented sign");
let result=null;
for(let F of facets.filter(f=>!L.some(a=>key(a)===key(f.I)))){let n=F.n.slice(0,4),c=-F.n[4],b=[0,1,2,3].map(k=>F.I.reduce((s,i)=>s+V[i][k],0n)),drop=n.findIndex(x=>x!==0n);
 // view = b/4 + n/D, exact rational; choose an exceedingly small rational outward displacement.
 let D=10n**40n,vr=b.map((x,k)=>D*x+4n*n[k]),vd=4n*D;ck(dot(F.n,[...vr,vd])>0n,"outside chosen facet");
 if(!facets.filter(f=>f!==F).every(f=>dot(f.n,[...vr,vd])<0n))continue;
 let h=dot(n,vr)-c*vd;let P=V.map(p=>{let u=dot(n,vr)-dot(n,p)*vd;let q=vr.map((x,k)=>x*(u-h)+h*p[k]*vd);return prim([...q.filter((_,k)=>k!==drop),u*vd])});
 let dets=L.map(a=>det(a.map(i=>P[i])));ck(dets.every(x=>x!==0n),"projected full named");ck(dets.every(x=>x>0n)||dets.every(x=>x<0n),"same orientation after Schlegel");
 if([...comb(16,4)].some(I=>det(I.map(i=>P[i]))===0n))continue;
 result={outer:F.I,normal:F.n.map(String),view:[...vr,vd].map(String),drop,P:P.map(q=>q.map(String)),dets:dets.map(String),facets:facets.map(f=>f.I),L};break
}
ck(result!==null,"GP Schlegel projection");console.log(JSON.stringify({V:V.map(q=>q.map(String)),pi,L,det4:S.map(String),result,checks}))