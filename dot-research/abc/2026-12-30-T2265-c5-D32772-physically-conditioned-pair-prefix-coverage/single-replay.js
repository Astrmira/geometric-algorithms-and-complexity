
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

function formulaClauses(C){let n=C.n,clauses=[],seen=new Set;for(let k of [4,5])for(let F of comb(n,k)){let L=[];for(let J of comb(k,3)){let m=J.reduce((s,i)=>s|1<<F[i],0),T=C.T.get(m);if(T){for(let i of T.B)L.push(-1-i);for(let h of T.outH)L.push(1+C.balls.length+h);}}if(k===4)for(let J of comb(4,2)){let m=J.reduce((s,i)=>s|1<<F[i],0),T=C.T.get(m);if(T){for(let i of T.B)L.push(1+i);for(let h of T.inH)L.push(1+C.balls.length+h);}}L=[...new Set(L)].sort((a,b)=>a-b);let key=L.join(',');if(!seen.has(key)){seen.add(key);clauses.push({F,k,L});}}return clauses;}
function normI(A){let g=A.reduce(gcd,0n);if(g<0n)g=-g;return g?A.map(x=>x/g):A;}
function compareFrac(a,b){let q=a[0]*b[1]-b[0]*a[1];return q>0n?1:q<0n?-1:0;}
function invertFormula(C,cl,pidx){let p=C.P[pidx],S=C.balls.map(({d,c,R})=>{let z=p.map((a,j)=>d*a-c[j]);return {sign:bsg(R-dot(z,z)),I:z.map(x=>-2n*d*x).concat(-d*d),val:R-dot(z,z),L:2n*d*z.reduce((s,x)=>s+(x<0n?-x:x),0n),d};}),H=C.half.map(({w,v,sign})=>{let s=BigInt(sign),q=s*dot(v,sub(p,C.P[w]));return {sign:bsg(q),I:v.map(x=>s*x).concat(0n),val:q,L:v.reduce((z,x)=>z+(x<0n?-x:x),0n)};});
let I=[],m=new Map,clauses=[],seen=new Set,R0=1000000000n,rho=[R0,1n];for(let z of S)if(z.val){let a=z.val<0n?-z.val:z.val,b=2n*(z.L+z.d*z.d*R0),r=[a,b];if(compareFrac(r,rho)<0)rho=r;}for(let z of H)if(z.val&&z.L){let r=[z.val<0n?-z.val:z.val,2n*z.L];if(compareFrac(r,rho)<0)rho=r;}
function add(A){A=normI(A);let key=A.join(','),i=m.get(key);if(i!==undefined)return i;i=I.length;I.push(A);m.set(key,i);return i;}
for(let K of cl){let sat=false,L=[];for(let l of K.L){let j=Math.abs(l)-1,z,s=BigInt(l>0?1:-1);if(j<C.balls.length)z=S[j];else{z=H[j-C.balls.length];s=1n;}if(z.sign*Number(s)>0){sat=true;break;}if(!z.sign)L.push(add(z.I.map(x=>x*s)));}if(sat)continue;L=[...new Set(L)].sort((a,b)=>a-b);let key=L.join(',');if(!seen.has(key)){seen.add(key);clauses.push(L);}}
clauses.sort((a,b)=>a.length-b.length);let minimal=[];for(let L of clauses)if(!minimal.some(K=>K.every(i=>L.includes(i))))minimal.push(L);
return {pidx,p,rho,I,clauses:minimal};}

function localCubeFormula(C,cl,pidx,L){let p=C.P[pidx],S=C.balls.map(({d,c,R})=>{let z=p.map((a,j)=>d*a-c[j]),val=R-dot(z,z),lip=2n*d*z.reduce((s,x)=>s+(x<0n?-x:x),0n)*L+3n*d*d*L*L;return {val,lip,I:z.map(x=>-2n*d*x).concat(-d*d)};}),H=C.half.map(({w,v,sign})=>{let s=BigInt(sign),val=s*dot(v,sub(p,C.P[w])),lip=v.reduce((z,x)=>z+(x<0n?-x:x),0n)*L;return {val,lip,I:v.map(x=>s*x).concat(0n)};});
let I=[],map=new Map,clauses=[],seen=new Set;function add(A){A=normI(A);let key=A.join(','),i=map.get(key);if(i!==undefined)return i;i=I.length;I.push(A);map.set(key,i);return i;}
for(let K of cl){let skip=false,J=[];for(let l of K.L){let j=Math.abs(l)-1,z,s=BigInt(l>0?1:-1);if(j<C.balls.length)z=S[j];else{z=H[j-C.balls.length];s=1n;}let val=z.val*s;if(val>0n||val<0n&&-val<z.lip){skip=true;break;}if(!val)J.push(add(z.I.map(x=>x*s)));}if(skip)continue;J=[...new Set(J)].sort((a,b)=>a-b);let key=J.join(',');if(!seen.has(key)){seen.add(key);clauses.push({J,F:K.F,k:K.k});}}
clauses.sort((a,b)=>a.J.length-b.J.length);let min=[];for(let K of clauses)if(!min.some(J=>J.J.every(i=>K.J.includes(i))))min.push(K);return {I,clauses:min,p:p.map(String),L:String(L),pidx};}
function cubeDirection(C){let I=C.I,L=BigInt(C.L),all=0,valid=0,signChecks=0,faces=[];
for(let ax=0;ax<3;ax++)for(let s of [-1n,1n]){let eq=I.map(A=>normI(A.slice(0,3).filter((_,i)=>i!==ax).concat(A[ax]*s+3n*(A[3]<0n?-A[3]:A[3])*L))),lines=eq.concat([[1n,0n,1n],[-1n,0n,1n],[0n,1n,1n],[0n,-1n,1n]]),cnt=0,vs=0,wit=null;
let seen=new Set;outer:for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b,c]=lines[i],[d,e,f]=lines[j],det=a*e-b*d;if(!det)continue;let x=b*f-c*e,y=c*d-a*f;if(det<0n){det=-det;x=-x;y=-y;}if(x< -det||x>det||y< -det||y>det)continue;cnt++;let g=gcd(gcd(x,y),det),key=[x/g,y/g,det/g].join(',');if(seen.has(key))continue;seen.add(key);vs++;let ok=true,Z=new Int8Array(eq.length);Z.fill(2);for(let K of C.clauses){let hit=false;for(let l of K.J){if(Z[l]===2){let [a,b,c]=eq[l];Z[l]=bsg(a*x+b*y+c*det);signChecks++;}if(Z[l]>=0){hit=true;break;}}if(!hit){ok=false;break;}}if(ok){wit=[x.toString(),y.toString(),det.toString()];break outer;}}
all+=cnt;valid+=vs;faces.push({ax,s:String(s),intersections:cnt,unique:vs,wit});if(wit)return {excluded:false,all,valid,signChecks,faces};}
return {excluded:true,all,valid,signChecks,faces};}

function exactClause(C,F,k){let L=[];for(let J of comb(k,3)){let m=J.reduce((s,i)=>s|1<<F[i],0),T=C.T.get(m);if(T){for(let i of T.B)L.push(-1-i);for(let h of T.outH)L.push(1+C.balls.length+h);}}if(k===4)for(let J of comb(4,2)){let m=J.reduce((s,i)=>s|1<<F[i],0),T=C.T.get(m);if(T){for(let i of T.B)L.push(1+i);for(let h of T.inH)L.push(1+C.balls.length+h);}}return [...new Set(L)];}
function exactBox(root,path){let L=root.lo.map(x=>BigInt(x)*1000000000n),H=root.hi.map(x=>BigInt(x)*1000000000n),d=1n;for(let s of path){let p=0;for(let j=1;j<3;j++)if(H[j]-L[j]>H[p]-L[p])p=j;let mid=L[p]+H[p];L=L.map(x=>2n*x);H=H.map(x=>2n*x);d*=2n;if(s==='0')H[p]=mid;else{assert(s==='1','path');L[p]=mid;}}return {L,H,d};}
function literalFalse(C,B,l){let j=Math.abs(l)-1;if(j<C.balls.length){let {c,d,R}=C.balls[j],mn=0n,mx=0n;for(let h=0;h<3;h++){let a=d*B.L[h]-c[h]*B.d,b=d*B.H[h]-c[h]*B.d;mn+=a>0n?a*a:b<0n?b*b:0n;mx+=a*a>b*b?a*a:b*b;}let r=R*B.d*B.d;return l>0?mn>=r:mx<=r;}
let H=C.half[j-C.balls.length],v=H.v.map(x=>x*BigInt(H.sign));let max=v.reduce((s,a,k)=>s+a*((a>0n?B.H[k]:B.L[k])-C.P[H.w][k]*B.d),0n);return max<=0n;}
function rootContains(C,root,K){let L=exactClause(C,K.F,K.k);assert(K.k===4&&L.length&&L.every(i=>i>0&&i<=C.balls.length),'root not pure balls');for(let l of L){let {c,d,R}=C.balls[l-1];for(let j=0;j<3;j++){let a=c[j]-d*BigInt(root.lo[j])*1000000000n,b=d*BigInt(root.hi[j])*1000000000n-c[j];assert(a>=0n&&b>=0n&&a*a>=R&&b*b>=R,'root enclosure');}}return L.length;}
function completePaths(paths){let root={};for(let p of paths){let v=root;for(let s of p){assert(!v.end,'prefix conflict');if(!v[s])v[s]={};v=v[s];}assert(!v.end&&!v['0']&&!v['1'],'duplicate/prefix');v.end=true;}
function go(v){if(v.end)return 1;assert(v['0']&&v['1'],'tree hole');return 1+go(v['0'])+go(v['1']);}return go(root);}
function cubeContains(C,B,pidx,L){let p=C.P[pidx];return B.L.every((x,j)=>x>=(p[j]-L)*B.d&&B.H[j]<=(p[j]+L)*B.d);}

const fs=require("fs"),entries=JSON.parse(fs.readFileSync(process.argv[2]||"manifest.json","utf8")),res=[];
for(let entry of entries){let B=JSON.parse(fs.readFileSync(entry.input,"utf8")),leaves=[];for(let f of entry.leaves)leaves.push(...JSON.parse(fs.readFileSync(f,"utf8")));
let C=exactInsertionInventory(B.P),cl=formulaClauses(C),n=completePaths(leaves.map(e=>e.path).concat(B.open)),rootBalls=rootContains(C,B.root,B.K),tests=0;
let oldE=new Set([...C.T.keys()].filter(m=>pc(m)===3));for(let F of comb(C.n,5))assert([...comb(5,3)].some(J=>oldE.has(J.reduce((z,k)=>z|1<<F[k],0))),"prefix hole");
for(let e of leaves){let Q=exactBox(B.root,e.path),L=exactClause(C,e.F,e.k);for(let l of L){assert(literalFalse(C,Q,l),"box "+entry.id+" "+e.path);tests++;}}
let local=[],dups=[];for(let {j,L} of B.local){let r=cubeDirection(localCubeFormula(C,cl,j,BigInt(L)));assert(r.excluded,"local");local.push({j,L,...r});let E=new Set(dupCatalogue(C,j)),R=exactPredict(C,C.P[j]);assert(JSON.stringify(R.E)===JSON.stringify([...E]),"duplicate");let H=[];for(let F of comb(C.n+1,5))if([...comb(5,3)].every(J=>!E.has(J.reduce((z,i)=>z|1<<F[i],0))))H.push(F.reduce((z,i)=>z|1<<i,0));assert(H.length,"duplicate hole");dups.push({j,holes:H.length,safe:H[0]});}
let owners=[];for(let path of B.open){let Q=exactBox(B.root,path),e=B.local.find(x=>cubeContains(C,Q,x.j,BigInt(x.L)));assert(e,"local cover");owners.push(e.j);}
res.push({id:entry.id,oldN:C.n,oldB3:oldE.size,n,rootBalls,leaves:leaves.length,tests,open:B.open.length,owners,local,dups});}
console.log(JSON.stringify(res));
