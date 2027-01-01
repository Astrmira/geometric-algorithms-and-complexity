// Packet 260 exact projective-shatter witness, AP propagation and physical dependence controls.
const W=[495,274,431,82,354,16],table=[[0,256,2,0],[274,491,9,1],[495,148,9,2],[488,152,8,3],[495,496,8,4],[274,16,3,5],[424,152,8,6],[354,256,4,7],[495,192,4,8],[431,192,4,9],[495,150,9,10],[492,150,9,11],[384,160,5,12],[96,448,5,13],[428,150,9,14],[274,32,5,48],[495,145,7,16],[480,145,7,17],[495,495,3,18],[448,192,5,19],[416,145,7,20],[368,448,6,21],[384,192,5,22],[495,495,2,40],[495,152,7,24],[480,152,7,25],[274,145,3,37],[384,32,5,36],[416,152,7,28],[256,24,7,34],[431,64,4,33],[495,145,3,32]];
let assertions=0,baseSigns=0,padSigns=0,apSigns=0,apBanks=0,missingOriginal=0,disjointCopies=0,dependenceBanks=0,rankDeficient=0,seed=0x2897c1;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const bin=(x,n)=>x.toString(2).padStart(n,"0");
const rev=s=>s.split("").reverse().join("");
const D=(s,d)=>s.split("").map(x=>x.repeat(d)).join("");
const bits=n=>Array.from({length:n},()=>String(rnd(2))).join("");
function mismatch(w,x){for(let i=0;i<w.length;i++)if(w[i]!==x[i])return i+1;return 0}
function hit(w,x,y,L){let i=mismatch(w,x),j=mismatch(rev(w),y);return i>0&&j>0&&i+j===L&&w[i-1]===w[w.length-j]}
function mask(S,x,y,L){let m=0;for(let i=0;i<S.length;i++)if(hit(S[i],x,y,L))m|=1<<i;return m}
const S=W.map(w=>bin(w,9));let classMask=0;
for(let p=0;p<32;p++){
 const [x,y,L,m]=table[p],u=bin(x,9),v=bin(y,9);
 ok(mask(S,u,v,L)===m,"exact six-label row");
 ok((m&32?63^m:m)===p,"projective class");classMask|=1<<p;
 for(let i=0;i<6;i++){baseSigns++;if(!mismatch(S[i],u)||!mismatch(rev(S[i]),v))missingOriginal++;}
}
ok(classMask===-1,"all 32 classes");
for(let pad=0;pad<=24;pad++){
 const prefix=bits(pad),B=S.map(w=>prefix+w);
 for(let p=0;p<32;p++){
   const [x,y,L,m]=table[p];ok(mask(B,prefix+bin(x,9),bin(y,9)+bits(pad),L+pad)===m,"common left padding");padSigns+=6;
 }
}
function apBank(p,q,d,g,alpha,beta,gamma){
 const n=p+q+18*d+g;
 const stock=S.map(w=>alpha+D(w,d)+gamma+D(w,d)+beta);
 for(let j=0;j<32;j++){
   const [x,y,L,m]=table[j],L1=p+q+d*(L-2)+2;
   const X=alpha+D(bin(x,9),d)+bits(n-p-9*d);
   const Y=rev(beta)+D(bin(y,9),d)+bits(n-q-9*d);
   ok(L1>=2&&L1<=n,"capacity");
   ok(mask(stock,X,Y,L1)===m,"exact AP class propagation");
   apSigns+=6;
 }
 apBanks++;return stock;
}
for(let d=1;d<=7;d++)for(let p=0;p<=5;p++)for(let q=0;q<=5;q++)for(let g=0;g<=5;g++){
 apBank(p,q,d,g,bits(p),bits(q),bits(g));
}
for(let d=1;d<=3;d++)for(let p=0;p<=3;p++)for(let q=0;q<=3;q++)for(let g=0;g<=3;g++){
 let bank=new Set;
 for(let a=0;a<2**p;a++)for(let b=0;b<2**q;b++)for(let c=0;c<2**g;c++){
   const A=p?bin(a,p):"",B=q?bin(b,q):"",C=g?bin(c,g):"";
   for(const v of S){let w=A+D(v,d)+C+D(v,d)+B;ok(!bank.has(w),"disjoint witness");bank.add(w)}
   disjointCopies++;
 }
 ok(bank.size===6*2**(p+q+g),"exact disjoint count");
}
// Exact determinant proof replay on independently generated true 3D stocks.
function det(A){
 let n=A.length;if(n===0)return 1n;
 if(n===1)return A[0][0];
 let x=0n;for(let i=0;i<n;i++)if(A[0][i])x+=(i&1?-1n:1n)*A[0][i]*det(A.slice(1).map(r=>r.filter((_,j)=>i!==j)));
 return x;
}
for(let t=0;t<800;t++){
 const P=Array.from({length:6},()=>Array.from({length:3},()=>BigInt(rnd(17)-8)));
 const Z=P.map(a=>[1n,...a,a.reduce((s,x)=>s+x*x,0n)]);
 const A=Array.from({length:5},(_,i)=>Z.map(z=>z[i]));
 const lam=Array.from({length:6},(_,j)=>(j&1?-1n:1n)*det(A.map(r=>r.filter((_,i)=>i!==j))));
 if(lam.every(x=>x===0n)){rankDeficient++;continue}
 for(let i=0;i<5;i++)ok(A[i].reduce((s,x,j)=>s+x*lam[j],0n)===0n,"exact physical lift null relation");
 let m=lam.reduce((s,x,i)=>s|((x>0n?1:0)<<i),0),p=m&32?63^m:m;
 const q=table[p][3];ok(q===m||q===(63^m),"forbidden sign class covered");
 const T=lam.reduce((s,x,i)=>s+((q>>>i)&1?x:-x),0n),norm=lam.reduce((s,x)=>s+(x<0n?-x:x),0n);
 ok(norm>0n&&(T===norm||T===-norm),"strict same sign or opposite sign contradiction");
 dependenceBanks++;
}
console.log(JSON.stringify({scope:"260 exact projective rank obstruction, AP bit propagation, disjoint witnesses, physical dependence",baseSigns,padSigns,apSigns,apBanks,missingOriginal,disjointCopies,dependenceBanks,rankDeficient,assertions}));
