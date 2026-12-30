
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0,sgB=x=>x>0n?1:x<0n?-1:0;
function* comb(n,k,l=0,A=[]){if(!k){yield A;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...A,i]);}
const v=(a,b,c)=>sg((b-a)*(c-a)*(c-b));
const pc=a=>{let z=0;for(;a;a&=a-1)z++;return z;};
function traceCatalog(t,r=3){let n=t.length,edges=new Set;
for(let [a,b,c,d] of comb(n,4)){let F=[a,b,c,d],ins=0,ct=0;for(let i=a+1;i<n;i++){if(i===b||i===c||i===d)continue;if(i<b||v(t[c],t[d],t[i])*v(t[c],t[d],t[b])<0){ins|=1<<i;if(++ct>r)break;}}if(ct>r)continue;for(let S=0;S<16;S++)if(pc(S)+ct===r){let z=ins;for(let j=0;j<4;j++)if(S>>j&1)z|=1<<F[j];edges.add(z);}}return edges;}
function graphSafe(t){let n=t.length,colors=Array(n).fill(-1),G=Array.from({length:n},()=>new Set);
for(let i=2;i<n;i++){let later=Array.from({length:n-i},(_,j)=>j+i).sort((a,b)=>t[a]-t[b]),p=later.indexOf(i);for(let j of [later[(p+1)%later.length],later[(p-1+later.length)%later.length],i+1])if(j>i&&j<n)G[i].add(j)}
for(let i=n-1;i>=2;i--){let bad=new Set([...G[i]].map(j=>colors[j]));for(let c=0;c<4;c++)if(!bad.has(c)){colors[i]=c;break;}assert(colors[i]>=0,'4-col')}
let sizes=Array(4).fill(0);for(let i=2;i<n;i++)sizes[colors[i]]++;let c=sizes.indexOf(Math.max(...sizes));return {colors,G:G.map(s=>[...s]),safe:[0,...Array.from({length:n-2},(_,i)=>i+2).filter(i=>colors[i]===c)]};}
function safeCounts(t,edges){let n=t.length,counts=[],sample=[];for(let k=3;k<=n;k++){let ct=0,F0=null;for(let F of comb(n,k)){let m=F.reduce((s,i)=>s|1<<i,0);if(k===3?edges.has(m):F.some((i,a)=>F.slice(a+1).some((j,b)=>F.slice(a+b+2).some(l=>edges.has((1<<i)|(1<<j)|(1<<l))))))continue;ct++;if(!F0)F0=F;}counts.push(ct);sample.push(F0);if(!ct)break;}return {counts,sample,max:counts.length+1};}
function control(t){let E=traceCatalog(t),G=graphSafe(t),m=G.safe.reduce((s,i)=>s|1<<i,0);assert([...E].every(x=>(x&m)!==x),'bad safe');return {t,b3:E.size,...safeCounts(t,E),G,traces:[...E].sort((a,b)=>a-b)};}

const bsg=z=>z>0n?1:z<0n?-1:0,abs=z=>z<0n?-z:z;
function det(M){M=M.map(a=>a.slice());let n=M.length,prev=1n,sgn=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn;}let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=M[i][j]*p-M[i][k]*M[k][j];assert(num%prev===0n,'Bareiss');M[i][j]=num/prev;}M[i][k]=0n;}prev=p;}return sgn*M[n-1][n-1];}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return abs(a)},lcm=(a,b)=>a/gcd(a,b)*b;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function generalCatalog(P,R=6){let n=P.length,P1=P.map(p=>p.map(BigInt)),ns=P1.map(p=>dot(p,p)),A=P1.map(p=>[1n,...p]),L=A.map((p,i)=>[...p,ns[i]]);
let ct4=0,ct5=0;for(let F of comb(n,4)){assert(det(F.map(i=>A[i]))!==0n,'affine degeneracy');ct4++;}for(let F of comb(n,5)){assert(det(F.map(i=>L[i]))!==0n,'sphere degeneracy');ct5++;}
let E=Array.from({length:R+1},()=>new Set),power=0;for(let F of comb(n,4)){let a=F[0],u=sub(P1[F[1]],P1[a]),v1=sub(P1[F[2]],P1[a]),w=sub(P1[F[3]],P1[a]),cols=[cross(v1,w),cross(w,u),cross(u,v1)],den=dot(u,cols[0]),ns1=F.slice(1).map(i=>ns[i]-ns[a]),B=Array.from({length:3},(_,j)=>ns1.reduce((s,x,k)=>s+x*cols[k][j],0n)),c=den*ns[a]-dot(B,P1[a]),sign=bsg(den);let ins=0;
for(let i=0;i<n;i++){let p=bsg((den*ns[i]-dot(B,P1[i])-c)*BigInt(sign));assert((p===0)===F.includes(i),'power-zero');if(p<0)ins|=1<<i;power++;}
let ct=pc(ins);if(ct>R)continue;for(let S=0;S<16;S++){let k=ct+pc(S);if(k>R)continue;let m=ins;for(let j=0;j<4;j++)if(S>>j&1)m|=1<<F[j];E[k].add(m);}}
return {E:E.map(S=>[...S]),ct4,ct5,power};}
function removalCatalog(E,D,n){let full=(1<<n)-1,keep=full^D,T=new Set;for(let k=3;k<E.length;k++)for(let m of E[k])if(pc(m&keep)===3)T.add(m&keep);return T;}
function removeAudit(P){let n=P.length,{E,ct4,ct5,power}=generalCatalog(P),full=(1<<n)-1,all5=[...comb(n,5)].map(F=>({mask:F.reduce((z,i)=>z|1<<i,0),Ts:[...comb(5,3)].map(J=>J.reduce((z,j)=>z|1<<F[j],0))})),rows=[],min={};
for(let k=0;k<=3;k++){let h={},best=null,nb=0,common=0;for(let D0 of comb(n,k)){let D=D0.reduce((z,i)=>z|1<<i,0),T=removalCatalog(E,D,n),holes=[];let C=full^D;for(let {mask,Ts} of all5)if(!(mask&D)&&Ts.every(m=>!T.has(m))){holes.push(mask);C&=mask;}let r={D:D0,b3:T.size,holes,common:C};h[holes.length]=(h[holes.length]||0)+1;nb++;if(C)common++;if(!best||holes.length<best.holes.length)best=r;}
rows.push({k,nb,h,best,common});}
return {P,ct4,ct5,power,sizes:E.map(x=>x.length),catalog:E,rows};}

function bestDeletion(P,d,details=false){let n=P.length,full=(1<<n)-1,{E,ct4,ct5,power}=generalCatalog(P,3+d),E3=new Set(E[3]),deletions=[...comb(n,d)].map(F=>F.reduce((z,i)=>z|1<<i,0)),ix=new Map(deletions.map((m,i)=>[m,i])),counts=new Uint32Array(deletions.length);let Hcount=0,tests=0,inc=0,depthDist={},maxU=0,robust=[],inventory=[];
function* chooseMask(m,k){if(!k){yield 0;return}for(let z=m;z;){let b=z&-z;z^=b;if(pc(z)<k-1)break;for(let v of chooseMask(z,k-1))yield b|v;}}
for(let F of comb(n,5)){let h=F.reduce((z,i)=>z|1<<i,0),Ts=[...comb(5,3)].map(J=>J.reduce((z,j)=>z|1<<F[j],0));if(Ts.some(m=>E3.has(m)))continue;Hcount++;let U=new Set,single=0;
 for(let k=4;k<=3+d;k++)for(let t of E[k])if(pc(t&h)===3){let u=t&~h;if(k===4){single|=u;continue}if(u&single)continue;let dominated=false;for(let z=(u-1)&u;z;z=(z-1)&u)if(U.has(z)){dominated=true;break;}if(!dominated)U.add(u);}
 let depth=single?1:U.size?Math.min(...Array.from(U,pc)):d+1;depthDist[depth]=(depthDist[depth]||0)+1;maxU=Math.max(maxU,U.size);if(depth>d)robust.push(h);if(details)inventory.push({h,single,U:[...U],depth});
 let allowed=full&~h&~single;
 let adj=Array(n).fill(0),higher=Array.from({length:n},()=>[]);
 for(let u of U){let j=31-Math.clz32(u),b=1<<j,r=u^b;if(pc(u)===2){let i=31-Math.clz32(r);adj[i]|=b;adj[j]|=r;}else higher[j].push(r);}
 function visit(A,k,D){if(!k){let i=ix.get(D);assert(i!==undefined,'deletion index');counts[i]++;inc++;return;}let left=pc(A);for(let z=A;left>=k;left--){let b=z&-z;z^=b;let j=31-Math.clz32(b);tests++;let good=true;for(let q of higher[j])if((q&D)===q){good=false;break;}if(good)visit(z&~adj[j],k-1,D|b);}}
 visit(allowed,d,0);
}
let best=Infinity,bestDs=[],hist={};for(let i=0;i<counts.length;i++){let c=counts[i];hist[c]=(hist[c]||0)+1;if(c<best){best=c;bestDs=[];}if(c===best)bestDs.push(deletions[i]);}
return {P,d,ct4,ct5,power,catalogSizes:E.map(s=>s.length),Hcount,tests,inc,depthDist,robust,maxU,best,bestDs,hist,inventory:details?inventory:undefined,counts:details?[...counts]:undefined};
}

function exactInsertionInventory(P0){let P=P0.map(p=>p.map(BigInt)),n=P.length,ns=P.map(p=>dot(p,p)),balls=[],T=new Map,orient=0,powers=0;
for(let F of comb(n,4)){let a=F[0],u=sub(P[F[1]],P[a]),v=sub(P[F[2]],P[a]),w=sub(P[F[3]],P[a]),cols=[cross(v,w),cross(w,u),cross(u,v)],den=dot(u,cols[0]);assert(den!==0n,'affine');orient++;let ds=F.slice(1).map(i=>ns[i]-ns[a]),B=Array.from({length:3},(_,j)=>ds.reduce((s,x,k)=>s+x*cols[k][j],0n)),s=BigInt(bsg(den)),d=2n*den*s,c=B.map(x=>x*s),R=dot(P[a].map((x,i)=>d*x-c[i]),P[a].map((x,i)=>d*x-c[i])),ins=0;
for(let i=0;i<n;i++){let x=P[i].map((z,k)=>d*z-c[k]),p=R-dot(x,x);assert((p===0n)===F.includes(i),'sphere zero');if(p>0n)ins|=1<<i;powers++;}
let k=pc(ins);if(k>3)continue;let id=balls.length;balls.push({F,d,c,R});for(let z=0;z<16;z++){let sz=k+pc(z);if(sz!==2&&sz!==3)continue;let m=ins;for(let i=0;i<4;i++)if(z>>i&1)m|=1<<F[i];if(!T.has(m))T.set(m,[]);T.get(m).push(id);}}
let rays=[],half=[],hMap=new Map,crossChecks=0;for(let w=0;w<n;w++){let O=Array.from({length:n},(_,i)=>i).filter(i=>i!==w),diff=P.map(p=>sub(p,P[w])),arr=[],seen=new Set;for(let [i,j] of comb(O.length,2)){let v=cross(diff[O[i]],diff[O[j]]),g=v.reduce(gcd,0n);if(!g)continue;v=v.map(x=>x/g);for(let d of [1n,-1n]){let u=v.map(x=>x*d),key=u.join(',');if(seen.has(key))continue;seen.add(key);let pos=0,neg=0;for(let k=0;k<n;k++){let z=dot(u,diff[k]);crossChecks++;if(z>0n)pos|=1<<k;else if(z<0n)neg|=1<<k;}arr.push({w,v:u,pos,neg});}}rays.push(arr);}
function add(r,sign){let key=r.w+'|'+r.v.join(',')+'|'+sign,ix=hMap.get(key);if(ix!==undefined)return ix;ix=half.length;hMap.set(key,ix);half.push({w:r.w,v:r.v,sign});return ix;}
let map=new Map,rayTests=0;for(let [m,B] of T){let I=new Set,O=new Set,refs=new Set(B.flatMap(i=>balls[i].F));for(let w of refs)for(let r of rays[w]){rayTests++;if(!(r.pos&~m)&&!(r.neg&m)){if(m>>w&1)O.add(add(r,-1));else I.add(add(r,1));}}map.set(m,{B,inH:[...I],outH:[...O]});}
return {P,n,balls,T:map,half,orient,powers,crossChecks,rayTests};}
function exactPredict(C,x0){let x=x0.map(BigInt),B=C.balls.map(({d,c,R})=>{let z=x.map((a,i)=>d*a-c[i]);return bsg(R-dot(z,z));}),H=C.half.map(({w,v,sign})=>bsg(BigInt(sign)*dot(v,sub(x,C.P[w])))),E=new Set,rayOnlyIn=0,rayOnlyOut=0,checks=0;
for(let [m,T] of C.T){let k=pc(m);if(k===2){let a=T.B.some(i=>B[i]>0),b=T.inH.some(i=>H[i]>0);if(a||b)E.add(m|(1<<C.n));if(!a&&b)rayOnlyIn++;}
else if(k===3){let a=T.B.some(i=>B[i]<0),b=T.outH.some(i=>H[i]>0);if(a||b)E.add(m);if(!a&&b)rayOnlyOut++;}checks++;}
return {E:[...E].sort((a,b)=>a-b),rayOnlyIn,rayOnlyOut,checks,tests:B.length+H.length};}
function dupCatalogue(C,j){let E=[];for(let m of C.T.keys()){let k=pc(m);if(k===2&&(m>>j&1))E.push(m|(1<<C.n));if(k===3&&!(m>>j&1))E.push(m);}return E.sort((a,b)=>a-b);}

const fs=require("fs"),input=JSON.parse(fs.readFileSync("input.json","utf8")),P=input.P;let out=[];
for(let core of input.cores){let Q=P.filter((_,i)=>!core.ids.includes(i)),C=exactInsertionInventory(Q),rows=[],dup=0;
for(let j=0;j<Q.length;j++){let R=exactPredict(C,Q[j]);assert(JSON.stringify(R.E)===JSON.stringify(dupCatalogue(C,j)),"duplicate boundary");dup++;}
for(let {p,b3} of core.rows){let R=exactPredict(C,p),A=generalCatalog(Q.concat([p]),3).E[3].sort((a,b)=>a-b);assert(JSON.stringify(R.E)===JSON.stringify(A)&&A.length===b3,"formula mismatch");rows.push({p,b3:R.E.length,rayOnlyIn:R.rayOnlyIn,rayOnlyOut:R.rayOnlyOut,checks:R.checks,tests:R.tests});}
out.push({ids:core.ids,orient:C.orient,powers:C.powers,crossChecks:C.crossChecks,rayTests:C.rayTests,balls:C.balls.length,T:C.T.size,half:C.half.length,dup,rows});}
console.log(JSON.stringify(out));
