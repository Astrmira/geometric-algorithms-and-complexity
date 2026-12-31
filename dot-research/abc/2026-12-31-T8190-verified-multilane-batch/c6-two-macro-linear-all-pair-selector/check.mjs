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
function bank(N){
let S=Array.from({length:N},(_,i)=>16n**Z(i)),lines=S.slice(1).map(b=>({f:4n*b,g:6n*b*b})),macro=[axis(0,1)],RR=[],R2=[],E=[],W,Q=1n<<80n;
for(let I of comb(lines.length,3))ok(det3(...I.map(i=>[1n,lines[i].f,lines[i].g]))>0n,"ordered circle support parabola");
let trials=0;for(let r of lines){let e=E.length?E.at(-1)+1n:1n,j=E.length;
for(let k=0;k<10000;k++){trials++;let a=[1n,e,r.f,r.g],b=[...a,e*e+r.f*r.f+r.g*r.g],pass=true;
for(let I of comb(j,3))if(det([...I.map(i=>RR[i]),a])<=0n){pass=false;break;}
if(pass)for(let I of comb(j,4))if(det([...I.map(i=>R2[i]),b])<=0n){pass=false;break;}
if(pass){E.push(e);RR.push(a);R2.push(b);let q=[e,r.f,r.g],w=dot(q,q);macro.push([w-1n,...q.map(v=>2n*v),w+1n]);break;}e*=2n;
}ok(E.length===j+1,"selected cyclic macro realization");}
for(let I of comb(macro.length,5))ok(det(I.map(i=>macro[i]))!==0n,"old simplicial GP");
let H=new Set;for(let i=1;i<macro.length;i++)for(let j=i+2;j<macro.length;j++)if(i%3!==j%3)H.add(key(i,j));
let F=facets4(macro);for(let f of F)ok(f.z.length===4&&edgeInside(H,f.z),"old macro H hitting");
let jetsTrials=0,gen=0;
for(;;){W=S.map(s=>[0n,s**3n*Q+BigInt(rnd()%2001)-1000n,s**4n*Q+BigInt(rnd()%2001)-1000n]);gen=0;jetsTrials++;let pass=true;
for(let r of lines){let P=S.map((s,i)=>[2n*Q*s,2n*W[i][1]-Q*r.f*s*s,2n*W[i][2]-Q*r.g*s*s]);for(let I of comb(N,3)){gen++;if(!cross(sub(P[I[1]],P[I[0]]),sub(P[I[2]],P[I[0]])).some(x=>x!==0n)){pass=false;break;}}if(!pass)break;for(let I of comb(N,4)){gen++;if(!det4(...I.map(i=>[...P[i],1n]))){pass=false;break;}}if(!pass)break;}
if(pass)break;ok(jetsTrials<100,"central generic retry");}
let V=[],targets=[],bases=[],outerGen=0,outerJetTrials=0;
for(let j=1;j<N;j++){let b=S[j],p=macro[j],r=lines[j-1],n1=[r.f,0n,1n,0n],n0=[-r.g,0n,0n,-1n],ell=0n,A=[],base=N+V.length;bases.push(base);
for(let t=0;t<=j;t++){if(t)ell-=2n*(S[t-1]+b);A.push(velocity(p,n1,n0,Z(t),ell));}
let ch=sub(p.slice(0,4),[p[4],0n,0n,0n]),w=[0n,(p[4]-p[0])*p[4],0n,0n].map((v,k)=>v-p[1]*ch[k]);ok(dot(w,p.slice(0,4))===0n&&dot(w,n1)===0n&&dot(w,n0)===0n&&w.some(v=>v!==0n),"outer planar normal");let ajet,gg;
for(;;){gg=0;outerJetTrials++;ajet=A.map(()=>{let c=BigInt(rnd()%2001)-1000n;return w.map(v=>c*v);});
let pass=true;for(let n of [w,w.map(v=>-v)]){let H=macro.flatMap((q,k)=>k===j?[]:[R(dot(n,q.slice(0,4))*p[4],p[4]*q[4]-dot(p.slice(0,4),q.slice(0,4)))]).reduce((a,b)=>cmp(a,b)>0?a:b);let P=A.map((z,k)=>{let h=2n*H.b*z.d*z.d,hh=h*dot(n,ajet[k])-H.a*dot(z.u,z.u);return [h,h*Z(k),h*(k?A.slice(0,k).reduce((v,_,l)=>v-2n*(S[l]+b),0n):0n),hh]});for(let I of comb(P.length,4)){gg++;if(det4(...I.map(k=>P[k]))===0n){pass=false;break;}}if(!pass)break;}
if(pass)break;}
outerGen+=gg;for(let k=0;k<A.length;k++)V.push({p,...A[k],a:ajet[k]});
for(let i=0;i<j;i++){let a=S[i],x=2n*(a+b),h=r.f*x-r.g,n=n1.map((v,k)=>x*v+n0[k]);ok(!H.has(key(0,j)),"macro H pair not chosen");
for(let k=0;k<N;k++){let d=dot(n,macro[k].slice(0,4))-h*macro[k][4];if(k===0||k===j)ok(!d,"old two-macro equality");else ok(d<0n,"strict old unique sector");}
let q=(s,t)=>2n*(x*W[t][1]-W[t][2])-Q*h*s*s,L=(S[j]-S[i]),delta=q(a,i)-q(b,j),val=t=>L*q(S[t],t)+delta*S[t];ok(val(i)===val(j),"central second-order pair tie");
for(let k=0;k<N;k++)if(k!==i&&k!==j){let z=S[k],v=(z-a)*(z-b);ok(v*(v-a*a)>0n,"strict unperturbed quartic margin");ok(val(k)<val(i),"perturbed strict local pair");}
let score=A.map(z=>RationalScore(n,z));for(let k=0;k<A.length;k++){let c=cmp(score[k],score[i]);if(k===i||k===i+1)ok(c===0,"outer tie");else ok(c<0,"outer strict support");}
let u=A[i],w=A[i+1],diff=u.u.map((v,k)=>w.u[k]*u.d-v*w.d),ch=sub(macro[j].slice(0,4),[macro[j][4],0n,0n,0n]),e=[0n,1n,0n,0n];ok([...comb(4,3)].some(I=>det3(I.map(k=>e[k]),I.map(k=>diff[k]),I.map(k=>ch[k]))!==0n),"three limiting difference directions independent");
targets.push({i,j,idx:[i,j,base+i,base+i+1]});}}
let bits=Math.max(...macro.flat().concat(V.flatMap(z=>z.u.concat(z.d,z.a)),S,W.flat()).map(v=>abs(v).toString(2).length)),D=1n<<Z(100+5*bits),rep=[];
for(let trial=0;trial<2;trial++){let scale=D*(trial?2n:1n),P=S.map((s,i)=>axisChart(0,1,[Q*scale*s,W[i][1],W[i][2]],2n*Q*scale*scale)).concat(V.map(z=>sphere(z.p,z.u.map((v,k)=>scale*v+z.d*z.a[k]),2n*scale*scale*z.d)));
for(let p of P)ok(dot(p.slice(0,4),p.slice(0,4))===p[4]**2n,"actual rational sphere");for(let t of targets){let n=hplane(...t.idx.map(k=>P[k]));ok(n.some(v=>v!==0n),"fine tetrahedron rank");let sg=0;for(let k=0;k<P.length;k++){let v=dot(n,P[k]);if(t.idx.includes(k))ok(!v,"contact");else{ok(v!==0n,"strict off contact");let s=sgn(v);if(!sg)sg=s;else ok(s===sg,"global support");}}}
rep.push({scale_bits:scale.toString(2).length,actual_fine_vertices:P.length,strict_two_macro_tetrahedra:targets.length});}
return{N,old_macro_vertices:macro.length,K:lines.length,central_complete_graph_edges:targets.length,outer_chain_total:V.length,old_macro_facets:F.length,H_edges:H.size,old_macro_trials:trials,central_generic_conditions:gen,outer_generic_conditions:outerGen,outer_jet_trials:outerJetTrials,jet_trials:jetsTrials,controls:rep};}
function RationalScore(n,z){return R(dot(n,z.u),z.d);}
for(let n of [5,6,7,8])console.log(JSON.stringify(bank(n)));console.log(JSON.stringify({assertions}));
