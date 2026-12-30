const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8')),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let S=fs.readFileSync('single-replay.js','utf8').split('const fs=require')[0],J=fs.readFileSync('joint-replay.js','utf8');J=J.slice(0,J.lastIndexOf("\nconst fs=require('fs')"));
let F=read('root.json'),LP=read('lp-results.json'),seed=read('seed.json'),leaves=[],Q=[],A=[],phys=[];
for(let i=0;i<4;i++)leaves.push(...read('fine-leaves-'+i+'.json'));
for(let i=0;i<14;i++)Q.push(...read('pair-conditioned-'+i+'.json'));
A.push(read('pair-whole-group.json'));
for(let i=0;i<9;i++)phys.push(...read('physical-'+i+'.json').out);
let U=[10,117,127,135,137].map(i=>read('unknown-'+i+'.json')),expectedLP=read('independent-lp.json'),expectedPair=read('pair-independent-summary.json'),pairCovered=read('pair-independent-covered-0.json').concat(read('pair-independent-covered-1.json')),pairRemain=read('pair-independent-remain.json'),expectedCond=read('pair-conditioned-results.json'),expectedFace=read('pair-group-audit-results.json'),expectedLedger=read('global-ledger.json');
let one=S+['tree-generator.js','lift-lp.js','physical-qp.js','single-lift-audits.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let singleBody=`
{
let p=seed.P.filter((_,i)=>!(32800>>i&1));assert(JSON.stringify(p)===JSON.stringify(F.P),'fixed stock');
let C=exactInsertionInventory(F.P),cl=formulaClauses(C);
assert(rootContains(C,F.root,F.K)===F.balls,'root enclosure');
assert(completePaths(leaves.map(x=>x.path).concat(F.live))===F.nodes,'complete fine closed tree');
let signs=0;for(let x of leaves){let B=exactBox(F.root,x.path),L=exactClause(C,x.F,x.k);assert(L.every(l=>{signs++;return literalFalse(C,B,l);}), 'fine leaf');}
assert(F.live.every(p=>{let B=exactBox(F.root,p);return B.L.every((x,j)=>B.H[j]-x<=100000000n*B.d);}), 'fine width');
let G=exactCoarse(F.P,100000000n);assert(JSON.stringify(G.leaves)===JSON.stringify(leaves)&&JSON.stringify(G.live)===JSON.stringify(F.live)&&G.nodes===F.nodes&&G.checks===F.checks,'deterministic same tree');
let LP0=allLift(F,400),r={bad:LP0.bad,possible:LP0.possible,unknown:LP0.unknown,nodes:LP0.out.reduce((s,x)=>s+x.stats.nodes,0),signs:LP0.out.reduce((s,x)=>s+x.stats.signs,0),pairs:LP0.out.reduce((s,x)=>s+x.stats.pairs,0)};assert(JSON.stringify(r)===JSON.stringify(LP),'LP');
assert(JSON.stringify(independentLP(F,LP0))===JSON.stringify(expectedLP),'independent Cramer');
for(let u of U){assert(F.live[u.idx]===u.base&&!u.live.length&&!u.pending.length&&completePaths(u.leaves.map(x=>x.path))===u.nodes,'local complete tree');let L=BigInt(u.L),D=cubeDirection(localCubeFormula(C,cl,u.pidx,L));assert(D.excluded&&JSON.stringify(D)===JSON.stringify(u.local),'all local directions');for(let x of u.leaves){let B=exactBox(F.root,u.base+x.path);if(x.type==='local')assert(cubeContains(C,B,u.pidx,L),'local enclosure');else if(x.type==='direct')assert(exactClause(C,x.F,x.k).every(l=>literalFalse(C,B,l)),'local direct');else if(x.type==='LP'){let R=relaxCNF(C,cl,B,100);assert(R.r===false&&JSON.stringify(R.stats)===JSON.stringify(x.stats),'local LP');}else throw Error('unknown local leaf');}}
let bad=new Set(LP.bad.concat(U.map(x=>x.idx))),ids=F.live.map((_,i)=>i).filter(i=>!bad.has(i));assert(bad.size===78&&ids.length===66,'cover reduction');
assert(phys.length===ids.length&&new Set(phys.map(x=>x.i)).size===ids.length&&ids.every(i=>phys.some(x=>x.i===i)),'actual complete controls');let power=0,singleSigns=0;for(let x of phys){assert(x.physical&&!x.unknown&&x.witness,'actual control');let W=x.witness,z=W.x.map(BigInt),d=BigInt(W.den),B=exactBox(F.root,F.live[x.i]);assert(z.every((v,j)=>v*B.d>=B.L[j]*d&&v*B.d<=B.H[j]*d),'actual box');let T=actualWitness(C,{x:W.x,d:W.den});assert(T.safe===0&&W.b3===T.E.length,'actual safe five');let P=F.P.map(p=>p.map(a=>String(BigInt(a)*d))).concat([W.x]),Z=generalCatalog(P,3);assert(JSON.stringify(Z.E[3].slice().sort((a,b)=>a-b))===JSON.stringify(T.E)&&Z.power===W.power,'actual trace equality');power+=Z.power;singleSigns+=T.signs;}
return {fineNodes:F.nodes,directLeaves:leaves.length,directLiteralSigns:signs,lpNodes:LP.nodes,lpSigns:LP.signs,lpPairs:LP.pairs,localNodes:U.reduce((s,x)=>s+x.nodes,0),localIntersections:U.reduce((s,x)=>s+x.local.all,0),localSigns:U.reduce((s,x)=>s+x.local.signChecks,0),independentLP:expectedLP.length,actualSingle:phys.length,actualPower:power,actualLiteralSigns:singleSigns,remainingBoxes:ids.length};
}
`;
let single=new Function('F','LP','seed','leaves','U','phys','expectedLP',one+'\n'+singleBody)(F,LP,seed,leaves,U,phys,expectedLP);
let ext=S.slice(S.indexOf('function formulaClauses'),S.indexOf('function normI'))+S.slice(S.indexOf('function exactBox'),S.indexOf('function literalFalse'));
let code=J+ext+['pair-rebuild-base.js','lift-lp.js','physical-qp.js','pair-conditioned-literals.js','pair-conditioned-center-regions.js','pair-reg-audit.js','pair-reg-direction-subdivision.js','pair-reg-face-audit.js','grouped-direction-face-audit.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let body=`
{
let ids=LP.possible,box={...F,live:ids.map(i=>F.live[i])},a=allPairSingle(box),P={...a,ids,covered:a.covered.map(x=>({...x,i:ids[x.i],j:ids[x.j]})),remain:a.remain.map(x=>[ids[x.i],ids[x.j]])};let sum={n:P.n,ids:P.ids,checks:P.checks,boxChecks:P.boxChecks,covered:P.covered.length,remain:P.remain.length};assert(JSON.stringify(sum)===JSON.stringify(expectedPair)&&JSON.stringify(P.covered)===JSON.stringify(pairCovered)&&JSON.stringify(P.remain)===JSON.stringify(pairRemain),'independent pair recomputation');let good=ids,universe=[];for(let [k,i] of good.entries())for(let j of good.slice(k))universe.push([i,j]);
let key=p=>{assert(p[0]<=p[1],'ordered');return p.join(',');},set=p=>{let z=new Set(p.map(key));assert(z.size===p.length,'unique');return z;},R=P.remain,I=P.covered.map(p=>[p.i,p.j]),u=set(universe),ir=set(I),rr=set(R);assert(u.size===ir.size+rr.size&&[...ir].every(k=>u.has(k)&&!rr.has(k))&&[...rr].every(k=>u.has(k)),'independent partition');
let need=[...new Set(R.flat())].sort((a,b)=>a-b),Q1=conditionBoxes(F,need);assert(Q.every(r=>!r.unknown&&!r.empty)&&Q1.every(r=>{let p=Q.find(x=>x.i===r.i);return p&&JSON.stringify(p)===JSON.stringify(r);})&&need.every(i=>Q.some(x=>x.i===i)),'conditioned exact');
let C=scanCondPairs(F,R,Q);assert(JSON.stringify(C)===JSON.stringify(expectedCond),'conditioned pair recomputation');
let cv=set(C.covered.map(p=>[p.i,p.j])),rs=set(C.remain),as=set(A.flatMap(r=>r.pairs));assert(!C.empty.length&&rr.size===cv.size+rs.size&&[...cv].every(k=>rr.has(k)&&!rs.has(k))&&[...rs].every(k=>rr.has(k))&&A.every(x=>x.yes)&&as.size===rs.size&&[...as].every(k=>rs.has(k)),'conditioned/final partition');
let D=groupFaceAudit(F,Q,C.remain,A,phys);assert(D.covered===C.remain.length&&JSON.stringify(D)===JSON.stringify(expectedFace),'face audit');
let ledger={fineBoxes:F.live.length,badLP:LP.bad.length,badDirectionAndTree:5,remainingBoxes:good.length,products:universe.length,independentRemoved:I.length,afterIndependent:R.length,conditionalRemoved:C.covered.length,afterConditional:C.remain.length,faceRemoved:A.reduce((s,r)=>s+r.pairs.length,0),remaining:0};
assert(JSON.stringify(ledger)===JSON.stringify(expectedLedger),'ledger');return {ledger,face:D.stats,covered:D.covered};
}
`;
console.log(JSON.stringify({single,...new Function('F','LP','Q','A','phys','expectedPair','pairCovered','pairRemain','expectedCond','expectedFace','expectedLedger',code+'\n'+body)(F,LP,Q,A,phys,expectedPair,pairCovered,pairRemain,expectedCond,expectedFace,expectedLedger)}));