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

function det(A){let n=A.length;if(n===1)return A[0][0];if(n===2)return A[0][0]*A[1][1]-A[0][1]*A[1][0];if(n===3)return det3(...A);if(n===4)return det4(...A);throw Error("minor dimension")}
function velFac(U){let n=U.length;if(n<=2)return [U.map((_,i)=>i)];let uniq=new Map,d3=false;
 for(let [a,b,c] of comb(n,3)){let w=cross(sub(U[b],U[a]),sub(U[c],U[a]));if(!w.some(x=>x!==0n))continue;let S=U.map(u=>sgn(dot(w,sub(u,U[a]))));if(S.every(x=>x===0))continue;d3=true;if(S.includes(-1)&&S.includes(1))continue;let F=S.flatMap((s,i)=>s===0?[i]:[]);uniq.set(F.join(","),F);}
 return d3?[...uniq.values()]:[U.map((_,i)=>i)];
}
function skeleton(P,allow){
 let n=P.length,E=new Set;if(n<=1)return {X:[],E,dim:n-1};
 // Independent choice of largest physical affine 3-flat section of a face.
 let inl=[];
 if(n<=4)inl=P.map((_,i)=>i);
 else for(let t of comb(n,4)){let h=hplane(...t.map(i=>P[i]));if(!h.some(x=>x))continue;let f=P.flatMap((p,i)=>dot(h,p)===0n?[i]:[]);if(f.length>inl.length)inl=f;}
 if(!inl.length)inl=P.map((_,i)=>i); // all 4 homogeneous rows dependent: affine dimension <=2.
 let X=P.flatMap((_,i)=>inl.includes(i)?[]:[i]);ok(X.length<=allow,"section budget");
 let dims=0,cols=null;
 for(let d=Math.min(3,inl.length-1);d>=1&&!cols;d--){
  for(let axes of comb(4,d)){let cc=[...axes,4];let some=false;
   for(let T of comb(inl.length,d+1)){let R=T.map(i=>cc.map(k=>P[inl[i]][k]));if(det(R)!==0n){some=true;break}}
   if(some){cols=cc;dims=d;break}
  }
 }
 let H=[];if(dims===1){ok(inl.length===2,"line sphere has only two sites");E.add(key(...inl))}
 else if(dims>=2){let B=inl.map(i=>cols.map(c=>P[i][c])),d=dims,F=new Map;
 for(let T of comb(B.length,d)){let m=T.map(i=>B[i]),h=Array.from({length:d+1},(_,i)=>(i%2?-1n:1n)*det(m.map(row=>row.filter((_,j)=>j!==i))));
  if(!h.some(x=>x))continue;let S=B.map(x=>sgn(dot(x,h)));if((S.includes(-1)&&S.includes(1))||S.every(x=>x===0))continue;
  let f=S.flatMap((z,i)=>!z?[inl[i]]:[]);F.set(f.join(","),f)}
 H=[...F.values()];for(let [a,b] of comb(inl.length,2)){let i=inl[a],j=inl[b],cnt=H.filter(f=>f.includes(i)&&f.includes(j)).length;if(cnt>=d-1)E.add(key(i,j))}
 }
 for(let i of X)for(let j=0;j<n;j++)if(i!==j)E.add(key(i,j));return {E,X,dim:dims};
}
function run(name,M,H,U,act,Xsite,r,design,vel){
 let P=[...act,...M.slice(1)],inner=U.length,owner=P.map((_,i)=>i<inner?0:i-inner+1),loc=velFac(U),E=new Set,exc=0,facesNeed=0;
 for(let f of loc){let e=skeleton(f.map(i=>act[i]),r);exc+=e.X.length;if(e.X.length)facesNeed++;for(let k of e.E){let [a,b]=k.split(",").map(Number);E.add(key(f[a],f[b]))}}
 let G=greedy(E,inner),HH=new Set(H.map(([a,b])=>key(a,b))),gh=greedy(HH,M.length);
 let GF=facets4(M);for(let f of GF)ok(f.z.length===4&&edgeInside(HH,f.z),"old facet cover");
 for(let p of P)ok(dot(p.slice(0,4),p.slice(0,4))===p[4]*p[4],"unit sphere");
 let A=facets4(P),crossCt=0,rep=0,multi=0,wit=0;
 for(let f of A){let O=[...new Set(f.z.map(i=>owner[i]))];if(O.length<2)continue;crossCt++;
 if(f.z.length>4)multi++;let S=f.z.filter(i=>i<inner);
 if(S.length>1){rep++;ok(loc.some(z=>S.every(i=>z.includes(i))),"all repeats should share a nominal face");ok(edgeInside(E,S),"no local pair");}
 else ok(edgeInside(HH,O),"no old transversal");
 let cc=new Set(f.z.map(i=>gh.c[owner[i]]+":"+(i<inner?G.c[i]:0)));ok(cc.size>1,"monochromatic");
 if(design&&S.length===2&&S.includes(design[0])&&S.includes(design[1])&&O.includes(1)&&O.includes(2)&&O.length===3){
   ok(!edgeInside(HH,O)&&f.z.length===4,"deliberate actual witness");wit++}
 }
 if(design)ok(wit===1,"missing moving-edge pair");ok(G.dmax<12*(r+3),"degeneracy");
 return {name,vertices:P.length,nominal_patches:loc.length,exception_incidences:exc,patches_requiring_exception:facesNeed,selector_edges:E.size,selector_degeneracy:G.dmax,actual_facets:A.length,cross_facets:crossCt,nonsimp_cross:multi,repeat_hits:rep,deliberate_nonconsecutive_pair:wit};
}
const D=256n, cp=[axis(0,1),coordMacro([0,1,1],2),coordMacro([0,-1,1],2),coordMacro([1,0,-2],8),coordMacro([-1,0,-2],8)];
let results=[];
for(const alter of [false,true]){
 let s=[-4,-3,-2,-1,1,2,3,4],U=s.map(q=>bi([q,0,0]));
 let act=s.map(k=>{let v=Z(k);if(k!==-2&&k!==3)return axisChart(0,1,[v,0n,0n],D);
 // Exact physical points on the same section n.x=1. chart parameters w=(k/D, y/D^2).
 let y=k===3&&alter?1n:0n,den=D**4n,c=v*D,u=c*c+y*y;
 return [den,2n*c*D*D,2n*y*D*D,2n*u,den+2n*u];});
 let z=run(alter?"edge_pair_one_real_outlier":"edge_pair_zero_outliers",cp,Hcap,U,act,0,alter?1:0,[2,6]);
 ok(z.exception_incidences===(alter?1:0),"actual affine rank");results.push(z);
}
let UU=[],AA=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){let u=bi([x,y,z]);UU.push(u);
 // Six physical face-center points have unrelated second-order departures.
 let f=[x,y,z].filter(Boolean).length===1,v=u.map((q,i)=>q*D+(f?q*Z(i+2):0n));
 AA.push(axisChart(0,1,v,D*D));}
let G=run("six_independent_face_departures",axes,Hcross,UU,AA,0,1,null);
ok(G.patches_requiring_exception===6&&G.exception_incidences===6,"all six plane breaks needed");results.push(G);
for(let z of results)console.log(JSON.stringify(z));console.log(JSON.stringify({assertions}));
