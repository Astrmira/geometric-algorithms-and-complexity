
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function words(d,n){let o=[];function rec(w){if(w.length===n){o.push(w);return}for(let i=1;i<=d;i++)rec([...w,i])}rec([]);return o}
function getLine(d,n){let w=words(d,n),idx=new Map(w.map((x,i)=>[key(x),i])),L=[];function rec(a){if(a.length===n){if(a.includes(0))L.push(range(d).map(j=>idx.get(key(a.map(x=>x||j+1)))));return}for(let i=0;i<=d;i++)rec([...a,i])}rec([]);return {w,L}}
function isqrt(a){if(a<2n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));for(;;){let y=(x+a/x)/2n;if(y>=x)return x;x=y}}
function basePlane(d,n,V){let {w,L}=getLine(d,n),X=w.map(w=>[w.reduce((s,x,i)=>s+BigInt(x)*BigInt(V[i][0]),0n),w.reduce((s,x,i)=>s+BigInt(x)*BigInt(V[i][1]),0n)]);ck(new Set(X.map(p=>key(p))).size===w.length);let tests=0;for(let I of L){let [a,b]=I.map(i=>X[i]);ck(b[0]>a[0]);let dx=b[0]-a[0],dy=b[1]-a[1];for(let j of range(w.length)){let p=X[j],z=dx*(p[1]-a[1])-dy*(p[0]-a[0]);ck((z===0n)===I.includes(j),"unintended line incidence");tests++}}return {w,L,X,planeTests:tests}}
function physical(d,n,V,B,D,jitter){let {w,L,X,planeTests}=basePlane(d,n,V),A=[],H=[],SP=[],n0=w.length;let pow=d-3;
for(let i=0;i<n0;i++){let [u,v]=X[i],yn=D*v+isqrt(u*(D/1000n)**2n)+BigInt(jitter?((i+3)*(i+11)*123457 + i*i*i*31)%101:0);let den=D*B**BigInt(pow),P=[yn*B**BigInt(pow),D*u*B**BigInt(pow-1),u*yn*B**BigInt(pow-1)];for(let k=2;k<=pow;k++)P.push(D*u**BigInt(k)*B**BigInt(pow-k));ck(P.length===d-1);let h=P.reduce((s,x)=>s+x*x,0n);A.push([den,...P]);H.push([den*den,...P.map(x=>den*x),h]);let sphere=[den*den+h,...P.map(x=>2n*den*x),h-den*den];ck(sphere[0]*sphere[0]===sphere.slice(1).reduce((s,x)=>s+x*x,0n));SP.push(sphere)}
let ct={planeTests,affineContacts:0,strictSupportTests:0,projectiveTests:0,sphereChecks:n0};
for(let I of L){let a=sign(det(I.map(i=>A[i])));ck(a!==0,"contact rank");ct.affineContacts++;for(let j of range(n0))if(!I.includes(j)){let z=sign(det([...I,j].map(i=>H[i])));ck(z===a,"empty sphere");let ss=sign(det([...I,j].map(i=>SP[i])));ck(ss===z,"projective orientation");ct.strictSupportTests++;ct.projectiveTests++}}
return {d,n,n0,lineCount:L.length,counts:ct,V,B:String(B),D:String(D),A,H,SP}}
function result(d,n,V,B,D,fullGP=false){let X=physical(d,n,V,BigInt(B),BigInt(D),true),R={d,n,N:X.n0,L:X.lineCount,counts:X.counts,V:X.V,B:X.B,D:X.D,GPchecks:0};if(fullGP){for(let I of comb(range(X.n0),d+1)){let h=det(I.map(i=>X.H[i]));ck(h!==0n,"full lift GP bank");R.GPchecks++}}return R}

let R=[result(5,2,[[1,0],[6,1]],"1000000","1000000000000000",true),result(6,2,[[1,0],[7,1]],"1000000","1000000000000000",false),result(5,3,[[1,0],[6,1],[36,97]],"1000000000000","1000000000000000000",false)];console.log(JSON.stringify(R,null,2));
