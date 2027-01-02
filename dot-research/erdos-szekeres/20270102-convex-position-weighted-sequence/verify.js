function actual(word){
const n=word.length, x=Array.from({length:n},(_,i)=>BigInt(i)),y=x.map((v,i)=>(word[i]==='L'?-1n:1n)*v*BigInt(n-1-i));
const sg=(a,b,c)=>(x[b]-x[a])*(y[c]-y[a])-(y[b]-y[a])*(x[c]-x[a]);
let U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=1,c=1;for(let mask=0;mask<(1<<(j-i-1));mask++){let p=[i];for(let k=i+1;k<j;k++)if((mask>>(k-i-1))&1)p.push(k);p.push(j);let up=true,dn=true;for(let k=2;k<p.length;k++){let s=sg(p[k-2],p[k-1],p[k]);if(s===0n)throw Error('collinear');up&&=s>0n;dn&&=s<0n}if(up)u=Math.max(u,p.length-1);if(dn)c=Math.max(c,p.length-1)}U[i][j]=u;C[i][j]=c;}
let u=Array.from({length:n},(_,j)=>Math.max(...U.map(r=>r[j]))),v=C.map(r=>Math.max(...r));
return{U,C,u,v}
}
function mk(n,m){return 'L'+Array.from({length:n-2},(_,i)=>(m>>i)&1?'U':'L').join('')+'U'}
function counts(w){let n=w.length,ub=[],la=[],b=0;for(let i=0;i<n;i++){ub[i]=b;if(w[i]==='U')b++}let a=0;for(let i=n-1;i>=0;i--){la[i]=a;if(w[i]==='L')a++}return{ub,la,U:b,L:a}}
function exactSum(terms){let m=Math.max(...terms,0);return [terms.reduce((a,t)=>a+(1n<<BigInt(m-t)),0n),1n<<BigInt(m)]}
let geoms=0,geoH=0,wordBudgets=0,swap=0,weighted=0,maxN=0;
for(let n=2;n<=11;n++)for(let mask=0;mask<(1<<(n-2));mask++){
let w=mk(n,mask),{ub,la,U,L}=counts(w);
if(n<=9){let z=actual(w);geoms++;for(let i=0;i<n;i++){if(z.u[i]<i-ub[i]||z.v[i]<n-i-1-la[i])throw Error('rank bound');for(let j=i+1;j<n;j++){if(z.U[i][j]+z.C[i][j]!==j-i+1)throw Error('H');geoH++}}}
for(let A=-3;A<=n+3;A++)for(let B=-3;B<=n+3;B++)if(A+B<=n-1){
let term=ub.map((a,i)=>Math.max(0,A-a)+Math.max(0,B-la[i]));
let [s,den]=exactSum(term);if(s>BigInt(n-A-B)*den)throw Error('word inequality');
let ww='L'+'U'.repeat(U-1)+'L'.repeat(L-1)+'U',zz=counts(ww),mt=zz.ub.map((a,i)=>Math.max(0,A-a)+Math.max(0,B-zz.la[i]));let [ms,md]=exactSum(mt);if(s*md>ms*den)throw Error('swap bound');wordBudgets++;
}
if(n<=6){let z=actual(w);let M=5**n;for(let m=0;m<M;m++){let t=[],a=m;for(let i=0;i<n;i++){t.push(a%5);a=Math.floor(a/5)}
let E=[],D=0;for(let j=0;j<n;j++){let e=z.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]-t[i]+z.U[i][j]+z.C[i][j]-1);E[j]=e;D=Math.max(D,e-t[j]+z.v[j])}
let s=t.reduce((s,v)=>s+(1n<<BigInt(4-v)),0n);if(s>BigInt(D+1)*16n)throw Error('actual weighted');weighted++;
}}
}
console.log(JSON.stringify({geoms,geoH,wordBudgets,weighted,range:'word n=2..11,A,B=-3..n+3,A+B<=n-1; actual geometry n=2..9; actual weights n=2..6,t=0..4'}));
