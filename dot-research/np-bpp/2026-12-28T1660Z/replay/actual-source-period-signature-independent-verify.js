function verify(src,rec){const {n,rows}=src,counts=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const [v,s] of r)counts[v][s]++;const gauge=counts.map(([a,b])=>Number(b<a)),R=[],C=[],H=[],F=[];for(let j=0;j<rows.length;j++){let p=[],m=[];for(let[v,s]of rows[j])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push([...m,...p]);else if(p.length===1)H.push([...m,...p]);else F.push({r:m,ri:j})}
const bit=Array.from({length:n},(_,i)=>1n<<BigInt(i));const hr=H.map(([a,b,c])=>[bit[a]|bit[b],bit[c]]),cr=C.map(([a,b,c])=>[bit[a],bit[b],bit[c]]),fr=F.map(x=>x.r.reduce((m,i)=>m|bit[i],0n));
function closure(policy){let x=0n;for(let i=0;i<R.length;i++)x|=bit[R[i][policy[i]]];while(true){let y=x;for(let i=0;i<cr.length;i++){let[a,b,c]=cr[i];if(x&a)y|=policy[R.length+i]?c:b}for(let[a,b]of hr)if((x&a)===a)y|=b;if(y===x)break;x=y}return fr.map(f=>(x&f)===f)}
let out=F.map(()=>({binary:new Set,ternary:new Set}));
for(const [which,shifts] of [["binary",rec.binaryShifts],["ternary",rec.ternaryShifts]])for(const h of shifts){const sig=F.map(()=>[]);for(const base of rec.basePolicies){let p=base.slice();if(which==="binary")for(let i=0;i<h.length;i++)p[R.length+i]^=h[i];else for(let i=0;i<h.length;i++)p[i]=(p[i]+h[i])%3;let z=closure(p);for(let i=0;i<z.length;i++)sig[i].push(z[i]?1:0)}for(let i=0;i<zlen(sig);i++)out[i][which].add(sig[i].join(""))}
function zlen(a){return a.length}
for(let i=0;i<out.length;i++)if(out[i].binary.size!==rec.report[i].binaryDistinct||out[i].ternary.size!==rec.report[i].ternaryDistinct)throw Error("different signature lower");
return {seed:src.seed,rows:out.length,allEqual:true,policyEvals:rec.evals,maxIndexLower:Math.max(...rec.report.map(r=>r.indexLower))};
}
if(typeof require!=="undefined"){const f=require("fs"),s=JSON.parse(f.readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map((u,i)=>verify(u,JSON.parse(f.readFileSync(process.argv[i+3],"utf8")))),null,2));}
