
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

function rot(t){return [div(sub(O,sq(t)),add(O,sq(t))),div(mul(F(2),t),add(O,sq(t)))]}
function R(a,b){return [sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
function dot2(a,b){return add(mul(a[0],b[0]),mul(a[1],b[1]))}
function isqrt(n){assert(n>=0n);if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2)),b=(a+n/a)>>1n;while(b<a){a=b;b=(a+n/a)>>1n}return a}
function supportSphere(P,Fams,checkPole=true){let H=P.map(p=>rowInt([O,...p])),count=0,pole=0,coeff=[];
 for(let i=0;i<P.length;i++)assert(sgn(sub(sum(P[i].map(sq)),O))===0,'sphere norm');
 for(let f of Fams){let r=f.map(i=>H[i]),a=Array.from({length:5},(_,j)=>(j%2?-1n:1n)*detInt(r.map(x=>x.filter((_,k)=>j!==k))));if(a[0]===0n)return null;if(a[0]>0n)a=a.map(x=>-x);
  if(checkPole){if(a[0]+a[1]>=0n)return null;pole++}
  let s=new Set(f);for(let j=0;j<P.length;j++)if(!s.has(j)){let v=H[j].reduce((x,h,k)=>x+a[k]*h,0n);if(v>=0n)return null;count++}
 }
 return {outsiderCount:count,poleCount:pole}
}
function stereo(P){return P.map(p=>p.slice(1).map(x=>div(x,sub(O,p[0]))))}
function sphere(s){let h=sum(s.map(sq)),d=add(O,h);return [div(sub(h,O),d),...s.map(x=>div(mul(F(2),x),d))]}
function lift(S){return S.map(p=>[...p,sum(p.map(sq))])}

function chordOK(d,H,a,b){let A=d[a],B=d[b],L=H[a],R=H[b];for(let t=0;t<d.length;t++)if(t!==a&&t!==b){let q=add(L,mul(div(sub(d[t],A),sub(B,A)),sub(R,L)));if(!lt(H[t],q))return false}return true}
function recipDesign(k){let d=Array.from({length:k},(_,i)=>F(1,100n**BigInt(k-1-i))),codes=[];for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)codes.push({a,b});let ss,D=1n,dsSteps=0;
 for(;;D*=2n){assert(++dsSteps<3000,'s approx');ss=codes.map(({a,b})=>{let x=mul(F(3,2),mul(d[a],d[b])),u=F(isqrt((x[0]*D*D)/x[1]),D);return add(d[b],u)});let ok=true;for(let i=0;i<codes.length;i++){let {a,b}=codes[i],s=ss[i],H=d.map(x=>neg(mul(sq(x),sq(sub(x,s)))));if(!chordOK(d,H,a,b)){ok=false;break}}if(ok&&new Set(ss.map(x=>x.join('/'))).size===ss.length)break;
 }
 let eps=O,z,B,epsSteps=0;
 for(;;eps=half(eps)){assert(++epsSteps<3000,'eps');z=d.map(x=>[sub(half(sq(x)),div(mul(sq(eps),sq(sq(x))),F(4))),half(mul(eps,cube(x)))]);B=ss.map(s=>rot(half(mul(eps,s))));if(codes.every(({a,b},i)=>chordOK(d,d.map((x,j)=>sub(dot2(B[i],z[j]),half(sq(x)))),a,b)))break;}
 return {d,z,codes,B,ss,eps,dsSteps,epsSteps}
}
function paletteBank(k,D,tau){let {d,z,codes,B}=D,r=codes.length,P=[],Fam=[];
 for(let side=0;side<2;side++)for(let p=0;p<r;p++)for(let i=0;i<k;i++){
  let U=R(B[p],rot(half(mul(tau,d[i])))),h=div(mul(sq(sq(tau)),sum(z[i].map(sq))),F(4)),den=add(O,h),alpha=div(sub(O,h),den),w=z[i].map(x=>div(mul(sq(tau),x),den)),u=U.map(x=>mul(alpha,x));
  P.push(side===0?[...u,...w]:[...w,...u])
 }
 for(let p=0;p<r;p++)for(let q=0;q<r;q++)Fam.push([k*p+codes[q].a,k*p+codes[q].b,k*r+k*q+codes[p].a,k*r+k*q+codes[p].b]);
 return {P,Fam}
}
function run(k){let D=recipDesign(k),tau=O,steps=0,B,check;
 for(;;tau=half(tau)){assert(++steps<4000,'tau');B=paletteBank(k,D,tau);check=supportSphere(B.P,B.Fam);if(check)break;}
 let P=B.P,Fam=B.Fam,S=stereo(P),lower=supportCheck(lift(S),Fam);assert(lower,'Delaunay');for(let i=0;i<P.length;i++)assert(sphere(S[i]).every((x,j)=>sgn(sub(x,P[i][j]))===0),'stereo');
 let pairs=linearCheck(Fam,P.length),r=k*(k-1)/2;assert(P.length===2*r*k&&Fam.length===r*r&&pairs===6*Fam.length);
 return {control:{k,n:P.length,f:Fam.length,pairs,epsilon:D.eps.map(String),epsSteps:D.epsSteps,sApproxSteps:D.dsSteps,tau:tau.map(String),steps,...check,delaunay:lower},palette:{d:D.d.map(x=>x.map(String)),z:D.z.map(v=>v.map(x=>x.map(String))),b:D.B.map(v=>v.map(x=>x.map(String))),s:D.ss.map(x=>x.map(String)),codes:D.codes},sphere:P.map(p=>p.map(x=>x.map(String))),sites:S.map(p=>p.map(x=>x.map(String))),tetra:Fam}
}

let arg=process.argv[2];
if(arg){console.log(JSON.stringify(run(Number(arg))));}
else {console.log(JSON.stringify([3,4,5].map(k=>run(k).control),null,2));}
