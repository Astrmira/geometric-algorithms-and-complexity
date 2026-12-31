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
function setup(macro,U){
let Es,F,G,Pol,Dirs;
for(let trial=0;trial<100;trial++){
Es=U.map((S,i)=>S.length<2?null:primitive(normTangent(macro[i],Array.from({length:4},()=>Z(rnd()%201)-100n))));F=[],G=[],Pol=[],Dirs=[];let good=true;
for(let i=0;i<U.length;i++){if(!Es[i])continue;let[f,g]=basis(macro[i],Es[i]);F[i]=f;G[i]=g;Pol[i]=polyDirections(macro.flatMap((q,j)=>j===i?[]:[cd(macro[i],q,f,g)]),f,g);if(!Pol[i]){good=false;break;}Dirs[i]=secondDirections(i,macro,Es);if(!Dirs[i]){good=false;break;}ok(Dirs[i].length<=Pol[i].V.length,"eligible neighbor count bounded by polygon vertices");}
if(good)break;if(trial===99)throw Error("no generic line directions");}
let L=[],W=[];for(let i=0;i<U.length;i++){if(!Es[i]){W[i]=[[0n,0n,0n,0n]];L[i]={G:new Set,T:new Set,K:0,pdirs:0,ddirs:0};continue;}let f=F[i],g=G[i],S=U[i],P=Pol[i],DS=Dirs[i];
for(let trial=0;trial<100;trial++){let w=S.map(()=>{let a=Z(rnd()%2001)-1000n,b=Z(rnd()%2001)-1000n;return addv(mulv(f,a),mulv(g,b));}),G=new Set,T=new Set,good=true;
for(let v of P.normals.concat(DS)){let R=chain(S,height(S,w,Es[i],v,macro,i));if(!R){good=false;break;}for(let k of R)G.add(k);}
if(good)for(let r of P.V){let R=lift(S,w,Es[i],f,g,r);if(!R){good=false;break;}for(let k of R)T.add(k);}
if(good){W[i]=w;L[i]={G,T,K:P.V.length,pdirs:P.normals.length,ddirs:DS.length};break;}if(trial===99)throw Error("no generic second jets");}}
return{Es,W,L};}
function bank(name,macro,HH,S){let U=S.map(x=>x.map(Z)),H=new Set(HH.map(([a,b])=>key(a,b))),mc=greedy(H,macro.length);for(let f of facets4(macro))ok(f.z.length===4&&edgeInside(H,f.z),"old facet H");
let{Es,W,L}=setup(macro,U),K=Math.max(3,...L.map(l=>l.K)),D=Math.floor(Math.sqrt(8*K+1))-1,k=Math.ceil(Math.sqrt(K)),den=8n*Z(k),weightsChecked=0,subsetChecks=0;
for(let [i,l]of L.entries()){
let n=U[i].length;for(let t=1;t<n;t++){let c=0;for(let s of l.G){let[a,b]=s.split(",").map(Number);if(a<t&&b>=t)c++;}ok(c<=2*l.K,"global ordered cutwidth");}
let states=Array.from({length:1<<n},(_,mask)=>Array.from({length:n},(_,j)=>j).filter(j=>mask>>j&1));for(let I of states){subsetChecks++;let E=[...l.G].filter(e=>e.split(",").map(Number).every(v=>I.includes(v))).length,T=[...l.T].filter(e=>e.split(",").map(Number).every(v=>I.includes(v))).length;ok(E<=D*I.length&&T<=2*K*I.length,"induced pair and triple density");}
for(let trial=0;trial<3;trial++){let w=Array.from({length:n},()=>Z(rnd()%1001)),tot=w.reduce((a,b)=>a+b,0n),min=e=>e.split(",").map(Number).map(v=>w[v]).reduce((a,b)=>a<b?a:b),A=[...l.G].reduce((a,e)=>a+min(e),0n),B=[...l.T].reduce((a,e)=>a+min(e),0n),opt=0n;
ok(A<=Z(D)*tot&&B<=2n*Z(K)*tot,"weighted layer-cake bound");for(let I of states)if(!inSet(l.G,I)&&!inSet(l.T,I)){let val=I.reduce((a,v)=>a+w[v],0n);if(val>opt)opt=val;}
let lower=den*den*tot-den*A-B;ok(opt*den**3n>=lower,"actual weighted optimum beats expectation");ok(256n*Z(k)*opt>=19n*tot,"fractional target");weightsChecked++;}}
let records=[],nFine=U.reduce((a,s)=>a+s.length,0),own=[],label=[];for(let i=0;i<U.length;i++)for(let j=0;j<U[i].length;j++){own.push(i);label.push(j);}
for(let scale of [1n<<32n,1n<<45n]){
let P=U.flatMap((S,i)=>S.map((s,j)=>Es[i]?sphere(macro[i],Es[i].map((v,t)=>scale*s*v+W[i][j][t]),2n*scale*scale):macro[i]));for(let p of P)ok(norm2(p.slice(0,4))===p[4]**2n,"actual rational sphere");
let F=facets4(P),inner=U.map(()=>new Set),counts={trans:0,three:0,two22:0,two31:0,inner:0,other:0};
for(let f of F){let mac=[...new Set(f.z.map(v=>own[v]))],I=mac.map(i=>f.z.filter(v=>own[v]===i).map(v=>label[v]));if(mac.length===1){counts.inner++;ok(I[0].length===4,"control simplicial inner facet");inner[mac[0]].add(I[0].join(","));continue;}if(mac.length>=4){ok(edgeInside(H,mac),"transversal H");counts.trans++;}else if(mac.length===3){ok(I.some((s,j)=>inSet(L[mac[j]].G,s)),"three-macro actual pair");counts.three++;}else if(I.every(s=>s.length>=2)){ok(I.every((s,j)=>inSet(L[mac[j]].G,s)),"22 actual pair at both macros");counts.two22++;}else{ok(I.some((s,j)=>inSet(L[mac[j]].T,s)),"31 actual triple");counts.two31++;}}

let w=U.map(S=>S.map(()=>BigInt(rnd()%1001))),best=[],sumLowerNumer=0n,common=1n;
for(let i=0;i<U.length;i++){
let n=U[i].length,l=L[i],m=Math.max(1,Math.ceil(Math.sqrt(l.K)),Math.ceil(Math.cbrt(n))),den=8n*Z(m),total=w[i].reduce((a,b)=>a+b,0n),states=Array.from({length:1<<n},(_,mask)=>Array.from({length:n},(_,j)=>j).filter(j=>mask>>j&1));let opt=-1n,B=null;
for(let I of states){let q=[...inner[i]].filter(e=>e.split(",").map(Number).every(v=>I.includes(v))).length;ok(2*q<=n*I.length,"internal induced quadruple density");
if(!inSet(l.G,I)&&!inSet(l.T,I)&&!inSet(inner[i],I)){let val=I.reduce((a,j)=>a+w[i][j],0n);if(val>opt){opt=val;B=I;}}}
let min=e=>e.split(",").map(Number).map(j=>w[i][j]).reduce((a,b)=>a<b?a:b),A=[...l.G].reduce((a,e)=>a+min(e),0n),B3=[...l.T].reduce((a,e)=>a+min(e),0n),C=[...inner[i]].reduce((a,e)=>a+min(e),0n);
ok(opt*den**4n>=den**3n*total-den**2n*A-den*B3-C,"full weighted expectation");
ok(opt*16n*Z(m)>=total,"full local weighted target");best.push({opt,B,m,total});common=common*Z(m)/gcd(common,Z(m));}
for(let a of best)sumLowerNumer+=a.total*common/Z(a.m);
let colors=[...new Set(mc.c)],c=colors.reduce((a,b)=>best.reduce((s,x,i)=>s+(mc.c[i]===a?x.opt:0n),0n)>best.reduce((s,x,i)=>s+(mc.c[i]===b?x.opt:0n),0n)?a:b),chosen=P.flatMap((_,i)=>mc.c[own[i]]===c&&best[own[i]].B.includes(label[i])?[i]:[]);
for(let f of F)ok(!f.z.every(v=>chosen.includes(v)),"actual full facet-free stock");let chosenWt=chosen.reduce((a,v)=>a+w[own[v]][label[v]],0n);ok(chosenWt*16n*common*Z(colors.length)>=sumLowerNumer,"full global adaptive weighted guarantee");
records.push({scale:String(scale),total_facets:F.length,...counts,weighted_independent_labels:chosen.length,independent_weight:String(chosenWt),all_weight:String(w.flat().reduce((a,b)=>a+b,0n))});}
return {name,old_macros:macro.length,actual_vertices:nFine,K,pair_degeneracy_bound:D,local_pairs:L.reduce((a,l)=>a+l.G.size,0),local_triples:L.reduce((a,l)=>a+l.T.size,0),polygon_normals:L.reduce((a,l)=>a+l.pdirs,0),two_macro_normals:L.reduce((a,l)=>a+l.ddirs,0),subsetChecks,weightsChecked,records};}
let A=[0,1,2,3].flatMap(k=>[axis(k,1),axis(k,-1)]),HA=[[0,2],[0,3],[1,2],[1,3]],C=[axis(0,1),coordMacro([0,1,-1],2),coordMacro([0,-1,-1],2),coordMacro([1,0,-2],8),coordMacro([-1,0,-2],8)],HC=[[1,3],[2,4]];
let banks=[bank("axial_lines",A,HA,A.map((_,i)=>i%3===0?[-3,0,4]:[-4,-1,1,3])),bank("cap_lines",C,HC,C.map((_,i)=>i%2===0?[-3,-1,0,2,5]:[-4,0,3])),bank("mixed_line_singletons",A,HA,A.map((_,i)=>i%3===0?[0]:[-3,-1,0,2,5]))];
for(let b of banks)console.log(JSON.stringify(b));console.log(JSON.stringify({assertions}));
