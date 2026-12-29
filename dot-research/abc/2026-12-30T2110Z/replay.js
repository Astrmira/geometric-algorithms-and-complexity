// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function counter(I){let A=I.A.map(BigInt),B=I.B.map(BigInt),a=BigInt(I.a),b=BigInt(I.b),t=BigInt(I.tNum),q=BigInt(I.tDen),H=BigInt(I.H),c=BigInt(I.c),s=BigInt(I.s),d=BigInt(I.d),S=q*d;
if(c*c+s*s!==d*d||a*b<=0n)throw Error('input');let h=(q-t)*a+t*b,lo=A[0]>B[0]?A[0]:B[0],hi=A.at(-1)<B.at(-1)?A.at(-1):B.at(-1);if(h<=q*lo||h>=q*hi)throw Error('h not overlap');
let P=[...A.map(x=>[S*x,0n,0n]),...B.map(x=>[q*c*x,q*s*x,S*H])],U=P.map(p=>[1n,...p]),norm=p=>p.reduce((s,x)=>s+x*x,0n),N=P.map(norm),X=[d*(q-t)*a+c*t*b,s*t*b,d*t*H],u=[1n,...X],mx=norm(X),L=d*(a*a+b*b+H*H)-2n*c*a*b,diag=[],conf=[],stats={tets:0,contact:0,strict:0,power:0};
for(let i=0;i<A.length-1;i++)for(let j=0;j<B.length-1;j++){let ids=[i,i+1,A.length+j,A.length+j+1],M=ids.map(k=>U[k]),den=det(M);if(!den)throw Error('tet');let w=Array.from({length:4},(_,k)=>det(M.map((r,l)=>r.map((x,h)=>h===k?-N[ids[l]]:x))));
for(let l=0;l<P.length;l++){let z=den*N[l]+w.reduce((z,x,k)=>z+x*U[l][k],0n);if(ids.includes(l)){if(z)throw Error('contact');stats.contact++}else{if(!z||(z>0n)!==(den>0n))throw Error('old power');stats.strict++}}stats.tets++;
let p=den*mx+w.reduce((s,x,k)=>s+x*u[k],0n),pred=q*d*d*(q-t)*(A[i]-a)*(A[i+1]-a)+q*d*d*t*(B[j]-b)*(B[j+1]-b)-d*t*(q-t)*L;if(p!==den*pred)throw Error('power exact');stats.power++;
if(A[i]<=B[j+1]&&B[j]<=A[i+1]){if(pred<=0n)throw Error('diagonal conflicting');diag.push({i,j,powerScaled:String(pred)})}if(pred<0n)conf.push([i,j]);}
let i=A.findIndex((x,j)=>j<A.length-1&&x<a&&a<A[j+1]),j=B.findIndex((x,k)=>k<B.length-1&&x<b&&b<B[k+1]);if(i<0||j<0||!conf.some(K=>K[0]===i&&K[1]===j))throw Error('self conflict');if(diag.length!==14||conf.length!==9)throw Error('control count');return {a:String(a),b:String(b),hNum:String(h),hDen:String(q),lo:String(lo),hi:String(hi),self:[i,j],diag,conf,stats,X:X.map(String),scale:String(S)}}
const I=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8'));console.log(JSON.stringify(counter(I),null,2));
