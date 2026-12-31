// Node 18+, no dependencies. All predicates and coordinates are exact BigInt.
const Z=BigInt, bi=a=>a.map(Z), sgn=x=>x<0n?-1:x>0n?1:0;
function fail(s){throw Error(s)}
let assertions=0;
function ok(b,s){assertions++;if(!b)fail(s)}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function* comb(n,k,l=0,arr=[]){if(!k){yield arr;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...arr,i]);}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function det4(a,b,c,d){let f=0n;for(let j=0;j<4;j++){const r=[b,c,d].map(p=>p.filter((_,i)=>i!==j));f+=(j%2?-1n:1n)*a[j]*det3(...r)}return f}
function hplane(a,b,c,d){return Array.from({length:5},(_,j)=>{let r=[a,b,c,d].map(p=>p.filter((_,i)=>i!==j));return (j%2?-1n:1n)*det4(...r)})}
function facets4(P){
 const F=new Map();
 for(const ids of comb(P.length,4)){
  let n=hplane(...ids.map(i=>P[i])); if(!n.some(x=>x!==0n))continue;
  let z=[],s=0,bad=false;for(let i=0;i<P.length;i++){
   let v=sgn(dot(n,P[i]));if(!v)z.push(i);else if(!s)s=v;else if(v!==s){bad=true;break}
  }if(!bad&&s){if(s>0)n=n.map(x=>-x); F.set(z.join(","),{z,n});}
 }return [...F.values()];
}
function edgeInside(E,ids){return [...comb(ids.length,2)].some(([i,j])=>E.has(key(ids[i],ids[j])))}
function greedy(E,n){ // deletion + extension
 let M=Array.from({length:n},()=>new Set);for(const s of E){let [x,y]=s.split(",").map(Number);M[x].add(y);M[y].add(x)}
 let S=new Set(Array.from({length:n},(_,i)=>i)),R=[],dmax=0;
 while(S.size){let best=-1,bd=Infinity;for(const x of S){let d=[...M[x]].filter(y=>S.has(y)).length;if(d<bd){bd=d;best=x}}dmax=Math.max(dmax,bd);S.delete(best);R.push(best)}
 const c=Array(n).fill(-1);for(const x of R.reverse()){let v=0;while([...M[x]].some(y=>c[y]===v))v++;c[x]=v}return {c,dmax};
}
const axis=(k,sg)=>[...Array.from({length:4},(_,j)=>j===k?Z(sg):0n),1n];
function axisChart(k,sg,u,d){let un=dot(u,u),q=d*d+un,ii=0;return [...Array.from({length:4},(_,j)=>j===k?Z(sg)*(d*d-un):2n*d*u[ii++]),q]}
const coordMacro=(q,d)=>axisChart(0,1,bi(q),Z(d));
const axes=[0,1,2,3].flatMap(k=>[axis(k,1),axis(k,-1)]);
const Hcross=[[0,2],[0,3],[1,2],[1,3]];
const Hcap=[[1,3],[2,4]];
const caps=[axis(0,1),coordMacro([0,1,-1],2),coordMacro([0,-1,-1],2),coordMacro([1,0,-2],8),coordMacro([-1,0,-2],8)];

function abs(a){return a<0n?-a:a}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n;}
function R(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return{a:a/d,b:b/d};}
const minus=(a,b)=>R(a.a*b.b-b.a*a.b,a.b*b.b),plus=(a,b)=>R(a.a*b.b+b.a*a.b,a.b*b.b),mul=(a,b)=>R(a.a*b.a,a.b*b.b),cmp=(a,b)=>sgn(a.a*b.b-b.a*a.b);
function det(A){let n=A.length,m=A.map(r=>r.slice()),p=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!m[i][k])i++;if(i===n)return 0n;if(i!==k){[m[i],m[k]]=[m[k],m[i]];sign=-sign;}let q=m[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++)m[i][j]=(m[i][j]*q-m[i][k]*m[k][j])/p;m[i][k]=0n;}p=q;}return sign*m[n-1][n-1];}
let seed=20261231;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}

function sphere(p,z,den){let q=dot(z,z),d=p[4],a=den*den;return [...p.slice(0,4).map((v,k)=>(a-q)*v+2n*d*den*z[k]),d*(a+q)];}
function normTangent(p,n){let w=dot(p.slice(0,4),n),d=p[4];return n.map((v,k)=>v*d*d-w*p[k]);}
function velocity(p,n1,n0,t,c){let A=normTangent(p,n1),B=normTangent(p,n0),aa=dot(n1,A),ab=dot(n1,B),ba=dot(n0,A),bb=dot(n0,B),d=aa*bb-ab*ba;ok(d>0n,"rank two tangent normal family");let u=A.map((v,k)=>(bb*t-ab*c)*v+(aa*c-ba*t)*B[k]);ok(dot(u,p.slice(0,4))===0n,"outer tangent");ok(dot(u,n1)===d*t&&dot(u,n0)===d*c,"line score interpolation");let g=u.reduce((h,v)=>gcd(h,v),d);return {u:u.map(v=>v/g),d:d/g};}

const norm2=u=>dot(u,u),mulv=(u,k)=>u.map(x=>x*k),addv=(a,b)=>a.map((x,i)=>x+b[i]);
function cross4(a,b,c){return Array.from({length:4},(_,j)=>(j%2?-1n:1n)*det3(...[a,b,c].map(v=>v.filter((x,k)=>j!==k))));}
function primitive(v){let g=v.reduce((a,b)=>b===0n?a:a===0n?abs(b):gcd(a,b),0n);return v.map(x=>x/g);}
function basis(p,e){let f=null,g=null,P=p.slice(0,4),d=p[4]**2n,ee=norm2(e);for(let t=0;t<4;t++){
let a=Array.from({length:4},(_,k)=>k===t?1n:0n),x=a.map((v,k)=>d*ee*v-dot(a,P)*ee*P[k]-dot(a,e)*d*e[k]);if(x.every(v=>v===0n))continue;x=primitive(x);if(!f){f=x;continue;}if(cross4(P,f,x).some(v=>v!==0n)){g=x;break;}}
ok(f&&g&&dot(f,e)===0n&&dot(g,e)===0n&&dot(f,P)===0n&&dot(g,P)===0n,"tangent basis");return [f,g];}
function chord(p,q,v){return R(dot(v,q.slice(0,4))*p[4],p[4]*q[4]-dot(p.slice(0,4),q.slice(0,4)));}
function cd(p,q,f,g){let a=chord(p,q,f),b=chord(p,q,g),d=a.b/gcd(a.b,b.b)*b.b;return {a:a.a*d/a.b,b:b.a*d/b.b,d};}
function polyDirections(C,f,g){
let normals=new Map,verts=new Set;for(let I of comb(C.length,2)){let [i,j]=I,p=C[i],q=C[j],dx=q.a*p.d-p.a*q.d,dy=q.b*p.d-p.b*q.d;if(dx===0n&&dy===0n)return null;let signs=C.map(r=>sgn(det3([p.a,p.b,p.d],[q.a,q.b,q.d],[r.a,r.b,r.d])));if(signs.includes(1)&&signs.includes(-1))continue;if(signs.every(s=>!s))return null;let a=dy,b=-dx;if(signs.includes(-1)){a=-a;b=-b;}let h=gcd(a,b);a/=h;b/=h;normals.set([a,b].join(","),primitive(f.map((x,k)=>a*x+b*g[k])));let T=signs.flatMap((s,k)=>s?[]:[k]),c=dx===0n?"b":"a";T.sort((i,j)=>sgn(C[i][c]*C[j].d-C[j][c]*C[i].d));verts.add(T[0]);verts.add(T.at(-1));}
ok(normals.size===verts.size&&verts.size>=3,"old projected polygon");return {V:[...verts].map(i=>C[i]),normals:[...normals.values()]};}
function secondDirections(i,macro,Es){let P=macro[i],out=[];if(!Es[i])return out;
for(let j=0;j<macro.length;j++){if(j===i||!Es[j])continue;
let Q=macro[j],c=Q.slice(0,4).map((v,k)=>v*P[4]-P[k]*Q[4]),n=cross4(Es[i],Es[j],c);if(n.every(v=>v===0n))return null;
let signs=macro.map(q=>sgn(dot(n,q.slice(0,4))*P[4]-dot(n,P.slice(0,4))*q[4]));ok(signs[i]===0&&signs[j]===0,"candidate old tie");if(signs.includes(1)&&signs.includes(-1))continue;if(signs.filter(s=>!s).length!==2)continue;if(signs.includes(1))n=n.map(v=>-v);
let v=primitive(normTangent(P,n));ok(dot(v,Es[i])===0n,"discrete two-macro tangent");out.push(v);}
return out;}
function height(U,W,e,v,macro,i){let M=macro.flatMap((p,j)=>i===j?[]:[chord(macro[i],p,v)]).reduce((a,b)=>cmp(a,b)>0?a:b),ee=norm2(e);return U.map((s,j)=>2n*M.b*dot(v,W[j])-M.a*ee*s*s);}
function chain(U,H){let turn=(i,j,k)=>(U[j]-U[i])*(H[k]-H[j])-(H[j]-H[i])*(U[k]-U[j]);for(let I of comb(U.length,3))if(!turn(...I))return null;let P=[];for(let i=0;i<U.length;i++){while(P.length>=2&&turn(P.at(-2),P.at(-1),i)>0n)P.pop();P.push(i);}let G=[];for(let k=0;k<P.length-1;k++){let i=P[k],j=P[k+1];for(let u=0;u<U.length;u++)ok(turn(i,j,u)<=0n,"exact upper chain");G.push(key(i,j));}return G;}
function lift(U,W,e,f,g,r){let ee=norm2(e),P=U.map((s,i)=>[2n*r.d*s,2n*r.d*dot(f,W[i])-r.a*ee*s*s,2n*r.d*dot(g,W[i])-r.b*ee*s*s]),out=[],N=U.length;if(N<3)return out;
for(let I of comb(N,3))if(!cross(sub(P[I[1]],P[I[0]]),sub(P[I[2]],P[I[0]])).some(v=>v!==0n))return null;
if(N===3)return ["0,1,2"];
for(let I of comb(N,4))if(!det4(...I.map(k=>[...P[k],1n])))return null;
for(let I of comb(N,3)){let [i,j,k]=I,v=cross(sub(P[j],P[i]),sub(P[k],P[i])),sg=P.map(u=>sgn(dot(v,sub(u,P[i]))));if(sg.includes(1)&&sg.includes(-1))continue;out.push(I.join(","));}return out;}
function inSet(E,I){return [...E].some(k=>k.split(",").map(Number).every(v=>I.includes(v)));}

const nonzero=v=>v.some(x=>x!==0n);
function dimFaces(U){
 let n=U.length,faces=[],edges=[],dim=0,xy=null,N=null;
 if(n<=1)return{dim,faces,edges};
 dim=1;
 for(let I of comb(n,3)){let v=cross(sub(U[I[1]],U[I[0]]),sub(U[I[2]],U[I[0]]));if(nonzero(v)){dim=2;N=v;break;}}
 if(dim===1)return{dim,faces,edges:[U.map((_,i)=>i)]};
 for(let j=0;j<n;j++)if(dot(N,sub(U[j],U[0]))!==0n){dim=3;break}
 if(dim===3){let M=new Map;for(let I of comb(n,3)){let v=cross(sub(U[I[1]],U[I[0]]),sub(U[I[2]],U[I[0]]));if(!nonzero(v))continue;let s=U.map(u=>sgn(dot(v,sub(u,U[I[0]]))));if(s.includes(1)&&s.includes(-1))continue;if(s.includes(1))v=v.map(c=>-c);let F=s.flatMap((v,i)=>v?[]:[i]);M.set(F.join(","),{F,v});}faces=[...M.values()];
 let E=new Map;for(let [i,j]of comb(faces.length,2)){let f=faces[i].F.filter(i=>faces[j].F.includes(i));if(f.length>=2)E.set(f.join(","),f);}edges=[...E.values()];
 }else{let F=U.map((_,i)=>i);faces=[{F,v:N},{F,v:N.map(x=>-x)}];xy=[[0,1],[0,2],[1,2]].find(([a,b])=>[...comb(n,3)].some(([i,j,k])=>(U[j][a]-U[i][a])*(U[k][b]-U[i][b])-(U[j][b]-U[i][b])*(U[k][a]-U[i][a])));let [a,b]=xy,E=new Map;for(let [i,j]of comb(n,2)){let s=U.map(u=>sgn((U[j][a]-U[i][a])*(u[b]-U[i][b])-(U[j][b]-U[i][b])*(u[a]-U[i][a])));if(s.includes(1)&&s.includes(-1))continue;let e=s.flatMap((v,i)=>v?[]:[i]);E.set(e.join(","),e);}edges=[...E.values()]}
 return{dim,faces,edges};
}

function faceUpper(U,H,face,edges){let I=face.F,xy=[[0,1],[0,2],[1,2]].find(([a,b])=>[...comb(I.length,3)].some(J=>{let [i,j,k]=J.map(t=>I[t]);return (U[j][a]-U[i][a])*(U[k][b]-U[i][b])-(U[j][b]-U[i][b])*(U[k][a]-U[i][a]);}));let [a,b]=xy;
function ori(i,j,k){return (U[j][a]-U[i][a])*(U[k][b]-U[i][b])-(U[j][b]-U[i][b])*(U[k][a]-U[i][a])}
let pts=U.map((u,i)=>[u[a],u[b],H[i]]),g=0,G=new Set;
for(let J of comb(I.length,3)){let [i,j,k]=J.map(x=>I[x]);if(!ori(i,j,k)){g++;if(!nonzero(cross(sub(pts[j],pts[i]),sub(pts[k],pts[i]))))return null;}}
for(let J of comb(I.length,4)){let V=J.map(x=>I[x]);if(![...comb(4,3)].some(P=>ori(...P.map(k=>V[k]))))continue;g++;if(det4(...V.map(i=>[...pts[i],1n]))===0n)return null;}
for(let J of comb(I.length,3)){let[i,j,k]=J.map(x=>I[x]);if(ori(i,j,k)<0n)[j,k]=[k,j];let o=ori(i,j,k);if(!o)continue;let all=true;for(let d of I){if(d===i||d===j||d===k)continue;let diff=o*H[d]-ori(d,j,k)*H[i]-ori(i,d,k)*H[j]-ori(i,j,d)*H[k];if(diff>=0n){all=false;break;}}
if(!all)continue;for(let [a,b]of [[i,j],[j,k],[k,i]])if(!edges.some(E=>E.includes(a)&&E.includes(b)))G.add(key(a,b));}
return{G,g};}


function tangentBasis(P){for(let t=0;t<100;t++){let B=Array.from({length:3},()=>primitive(normTangent(P,Array.from({length:4},()=>Z(rnd()%201)-100n))));if(det4(P.slice(0,4),...B)!==0n)return B;}throw Error("no tangent basis");}
function lin(B,u){return B[0].map((_,j)=>B.reduce((a,v,i)=>a+v[j]*u[i],0n));}
function faceNormal(P,B,U,V,F){let I=F.F,v=null;for(let J of comb(I.length,3)){let [i,j,k]=J.map(t=>I[t]);v=cross4(P.slice(0,4),sub(V[j],V[i]),sub(V[k],V[i]));if(nonzero(v))break;}ok(v&&nonzero(v),"face normal rank");let k=F.v.findIndex(x=>x!==0n);if(sgn(dot(v,B[k]))!==sgn(F.v[k]))v=v.map(x=>-x);for(let i=0;i<V.length;i++)ok(dot(v,sub(V[i],V[I[0]]))<=0n,"ambient face support");return primitive(v);}
function altitude(V,W,v,macro,i){let M=macro.flatMap((p,j)=>i===j?[]:[chord(macro[i],p,v)]).reduce((a,b)=>cmp(a,b)>0?a:b);return V.map((u,j)=>2n*M.b*dot(v,W[j])-M.a*norm2(u));}
function localEdgeGeometry(i,edge,macro,stock,H){
let e=edge.e, f=edge.f,g=edge.g,P=macro[i],M=new Map;
for(let j=0;j<stock.length;j++){if(j===i||H.has(key(i,j)))continue;let Q=macro[j],c=Q.slice(0,4).map((v,k)=>v*P[4]-P[k]*Q[4]);
for(let E of stock[j].edges){let n=cross4(e,E.e,c);ok(nonzero(n),"pair edge transversality");let signs=macro.map(q=>sgn(dot(n,q.slice(0,4))*P[4]-dot(n,P.slice(0,4))*q[4]));if(signs.includes(1)&&signs.includes(-1)||signs.filter(s=>!s).length!==2)continue;if(signs.includes(1))n=n.map(v=>-v);let v=primitive(normTangent(P,n));ok(dot(v,e)===0n,"two macro ray perpendicular");M.set(v.join(","),v);}}
return [...M.values()];}
function edgeLift(V,W,edge,r){let E=edge.I,f=edge.f,g=edge.g,s=edge.s,Q=E.map(i=>[2n*r.d*s.get(i),2n*r.d*dot(f,W[i])-r.a*norm2(V[i]),2n*r.d*dot(g,W[i])-r.b*norm2(V[i])]),G=new Set,T=new Set;
if(E.length===2)return{G:new Set([key(...E)]),T};
for(let I of comb(E.length,3))if(!nonzero(cross(sub(Q[I[1]],Q[I[0]]),sub(Q[I[2]],Q[I[0]]))))return null;
if(E.length===3){for(let I of comb(3,2))G.add(key(...I.map(k=>E[k])));return{G,T:new Set([E.slice().sort((a,b)=>a-b).join(",")])};}
for(let I of comb(E.length,4))if(!det4(...I.map(k=>[...Q[k],1n])))return null;
for(let I of comb(E.length,3)){let[i,j,k]=I,v=cross(sub(Q[j],Q[i]),sub(Q[k],Q[i])),sg=Q.map(u=>sgn(dot(v,sub(u,Q[i]))));if(sg.includes(1)&&sg.includes(-1))continue;for(let J of comb(3,2))G.add(key(...J.map(k=>E[I[k]])));T.add(I.map(k=>E[k]).sort((a,b)=>a-b).join(","));}return{G,T};}
function makeLocal(i,S,macro){let U=S.U,V=S.V,B=S.B,edges=S.edges,Kmax=0;for(let attempt=0;attempt<100;attempt++){let W=U.map(()=>lin(B,Array.from({length:3},()=>Z(rnd()%2001)-1000n))),G0=new Set(S.cornerPairs),GE=new Set,TE=new Set,ES=[],pass=true;
for(let F of S.geom.faces){let v=faceNormal(macro[i],B,U,V,F),L=faceUpper(U,altitude(V,W,v,macro,i),F,edges.map(e=>e.I));if(!L){pass=false;break;}for(let e of L.G)G0.add(e);}
if(!pass)continue;
for(let E of edges){let G=new Set,T=new Set,GS=new Set,GD=new Set,DC=E.P.normals.concat(E.extra);let K=E.P.V.length,D=E.extra.length;
for(let r of E.P.V){let L=edgeLift(V,W,E,r);if(!L){pass=false;break;}for(let k of L.G)GS.add(k);for(let k of L.T)T.add(k);}
if(!pass)break;let ord=E.I.slice().sort((a,b)=>sgn(E.s.get(a)-E.s.get(b))),Uline=ord.map(i=>E.s.get(i));
for(let v of DC){let H=altitude(V,W,v,macro,i),C=chain(Uline,ord.map(i=>H[i]));if(!C){pass=false;break;}for(let k of C){let[a,b]=k.split(",").map(Number);GD.add(key(ord[a],ord[b]));}}
if(!pass)break;
for(let j=1;j<ord.length;j++){let cut=0,t=new Set(ord.slice(0,j));for(let k of GD){let[a,b]=k.split(",").map(Number);if(t.has(a)!==t.has(b))cut++;}ok(cut<=K+D,"discrete edge cutwidth");}
let aa=Math.min(K,Math.sqrt(K+D),E.I.length),A=Math.ceil(aa),mode=K===aa?"sector":Math.sqrt(K+D)===aa?"discrete":"complete";
G=mode==="sector"?GS:mode==="discrete"?GD:new Set([...comb(E.I.length,2)].map(J=>key(...J.map(k=>E.I[k]))));
for(let mask=0;mask<(1<<E.I.length);mask++){let S=E.I.filter((_,j)=>mask>>j&1),a=[...G].filter(e=>e.split(",").map(Number).every(v=>S.includes(v))).length,b=[...T].filter(e=>e.split(",").map(Number).every(v=>S.includes(v))).length;
ok(a<=3*A*S.length&&b<=2*A*A*S.length,"hereditary selected edge graph and triple density");}
for(let k of G)GE.add(k);for(let k of T)TE.add(k);ES.push({...E,K,D,A,mode,G,T});}
if(!pass)continue;let C=greedy(G0,U.length);ok(C.dmax<=17,"off-face and corner bounded degeneracy");return{W,G0,GE,TE,ES,corner:S.corner};}
throw Error("no generic jets");}
function configure(macro,H,UU){for(let trial=0;trial<100;trial++){
let stock=UU.map((U,i)=>{let B=tangentBasis(macro[i]),V=U.map(u=>lin(B,u)),geom=dimFaces(U),edges=geom.edges.map(I=>{let e=primitive(sub(V[I[1]],V[I[0]])),[f,g]=basis(macro[i],e),t=U[I[1]].findIndex((v,k)=>v!==U[I[0]][k]),s=new Map(I.map(k=>[k,U[k][t]])),ord=I.slice().sort((a,b)=>sgn(s.get(a)-s.get(b))),ends=[ord[0],ord.at(-1)],P=polyDirections(macro.flatMap((q,j)=>j===i?[]:[cd(macro[i],q,f,g)]),f,g);return{I,e,f,g,s,ends,P};}),corner=new Set(edges.flatMap(E=>E.ends));if(geom.dim===0)corner.add(0);return{U,V,B,geom,edges,corner,cornerPairs:edges.map(E=>key(...E.ends))};});
if(stock.some(S=>S.edges.some(E=>!E.P)))continue;let pass=true;
for(let[i,j]of comb(stock.length,2)){let p=macro[i],q=macro[j],c=q.slice(0,4).map((v,k)=>v*p[4]-p[k]*q[4]);for(let E of stock[i].edges)for(let F of stock[j].edges)if(!nonzero(cross4(E.e,F.e,c)))pass=false;}
if(!pass)continue;
for(let [i,S]of stock.entries())for(let E of S.edges)E.extra=localEdgeGeometry(i,E,macro,stock,H);
return stock;}throw Error("no generic direction stock");}
function orient(E,n){let G=Array.from({length:n},()=>new Set),S=new Set(Array.from({length:n},(_,i)=>i)),out=[];for(let k of E){let[a,b]=k.split(",").map(Number);G[a].add(b);G[b].add(a);}while(S.size){let v=-1,d=Infinity;for(let x of S){let n=[...G[x]].filter(y=>S.has(y)).length;if(n<d){v=x;d=n;}}ok(d<=17,"orientation max outdegree");for(let y of G[v])if(S.has(y))out.push([v,y]);S.delete(v);}return out;}
function bank(name,macro,HH,rawU){let H=new Set(HH.map(([a,b])=>key(a,b))),U=rawU.map(S=>S.map(bi));for(let f of facets4(macro))ok(f.z.length===4&&edgeInside(H,f.z),"old H hit");let stock=configure(macro,H,U),L=stock.map((S,i)=>makeLocal(i,S,macro)),mc=greedy(H,macro.length),types={},nFine=U.reduce((a,s)=>a+s.length,0),own=[],label=[],records=[];
for(let i=0;i<U.length;i++){for(let j=0;j<U[i].length;j++){own.push(i);label.push(j);}for(let E of L[i].ES)types[E.mode]=(types[E.mode]||0)+1;}
for(let scale of [1n<<36n,1n<<48n]){let P=stock.flatMap((S,i)=>S.V.map((u,j)=>sphere(macro[i],u.map((v,k)=>scale*v+L[i].W[j][k]),2n*scale*scale))),F=facets4(P),counts={H:0,pair:0,triple:0,inner:0,nonH22:0,nonH31:0},inner=U.map(()=>new Set);
for(let p of P)ok(norm2(p.slice(0,4))===p[4]**2n,"actual rational sphere");
for(let f of F){let mac=[...new Set(f.z.map(v=>own[v]))],I=mac.map(i=>f.z.filter(v=>own[v]===i).map(v=>label[v]));if(mac.length===1){counts.inner++;ok(I[0].length===4,"control actual inner simpl");inner[mac[0]].add(I[0].join(","));continue;}if(edgeInside(H,mac)){counts.H++;continue;}
let pair=I.some((s,j)=>inSet(L[mac[j]].G0,s)||inSet(L[mac[j]].GE,s)),tri=I.some((s,j)=>inSet(L[mac[j]].TE,s));ok(pair||tri,"actual cross witness");if(pair)counts.pair++;else counts.triple++;if(mac.length===2){if(I.every(s=>s.length>=2))counts.nonH22++;else counts.nonH31++;}}
let w=U.map(S=>S.map(()=>BigInt(rnd()%1001))),best=[],common=1n,num=0n;
for(let [i,S]of stock.entries()){
let n=U[i].length,loc=L[i],m=Array(n).fill(Math.max(1,Math.ceil(Math.cbrt(n))));for(let E of loc.ES)for(let j of E.I)if(!loc.corner.has(j))m[j]=Math.max(m[j],E.A);
let cd=m.reduce((a,b)=>a*Z(b)/gcd(a,Z(b)),1n),tot=w[i].reduce((a,b,j)=>a+b*cd/Z(m[j]),0n),cw=w[i].reduce((a,b,j)=>a+(loc.corner.has(j)?b*cd/Z(m[j]):0n),0n),chooseCorner=2n*cw>=tot;
let elig=U[i].flatMap((_,j)=>loc.corner.has(j)===chooseCorner?[j]:[]),opt=-1n,B=null;
for(let mask=0;mask<(1<<elig.length);mask++){let I=elig.filter((_,j)=>mask>>j&1),quad=[...inner[i]].filter(e=>e.split(",").map(Number).every(j=>I.includes(j))).length;ok(2*quad<=n*I.length,"inner induced quadruples");if(!inSet(loc.G0,I)&&!inSet(loc.GE,I)&&!inSet(loc.TE,I)&&!inSet(inner[i],I)){let val=I.reduce((a,j)=>a+w[i][j],0n);if(val>opt){opt=val;B=I;}}}

let prob=m.map(v=>R(1n,64n*Z(v))),IE=new Set(elig),mass=elig.reduce((a,j)=>plus(a,mul(R(w[i][j]),prob[j])),R(0n)),expect=mass;
for(let [a,b]of orient(loc.G0,n))if(IE.has(a)&&IE.has(b))expect=minus(expect,mul(R(w[i][a]),mul(prob[a],prob[b])));
for(let T of [loc.GE,loc.TE])for(let e of T){let I=e.split(",").map(Number);if(!I.every(j=>IE.has(j)))continue;if(chooseCorner){ok(I.length===2&&loc.G0.has(e),"corner pair already covered");continue;}let v=I.reduce((a,b)=>w[i][a]<w[i][b]?a:b),p=I.reduce((a,j)=>mul(a,prob[j]),R(1n));expect=minus(expect,mul(R(w[i][v]),p));}
for(let e of inner[i]){let I=e.split(",").map(Number);if(!I.every(j=>IE.has(j)))continue;let v=I.reduce((a,b)=>cmp(mul(R(w[i][a]),prob[a]),mul(R(w[i][b]),prob[b]))<0?a:b),p=I.reduce((a,j)=>mul(a,prob[j]),R(1n));expect=minus(expect,mul(R(w[i][v]),p));}
ok(cmp(expect,mul(mass,R(1n,2n)))>=0,"adaptive fractional expectation lower");ok(cmp(R(opt),expect)>=0,"actual optimum beats adaptive expectation");ok(opt*256n*cd>=tot,"adaptive full local actual bound");best.push({opt,B,cd,tot});common=common*cd/gcd(common,cd);}
for(let z of best)num+=z.tot*common/z.cd;let colors=[...new Set(mc.c)],score=c=>best.reduce((a,z,i)=>a+(mc.c[i]===c?z.opt:0n),0n),c=colors.reduce((a,b)=>score(a)>score(b)?a:b),chosen=P.flatMap((_,i)=>mc.c[own[i]]===c&&best[own[i]].B.includes(label[i])?[i]:[]);
for(let f of F)ok(!f.z.every(v=>chosen.includes(v)),"actual full weighted independent");let wt=chosen.reduce((a,v)=>a+w[own[v]][label[v]],0n);ok(wt*256n*common*Z(colors.length)>=num,"adaptive full global actual bound");records.push({scale:String(scale),facets:F.length,...counts,selected:chosen.length,weight:String(wt),all_weight:String(w.flat().reduce((a,b)=>a+b,0n))});}
return{name,nFine,old_macros:macro.length,velocity_dimensions:stock.map(s=>s.geom.dim),nominal_edges:L.reduce((a,l)=>a+l.ES.length,0),selector_modes:types,edge_sector_max:Math.max(...L.flatMap(l=>l.ES.map(E=>E.K))),extra_ray_max:Math.max(...L.flatMap(l=>l.ES.map(E=>E.D))),local_pair_max:Math.max(...L.flatMap(l=>l.ES.map(E=>E.A))),records};}
let A=[0,1,2,3].flatMap(k=>[axis(k,1),axis(k,-1)]),HA=[[0,2],[0,3],[1,2],[1,3]],C=[axis(0,1),coordMacro([0,1,-1],2),coordMacro([0,-1,-1],2),coordMacro([1,0,-2],8),coordMacro([-1,0,-2],8)],HC=[[1,3],[2,4]],
line=[-4,-2,-1,0,1,2,4].map(x=>[x,1,2]),plane=[[-3,-2,0],[-1,-2,0],[1,-2,0],[3,-2,0],[3,2,0],[0,2,0],[-3,2,0],[0,0,0]],pyramid=[[-3,-2,0],[-1,-2,0],[1,-2,0],[3,-2,0],[3,2,0],[-3,2,0],[0,0,4],[0,0,0]],small=[[-2,0,0],[0,0,0],[2,0,0]];
for(let b of [bank("mixed_simplex",C,HC,[line,plane,pyramid,small,[[0,0,0]]]),bank("mixed_cross",A,HA,[line,plane,small,pyramid,[[0,0,0]],small,[[0,0,0]],line])])console.log(JSON.stringify(b));console.log(JSON.stringify({assertions}));
