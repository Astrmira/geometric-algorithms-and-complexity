let seed=123456789;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function stock(n,k,mask){
 const S=1009n;let base=Array.from({length:n},(_,i)=>({x:BigInt(i),y:(i===0||i===n-1?0n:((mask>>(i-1))&1)?1n:-1n)*BigInt(i*(n-1-i))}));
 let P=base.map((p,i)=>({x:p.x*S,y:p.y*S,inner:false,idx:i}));
 let gap=-1;for(let z=0;z<k;z++){
 let ok=false;for(let trial=0;trial<10000&&!ok;trial++){let w=Array(n).fill(1);for(let q=0;q<1009-n;q++)w[rnd(n)]++;let p={x:base.reduce((a,b,i)=>a+b.x*BigInt(w[i]),0n),y:base.reduce((a,b,i)=>a+b.y*BigInt(w[i]),0n),inner:true,idx:z};if(P.some(q=>q.x===p.x))continue;let pg=base.filter(q=>q.x*S<p.x).length;if(gap>=0&&pg!==gap)continue;let good=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(orient(P[i],P[j],p)===0n)good=false;if(good){P.push(p);gap=pg;ok=true}}
 if(!ok)throw Error('no feasible interior');
 }
 return P.sort((a,b)=>a.x<b.x?-1:1)
}
function actual(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=1,c=1;for(let mask=0;mask<(1<<(j-i-1));mask++){let p=[i];for(let k=i+1;k<j;k++)if((mask>>(k-i-1))&1)p.push(k);p.push(j);let up=true,dn=true;for(let k=2;k<p.length;k++){let s=orient(P[p[k-2]],P[p[k-1]],P[p[k]]);if(s===0n)throw Error('collinear');up&&=s>0n;dn&&=s<0n}if(up)u=Math.max(u,p.length-1);if(dn)c=Math.max(c,p.length-1)}U[i][j]=u;C[i][j]=c}return {U,C,u:Array.from({length:n},(_,j)=>Math.max(...U.map(r=>r[j]))),v:C.map(r=>Math.max(...r))}}
function check(P,z,t){let E=[],D=0;for(let j=0;j<P.length;j++){let e=z.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]-t[i]+z.U[i][j]+z.C[i][j]-1);E[j]=e;D=Math.max(D,e-t[j]+z.v[j])}let m=Math.max(...t),den=1n<<BigInt(m),s=t.reduce((a,b)=>a+(1n<<BigInt(m-b)),0n);if(s>BigInt(D+1)*den)throw Error('fail '+JSON.stringify({t,D}));}
let stocks=0,tables=0,covered=0,byM=0,bySlack=0,m0=0,seed0=seed;for(let n=3;n<=8;n++)for(let k=2;k<=6;k++)for(let mask=0;mask<(1<<(n-2));mask++){
let P=stock(n,k,mask),z=actual(P),first=P.findIndex(p=>p.inner),last=P.map(p=>p.inner).lastIndexOf(true);
stocks++;
let colors=P.filter(p=>!p.inner).map(p=>p.idx===0?0:p.idx===n-1?1:(mask>>(p.idx-1))&1);
let cases=512;for(let m=0;m<cases;m++){
let t=P.map(p=>p.inner?1+rnd(16):rnd(8)),E=[],D=0;
for(let j=0;j<P.length;j++){let e=z.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]-t[i]+z.U[i][j]+z.C[i][j]-1);E[j]=e;D=Math.max(D,e-t[j]+z.v[j])}
let minK=-1e9,maxK=1e9,outer=0,ub=0,lu=[],lb=0,minA=1e9,maxB=-1e9,alphaH,gammaH;
for(let i=0;i<P.length;i++){let p= P[i].inner?outer+1:++outer, right=0;for(let j=i+1;j<P.length;j++)if(!P[j].inner){let q=P[j].idx===0?0:P[j].idx===n-1?1:(mask>>(P[j].idx-1))&1;if(q===0)right++}
let alpha=-1-ub, gamma=D-n+right, tau=t[i]-(P[i].inner?1:0),marg=tau-Math.max(0,alpha-gamma);if(marg<0)throw Error('negative interval');minK=Math.max(minK,Math.min(alpha,gamma)-marg);maxK=Math.min(maxK,Math.max(alpha,gamma)+marg);
if(P[i].inner){minA=Math.min(minA,E[i]-p);maxB=Math.max(maxB,E[i]-t[i]-p+1);alphaH=alpha;gammaH=gamma}
else {let q=P[i].idx===0?0:P[i].idx===n-1?1:(mask>>(P[i].idx-1))&1;ub+=q}}
if(minK>maxK)throw Error('no acceptable');
let lo=Math.min(alphaH,gammaH),hi=Math.max(alphaH,gammaH),kk=Math.max(minK,Math.min(maxK,lo)),d=Math.max(0,alphaH-kk)+Math.max(0,kk-gammaH);
let expo=Math.max(...t,d+1),den=1n<<BigInt(expo),out=0n,inn=0n;for(let i=0;i<P.length;i++){let w=1n<<BigInt(expo-t[i]);if(P[i].inner)inn+=w;else out+=w}
let slack=BigInt(D+1)*den-out,M=maxB-minA,AA=-1-minA,BB=maxB+n-D,eta=Math.max(0,-AA)+Math.max(0,-BB);
if(slack<BigInt(M+eta)*den)throw Error('span fail');if(D>=1&&slack<(1n<<BigInt(expo-d-1)))throw Error('quant slack fail');tables++;if(D===0){m0++;covered++}else if(inn<=BigInt(M+eta)*den){byM++;covered++}else if(inn<=(1n<<BigInt(expo-d-1))){bySlack++;covered++}
}}
console.log(JSON.stringify({stocks,tables,covered,byM,bySlack,m0,seed0,seed}));