// Independent existential control: enumerate every owner chart and bad-row seed subset,
// then compare closure outcome satisfaction sets to ALL target assignments.
const rows=Array.from({length:8},(_,s)=>[1,2,3].map((v,j)=>(s>>j)&1?v:-v));
const ok=(l,w)=>Boolean((w>>(Math.abs(l)-1))&1)===(l>0);
const sm=(R,w)=>R.reduce((a,r,i)=>a+Number(r.some(l=>ok(l,w)))*(1<<i),0);
let stocks=0,tuples=0,chartChecks=0,seedChecks=0,satTuples=0;
for(let mask=0;mask<256;mask++){const R=rows.filter((_,i)=>(mask>>i)&1);if(R.length!==5||[1,2,3].some(v=>![2,3].includes(R.filter(row=>row.includes(v)).length)))continue;stocks++;
for(let w=0;w<8;w++){const old=sm(R,w),bad=31^old;const outMasks=new Set(),allBadOut=new Set();for(let c=0;c<3**5;c++){let q=c;const O=R.map(row=>{let l=row[q%3];q=Math.floor(q/3);return l;});chartChecks++;for(let X=bad;;X=(X-1)&bad){let F=0;for(let i=0;i<5;i++)if((X>>i)&1)F|=1<<(Math.abs(O[i])-1);let saved;do{saved=F;for(let i=0;i<5;i++)if((old>>i)&1&&!ok(O[i],w)&&R[i].filter(l=>ok(l,w)).every(l=>F>>(Math.abs(l)-1)&1))F|=1<<(Math.abs(O[i])-1);}while(saved!==F);const m=sm(R,w^F);outMasks.add(m);if(X===bad)allBadOut.add(m);seedChecks++;if(X===0)break;}}
for(let t=0;t<8;t++){const m=sm(R,t);if(![...outMasks].some(x=>(x&m)===m))throw Error("missing target");if(m===31){satTuples++;if(!allBadOut.has(31))throw Error("missing allbad");}tuples++;}}}
console.log(JSON.stringify({stocks,tuples,chartChecks,seedChecks,satTuples}));
