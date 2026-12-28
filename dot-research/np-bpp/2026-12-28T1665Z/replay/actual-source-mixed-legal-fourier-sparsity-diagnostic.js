function fourierDiagnostic(input,configs=[[5,3],[7,3],[7,4]]) {
 const {n,rows,seed}=input,cs=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)cs[v][s]++;
 const gauge=cs.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];for(let ri=0;ri<rows.length;ri++){const p=[],m=[];for(const[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push([...m,...p]);else if(p.length===1)H.push([...m,...p]);else F.push({r:m,ri})}
 let state=(seed^0x143b9f1b)>>>0;function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0}function mode(k){let x,L=Math.floor(4294967296/k)*k;do{x=rng()}while(x>=L);return x%k}
 const result=[];
 for(const [a,b]of configs){const L=2**a*3**b, Bh=Array.from({length:C.length},()=>Array.from({length:a},()=>mode(2))),Th=Array.from({length:R.length},()=>Array.from({length:b},()=>mode(3))),dims=[...Array(a).fill(2),...Array(b).fill(3)],bins=Array.from({length:F.length+1},()=>new Uint8Array(L));
 let good=0,qsum=0;
 for(let z=0;z<L;z++){let t=z,u=dims.map(d=>{let r=t%d;t=Math.floor(t/d);return r});let p=Th.map(h=>h.reduce((v,x,j)=>v+x*u[a+j],0)%3).concat(Bh.map(h=>h.reduce((v,x,j)=>v+x*u[j],0)%2));let x=new Uint8Array(n);for(let i=0;i<R.length;i++)x[R[i][p[i]]]=1;let change=true;while(change){change=false;for(let i=0;i<C.length;i++){const[A,B,D]=C[i],v=p[R.length+i]?D:B;if(x[A]&&!x[v]){x[v]=1;change=true}}for(let[A,B,D]of H)if(x[A]&&x[B]&&!x[D]){x[D]=1;change=true}}
 let q=0;for(let i=0;i<F.length;i++)if(F[i].r.every(v=>x[v])){q++;bins[i][z]=1}let direct=0;for(const row of rows)if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))direct++;if(q!==direct)throw Error('direct source mismatch');qsum+=q;if(!q){good++;bins[F.length][z]=1}}
 const counts=bins.map(data=>{let stride=1;for(const d of dims){for(let base=0;base<L;base+=stride*d)for(let j=0;j<stride;j++){let i=base+j,A=data[i],B=data[i+stride];if(d===2){data[i]=(A+B)%7;data[i+stride]=(A+7-B)%7;}else{let E=data[i+2*stride];data[i]=(A+B+E)%7;data[i+stride]=(A+4*B+2*E)%7;data[i+2*stride]=(A+2*B+4*E)%7;}}stride*=d}return data.reduce((s,v)=>s+Number(v!==0),0)});
 result.push({a,b,L,good,qsum,originalClauseChecks:L*rows.length,binaryHash:Bh,ternaryHash:Th,rowSupportLower:F.map((f,i)=>({row:f.ri,s:counts[i]})),globalGoodSupportLower:counts[F.length]});}
 return {seed,n,rootGroups:R.length,binaryGroups:C.length,negativeRows:F.length,result};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(u=>fourierDiagnostic(u)),null,2));}
