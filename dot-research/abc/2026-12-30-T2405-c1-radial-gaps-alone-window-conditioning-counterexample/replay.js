"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


function combos(n,k){let out=[];function rec(s,a){if(a.length===k){out.push(a);return}for(let i=s;i<=n-(k-a.length);i++)rec(i+1,[...a,i])}rec(0,[]);return out}
function detSign(M){let n=M.length,A=M.map(row=>{let den=row.reduce((l,x)=>l*x.b/gcd(l,x.b),1n);return row.map(x=>x.a*(den/x.b))});let prev=1n,sg=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0;if(p!==k){[A[k],A[p]]=[A[p],A[k]];sg=-sg}let pivot=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let a=A[i][j]*pivot-A[i][k]*A[k][j];assert(a%prev===0n,'bareiss exact');A[i][j]=a/prev}for(let i=k+1;i<n;i++)A[i][k]=0n;prev=pivot}let d=A[n-1][n-1]*sg;return d<0n?-1:d>0n?1:0}
let result={instances:[],truePowerChecks:0,affineDeterminants:0,paraboloidDeterminants:0,directionSignPatterns:0,exactWindowChecks:0,exceptionPatterns:0,constructiveWindowChecks:0};
function run(N,b){let B0=q(1n<<BigInt(b)),R=range(N).map(i=>B0.pow(i+1)),H=R[N-1].mul(16),a=R.map((r,i)=>r.mul(i%2===0?q(2):q(1,2)).div(H)),d=a.map(x=>v(1,x,x.pow(2))),center=v(0,H.div(2),0),r2=H.pow(2).div(4);
 let rr=R.map((r,i)=>r.mul(q(1).add(q((i+1)**3,1n<<40n))));let P=d.map((x,i)=>scale(x,rr[i]));
 for(let i=0;i<N;i++){assert(rr[i].cmp(0)>0&&a[i].cmp(0)>0&&a[i].cmp(q(1,8))<=0);if(i){assert(a[i].cmp(a[i-1])>0);assert(rr[i].cmp(rr[i-1].mul(B0.div(2)))>0)}for(let ss of [R,rr]){let p=scale(d[i],ss[i]),g=r2.sub(d2(center,p));assert(g.cmp(0)===(i%2===0?1:-1),'physical alternating strict sign');result.truePowerChecks++}}
 for(let I of combos(N,4)){assert(detSign(I.map(i=>[q(1),...P[i]]))!==0,'affine general position');result.affineDeterminants++}
 for(let I of combos(N,5)){assert(detSign(I.map(i=>[q(1),...P[i],norm(P[i])]))!==0,'sphere general position');result.paraboloidDeterminants++}
 let roots=[a[0].sub(1)];for(let i=0;i<N;i++){roots.push(a[i]);if(i<N-1)roots.push(a[i].add(a[i+1]).div(2))}roots.push(a[N-1].add(1));
 let masks=new Set();for(let x of roots)for(let y of roots)for(let sg of [-1,1])for(let weak of [false,true]){let m=a.map(t=>{let u=t.sub(x).mul(t.sub(y)).mul(sg).cmp(0);return weak?u>=0:u>0});masks.add(m.map(Number).join(''))}for(let x of roots)for(let sg of [-1,1])for(let weak of [false,true])masks.add(a.map(t=>Number(weak?t.sub(x).mul(sg).cmp(0)>=0:t.sub(x).mul(sg).cmp(0)>0)).join(''));masks.add('0'.repeat(N));masks.add('1'.repeat(N));result.directionSignPatterns+=masks.size;
 let alt=range(N).map(i=>i%2===0);
 for(let ms of masks){let m=[...ms].map(Number);let components=m.reduce((s,z,i)=>s+(z&&(i===0||!m[i-1])?1:0),0);assert(components<=2);for(let i=0;i<N;i++)for(let j=i;j<N;j++){let I=range(j-i+1).map(k=>k+i).filter(k=>m[k]);if(I.every(k=>alt[k]))assert(I.length<=2);result.exactWindowChecks++}}
 for(let E of [[],[0],[1],[1,3],[0,1,2],[N-1,N-2,N-3]]){let t=range(N).filter(i=>!E.includes(i)),com=t.reduce((s,z,i)=>s+(alt[z]&&(i===0||!alt[t[i-1]])?1:0),0);assert(com>=N/2-E.length);result.exceptionPatterns++}
 let cover=new Set();for(let i=0;i<N;i+=4){let j=Math.min(i+2,N-2),x=a[i].add(a[i+1]).div(2),y=j>i?a[j-1].add(a[j]).div(2):x;for(let k=i;k<=j;k++)if(a[k].sub(x).mul(a[k].sub(y)).cmp(0)>0)cover.add(k);result.constructiveWindowChecks++}assert(range(N).every(i=>cover.has(i)===alt[i]));
 result.instances.push({N,log2B:b,minExactWindows:Math.ceil(N/4),noncoplanar:true,noncospherical:true});
}
for(let [n,b] of [[8,3],[12,16],[12,64],[10,180],[14,24]])run(n,b);console.log(JSON.stringify(result,null,2));
