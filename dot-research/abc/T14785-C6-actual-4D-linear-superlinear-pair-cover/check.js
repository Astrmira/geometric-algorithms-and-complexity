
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
function lambda(T,X,Y,H,side){let g=add(div(O,sub(X,T)),div(O,sub(Y,T)));if(side==='R')g=neg(g);let q=div(O,add(div(O,H),g));return side==='L'?q:neg(q)}
function polyCoef(T,others){let d=others.map(x=>sub(x,T));return [prod(d),neg(add(add(mul(d[0],d[1]),mul(d[0],d[2])),mul(d[1],d[2]))),sum(d),F(-1)]}
function M(T,c,b,eta,delta,p){let [u,v,z,w]=p, U=add(mul(c,u),mul(b,v)),Zz=mul(eta,z),W=mul(delta,w);return [u,add(mul(mul(F(2),T),u),U),sum([mul(mul(F(3),sq(T)),u),mul(mul(F(3),T),U),Zz]),sum([mul(mul(F(4),cube(T)),u),mul(mul(F(6),sq(T)),U),mul(mul(F(4),T),Zz),W])]}
function vals(a,c,b,eta,delta,p){return sum([mul(a[0],p[0]),mul(a[1],add(mul(c,p[0]),mul(b,p[1]))),mul(a[2],mul(eta,p[2])),neg(mul(delta,p[3]))])}
function portOK(P,g,b,eta,delta){for(let k=0;k<P.length;k++){let v=vals(g.co[k],g.c,b,eta,delta,P[k]);for(let j=0;j<P.length;j++)if(j!==k&&!lt(vals(g.co[k],g.c,b,eta,delta,P[j]),v))return false}return true}
function localOutOK(P,Fam,g,b,eta,delta,macro){let Q=P.map(p=>M(g.T,g.c,b,eta,delta,p)),v=moment(g.T);for(let f of Fam){let D=f.slice(1).map(j=>subV(Q[j],Q[f[0]]));let ori=ds(D.map(x=>x.slice(0,3)));assert(ori!==0,'local projection singular');for(let T of macro){if(sgn(sub(T,g.T))===0)continue;let s=ds(D.concat([subV(moment(T),v)]));if(s!==ori)return false}}return true}
function supportCheck(P,Fam){let hom=P.map(p=>rowInt([O,...p])),count=0,os=[0,0];for(let f of Fam){let r=f.map(i=>hom[i]),a=detInt(r.map(x=>x.slice(0,4)));if(a===0n)return null;let sg=a>0n?1:-1;os[sg===1?1:0]++;let set=new Set(f);for(let j=0;j<P.length;j++){if(set.has(j))continue;let d=detInt(r.concat([hom[j]]));if(d===0n||(d>0n?1:-1)!==sg)return null;count++}}return {margins:count,projectionOrientations:os}}
function linearCheck(Fam,n){let pairs=new Set();for(let f of Fam){assert(f.length===4&&new Set(f).size===4&&f.every(x=>x>=0&&x<n));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let k=f[i]*n+f[j];assert(f[i]<f[j],'sorted');assert(!pairs.has(k),'not linear');pairs.add(k)}}return pairs.size}
function next(P,Fam){let r=P.length,{s,theta}=thetas(P),eps=F(1,2),macro,gL,gR,b,eSteps=0;
 for(;;eps=half(eps)){
  eSteps++;assert(eSteps<2000,'eps');
  let h=sq(eps),A=theta.map(x=>mul(eps,x)),L=A.map(x=>add(x,h)),R=A.map(x=>add(x,O)),D=R.map(x=>add(x,h));
  macro=A.flatMap((t,p)=>[t,L[p]]).concat(R.flatMap((t,q)=>[t,D[q]]));
  if(macro.some((x,i)=>i&&!lt(macro[i-1],x)))continue;
  b=mul(F(2),mul(sq(h),eps));
  gL=A.map((T,p)=>({T,c:lambda(T,O,add(O,h),h,'L'),co:R.map((x,q)=>polyCoef(T,[L[p],x,D[q]]))}));
  gR=D.map((T,q)=>({T,c:lambda(T,Z,h,h,'R'),co:A.map((x,p)=>polyCoef(T,[x,L[p],R[q]]))}));
  if(gL.some(g=>s.some(x=>!lt(Z,add(g.c,mul(b,x)))||!lt(add(g.c,mul(b,x)),h))))continue;
  if(gR.some(g=>s.some(x=>!lt(neg(h),add(g.c,mul(b,x)))||!lt(add(g.c,mul(b,x)),Z))))continue;
  if(!gL.concat(gR).every(g=>portOK(P,g,b,Z,Z)))continue;
  break;
 }
 let all=gL.concat(gR),eta=O,etaSteps=0;
 while(!all.every(g=>portOK(P,g,b,eta,Z))){eta=half(eta);assert(++etaSteps<4000,'eta')}
 let delta=O,deltaSteps=0;
 while(!all.every(g=>portOK(P,g,b,eta,delta)&&localOutOK(P,Fam,g,b,eta,delta,macro))){delta=half(delta);assert(++deltaSteps<4000,'delta')}
 let rho=O,rhoSteps=0,Q,G,check;
 for(;;rho=half(rho)){
   assert(++rhoSteps<4000,'rho');Q=[];G=[];
   let left=[],right=[];
   for(let p=0;p<r;p++){let g=gL[p],off=Q.length,V=moment(g.T);left.push({off,anchor:off+r});for(let x of P)Q.push(plusV(V,timesV(M(g.T,g.c,b,eta,delta,x),rho)));for(let f of Fam)G.push(f.map(j=>off+j));Q.push(moment(macro[2*p+1]))}
   for(let q=0;q<r;q++){let g=gR[q],anchor=Q.length,off=anchor+1,V=moment(g.T);Q.push(moment(macro[2*r+2*q]));right.push({off,anchor});for(let x of P)Q.push(plusV(V,timesV(M(g.T,g.c,b,eta,delta,x),rho)));for(let f of Fam)G.push(f.map(j=>off+j))}
   for(let p=0;p<r;p++)for(let q=0;q<r;q++)G.push([left[p].off+q,left[p].anchor,right[q].anchor,right[q].off+p]);
   try{slopes(Q)}catch(e){continue}
   check=supportCheck(Q,G);if(check)break;
 }
 assert(Q.length===2*r*(r+1));assert(G.length===r*r+2*r*Fam.length);
 let pairs=linearCheck(G,Q.length);
 return {P:Q,Fam:G,control:{n:Q.length,f:G.length,pairs,eSteps,etaSteps,deltaSteps,rhoSteps,eps:eps.map(String),b:b.map(String),eta:eta.map(String),delta:delta.map(String),rho:rho.map(String),...check}};
}
function run(){let P=[0,1,2,3].map(t=>moment(F(t))),Fam=[[0,1,2,3]],out=next(P,Fam);return {control:out.control,points:out.P.map(v=>v.map(a=>a.map(String))),tetra:out.Fam}}

function audit(y){let P=y.points.map(v=>v.map(a=>F(a[0],a[1]))),H=P.map(p=>rowInt([O,...p])),H3=P.map(p=>rowInt([O,...p.slice(0,3)])),n=P.length;
 function census(k,H){let count=[0,0,0],example=[null,null,null];function rec(f,i){if(f.length===k){let x=detInt(f.map(j=>H[j])),s=x<0n?0:x>0n?2:1;count[s]++;if(!example[s])example[s]=f.slice();return}for(let j=i;j<=n-(k-f.length);j++)rec(f.concat([j]),j+1)}rec([],0);return {count,example}}
 return {projectedFourDeterminants:census(4,H3),fullFiveDeterminants:census(5,H)};
}
let result=run();result.audit=audit(result);console.log(JSON.stringify(result,null,2));
