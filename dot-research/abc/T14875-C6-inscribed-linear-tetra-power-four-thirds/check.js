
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
function design(k){let W=k===2?[[O,Z],[neg(O),Z]]:[[O,Z],[F(-3,5),F(4,5)],[F(-3,5),F(-4,5)]];for(let j=3;j<k;j++)W.push(rot(F(j,k+1)));
 let eps=F(1,2),B,H,eSteps=0;
 for(;;eps=half(eps)){assert(++eSteps<2000,'eps');let D=Array.from({length:k},(_,i)=>rot(mul(F(i+1),eps)));H=D.map(x=>x[0]);if(H.some(h=>sgn(h)<=0))continue;
 B=[];let ok=true;for(let j=0;j<k;j++)for(let i=0;i<k;i++){let b=R(W[j],D[i]);if(W.some((w,l)=>l!==j&&!lt(dot2(b,w),H[i]))){ok=false;break}B.push({b,i,j})}if(ok&&B.length===k*k)break
 }
 let den=1n,ds,dsSteps=0;
 for(;;den*=2n){assert(++dsSteps<2000,'d');ds=H.map(h=>F(isqrt((2n*h[0]*den*den)/h[1]),den));if(ds.some(x=>sgn(x)<=0))continue;
  let good=true;for(let i=0;i<k;i++){let m=div(add(H[i],half(sq(ds[i]))),ds[i]);for(let j=0;j<k;j++)if(j!==i){let v=sum([neg(H[i]),neg(half(sq(ds[j]))),mul(m,ds[j])]);if(sgn(v)>=0)good=false}}
  if(good)break;
 }
 return {W,B,H,ds,eps,eSteps,dsSteps};
}
function bank(k,D,tau){let {W,B,ds}=D,[alpha,beta]=rot(half(sq(tau))),P=[],Fams=[],n=B.length;
 let U=ds.map(d=>rot(neg(half(mul(tau,d))))); // negative rotation relative to base
 for(let side=0;side<2;side++)for(let p=0;p<n;p++){
  let b=B[p].b;for(let i=0;i<k;i++){let v=R(b,U[i]);P.push(side===0?[...v,Z,Z]:[Z,Z,...v])}
  for(let j=0;j<k;j++){let v=b.map(x=>mul(alpha,x)),w=W[j].map(x=>mul(beta,x));P.push(side===0?[...v,...w]:[...w,...v])}
 }
 for(let p=0;p<n;p++)for(let q=0;q<n;q++)Fams.push([2*k*p+B[q].i,2*k*p+k+B[q].j,2*k*n+2*k*q+B[p].i,2*k*n+2*k*q+k+B[p].j]);
 return {P,Fams};
}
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
function run(k){let D=design(k),tau=F(1,2),tauSteps=0,b,check;
 for(;;tau=half(tau)){assert(++tauSteps<4000,'tau');b=bank(k,D,tau);check=supportSphere(b.P,b.Fams);if(check)break}
 let {P,Fams}=b,S=stereo(P),lower=supportCheck(lift(S),Fams);assert(lower,'Delaunay');for(let i=0;i<P.length;i++)assert(sphere(S[i]).every((x,j)=>sgn(sub(x,P[i][j]))===0),'stereo inverse');
 let pairs=linearCheck(Fams,P.length);assert(P.length===4*k*k*k&&Fams.length===k*k*k*k&&pairs===6*Fams.length,'density');
 return {control:{k,n:P.length,f:Fams.length,pairs,designScale:D.eps.map(String),eSteps:D.eSteps,dsSteps:D.dsSteps,ds:D.ds.map(x=>x.map(String)),tau:tau.map(String),tauSteps,...check,delaunay:lower},sphere:P.map(p=>p.map(x=>x.map(String))),sites:S.map(p=>p.map(x=>x.map(String))),tetra:Fams}
}

function censusDet(P,k){let H=P.map(p=>rowInt([O,...p])),count=[0,0,0],n=P.length;function rec(f,i){if(f.length===k){let d=detInt(f.map(j=>H[j]));count[d<0n?0:d>0n?2:1]++;return}for(let j=i;j<=n-(k-f.length);j++)rec(f.concat([j]),j+1)}rec([],0);return count}
function generic2(){let x=run(2),P=x.sites.map(v=>v.map(a=>F(a[0],a[1]))),S,Fams=x.tetra,eps=F(1,2),steps=0,lower,siteFour,liftFive;
 for(;;eps=half(eps)){assert(++steps<4000,'GP');S=P.map((p,i)=>p.map((v,j)=>add(v,mul(eps,F(BigInt(i+1)**BigInt(j+1))))));lower=supportCheck(lift(S),Fams);if(!lower)continue;siteFour=censusDet(S,4);if(siteFour[1])continue;liftFive=censusDet(lift(S),5);if(liftFive[1])continue;break}
 let P2=S.map(sphere),a=supportSphere(P2,Fams);assert(a);return {control:{n:S.length,epsilon:eps.map(String),steps,siteFour,liftFive,lower,sphere:a},sites:S.map(p=>p.map(x=>x.map(String))),sphere:P2.map(p=>p.map(x=>x.map(String))),tetra:Fams}
}

let arg=process.argv[2];
if(arg==='generic'){console.log(JSON.stringify(generic2()));}
else if(arg){console.log(JSON.stringify(run(Number(arg))));}
else {console.log(JSON.stringify({banks:[2,3,4].map(k=>run(k).control),generic:generic2().control},null,2));}
