console.log(JSON.stringify((()=>{/* A4/A5 minimal exposing-deletion union superlinear lower construction. All proofs and controls independent. */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sum=L=>L.reduce(add,rat(0)),scale=(a,v)=>v.map(x=>mul(a,x)),vadd=(u,v)=>u.map((x,i)=>add(x,v[i])),lcm=(a,b)=>a/gcd(a,b)*b,sgn=x=>x<0n?-1:x>0n?1:0;
let stats={asserts:0,banks:0,blockers:0,witnesses:0,signTests:0,projectedGP:0,physicalGP:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")};
function det(M){let n=M.length,V=M.map(a=>a.slice()),sign=1n,p=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&V[r][k]===0n)r++;if(r===n)return 0n;if(r!==k){[V[k],V[r]]=[V[r],V[k]];sign=-sign}let d=V[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)V[i][j]=(V[i][j]*d-V[i][k]*V[k][j])/p;for(let i=k+1;i<n;i++)V[i][k]=0n;p=d}return sign*V[n-1][n-1]}
function combos(n,k,fn){let a=[];function go(i){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);go(j+1);a.pop()}}go(0)}
let seed=34719271,rand=()=>((seed=(1664525*seed+1013904223)>>>0)%2001)-1000;
let banks=[];
function build(d,s,t){let L=s-t+1,eps=rat(1,4*(1+t*t)**2),rho=div(mul(eps,eps),rat(8*d**3)),base=[],witnesses=[],groups=[];
let zeros=()=>Array.from({length:d},()=>rat(0)),N=[],B=[];
for(let j=1;j<=t;j++){let n=zeros();n[0]=rat(1-j*j,1+j*j);n[1]=rat(2*j,1+j*j);N.push(n);let b=zeros();b[0]=neg(n[1]);b[1]=n[0];let bb=[b];for(let k=2;k<d;k++){let v=zeros();v[k]=rat(1);bb.push(v)}B.push(bb)}
for(let j=0;j<t;j++){let n=N[j],bb=B[j],rows=[n,...bb.map(b=>vadd(n,scale(eps,b)))],center=rows.reduce(vadd,zeros()).map(neg),centerC=neg(add(rat(d),div(rho,rat(2)))),group={center:base.length,leaves:[]};base.push([...center,centerC]);for(let h=0;h<d;h++){let subg=[];for(let k=0;k<L;k++){subg.push(base.length);base.push([...rows[h],rat(1)])}group.leaves.push(subg)}
groups.push(group);for(let h=0;h<d;h++){let rr=Array.from({length:d},(_,i)=>rat(i===h?d:-1)),v=scale(rr[0],n);for(let k=1;k<d;k++)v=vadd(v,scale(div(sub(rr[k],rr[0]),eps),bb[k-1]));let u=vadd(n,scale(rho,v));witnesses.push({j,h,u})}}
let DEN=1n;for(let r of base)for(let a of r)DEN=lcm(DEN,a[1]);let M=10n**24n;let C=base.map(r=>r.map(a=>a[0]*(DEN/a[1])*M+BigInt(rand())));
let labels=C.map(r=>r.slice(0,d).map(x=>-x).concat(r[d]));labels.unshift(Array(d+1).fill(0n));
combos(labels.length,d+1,I=>{A(det(I.map(i=>labels[i].slice(0,d).concat(1n)))!==0n,"projection GP");stats.projectedGP++});combos(labels.length,d+2,I=>{A(det(I.map(i=>labels[i].concat(1n)))!==0n,"physical GP");stats.physicalGP++});
let all=[{u:zeros(),T:groups.map(g=>g.center)}];for(let w of witnesses){let T=groups.map(g=>g.center).filter((x,k)=>k!==w.j).concat(groups[w.j].leaves[w.h]);A(T.length===s);all.push({u:w.u,T})}
for(let w of all){let D=w.u.reduce((a,b)=>lcm(a,b[1]),1n),U=w.u.map(a=>a[0]*(D/a[1]));for(let i=0;i<C.length;i++){let r=C[i],sign=sgn(r.slice(0,d).reduce((a,x,k)=>a+x*U[k],0n)-r[d]*D);A(sign!==0&&((sign>0)===w.T.includes(i)),"strict witness");stats.signTests++}stats.witnesses++}
for(let g of groups){function go(j,S){if(j===d){let I=[g.center,...S],V=I.map(i=>C[i].slice(0,d)),q=V.map((_,k)=>(k%2?-1n:1n)*det(V.filter((x,i)=>i!==k)));A(q.every(x=>x>0n)||q.every(x=>x<0n),"positive blocker");if(q[0]<0n)q=q.map(x=>-x);for(let k=0;k<d;k++)A(V.reduce((a,r,i)=>a+q[i]*r[k],0n)===0n);A(I.reduce((a,i,k)=>a+q[k]*C[i][d],0n)<0n);stats.blockers++;return}
for(let u of g.leaves[j])go(j+1,S.concat(u))}go(0,[])}
let U=new Set(all.flatMap(w=>w.T));A(U.size===C.length&&U.size===t*(1+d*L));stats.banks++;banks.push({d,s,t,L,N:C.length,union:U.size,groups,rows:C.map(r=>r.map(String)),witnesses:all.map(w=>({T:w.T,u:w.u.map(a=>a.map(String))})),epsilon:eps.map(String),rho:rho.map(String)})}
for(let d=2;d<=4;d++){let lim=d===2?6:d===3?4:3;for(let s=2;s<=lim;s++)for(let t=1;t<=s;t++)build(d,s,t)}
build(2,8,4);build(2,10,5);build(5,2,2);
return {stats,banks};
})(),null,2));
