"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s};
function ids(x){let a=[];for(let i=0;x;x>>>=1,i++)if(x&1)a.push(i);return a}
function comb(n,k){let arr=[];if(k===0)return[0];for(let x=(1<<k)-1;x<(1<<n);){arr.push(x);let u=x&-x,v=x+u;x=v+(((v^x)/u)>>2)}return arr}
let seed=18861723;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k}
function base(r){let D=new Map;for(let F of comb(r+1,r)){let i=ids(((1<<(r+1))-1)^F)[0];D.set(F,i===r?1:(r-i)%2?-1:1)}return {r,n:r+1,D}}
function at(D,Y,i){if(Y&(1<<i))return 0;return D.get(Y|(1<<i))*(pc(Y&~((1<<(i+1))-1))%2?-1:1)}
function ext(M,I,ss){let {r,n,D}=M,A=new Map(D);for(let F of comb(n,r-1)){let s=0;for(let j=0;j<r&&!s;j++)s=ss[j]*at(D,F,I[j]);ck(s!==0,"lex determinant");A.set(F|(1<<n),s)}return {r,n:n+1,D:A}}
function pair(M,I,ss){let p=ext(M,I,ss);return ext(p,[M.n,...I.slice(0,-1)],Array(M.r).fill(-1))}
function count(M){let {r,n,D}=M,N=(1<<n)-1,m=(n-r-1)/2,mp=new Map;for(let Z of comb(n,r-1)){let p=0;for(let i of ids(N^Z))if(at(D,Z,i)>0)p|=1<<i;ck(pc(p)===m+1,"balance");
  for(let X=Z;;X=(X-1)&Z){let T=p|X,k=Math.min(T,N^T),s=mp.get(k);if(s){s.c++;s.E|=Z}else mp.set(k,{c:1,E:Z});if(!X)break}
 }
 let rr=Array(n).fill(0),aa=Array(n).fill(0),Rlist=[],s=0;for(let [T,{c,E}] of mp)if(c===r){ck(pc(E)===r&&(E&T)===E||pc(E)===r&&!(E&T));let A=E&T?N^T:T,R=N^A^E;ck(pc(A)===m+1&&pc(R)===m);for(let i of ids(R))rr[i]++;for(let i of ids(A))aa[i]++;s++;Rlist.push(R)}
 ck(s>=n);return {s,rr,aa,Rlist}
}

const R=3,N=8,NN=(1<<N)-1,bases=comb(N,R),idx=new Map(bases.map((F,i)=>[F,i])),all=(1n<<BigInt(bases.length))-1n;
function bits(M){let b=0n;for(let [F,s] of M.D)if(s<0)b|=1n<<BigInt(idx.get(F));return b}
function norm(x){return x&1n?all^x:x}
function sign(b,F){return b&(1n<<BigInt(idx.get(F)))?-1:1}
function ch(b,S,a,c){let x=S|(1<<a),y=x|(1<<c);return sign(b,y)*(pc(S&~((1<<(a+1))-1))%2?-1:1)*(pc(x&~((1<<(c+1))-1))%2?-1:1)}
function invalid(b){for(let S of comb(N,R-2))for(let T of comb(N,4))if(!(S&T)){let [a,c,d,e]=ids(T),x=ch(b,S,a,c)*ch(b,S,d,e),y=-ch(b,S,a,d)*ch(b,S,c,e),z=ch(b,S,a,e)*ch(b,S,c,d);if(x===y&&y===z)return {S:ids(S),four:ids(T),sign:x}}return null}
function isFacet(b,U){let s=0;for(let i of ids(U)){let z=sign(b,U^(1<<i))*(pc(U&((1<<i)-1))%2?-1:1);if(s&&s!==z)return false;s=z}return true}
const masks=comb(N,R+1),smasks=new Map(masks.map(U=>[U,ids(U).reduce((s,i)=>s|(1n<<BigInt(idx.get(U^(1<<i)))),0n)]));
const pairs=[];for(let U of masks)for(let V of masks)if(U<V&&pc(U&V)===R)pairs.push([U,V,smasks.get(U)^smasks.get(V)]);
let bank=new Map,stats={samples:0,banks:0,pairTests:0,actualPairs:0,noIntermediate:null};
for(let trial=0;trial<20000;trial++){let M=base(R),hist=[];for(let m=1;m<=2;m++){let I=[],ss=[];while(I.length<R){let i=rnd(M.n);if(!I.includes(i)){I.push(i);ss.push(rnd(2)?1:-1)}}hist.push([I,ss]);M=pair(M,I,ss)}let b=norm(bits(M));if(!bank.has(b))bank.set(b,hist);stats.samples++}
stats.banks=bank.size;
outer:for(let [b,hist] of bank){for(let [U,V,X] of pairs){let c=norm(b^X),J=bank.get(c);stats.pairTests++;if(!J||b>=c)continue;stats.actualPairs++;
 let f1=isFacet(b,U),f2=isFacet(b,V);ck(f1!==f2,"facet exchange");let F=f1?U:V,mid=b^smasks.get(F),bad=invalid(mid);if(bad){stats.noIntermediate={hist,hist2:J,U:ids(U),V:ids(V),first:ids(F),bad};break outer}
 }}
console.log(JSON.stringify(stats,null,2));
