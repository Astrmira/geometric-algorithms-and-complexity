'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtBounds(x){assert(cmp(x,Z)>=0,'positive square root');let D=10n**10n,k=isqrt((x[0]*D*D)/x[1]);return [R(k,D),R(k+1n,D)]}
function lower(c,lo,hi){return mul(c,cmp(c,Z)>=0?lo:hi)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
const K=6,N=1<<(2*K),side=1<<K;
function gf(a,b){let p=0;for(let i=0;i<K;i++){if(b&1)p^=a;b>>=1;a<<=1;if(a&side)a^=0x43}return p}
function maskTransform(t){
 assert(t!==0&&new Set(Array.from({length:side},(_,i)=>gf(t,i))).size===side,'nondegenerate bilinear field mask');
 let A=Array(N);for(let x=0;x<side;x++)for(let y=0;y<side;y++)A[(x<<K)|y]=(pop(x&gf(t,y))%2)?-1:1;
 for(let d=1;d<N;d*=2)for(let i=0;i<N;i+=2*d)for(let j=0;j<d;j++){let u=A[i+j],v=A[i+j+d];A[i+j]=u+v;A[i+j+d]=u-v}
 assert(A.every(x=>Math.abs(x)===side),'every exact Walsh cross coefficient');
 return A;
}
let trans=Array.from({length:16},(_,t)=>t?maskTransform(t):null);
function root(m,a){
 let e=sub(O,a),lo=div(e,R(2*m-1)),hi=div(mul(e,R(m)),R(5*m-4)),
 W=g=>add(div(add(O,a),R(2)),mul(sub(R(2,m),R(3,2)),g)),
 T=g=>add(add(a,div(e,R(m))),mul(R(1-m,m),g)),
 edge=g=>add(a,g),F=g=>sub(mul(W(g),T(g)),sq(edge(g)));
 assert(cmp(F(lo),Z)>0&&cmp(F(hi),Z)<0,'odd root bracket');
 for(let i=0;i<48;i++){let mid=div(add(lo,hi),R(2));if(cmp(F(mid),Z)>0)lo=mid;else hi=mid}
 let Hlo=div(sub(e,hi),R(2)),Hhi=div(sub(e,lo),R(2)),Ulo=mul(R(2*(m-1),m),lo),Uhi=mul(R(2*(m-1),m),hi),
 Dlo=sub(W(hi),edge(hi)),Dhi=sub(W(lo),edge(lo)),resHi=sub(O,W(hi));
 assert(cmp(Dlo,Z)>0&&cmp(Dlo,mul(R(1,11),resHi))>0,'uniform slack 1/11');
 assert(cmp(Hlo,Dhi)>0,'strict h code bound');
 return {lo,hi,Hlo,Hhi,Ulo,Uhi,Dlo,Dhi,resHi};
}
function bank(m,P,a){
 let g=root(m,a),kappa=R(m,m-1),Llo=sqrtBounds(mul(kappa,mul(g.Hlo,g.Ulo)))[0],Lhi=sqrtBounds(mul(kappa,mul(g.Hhi,g.Uhi)))[1];
 let comparisons=0,checks=0,minSlack=null;
 for(let h=0;h<P;h++)for(let i=0;i<h;i++){
   let transform=trans[h^i],matrix=Array.from({length:m+1},(_,u)=>Array.from({length:m+1},(_,v)=>R(transform[u^v],N)));
   let row=Array.from({length:m+1},(_,u)=>div(matrix[u].slice(1).reduce(add,Z),R(m))),
       col=Array.from({length:m+1},(_,v)=>div(matrix.slice(1).reduce((s,x)=>add(s,x[v]),Z),R(m))),
       avg=div(row.slice(1).reduce(add,Z),R(m));
   for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let sign of [-1,1])for(let t of [-1,1]){
     let ch=mul(R(sign*t),matrix[0][0]),
       cl=add(mul(R(sign),sub(matrix[0][y+1],row[0])),mul(R(t),sub(matrix[x+1][0],col[0]))),
       cu=mul(kappa,add(sub(sub(matrix[x+1][y+1],row[x+1]),col[y+1]),avg));
     let val=add(g.Dlo,add(lower(ch,g.Hlo,g.Hhi),add(lower(cl,Llo,Lhi),lower(cu,g.Ulo,g.Uhi))));
     assert(cmp(val,Z)>0,'actual rational orthogonal residual comparison beyond exact optimum threshold');
     minSlack=minSlack?min(minSlack,val):val;comparisons++;
   }
 }
 return {m,r:2*P+1,P,a:fmt(a),p:N,d:m+N,comparisons,minSlack:fmt(minSlack),gamma:[fmt(g.lo),fmt(g.hi)],maxCrossEntry:'1/64'};
}
let banks=[];
for(let m of [3,6,11])for(let P of [2,5,9])for(let a of [R(1,10),R(1,2),R(99,100)])banks.push(bank(m,P,a));
let out={banks:banks.length,maskTransforms:trans.length-1,walshCoefficients:(trans.length-1)*N,actualCrossResidualComparisons:banks.reduce((s,x)=>s+x.comparisons,0),samples:banks};
console.log(JSON.stringify(out,null,2));