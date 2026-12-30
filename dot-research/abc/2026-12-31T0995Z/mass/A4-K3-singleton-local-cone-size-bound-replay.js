/* Exact mass-pattern checks for singleton classes/local cone, and finite stock arithmetic. */
const G=(a,b)=>{a=a<0n?-a:a;return b?G(b,a%b):a};class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}let g=G(a,b);this.a=a/g;this.b=b/g}add(x){return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new Q(this.a*x.a,this.b*x.b)}div(x){return new Q(this.a*x.b,this.b*x.a)}cmp(x){let z=this.a*x.b-x.a*this.b;return z<0n?-1:z>0n?1:0}toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),assert=x=>{if(!x)throw Error("assert")},pop=m=>{let c=0;for(;m;m&=m-1)c++;return c},delta=q(3,14),max=(a,b)=>a.cmp(b)>0?a:b;
let count=0,strongTight=0,weakTight=0,maxRatio=q(0),singleRowChecks=0;
function check(L,r,inside,good,bad){let C=new Map(),out=Array(L).fill(q(0)),loc=Array(r).fill(q(0)),mass=q(0),ig=q(0),one=q(0),zero=false;
let goodClasses=new Set(good.map(x=>x.cl));
for(let i=0;i<good.length;i++)for(let j=i+1;j<good.length;j++)if(good[i].cl!==good[j].cl)assert(good[i].mask&good[j].mask);
for(let x of inside)assert(pop(x.mask)>=2);
for(let x of good){if(!x.mask)zero=true;if(pop(x.mask)===1)one=one.add(x.w)}
if(zero)assert(!inside.length&&goodClasses.size===1);
for(let x of [...inside,...good,...bad]){mass=mass.add(x.w);C.set(x.cl,(C.get(x.cl)||q(0)).add(x.w));for(let j=0;j<L;j++)if(x.mask>>j&1)out[j]=out[j].add(x.w);for(let j=0;j<r;j++)if((x.loc||0)>>j&1)loc[j]=loc[j].add(x.w)}
for(let x of [...inside,...good])ig=ig.add(x.w);
let d=[...C.values(),...out,...loc].reduce(max,q(0));assert(d.a>0n);
assert(one.cmp(d)<=0);singleRowChecks++;
let weak=d.mul(q(L+r)),strong=d.mul(q(2*r+L+1,2));assert(mass.cmp(weak)<=0&&mass.cmp(strong)<=0);assert(ig.cmp(d.mul(q(L+1,2)))<=0);
if(mass.cmp(weak)===0)weakTight++;if(mass.cmp(strong)===0)strongTight++;maxRatio=max(maxRatio,mass.div(strong));count++;
}
let rng=123456789;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
let w=()=>q(1+rand(8),13);
for(let L=1;L<=4;L++)for(let r=0;r<=3;r++){
 let all=(1<<L)-1;for(let a=1;a<=all;a++)for(let b=1;b<=all;b++)for(let c=1;c<=all;c++)if((a&b)&&(a&c)&&(b&c)){
 let good=[{cl:0,mask:a,w:w()},{cl:1,mask:b,w:w()},{cl:2,mask:c,w:w()}],inside=L>1?[{cl:3,mask:3,w:w()}]:[],bad=Array.from({length:r},(_,j)=>({cl:4+j,mask:0,loc:1<<j,w:w()}));check(L,r,inside,good,bad)}
 // one good class with many distinct singleton misses, possible only with no conflicting other class; inside rows still >=2.
 let good=Array.from({length:L},(_,j)=>({cl:0,mask:1<<j,w:w()})),inside=L>1?[{cl:1,mask:all,w:w()}]:[],bad=Array.from({length:r},(_,j)=>({cl:2+j,mask:0,loc:1<<j,w:w()}));check(L,r,inside,good,bad);
 check(L,r,[],[{cl:0,mask:0,w:q(1)}],Array.from({length:r},(_,j)=>({cl:1+j,mask:0,loc:1<<j,w:q(1)})));
}
// Exact small-stock threshold parameter control (q>=4 at delta<=3/14).
let cases=0,uniformCases=0,Nmin=99,Umin=99,first=null,ufirst=null;
for(let N=1;N<=30;N++)for(let n=4;n<=N;n++)for(let b=4;b<=n-3;b++){cases++;if(delta.mul(q(N-b)).cmp(q(2))<0)continue;if(delta.mul(q(n+b+3)).cmp(q(4))<0)continue;if(N<Nmin){Nmin=N;first={N,n,q:b}}}
assert(Nmin===14);
for(let N=1;N<=30;N++)for(let n=10;n<=N;n++)for(let miss=2;miss<=Math.floor(3*n/14);miss++){uniformCases++;
 if(miss<=2&&n>=6&&n*(n-1)/2>3*n-6)continue;if(miss<=3&&n>=11&&n*(n-1)/2>6*n-18)continue;
 let d=q(miss,n);for(let b=0;b<=n-3;b++){if(q(b).cmp(q(n-3*miss+3))<0)continue;if(d.mul(q(N-b)).cmp(q(2))<0)continue;if(N<Umin){Umin=N;ufirst={N,n,miss,q:b}}}}
assert(Umin===20);
// General finite parity inequality: solve necessary q inequalities on a dense rational grid.
let parity=0;for(let N=5;N<=80;N++)for(let j=1;j<250;j++){let d=q(j,1000);for(let b=2;b<=N-3;b++){if(d.mul(q(N-b)).cmp(q(2))<0||d.mul(q(b+6)).cmp(q(2))<=0)continue;
let target=N%2?q(4,N+5):q(4,N+6);assert(N%2?d.cmp(target)>=0:d.cmp(target)>0);parity++}}
const R={massBanks:count,strongTight,weakTight,singleRowChecks,maxRatio:String(maxRatio),cases,uniformCases,Nmin,first,Umin,ufirst,parity};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("singletonMassResult",R);text(R)}
