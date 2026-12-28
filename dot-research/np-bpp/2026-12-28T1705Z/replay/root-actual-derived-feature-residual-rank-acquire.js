function derivedResidualRank(input,rarePolicies=[],sampleCount=768){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];
 for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(let[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push(p);else if(p.length===2)C.push({p,tail:m[0]});else if(p.length===1)H.push({head:p[0],tails:m});else F.push({r:m,ri})}
 const sizes=R.map(()=>3).concat(C.map(()=>2)),G=sizes.length,W=n+F.length,baseMode=Array(G).fill(0),mod=(x,p)=>(x%p+p)%p,dom=[["activation",0,n],["owner",n,W],["combined",0,W]];
 let actualChecks=0,evals=0;function f(p){let x=new Uint8Array(n);for(let i=0;i<R.length;i++)x[R[i][p[i]]]=1;let change=true;while(change){change=false;for(let i=0;i<C.length;i++)if(x[C[i].tail]&&!x[C[i].p[p[R.length+i]]]){x[C[i].p[p[R.length+i]]]=1;change=true}for(let{head,tails}of H)if(!x[head]&&tails.every(v=>x[v])){x[head]=1;change=true}}
 let f=Uint8Array.from(F,z=>Number(z.r.every(v=>x[v]))),q=0;for(let row of rows){actualChecks++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++;}if(q!==f.reduce((a,b)=>a+b,0))throw Error("actual counts");evals++;return Uint8Array.from([...x,...f]);}
 function space(p,d){return {p,d,B:[],meta:[]}}
 function ins(S,v,tag){let a=Uint8Array.from(v,x=>mod(x,S.p));for(let row of S.B){let c=a[row.j];if(!c)continue;for(let k=row.j;k<S.d;k++)a[k]=mod(a[k]-c*row.a[k],S.p)}let j=a.findIndex(x=>x);if(j<0)return false;if(a[j]===2)for(let k=j;k<a.length;k++)a[k]=mod(2*a[k],S.p);S.B.push({j,a});S.B.sort((x,y)=>x.j-y.j);S.meta.push({tag,raw:Array.from(v,x=>mod(x,S.p))});return true}
 const banks={};for(let [name,start,end]of dom)for(let p of [2,3])banks[name+p]={start,end,p,res:space(p,end-start),raw:space(p,end-start),diff:space(p,end-start)};
 const b=f(baseMode);function raw(v,tag){for(let a of Object.values(banks)){const x=v.slice(a.start,a.end);ins(a.raw,x,tag);ins(a.diff,Array.from(x,(z,i)=>z-b[a.start+i]),tag)}}
 function residual(v,p,tag){for(let a of Object.values(banks))if(a.p===p)ins(a.res,v.slice(a.start,a.end),tag)}
 raw(b,{kind:"base"});const single=[],pairs=[];
 for(let i=0;i<G;i++){let s=[new Int8Array(W)];for(let a=1;a<sizes[i];a++){let p=baseMode.slice();p[i]=a;const v=f(p);raw(v,{kind:"single",i,a});s.push(Int8Array.from(v,(x,j)=>x-b[j]))}single.push(s)}
 for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let t=Array.from({length:sizes[i]},()=>Array.from({length:sizes[j]},()=>new Int8Array(W))),c3=new Uint8Array(W);for(let a=1;a<sizes[i];a++)for(let c=1;c<sizes[j];c++){let p=baseMode.slice();p[i]=a;p[j]=c;const v=f(p),tag={kind:"pair",i,j,a,c};raw(v,tag);let rr3=new Int8Array(W);
 for(let z=0;z<W;z++){let q=v[z]-b[z]-single[i][a][z]-single[j][c][z];t[a][c][z]=q;if(a===1&&c===1)c3[z]=mod(q,3);else rr3[z]=q-c3[z]*a*c}
 if(a!==1||c!==1)residual(rr3,3,tag)}
 pairs.push({i,j,t,c3})}
 const afterEdits=Object.fromEntries(Object.entries(banks).map(([k,a])=>[k,a.res.B.length])),edits=evals;let state=(seed^0xaede56b1)>>>0;function rng(p){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%p}
 function process(p,tag){const v=f(p);raw(v,tag);let x=Int32Array.from(b),y=Int32Array.from(b);for(let i=0;i<G;i++)if(p[i])for(let z=0;z<W;z++){x[z]+=single[i][p[i]][z];y[z]+=single[i][p[i]][z]}for(let{i,j,t,c3}of pairs)if(p[i]&&p[j])for(let z=0;z<W;z++){x[z]+=t[p[i]][p[j]][z];y[z]+=c3[z]*p[i]*p[j]}residual(Array.from(v,(a,z)=>a-x[z]),2,tag);residual(Array.from(v,(a,z)=>a-y[z]),3,tag)}
 const checkpoints=[];for(let k=0;k<sampleCount;k++){let p=sizes.map(rng);process(p,{kind:"sample",k,policy:p});if([31,63,127,255,511,767].includes(k))checkpoints.push({k:k+1,ranks:Object.fromEntries(Object.entries(banks).map(([s,a])=>[s,a.res.B.length]))})}for(let i=0;i<rarePolicies.length;i++)process(rarePolicies[i],{kind:"rare",i,policy:rarePolicies[i]});
 const results={};for(let [key,a]of Object.entries(banks)){const {p,res,diff,raw}=a,d=res.d,pivs=new Set(res.B.map(x=>x.j)),ker=[];for(let j=0;j<d;j++)if(!pivs.has(j)){let x=new Uint8Array(d);x[j]=1;for(let k=res.B.length-1;k>=0;k--){let {j:i,a:r}=res.B[k];let sum=0;for(let z=i+1;z<d;z++)sum+=r[z]*x[z];x[i]=mod(-sum,p)}ker.push(Array.from(x))}
 const E=space(p,diff.B.length),nonconst=[];for(let x of ker){let y=diff.B.map(r=>mod(r.a.reduce((s,v,j)=>s+v*x[j],0),p));if(ins(E,y,{}))nonconst.push({coefficients:x.map((z,i)=>z?{index:i+a.start,value:z}:null).filter(Boolean),observedVariations:y.filter(v=>v).length})}
 if(nonconst.length!==diff.B.length-res.B.length)throw Error("rank quotient mismatch");
 results[key]={dimension:d,rawRank:raw.B.length,variationRank:diff.B.length,residualRank:res.B.length,kernelDim:ker.length,nonconstantCandidateDim:nonconst.length,constantOrZeroCandidateDim:ker.length-nonconst.length,nonconstantCandidates:nonconst,kernelBasis:ker,pivotWitnesses:res.meta};
 }
 return {seed,n,negativeOwners:F.map(f=>f.ri),groups:G,edits,sampleCount,rarePolicies:rarePolicies.length,evals,actualChecks,afterEdits,checkpoints,results};
}
if(typeof require!=="undefined"){const fs=require("fs"),s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).sources,rare=JSON.parse(fs.readFileSync(process.argv[3],"utf8")).ownerSearch.map(x=>x.witness?.p).filter(Boolean);console.log(JSON.stringify(s.map((u,i)=>derivedResidualRank(u,i===0?rare:[])),null,2))}
