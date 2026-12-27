'use strict';
// Small dense dual block control D=[I | M2 | M3], 3 regions/6 external OR3 rows.
const r=2,L=3,B=3,p=6,cols=[1,2,3,2,2,1],H=Array.from({length:64},(_,x)=>x).filter(x=>{let s=0;for(let j=0;j<p;j++)if((x>>j)&1)s^=cols[j];return s===0});if(H.length!==16)throw Error("primal dim");
function rank(xs,w=32){let a=xs.slice(),r=0;for(let j=0;j<w;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[r],a[i]]=[a[i],a[r]];for(let k=r+1;k<a.length;k++)if(a[k]&(1<<j))a[k]^=a[r];r++}return r}
let mindiff=99;for(let mask=0;mask<64;mask++){let size=0;for(let t=mask;t;t&=t-1)size++;const rankT=Math.log2(new Set(H.map(x=>x&mask)).size);if(3*rankT<2*size)throw Error("dual packing flexibility");mindiff=Math.min(mindiff,3*rankT-2*size)}
const basis=[];for(const h of H)if(rank([...basis,h],6)>basis.length)basis.push(h);if(basis.length!==4)throw Error("basis");
const normals=Array.from({length:B*p},(_,v)=>basis.reduce((z,h,j)=>z|(((h>>(v%p))&1)<<(4*Math.floor(v/p)+j)),0));
const ext=Array.from({length:6},(_,j)=>Array.from({length:B},(_,b)=>[b*p+(j+b)%p,(j+b*2)%3===0?0:1]));let hall=0;
for(let mask=0;mask<64;mask++){let v=[];for(let j=0;j<6;j++)if(mask&(1<<j))v.push(j);const rr=rank(v.flatMap(j=>ext[j].map(([x])=>normals[x])),12);if(rr<v.length)throw Error("Hall");hall++}
let select=null;for(let k=0;k<3**6&&!select;k++){let t=k,ids=[];for(let j=0;j<6;j++){ids.push(ext[j][t%3]);t=Math.floor(t/3)}if(rank(ids.map(([v])=>normals[v]),12)===6)select=ids}
if(!select)throw Error("no independent transversal");
let assignment=Array(B*p).fill(0),rhs=[1,2,3];for(let b=0;b<B;b++){let word=-1;for(let x=0;x<64;x++){let s=0;for(let j=0;j<p;j++)if((x>>j)&1)s^=cols[j];if(s!==rhs[b])continue;if(select.every(([v,bit])=>Math.floor(v/p)!==b||((x>>(v%p))&1)===bit)){word=x;break}}if(word<0)throw Error("affine pin failed");for(let j=0;j<p;j++)assignment[b*p+j]=(word>>j)&1}
const cnf=ext.map(x=>x.map(y=>y.slice()));let gates=0;function gate(vs,b){gates++;for(let a=0;a<8;a++){let p=0;for(let i=0;i<3;i++)p^=(a>>i)&1;if(p!==b)cnf.push(vs.map((v,i)=>[v,1-((a>>i)&1)]))}}
for(let b=0;b<B;b++)for(let i=0;i<r;i++){const a=[];for(let j=0;j<p;j++)if((cols[j]>>i)&1)a.push(b*p+j);while(a.length>3){const u=a.shift(),v=a.shift(),w=assignment.length;assignment.push(assignment[u]^assignment[v]);gate([u,v,w],0);a.unshift(w)}gate(a,(rhs[b]>>i)&1)}
if(cnf.some(row=>!row.some(([v,t])=>assignment[v]===t)))throw Error("raw source unsatisfied");
const out={r,L,B,primalDimension:basis.length,subsetFlexibilityChecks:64,minimumScaledSlack:mindiff,externalHallChecks:hall,independentTransversal:select,affineRHS:rhs,actualVariables:assignment.length,actualClauses:cnf.length,parityGates:gates,allRawClausesTrue:true,rawRows:cnf,witness:assignment,allPass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
