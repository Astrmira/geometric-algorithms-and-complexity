// Fixed three-phase basis-switch exact truth-table control, no raw stock.
const P=[(x,y,z)=>x&y&z,(x,y,z)=>x|y|z,(x,y,z)=>(x&y)|(x&z)|(y&z),(x,y,z)=>x^y^z];
const names=["A","O","M","X"];
const R1=[0,1,2,3,4,5,6,7].filter(x=>x!==0&&x!==3);
const R2=[0,1,2,3,4,5,6,7].filter(x=>x!==1&&x!==4);
function pres(R,p){for(const a of R)for(const b of R)for(const c of R){
 let y=0;for(let i=0;i<3;i++)y|=P[p[i]]((a>>i)&1,(b>>i)&1,(c>>i)&1)<<i;
 if(!R.includes(y))return false;
}return true;}
const all=Array.from({length:64},(_,i)=>[i&3,(i>>2)&3,(i>>4)&3]);
const T1=all.filter(p=>pres(R1,p)),T2=all.filter(p=>pres(R2,p));
if(!T1.length||!T2.length||all.some(p=>pres(R1,p)&&pres(R2,p)))throw Error("standard control failed");
const intersect=R1.filter(x=>R2.includes(x));
const base=intersect[0],B=[0,0,0];for(let x of intersect){let v=x^base;for(let i=2;i>=0;i--)if(v>>i&1){if(B[i])v^=B[i];else{B[i]=v;break;}}}
if(B.filter(Boolean).length!==3)throw Error("affine hull not full");
const toOld=t=>{let h=t&1,g=(t>>1)&1,q=(t>>2)&1;return (q^h^g)|(h<<1)|(g<<2)};
const newR1=Array.from({length:8},(_,i)=>i).filter(t=>R1.includes(toOld(t)));
const newR2=Array.from({length:8},(_,i)=>i).filter(t=>R2.includes(toOld(t)));
if(!pres(newR1,[1,1,3])||!pres(newR2,[1,1,3]))throw Error("basis switch failed");
for(let s=0;s<8;s++){
 const e0=s&1,e1=s>>1&1,e2=s>>2&1,q=e0^e1^e2;
 const A=[1^e2,1^e0^e1,1^q],C=[1^e1,e0^e2,q];
 if((A.reduce((a,b)=>a+b,0)===1)!==R1.includes(s)||(C.reduce((a,b)=>a+b,0)===1)!==R2.includes(s))throw Error("logical realization failed");
}
console.log(JSON.stringify({T1:T1.map(x=>x.map(i=>names[i]).join("")),T2:T2.map(x=>x.map(i=>names[i]).join("")),intersect,affineRank:3,newR1,newR2,basisTags:"OOX",checks:"PASS"}));