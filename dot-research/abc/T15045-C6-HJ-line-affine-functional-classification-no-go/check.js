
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

function decode(x,b,n){let a=[];for(let i=0;i<n;i++){a.push(x%b);x=Math.floor(x/b)}return a}
function encode(a,b){let x=0;for(let i=a.length-1;i>=0;i--)x=x*b+a[i];return x}
function rrefRows(rows,n){let B=Array(n).fill(null),rank=0;function reduce(r){r=r.slice();for(let j=0;j<n;j++)if(sgn(r[j])!==0&&B[j]){let a=r[j];for(let t=j;t<n;t++)if(sgn(B[j][t])!==0)r[t]=sub(r[t],mul(a,B[j][t]))}return r}
for(let r of rows){r=reduce(r);let j=r.findIndex(x=>sgn(x)!==0);if(j<0)continue;let a=r[j];for(let t=j;t<n;t++)r[t]=div(r[t],a);B[j]=r;rank++}
return {rank,reduce}}
function check(m,c){let N=4**m,n=2*N,C=c.map(x=>F(x)),rows=[];for(let z=0;z<5**m;z++){let w=decode(z,5,m),X=Array.from({length:4},(_,r)=>encode(w.map(v=>v===4?r:v),4));for(let r=2;r<4;r++){let row=Array(n).fill(Z);for(let [u,s] of [[r,sub(C[1],C[0])],[0,sub(C[r],C[1])],[1,sub(C[0],C[r])]]){let v=X[u];row[v]=add(row[v],s);row[v+N]=add(row[v+N],mul(s,C[u]))}rows.push(row)}}
let {rank,reduce}=rrefRows(rows,n),rect=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let z=0;z<4**(m-2);z++){let fixed=decode(z,4,m-2),w=Array(m);for(let u=0,h=0;u<m;u++)if(u!==i&&u!==j)w[u]=fixed[h++];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){let [x,y]=[0,1,2,3].filter(t=>t!==a&&t!==b);for(let r=0;r<4;r++){let row=Array(n).fill(Z);for(let [u,v,s] of [[a,x,1],[a,y,-1],[b,x,-1],[b,y,1]]){w[i]=u;w[j]=v;let q=encode(w,4);row[q]=add(row[q],F(s));row[q+N]=add(row[q+N],mul(F(s),C[r]))}assert(reduce(row).every(x=>sgn(x)===0),'mixed difference');rect++}}}
return {m,macro:c,variables:n,rows:rows.length,rank,dimension:n-rank,rectangles:rect}}
function main(){return [1,2,3].flatMap(m=>[[1,2,3,4],[0,1,3,7]].map(c=>check(m,c)))}

console.log(JSON.stringify(main(),null,2));
