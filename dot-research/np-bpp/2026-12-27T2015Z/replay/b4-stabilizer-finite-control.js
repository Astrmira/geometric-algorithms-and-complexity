// Exhaustive GF(2) rank-one projector preservation on all reflexive transitive 3x3 structural algebras.
function run(){
const n=3,I=273;
function mul(a,b){let c=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=0;for(let k=0;k<n;k++)v^=((a>>(3*i+k))&(b>>(3*k+j))&1);c|=v<<(3*i+j)}return c}
function rank(a){const r=[a&7,(a>>3)&7,(a>>6)&7];let k=0;for(let p=0;p<3;p++){let j=k;while(j<3&&!((r[j]>>p)&1))j++;if(j===3)continue;[r[j],r[k]]=[r[k],r[j]];for(let q=k+1;q<3;q++)if((r[q]>>p)&1)r[q]^=r[k];k++}return k}
function tr(a){return ((a&1)^((a>>4)&1)^((a>>8)&1))}
function pow(a,e){let b=I;while(e){if(e&1)b=mul(b,a);a=mul(a,a);e>>=1}return b}
function apply(a,v){let x=0;for(let i=0;i<3;i++){let z=(a>>(3*i))&v&7;let p=(z^(z>>1)^(z>>2))&1;x|=p<<i}return x}
let algebras=0,corners=0,witnesses=0,validSplits=0,rank1=0;
for(let mask=0;mask<512;mask++){if((mask&I)!==I)continue;let trans=true;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(((mask>>(3*i+j))&1)&&((mask>>(3*j+k))&1)&&!((mask>>(3*i+k))&1))trans=false;if(!trans)continue;algebras++;
let A=[];for(let a=mask;;a=(a-1)&mask){A.push(a);if(a===0)break}
const idem=A.filter(e=>mul(e,e)===e);const memo=new Map([[0,true]]);
function decomposable(e){if(memo.has(e))return memo.get(e);if(rank(e)===1){memo.set(e,true);return true}const ok=idem.some(p=>rank(p)===1&&mul(e,p)===p&&mul(p,e)===p&&decomposable(e^p));memo.set(e,ok);return ok}
for(const E of idem){if(!decomposable(E))throw Error("corner not decomposable");if(rank(E)===1)rank1++;if(rank(E)<2)continue;corners++;
const basis=[];for(let j=0;j<3;j++){const v=apply(E,1<<j);if(v&&!basis.reduce((s,w)=>s.flatMap(x=>[x,x^w]),[0]).includes(v))basis.push(v)}
const probes=[...basis];for(let i=0;i<basis.length;i++)for(let j=i+1;j<basis.length;j++)probes.push(basis[i]^basis[j]);
let found=0;for(const T of A){if(mul(mul(E,T),E)!==T||tr(T)!==1||!probes.some(v=>apply(T,v)===0))continue;found++;witnesses++;
const Q=pow(T,168);if(Q===0||Q===E||mul(Q,Q)!==Q||mul(Q,E)!==Q||mul(E,Q)!==Q||rank(Q)>=rank(E)||!decomposable(Q)||!decomposable(E^Q))throw Error("split invalid");validSplits++;
}if(!found)throw Error("no witness");
}}
return {algebras,corners,rank1,witnesses,validSplits,scope:"finite GF(2) structural-algebra control only; not source feasibility"};
}
run()
