const A=497n,B=-240n,BASE=500n,C=A*A+B*B; // rational sphere radius R=897/500
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function lcm(a,b){return a/gcd(a,b)*b}function Q(a,b){let g=gcd(a,b);if(b<0n)g=-g;return {a:a/g,b:b/g}}
const P=[2,3,0,1],S=[-1,-1,1,1];
function edge(i,f){let c=Q(BigInt(S[i]),1n);return i%2===0?[c,f]:[f,c]}
let pool=[[],[],[]];for(let u=-1000;u<=1000;u++){
 let t=BigInt(u),v=100n,d=BASE*(v*v+t*t),x=(v*v-t*t)*A-2n*t*v*B,y=2n*t*v*A+(v*v-t*t)*B;
 if(abs(x)>=d||abs(y)>=d)continue;
 for(let i=0;i<3;i++){let sig=2*(i-1);if(BASE*(BigInt(sig)*d+x+y)<(A+B)*d)pool[i].push([Q(x,d),Q(y,d)])}
}
let seed=1735114;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function det(M){M=M.map(r=>r.slice());let n=M.length,p=1n,sg=1n;
 for(let i=0;i<n-1;i++){let r=M.findIndex((row,k)=>k>=i&&row[i]!==0n);if(r<0)return 0n;if(r!==i){[M[r],M[i]]=[M[i],M[r]];sg=-sg}let a=M[i][i];for(let z=i+1;z<n;z++)for(let j=i+1;j<n;j++)M[z][j]=(M[z][j]*a-M[z][i]*M[i][j])/p;for(let z=i+1;z<n;z++)M[z][i]=0n;p=a}return sg*M[n-1][n-1]}
function rank3(T){let R=T.slice(1).map(q=>q.map((x,i)=>x-T[0][i]));return Array.from({length:4},(_,j)=>det(R.map(r=>r.filter((_,i)=>i!==j))))}
let Facets=[...Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>4*i+j)),...Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>4*i+j)),P.map((j,i)=>4*i+j)];
let best=null;
for(let trial=0;trial<100;trial++){
 let V=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  let [f,g]=P[i]===j?(rng()&1?[Q(A,BASE),Q(B,BASE)]:[Q(B,BASE),Q(A,BASE)]):pool[(S[i]+S[j]+2)/2][rng()%pool[(S[i]+S[j]+2)/2].length];
  V.push([...edge(i,f),...edge(j,g)]);
 }
 let D=V.flat().reduce((d,q)=>lcm(d,q.b),1n),I=V.map(r=>r.map(q=>q.a*(D/q.b))),R=Facets.map(F=>rank3(F.map(i=>I[i])));
 if(R.some(L=>L.every(x=>!x)))continue;
 let zero=0,Z=[];
 for(let a=0;a<12;a++)for(let b=a+1;b<13;b++)for(let c=b+1;c<14;c++)for(let d=c+1;d<15;d++)for(let e=d+1;e<16;e++){
  let v=[a,b,c,d,e],M=v.slice(1).map(i=>I[i].map((x,j)=>x-I[a][j]));if(det(M)===0n){zero++;Z.push(v)}
 }
 if(!best||zero<best.zero)best={trial,D:String(D),V:V.map(r=>r.map(q=>[String(q.a),String(q.b)])),I:I.map(r=>r.map(String)),R:R.map(r=>r.map(String)),zero,Z,pool:pool.map(x=>x.length)};
 if(!zero)break;
}
console.log(JSON.stringify(best))
