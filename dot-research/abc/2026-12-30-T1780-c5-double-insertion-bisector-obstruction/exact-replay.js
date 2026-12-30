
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

function exactCenters(P){let n=P.length,Q=P.map(p=>p.map(BigInt)),ns=Q.map(p=>dot(p,p)),E=new Map,T=new Set,powers=0,mask=F=>F.reduce((s,i)=>s|1<<i,0);
for(let F of comb(n,4)){let a=F[0],u=sub(Q[F[1]],Q[a]),v=sub(Q[F[2]],Q[a]),w=sub(Q[F[3]],Q[a]),cols=[cross(v,w),cross(w,u),cross(u,v)],den=dot(u,cols[0]);assert(den!==0n,'affine zero');let ds=F.slice(1).map(i=>ns[i]-ns[a]),B=Array.from({length:3},(_,j)=>ds.reduce((s,x,k)=>s+x*cols[k][j],0n)),C=den*ns[a]-dot(B,Q[a]),sign=BigInt(bsg(den));let ins=0;
for(let i=0;i<n;i++){let a=(den*ns[i]-dot(B,Q[i])-C)*sign;assert((a===0n)===F.includes(i),'sphere zero');if(a<0n)ins|=1<<i;powers++;}
let ct=pc(ins);if(ct>3)continue;for(let S=0;S<16;S++){let k=ct+pc(S);if(k!==2&&k!==3)continue;let m=ins;for(let j=0;j<4;j++)if(S>>j&1)m|=1<<F[j];if(k===3)T.add(m);else{if(!E.has(m))E.set(m,[]);E.get(m).push({F,B:B.map(x=>x*sign),den:2n*den*sign});}}}
return {P,Q,E,T,powers};}
function interior(Q,w){let F=w.F,a=Q[F[0]],u=sub(Q[F[1]],a),v=sub(Q[F[2]],a),z=sub(Q[F[3]],a),x=sub(Q[w.jj],a),d=dot(u,cross(v,z)),g=BigInt(bsg(d));assert(d!==0n,'tetra zero');let p=g*dot(x,cross(v,z)),q=g*dot(u,cross(x,z)),r=g*dot(u,cross(v,x)),den=d*g;assert(p>0n&&q>0n&&r>0n&&p+q+r<den,'not interior');return true;}
function proofSets(C,inventory){let Sets=[];for(let S of inventory){assert(S.F.every(i=>!C.T.has(S.m^(1<<i))),'not safe4');let ps=[];for(let J of comb(4,2)){let p=J.reduce((s,j)=>s|1<<S.F[j],0);if(C.E.has(p))ps.push(p);}assert(JSON.stringify(ps)===JSON.stringify(S.ps),'pairs differ');for(let [p,w] of S.cert){assert((p>>w.jj&1)&&w.F.every(i=>!(p>>i&1)),'center cert support');interior(C.Q,w);}assert(ps.length===S.cert.length,'bound proof missing');Sets.push({F:S.F,m:S.m,centers:ps.flatMap(p=>C.E.get(p))});}return Sets;}
function bisectorCheck(S,x,y){let X=x.map(BigInt),Y=y.map(BigInt),w=sub(Y,X),k=dot(X,X)-dot(Y,Y),pos=0,neg=0,zero=0,lo=null,hi=null;for(let B of S.centers){let a=2n*dot(B.B,w)+k*B.den;if(a>0n)pos++;else if(a<0n)neg++;else zero++;if(lo===null||a*lo.den<lo.num*B.den)lo={num:a,den:B.den};if(hi===null||a*hi.den>hi.num*B.den)hi={num:a,den:B.den};}return {pos,neg,zero,bad:!neg||!pos,lo:lo?String(lo.num)+'/'+String(lo.den):null,hi:hi?String(hi.num)+'/'+String(hi.den):null};}

const fs=require("fs"),P=JSON.parse(fs.readFileSync("seed.json","utf8")),I=Array.from({length:14},(_,i)=>JSON.parse(fs.readFileSync("center-inventory-"+i+".json","utf8"))),M=JSON.parse(fs.readFileSync("joint-candidates.json","utf8"));
let out=[],all=0;
for(let row of M){let D=row.ids.reduce((z,i)=>z|1<<i,0),keep=Array.from({length:16},(_,i)=>i).filter(i=>!(D>>i&1)),Q=keep.map(i=>P[i]),C=exactCenters(Q),S=proofSets(C,I.find(x=>x.D===D).details),fail=[],checks=0;
for(let e of row.rows){assert(!e.error,"degeneracy");let x=row.M[e.i].p,y=row.M[e.j].p,wit=null;for(let v of S){let q=bisectorCheck(v,x,y);checks+=v.centers.length;if(q.bad){wit={F:v.F,...q};break;}}
let Q=P.map((p,i)=>i===row.ids[0]?x:i===row.ids[1]?y:p),T=new Set(generalCatalog(Q,3).E[3]),H=[];for(let F of comb(16,5))if([...comb(5,3)].every(J=>!T.has(J.reduce((z,k)=>z|1<<F[k],0))))H.push(F.reduce((z,i)=>z|1<<i,0));assert(H.length===e.h&&T.size===e.b3,"joint catalogue mismatch");
if(wit){let side=wit.neg===0?0:1,HH=wit.F.reduce((z,i)=>z|1<<keep[i],0)|(1<<row.ids[side]);assert(H.includes(HH),"bisector certificate false");fail.push({i:e.i,j:e.j,HH,side,wit});}}
out.push({ids:row.ids,sets:S.length,centerPowers:C.powers,checks,fail,total:row.rows.length});all+=fail.length;}
assert(all===180,"count");console.log(JSON.stringify({all,out}));
