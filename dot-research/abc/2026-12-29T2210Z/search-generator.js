function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}

function shallowSurfaces(Praw){
 let P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),choose=k=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=n-(k-S.length);j++){S.push(j);f(j+1,S);S.pop()}}f(0,[]);return R},norm=p=>p.reduce((s,x)=>s+x*x,0n),N=P.map(norm),sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),bit=A=>A.reduce((m,i)=>m|(1<<i),0),H=Array(n-3).fill(0),G=Array(1+Math.floor((n-3)/2)).fill(0),spheres=[],planes=[];
 for(let Q of choose(4)){let i=Q[0],R=Q.slice(1).map(j=>sub(P[j],P[i])),rhs=Q.slice(1).map(j=>N[j]-N[i]),D=det(...R);if(!D)throw Error("zero orientation");let C=[0,1,2].map(k=>det(...R.map((r,j)=>r.map((x,s)=>s===k?rhs[j]:x))));if(D<0n){D=-D;C=C.map(x=>-x)}let S=0,inside=[];for(let j of V)if(!Q.includes(j)){let p=(N[j]-N[i])*D-C.reduce((a,x,k)=>a+x*(P[j][k]-P[i][k]),0n);if(!p)throw Error("zero power");if(p<0n)inside.push(j)}H[inside.length]++;if(inside.length<=1)spheres.push({Q,inside,D:String(D),C:C.map(String),b:String(C.reduce((s,x,k)=>s+x*P[i][k],0n)-D*N[i])});}
 for(let Q of choose(3)){let [a,b,c]=Q,plus=[],minus=[];for(let j of V)if(!Q.includes(j)){let d=ori(P[a],P[b],P[c],P[j]);if(!d)throw Error("zero plane");(d>0n?plus:minus).push(j)}let k=Math.min(plus.length,minus.length);G[k]++;if(k<=1){let U=sub(P[b],P[a]),V=sub(P[c],P[a]),C=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],b0=-C.reduce((s,x,i)=>s+x*P[a][i],0n);planes.push({Q,plus,minus,C:C.map(String),b:String(b0)})}}
 return {n,sphereHistogram:H,planeHistogram:G,spheres,planes};
}
function boxCover(Praw,opts={}){
 let P=Praw.map(p=>p.map(BigInt)),O=Array.from({length:15},(_,i)=>i),V=O.concat([15]),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),N=P.map(p=>dot(p,p)),tri=choose(V,3).map(bit),five=choose(V,5).map(Q=>{let M=bit(Q),T=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)T.push(M^(1<<Q[i])^(1<<Q[j]));return {M,T}}),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x,inc=new Map(tri.map(t=>[t,[]]));
 five.forEach((f,i)=>f.T.forEach(t=>inc.get(t).push(i)));
 function affect(M,T){return pc(T)===3?[T]:pc(T)===2?V.filter(i=>!(M&(1<<i))).map(i=>T|(1<<i)):[]}
 let statC=new Int16Array(65536),statQ=choose(O,5);
 statQ.forEach((Q,j)=>{let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,k)=>k!==i).map(k=>P[k]))),F=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!F||L.some(x=>!x))throw Error("nongp old");let S=bit(Q.filter((_,i)=>L[i]*F>0n));for(let t of affect(bit(Q),S))statC[t]=-(j+1)});
 let statCover=Uint8Array.from(five,f=>f.T.filter(t=>statC[t]).length);
 let dynamic=choose(O,4).map(Q=>{let A=Q.map(i=>P[i]),D=ori(...A),sg=D>0n?1n:-1n;D=abs(D);let co=Q.map((_,i)=>{let f=x=>{let R=A.slice();R[i]=x;return sg*ori(...R)},b=f([0n,0n,0n]);return [f([1n,0n,0n])-b,f([0n,1n,0n])-b,f([0n,0n,1n])-b,b]});let M=bit(Q)|32768,map=new Map(),sco=[0,1,2,3].map(k=>co.reduce((s,a,i)=>s+a[k]*N[Q[i]],0n));for(let m=M;m;m=(m-1)&M)if(pc(m)===2||pc(m)===3)map.set(m,affect(M,m));return{Q,D,co,M,map,C:sco.slice(0,3),b:-sco[3]}});
 let R=P.flat().reduce((m,x)=>max(m,abs(x)),0n)*4n;let roots=[{key:"cube",type:0,lo:[-R,-R,-R],hi:[R,R,R],q:1n,path:""}];for(let a=0;a<3;a++)for(let s of [-1n,1n])roots.push({key:"outside-"+a+"-"+s,type:1,a,s,other:[0,1,2].filter(i=>i!==a),lo:[-1n,-1n,0n],hi:[1n,1n,1n],q:1n,path:""});
 function lin(c,b,L,H,q){let lo=b*q,hi=lo;for(let j=0;j<3;j++){let t=c[j]*L[j],s=c[j]*H[j];lo+=min(t,s);hi+=max(t,s)}return[lo,hi]}
 function sign(l,h){if(l>=0n&&h>0n)return 1;if(h<=0n&&l<0n)return -1;return 0}
 function sqRange(l,h){return[l<=0n&&h>=0n?0n:min(l*l,h*h),max(l*l,h*h)]}
 function mulRange(a,b,c,d){let Q=[a*c,a*d,b*c,b*d];return[Q.reduce(min),Q.reduce(max)]}
 function addS(I,J,k){let a=J[0]*k,b=J[1]*k;I[0]+=min(a,b);I[1]+=max(a,b)}
 function forbid(box,c){
 let {lo:L,hi:H,q}=box,S=32768;
 for(let i=0;i<4;i++){let a=c.co[i],z;if(box.type===0)z=lin(a.slice(0,3),a[3],L,H,q);else{let [u,v]=box.other;z=lin([R*a[u],R*a[v],a[3]],R*box.s*a[box.a],L,H,q)}let s=sign(...z);if(!s)return 0;if(s<0)S|=1<<c.Q[i]}
 // Either sign may contribute a triple (if complementary side <=3); if neither possible skip.
 let k=pc(S);if(k!==2&&k!==3&&5-k!==2&&5-k!==3)return 0;
 let F;
 if(box.type===0){let l=c.b*q*q,h=l;for(let j=0;j<3;j++){let A=c.D,B=c.C[j]*q,f=x=>A*x*x-B*x,u=f(L[j]),v=f(H[j]);h+=max(u,v);if(2n*A*L[j]<=B&&B<=2n*A*H[j])l-= (B*B+4n*A-1n)/(4n*A);else l+=min(u,v)}F=[l,h];}
 else{let [u,v]=box.other,a=box.a,s=box.s,Z0=sqRange(L[0],H[0]),Z1=sqRange(L[1],H[1]),Zt=sqRange(L[2],H[2]),A=c.D*R*R;F=[A*(q*q+Z0[0]+Z1[0]),A*(q*q+Z0[1]+Z1[1])];addS(F,[L[2]*q,H[2]*q],-R*c.C[a]*s);addS(F,mulRange(L[0],H[0],L[2],H[2]),-R*c.C[u]);addS(F,mulRange(L[1],H[1],L[2],H[2]),-R*c.C[v]);addS(F,Zt,c.b);}
 let g=sign(...F);if(!g)return 0;return g>0?S:c.M^S;
 }
 let Cbuf=new Int16Array(65536),cover=new Uint8Array(five.length),prev=null,stats={nodes:0,leaves:0,reused:0,maxDepth:0,unresolved:0,checks:0,charts:[]},certificates=[],unsolved=[];
 function solveBox(box){
 if(prev){let ok=true;for(let i=0;i<10;i++){let id=prev.c[i];if(id<0)continue;let f=forbid(box,dynamic[id-1]);stats.checks++;if(!f||!dynamic[id-1].map.get(f)?.includes(five[prev.w].T[i])){ok=false;break}}if(ok){stats.reused++;return prev}}
 Cbuf.set(statC);cover.set(statCover);
 for(let i=0;i<dynamic.length;i++){let c=dynamic[i],f=forbid(box,c);stats.checks++;if(!f)continue;for(let t of c.map.get(f)||[]){if(Cbuf[t])continue;Cbuf[t]=i+1;for(let j of inc.get(t)){if(++cover[j]===10){prev={w:j,c:five[j].T.map(t=>Cbuf[t])};return prev}}}}
 return null;
 }
 function split(box){let j=0;for(let i=1;i<3;i++)if(box.hi[i]-box.lo[i]>box.hi[j]-box.lo[j])j=i;let lo=box.lo.map(x=>2n*x),hi=box.hi.map(x=>2n*x),m=box.lo[j]+box.hi[j],a={...box,lo:lo.slice(),hi:hi.slice(),q:2n*box.q,path:box.path+"0"},b={...box,lo:lo.slice(),hi:hi.slice(),q:2n*box.q,path:box.path+"1"};a.hi[j]=m;b.lo[j]=m;return[a,b]}
 function enc(box){return{chart:box.key,path:box.path,lo:box.lo.map(String),hi:box.hi.map(String),q:String(box.q)}}
 if(opts.resume){roots.length=0;for(let b of opts.resume)roots.push({key:b.chart,type:0,path:b.path,lo:b.lo.map(BigInt),hi:b.hi.map(BigInt),q:BigInt(b.q)})} let limit=opts.limit||12000,maxDepth=opts.depth||32,which=opts.which||roots.map(x=>x.key);
 for(let root of roots){if(!which.includes(root.key))continue;let stack=[root],before=stats.nodes,bc=certificates.length,bu=unsolved.length;prev=null;
 while(stack.length&&stats.nodes<limit){let b=stack.pop();stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,b.path.length);let c=solveBox(b);if(c){stats.leaves++;certificates.push({chart:b.key,path:b.path,w:five[c.w].M,c:c.c.slice()})}else if(b.path.length>=maxDepth){stats.unresolved++;unsolved.push(enc(b))}else{let [l,r]=split(b);stack.push(r,l)}
 if(stats.nodes%1000===0)notify({nodes:stats.nodes,leaves:stats.leaves,unresolved:stats.unresolved,chart:root.key,depth:stats.maxDepth});
 }
 for(let b of stack)unsolved.push(enc(b));stats.charts.push({chart:root.key,nodes:stats.nodes-before,leaves:certificates.length-bc,unresolved:unsolved.length-bu,complete:unsolved.length===bu});
 if(stats.nodes>=limit)break;
 }
 return{R:String(R),stats,certificates,unsolved,staticQ:statQ};
}
function hybridCover(Praw,Surf,Unsolved){
 let P=Praw.map(p=>p.map(BigInt)),O=Array.from({length:15},(_,i)=>i),V=O.concat([15]),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),N=P.map(p=>dot(p,p)),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x,Five=choose(V,5).map(Q=>{let M=bit(Q);return{M,T:choose(Q,3).map(bit)}});
 function lin(c,b,L,H,q){let l=b*q,h=l;for(let i=0;i<3;i++){let a=c[i]*L[i],v=c[i]*H[i];l+=min(a,v);h+=max(a,v)}return[l,h]}
 function quad(D,C,b,L,H,q){let l=b*q*q,h=l;for(let j=0;j<3;j++){let A=D,B=C[j]*q,f=x=>A*x*x-B*x,u=f(L[j]),v=f(H[j]);h+=max(u,v);if(2n*A*L[j]<=B&&B<=2n*A*H[j])l-=(B*B+4n*A-1n)/(4n*A);else l+=min(u,v)}return[l,h]}
 function sign([l,h]){if(l>=0n&&h>0n)return 1;if(h<=0n&&l<0n)return -1;return 0}
 const sp=Surf.spheres.map(s=>{let Q=s.Q,A=Q.map(i=>P[i]),D=ori(...A),oriSign=D>0n?1n:-1n,co=Q.map((_,i)=>{let f=x=>{let R=A.slice();R[i]=x;return oriSign*ori(...R)},c=f([0n,0n,0n]);return[f([1n,0n,0n])-c,f([0n,1n,0n])-c,f([0n,0n,1n])-c,c]});return {Q,D:BigInt(s.D),C:s.C.map(BigInt),b:BigInt(s.b),inside:s.inside,co}});
 const pl=Surf.planes.map(s=>{let Q=s.Q,c=s.C.map(BigInt),k=[0,1,2].find(j=>c[j]!==0n),W=[0,1,2].filter(i=>i!==k),ori2=(a,b,z)=>(b[W[0]]-a[W[0]])*(z[W[1]]-a[W[1]])-(b[W[1]]-a[W[1]])*(z[W[0]]-a[W[0]]),A=Q.map(i=>P[i]),D=ori2(...A),sg=D>0n?1n:-1n;D=abs(D);let co=Q.map((_,i)=>{let f=x=>{let R=A.slice();R[i]=x;return sg*ori2(...R)},b=f([0n,0n,0n]);return[f([1n,0n,0n])-b,f([0n,1n,0n])-b,f([0n,0n,1n])-b,b]}),C=[0,1,2].map(j=>co.reduce((a,q,i)=>a+q[j]*N[Q[i]],0n)),b=-co.reduce((a,q,i)=>a+q[3]*N[Q[i]],0n);return {Q,C0:c,b0:BigInt(s.b),plus:s.plus,minus:s.minus,co,D,C,b}});
 let stats={nodes:0,leaves:0,unresolved:0,maxDepth:0,centerGP:0,uncertainSphere:0,uncertainPlane:0},cert=[],remain=[];
 function solve(box){let L=box.lo.map(BigInt),H=box.hi.map(BigInt),q=BigInt(box.q),X=null,C=null;
 for(let [p,r] of [[1n,2n],[1n,3n],[2n,3n],[1n,5n],[2n,5n],[3n,5n],[4n,5n]]){let num=L.map((l,i)=>(r-p)*l+p*H[i]),den=q*r,S=P.map(p=>p.map(x=>String(x*den))).concat([num.map(String)]),D=sphereCatalog(S);if(!D.stats.zeroD&&!D.stats.zeroP){X={num:num.map(String),den:String(den)};C=D;break}}
 if(!C)return null;stats.centerGP++;let upp=new Set(C.triples),changed=[],numT=0;
 for(let [i,s] of sp.entries()){if(sign(quad(s.D,s.C,s.b,L,H,q)))continue;stats.uncertainSphere++;let m=32768,sg=true,all=s.Q.concat([15]);for(let j=0;j<4;j++){let a=s.co[j],r=sign(lin(a.slice(0,3),a[3],L,H,q));if(!r){sg=false;break}if(r<0)m|=1<<s.Q[j]}
 let A=[];if(sg){let B=bit(all)^m;if(s.inside.length===0)A=[pc(m)===3?m:B];else A=[bit(s.inside)|(pc(m)===2?m:B)];if(A.some(t=>pc(t)!==3))throw Error("bad sphere split")}
 else{let k=3-s.inside.length;A=choose(all,k).map(x=>bit(x)|bit(s.inside))}
 A.forEach(t=>upp.add(t));changed.push({type:"sphere",i,masks:A});
 }
 for(let [i,s] of pl.entries()){if(sign(lin(s.C0,s.b0,L,H,q)))continue;stats.uncertainPlane++;let all=s.Q.concat([15]),m=32768,sg=true;for(let j=0;j<3;j++){let a=s.co[j],r=sign(lin(a.slice(0,3),a[3],L,H,q));if(!r){sg=false;break}if(r<0)m|=1<<s.Q[j]}
 let sides=[];
 if(sg){let B=bit(all)^m,k=pc(m),l=pc(B);if(k===1)sides=[B];else if(l===1)sides=[m];else{let r=sign(quad(s.D,s.C,s.b,L,H,q));sides=r>0?[m]:r<0?[B]:[m,B]}}
 else sides=choose(all,2).concat(choose(all,3)).map(bit);
 let A=[];for(let T of sides)for(let U of [s.plus,s.minus]){let z=T|bit(U);if(pc(z)===3)A.push(z)}
 A=[...new Set(A)];A.forEach(t=>upp.add(t));changed.push({type:"plane",i,masks:A});
 }
 let witness=Five.find(x=>!x.T.some(t=>upp.has(t)));
 if(witness)return {chart:box.chart,path:box.path,center:X,w:witness.M,centerSafe:C.safe.length,upper:upp.size,uncertain:changed};
 return {fail:true,center:X,centerSafe:C.safe.length,upper:upp.size,uncertain:changed};
 }
 function split(b){let lo=b.lo.map(BigInt),hi=b.hi.map(BigInt),q=BigInt(b.q),j=0;for(let i=1;i<3;i++)if(hi[i]-lo[i]>hi[j]-lo[j])j=i;let m=String(lo[j]+hi[j]),l=lo.map(x=>String(2n*x)),h=hi.map(x=>String(2n*x));let a={chart:b.chart,path:b.path+"0",lo:l.slice(),hi:h.slice(),q:String(2n*q)},d={chart:b.chart,path:b.path+"1",lo:l.slice(),hi:h.slice(),q:String(2n*q)};a.hi[j]=m;d.lo[j]=m;return[a,d]}
 let stack=Unsolved.slice().reverse();while(stack.length&&stats.nodes<1000){let box=stack.pop();stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,box.path.length);let s=solve(box);if(s&&!s.fail){cert.push(s);stats.leaves++}else if(box.path.length>=60){remain.push({...box,check:s});stats.unresolved++}else{let [a,b]=split(box);stack.push(b,a)}}
 remain.push(...stack);return{stats,cert,remain};
}
function cloneCover(Praw,boxes,opts={}){
 let P=Praw.map(p=>p.map(BigInt)),O=Array.from({length:15},(_,i)=>i),V=O.concat([15]),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),N=P.map(p=>dot(p,p)),tri=choose(V,3).map(bit),five=choose(V,5).map(Q=>{let M=bit(Q),T=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)T.push(M^(1<<Q[i])^(1<<Q[j]));return {M,T}}),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x,inc=new Map(tri.map(t=>[t,[]]));
 five.forEach((f,i)=>f.T.forEach(t=>inc.get(t).push(i)));
 function affect(M,T){return pc(T)===3?[T]:pc(T)===2?V.filter(i=>!(M&(1<<i))).map(i=>T|(1<<i)):[]}
 let statC=new Int16Array(65536),statQ=choose(O,5);
 statQ.forEach((Q,j)=>{let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,k)=>k!==i).map(k=>P[k]))),F=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!F||L.some(x=>!x))throw Error("nongp old");let S=bit(Q.filter((_,i)=>L[i]*F>0n));for(let t of affect(bit(Q),S))statC[t]=-(j+1)});
 let statCover=Uint8Array.from(five,f=>f.T.filter(t=>statC[t]).length);
 let dynamic=choose(O,4).map(Q=>{let A=Q.map(i=>P[i]),D=ori(...A),sg=D>0n?1n:-1n;D=abs(D);let co=Q.map((_,i)=>{let f=x=>{let R=A.slice();R[i]=x;return sg*ori(...R)},b=f([0n,0n,0n]);return [f([1n,0n,0n])-b,f([0n,1n,0n])-b,f([0n,0n,1n])-b,b]});let M=bit(Q)|32768,map=new Map(),sco=[0,1,2,3].map(k=>co.reduce((s,a,i)=>s+a[k]*N[Q[i]],0n));for(let m=M;m;m=(m-1)&M)if(pc(m)===2||pc(m)===3)map.set(m,affect(M,m));return{Q,D,co,M,map,C:sco.slice(0,3),b:-sco[3]}});

 let cloneMap=new Map();for(let box of boxes){let q=BigInt(box.q),L=box.lo.map(BigInt),H=box.hi.map(BigInt),mid=L.map((l,i)=>l+H[i]),Ds=P.map((p,i)=>({i,d:p.reduce((a,x,j)=>a+(2n*q*x-mid[j])**2n,0n)})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),i=Ds[0].i;let M=0n;for(let j=0;j<3;j++)M=max(M,max(abs(L[j]-q*P[i][j]),abs(H[j]-q*P[i][j])));let radius=(M+q-1n)/q+1n;cloneMap.set(i,max(radius,cloneMap.get(i)||0n))}
 let roots=[];for(let [i,R] of cloneMap)for(let a=0;a<3;a++)for(let sg of [-1n,1n])roots.push({key:"clone-"+i+"-"+a+"-"+sg,i,R,a,sg,other:[0,1,2].filter(j=>j!==a),path:"",lo:[-1n,-1n,0n],hi:[1n,1n,1n],q:1n});
 let cache=new Map();for(let [i,R] of cloneMap){cache.set(i,dynamic.map(c=>({baseA:c.co.map(a=>dot(a.slice(0,3),P[i])+a[3]),baseS:c.D*N[i]-dot(c.C,P[i])+c.b,g:P[i].map((x,j)=>2n*c.D*x-c.C[j])})))}
 function sign(l,h){if(l>=0n&&h>0n)return 1;if(h<=0n&&l<0n)return -1;return 0}
 function sqRange(l,h){return[l<=0n&&h>=0n?0n:min(l*l,h*h),max(l*l,h*h)]}
 function mulRange(a,b,c,d){let Q=[a*c,a*d,b*c,b*d];return[Q.reduce(min),Q.reduce(max)]}
 function linU(a,b){let [u,v]=b.other,q=b.q,x=a[b.a]*b.sg*q,y=x;for(let[j,k]of [[0,u],[1,v]]){let l=a[k]*b.lo[j],h=a[k]*b.hi[j];x+=min(l,h);y+=max(l,h)}return[x,y]}
 function forbid(box,c,j){let data=cache.get(box.i)[j],q=box.q,R=box.R,tL=box.lo[2],tH=box.hi[2],S=32768;
 for(let i=0;i<4;i++){let U=linU(c.co[i].slice(0,3),box),base=data.baseA[i],z;if(!base)z=U;else{let K=mulRange(tL,tH,U[0],U[1]);z=[base*q*q+R*K[0],base*q*q+R*K[1]]}let s=sign(...z);if(!s)return 0;if(s<0)S|=1<<c.Q[i]}
 let g=linU(data.g,box),s0=sqRange(box.lo[0],box.hi[0]),s1=sqRange(box.lo[1],box.hi[1]),U=[q*q+s0[0]+s1[0],q*q+s0[1]+s1[1]],F;
 if(!data.baseS){F=[g[0]*q*q+c.D*R*tL*U[0],g[1]*q*q+c.D*R*tH*U[1]]}
 else{let m=mulRange(tL,tH,g[0],g[1]),base=data.baseS*q*q*q*q;F=[base+R*m[0]*q*q+c.D*R*R*tL*tL*U[0],base+R*m[1]*q*q+c.D*R*R*tH*tH*U[1]]}
 let s=sign(...F);if(!s)return 0;return s>0?S:c.M^S;
 }
 let Cbuf=new Int16Array(65536),cover=new Uint8Array(five.length),prev=null,stats={nodes:0,leaves:0,reused:0,maxDepth:0,unresolved:0,checks:0,charts:[]},certificates=[],unsolved=[];
 function solve(box){if(prev){let ok=true;for(let i=0;i<10;i++){let id=prev.c[i];if(id<0)continue;let j=id-1,f=forbid(box,dynamic[j],j);stats.checks++;if(!f||!dynamic[j].map.get(f)?.includes(five[prev.w].T[i])){ok=false;break}}if(ok){stats.reused++;return prev}}
 Cbuf.set(statC);cover.set(statCover);for(let j=0;j<dynamic.length;j++){let c=dynamic[j],f=forbid(box,c,j);stats.checks++;if(!f)continue;for(let t of c.map.get(f)||[]){if(Cbuf[t])continue;Cbuf[t]=j+1;for(let k of inc.get(t))if(++cover[k]===10){prev={w:k,c:five[k].T.map(t=>Cbuf[t])};return prev}}}
 return null;}
 function split(box){let j=0;for(let i=1;i<3;i++)if(box.hi[i]-box.lo[i]>box.hi[j]-box.lo[j])j=i;let lo=box.lo.map(x=>2n*x),hi=box.hi.map(x=>2n*x),m=box.lo[j]+box.hi[j],a={...box,lo:lo.slice(),hi:hi.slice(),q:2n*box.q,path:box.path+"0"},b={...box,lo:lo.slice(),hi:hi.slice(),q:2n*box.q,path:box.path+"1"};a.hi[j]=m;b.lo[j]=m;return[a,b]}
 function enc(b){return{chart:b.key,i:b.i,a:b.a,sg:String(b.sg),R:String(b.R),path:b.path,lo:b.lo.map(String),hi:b.hi.map(String),q:String(b.q)}}
 let limit=opts.limit||30000,maxDepth=opts.depth||42;
 for(let root of roots){let stack=[root],bn=stats.nodes,bc=certificates.length,bu=unsolved.length;prev=null;
 while(stack.length&&stats.nodes<limit){let b=stack.pop();stats.nodes++;stats.maxDepth=Math.max(stats.maxDepth,b.path.length);let c=solve(b);if(c){stats.leaves++;certificates.push({chart:b.key,path:b.path,w:five[c.w].M,c:c.c.slice()})}else if(b.path.length>=maxDepth){stats.unresolved++;unsolved.push(enc(b))}else{let[l,r]=split(b);stack.push(r,l)}if(stats.nodes%1000===0)notify({clone:root.i,chart:root.key,nodes:stats.nodes,leaves:stats.leaves,unresolved:stats.unresolved})}
 for(let b of stack)unsolved.push(enc(b));stats.charts.push({chart:root.key,nodes:stats.nodes-bn,leaves:certificates.length-bc,unresolved:unsolved.length-bu,complete:unsolved.length===bu});if(stats.nodes>=limit)break;
 }
 return{radii:[...cloneMap].map(([i,R])=>[i,String(R)]),stats,certificates,unsolved};}
const notify=()=>{};const fs=require("fs");const I=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),P=I.P;
let a=boxCover(P,{limit:12000,depth:32}),b=boxCover(P,{limit:20000,depth:48,resume:a.unsolved}),h=hybridCover(P,shallowSurfaces(P),b.unsolved),c=cloneCover(P,h.remain,{limit:30000,depth:42});console.log(JSON.stringify({a:a.stats,b:b.stats,h:h.stats,c:c.stats,remaining:c.unsolved.length},null,2));
