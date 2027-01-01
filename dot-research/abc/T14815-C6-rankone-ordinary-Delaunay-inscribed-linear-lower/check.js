
const assert=(x,m='assert')=>{if(!x)throw Error(m)};
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const Z=F(0),O=F(1),neg=a=>[-a[0],a[1]],add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]>0n?1:a[0]<0n?-1:0,lt=(a,b)=>sgn(sub(a,b))<0,half=a=>div(a,F(2)),sq=a=>mul(a,a),cube=a=>mul(a,sq(a)),sum=a=>a.reduce(add,Z),prod=a=>a.reduce(mul,O);
function detInt(M){let a=M.map(r=>r.slice()),n=a.length,p=1n,s=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&a[r][k]===0n)r++;if(r===n)return 0n;if(r!==k){[a[r],a[k]]=[a[k],a[r]];s=-s}let q=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let x=a[i][j]*q-a[i][k]*a[k][j];assert(x%p===0n,'bareiss');a[i][j]=x/p}a[i][k]=0n}p=q}return s*a[n-1][n-1]}
function rowInt(a){let d=1n;for(const x of a)d=d/gcd(d,x[1])*x[1];return a.map(x=>x[0]*(d/x[1]))}
function ds(M){let x=detInt(M.map(rowInt));return x>0n?1:x<0n?-1:0}
function moment(t){return [t,sq(t),cube(t),sq(sq(t))]}
function subV(a,b){return a.map((x,i)=>sub(x,b[i]))}
function plusV(a,b){return a.map((x,i)=>add(x,b[i]))}
function timesV(a,s){return a.map(x=>mul(x,s))}
function slopes(P){let S=[];for(let i=1;i<P.length;i++){assert(lt(P[i-1][0],P[i][0]),'x order');S.push(div(sub(P[i][1],P[i-1][1]),sub(P[i][0],P[i-1][0])))}for(let i=1;i<S.length;i++)assert(lt(S[i-1],S[i]),'chain');return S}
function thetas(P){let s=slopes(P);if(!s.length)return {s,theta:[Z]};return {s,theta:[sub(s[0],O),...s.slice(1).map((x,i)=>half(add(x,s[i]))),add(s[s.length-1],O)]}}
function supportCheck(P,Fam){let hom=P.map(p=>rowInt([O,...p])),count=0,os=[0,0];for(let f of Fam){let r=f.map(i=>hom[i]),a=detInt(r.map(x=>x.slice(0,4)));if(a===0n)return null;let sg=a>0n?1:-1;os[sg===1?1:0]++;let set=new Set(f);for(let j=0;j<P.length;j++){if(set.has(j))continue;let d=detInt(r.concat([hom[j]]));if(d===0n||(d>0n?1:-1)!==sg)return null;count++}}return {margins:count,projectionOrientations:os}}
function linearCheck(Fam,n){let pairs=new Set();for(let f of Fam){assert(f.length===4&&new Set(f).size===4&&f.every(x=>x>=0&&x<n));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let k=f[i]*n+f[j];assert(f[i]<f[j],'sorted');assert(!pairs.has(k),'not linear');pairs.add(k)}}return pairs.size}

function V(t){return [t,cube(t),sq(sq(t)),sq(t)]}
function faceN(roots){let e1=sum(roots),e2=Z,e3=Z;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){e2=add(e2,mul(roots[a],roots[b]));for(let c=b+1;c<4;c++)e3=add(e3,prod([roots[a],roots[b],roots[c]]))}return [e1,e2,e3]}
function Pcoef(T,others){return prod(others.map(t=>sub(t,T)))}
function portVal(g,k,B,E,eta,p){let a=g.co[k];return sum([mul(sub(a.P,g.Pref),p[0]),mul(sub(mul(a.e1,B),E),p[1]),neg(mul(eta,p[2]))])}
function portOK2(P,g,B,E,eta){for(let k=0;k<P.length;k++){let v=portVal(g,k,B,E,eta,P[k]);for(let j=0;j<P.length;j++)if(j!==k&&!lt(portVal(g,k,B,E,eta,P[j]),v))return false}return true}
function implant(T,Pref,B,E,eta,rho,p){let [u,v,z,w]=p;assert(sgn(sub(w,sq(u)))===0);let x=add(T,mul(rho,u)),y=add(cube(T),mul(rho,add(mul(mul(F(3),sq(T)),u),mul(B,v)))),zz=add(sq(sq(T)),mul(rho,sum([mul(add(mul(F(4),cube(T)),Pref),u),mul(E,v),mul(eta,z)])));return [x,y,zz,sq(x)]}
function next(P,Fam){let r=P.length,{s,theta}=thetas(P),eps=F(1,2),macro,gL,gR,B,E,eSteps=0;
 for(;;eps=half(eps)){
  eSteps++;assert(eSteps<2000,'eps');
  let h=sq(eps),A=theta.map(x=>add(O,mul(eps,x))),L=A.map(x=>add(x,h)),R=A.map(x=>add(x,O)),D=R.map(x=>add(x,h));
  macro=A.flatMap((t,p)=>[t,L[p]]).concat(R.flatMap((t,q)=>[t,D[q]]));
  if(sgn(macro[0])<=0||macro.some((x,i)=>i&&!lt(macro[i-1],x)))continue;
  E=mul(F(2),mul(h,eps)); B=mul(E,eps);
  gL=A.map((T,p)=>({T,Pref:Pcoef(T,[L[p],F(2),add(F(2),h)]),co:R.map((x,q)=>({P:Pcoef(T,[L[p],x,D[q]]),e1:sum([T,L[p],x,D[q]])}))}));
  gR=D.map((T,q)=>({T,Pref:Pcoef(T,[O,add(O,h),R[q]]),co:A.map((x,p)=>({P:Pcoef(T,[x,L[p],R[q]]),e1:sum([x,L[p],R[q],T])}))}));
  if(gL.concat(gR).some(g=>g.co.some(a=>sgn(sub(E,mul(a.e1,B)))<=0)))continue;
  if(gL.concat(gR).some(g=>{let i=macro.findIndex(T=>sgn(sub(T,g.T))===0),v=V(g.T);return s.some(x=>{let p=add(mul(F(3),sq(g.T)),mul(B,x));return (i>0&&!lt(div(sub(v[1],cube(macro[i-1])),sub(g.T,macro[i-1])),p))||(i+1<macro.length&&!lt(p,div(sub(cube(macro[i+1]),v[1]),sub(macro[i+1],g.T))))})}))continue;
  if(!gL.concat(gR).every(g=>portOK2(P,g,B,E,Z)))continue;
  break;
 }
 let all=gL.concat(gR),eta=O,etaSteps=0;
 while(!all.every(g=>portOK2(P,g,B,E,eta))){eta=half(eta);assert(++etaSteps<4000,'eta')}
 let rho=O,rhoSteps=0,Q,G,check;
 for(;;rho=half(rho)){
   assert(++rhoSteps<4000,'rho');Q=[];G=[];
   let left=[],right=[];
   for(let p=0;p<r;p++){let g=gL[p],off=Q.length;left.push({off,anchor:off+r});for(let x of P)Q.push(implant(g.T,g.Pref,B,E,eta,rho,x));for(let f of Fam)G.push(f.map(j=>off+j));Q.push(V(macro[2*p+1]))}
   for(let q=0;q<r;q++){let g=gR[q],anchor=Q.length,off=anchor+1;Q.push(V(macro[2*r+2*q]));right.push({off,anchor});for(let x of P)Q.push(implant(g.T,g.Pref,B,E,eta,rho,x));for(let f of Fam)G.push(f.map(j=>off+j))}
   for(let p=0;p<r;p++)for(let q=0;q<r;q++)G.push([left[p].off+q,left[p].anchor,right[q].anchor,right[q].off+p]);
   try{slopes(Q)}catch(e){continue}
   check=supportCheck(Q,G);if(check)break;
 }
 assert(Q.length===2*r*(r+1));assert(G.length===r*r+2*r*Fam.length);
 let pairs=linearCheck(G,Q.length);
 return {P:Q,Fam:G,control:{n:Q.length,f:G.length,pairs,eSteps,etaSteps,rhoSteps,eps:eps.map(String),B:B.map(String),E:E.map(String),eta:eta.map(String),rho:rho.map(String),...check}};
}
function sphereLift(p){let h=sum(p.map(sq)),d=add(O,h);return [...p.map(x=>div(mul(F(2),x),d)),div(sub(h,O),d)]}
function run(){let P=[1,2,3,4].map(t=>V(F(t))),Fam=[[0,1,2,3]],out=next(P,Fam),mu=O,muSteps=0,D,s,check,torus;
 for(;;mu=half(mu)){
   assert(++muSteps<4000,'mu');
   D=out.P.map(x=>[x[0],mul(mu,x[1]),mul(mu,x[2])]);
   s=D.map(x=>[...x,sum(x.map(sq))]);
   check=supportCheck(s,out.Fam);if(check)break;
 }
 let sphere=D.map(sphereLift),H=s.map(p=>rowInt([O,...p])),J=sphere.map(p=>rowInt([O,...p]));
 let markedSphereChecks=0;for(let i=0;i<sphere.length;i++)assert(sgn(sub(sum(sphere[i].map(sq)),O))===0,'sphere');
 for(let f of out.Fam){let sg=0;for(let k=0;k<s.length;k++){if(f.includes(k))continue;let r=f.concat([k]),a=detInt(r.map(i=>H[i])),b=detInt(r.map(i=>J[i]));assert(a!==0n&&b!==0n);if(!sg)sg=b>0n?1:-1;assert((b>0n?1:-1)===sg,'not facet');assert((a>0n)===(b>0n),'projective sign');markedSphereChecks++}}
 return {control:{...out.control,muSteps,mu:mu.map(String),trueDelaunay:check,markedSphereChecks},rank1:out.P.map(v=>v.map(a=>a.map(String))),sites:D.map(v=>v.map(a=>a.map(String))),sphere:sphere.map(v=>v.map(a=>a.map(String))),tetra:out.Fam}
}

function audit(y){let P=y.rank1.map(v=>v.map(a=>F(a[0],a[1]))),D=y.sites.map(v=>v.map(a=>F(a[0],a[1]))),S=y.sphere.map(v=>v.map(a=>F(a[0],a[1]))),L=D.map(p=>[...p,sum(p.map(sq))]),H=P.map(p=>rowInt([O,...p])),HL=L.map(p=>rowInt([O,...p])),HS=S.map(p=>rowInt([O,...p])),H3=D.map(p=>rowInt([O,...p])),n=P.length;
 function census(k,H,M=null,J=null){let count=[0,0,0],example=[null,null,null],other=M?[0,0,0]:null,changes=0;function rec(f,i){if(f.length===k){let x=detInt(f.map(j=>H[j])),s=x<0n?0:x>0n?2:1;count[s]++;if(!example[s])example[s]=f.slice();if(M){let z=detInt(f.map(j=>M[j])),ss=z<0n?0:z>0n?2:1;other[ss]++;if(s!==ss)changes++;if(J){let q=detInt(f.map(j=>J[j])),s3=q<0n?0:q>0n?2:1;assert(s3===ss,'sphere signs')}}return}for(let j=i;j<=n-(k-f.length);j++)rec(f.concat([j]),j+1)}rec([],0);return {count,example,other,changes}}
return {projectedFour:census(4,H3),rank1AndDelaunayFive:census(5,H,HL,HS)}
}
let y=run();y.audit=audit(y);console.log(JSON.stringify(y));
