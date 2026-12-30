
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
function marginGenerators(C,Q,Xin,Xout){let pairs=[];for(let x of Xin)pairs.push([x,C.P[Q.w]]);for(let y of Xout)pairs.push([C.P[Q.a],y]);for(let x of Xin)for(let y of Xout)pairs.push([x,y]);let rows=pairs.map(([p,q])=>({v:sub(q,p),b:dot(q,q)-dot(p,p)})),G=[],meta=[];for(let {c,d} of Q.V){G.push(rows.map(({v,b})=>d*b-2n*dot(c,v)).concat(d));meta.push({c,d});}for(let r of Q.R){G.push(rows.map(({v})=>-2n*dot(r,v)).concat(0n));meta.push({c:r,d:0n});}return {G,meta,pairs};}
function strictDual(G){let k=G[0].length-1,I=[];for(let j=0;j<k;j++)I.push({n:Array.from({length:k},(_,i)=>i===j?-1n:0n),b:0n});I.push({n:Array(k).fill(1n),b:1n});for(let g of G)I.push({n:g.slice(0,k).map(x=>x-g[k]),b:-g[k]});
let W=Array(k+1).fill(0n),found=0,checks=0,verts=0,vertices=[],seen=new Set;
for(let J of comb(I.length,k)){let Q=J.map(i=>I[i]),d,c;if(k===2){d=Q[0].n[0]*Q[1].n[1]-Q[0].n[1]*Q[1].n[0];if(!d)continue;c=[Q[0].b*Q[1].n[1]-Q[0].n[1]*Q[1].b,Q[0].n[0]*Q[1].b-Q[0].b*Q[1].n[0]];}
else {let cols=[cross(Q[1].n,Q[2].n),cross(Q[2].n,Q[0].n),cross(Q[0].n,Q[1].n)];d=dot(Q[0].n,cols[0]);if(!d)continue;c=Array.from({length:3},(_,j)=>Q.reduce((s,x,i)=>s+x.b*cols[i][j],0n));}
let s=BigInt(bsg(d));d*=s;c=c.map(x=>x*s);verts++;let ok=true;for(let q of I){checks++;if(dot(q.n,c)>q.b*d){ok=false;break;}}if(!ok)continue;
let z=c.concat(d-c.reduce((s,x)=>s+x,0n)),g=z.reduce(gcd,0n);z=z.map(x=>x/g);let key=z.join(",");if(!seen.has(key)){seen.add(key);vertices.push(z);}found++;}
assert(found>0,'no dual');let den=vertices.map(z=>z.reduce((s,x)=>s+x,0n)).reduce(lcm,1n);for(let z of vertices){let d=z.reduce((s,x)=>s+x,0n);W=W.map((x,i)=>x+z[i]*(den/d));}assert(W.every(x=>x>=0n),'dual sign');let g=W.reduce(gcd,0n);W=W.map(x=>x/g);assert(G.every(v=>dot(W,v)<0n),'not strict dual');return {W,checks,verts,found};}
function polyCoeffs(W,pairs,x,y){let Kx=0n,Ky=0n;for(let i=0;i<pairs.length;i++){let [p,q]=pairs[i],w=W[i];if(p===x)Kx-=w;if(q===x)Kx+=w;if(p===y)Ky-=w;if(q===y)Ky+=w;}return {Kx,Ky};}
function maxQuadCeil(A,B,L){let b=B<0n?-B:B;if(A>=0n||b> -2n*A*L)return A*L*L+b*L;let n=b*b,d=-4n*A;return (n+d-1n)/d;}
function genUpper(g,meta,W,K,x,y,L,Q=1n){let base=dot(g,W)*Q*Q,{c,d}=meta,sum=base;for(let [P,k] of [[x,K.Kx],[y,K.Ky]])for(let j=0;j<3;j++){let A=k*d,B=2n*k*(d*P[j]-c[j]);sum+=maxQuadCeil(A,B*Q,L);}return sum;}
function holeCertificate(C,x0,y0,H,scale=1000000n){let x=x0.map(BigInt),y=y0.map(BigInt),T=[],all=[],stats={pieces:0,generators:0,dualVerts:0,dualChecks:0};for(let F of comb(5,3)){let mask=F.reduce((s,i)=>s|1<<H[i],0),old=mask&((1<<C.n)-1),Xin=[],Xout=[];if(mask>>C.n&1)Xin.push(x);else Xout.push(x);if(mask>>(C.n+1)&1)Xin.push(y);else Xout.push(y);let rows=[];if(C.T.has(old))for(let Q of C.T.get(old)){let A=marginGenerators(C,Q,Xin,Xout),D=strictDual(A.G),K=polyCoeffs(D.W,A.pairs,x,y);rows.push({a:Q.a,w:Q.w,W:D.W.map(String)});all.push({G:A.G,meta:A.meta,W:D.W,K});stats.pieces++;stats.generators+=A.G.length;stats.dualVerts+=D.verts;stats.dualChecks+=D.checks;}
 T.push({mask,old,rows});}
function safe(L){for(let A of all)for(let i=0;i<A.G.length;i++)if(genUpper(A.G[i],A.meta[i],A.W,A.K,x,y,L,scale)>=0n)return false;return true;}
let lo=0n,hi=1n;while(hi<10000000000n*scale&&safe(hi)){lo=hi;hi*=2n;}while(hi-lo>1n){let m=(hi+lo)/2n;if(safe(m))lo=m;else hi=m;}assert(safe(lo),'radius');return {H,triples:T,L:String(lo),scale:String(scale),stats};}

function addRat(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=gcd(n,d);return [n/g,d/g];}
function quadMax(A,B,L,Q){let a=B<0n?-B:B;if(A<0n&&a*Q<=-2n*A*L)return [B*B,-4n*A];return [A*L*L+a*L*Q,Q*Q];}
function exactWeightedMax(g,meta,W,K,x,y,L,Q){let S=[dot(g,W),1n],{c,d}=meta;for(let [z,k] of [[x,K.Kx],[y,K.Ky]])for(let j=0;j<3;j++)S=addRat(S,quadMax(k*d,2n*k*(d*z[j]-c[j]),L,Q));return S;}
function recalc(P,x0,y0,cert){let C=jointInventory(P),x=x0.map(BigInt),y=y0.map(BigInt),H=cert.H,all=[],polyChecks=0,stats={pieces:0,gen:0};
for(let T of cert.triples){let old=T.old,Xin=[],Xout=[];if(T.mask>>C.n&1)Xin.push(x);else Xout.push(x);if(T.mask>>(C.n+1)&1)Xin.push(y);else Xout.push(y);if(!C.T.has(old)){assert(!T.rows.length,'old absent');continue;}
for(let Q of C.T.get(old)){let row=T.rows.find(r=>r.a===Q.a&&r.w===Q.w),W=row.W.map(BigInt),A=marginGenerators(C,Q,Xin,Xout),K=polyCoeffs(W,A.pairs,x,y);assert(W.every(v=>v>=0n)&&A.G.every(g=>dot(W,g)<0n),'strict');
let DX=[17n,-33n,9n],DY=[-9n,21n,47n],xx=x.map((v,i)=>v+DX[i]),yy=y.map((v,i)=>v+DY[i]),U=Xin.map(z=>z===x?xx:yy),V=Xout.map(z=>z===x?xx:yy),A2=marginGenerators(C,Q,U,V);
for(let [i,g] of A.G.entries()){let {c,d}=A.meta[i],expected=dot(W,g);for(let [z,ds,k] of [[x,DX,K.Kx],[y,DY,K.Ky]])for(let j=0;j<3;j++)expected+=k*(d*ds[j]*ds[j]+2n*(d*z[j]-c[j])*ds[j]);assert(expected===dot(W,A2.G[i]),'polynomial mismatch');polyChecks++;}all.push({A,W,K});stats.pieces++;stats.gen+=A.G.length;}}
function good(L,Q=1n){for(let {A,W,K} of all)for(let i=0;i<A.G.length;i++)if(genUpper(A.G[i],A.meta[i],W,K,x,y,L,Q)>=0n)return false;return true;}
let lo=0n,hi=1n,Q=1000n;while(hi<10000000000n*Q&&good(hi,Q)){lo=hi;hi*=2n;}while(hi-lo>1n){let m=(hi+lo)/2n;if(good(m,Q))lo=m;else hi=m;}
let independent=0;for(let {A,W,K} of all)for(let i=0;i<A.G.length;i++){let v=exactWeightedMax(A.G[i],A.meta[i],W,K,x,y,lo,Q);assert(v[0]<0n,'independent max');independent++;}
return {H,L:String(lo),scale:String(Q),polyChecks,independent,stats};
}
function replayBox(P,x0,y0,cert){let C=jointInventory(P),x=x0.map(BigInt),y=y0.map(BigInt),L=BigInt(cert.L),scale=BigInt(cert.scale),pieceChecks=0,genChecks=0,N0=0;
let H=cert.H;assert(cert.triples.length===10,'triples');let allMasks=new Set([...comb(5,3)].map(F=>F.reduce((s,i)=>s|1<<H[i],0)));
for(let T of cert.triples){assert(allMasks.delete(T.mask),'target mask');let old=T.mask&((1<<C.n)-1),Xin=[],Xout=[];assert(old===T.old,'old');if(T.mask>>C.n&1)Xin.push(x);else Xout.push(x);if(T.mask>>(C.n+1)&1)Xin.push(y);else Xout.push(y);
if(!C.T.has(old)){assert(T.rows.length===0,'old false');N0++;continue;}let rows=C.T.get(old);assert(rows.length===T.rows.length,'pieces count');for(let Q of rows){let m=T.rows.find(r=>r.a===Q.a&&r.w===Q.w);assert(m,'piece missing');let W=m.W.map(BigInt),A=marginGenerators(C,Q,Xin,Xout),K=polyCoeffs(W,A.pairs,x,y);assert(W.every(z=>z>=0n),'dual sign');for(let i=0;i<A.G.length;i++){assert(dot(W,A.G[i])<0n,'dual not strict');assert(genUpper(A.G[i],A.meta[i],W,K,x,y,L,scale)<0n,'interval fail');genChecks++;}pieceChecks++;}}
assert(!allMasks.size,'missing triple');let seed=199,corner=0,power=0,skip=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n);}let r=Number(L/scale);
for(let t=0;t<24;t++){let X=x0.map(v=>v+(t<8?(rand(2)?1:-1)*r:rand(2*r+1)-r)),Y=y0.map(v=>v+(t<8?(rand(2)?1:-1)*r:rand(2*r+1)-r));let A;try{A=generalCatalog(P.concat([X,Y]),3);}catch(e){skip++;continue;}let E=new Set(A.E[3]);for(let F of comb(5,3))assert(!E.has(F.reduce((z,i)=>z|1<<H[i],0)),'corner false');corner++;power+=A.power;}
return {pieceChecks,genChecks,oldAbsent:N0,corner,power,skip};}

function rat(n,d=1n){if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
function rsub(a,b){return rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
function vertexOld(p,c,d){return [d*dot(p,p)-2n*dot(c,p),1n];}
function vertexBox(B,c,d,sel){let mn=0n,mx=0n;for(let j=0;j<3;j++){let a=d*B.L[j]-c[j]*B.d,b=d*B.H[j]-c[j]*B.d;mn+=a>0n?a*a:b<0n?b*b:0n;mx+=a*a>b*b?a*a:b*b;}return rat((sel?mn:mx)-dot(c,c)*B.d*B.d,d*B.d*B.d);}
function rayOld(p,r){return [-2n*dot(r,p),1n];}
function rayBox(B,r,sel){let n=0n;for(let j=0;j<3;j++){let a=-2n*r[j],x=sel?(a>0n?B.L[j]:B.H[j]):(a>0n?B.H[j]:B.L[j]);n+=a*x;}return rat(n,B.d);}
function upperGenerators(C,Q,Xin,Xout){let params=[],G=[],units=[];for(let x of Xin)params.push([x,{old:Q.w}]);for(let y of Xout)params.push([{old:Q.a},y]);for(let x of Xin)for(let y of Xout)params.push([x,y]);
function row(F,old,last){let a=params.map(([p,q])=>rsub(q.old!==undefined?old(C.P[q.old]):F(q),p.old!==undefined?old(C.P[p.old]):F(p))).concat([[last,1n]]),den=a.map(v=>v[1]).reduce(lcm,1n);G.push(a.map(([n,d])=>n*(den/d)));units.push(den);}
for(let {c,d} of Q.V)row(x=>vertexBox(x.B,c,d,x.sel),p=>vertexOld(p,c,d),d);
for(let r of Q.R)row(x=>rayBox(x.B,r,x.sel),p=>rayOld(p,r),0n);
return {G,units,params};}
function boxDualTrace(C,mask,X,Y,cert=false){let old=mask&((1<<C.n)-1);if(!C.T.has(old))return {yes:true,old,rows:[],checks:0,pieces:0};let Xin=[],Xout=[];for(let [j,B] of [[C.n,X],[C.n+1,Y]]){let sel=!!(mask>>j&1),v={B,sel};(sel?Xin:Xout).push(v);}
let rows=[],checks=0,pieces=0;
for(let Q of C.T.get(old)){let A=upperGenerators(C,Q,Xin,Xout);if(A.G.some(g=>g.slice(0,-1).every(x=>x>0n)))return {yes:false,pieces,checks};let R=dualFeasible(A.G);checks+=R.checks;pieces++;if(!R.dual)return {yes:false,checks,pieces};if(cert){let W=R.c.concat(R.d-R.c.reduce((s,x)=>s+x,0n)),g=W.reduce(gcd,0n);W=W.map(x=>x/g);assert(W.every(x=>x>=0n)&&A.G.every(v=>dot(W,v)<=0n),'upper dual');rows.push({a:Q.a,w:Q.w,W:W.map(String)});}}
return {yes:true,old,rows,checks,pieces};}
function boxDualHole(C,H,X,Y,cert=false){let rows=[],checks=0,pieces=0;for(let F of comb(5,3)){let m=F.reduce((s,i)=>s|1<<H[i],0),R=boxDualTrace(C,m,X,Y,cert);checks+=R.checks;pieces+=R.pieces;if(!R.yes)return {yes:false,checks,pieces};if(cert)rows.push({mask:m,old:R.old,rows:R.rows});}return {yes:true,H,rows,checks,pieces};}

function boxAt(p,L,D=1n){return {L:p.map(x=>BigInt(x)*D-L),H:p.map(x=>BigInt(x)*D+L),d:D};}
function extremizer(B,c,d,sel){let D=d>0n?B.d*d:B.d,num=[];for(let j=0;j<3;j++){if(d>0n){let a=B.L[j]*d,b=B.H[j]*d,z=c[j]*B.d;if(sel)num.push(z<a?a:z>b?b:z);else num.push(abs(a-z)>=abs(b-z)?a:b);}else {let co=-2n*c[j];num.push(sel?(co>0n?B.L[j]:B.H[j]):(co>0n?B.H[j]:B.L[j]));}}return {num,D};}
function verifyOptimal(C,H,X,Y,cert){let pieces=0,generators=0,attained=0,ctrl=0;for(let T of cert.rows){let old=T.old;if(!C.T.has(old)){assert(!T.rows.length,'old');continue;}let Xin=[],Xout=[];for(let [j,B] of [[C.n,X],[C.n+1,Y]]){let sel=!!(T.mask>>j&1),u={B,sel};(sel?Xin:Xout).push(u);}
for(let Q of C.T.get(old)){let G=upperGenerators(C,Q,Xin,Xout),w=T.rows.find(s=>s.a===Q.a&&s.w===Q.w).W.map(BigInt);assert(w.every(v=>v>=0n)&&w.some(v=>v>0n),'weights');let metas=Q.V.concat(Q.R.map(r=>({c:r,d:0n})));for(let [i,{c,d}] of metas.entries()){let V=G.G[i],U=G.units[i];assert(dot(w,V)<=0n,'dual upper');generators++;let ex=new Map;for(let z of [...Xin,...Xout])ex.set(z,extremizer(z.B,c,d,z.sel));function point(z,mode){if(z.old!==undefined)return {num:C.P[z.old],D:1n};if(mode===0)return ex.get(z);return {num:z.B.L.map((v,j)=>v*(BigInt(mode%3))+z.B.H[j]*(BigInt(2-mode%3))),D:2n*z.B.d};} 
for(let mode=0;mode<4;mode++){for(let [k,[p,q]] of G.params.entries()){let P=point(p,mode),Q1=point(q,mode),Z=P.D*Q1.D,a=P.num.map(t=>t*Q1.D),b=Q1.num.map(t=>t*P.D),n=d*(dot(b,b)-dot(a,a))-2n*dot(c,sub(b,a))*Z;assert(V[k]*Z*Z>=n*U,'upper bound');if(mode===0){assert(V[k]*Z*Z===n*U,'not attained');attained++;}else ctrl++;}assert(V[V.length-1]===d*U,'last');}}
pieces++;}}
return {pieces,generators,attained,ctrl};}
function radiusTest(I){let C=jointInventory(I.P),H=I.cert.H,lo=0n,hi=1000000000n,tests=0;while(hi-lo>1n){let L=(lo+hi)/2n,r=boxDualHole(C,H,boxAt(I.x,L),boxAt(I.y,L));tests+=r.checks;if(r.yes)lo=L;else hi=L;}
let X=boxAt(I.x,lo),Y=boxAt(I.y,lo),cert=boxDualHole(C,H,X,Y,true);assert(cert.yes,'cert');let proof=verifyOptimal(C,H,X,Y,cert);let seed=8123,corner=0,power=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n);}let R=Number(lo);
for(let t=0;t<24;t++){let A=I.x.map(v=>v+(t<8?(rand(2)?1:-1)*R:rand(2*R+1)-R)),B=I.y.map(v=>v+(t<8?(rand(2)?1:-1)*R:rand(2*R+1)-R));let cat=generalCatalog(I.P.concat([A,B]),3);let E=new Set(cat.E[3]);for(let F of comb(5,3))assert(!E.has(F.reduce((z,i)=>z|1<<H[i],0)),'physical');corner++;power+=cat.power;}
return {L:String(lo),cert,proof,tests,corner,power};}

function replayUniform(I,U){let C=jointInventory(I.P),H=I.cert.H,L=BigInt(U.L),X=boxAt(I.x,L),Y=boxAt(I.y,L),expected=new Set([...comb(5,3)].map(F=>F.reduce((s,i)=>s|1<<H[i],0)));assert(U.cert.yes&&U.cert.rows.length===10,'certificate count');
for(let T of U.cert.rows){assert(expected.delete(T.mask),'target');assert(T.old===(T.mask&((1<<C.n)-1)),'old');let Q=C.T.get(T.old)||[];assert(T.rows.length===Q.length,'rows');for(let piece of Q){let R=T.rows.filter(r=>r.a===piece.a&&r.w===piece.w);assert(R.length===1,'unique piece');assert(R[0].W.length===((pc(T.old)===2)?4:3),'weight dimension');}}assert(!expected.size,'targets');
let proof=verifyOptimal(C,H,X,Y,U.cert);let seed=8123,corner=0,power=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n);}let radius=Number(L);
for(let t=0;t<24;t++){let A=I.x.map(v=>v+(t<8?(rand(2)?1:-1)*radius:rand(2*radius+1)-radius)),B=I.y.map(v=>v+(t<8?(rand(2)?1:-1)*radius:rand(2*radius+1)-radius));let cat=generalCatalog(I.P.concat([A,B]),3),E=new Set(cat.E[3]);for(let F of comb(5,3))assert(!E.has(F.reduce((s,i)=>s|1<<H[i],0)),'physical');corner++;power+=cat.power;}return {proof,corner,power};}
function replaySuite(I,R,U){let rows=[];for(let bank of R){let out=controls(bank.P,bank.rows.map(r=>[r.x,r.y]));assert(JSON.stringify(out)===JSON.stringify(bank),'control mismatch');rows.push({n:bank.P.length,inventory:out.inventory,pairs:out.rows.length,falsePos:[0,1,2].map(j=>out.rows.reduce((s,x)=>s+x.bad[j].length,0))});}
let C=generalCatalog(I.P.concat([I.x,I.y]),3),E=new Set(C.E[3]),safe=0;for(let H of comb(16,5))if([...comb(5,3)].every(F=>!E.has(F.reduce((z,j)=>z|1<<H[j],0))))safe++;assert(safe===I.Hcount,'actual stock safe count');
let balanced=replayBox(I.P,I.x,I.y,I.cert),rational=recalc(I.P,I.x,I.y,I.cert);assert(rational.L===I.cert.L&&rational.scale===I.cert.scale,'rational maximum');let uniform=replayUniform(I,U);
return {rows,safe,balanced,rational,uniform};}

const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));
console.log(JSON.stringify(replaySuite(read('robust-box-input.json'),read('controls.json'),read('uniform-box-result.json'))));
