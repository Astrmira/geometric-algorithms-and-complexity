const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));
let S=fs.readFileSync('single-replay.js','utf8').split('const fs=require')[0],J=fs.readFileSync('joint-replay.js','utf8');J=J.slice(0,J.lastIndexOf("\nconst fs=require('fs')"));
let F=read('root.json'),LP=read('lp-results.json'),seed=read('seed.json'),leaves=[],phys=[],pairCovered=[];
for(let i=0;i<6;i++)leaves.push(...read('fine-leaves-'+i+'.json'));
for(let i=0;i<9;i++)phys.push(...read('physical-'+i+'.json').out);
for(let i=0;i<6;i++)pairCovered.push(...read('pair-independent-covered-'+i+'.json'));
let U=[241,244].map(i=>read('unknown-'+i+'.json')),expectedLP=read('independent-lp.json'),expectedPositive=read('positive-lp.json'),expectedPair=read('pair-independent-summary.json'),pairRemain=read('pair-independent-remain.json'),expectedAudit=read('pair-independent-audit-results.json'),expectedLedger=read('global-ledger.json');
let one=S+['tree-generator.js','lift-lp.js','physical-qp.js','single-lift-audits.js','positive-lp-audit.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let singleBody=`
{
let p=seed.P.filter((_,i)=>!(32770>>i&1));assert(JSON.stringify(p)===JSON.stringify(F.P),'fixed stock');
let C=exactInsertionInventory(F.P),cl=formulaClauses(C);
assert(rootContains(C,F.root,F.K)===F.balls,'root enclosure');
assert(completePaths(leaves.map(x=>x.path).concat(F.live))===F.nodes,'complete fine closed tree');
let signs=0;for(let x of leaves){let B=exactBox(F.root,x.path),L=exactClause(C,x.F,x.k);assert(L.every(l=>{signs++;return literalFalse(C,B,l);}), 'fine leaf');}
assert(F.live.every(p=>{let B=exactBox(F.root,p);return B.L.every((x,j)=>B.H[j]-x<=100000000n*B.d);}), 'fine width');
let G=exactCoarse(F.P,100000000n);assert(JSON.stringify(G.leaves)===JSON.stringify(leaves)&&JSON.stringify(G.live)===JSON.stringify(F.live)&&G.nodes===F.nodes&&G.checks===F.checks,'deterministic same tree');
let LP0=allLift(F,400),r={bad:LP0.bad,possible:LP0.possible,unknown:LP0.unknown,nodes:LP0.out.reduce((s,x)=>s+x.stats.nodes,0),signs:LP0.out.reduce((s,x)=>s+x.stats.signs,0),pairs:LP0.out.reduce((s,x)=>s+x.stats.pairs,0)};assert(JSON.stringify(r)===JSON.stringify(LP),'LP');
assert(JSON.stringify(independentLP(F,LP0))===JSON.stringify(expectedLP),'independent Cramer');assert(JSON.stringify(independentLPPositive(F,phys))===JSON.stringify(expectedPositive),'positive independent Cramer');
for(let u of U){assert(F.live[u.idx]===u.base&&!u.live.length&&!u.pending.length&&completePaths(u.leaves.map(x=>x.path))===u.nodes,'local complete tree');let L=BigInt(u.L),D=cubeDirection(localCubeFormula(C,cl,u.pidx,L));assert(D.excluded&&JSON.stringify(D)===JSON.stringify(u.local),'all local directions');for(let x of u.leaves){let B=exactBox(F.root,u.base+x.path);if(x.type==='local')assert(cubeContains(C,B,u.pidx,L),'local enclosure');else if(x.type==='direct')assert(exactClause(C,x.F,x.k).every(l=>literalFalse(C,B,l)),'local direct');else if(x.type==='LP'){let R=relaxCNF(C,cl,B,100);assert(R.r===false&&JSON.stringify(R.stats)===JSON.stringify(x.stats),'local LP');}else throw Error('unknown local leaf');}}
let bad=new Set(LP.bad.concat(U.map(x=>x.idx))),ids=F.live.map((_,i)=>i).filter(i=>!bad.has(i));assert(bad.size===227&&ids.length===65,'cover reduction');
assert(phys.length===ids.length&&new Set(phys.map(x=>x.i)).size===ids.length&&ids.every(i=>phys.some(x=>x.i===i)),'actual complete controls');let power=0,singleSigns=0;for(let x of phys){assert(x.physical&&!x.unknown&&x.witness,'actual control');let W=x.witness,z=W.x.map(BigInt),d=BigInt(W.den),B=exactBox(F.root,F.live[x.i]);assert(z.every((v,j)=>v*B.d>=B.L[j]*d&&v*B.d<=B.H[j]*d),'actual box');let T=actualWitness(C,{x:W.x,d:W.den});assert(T.safe===0&&W.b3===T.E.length,'actual safe five');let P=F.P.map(p=>p.map(a=>String(BigInt(a)*d))).concat([W.x]),Z=generalCatalog(P,3);assert(JSON.stringify(Z.E[3].slice().sort((a,b)=>a-b))===JSON.stringify(T.E)&&Z.power===W.power,'actual trace equality');power+=Z.power;singleSigns+=T.signs;}
return {fineNodes:F.nodes,directLeaves:leaves.length,directLiteralSigns:signs,lpNodes:LP.nodes,lpSigns:LP.signs,lpPairs:LP.pairs,localNodes:U.reduce((s,x)=>s+x.nodes,0),localIntersections:U.reduce((s,x)=>s+x.local.all,0),localSigns:U.reduce((s,x)=>s+x.local.signChecks,0),independentLP:expectedLP.length,positiveLP:expectedPositive.length,actualSingle:phys.length,actualPower:power,actualLiteralSigns:singleSigns,remainingBoxes:ids.length};
}
`;
let single=new Function('F','LP','seed','leaves','U','phys','expectedLP','expectedPositive',one+'\n'+singleBody)(F,LP,seed,leaves,U,phys,expectedLP,expectedPositive);
let ext=S.slice(S.indexOf('function formulaClauses'),S.indexOf('function normI'))+S.slice(S.indexOf('function exactBox'),S.indexOf('function literalFalse'));
let code=J+ext+['pair-rebuild-base.js','independent-product-audit.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let body=`
{
let ids=LP.possible,box={...F,live:ids.map(i=>F.live[i])},a=allPairSingle(box),P={...a,ids,covered:a.covered.map(x=>({...x,i:ids[x.i],j:ids[x.j]})),remain:a.remain.map(x=>[ids[x.i],ids[x.j]])};let sum={n:P.n,ids:P.ids,checks:P.checks,boxChecks:P.boxChecks,covered:P.covered.length,remain:P.remain.length};assert(JSON.stringify(sum)===JSON.stringify(expectedPair)&&JSON.stringify(P.covered)===JSON.stringify(pairCovered)&&JSON.stringify(P.remain)===JSON.stringify(pairRemain),'independent pair recomputation');
assert(!P.remain.length&&P.covered.length===ids.length*(ids.length+1)/2,'all covered');let bank={'0,2,4,6,14':1301,'0,1,2,6,15':328,'0,2,4,6,15':260,'0,2,4,9,14':105,'0,2,4,7,14':91,'0,1,2,6,14':41,'0,2,4,7,15':18,'0,2,4,9,15':1};for(let r of P.covered){let k=r.H.join(',');assert(bank[k]>0,'four old one new bank');bank[k]--;}assert(Object.values(bank).every(v=>v===0),'bank exact counts');let audit=independentProductAudit(F,P,phys);assert(JSON.stringify(audit)===JSON.stringify(expectedAudit),'independent product audit');
let ledger={fineBoxes:F.live.length,badLP:LP.bad.length,badDirectionAndTree:2,remainingBoxes:ids.length,products:ids.length*(ids.length+1)/2,independentRemoved:P.covered.length,remaining:P.remain.length};assert(JSON.stringify(ledger)===JSON.stringify(expectedLedger),'ledger');return {ledger,audit:audit.stats};
}
`;
console.log(JSON.stringify({single,...new Function('F','LP','phys','expectedPair','pairCovered','pairRemain','expectedAudit','expectedLedger',code+'\n'+body)(F,LP,phys,expectedPair,pairCovered,pairRemain,expectedAudit,expectedLedger)}));