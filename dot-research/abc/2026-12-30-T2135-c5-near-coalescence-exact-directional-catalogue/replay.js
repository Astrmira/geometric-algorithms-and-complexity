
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
let k=pc(ins);if(k>3)continue;let id=balls.length;balls.push({F,d,c,R});for(let z=0;z<16;z++){let sz=k+pc(z);if(sz<1||sz>3)continue;let m=ins;for(let i=0;i<4;i++)if(z>>i&1)m|=1<<F[i];if(!T.has(m))T.set(m,[]);T.get(m).push(id);}}
let rays=[],half=[],hMap=new Map,crossChecks=0;for(let w=0;w<n;w++){let O=Array.from({length:n},(_,i)=>i).filter(i=>i!==w),diff=P.map(p=>sub(p,P[w])),arr=[],seen=new Set;for(let [i,j] of comb(O.length,2)){let v=cross(diff[O[i]],diff[O[j]]),g=v.reduce(gcd,0n);if(!g)continue;v=v.map(x=>x/g);for(let d of [1n,-1n]){let u=v.map(x=>x*d),key=u.join(',');if(seen.has(key))continue;seen.add(key);let pos=0,neg=0;for(let k=0;k<n;k++){let z=dot(u,diff[k]);crossChecks++;if(z>0n)pos|=1<<k;else if(z<0n)neg|=1<<k;}arr.push({w,v:u,pos,neg});}}rays.push(arr);}
function add(r,sign){let key=r.w+'|'+r.v.join(',')+'|'+sign,ix=hMap.get(key);if(ix!==undefined)return ix;ix=half.length;hMap.set(key,ix);half.push({w:r.w,v:r.v,sign});return ix;}
let map=new Map,rayTests=0;for(let [m,B] of T){let I=new Set,O=new Set,refs=new Set(B.flatMap(i=>balls[i].F));for(let w of refs)for(let r of rays[w]){rayTests++;if(!(r.pos&~m)&&!(r.neg&m)){if(m>>w&1)O.add(add(r,-1));else I.add(add(r,1));}}map.set(m,{B,inH:[...I],outH:[...O]});}
return {P,n,balls,T:map,half,orient,powers,crossChecks,rayTests};}
function exactPredict(C,x0){let x=x0.map(BigInt),B=C.balls.map(({d,c,R})=>{let z=x.map((a,i)=>d*a-c[i]);return bsg(R-dot(z,z));}),H=C.half.map(({w,v,sign})=>bsg(BigInt(sign)*dot(v,sub(x,C.P[w])))),E=new Set,rayOnlyIn=0,rayOnlyOut=0,checks=0;
for(let [m,T] of C.T){let k=pc(m);if(k===2){let a=T.B.some(i=>B[i]>0),b=T.inH.some(i=>H[i]>0);if(a||b)E.add(m|(1<<C.n));if(!a&&b)rayOnlyIn++;}
else if(k===3){let a=T.B.some(i=>B[i]<0),b=T.outH.some(i=>H[i]>0);if(a||b)E.add(m);if(!a&&b)rayOnlyOut++;}checks++;}
return {E:[...E].sort((a,b)=>a-b),rayOnlyIn,rayOnlyOut,checks,tests:B.length+H.length};}
function dupCatalogue(C,j){let E=[];for(let m of C.T.keys()){let k=pc(m);if(k===2&&(m>>j&1))E.push(m|(1<<C.n));if(k===3&&!(m>>j&1))E.push(m);}return E.sort((a,b)=>a-b);}

function linearPiece(P,ns,T,a,w){let I=[];function row(i,j){let n=sub(P[j],P[i]).map(x=>2n*x),b=ns[j]-ns[i];I.push({n,b});}
for(let t of T)if(t!==a)row(t,a);row(a,w);for(let v=0;v<P.length;v++)if(!T.includes(v)&&v!==w)row(w,v);let V=[],seen=new Set,intersections=0,tests=0;
for(let J of comb(I.length,3)){let u=I[J[0]],v=I[J[1]],w=I[J[2]],cols=[cross(v.n,w.n),cross(w.n,u.n),cross(u.n,v.n)],den=dot(u.n,cols[0]);if(!den)continue;let s=BigInt(bsg(den)),d=den*s,c=Array.from({length:3},(_,j)=>s*(u.b*cols[0][j]+v.b*cols[1][j]+w.b*cols[2][j]));intersections++;let ok=true;for(let {n,b} of I){tests++;if(dot(n,c)>b*d){ok=false;break;}}if(!ok)continue;let g=c.concat(d).reduce(gcd,0n);let key=c.concat(d).map(x=>String(x/g)).join(',');if(!seen.has(key)){seen.add(key);V.push({c:c.map(x=>x/g),d:d/g});}}
if(!V.length)return {V,R:[],intersections,tests,rayTests:0};
let R=[],rs=new Set,rayTests=0;for(let [i,j] of comb(I.length,2)){let u=cross(I[i].n,I[j].n),g=u.reduce(gcd,0n);if(!g)continue;u=u.map(x=>x/g);for(let s of [1n,-1n]){let v=u.map(x=>x*s),key=v.join(',');if(rs.has(key))continue;rs.add(key);let ok=true;for(let {n} of I){rayTests++;if(dot(v,n)>0n){ok=false;break;}}if(ok)R.push(v);}}
return {V,R,intersections,tests,rayTests};}
function jointInventory(P0){let P=P0.map(p=>p.map(BigInt)),n=P.length,ns=P.map(p=>dot(p,p)),old=generalCatalog(P0,3),T=new Map,pcs=0,nonempty=0,verts=0,rays=0,intersections=0,tests=0,rayTests=0;
for(let k=1;k<=3;k++)for(let m of old.E[k]){let A=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1),Q=[];for(let a of A)for(let w=0;w<n;w++)if(!(m>>w&1)){let R=linearPiece(P,ns,A,a,w);pcs++;intersections+=R.intersections;tests+=R.tests;rayTests+=R.rayTests;if(R.V.length){Q.push({a,w,V:R.V,R:R.R});nonempty++;verts+=R.V.length;rays+=R.R.length;}}
assert(Q.length,'true T no pieces');T.set(m,Q);}
return {P,n,ns,T,pcs,nonempty,verts,rays,intersections,tests,rayTests};}
function dualFeasible(G){let k=G[0].length-1,I=[];for(let j=0;j<k;j++)I.push({n:Array.from({length:k},(_,i)=>i===j?-1n:0n),b:0n});I.push({n:Array(k).fill(1n),b:1n});for(let g of G)I.push({n:g.slice(0,k).map(x=>x-g[k]),b:-g[k]});let checks=0,verts=0;
for(let J of comb(I.length,k)){let Q=J.map(i=>I[i]),d,c;if(k===2){d=Q[0].n[0]*Q[1].n[1]-Q[0].n[1]*Q[1].n[0];if(!d)continue;c=[Q[0].b*Q[1].n[1]-Q[0].n[1]*Q[1].b,Q[0].n[0]*Q[1].b-Q[0].b*Q[1].n[0]];}
else{assert(k===3,'dim');let cols=[cross(Q[1].n,Q[2].n),cross(Q[2].n,Q[0].n),cross(Q[0].n,Q[1].n)];d=dot(Q[0].n,cols[0]);if(!d)continue;c=Array.from({length:3},(_,j)=>Q.reduce((s,x,i)=>s+x.b*cols[i][j],0n));}
let s=BigInt(bsg(d));d*=s;c=c.map(x=>x*s);verts++;let ok=true;for(let q of I){checks++;if(dot(q.n,c)>q.b*d){ok=false;break;}}if(ok)return {dual:true,c,d,checks,verts};}
return {dual:false,checks,verts};}
function pieceMargins(C,Q,Xin,Xout){let pairs=[];for(let x of Xin)pairs.push([x,C.P[Q.w]]);for(let y of Xout)pairs.push([C.P[Q.a],y]);for(let x of Xin)for(let y of Xout)pairs.push([x,y]);
let rows=pairs.map(([p,q])=>({v:sub(q,p),b:dot(q,q)-dot(p,p)})),G=[];for(let {c,d} of Q.V)G.push(rows.map(({v,b})=>d*b-2n*dot(c,v)).concat(d));for(let r of Q.R)G.push(rows.map(({v})=>-2n*dot(r,v)).concat(0n));if(G.some(g=>g.slice(0,-1).every(x=>x>0n)))return {yes:true,shortcut:true,checks:0,verts:0};
let r=dualFeasible(G);return {yes:!r.dual,shortcut:false,checks:r.checks,verts:r.verts};}
function joint(C,x0,y0){let x=x0.map(BigInt),y=y0.map(BigInt),E=[],stats={pieces:0,checks:0,verts:0,shortcut:0};function tryTrace(m,X,Y){for(let Q of C.T.get(m)){let r=pieceMargins(C,Q,X,Y);stats.pieces++;stats.checks+=r.checks;stats.verts+=r.verts;stats.shortcut+=r.shortcut?1:0;if(r.yes)return true;}return false;}
let a=1<<C.n,b=1<<(C.n+1);for(let m of C.T.keys()){let k=pc(m);if(k===3){if(tryTrace(m,[],[x,y]))E.push(m);}else if(k===2){if(tryTrace(m,[x],[y]))E.push(m|a);if(tryTrace(m,[y],[x]))E.push(m|b);}else{if(tryTrace(m,[x,y],[]))E.push(m|a|b);}}
return {E:E.sort((a,b)=>a-b),stats};}

function marginsSingle(C,x0){let x=x0.map(BigInt),B=C.balls.map(({d,c,R})=>{let z=x.map((a,i)=>d*a-c[i]);return bsg(R-dot(z,z));}),H=C.half.map(({w,v,sign})=>bsg(BigInt(sign)*dot(v,sub(x,C.P[w])))),I=new Set,O=new Set;for(let [m,T] of C.T){if(T.B.some(i=>B[i]>0)||T.inH.some(i=>H[i]>0))I.add(m);if(T.B.some(i=>B[i]<0)||T.outH.some(i=>H[i]>0))O.add(m);}return {I,O};}
function controls(P,X){let C=jointInventory(P),S=exactInsertionInventory(P),rows=[],a=1<<C.n,b=1<<(C.n+1),stats={};
for(let [x,y] of X){let J=joint(C,x,y),E=generalCatalog(P.concat([x,y]),3).E[3].sort((a,b)=>a-b);assert(JSON.stringify(J.E)===JSON.stringify(E),'joint mismatch');let U=new Set(E),X1=marginsSingle(S,x),Y1=marginsSingle(S,y),bad=[[],[],[]];for(let m of C.T.keys()){let k=pc(m);if(k===3&&X1.O.has(m)&&Y1.O.has(m)&&!U.has(m))bad[0].push(m);if(k===2){if(X1.I.has(m)&&Y1.O.has(m)&&!U.has(m|a))bad[1].push(m|a);if(X1.O.has(m)&&Y1.I.has(m)&&!U.has(m|b))bad[1].push(m|b);}if(k===1&&X1.I.has(m)&&Y1.I.has(m)&&!U.has(m|a|b))bad[2].push(m|a|b);}
for(let m of E){let k=pc(m&((1<<C.n)-1)),old=m&((1<<C.n)-1);if(k===3)assert(X1.O.has(old)&&Y1.O.has(old),'wrong necessary');if(k===2)assert((m&a?X1.I.has(old)&&Y1.O.has(old):X1.O.has(old)&&Y1.I.has(old)), 'wrong pair necessary');if(k===1)assert(X1.I.has(old)&&Y1.I.has(old),'wrong single necessary');}
rows.push({x,y,b3:E.length,bad,stats:J.stats});}
return {P,inventory:{n:C.n,pcs:C.pcs,nonempty:C.nonempty,verts:C.verts,rays:C.rays,intersections:C.intersections,tests:C.tests,rayTests:C.rayTests},rows};}

function normVec(v,sign=false){let g=v.reduce(gcd,0n);if(!g)return null;v=v.map(x=>x/g);if(sign&&v.find(x=>x)<0n)v=v.map(x=>-x);return v;}
function fissionInventory(P0,m0){let P=P0.map(p=>p.map(BigInt)),m=m0.map(BigInt),n=P.length,A=generalCatalog(P0.concat([m0]),3),E0=new Set([...A.E[3].filter(z=>!(z>>n&1)),...A.E[2].filter(z=>z>>n&1).map(z=>(z^(1<<n))|1<<n|1<<(n+1))]),N=[],Nmap=new Map,T=[],stats={intersections:0,comparisons:0,rayTests:0,vertexCount:0,rayCount:0};
let q=dot(m,m),rows=P.map(p=>({v:sub(p,m).map(x=>2n*x),b:dot(p,p)-q}));let V0=[],R0=[];for(let F of comb(n,3)){let [a,b,c]=F.map(i=>rows[i]),cc=[cross(b.v,c.v),cross(c.v,a.v),cross(a.v,b.v)],d=dot(a.v,cc[0]);stats.intersections++;assert(d!==0n,'GP m+3');let u=Array.from({length:3},(_,j)=>a.b*cc[0][j]+b.b*cc[1][j]+c.b*cc[2][j]);if(d<0n){d=-d;u=u.map(x=>-x);}let ins=0,out=0,zero=0;for(let i=0;i<n;i++){let z=bsg(dot(rows[i].v,u)-rows[i].b*d);if(z>0)ins|=1<<i;else if(z<0)out|=1<<i;else zero|=1<<i;stats.comparisons++;}assert(pc(zero)===3,'GP no cosphere5');if(pc(ins)<=2&&pc(ins)+pc(zero)>=2)V0.push({u:sub(u,m.map(x=>x*d)),ins,out,zero});}
for(let [a,b] of comb(n,2)){let r=normVec(cross(rows[a].v,rows[b].v));assert(r,'GP m+2');for(let s of [-1n,1n]){let u=r.map(x=>s*x),ins=0,out=0,zero=0;for(let i=0;i<n;i++){let v=bsg(dot(rows[i].v,u));if(v>0)ins|=1<<i;else if(v<0)out|=1<<i;else zero|=1<<i;stats.rayTests++;}assert(pc(zero)===2,'GP m+3');if(pc(ins)<=2&&pc(ins)+pc(zero)>=2)R0.push({u,ins,out,zero});}}
function key(u){let v=normVec(u),sg=bsg(v.find(x=>x)),w=v.map(x=>x*BigInt(sg)),k=w.join(',');if(!Nmap.has(k)){Nmap.set(k,N.length);N.push(w);}return sg*(Nmap.get(k)+1);}
for(let F of comb(n,2)){let mask=F.reduce((s,i)=>s|1<<i,0),V=V0.filter(z=>(z.ins&mask)===z.ins&&!(z.out&mask)),R=R0.filter(z=>(z.ins&mask)===z.ins&&!(z.out&mask));if(!V.length){assert(!R.length,'ray implies nonempty');continue;}let vv=[...new Set(V.map(z=>key(z.u)))],rr=[...new Set(R.map(z=>key(z.u)))],all=[...new Set(vv.concat(rr))];stats.vertexCount+=V.length;stats.rayCount+=R.length;T.push({F,mask,vv,rr,all});}
return {P,m,n,E0,T,N,stats};}
function fissionCatalog(C,S){let E=new Set(C.E0),a=1<<C.n,b=a*2;for(let T of C.T){if(T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)>0))E.add(T.mask|a);if(T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)<0))E.add(T.mask|b);}return [...E].sort((x,y)=>x-y);}
function safeFiveMasks(n,E){let S=new Set(E),H=[];for(let F of comb(n,5)){if([...comb(5,3)].every(J=>!S.has(J.reduce((z,i)=>z|1<<F[i],0))))H.push(F.reduce((z,i)=>z|1<<i,0));}return H;}
function angularCells(C,all=true,cap=1000000000){let N=C.N,rays=new Map,dirs=new Map,checks=0,lex=0;
for(let [i,j] of comb(N.length,2)){let r=normVec(cross(N[i],N[j]),true);if(r&&!rays.has(r.join(',')))rays.set(r.join(','),r);}
for(let v of rays.values())for(let sg of [-1n,1n]){let r=v.map(x=>x*sg),A=N.map(n=>dot(r,n)),incident=[];for(let i=0;i<N.length;i++)if(!A[i])incident.push(i);
for(let i of incident){let n=N[i],d0=normVec(cross(r,n));for(let ds of [-1n,1n]){let d=d0.map(x=>x*ds),B=N.map(v=>dot(d,v));for(let e of [-1n,1n]){let w=n.map(x=>x*e),D=N.map(v=>dot(w,v)),S=A.map((a,j)=>bsg(a||B[j]||D[j]));assert(S.every(x=>x),'lex perturb degenerate');lex++;let k=S.map(x=>x>0?'1':'0').join('');if(dirs.has(k))continue;let M=1n;for(let j=0;j<N.length;j++){let t=2n*(abs(B[j])+abs(D[j]))+2n;if(t>M)M=t;}let u=r.map((x,j)=>M*M*x+M*d[j]+w[j]),ss=N.map(v=>bsg(dot(u,v)));assert(JSON.stringify(ss)===JSON.stringify(S),'lex representative');checks+=N.length;dirs.set(k,{S,u:u.map(String)});if(dirs.size>=cap)return {dirs:[...dirs.values()],rays:rays.size,checks,lex,partial:true};}}}}return {dirs:[...dirs.values()],rays:rays.size,checks,lex,partial:false};}
function sampleRayPhysical(P,m,u0,expected){let u=u0.map(BigInt),M=u.map(abs).reduce((s,x)=>s>x?s:x,1n),D=10n*M,tries=0;while(tries<30){D*=10n;let PP=P.map(p=>p.map(x=>String(BigInt(x)*D))),X=m.map((x,j)=>String(BigInt(x)*D+u[j])),Y=m.map((x,j)=>String(BigInt(x)*D-u[j]));let E;try{E=generalCatalog(PP.concat([X,Y]),3);}catch(e){tries++;continue;}let t=E.E[3].slice().sort((a,b)=>a-b);if(JSON.stringify(t)===JSON.stringify(expected))return {tries,den:String(D),power:E.power};tries++;}
throw Error('fission control failed');}

function fissionHoles(C){let V=new Set(C.T.flatMap(T=>[T.mask|1<<C.n,T.mask|1<<(C.n+1)])),H=[];for(let F of comb(C.n+2,5)){let Q=[...comb(5,3)].map(J=>J.reduce((z,j)=>z|1<<F[j],0));if(Q.some(m=>C.E0.has(m)))continue;H.push({mask:F.reduce((z,i)=>z|1<<i,0),Q:Q.filter(m=>V.has(m))});}return H;}
function weakFissionCatalog(C,S){let E=new Set(C.E0),a=1<<C.n,b=a*2;for(let T of C.T){if(T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)>=0))E.add(T.mask|a);if(T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)<=0))E.add(T.mask|b);}return [...E].sort((x,y)=>x-y);}
function weakFissionRays(P,m){let C=fissionInventory(P,m),H=fissionHoles(C),N=C.N,R=new Map,min=1e9,max=0,hist={},fail=[],checks=0,examples=[];for(let [i,j] of comb(N.length,2)){let r=normVec(cross(N[i],N[j]),true);if(r&&!R.has(r.join(',')))R.set(r.join(','),r);}
for(let r of R.values())for(let sg of [-1n,1n]){let u=r.map(x=>x*sg),S=N.map(v=>bsg(dot(u,v))),E=new Set(weakFissionCatalog(C,S)),holes=H.filter(H=>H.Q.every(z=>!E.has(z))).map(H=>H.mask),k=holes.length;hist[k]=(hist[k]||0)+1;if(k<min){min=k;examples.push({u:u.map(String),holes,zero:S.filter(z=>!z).length});}max=Math.max(max,k);if(k===0)fail.push({u:u.map(String),zero:S.filter(z=>!z).length});checks+=H.length;}
return {P,m,stats:C.stats,N:N.length,pairs:C.T.length,fixed:C.E0.size,H:H.length,rays:2*R.size,checks,min,max,hist,fail,examples};}

function fastCells(C){let N=C.N,R=new Map,dirs=new Map,inc=0,lex=0;for(let [i,j] of comb(N.length,2)){let r=normVec(cross(N[i],N[j]),true);if(r&&!R.has(r.join(',')))R.set(r.join(','),r);}
for(let r0 of R.values())for(let q of [-1n,1n]){let r=r0.map(v=>q*v),A=N.map(v=>bsg(dot(r,v))),I=[];for(let i=0;i<A.length;i++)if(!A[i])I.push(i);inc+=I.length;for(let i of I){let n=N[i],d=normVec(cross(r,n));let B=I.map(j=>bsg(dot(d,N[j]))),W=I.map(j=>bsg(dot(n,N[j])));for(let s of [-1,1])for(let t of [-1,1]){let Z=A.slice();I.forEach((j,k)=>Z[j]=(s*B[k])||(t*W[k]));assert(Z.every(v=>v),'lex');lex++;let key=Z.map(v=>v>0?'1':'0').join('');if(!dirs.has(key))dirs.set(key,{S:Z,r,d:d.map(x=>BigInt(s)*x),w:n.map(x=>BigInt(t)*x)});}}}
assert(dirs.size===2+inc-2*R.size,'Euler chamber count');return {dirs:[...dirs.values()],rays:2*R.size,inc,lex};}
function chamberU(C,Z){let {r,d,w,S}=Z,M=1n;for(let v of C.N){let t=2n*(abs(dot(v,d))+abs(dot(v,w)))+2n;if(t>M)M=t;}let u=normVec(r.map((x,i)=>M*M*x+M*d[i]+w[i]));assert(C.N.every((n,i)=>bsg(dot(n,u))===S[i]),'rep');return u;}
function symbolicFission(P0,m0,u){let P=P0.map(p=>p.map(BigInt)),m=m0.map(BigInt),n=P.length,rows=P.map(p=>[1n,...p,dot(p,p)]),r0=[1n,...m,dot(m,m)],r1=[0n,...u,2n*dot(m,u)],r2=[0n,0n,0n,0n,dot(u,u)],powers=0,checks=0,maxOrder=0;
function signD(F,K){let ids=F.map((i,j)=>i>=n?j:-1).filter(j=>j>=0),A=F.map(i=>(i<n?rows[i]:r0).slice(0,K));if(ids.length<2){let d=det(A);assert(d,'old GP');return bsg(d);}let i=ids[0],j=ids[1],s=F[i]===n?1n:-1n;A[i]=r1.slice(0,K).map(x=>x*s);let d=det(A);checks++;if(d){maxOrder=Math.max(maxOrder,1);return bsg(d);}A[j]=r2.slice(0,K);d=det(A);checks++;assert(d,'symbolic persistent degeneracy');maxOrder=Math.max(maxOrder,3);return bsg(d);}
let E=new Set;for(let F of comb(n+2,4)){let d=signD(F,4),ins=0;for(let i=0;i<n+2;i++)if(!F.includes(i)){let t=d*signD(F.concat(i),5);if(t<0)ins|=1<<i;powers++;}let cnt=pc(ins);if(cnt>3)continue;for(let s=0;s<16;s++)if(cnt+pc(s)===3){let k=ins;for(let j=0;j<4;j++)if(s>>j&1)k|=1<<F[j];E.add(k);}}
return {E:[...E].sort((a,b)=>a-b),powers,checks,maxOrder};}
function physicalNormals(P0,m0){let P=P0.map(p=>p.map(BigInt)),m=m0.map(BigInt),D=P.map(p=>sub(p,m)),ns=D.map(x=>dot(x,x)),W=[];for(let [i,j] of comb(P.length,2)){let v=normVec(cross(D[i],D[j]));assert(v,'cross');W.push(v);}for(let F of comb(P.length,3)){let [a,b,c]=F.map(i=>D[i]),cols=[cross(b,c),cross(c,a),cross(a,b)],d=dot(a,cols[0]);assert(d,'affine');let v=normVec(Array.from({length:3},(_,j)=>F.reduce((s,i,k)=>s+ns[i]*cols[k][j],0n)));assert(v,'sphere center displacement');W.push(v);}return W;}
function physicalRepresentative(P,m,u,N){let W=physicalNormals(P,m).concat(N),bad=W.filter(w=>!dot(w,u)),t=1n,v;do{v=[1n,t,t*t];t++;}while(bad.some(w=>!dot(w,v)));let K=1n;for(let w of W){let q=abs(dot(w,v))+1n;if(q>K)K=q;}let U=normVec(u.map((x,i)=>K*x+v[i]));assert(W.every(w=>dot(w,U)),'generic');assert(N.every(w=>bsg(dot(w,U))===bsg(dot(w,u))),'sign');return {U,bad:bad.length,t:String(t-1n)};}
function fastFission(P,m){let C=fissionInventory(P,m),H=fissionHoles(C),A=fastCells(C),min=1e9,max=0,hist={},Eset=new Map,checked=0;for(let Z of A.dirs){let E=fissionCatalog(C,Z.S),F=new Set(E),holes=H.filter(H=>H.Q.every(z=>!F.has(z))).map(H=>H.mask),k=holes.length;hist[k]=(hist[k]||0)+1;min=Math.min(min,k);max=Math.max(max,k);let key=E.join(',');if(!Eset.has(key))Eset.set(key,{Z,E,holes});checked+=H.length;}
let D=[...Eset.values()].sort((a,b)=>a.holes.length-b.holes.length),ids=[...new Set([0,1,2,3,Math.floor(D.length/4),Math.floor(D.length/2),Math.floor(D.length*3/4),D.length-1])],ctrl=[];
for(let i of ids){let R=D[i],u=chamberU(C,R.Z),p=physicalRepresentative(P,m,u,C.N),V=symbolicFission(P,m,p.U);assert(JSON.stringify(V.E)===JSON.stringify(R.E),'symbolic control');let M=[...C.P.flat(),...C.m,...p.U].map(abs).reduce((s,x)=>s>x?s:x,1n),den=10n**12n*(M+1n)**10n;ctrl.push({u:u.map(String),physicalU:p.U.map(String),bad:p.bad,t:p.t,M:String(M),den:String(den),edges:V.E.length,holes:R.holes.length,powers:V.powers,checks:V.checks,maxOrder:V.maxOrder});}
return {normals:C.N.length,rays:A.rays,inc:A.inc,cells:A.dirs.length,lex:A.lex,checked,min,max,hist,catalogs:Eset.size,ctrl};}

function projectedPairs(P,m,u0){let U=u0.map(BigInt),D=P.map(p=>sub(p.map(BigInt),m.map(BigInt))),sq=D.map(d=>dot(d,d)),K=sq.reduce(lcm,1n),Q=D.map((d,i)=>d.map(x=>x*(K/sq[i]))).concat([[0n,0n,0n]]),n=P.length,R=new Map;for(let [i,j] of comb(n+1,2)){let v=normVec(cross(U,sub(Q[i],Q[j])),true);if(v)R.set(v.join(','),v);}
let out=new Set,checks=0;for(let v of R.values())for(let s of [-1n,1n]){let r=v.map(x=>s*x),t=normVec(cross(U,r));assert(t,'projection tangent');for(let g of [-1n,0n,1n]){let a=Q.map(q=>dot(r,q)),b=Q.map(q=>g*dot(t,q)),F=Array.from({length:n+1},(_,i)=>i).sort((i,j)=>-bsg((a[i]-a[j])||b[i]-b[j]));checks+=n+1;if(F[0]===n||F[1]===n)continue;if(a[F[1]]===a[F[2]]&&b[F[1]]===b[F[2]])continue;out.add((1<<F[0])|(1<<F[1]));}}
return {pairs:[...out].sort((a,b)=>a-b),rays:R.size,checks};}
function projControl(P,m,u){let C=fissionInventory(P,m),S=C.N.map(v=>bsg(dot(v,u.map(BigInt)))),F=C.T.filter(T=>T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)>0)&&T.all.some(j=>S[Math.abs(j)-1]*Math.sign(j)<0)).map(T=>T.mask).sort((a,b)=>a-b),E=projectedPairs(P,m,u);assert(JSON.stringify(F)===JSON.stringify(E.pairs),'projection pair mismatch');return {u,pairs:F.length,rays:E.rays,checks:E.checks};}

function checkFissionInventory(P,m){let C=fissionInventory(P,m),n=P.length,E=generalCatalog(P.concat([m]),3),A=new Set(E.E[2]),B=new Set(E.E[3]),T=new Set(C.T.map(t=>t.mask)),checks=0;
for(let F of comb(n,2)){let z=(1<<F[0])|(1<<F[1]);assert(T.has(z)===(A.has(z)&&B.has(z|1<<n)),'adjacency equivalence');checks++;}
let rank=false;for(let [i,j,k] of comb(C.N.length,3))if(det([C.N[i],C.N[j],C.N[k]])){rank=true;break;}assert(rank,'rank3');
let safe=0;for(let F of comb(n+1,5))if([...comb(5,3)].every(J=>!B.has(J.reduce((z,i)=>z|1<<F[i],0))))safe++;assert(safe===0,'actual old15 not no-hole');
return {checks,rank,safe,oldB3:B.size};}
function literalControl(P,m,u0){let C=fissionInventory(P,m),u=u0.map(BigInt),S=C.N.map(v=>bsg(dot(v,u)));assert(S.every(x=>x),'generic');let E=fissionCatalog(C,S),d=1000000000n,PP=P.map(p=>p.map(v=>String(BigInt(v)*d))),X=m.map((v,i)=>String(BigInt(v)*d+u[i])),Y=m.map((v,i)=>String(BigInt(v)*d-u[i])),A=generalCatalog(PP.concat([X,Y]),3);assert(JSON.stringify(E)===JSON.stringify(A.E[3].slice().sort((a,b)=>a-b)),'literal fission');let proj=projControl(P,m,u0);return {u:u0,edges:E.length,power:A.power,proj};}

function replayFissionAll(W,A,G){let out=[],tot={rays:0,safeChecks:0,oldPairs:0,literal:0,physicalPower:0,projectionChecks:0};
for(let [i,I] of W.entries()){let R=weakFissionRays(I.P,I.m),expected={...I};delete expected.D;assert(JSON.stringify(R)===JSON.stringify(expected),'weak case '+i);let D=A[i],inv=checkFissionInventory(I.P,I.m);assert(JSON.stringify(inv)===JSON.stringify(D.inv),'inventory audit');let ctrl=D.ctrl.map(c=>literalControl(I.P,I.m,c.u));assert(JSON.stringify(ctrl)===JSON.stringify(D.ctrl),'literal audit');let C=fissionInventory(I.P,I.m),H=fissionHoles(C),E=new Set(weakFissionCatalog(C,C.N.map(v=>0))),allDirections=H.filter(h=>h.Q.every(z=>!E.has(z))).length;
out.push({D:I.D,min:R.min,max:R.max,rays:R.rays,safeChecks:R.checks,oldB3:inv.oldB3,allOrientationsAllowedSafe:allDirections});tot.rays+=R.rays;tot.safeChecks+=R.checks;tot.oldPairs+=inv.checks;tot.literal+=ctrl.length;tot.physicalPower+=ctrl.reduce((s,c)=>s+c.power,0);tot.projectionChecks+=ctrl.reduce((s,c)=>s+c.proj.checks,0);}
let generic=fastFission(W[0].P,W[0].m);assert(JSON.stringify(generic)===JSON.stringify(G),'generic census');return {out,tot,generic:{normals:generic.normals,rays:generic.rays,inc:generic.inc,cells:generic.cells,min:generic.min,max:generic.max,catalogs:generic.catalogs,symbolicControls:generic.ctrl.length,symbolicPowers:generic.ctrl.reduce((s,c)=>s+c.powers,0)}};}

const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));let G=read('generic-meta.json');G.ctrl=read('generic-ctrl-0.json').concat(read('generic-ctrl-1.json'));console.log(JSON.stringify(replayFissionAll(read('weak-results.json'),read('audit-results.json'),G)));
