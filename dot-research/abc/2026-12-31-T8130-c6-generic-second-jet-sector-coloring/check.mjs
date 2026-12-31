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
function edgeSheets(U,W,E,R){let e=sub(U[E[1]],U[E[0]]),f=null;for(let v of [[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]]){f=cross(e,v);if(nonzero(f))break;}let g=cross(e,f),r=projExtrema(R,f,g),s=e.findIndex(x=>x!==0n),G=new Set,gen=0,sheets=[];
for(let v of r){let Q=E.map(i=>[2n*v.d*U[i][s],2n*v.d*dot(f,W[i])-v.a*dot(U[i],U[i]),2n*v.d*dot(g,W[i])-v.b*dot(U[i],U[i])]),u=liftGraph(Q,E);if(!u)return null;gen+=u.g;sheets.push(u.G.size);for(let k of u.G)G.add(k);}
let ord=E.slice().sort((a,b)=>sgn(U[a][s]-U[b][s]));return{G,K:r.length,gen,ends:[ord[0],ord.at(-1)],sheets,E};}
function local(U,W,R){let G=dimFaces(U),face=new Set,ed=new Set,gen=0,temps=[];
for(let f of G.faces){let L=faceUpper(U,W,f,G.edges,R);if(!L)return null;gen+=L.g;for(let v of L.G)face.add(v);}
let K=1;for(let E of G.edges){let L=edgeSheets(U,W,E,R);if(!L)return null;gen+=L.gen;K=Math.max(K,L.K);for(let v of L.G)ed.add(v);temps.push(L);}
return {G,face,ed,temps,K,gen};}
function color(U,L){let n=U.length,K=L.K,fc=greedy(L.face,n),dmax=L.G.dim===3?5:11;ok(fc.dmax<=dmax,"off-edge face graph planar-degeneracy check");let corner=new Set(L.temps.map(z=>key(...z.ends))),cc=greedy(corner,n);ok(cc.dmax<=5,"corner graph");let EC=cc.c.slice();
for(let z of L.temps){let H=new Set(z.G);H.add(key(...z.ends));let map=new Map(z.E.map((x,i)=>[x,i])),h=new Set([...H].map(k=>{let [a,b]=k.split(",").map(Number);return key(map.get(a),map.get(b));})),c=greedy(h,z.E.length);ok(c.dmax<6*K,"local edge union degeneracy");let [a,b]=z.ends,trans=new Map([[c.c[map.get(a)],cc.c[a]],[c.c[map.get(b)],cc.c[b]]]),used=new Set(trans.values());for(let v of c.c)if(!trans.has(v)){let j=0;while(used.has(j))j++;trans.set(v,j);used.add(j);}
z.E.forEach((v,i)=>EC[v]=trans.get(c.c[i]));}
for(let s of L.ed){let [a,b]=s.split(",").map(Number);ok(EC[a]!==EC[b],"edge sheet proper");}
for(let s of L.face){let [a,b]=s.split(",").map(Number);ok(fc.c[a]!==fc.c[b],"face sheet proper");}
return U.map((_,i)=>fc.c[i]+":"+EC[i]);}
let seed=287473823;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
function bank(name,macro,H,U){U=U.map(bi);let R=ratios(macro),W,L,attempts=0;while(!L){W=U.map(()=>Array.from({length:3},()=>BigInt((rnd()%2003)-1001)));L=local(U,W,R);attempts++;if(attempts>400)throw Error("generic retry cap "+name);}
let C=color(U,L),HF=new Set(H.map(([a,b])=>key(a,b))),mc=greedy(HF,macro.length);for(let f of facets4(macro))ok(f.z.length===4&&edgeInside(HF,f.z),"old simplex facet hitting");
let reports=[];for(let [D,h]of [[65536n,0],[1048576n,1]]){let third=U.map(()=>Array.from({length:3},()=>BigInt((rnd()%1901)-950))),P=U.map((u,i)=>axisChart(0,1,u.map((v,j)=>D*D*v+D*W[i][j]+third[i][j]),2n*D**3n)).concat(macro.slice(1)),owner=P.map((_,i)=>i<U.length?0:i-U.length+1);for(let p of P)ok(dot(p.slice(0,4),p.slice(0,4))===p[4]**2n,"actual sphere");
let rep=0,off=0,edge=0,cross=0,trans=0,F=facets4(P);for(let q of F){let ids=q.z.filter(i=>owner[i]===0),mac=[...new Set(q.z.map(i=>owner[i]))];if(mac.length<2)continue;cross++;if(ids.length>=2){rep++;let a=edgeInside(L.face,ids),b=edgeInside(L.ed,ids);ok(a||b,name+" missing true cross pair");if(a)off++;else edge++;}else{trans++;ok(edgeInside(HF,mac),"transversal");}
let cc=new Set(q.z.map(i=>mc.c[owner[i]]+":"+(owner[i]===0?C[i]:"0:0")));ok(cc.size>=2,"weak color fail");}reports.push({D:String(D),real_facets:F.length,cross,rep,off_face_witnesses:off,edge_only_witnesses:edge,trans});}
let shape=L.G.edges.length,face=L.G.faces.length;return {name,dim:L.G.dim,labels:U.length,nominal_faces:face,nominal_edges:shape,sector_max:L.K,generic_conditions:L.gen,generic_trials:attempts,face_graph_edges:L.face.size,edge_graph_edges:L.ed.size,actual_local_colors:new Set(C).size,reports};}
let cube=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)cube.push([x,y,z]);let line=[-5,-3,-2,-1,0,1,2,4,6].map(x=>[x,1,2]),plane=[];for(let x=-2;x<=2;x++)for(let y=-1;y<=1;y++)plane.push([x,y,1]);
let capvel=[[4,0,0],[-4,0,0],[0,2,0],[0,-2,0],[2,1,0],[2,-1,0],[-2,1,0],[-2,-1,0],[0,0,0],[1,0,0],[-1,0,0],[0,0,-2]];
for(let b of [bank("generic_cube",axes,Hcross,cube),bank("generic_line",axes,Hcross,line),bank("generic_plane",axes,Hcross,plane),bank("offcenter_pyramid",caps,Hcap,capvel)])console.log(JSON.stringify(b));console.log(JSON.stringify({assertions}));
