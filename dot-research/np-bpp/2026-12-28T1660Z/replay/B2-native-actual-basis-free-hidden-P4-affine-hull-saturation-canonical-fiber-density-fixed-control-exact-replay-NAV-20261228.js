// Basis-free affine saturation hidden-P4 finite controls. No raw.
const P={A:(a,b,c)=>a&b&c,O:(a,b,c)=>a|b|c,M:(a,b,c)=>(a&b)|(a&c)|(b&c),X:(a,b,c)=>a^b^c};
const bit=(x,i)=>(x>>i)&1;
const words=n=>Array.from({length:1<<n},(_,i)=>i);
function preserves(R,tags){for(const a of R)for(const b of R)for(const c of R){let y=0;for(let i=0;i<tags.length;i++)y|=P[tags[i]](bit(a,i),bit(b,i),bit(c,i))<<i;if(!R.includes(y))return false;}return true}
function hull(S,n){if(!S.length)return[];let B=[];for(let s of S){let x=s^S[0];for(let i=n-1;i>=0;i--)if(bit(x,i)){if(B[i])x^=B[i];else{B[i]=x;break}}}let out=[S[0]];for(let b of B.filter(Boolean))out=[...out,...out.map(x=>x^b)];return [...new Set(out)].sort((a,b)=>a-b)}
function satHull(Rs,n){let A=words(n),trace=[A.slice()];for(let changed=true;changed;){changed=false;for(const R of Rs){let H=hull(A.filter(x=>R.includes(x)),n);if(H.length<A.length){A=H;trace.push(A.slice());changed=true}}}return{A,trace}}
const R1=words(3).filter(x=>x!==0&&x!==3),R2=words(3).filter(x=>x!==1&&x!==4);
const toOld=t=>{let h=t&1,g=(t>>1)&1,q=(t>>2)&1;return(q^h^g)|(h<<1)|(g<<2)};
const H1=words(3).filter(t=>R1.includes(toOld(t))),H2=words(3).filter(t=>R2.includes(toOld(t)));
const C1=satHull([R1,R2],3);
if(C1.A.length!==8||R1.includes(0)||!preserves(H1,["O","O","X"])||!preserves(H2,["O","O","X"]))throw Error("basis control");
const canonical=[toOld(3),toOld(7)].sort((a,b)=>a-b);
if(!canonical.every(x=>R1.includes(x)&&R2.includes(x)))throw Error("canonical fiber");
const Mbank=words(2).map(x=>words(2).filter(y=>y!==x));
if(!Mbank.every(R=>preserves(R,["M","M"]))||satHull(Mbank,2).A.length!==4||words(2).some(x=>Mbank.every(R=>R.includes(x))))throw Error("majority boundary");
const A1=[1,3],A2=[0,1,2]; // bit0 guard A, bit1 X.
if(!preserves(A1,["A","X"])||!preserves(A2,["A","X"]))throw Error("A/X closure");
const C2=satHull([A2,A1],2);if(JSON.stringify(C2.A)!=="[1]")throw Error("A/X saturation");
console.log(JSON.stringify({basisStable:C1.A,canonical,majorityStable:satHull(Mbank,2).A,majorityTargets:[],AXTrace:C2.trace,checks:"PASS"}));