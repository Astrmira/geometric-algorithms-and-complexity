
const I={codewords:0,minWeight:99,syndromeLeaders:0,designCosets:0,steinerBlocks:0,steinerIncidences:0,steinerReplication:0,weightedBanks:0,weightedCosets:0,directMinima:0,balancedRows:0,radialRows:0,thresholdEquality:0},records=[];let assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
const d=23,t=3,g=(1<<11)|(1<<9)|(1<<7)|(1<<6)|(1<<5)|(1<<1)|1;
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function rem(x){for(let i=22;i>=11;i--)if((x>>>i)&1)x^=g<<(i-11);return x;}
function combAtoms(A,k,fn,start=0,mask=0){if(!k){fn(mask);return;}for(let i=start;i<=A.length-k;i++)combAtoms(A,k-1,fn,i+1,mask|A[i]);}
let C=[],hist=new Map;
for(let m=0;m<1<<12;m++){let c=0;for(let j=0;j<12;j++)if((m>>j)&1)c^=g<<j;chk(rem(c)===0,"Golay polynomial multiple");let w=pc(c);if(c)I.minWeight=Math.min(I.minWeight,w);hist.set(w,(hist.get(w)||0)+1);C.push(c);I.codewords++;}
chk(new Set(C).size===4096&&I.minWeight===7,"Golay code size and min weight");
let atoms=Array.from({length:d},(_,i)=>1<<i),leader=new Int32Array(1<<11).fill(-1);
for(let k=0;k<=3;k++)combAtoms(atoms,k,F=>{let s=rem(F);chk(leader[s]===-1,"perfect error syndrome uniqueness");leader[s]=F;I.syndromeLeaders++;});
chk([...leader].every(x=>x>=0),"perfect syndrome exhaustion");
for(let s=1;s<leader.length;s++){
 let I0=leader[s],k=pc(I0),ell=t-k+1,L=2*t-k+1,out=atoms.filter(b=>!(I0&b)),blocks=[],count=new Map,repl=new Int32Array(d);
 for(let c of C){let F=I0^c,j=pc(F&I0),n=pc(F&~I0);if(c)chk(n>=L+j,"code distance outside bound");if(j===0&&n===L){
   blocks.push(F);I.steinerBlocks++;let bits=out.filter(b=>F&b);
   for(let b of bits)repl[31-Math.clz32(b)]++;
   combAtoms(bits,ell,V=>{count.set(V,(count.get(V)||0)+1);I.steinerIncidences++;});
 }}
 let Vct=0;combAtoms(out,ell,V=>{chk(count.get(V)===1,"Steiner unique local block");Vct++;});
 chk(count.size===Vct,"no other block subsets");
 let rr=repl[31-Math.clz32(out[0])];for(let b of out){chk(repl[31-Math.clz32(b)]===rr,"regular design replication");I.steinerReplication++;}
 let expected=k===1?77:k===2?21:5;chk(blocks.length===expected,"design exact block number");I.designCosets++;
}
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z>0n?1:z<0n?-1:0;}
let seed=35872;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
let syn=atoms.map(rem);
function minDP(w){let D=new Float64Array(1<<11).fill(Infinity);D[0]=0;for(let i=0;i<d;i++){let next=D.slice();for(let s=0;s<D.length;s++){let v=D[s]+w[i],j=s^syn[i];if(v<next[j])next[j]=v;}D=next;}return D;}
function wsum(w,F){let s=0;for(let i=0;i<d;i++)if((F>>i)&1)s+=w[i];return s;}
function required(w,cost){let W=w.reduce((a,b)=>a+b,0),N=w.reduce((a,b)=>a+b*b,0);chk(4*cost<=W,"cost under quarter");return q(8*cost*(W-2*cost),d*N);}
function radial(w,cost,delta){let W=q(w.reduce((a,b)=>a+b,0)),N=q(w.reduce((a,b)=>a+b*b,0)),g=sub(W,q(2*cost)),A=mul(delta,N),disc=sub(mul(W,W),mul(A,q(d)));if(cmp(disc,Z)<=0)return true;let z=sub(mul(q(2),g),W),safe=cmp(z,Z)>=0&&cmp(mul(z,z),disc)>=0,t=div(W,A);if(cmp(g,Z)>0){let b=div(q(d),mul(q(2),g));if(cmp(t,b)>0)t=b;}let val=add(sub(mul(A,mul(t,t)),mul(q(2),mul(W,t))),q(d));chk(safe===(cmp(val,Z)>=0),"actual weighted radial quadratic");I.radialRows++;return safe;}
let threshold=q(384,437),below=q(383,437),above=q(385,437);
for(let b=0;b<40;b++){
 let w=Array.from({length:d},()=>rnd(100)),D=minDP(w),W=w.reduce((a,b)=>a+b,0);I.weightedBanks++;
 for(let s=1;s<D.length;s++){let I0=leader[s],k=pc(I0),L=2*t-k+1,x=wsum(w,I0),cost=D[s];chk(cost<=x&&cost*(d-k)<=L*(W-x),"Golay weighted Steiner bound");let R=required(w,cost);chk(cmp(R,threshold)<=0&&radial(w,cost,threshold),"all actual syndrome weighted thresholds");I.weightedCosets++;
  if(s%97===b%97){let c0=Infinity;for(let c of C)c0=Math.min(c0,wsum(w,I0^c));chk(c0===cost,"independent actual codeword min");I.directMinima++;}
 }
}
for(let k of [1,2,3]){
 let I0=(1<<k)-1,s=rem(I0);chk(leader[s]===I0,"specific actual leader");
 let xs=[q(0),q(k,d),q(1,7),q(147,1000),q(185,1000),q(1,6),q(2*t-k+1,d-k+2*t-k+1),q(1,2),O];
 for(let x of xs){
  let A=x[0]*B(d-k),b=(x[1]-x[0])*B(k),w=Array.from({length:d},(_,i)=>Number(i<k?A:b)),D=minDP(w),cost=D[s],L=2*t-k+1,expected=Math.min(k*Number(A),L*Number(b));chk(cost===expected,"balanced group exact weighted optimum");
  let R=required(w,cost),flags=[below,threshold,above].map(delta=>{let z=radial(w,cost,delta);chk(z===(cmp(delta,R)>=0),"balanced actual threshold iff");return z;});
  if(k===3&&cmp(x,q(1,6))===0){chk(cmp(R,threshold)===0&&flags.join()==="false,true,true","exact Golay threshold equality");I.thresholdEquality++;}
  records.push({k,x:x.map(String),R:R.map(String),flags});I.balancedRows++;
 }
}
console.log(JSON.stringify({I,assertions,hist:[...hist.entries()].sort((a,b)=>a[0]-b[0]),records},null,2));
