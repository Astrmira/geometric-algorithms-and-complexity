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
return{N,old_macro_vertices:macro.length,all_pair_count:P.length,strict_convex_projected_vertices:lines.length,generic_macro_trials:macroTrials,old_affine_independence_checks:affChecks,jet_generic_trials:jetTrials,lift_generic_conditions:gen,old_projected_order_checks:projChecks,old_rank3_order_checks:ori4Checks,old_lift_rank4_order_checks:ori5Checks,old_macro_facets:old.length,old_H_edges:H.length,old_H_chromatic_upper:3,max_old_e_bits:Math.max(...oldE.map(e=>e.toString(2).length)),scales:totals};}
for(let N of [4,5,6])console.log(JSON.stringify(bank(N)));console.log(JSON.stringify({assertions}));
