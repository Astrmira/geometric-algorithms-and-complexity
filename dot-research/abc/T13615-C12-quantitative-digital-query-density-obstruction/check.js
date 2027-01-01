// Exact finite rank-witness prefix subcube and deletion-count controls.
const W=[495,274,431,82,354,16],table=[[0,256,2,0],[274,491,9,1],[495,148,9,2],[488,152,8,3],[495,496,8,4],[274,16,3,5],[424,152,8,6],[354,256,4,7],[495,192,4,8],[431,192,4,9],[495,150,9,10],[492,150,9,11],[384,160,5,12],[96,448,5,13],[428,150,9,14],[274,32,5,48],[495,145,7,16],[480,145,7,17],[495,495,3,18],[448,192,5,19],[416,145,7,20],[368,448,6,21],[384,192,5,22],[495,495,2,40],[495,152,7,24],[480,152,7,25],[274,145,3,37],[384,32,5,36],[416,152,7,28],[256,24,7,34],[431,64,4,33],[495,145,3,32]];
let assertions=0,subcubes=0,queryPairs=0,signs=0,deletedTests=0,killedContexts=0,seed=147258;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const bin=(x,n)=>n?x.toString(2).padStart(n,"0"):"";
const rev=s=>s.split("").reverse().join("");
const D=(s,d)=>s.split("").map(c=>c.repeat(d)).join("");
function mismatch(w,x){for(let i=0;i<w.length;i++)if(w[i]!==x[i])return i+1;return 0}
function mask(S,x,y,L){let m=0;for(let k=0;k<S.length;k++){
  let w=S[k],i=mismatch(w,x),j=mismatch(rev(w),y);
  if(i&&j&&i+j===L&&w[i-1]===w[w.length-j])m|=1<<k;
 }return m}
const S=W.map(w=>bin(w,9));
for(let p=0;p<=3;p++)for(let q=0;q<=3;q++)for(let d=1;d<=4;d++){
 const P=p+q,g=(p+q+d)%4,n=P+18*d+g;
 for(let r=0;r<32;r++){
   const [x,y,L,want]=table[r],L1=P+d*(L-2)+2;
   const X=D(bin(x,9),d),Y=D(bin(y,9),d);
   const A=("?".repeat(p)+X+"?".repeat(L1)).slice(0,L1),
         B=("?".repeat(q)+Y+"?".repeat(L1)).slice(0,L1);
   const fixed=[...A+B].filter(c=>c!=="?").length,f=Math.min(9*d,L1-p)+Math.min(9*d,L1-q);
   ok(fixed===f&&f<=18*d,"fixed bit count");
   let v=2*L1-f,seen=new Set;
   for(let z=0;z<2**v;z++){
     let u=bin(z,v),k=0;
     let a=[...A].map(c=>c==="?"?u[k++]:c).join(""),b=[...B].map(c=>c==="?"?u[k++]:c).join("");
     ok(k===v,"free bit count");ok(!seen.has(a+b),"injective prefix subcube");seen.add(a+b);
     const alpha=a.slice(0,p),beta=rev(b.slice(0,q)),gamma=bin(rnd(2**g),g);
     let stock=S.map(w=>alpha+D(w,d)+gamma+D(w,d)+beta);
     const full=(prefix,code)=>{
       let s=prefix.length<code.length?prefix+code.slice(prefix.length):prefix;
       return s+"0".repeat(n-s.length);
     };
     let aq=full(a,alpha+X),bq=full(b,rev(beta)+Y);
     ok(aq.slice(0,L1)===a&&bq.slice(0,L1)===b,"actual prefix and completion");
     ok(mask(stock,aq,bq,L1)===want,"all prefix completions preserve witness");
     queryPairs++;signs+=6;
   }
   ok(seen.size===2**(2*L1-f),"exact support size");subcubes++;
 }
}
for(let t=0;t<4000;t++){
 const P=rnd(7),g=rnd(7),C=2**P,F=2**g;
 let deleted=0,killed=0,intact=0,rate=rnd(101);
 for(let a=0;a<C;a++){
    let k=0;for(let b=0;b<F;b++){
       let dead=0;for(let i=0;i<6;i++)if(rnd(100)<rate){deleted++;dead++}
       if(!dead)k++;
    }
    intact+=k;if(k===0)killed++;
 }
 ok(killed*F<=deleted,"context deletion cost");
 ok(intact>=Math.max(0,C*F-deleted),"intact copies lower");
 killedContexts+=killed;deletedTests++;
}
console.log(JSON.stringify({scope:"261 uniform labelled prefix subcubes and intact-context inequalities",subcubes,queryPairs,signs,deletedTests,killedContexts,assertions}));
