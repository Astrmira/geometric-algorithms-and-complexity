function diagnostic(input,baseCount=64,shiftCount=256){
 const {n,rows,seed}=input,cs=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)cs[v][s]++;const gauge=cs.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];for(let ri=0;ri<rows.length;ri++){const row=rows[ri],p=[],m=[];for(const[v,s]of row)(s===gauge[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push([...m,...p]);else if(p.length===1)H.push([...m,...p]);else F.push({r:m,ri})}
 let state=(seed^0x381c2ef7)>>>0;function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0}function mode(k){let x,L=Math.floor(4294967296/k)*k;do{x=rng()}while(x>=L);return x%k}
 const sizes=[...R.map(()=>3),...C.map(()=>2)],B=Array.from({length:baseCount},()=>sizes.map(mode));
 const zsh=[R.map(()=>0)],ysh=[C.map(()=>0)];for(let j=1;j<shiftCount;j++){zsh.push(R.map(()=>mode(3)));ysh.push(C.map(()=>mode(2)))}
 function closure(p){let x=new Uint8Array(n);for(let i=0;i<R.length;i++)x[R[i][p[i]]]=1;let change=true;while(change){change=false;for(let i=0;i<C.length;i++){const[a,b,c]=C[i],v=p[R.length+i]?c:b;if(x[a]&&!x[v]){x[v]=1;change=true}}for(let[a,b,c]of H)if(x[a]&&x[b]&&!x[c]){x[c]=1;change=true}}
 let q=0,mask=0n;for(let i=0;i<F.length;i++)if(F[i].r.every(v=>x[v])){q++;mask|=1n<<BigInt(i)}let direct=0;for(const row of rows)if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))direct++;if(q!==direct)throw Error("source mismatch");return mask}
 let banks=F.map(()=>({y:new Set,z:new Set})),check=0;
 for(const [field,sh] of [["y",ysh],["z",zsh]])for(let h of sh){let sig=F.map(()=>0n);for(let j=0;j<B.length;j++){let p=B[j].slice();if(field==="y")for(let i=0;i<h.length;i++)p[R.length+i]^=h[i];else for(let i=0;i<h.length;i++)p[i]=(p[i]+h[i])%3;let a=closure(p);check++;for(let i=0;i<F.length;i++)if(a>>BigInt(i)&1n)sig[i]|=1n<<BigInt(j)}for(let i=0;i<F.length;i++)banks[i][field].add(sig[i].toString(16))}
 function ceilLog(n,b){let r=0,s=1;while(s<n){s*=b;r++}return r}
 const report=banks.map((b,i)=>({row:F[i].ri,binaryDistinct:b.y.size,ternaryDistinct:b.z.size,r2Lower:ceilLog(b.y.size,2),r3Lower:ceilLog(b.z.size,3),indexLower:2**ceilLog(b.y.size,2)*3**ceilLog(b.z.size,3)}));return{seed,n,rootGroups:R.length,binaryGroups:C.length,negativeRows:F.length,baseCount,shiftCount,evals:check,originalClauseChecks:check*rows.length,report,basePolicies:B,binaryShifts:ysh,ternaryShifts:zsh}
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(u=>diagnostic(u)),null,2));}
