
const Z=BigInt;let assertions=0;
function ok(b,s){assertions++;if(!b)throw Error(s)}
function bin(n,k){if(k<0||n<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let j=1;j<=k;j++)r=r*Z(n-k+j)/Z(j);return r;}
function sg(a){return a<0n?-1:a>0n?1:0;}
function det(A){let n=A.length,m=A.map(r=>r.slice()),p=1n,s=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!m[i][k])i++;if(i===n)return 0n;if(i!==k){[m[i],m[k]]=[m[k],m[i]];s=-s;}let q=m[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++)m[i][j]=(m[i][j]*q-m[i][k]*m[k][j])/p;m[i][k]=0n;}p=q;}return s*m[n-1][n-1];}
function* comb(n,k,l=0,a=[]){if(!k){yield a;return;}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i]);}
function theory(m,n){let d=2*m,c=n-d,h=Array.from({length:d+1},(_,i)=>bin(n-d-1+Math.min(i,d-i),Math.min(i,d-i))),f=Array.from({length:d+1},(_,k)=>h.slice(0,k+1).reduce((a,v,i)=>a+bin(d-i,d-k)*v,0n));
let poly=Array(n+1).fill(0n);for(let j=0;j<=c;j++)for(let i=0;i<=d;i++)poly[i+j]+=(j%2?-1n:1n)*bin(c,j)*h[i];ok(poly[0]===1n&&poly[n]===(n%2?-1n:1n),"endpoint polynomial coefficients");
let vals=poly.flatMap((v,i)=>v?[i]:[]),coeff=vals.map(i=>poly[i]);ok(vals.length===c+1,"exact permitted degrees");for(let i=0;i<vals.length;i++)ok(vals[i]===(i===0?0:i===c?n:m+i)&&sg(coeff[i])===(i%2?-1:1),"pure support and alternating signs");
for(let k=0;k<c;k++)ok(vals.reduce((a,v,i)=>a+bin(v,k)*coeff[i],0n)===0n,"vanishing factorial moments");
for(let s=1;s<n;s++){let z=-bin(n,s);for(let k=1;k<=d;k++)z+=(k%2?1n:-1n)*f[k]*bin(n-k,s-k);let b=(m%2?1n:-1n)*z;
ok(b>=0n,"nonnegative homology count");ok(b*bin(n-1,m)===bin(n,s)*bin(s-1,m)*bin(n-s-1,m),"Euler average closed form");ok(b===((s+m)%2?-poly[s]:poly[s]),"coefficient identity");}
return {m,n,c,full_faces:String(f[d]),middle_faces:String(f[m]),s_control:n-1};}
let cases=0,counts=0;for(let m=1;m<=10;m++)for(let n=2*m+1;n<=80;n++){let z=theory(m,n);counts+=z.s_control;cases++;}
console.log(JSON.stringify({stage:"exact all-size Euler/Vandermonde average controls",parameter_cases:cases,s_values:counts}));
// Rational trigonometric moment sphere coordinates.
function point(m,t){t=Z(t);let q=1n+t*t,zr=1n-t*t,zi=2n*t,ad=m===1?1n:Z(m*m+m-1),amp=m===1?[1n]:[Z(m*m-m+1),...Array(m-1).fill(2n*Z(m))],v=[],a=1n,b=0n;for(let k=1;k<=m;k++){[a,b]=[a*zr-b*zi,a*zi+b*zr];let f=amp[k-1]*q**Z(m-k);v.push(a*f,b*f);}let d=ad*q**Z(m);ok(v.reduce((r,x)=>r+x*x,0n)===d*d,"actual rational unit sphere");return [...v,d];}
function bitcount(v){let c=0;while(v){v&=v-1;c++;}return c;}
function ids(s,n){let a=[];for(let i=0;i<n;i++)if(s>>i&1)a.push(i);return a;}
function mask(I){return I.reduce((a,v)=>a|(1<<v),0);}
function matchingFacets(n,m){let E=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))),F=new Set;for(let I of comb(n,m)){let s=0,bad=false;for(let e of I){if(s&E[e]){bad=true;break;}s|=E[e];}if(!bad)F.add(s);}return F;}
function actualFacets(P,m){let n=P.length,F=new Set(),tests=0;for(let I of comb(n,2*m)){let R=I.map(i=>P[i]),s=0,bad=false;for(let j=0;j<n;j++)if(!I.includes(j)){let a=sg(det(R.concat([P[j]])));tests++;ok(a!==0,"all actual full-dimensional GP determinants");if(!s)s=a;else if(s!==a){bad=true;break;}}if(!bad)F.add(mask(I));}return{F,tests};}
function runs(S,n){let r=0;for(let i=0;i<n;i++)if((S>>i&1)&&!(S>>((i+n-1)%n)&1))r++;return r;}
function faceRank(F,S,k,n){if(k<1)return 0;let A=F.filter(v=>(v&S)===v&&bitcount(v)===k),B=F.filter(v=>(v&S)===v&&bitcount(v)===k+1),M=new Map(A.map((v,i)=>[v,i])),piv=new Map,rank=0;for(let s of B){let x=0n;for(let i of ids(s,n)){let t=s^(1<<i),a=M.get(t);ok(a!==undefined,"actual boundary-complex closure");x^=1n<<Z(a);}while(x){let i=x.toString(2).length-1;if(!piv.has(i)){piv.set(i,x);rank++;break;}x^=piv.get(i);}}return rank;}
function actual(m,n){let P=Array.from({length:n},(_,i)=>point(m,2*i-n)),F0=matchingFacets(n,m),{F,tests}=actualFacets(P,m);ok(F.size===F0.size&&[...F].every(v=>F0.has(v)),"all actual facets exactly cycle matchings");
let N=1<<n,isface=Array(N).fill(false);for(let v of F){let t=v;for(;;){isface[t]=true;if(!t)break;t=(t-1)&v;}}let FF=Array.from({length:N},(_,i)=>i).filter(i=>isface[i]),tot=Array(n+1).fill(0n),homology=0,demands=0,dom=0;
for(let S=1;S<N-1;S++){
let r=runs(S,n),s=bitcount(S),expected=bin(r-1,m),chi=-1n;
for(let V=S;V;V=(V-1)&S)if(isface[V])chi+=(bitcount(V)%2?1n:-1n);
ok((m%2?1n:-1n)*chi===expected,"actual Euler middle Betti/run law");tot[s]+=expected;
let T=S;
for(;;){let i=-1,j=-1;for(let x=0;x<n;x++)if(T>>x&1){let a0=(x+n-1)%n,b0=(x+1)%n;if(!(T>>a0&1)&&(T>>b0&1)){i=x;j=b0;break;}if(!(T>>b0&1)&&(T>>a0&1)){i=x;j=a0;break;}}if(i<0)break;
for(let V=T;V;V=(V-1)&T)if((V>>i&1)&&isface[V]){ok(isface[V|(1<<j)],"actual dominated vertex cone condition");demands++;}T^=1<<i;dom++;}
ok(bitcount(T)===r,"one representative per run");for(let V=T;V;V=(V-1)&T)ok(isface[V]===(bitcount(V)<=m),"actual retract is simplex skeleton");
if(S%47===0||s<=m+1){let f=FF.filter(v=>v&&bitcount(v)===m&&(v&S)===v).length,rankDown=m===1?1:faceRank(FF,S,m-1,n),rankUp=faceRank(FF,S,m,n);ok(Z(f-rankDown-rankUp)===expected,"independent exact GF2 middle homology");homology++;}
}
for(let s=1;s<n;s++)ok(tot[s]*bin(n-1,m)===bin(n,s)*bin(s-1,m)*bin(n-s-1,m),"actual induced Betti histogram mean");
return {m,n,actual_facets:F.size,determinant_checks:tests,actual_faces:FF.length-1,all_proper_subsets:N-2,dominance_deletions:dom,actual_link_cone_checks:demands,independent_GF2_middle_homology_checks:homology,mean_checks:n-1};}
for(let [m,n]of [[1,7],[2,8],[3,10],[4,12]])console.log(JSON.stringify(actual(m,n)));
console.log(JSON.stringify({assertions}));
