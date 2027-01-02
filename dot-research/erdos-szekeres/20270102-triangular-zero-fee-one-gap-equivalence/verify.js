let seed=123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function ori(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}function actual(P){let n=P.length,H=Array.from({length:n},()=>Array(n).fill(0)),UU=Array.from({length:n},()=>Array(n).fill(0)),CC=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));for(let j=i+1;j<n;j++){U[i][j]=C[i][j]=1;let u=1,c=1;for(let k=i+1;k<j;k++)for(let a=i;a<k;a++){let s=ori(P[a],P[k],P[j]);if(s>0n&&U[a][k])U[k][j]=Math.max(U[k][j],U[a][k]+1);if(s<0n&&C[a][k])C[k][j]=Math.max(C[k][j],C[a][k]+1);u=Math.max(u,U[k][j]);c=Math.max(c,C[k][j])}H[i][j]=u+c;UU[i][j]=u;CC[i][j]=c}}return {H,u:Array.from({length:n},(_,j)=>Math.max(...UU.map(r=>r[j]))),v:CC.map(r=>Math.max(...r))}}
function floorRat(n,d){let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function cmp(a,b){return a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0}

function stock(n){
let P=[];for(let i=0;i<n;i++){for(let tries=0;tries<100000;tries++){let p={x:BigInt(i),y:BigInt(rnd(201)-100),inner:true},bad=false;for(let j=0;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(ori(P[j],P[k],p)===0n)bad=true;if(!bad){P.push(p);break}}}if(P.length!==n)throw Error('stock');return P
}
function add(P){let R=P.reduce((a,p)=>[p.x,p.y].reduce((v,x)=>v>(x<0n?-x:x)?v:x<0n?-x:x,a),1n),M=4n*R+100n,L=100n*R,K=4n*M*R,S=10000n;
P=P.map(p=>({x:p.x*S,y:p.y*S,inner:true}));let Q=[...P],O=[];
let nominal=[[-L-R,M*(L+R)-K],[-L,M*L+K],[L,-M*L]];
for(let [x,y] of nominal){let ok=false;for(let d=0;d<=1000;d++){let p={x:x*S,y:y*S+BigInt(d),inner:false},bad=false;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if(ori(Q[i],Q[j],p)===0n)bad=true;if(!bad){O.push(p);Q.push(p);ok=true;break}}if(!ok)throw Error('perturb')}
let [A,B,C]=O;for(let p of P)if(!(ori(A,B,p)<0n&&ori(B,C,p)<0n&&ori(C,A,p)<0n))throw Error('outside');let low=(a,b,c,d)=>(b.y-a.y)*(d.x-c.x)<(d.y-c.y)*(b.x-a.x);
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(!low(P[i],P[j],A,B))throw Error('AB slope');for(let p of P)if(!low(A,p,P[i],P[j])||!low(B,p,P[i],P[j])||!low(p,C,P[i],P[j]))throw Error('mixed slope')}
return {old:P,new:[A,B,...P,C]}
}
let stocks=0,tables=0,pairs=0,seed0=seed;
for(let n=1;n<=16;n++)for(let rep=0;rep<30;rep++){let {old:P,new:Q}=add(stock(n)),o=actual(P),z=actual(Q),c=n+2;stocks++;
for(let i=0;i<n;i++){let j=i+2;if(z.u[j]>o.u[i]+2||z.v[j]>o.v[i]+1)throw Error('rank');if(z.H[0][j]-1>o.u[i]+2||z.H[1][j]-1>o.u[i]+1||z.H[j][c]-1>o.v[i]+1)throw Error('cross H');for(let k=i+1;k<n;k++)if(z.H[j][k+2]!==o.H[i][k])throw Error('old H')}
if(z.u[c]>2||z.v[0]>2||z.v[1]>1||z.H[0][c]-1>2||z.H[1][c]-1>2)throw Error('outer H');
for(let m=0;m<200;m++){let t=P.map(()=>rnd(11)),E=[],D=0;for(let j=0;j<n;j++){let e=o.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]-t[i]+o.H[i][j]-1);E[j]=e;D=Math.max(D,e-t[j]+o.v[j])}let DD=D+3,EE=[0,1,...E.map(x=>x+2),DD],tt=[0,0,...t,0],SS=EE.map((e,i)=>e-tt[i]);for(let i=0;i<Q.length;i++){if(EE[i]<z.u[i]||DD-SS[i]<z.v[i]||tt[i]<0)throw Error('individual');for(let j=i+1;j<Q.length;j++){if(EE[j]-SS[i]<z.H[i][j]-1)throw Error('pair');pairs++}}let en=[],an=0;for(let j=0;j<Q.length;j++){let e=z.u[j];for(let i=0;i<j;i++)e=Math.max(e,en[i]-tt[i]+z.H[i][j]-1);en[j]=e;an=Math.max(an,e-tt[j]+z.v[j])}if(an!==DD)throw Error('actual D equality');let M=Math.max(...t),den=1n<<BigInt(M),W=t.reduce((a,b)=>a+(1n<<BigInt(M-b)),0n),WW=tt.reduce((a,b)=>a+(1n<<BigInt(M-b)),0n);if(WW-BigInt(DD+1)*den!==W-BigInt(D+1)*den)throw Error('excess');tables++}}
console.log(JSON.stringify({stocks,tables,pairs,seed0,seed}));