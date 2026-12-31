// Independent upper/lower controls, Node 18+, exact BigInt.
(()=>{ console.log(JSON.stringify({control:"upper"}));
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

const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function nonzero(x){return x.some(v=>v!==0n)}
const pairSet=(ids)=>new Set([...comb(ids.length,2)].map(([i,j])=>key(ids[i],ids[j])));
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
function ratios(macro){return macro.slice(1).map(p=>({a:p.slice(1,4),d:p[4]-p[0]}));}
function heights(U,W,v,R){let best=R[0];for(let r of R.slice(1))if(dot(v,r.a)*best.d>dot(v,best.a)*r.d)best=r;let m=dot(v,best.a);return U.map((u,i)=>2n*best.d*dot(v,W[i])-m*dot(u,u));}
function faceUpper(U,W,face,edges,R){let I=face.F,H=heights(U,W,face.v,R),xy=[[0,1],[0,2],[1,2]].find(([a,b])=>[...comb(I.length,3)].some(J=>{let [i,j,k]=J.map(t=>I[t]);return (U[j][a]-U[i][a])*(U[k][b]-U[i][b])-(U[j][b]-U[i][b])*(U[k][a]-U[i][a]);}));let [a,b]=xy;
function ori(i,j,k){return (U[j][a]-U[i][a])*(U[k][b]-U[i][b])-(U[j][b]-U[i][b])*(U[k][a]-U[i][a])}
let pts=U.map((u,i)=>[u[a],u[b],H[i]]),g=0,G=new Set;
for(let J of comb(I.length,3)){let [i,j,k]=J.map(x=>I[x]);if(!ori(i,j,k)){g++;if(!nonzero(cross(sub(pts[j],pts[i]),sub(pts[k],pts[i]))))return null;}}
for(let J of comb(I.length,4)){let V=J.map(x=>I[x]);if(![...comb(4,3)].some(P=>ori(...P.map(k=>V[k]))))continue;g++;if(det4(...V.map(i=>[...pts[i],1n]))===0n)return null;}
for(let J of comb(I.length,3)){let[i,j,k]=J.map(x=>I[x]);if(ori(i,j,k)<0n)[j,k]=[k,j];let o=ori(i,j,k);if(!o)continue;let all=true;for(let d of I){if(d===i||d===j||d===k)continue;let diff=o*H[d]-ori(d,j,k)*H[i]-ori(i,d,k)*H[j]-ori(i,j,d)*H[k];if(diff>=0n){all=false;break;}}
if(!all)continue;for(let [a,b]of [[i,j],[j,k],[k,i]])if(!edges.some(E=>E.includes(a)&&E.includes(b)))G.add(key(a,b));}
return{G,g};}
function projExtrema(R,f,g){let M=new Map;for(let r of R){let a=dot(f,r.a),b=dot(g,r.a),d=r.d,h=gcd(gcd(a,b),d),key=[a/h,b/h,d/h].join(",");M.set(key,{a,b,d});}let S=[...M.values()],N=S.length;if(N<=2)return S;
let pick=new Set;for(let [i,j] of comb(N,2)){let p=S[i],q=S[j],signs=S.map(r=>sgn(det3([p.a,p.b,p.d],[q.a,q.b,q.d],[r.a,r.b,r.d])));if(signs.includes(1)&&signs.includes(-1))continue;let E=signs.flatMap((v,i)=>v?[]:[i]),xy=p.a*q.d===q.a*p.d?"b":"a";E.sort((i,j)=>sgn(S[i][xy]*S[j].d-S[j][xy]*S[i].d));pick.add(E[0]);pick.add(E.at(-1));}
return [...pick].map(i=>S[i]);}
function liftGraph(Q,I){let G=new Set,g=0;if(I.length<=2){if(I.length===2)G.add(key(...I));return{G,g}}
for(let p of comb(Q.length,3)){let [i,j,k]=p;g++;if(!nonzero(cross(sub(Q[j],Q[i]),sub(Q[k],Q[i]))))return null;}
for(let p of comb(Q.length,4)){let V=p.map(i=>[...Q[i],1n]);g++;if(det4(...V)===0n)return null;}
for(let p of comb(Q.length,3)){let[i,j,k]=p,v=cross(sub(Q[j],Q[i]),sub(Q[k],Q[i]));let sig=Q.map(u=>sgn(dot(v,sub(u,Q[i]))));if(sig.includes(1)&&sig.includes(-1))continue;for(let [a,b]of [[i,j],[j,k],[k,i]])G.add(key(I[a],I[b]));}
return{G,g};}
function edgeSheets(U,W,E,R){
let e=sub(U[E[1]],U[E[0]]),f=null;for(let v of [[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]]){f=cross(e,v);if(nonzero(f))break;}let g=cross(e,f),s=e.findIndex(x=>x!==0n),G=new Set,gen=0,sheets=[];
let S=R.map(r=>({a:dot(f,r.a),b:dot(g,r.a),d:r.d})),D=new Map;
for(let [i,j]of comb(S.length,2)){let p=S[i],q=S[j],dx=q.a*p.d-p.a*q.d,dy=q.b*p.d-p.b*q.d;ok(dx!==0n||dy!==0n,"injective projected chords");let signs=S.map(r=>sgn(det3([p.a,p.b,p.d],[q.a,q.b,q.d],[r.a,r.b,r.d])));if(signs.includes(1)&&signs.includes(-1))continue;if(!signs.some(x=>x))throw Error("projected dimension less than two");let a=dy,b=-dx;if(signs.includes(-1)){a=-a;b=-b;}let h=gcd(a,b);a/=h;b/=h;let v=f.map((x,k)=>a*x+b*g[k]);let best=R.reduce((a,r)=>dot(v,r.a)*a.d>dot(v,a.a)*r.d?r:a);ok(R.filter(r=>dot(v,r.a)*best.d===dot(v,best.a)*r.d).length>=2,"normal exposes tie");D.set([a,b].join(","),v);}
let K=D.size;ok(K===projExtrema(R,f,g).length&&K>=3,"polygon edge count");
let ord=E.slice().sort((a,b)=>sgn(U[a][s]-U[b][s]));
for(let v of D.values()){
let H=heights(U,W,v,R),P=[];
function turn(i,j,k){return (U[j][s]-U[i][s])*(H[k]-H[j])-(H[j]-H[i])*(U[k][s]-U[j][s]);}
for(let c of comb(ord.length,3)){gen++;if(!turn(...c.map(i=>ord[i])))return null;}
for(let i of ord){while(P.length>=2&&turn(P.at(-2),P.at(-1),i)>0n)P.pop();P.push(i);}
for(let j=0;j+1<P.length;j++){let a=P[j],b=P[j+1];for(let i of E)ok(turn(a,b,i)<=0n,"upper line support");G.add(key(a,b));}
sheets.push(P.length-1);
}
let rank=new Map(ord.map((i,j)=>[i,j]));
let maxcut=0;for(let j=1;j<ord.length;j++){let cut=0;for(let k of G){let [a,b]=k.split(",").map(Number);if((rank.get(a)<j)!==(rank.get(b)<j))cut++;}ok(cut<=K,"cutwidth");maxcut=Math.max(maxcut,cut);}
return{G,K,gen,ends:[ord[0],ord.at(-1)],sheets,E,maxcut};}
function local(U,W,R){let G=dimFaces(U),face=new Set,ed=new Set,gen=0,temps=[];
for(let f of G.faces){let L=faceUpper(U,W,f,G.edges,R);if(!L)return null;gen+=L.g;for(let v of L.G)face.add(v);}
let K=1;for(let E of G.edges){let L=edgeSheets(U,W,E,R);if(!L)return null;gen+=L.gen;K=Math.max(K,L.K);for(let v of L.G)ed.add(v);temps.push(L);}
return {G,face,ed,temps,K,gen};}
function color(U,L){let n=U.length,K=L.K,fc=greedy(L.face,n),dmax=L.G.dim===3?5:11;ok(fc.dmax<=dmax,"off-edge face graph planar-degeneracy check");let corner=new Set(L.temps.map(z=>key(...z.ends))),cc=greedy(corner,n);ok(cc.dmax<=5,"corner graph");let EC=cc.c.slice();
for(let z of L.temps){let H=new Set(z.G);H.add(key(...z.ends));let map=new Map(z.E.map((x,i)=>[x,i])),h=new Set([...H].map(k=>{let [a,b]=k.split(",").map(Number);return key(map.get(a),map.get(b));})),c=greedy(h,z.E.length);ok(c.dmax+1<=Math.floor(Math.sqrt(4*(z.K+1)+1)),"cutwidth coloring bound");let [a,b]=z.ends,trans=new Map([[c.c[map.get(a)],cc.c[a]],[c.c[map.get(b)],cc.c[b]]]),used=new Set(trans.values());for(let v of c.c)if(!trans.has(v)){let j=0;while(used.has(j))j++;trans.set(v,j);used.add(j);}
z.E.forEach((v,i)=>EC[v]=trans.get(c.c[i]));}
for(let s of L.ed){let [a,b]=s.split(",").map(Number);ok(EC[a]!==EC[b],"edge sheet proper");}
for(let s of L.face){let [a,b]=s.split(",").map(Number);ok(fc.c[a]!==fc.c[b],"face sheet proper");}
return U.map((_,i)=>fc.c[i]+":"+EC[i]);}
let seed=287473823;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
function bank(name,macro,H,U){U=U.map(bi);let R=ratios(macro),W,L,attempts=0;while(!L){W=U.map(()=>Array.from({length:3},()=>BigInt((rnd()%2003)-1001)));L=local(U,W,R);attempts++;if(attempts>400)throw Error("generic retry cap "+name);}
let C=color(U,L),HF=new Set(H.map(([a,b])=>key(a,b))),mc=greedy(HF,macro.length);for(let f of facets4(macro))ok(f.z.length===4&&edgeInside(HF,f.z),"old simplex facet hitting");
let reports=[];for(let [D,h]of [[65536n,0],[1048576n,1]]){let third=U.map(()=>Array.from({length:3},()=>BigInt((rnd()%1901)-950))),P=U.map((u,i)=>axisChart(0,1,u.map((v,j)=>D*D*v+D*W[i][j]+third[i][j]),2n*D**3n)).concat(macro.slice(1)),owner=P.map((_,i)=>i<U.length?0:i-U.length+1);for(let p of P)ok(dot(p.slice(0,4),p.slice(0,4))===p[4]**2n,"actual sphere");
let rep=0,off=0,edge=0,cross=0,trans=0,misses_two=0,three=0,F=facets4(P);for(let q of F){let ids=q.z.filter(i=>owner[i]===0),mac=[...new Set(q.z.map(i=>owner[i]))];if(mac.length<2)continue;cross++;if(mac.length>=3)three++;if(ids.length>=2){rep++;let a=edgeInside(L.face,ids),b=edgeInside(L.ed,ids);if(mac.length>=3)ok(a||b,name+" missing true three-macro pair");if(a)off++;else if(b)edge++;else misses_two++;}else{trans++;ok(edgeInside(HF,mac),"transversal");}
let cc=new Set(q.z.map(i=>mc.c[owner[i]]+":"+(owner[i]===0?C[i]:"0:0")));if(mac.length>=3||edgeInside(HF,mac))ok(cc.size>=2,"weak color fail");}reports.push({D:String(D),real_facets:F.length,cross,rep,off_face_witnesses:off,edge_only_witnesses:edge,misses_two,three,trans});}
let shape=L.G.edges.length,face=L.G.faces.length;return {name,dim:L.G.dim,labels:U.length,nominal_faces:face,nominal_edges:shape,sector_max:L.K,max_cutwidth:Math.max(0,...L.temps.map(z=>z.maxcut)),generic_conditions:L.gen,generic_trials:attempts,face_graph_edges:L.face.size,edge_graph_edges:L.ed.size,actual_local_colors:new Set(C).size,reports};}
let cube=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)cube.push([x,y,z]);let line=[-5,-3,-2,-1,0,1,2,4,6].map(x=>[x,1,2]),plane=[];for(let x=-2;x<=2;x++)for(let y=-1;y<=1;y++)plane.push([x,y,1]);
let capvel=[[4,0,0],[-4,0,0],[0,2,0],[0,-2,0],[2,1,0],[2,-1,0],[-2,1,0],[-2,-1,0],[0,0,0],[1,0,0],[-1,0,0],[0,0,-2]];
let skew=U=>U.map(([x,y,z])=>[17*x+23*y+31*z,41*x+59*y+71*z,89*x+101*y+109*z]);for(let b of [bank("generic_cube",axes,Hcross,skew(cube)),bank("generic_line",axes,Hcross,skew(line)),bank("generic_plane",axes,Hcross,skew(plane)),bank("offcenter_pyramid",caps,Hcap,skew(capvel))])console.log(JSON.stringify(b));console.log(JSON.stringify({assertions}));
})();
(()=>{ console.log(JSON.stringify({control:"lower"}));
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
function bank(N){let S=Array.from({length:N},(_,i)=>16n**BigInt(i)),P=[];for(let [i,j]of comb(N,2)){let a=S[i],b=S[j];P.push({i,j,x:2n*(a+b),h:2n*(a*a+4n*a*b+b*b),ell:2n*a*b*(a+b)});}P.sort((a,b)=>sgn(a.x-b.x));let lines=[],sec=[];for(let i=0;i+1<P.length;i++){let a=P[i],b=P[i+1];sec.push(R(b.h-a.h,b.x-a.x));}
for(let i=1;i<sec.length;i++)ok(cmp(sec[i],sec[i-1])>0,"strict convex pair normal heights");
function line(m,p){let z=minus(mul(m,R(p.x)),R(p.h));let den=m.b/gcd(m.b,z.b)*z.b;return {f:m.a*(den/m.b),g:z.a*(den/z.b),d:den};}
lines=[line(minus(sec[0],R(1n)),P[0]),...sec.map((m,i)=>line(m,P[i])),line(plus(sec.at(-1),R(1n)),P.at(-1))];
let macro=[axis(0,1)],oldE=[],old4=[],old5=[],macroTrials=0,affChecks=0,projChecks=0,ori4Checks=0,ori5Checks=0;
for(let J of comb(lines.length,3)){let Q=J.map(i=>{let r=lines[i];return[r.d,r.f,r.g]});ok(det3(...Q)>0n,"strict projected convex order");projChecks++;}
for(let j=0;j<lines.length;j++){let r=lines[j],e=j?oldE[j-1]+1n:1n,found=false;for(let trials=0;trials<10000;trials++){let a=[r.d,e*r.d,r.f,r.g],b=[r.d*r.d,e*r.d*r.d,r.f*r.d,r.g*r.d,e*e*r.d*r.d+r.f*r.f+r.g*r.g],pass=true;
for(let I of comb(j,3))if(det([...I.map(k=>old4[k]),a])<=0n){pass=false;break}
if(pass)for(let I of comb(j,4))if(det([...I.map(k=>old5[k]),b])<=0n){pass=false;break}
macroTrials++;if(pass){oldE.push(e);old4.push(a);old5.push(b);let q=[e*r.d,r.f,r.g],v=dot(q,q);macro.push([v-r.d*r.d,...q.map(t=>2n*t*r.d),v+r.d*r.d]);found=true;break;}
e*=2n;}if(!found)throw Error("cyclic e choice failed");}
for(let I of comb(lines.length,4)){ori4Checks++;ok(det(I.map(i=>old4[i]))>0n,"ordered old r determinant");}
for(let I of comb(lines.length,5)){ori5Checks++;ok(det(I.map(i=>old5[i]))>0n,"ordered old paraboloid determinant");}
for(let I of comb(macro.length,5)){affChecks++;ok(det(I.map(i=>macro[i]))!==0n,"simplicial old macro");}
let H=[];for(let i=1;i<macro.length;i++)for(let j=i+2;j<macro.length;j++)if(i%3!==j%3)H.push(key(i,j));let HE=new Set(H),old=facets4(macro);for(let f of old){ok(f.z.length===4&&edgeInside(HE,f.z),"old 3-color selector hits facet");}
for(let j=0;j<P.length;j++)ok(!edgeInside(HE,[0,j+1,j+2]),"macro H-edge occurs in desired triple");
let Q=1n<<80n,W,gen=0,jetTrials=0;for(;;){W=S.map(s=>[0n,s**3n*Q+BigInt(rnd()%2001)-1000n,s**4n*Q+BigInt(rnd()%2001)-1000n]);let all=true;gen=0;
for(let r of lines){let X=S.map((s,i)=>[2n*r.d*Q*s,2n*r.d*W[i][1]-Q*r.f*s*s,2n*r.d*W[i][2]-Q*r.g*s*s]);for(let I of comb(N,3)){gen++;if(!cross(sub(X[I[1]],X[I[0]]),sub(X[I[2]],X[I[0]])).some(x=>x!==0n)){all=false;break;}}
if(!all)break;for(let I of comb(N,4)){gen++;if(det4(...I.map(i=>[...X[i],1n]))===0n){all=false;break;}}if(!all)break;}
jetTrials++;if(all)break;if(jetTrials>100)throw Error("failed generic perturbation");}
let U=new Set,cut=0,scalarGen=0,normalCount=0;
for(let j=0;j<lines.length;j++){let a=lines[j],b=lines[(j+1)%lines.length],vx=b.g*a.d-a.g*b.d,vy=-(b.f*a.d-a.f*b.d);let ht=(r)=>vx*r.f+vy*r.g;let best=lines.reduce((x,y)=>ht(y)*x.d>ht(x)*y.d?y:x);ok(ht(a)*best.d===ht(best)*a.d&&ht(b)*best.d===ht(best)*b.d,"polygon oriented exposed edge");normalCount++;
let h=ht(best),Pheight=S.map((s,i)=>2n*best.d*(vx*W[i][1]+vy*W[i][2])-Q*h*s*s);
let turn=(i,j,k)=>(S[j]-S[i])*(Pheight[k]-Pheight[j])-(Pheight[j]-Pheight[i])*(S[k]-S[j]);
for(let I of comb(N,3)){scalarGen++;ok(turn(...I)!==0n,"new discrete scalar generic");}
let C=[];for(let i=0;i<N;i++){while(C.length>=2&&turn(C.at(-2),C.at(-1),i)>0n)C.pop();C.push(i);}
for(let k=0;k+1<C.length;k++)U.add(key(C[k],C[k+1]));
}
ok(U.size===P.length,"all pair clique selected by discrete chains");for(let j=1;j<N;j++){let c=[...U].filter(k=>{let [a,b]=k.split(",").map(Number);return a<j&&b>=j;}).length;ok(c<=normalCount,"cutwidth by sector chains");cut=Math.max(cut,c);}
for(let [j,p]of P.entries()){let n=[p.h,0n,p.x,-1n];for(let k=0;k<macro.length;k++){let t=dot(n,macro[k].slice(0,4))-p.h*macro[k][4];if(k===0||k===j+1||k===j+2)ok(!t,"old triple support");else ok(t<0n,"old support strict");}
let a=S[p.i],b=S[p.j],q=(s,v)=>Q*(p.ell*s)-Q*p.h*s*s/2n+p.x*v[1]-v[2]; // initial quartic coefficients, adjust ell by rational numerator 
let delta=q(a,W[p.i])-q(b,W[p.j]),den=b-a;
let qq=(i)=>den*q(S[i],W[i])+delta*S[i]; // delta*A/(b-a) cancels pair difference
ok(qq(p.i)===qq(p.j),"adjusted pair second-order equality");for(let i=0;i<N;i++)if(i!==p.i&&i!==p.j)ok(qq(i)<qq(p.i),"strict second-order target");}
let totals=[],D=1n<<BigInt(200+3*Math.max(...oldE.map(e=>e.toString(2).length)));for(let trial=0;trial<2;trial++){let eps=trial?2n*D:D,X=S.map((s,i)=>axisChart(0,1,[eps*Q*s,W[i][1],W[i][2]],2n*eps*eps*Q)),V=X.concat(macro.slice(1));let count=0;
for(let p of V)ok(dot(p.slice(0,4),p.slice(0,4))===p[4]**2n,"actual sphere");
for(let [j,p]of P.entries()){let ids=[p.i,p.j,N+j,N+j+1],H=hplane(...ids.map(i=>V[i]));ok(H.some(v=>v!==0n),"strict tetrahedron rank");let sg=0;
for(let i=0;i<V.length;i++){let v=dot(H,V[i]);if(ids.includes(i))ok(v===0n,"facet equality");else{ok(v!==0n,"strict target support");let k=sgn(v);if(!sg)sg=k;else ok(k===sg,"actual tetrahedron support");}}count++;}
totals.push({eps_den_bits:eps.toString(2).length,verified_strict_cross_tetrahedra:count,actual_fine_vertices:V.length});}
return{N,scalarGen,normalCount,cutwidth:cut,discrete_union_edges:U.size,old_macro_vertices:macro.length,all_pair_count:P.length,strict_convex_projected_vertices:lines.length,generic_macro_trials:macroTrials,old_affine_independence_checks:affChecks,jet_generic_trials:jetTrials,lift_generic_conditions:gen,old_projected_order_checks:projChecks,old_rank3_order_checks:ori4Checks,old_lift_rank4_order_checks:ori5Checks,old_macro_facets:old.length,old_H_edges:H.length,old_H_chromatic_upper:3,max_old_e_bits:Math.max(...oldE.map(e=>e.toString(2).length)),scales:totals};}
for(let N of [4,5,6])console.log(JSON.stringify(bank(N)));console.log(JSON.stringify({assertions}));
})();
