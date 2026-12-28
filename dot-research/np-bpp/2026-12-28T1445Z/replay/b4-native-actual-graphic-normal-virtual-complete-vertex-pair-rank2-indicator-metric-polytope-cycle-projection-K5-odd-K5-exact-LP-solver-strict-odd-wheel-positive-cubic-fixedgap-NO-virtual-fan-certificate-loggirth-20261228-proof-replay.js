"use strict";
function parity(x){let p=0;for(;x;x&=x-1n)p^=1;return p}
function rank(A){let b=new Map;for(let x of A)while(x){let j=x.toString(2).length-1;if(b.has(j))x^=b.get(j);else{b.set(j,x);break}}return b.size}
function run(l,J){
 let V=[],rows=[],modules=[],bridges=[],masks=[],name=[];
 function label(n,x){let j=V.length;V.push(j);name.push(n);masks.push(x);return j}
 function row(x){if(new Set(x).size!==3)throw Error("proper");rows.push(x)}
 for(let j=0;j<J;j++){let sp=[],rim=[],gad=[];for(let i=0;i<l;i++)sp.push(label("s"+j+"."+i,1n<<BigInt(j*2*l+i)));
  for(let i=0;i<l;i++){let r=label("r"+j+"."+i,masks[sp[i]]^masks[sp[(i+1)%l]]);rim.push(r);row([sp[i],sp[(i+1)%l],r])
   let t=1n<<BigInt(j*2*l+l+i),z=label("z"+j+"."+i,0n),a=label("a"+j+"."+i,t),b=label("b"+j+"."+i,t),c=label("c"+j+"."+i,t),rp=label("rp"+j+"."+i,masks[r]);gad.push([z,a,b,c,rp]);row([z,a,b]);row([z,a,c]);row([z,b,c]);row([z,r,rp])}
  modules.push({sp,rim,gad})
 }
 for(let j=0;j<J-1;j++){let a=modules[j].sp[0],b=modules[j+1].sp[0],c=label("bridge"+j,masks[a]^masks[b]);row([a,b,c]);bridges.push(c)}
 if(new Set(rows.map(x=>x.slice().sort((a,b)=>a-b).join(","))).size!==rows.length)throw Error("row dup");
 let deg=Array(V.length).fill(0);let R=rows.map(row=>row.reduce((s,j)=>{deg[j]++;return s^(1n<<BigInt(j))},0n));if(rows.some(row=>row.reduce((a,j)=>a^masks[j],0n)!==0n)||rank(R)!==rows.length||rank(masks)!==2*l*J||deg.some(x=>!x))throw Error("rank");
 // Actual high normalized pseudo means represented as twice Pr(y=1)
 let prob=new Map([["0",0]]);for(let M of modules){for(let a of M.sp)prob.set(String(masks[a]),1);for(let a of M.rim)prob.set(String(masks[a]),2);for(let G of M.gad)for(let a of G.slice(1,4))prob.set(String(masks[a]),2)}for(let a of bridges)prob.set(String(masks[a]),2);
 let T=[...new Set(masks.filter(x=>x).map(String))].map(BigInt).sort((a,b)=>a<b?-1:1),set=new Set(T.map(String)),tri=0;
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){let c=T[i]^T[j];if(c>T[j]&&set.has(String(c))){let a=prob.get(String(T[i])),b=prob.get(String(T[j])),d=prob.get(String(c));if(a>b+d||b>a+d||d>a+b||a+b+d!==4)throw Error("not zero local plane");tri++}}
 if(tri!==l*J+J-1)throw Error("extra high triangle");
 for(let row of rows)if(row.reduce((a,j)=>a+prob.get(String(masks[j])),0)!==4)throw Error("row pseudo");
 // Canonical private mode expected physical weight using doubled selected counts
 let doubleW=0;for(let j=0;j<V.length;j++){let y=prob.get(String(masks[j]));doubleW+=3*deg[j]*(2-y)+2*deg[j]*y}if(doubleW!==14*rows.length)throw Error("physical pseudo");
 // Exact logical optimum via each module conditional chosen-spoke min; force gadgets t=1 minimize independently
 let cond=[],fanChecks=0;
 for(let j=0;j<J;j++){let mi=[Infinity,Infinity],ways=[0n,0n];for(let x=0;x<1<<l;x++){let r=Array.from({length:l},(_,i)=>((x>>i)^ (x>>((i+1)%l)))&1),cost=0,uncut=r.reduce((a,b)=>a+1-b,0);for(let i=0;i<l;i++)cost+=(1-r[i])+((x>>i&1)==0&&(x>>((i+1)%l)&1)==0?1:0);
   let pref=0,virt=0;for(let i=1;i<l;i++){pref^=r[i-1];if(i<=l-2){let mismatch=pref^(i&1);if(mismatch&&!r[i])virt+=2}}if(pref!==r[l-1]||uncut-1!==virt)throw Error("fan identity");fanChecks++;
   let b=x&1;if(cost<mi[b]){mi[b]=cost;ways[b]=1n}else if(cost===mi[b])ways[b]++}
  cond.push({min:mi,count:ways.map(String)})
 }
 let optimum=Infinity;for(let t=0;t<1<<J;t++){let z=cond.reduce((a,c,j)=>a+c.min[t>>j&1],0);for(let j=0;j<J-1;j++)if(!(t>>j&1)&&!(t>>(j+1)&1))z++;optimum=Math.min(optimum,z)}if(optimum!==J)throw Error("optimum");
 let known=0n;for(let j=0;j<J;j++){for(let i=0;i<l;i++){if(i%2===0)known|=1n<<BigInt(j*2*l+i);known|=1n<<BigInt(j*2*l+l+i)}}let fail=rows.filter(row=>row.every(j=>!parity(masks[j]&known))).length;if(fail!==J)throw Error("witness");
 return{l,J,logicalLabels:V.length,logicalRows:rows.length,logicalNullity:rank(masks),logicalRank:rank(R),distinctHighNonzero:T.length,completeHighTriangles:tri,allHighLocalZeroPseudo:true,physicalN:21*rows.length,physicalOddPseudoW:doubleW/2,logicalOptimum:optimum,physicalOddQ3:3*optimum,physicalOddMinW:7*rows.length+2*optimum,fanIdentityChecks:fanChecks,conditionalModuleMinima:cond,allWordFailureLower:J,legalGapRatioLower:"2/"+String(63*(5*l+1))}
}
JSON.stringify({cases:[[5,1],[5,2],[7,1]].map(([l,J])=>run(l,J))},null,2)