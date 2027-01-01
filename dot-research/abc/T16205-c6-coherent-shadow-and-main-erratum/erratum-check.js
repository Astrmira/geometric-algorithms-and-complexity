
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=n=>BigInt(n),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return abs(a/gcd(a,b)*b)}
function R(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){let g=gcd(a[1],b[1]);return R(a[0]*(b[1]/g)+b[0]*(a[1]/g),a[1]*(b[1]/g))}
function neg(a){return [-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){let g=gcd(a[0],b[1]),h=gcd(b[0],a[1]);return [(a[0]/g)*(b[0]/h),(a[1]/h)*(b[1]/g)]}
function div(a,b){return mul(a,R(b[1],b[0]))}
function pow(a,n){return [a[0]**B(n),a[1]**B(n)]}
function cmp(a,b){return sig(a[0]*b[1]-b[0]*a[1])}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function support(A){return Array.from({length:A[0].length},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function intRow(r){let L=r.reduce((s,x)=>lcm(s,x[1]),1n);return r.map(x=>L*x[0]/x[1])}
const Z=R(0),one=R(1),two=R(2),three=R(3);
function generate(k,m){let M=B(k+m),levels=[];for(let h=k;h>=2;h--)for(let d=1;d<h;d++)levels.push([h-d,h]);let Q=b=>M**B(12*(k-b)),Brow=b=>[R(16*k*k,Q(b)),R(1n,Q(b)*Q(b))],L=levels.length;
 let leaves=[{x:Z,Y:[Z,Z],V:[Z,Z],path:[]}];
 for(let j=0;j<L;j++){let [a,h]=levels[j],T=R(Q(h)*B((h-a)**2),16*k*k),s=R(1n,M**B(200*j)),S=[];
 for(let p of leaves)for(let d=0;d<m;d++){let u=add(one,R(d,B(m)*M**10n)),F=[div(mul(two,pow(u,3)),mul(three,T)),div(pow(u,4),mul(R(6),pow(T,2)))],G=[div(mul(two,pow(u,2)),T),div(mul(two,pow(u,3)),mul(three,pow(T,2)))],su=mul(s,u),ss=pow(s,2);
 S.push({x:add(p.x,su),Y:p.Y.map((y,i)=>add(add(y,mul(su,p.V[i])),mul(ss,F[i]))),V:p.V.map((v,i)=>add(v,mul(s,G[i]))),path:[...p.path,d]})}leaves=S}
 let lam=R(1n,M**B(500*L+500)),points=[],rows=[],facets=[],minGap=null,maxE=Z;
 for(let i=0;i<leaves.length;i++)for(let b=1;b<=k;b++){let p=leaves[i],lb=mul(lam,R(b)),X=add(p.x,lb),Z0=p.Y.map((y,j)=>add(add(y,mul(lb,p.V[j])),mul(pow(lam,2),Brow(b)[j]))),W=Z0.map(x=>mul(pow(lam,2),x)),e=add(pow(W[0],2),pow(W[1],2)),q=add(pow(X,2),e);if(cmp(e,maxE)>0)maxE=e;points.push({X,W,e,q,i,b});rows.push(intRow([one,X,...W,q]))}
 points.push();let sorted=points.slice().sort((a,b)=>cmp(a.X,b.X));for(let i=1;i<sorted.length;i++){let g=sub(sorted[i].X,sorted[i-1].X);assert(cmp(g,lam)>=0);if(minGap===null||cmp(g,minGap)<0)minGap=g}
 assert(cmp(maxE,pow(minGap,2))<0);
 let slopeChecks=0;for(let i=1;i+1<sorted.length;i++){let a=sorted[i-1],b=sorted[i],c=sorted[i+1],l=div(sub(b.q,a.q),sub(b.X,a.X)),r=div(sub(c.q,b.q),sub(c.X,b.X));assert(cmp(l,r)<0);slopeChecks++}
 let N=rows.length,sphereSigns=0;for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++){let z=leaves[i].path.findIndex((a,p)=>a!==leaves[j].path[p]),[a,h]=levels[z],I=[i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1];assert(det(I.map(a=>rows[a].slice(0,4)))!==0n);let c=support(I.map(a=>rows[a]));assert(c[4]!==0n);if(c[4]<0n)c=c.map(x=>-x);assert(I.every(a=>dot(c,rows[a])===0n));for(let p=0;p<N;p++)if(!I.includes(p)){assert(dot(c,rows[p])>0n,"sphere");sphereSigns++}facets.push(I)}
 let orient=0,mapRows=rows.map(r=>[r[0]+r[4],2n*r[1],r[4]-r[0]]);let by=Array.from({length:N},(_,i)=>i).sort((a,b)=>cmp(points[a].X,points[b].X));
 for(let I of comb(N,3)){let J=I.map(i=>by[i]),d=det(J.map(a=>[rows[a][0],rows[a][1],rows[a][4]])),e=det(J.map(a=>mapRows[a]));assert(d>0n&&e>0n,"projection orientation");orient++}
 return {k,m,N,levels:L,lamExponent:500*L+500,facets:facets.length,sphereSigns,slopeChecks,projectiveTripleOrientationChecks:orient,maxRowBits:Math.max(...rows.flat().map(x=>abs(x).toString(2).length)),selectedFacets:facets,Xordered:by,projectionMarginCheck:cmp(maxE,pow(minGap,2))<0};
}
let out=[generate(2,3),generate(3,2)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(out));