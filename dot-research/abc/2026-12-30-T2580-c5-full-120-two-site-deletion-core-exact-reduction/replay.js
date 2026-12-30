const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));let J=fs.readFileSync('joint-replay.js','utf8');J=J.slice(0,J.lastIndexOf("\nconst fs=require('fs')"));let seed=read('seed.json'),expected=read('all-120-results.json');
let body=`
{
let orig=generalCatalog(seed.P,3),E0=new Set(orig.E[3]),safe0=[];for(let H of comb(16,5))if([...comb(5,3)].every(J=>!E0.has(J.reduce((s,k)=>s|1<<H[k],0))))safe0.push(H.reduce((s,i)=>s|1<<i,0));assert(JSON.stringify(safe0.slice().sort((a,b)=>a-b))===JSON.stringify(seed.safe.slice().sort((a,b)=>a-b)),'original safe stock');
let rows=[],stats={cores:0,power:0,selectorTriples:0,fives:0,absent:0},remaining=[];
for(let [i,j] of comb(16,2)){let D=(1<<i)|(1<<j),labels=Array.from({length:16},(_,k)=>k).filter(k=>!(D>>k&1)),P=labels.map(k=>seed.P[k]),A=generalCatalog(P,3),B=exactInsertionInventory(P),X=A.E[3].slice().sort((a,b)=>a-b),Y=[...B.T.keys()].filter(x=>pc(x)===3).sort((a,b)=>a-b);assert(JSON.stringify(X)===JSON.stringify(Y),'old exact trace catalogue equality '+D);let E=new Set(X),safe=0,first=null;
for(let H of comb(14,5)){stats.fives++;if([...comb(5,3)].every(J=>{stats.absent++;return !E.has(J.reduce((s,k)=>s|1<<H[k],0));})){safe++;if(!first)first=H;}}
let r={D,delete:[i,j],b3:X.length,safe,firstRetained:first,firstOriginal:first?first.map(k=>labels[k]):null,power:A.power};rows.push(r);if(!safe)remaining.push(D);stats.cores++;stats.power+=A.power;stats.selectorTriples+=Y.length;}
let r={original:{b3:orig.E[3].length,power:orig.power,safe:safe0},stats,rows,remaining};assert(JSON.stringify(r)===JSON.stringify(expected),'all 120 exact reduction match');return {original:r.original,stats,remaining,excluded:rows.filter(x=>x.safe>0).length};
}
`;console.log(JSON.stringify(new Function('seed','expected',J+'\n'+body)(seed,expected)));