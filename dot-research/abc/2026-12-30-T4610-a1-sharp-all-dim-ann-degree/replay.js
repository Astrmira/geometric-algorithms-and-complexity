const result=(()=>{'use strict';let stats={asserts:0,lorentzCalls:0,lorentzSubsets:0,lorentzPositive:0,faceInteriors:0,supportRows:0,pairControls:0,pairDistinct:0,badQueries:0,projectionCalls:0,projectionSubsets:0,midpointCerts:0,radialControls:0,allQueryBanks:0,physicalCandidates:0,selectedEdges:0,activeSubsets:0,centerTests:0,projectionTests:0,feasibleProjections:0,ballSeparations:0};function assert(x,msg){stats.asserts++;if(!x)throw Error(msg)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,i)=>x-b[i]),range=n=>Array.from({length:n},(_,i)=>i);
function det(M){let A=M.map(v=>v.slice()),n=A.length,s=1n,p=1n;if(n===0)return 1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let q=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*q-A[j][i]*A[i][k])/p;for(let j=i+1;j<n;j++)A[j][i]=0n;p=q;}return s*A[n-1][n-1]}
function choose(n,k){let out=[];function f(a,i){if(a.length===k){out.push(a);return}for(let j=i;j<=n-k+a.length;j++)f([...a,j],j+1)}f([],0);return out}
let seed=758391;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function feasible(N,D,V){return V.every(v=>2n*dot(v,N)<=norm(v)*D)}
function verify(U,S,a,b){let V=S.map(i=>U[i]),d=U[0].length,act=[];for(let k=1;k<=Math.min(d,V.length);k++)for(let I of choose(V.length,k)){let A=I.map(i=>V[i]),G=A.map(x=>A.map(y=>dot(x,y))),D=det(G);if(D!==0n){assert(D>0n,'gram positive');act.push({A,G,D});stats.activeSubsets++}}
for(let u of U){assert(!feasible(u.map(x=>b*x),a,V),'bad ball center infeasible');stats.centerTests++;let count=0;for(let {A,G,D} of act){let B=A.map(v=>a*norm(v)-2n*b*dot(v,u)),T=range(A.length).map(j=>det(G.map((v,k)=>v.map((x,l)=>l===j?B[k]:x))));let N=u.map((x,j)=>2n*b*D*x+A.reduce((s,v,k)=>s+T[k]*v[j],0n)),Q=2n*a*D;stats.projectionTests++;if(feasible(N,Q,V)){count++;stats.feasibleProjections++;let v=N.map((x,j)=>a*x-b*Q*u[j]);assert(norm(v)>=b*(b-a)*norm(u)*Q*Q,'all real queries Apollonius ball separation');stats.ballSeparations++}}
assert(count>0,'projection candidate exists')}}

function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function add(a,b){return a.map((x,i)=>x+b[i])}const mul=(v,k)=>v.map(x=>x*k),neg=v=>mul(v,-1n),zero=d=>Array(d).fill(0n);
function rat(N,D){if(D<0n){N=neg(N);D=-D}let g=N.reduce((a,b)=>gcd(a,b),D);return {N:N.map(x=>x/g),D:D/g}}
function unit(s,D,k,sign=1n){let L=norm(s),v=s.map(x=>2n*D*x);v.splice(k,0,sign*(D*D-L));return rat(v,D*D+L)}
function refl(z,p){let B=dot(z.N,p);return p.map((x,i)=>2n*B*z.N[i]-z.D*z.D*x)}
function solve(M,B){let D=det(M);if(!D)return null;let N=range(M.length).map(j=>det(M.map((v,i)=>v.map((x,k)=>k===j?B[i]:x))));if(D<0n){D=-D;N=neg(N)}return {N,D}}
function lor(W,z){stats.lorentzCalls++;assert(norm(z.N)===z.D*z.D,'rational true unit z');let d=z.N.length;for(let k=1;k<=Math.min(d,W.length);k++)for(let I of choose(W.length,k)){stats.lorentzSubsets++;let O=W[I[0]],V=I.slice(1).map(i=>sub(W[i],O)),A=V.map(v=>V.map(w=>dot(v,refl(z,w)))),B=V.map(v=>-dot(v,refl(z,O))),S=k===1?{N:[],D:1n}:solve(A,B);if(!S||S.N.some(x=>x<0n)||S.N.reduce((a,b)=>a+b,0n)>S.D)continue;let p=rat(O.map((x,j)=>S.D*x+V.reduce((a,v,i)=>a+v[j]*S.N[i],0n)),S.D),g=refl(z,p.N);if(dot(z.N,p.N)<=0n||dot(g,p.N)<=0n)continue;if(W.some(w=>dot(g,sub(mul(w,p.D),p.N))>0n))continue;assert(norm(g)===z.D**4n*norm(p.N),'orthogonal reflection exact radial unit norm');assert(add(mul(p.N,z.D*z.D),g).every((x,j)=>x===2n*dot(z.N,p.N)*z.N[j]),'exact midpoint along z');stats.supportRows+=W.length;stats.lorentzPositive++;if(k>1&&S.N.every(x=>x>0n)&&S.N.reduce((a,b)=>a+b,0n)<S.D)stats.faceInteriors++;return {...p,g,z,I}}throw Error('no positive Lorentz support found')}
function project(W,e,bn,bd){stats.projectionCalls++;let T=mul(e.N,bd),C=2n*bn*e.D;for(let k=1;k<=Math.min(e.N.length+1,W.length);k++)for(let I of choose(W.length,k)){stats.projectionSubsets++;let O=W[I[0]],V=I.slice(1).map(i=>sub(W[i],O)),M=V.map(v=>V.map(w=>dot(v,w))),B=V.map(v=>dot(v,sub(T,mul(O,C)))),S=k===1?{N:[],D:1n}:solve(M,B);if(!S)continue;let D=S.D*C;if(S.N.some(x=>x<0n)||S.N.reduce((a,b)=>a+b,0n)>D)continue;
let p=rat(O.map((x,j)=>D*x+V.reduce((a,v,i)=>a+v[j]*S.N[i],0n)),D),g=sub(mul(T,p.D),mul(p.N,C));if(W.some(w=>dot(g,sub(mul(w,p.D),p.N))>0n))continue;stats.supportRows+=W.length;return {...p,g,I}}throw Error('Euclidean projection failed')}
const Q=10n**25n;function unitIntervals(v){let D=norm(v);assert(D>0n,'normalize nonzero');return v.map(x=>{let k=sqrt(x*x*Q*Q/D);let exact=k*k*D===x*x*Q*Q;return x<0n?[-k-(exact?0n:1n),-k]:[k,k+(exact?0n:1n)]})}
function closeMid(p,g,z,dd){let U=unitIntervals(p),N=unitIntervals(g),I=U.map((u,i)=>[u[0]+N[i][0],u[1]+N[i][1]]),L=I.reduce((a,v,i)=>a+z.N[i]*(z.N[i]>=0n?v[0]:v[1]),0n),B=I.reduce((a,v)=>a+(abs(v[0])>abs(v[1])?v[0]*v[0]:v[1]*v[1]),0n);let D=32n*dd*dd;assert(L>0n&&L*L*D*D>=z.D*z.D*B*(D-1n)**2n,'exact midpoint chord <= δ/4 by interval');stats.midpointCerts++}
function numericalUnit(v){let m=v.map(Number),l=Math.hypot(...m);return m.map(x=>x/l)}
function makeMid(p,g,dd,shift){let u=numericalUnit(p),n=numericalUnit(g),w=u.map((x,i)=>x+n[i]),l=Math.hypot(...w);w=w.map(x=>x/l);let k=w.reduce((m,x,i)=>Math.abs(x)>Math.abs(w[m])?i:m,0),sign=w[k]<0?-1n:1n,D=10n**14n,a=w.filter((_,i)=>i!==k).map(x=>x/(1+Math.abs(w[k])));a[0]+=shift/Number(dd)/32;let z=unit(a.map(x=>BigInt(Math.round(x*Number(D)))),D,k,sign);closeMid(p,g,z,dd);return z}
function pairCheck(W,p,g,q,dd){let N=p.N,M=q.N,h=q.g,P2=norm(N),Q2=norm(M),G2=norm(g),J2=norm(h),A=dot(N,g),B=dot(M,h),C=dot(g,M),D=dot(h,N);
assert(A>0n&&B>0n&&C>0n&&D>0n,'positive four actual cosines');assert(A*A*dd*dd>=256n**2n*P2*G2,'δ <= a/256');assert(W.every(w=>dot(g,sub(mul(w,p.D),N))<=0n)&&W.every(w=>dot(h,sub(mul(w,q.D),M))<=0n),'actual support inequalities all vertices');
assert(A*B>=C*D,'support cone product exact');let Delta=A*B-C*D;assert(Delta*Delta*dd**4n<=4n*P2*Q2*G2*J2,'midpoint product defect <= 2δ² squared');
let L=dot(g,sub(mul(N,q.D),mul(M,p.D)));assert(L>=0n&&L*A*dd*dd<=4n*P2*G2*q.D,'actual normal loss <= 4rδ²/a');assert(8n*dot(N,M)*p.D>=7n*P2*q.D,'actual radial dot >=7/8 norm²');stats.pairControls++;if(N.some((x,i)=>x*q.D!==M[i]*p.D))stats.pairDistinct++}
function output(p){return {N:p.N.map(String),D:String(p.D),I:p.I}}
let pairs=[],queries=[],radial=[],banks=[];
for(let d=3;d<=5;d++)for(let k=0;k<10;k++){
let R=1000n,dd=512n*1024n,base=range(d-1).map(i=>i===0?BigInt(k%4)*R:0n),W=[zero(d),[R,...base.map(x=>x-2n*R)]];for(let i=0;i<d-1;i++)W.push([R,...base.map((x,j)=>x+(i===j?2n*R:0n))]);
W.push(W[1].map(x=>x/2n));
let z=unit([BigInt(k%4),...range(d-2).map(()=>0n)],8n,0),p=lor(W,z);for(let shift of [-1,1]){let zz=makeMid(p.N,p.g,dd,shift),q=lor(W,zz);pairCheck(W,p,p.g,q,dd);pairs.push({d,k,dd:String(dd),W:W.map(w=>w.map(String)),z:output(z),zz:output(zz),p:output(p),q:output(q)})}}
for(let d=3;d<=5;d++)for(let k=0;k<8;k++){
let R=1000n,ad=2n**BigInt(16+k%5),dd=512n*ad,an=1n,ab=ad*ad,B=BigInt([0,1,2,5,10,20,35,50][k]),base=range(d-1).map(i=>i===0?B*R:0n),W=[zero(d),[R,...base.map(x=>x-2n*R)]];for(let i=0;i<d-1;i++)W.push([R,...base.map((x,j)=>x+(i===j?2n*R:0n))]);W.push(W[1].map(x=>x/2n));
// e=(near +first axis), chosen so quadratic argmax slides into a real offset facet.
let e=unit([B,...range(d-2).map(()=>0n)],4n*ab,0),hn=R*(ab-16n*(B+3n)**2n*BigInt(d)),hd=ab;assert(hn>0n,'positive true sink threshold');
let bn=hd,bd=4n*hn*ab; // β=1/(4H alphaDen)
let bad=W.findIndex(w=>dot(e.N,w)*hd*bd>hn*e.D*bd+bn*norm(w)*e.D*hd);
assert(bad>0,'actual original inverse label violates desired factor');
let p=project(W,e,bn,bd);assert(dot(e.N,p.N)*hd*bd*p.D>hn*e.D*bd*p.D*p.D+bn*norm(p.N)*e.D*hd,'actual projection bad inequality');
assert(bn*bn*norm(p.N)*dd*dd<bd*bd*p.D*p.D,'βr<δ actual hard case');
let a=dot(p.N,p.g);assert(a>0n&&4n*a*a*ab>norm(p.N)*norm(p.g),'a > sqrt α/2 actual');
let z=makeMid(p.N,p.g,dd,1),q=lor(W,z);pairCheck(W,p,p.g,q,dd);assert(dot(e.N,q.N)*hd>hn*e.D*q.D,'selected Lorentz projection has actual strict improvement');
assert(q.I.some(i=>i>0&&dot(e.N,W[i])*hd>hn*e.D),'some original chosen label strictly improves');
stats.badQueries++;queries.push({d,k,alpha:['1',String(ab)],H:[String(hn),String(hd)],W:W.map(w=>w.map(String)),e:output(e),p:output(p),z:output(z),q:output(q),bad})}
for(let d=3;d<=5;d++)for(let k=0;k<12;k++){
let dd=512n*BigInt(4+k),D=BigInt(10)*dd,R=D*D+1n,z=rat([1n,...zero(d-1)],1n),V=[zero(d),[R,...zero(d-1)]],v=unit([1n,...zero(d-2)],D,0);
V.push(v.N);V.push(v.N.map((x,i)=>i===1?-x:x));V.push(V[1].map(x=>x/2n));let P=rat(add(V[2],V[1]),2n),q=V[1];let cosD=32n*dd*dd;assert(dot(z.N,P.N)>0n&&dot(z.N,P.N)**2n*cosD*cosD>=(cosD-1n)**2n*norm(P.N),'actual convex combination in clipped radial cone');assert(V.every(w=>dot(z.N,w)<=dot(z.N,q)),'global linear maximizer lies in cone');
let e=unit([BigInt(k-6),...zero(d-2)],10n,0);let HN=dot(e.N,q),L=dot(e.N,P.N)-HN*P.D;assert(L<=0n||L*L*dd*dd<=e.D*e.D*norm(P.N),'actual convex point coarse radial support loss');stats.radialControls++;radial.push({d,k,dd:String(dd),W:V.map(w=>w.map(String)),p:output(P),z:output(z),e:output(e)})}
for(let d=3;d<=5;d++)for(let k=0;k<4;k++){
let D=BigInt(80+10*k),R=2n*(D*D+1n),W=[zero(d)],Z=[];for(let i=0;i<d;i++)for(let sig of [-1n,1n]){let a=zero(d);a[i]=sig*R;W.push(a);let z=rat(a,R);Z.push(z);let s=zero(d-1);s[(i+1)%(d-1)]=1n;let v=unit(s,D,i,sig);W.push(mul(v.N,R/v.D));W.push(a.map(x=>x/2n))}
let S=new Set();for(let z of Z){let p=lor(W,z);for(let i of p.I)if(i>0)S.add(i-1)}
assert(S.size===2*d,'axis Lorentz selections exactly 2d actual labels');let L=W.slice(1).reduce((a,w)=>lcm(a,norm(w)),1n),U=W.slice(1).map(w=>mul(w,L/norm(w))),sel=[...S].sort((a,b)=>a-b);verify(U,sel,1n,2n);stats.allQueryBanks++;stats.physicalCandidates+=U.length;stats.selectedEdges+=sel.length;banks.push({d,k,alpha:['1','2'],W:W.map(w=>w.map(String)),physical:U.map(u=>u.map(String)),selected:sel})}

for(let d=3;d<=5;d++)for(let k=0;k<6;k++){let R=1000n,dd=512n*2048n,W=[zero(d),[R,-R,...zero(d-2)],[R,R,...zero(d-2)],[R/2n,0n,...zero(d-2)]],z=unit([BigInt(k-3),...zero(d-2)],20n,0),p=lor(W,z),zz=makeMid(p.N,p.g,dd,1),q=lor(W,zz);pairCheck(W,p,p.g,q,dd);pairs.push({d,k,lowerDimensional:true,dd:String(dd),W:W.map(w=>w.map(String)),z:output(z),zz:output(zz),p:output(p),q:output(q)})}
return {stats,pairs,queries,radial,banks}

})(); console.log(JSON.stringify(result));
