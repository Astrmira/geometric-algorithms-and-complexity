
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

function mod(x,q){x%=q;return x<0?x+q:x}
function fieldEdges(q){let E=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){let h=mod(a*b+a*c+a*d+b*c+b*d+c*d,q);for(let y1=0;y1<q;y1++)for(let y2=0;y2<q;y2++)for(let y3=0;y3<q;y3++)E.push([a*q+y1,b*q+y2,c*q+y3,d*q+mod(h-y1-y2-y3,q)])}return E}
function fieldCheck(q){let k=q*q,n=4*k*k*k,E=fieldEdges(q),deg=new Int32Array(n),pairs=new Set();function labels(e){return e.map((_,i)=>i*k*k*k+e.filter((_,j)=>i!==j).reduce((x,y)=>x*k+y,0))}
 assert(E.length===q**7);for(let e of E){let f=labels(e);for(let i=0;i<4;i++){deg[f[i]]++;for(let j=i+1;j<4;j++){let x=f[i]*n+f[j];assert(!pairs.has(x),'nonlinear');pairs.add(x)}}}assert(deg.every(x=>x===q),'degree');
 let fibers=0,commonNeighborTests=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let [c,d]=[0,1,2,3].filter(x=>x!==a&&x!==b),M=Array.from({length:k*k},()=>Array.from({length:k},()=>[]));for(let e of E)M[e[c]*k+e[d]][e[a]].push(e[b]);for(let F of M){fibers++;let used=new Set();for(let S of F){assert(S.length===q&&new Set(S).size===q);S.sort((x,y)=>x-y);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let p=S[i]*k+S[j];assert(!used.has(p),'rectangle');used.add(p);commonNeighborTests++}}}}
 // Find explicit 6-cycle via one two-axis fiber, or q=2 three-axis cycle.
 let cycle;if(q===2){let x=[0,0,0,0],y=[0,0,0,0];cycle=[x.map((a,i)=>a*q+y[i])];for(let a of [0,1,2,0,1,2]){x[a]^=1;let H=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)H+=x[i]*x[j];y[a]=mod(H-y.reduce((s,v,i)=>s+(i===a?0:v),0),q);if(cycle.length<6)cycle.push(x.map((a,i)=>a*q+y[i]))}}
 else{let es=E.filter(e=>e[2]===0&&e[3]===0),l=Array.from({length:k},()=>[]),r=Array.from({length:k},()=>[]);for(let e of es){l[e[0]].push(e[1]);r[e[1]].push(e[0])}done:for(let a=0;a<k;a++)for(let b of l[a])for(let c of r[b])if(c!==a)for(let d of l[c])if(d!==b)for(let e of r[d])if(e!==a&&e!==c)for(let f of l[e])if(f!==b&&f!==d&&l[a].includes(f)){cycle=[[a,b,0,0],[c,b,0,0],[c,d,0,0],[e,d,0,0],[e,f,0,0],[a,f,0,0]];break done}}
 assert(cycle&&cycle.length===6&&new Set(cycle.map(e=>e.join(','))).size===6);let lookup=new Set(E.map(e=>e.join(','))),shared=new Set();for(let i=0;i<6;i++){let a=cycle[i],b=cycle[(i+1)%6];assert(lookup.has(a.join(','))&&lookup.has(b.join(',')));let x=a.map((v,j)=>v===b[j]?-1:j).filter(j=>j>=0);assert(x.length===1);let v=labels(a)[x[0]];assert(!shared.has(v));shared.add(v)}
 return {q,k,n,edges:E.length,degree:q,pairs:pairs.size,fibers,commonNeighborTests,cycle};
}
function physical(q){let k=q*q,D=design(k),tau=F(1,2),steps=0,B,Fams,check,E=fieldEdges(q),r=k*k;
 for(;;tau=half(tau)){assert(++steps<4000);B=bank(k,D,tau);Fams=E.map(([a,b,c,d])=>B.Fams[(b*k+a)*r+d*k+c]);check=supportSphere(B.P,Fams);if(check)break}
 let pairs=linearCheck(Fams,B.P.length),S=stereo(B.P);
 // Full Delaunay determinants only for q=2; q>=3 uses exact sphere covectors + analytic projective bridge and exact selected projected determinants.
 let lower;if(q===2){lower=supportCheck(lift(S),Fams);assert(lower)}else{let H=S.map(p=>rowInt([O,...p]));let signs=[0,0];for(let f of Fams){let z=detInt(f.map(i=>H[i]));assert(z!==0n);signs[z>0n?1:0]++}lower={projectionOrientations:signs}}
 return {q,k,n:B.P.length,edges:Fams.length,pairs,tau:tau.map(String),steps,...check,lower};
}

let arg=process.argv[2];
if(arg){console.log(JSON.stringify(physical(Number(arg)),null,2));}
else {console.log(JSON.stringify({combinatorial:[2,3,5].map(fieldCheck),physical:[physical(2),physical(3)]},null,2));}
