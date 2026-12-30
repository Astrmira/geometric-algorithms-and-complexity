const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));
let S=fs.readFileSync('single-replay.js','utf8').split('const fs=require')[0],J=fs.readFileSync('joint-replay.js','utf8');J=J.slice(0,J.lastIndexOf("\nconst fs=require('fs')"));
let F=read('root-sharded.json'),LP=read('lp-results.json'),seed=read('seed.json'),leaves=[],phys=[],rows=[],Q=[],residual=[],condCovered=[],condRemain=[],records=[],G=[];
F.live=[];for(let i=0;i<3;i++)F.live.push(...read('live-'+i+'.json'));if(F.live.length!==F.liveCount)throw Error('live shard count');
for(let i=0;i<6;i++)leaves.push(...read('fine-leaves-'+i+'.json'));
for(let i=0;i<12;i++)phys.push(...read('physical-reps-'+i+'.json').out);
for(let i=0;i<16;i++)Q.push(...read('pair-conditioned-'+i+'.json'));
for(let i=0;i<11;i++)condCovered.push(...read('pair-conditioned-covered-'+i+'.json'));
for(let i=0;i<2;i++)condRemain.push(...read('pair-conditioned-remain-'+i+'.json'));
for(let i=0;i<5;i++)records.push(...read('pair-conditioned-records-'+i+'.json'));
for(let i=0;i<8;i++)residual.push(...read('signature-fine-residual-'+i+'.json'));
for(let i=0;i<15;i++){let a=read('reg-adaptive-'+i+'.json');if(a.failed.length||a.closed.reduce((s,x)=>s+x.pairs.length,0)!==a.total)throw Error('adaptive group partition');G.push(...a.closed);}
let matrix=read('signature-matrix-hex-meta.json'),hex='';for(let i=0;i<matrix.shards;i++)hex+=fs.readFileSync('signature-matrix-hex-'+i+'.txt','utf8');if(hex.length!==matrix.chars||!(/^[0-9a-f]+$/).test(hex)||matrix.words*4!==hex.length)throw Error('exact matrix encoding');let at=0;for(let i=0;i<matrix.groups;i++){let a=[];for(let j=i;j<matrix.groups;j++){a.push(parseInt(hex.slice(at,at+4),16));at+=4;}rows.push(a);}if(at!==hex.length)throw Error('triangular matrix');
let U=[1553,1579,1594].map(i=>read('unknown-'+i+'.json')),expectedLP=read('independent-lp.json'),expectedPositive=read('positive-lp.json'),signature=read('signature-summary-full.json'),condMeta=read('pair-conditioned-results-meta.json'),expectedCond={groups:condMeta.groups,records,covered:condCovered,remain:condRemain,empty:condMeta.empty,checks:condMeta.checks},auditSummary=read('signature-audit-summary.json'),expectedAudit={stats:auditSummary.stats,residualFine:residual,samples:auditSummary.samples},expectedFace=read('pair-adaptive-audit-results.json'),expectedLedger=read('global-ledger.json');
if(condCovered.length!==condMeta.covered||condRemain.length!==condMeta.remainCount||records.length!==condMeta.recordsCount)throw Error('conditioned shard count');
let one=S+['tree-generator.js','lift-lp.js','physical-qp.js','single-lift-audits.js','positive-lp-audit.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let singleBody=`
{
let p=seed.P.filter((_,i)=>!(40960>>i&1));assert(JSON.stringify(p)===JSON.stringify(F.P),'fixed stock');
let C=exactInsertionInventory(F.P),cl=formulaClauses(C);
assert(rootContains(C,F.root,F.K)===F.balls,'root enclosure');
assert(completePaths(leaves.map(x=>x.path).concat(F.live))===F.nodes,'complete fine closed tree');
let signs=0;for(let x of leaves){let B=exactBox(F.root,x.path),L=exactClause(C,x.F,x.k);assert(L.every(l=>{signs++;return literalFalse(C,B,l);}), 'fine leaf');}
assert(F.live.every(p=>{let B=exactBox(F.root,p);return B.L.every((x,j)=>B.H[j]-x<=100000000n*B.d);}), 'fine width');
let G=exactCoarse(F.P,100000000n);assert(JSON.stringify(G.leaves)===JSON.stringify(leaves)&&JSON.stringify(G.live)===JSON.stringify(F.live)&&G.nodes===F.nodes&&G.checks===F.checks,'deterministic same tree');
let LP0=allLift(F,400),r={bad:LP0.bad,possible:LP0.possible,unknown:LP0.unknown,nodes:LP0.out.reduce((s,x)=>s+x.stats.nodes,0),signs:LP0.out.reduce((s,x)=>s+x.stats.signs,0),pairs:LP0.out.reduce((s,x)=>s+x.stats.pairs,0)};assert(JSON.stringify(r)===JSON.stringify(LP),'LP');
assert(JSON.stringify(independentLP(F,LP0))===JSON.stringify(expectedLP),'independent Cramer');assert(JSON.stringify(independentLPPositive(F,phys))===JSON.stringify(expectedPositive),'positive independent Cramer');
for(let u of U){assert(F.live[u.idx]===u.base&&!u.live.length&&!u.pending.length&&completePaths(u.leaves.map(x=>x.path))===u.nodes,'local complete tree');let L=BigInt(u.L),D=cubeDirection(localCubeFormula(C,cl,u.pidx,L));assert(D.excluded&&JSON.stringify(D)===JSON.stringify(u.local),'all local directions');for(let x of u.leaves){let B=exactBox(F.root,u.base+x.path);if(x.type==='local')assert(cubeContains(C,B,u.pidx,L),'local enclosure');else if(x.type==='direct')assert(exactClause(C,x.F,x.k).every(l=>literalFalse(C,B,l)),'local direct');else if(x.type==='LP'){let R=relaxCNF(C,cl,B,100);assert(R.r===false&&JSON.stringify(R.stats)===JSON.stringify(x.stats),'local LP');}else throw Error('unknown local leaf');}}
let bad=new Set(LP.bad.concat(U.map(x=>x.idx))),ids=F.live.map((_,i)=>i).filter(i=>!bad.has(i));assert(bad.size===199&&ids.length===1409,'cover reduction');
let sample=[...new Set(Array.from({length:64},(_,k)=>signature.groups[Math.floor(k*(signature.groups.length-1)/63)][0]).concat(residual.flat()))].sort((a,b)=>a-b);assert(phys.length===sample.length&&new Set(phys.map(x=>x.i)).size===sample.length&&sample.every(i=>ids.includes(i)&&phys.some(x=>x.i===i)),'actual complete signature representative controls');let power=0,singleSigns=0;for(let x of phys){assert(x.physical&&!x.unknown&&x.witness,'actual control');let W=x.witness,z=W.x.map(BigInt),d=BigInt(W.den),B=exactBox(F.root,F.live[x.i]);assert(z.every((v,j)=>v*B.d>=B.L[j]*d&&v*B.d<=B.H[j]*d),'actual box');let T=actualWitness(C,{x:W.x,d:W.den});assert(T.safe===0&&W.b3===T.E.length,'actual safe five');let P=F.P.map(p=>p.map(a=>String(BigInt(a)*d))).concat([W.x]),Z=generalCatalog(P,3);assert(JSON.stringify(Z.E[3].slice().sort((a,b)=>a-b))===JSON.stringify(T.E)&&Z.power===W.power,'actual trace equality');power+=Z.power;singleSigns+=T.signs;}
return {fineNodes:F.nodes,directLeaves:leaves.length,directLiteralSigns:signs,lpNodes:LP.nodes,lpSigns:LP.signs,lpPairs:LP.pairs,localNodes:U.reduce((s,x)=>s+x.nodes,0),localIntersections:U.reduce((s,x)=>s+x.local.all,0),localSigns:U.reduce((s,x)=>s+x.local.signChecks,0),independentLP:expectedLP.length,positiveLP:expectedPositive.length,actualSingle:phys.length,actualPower:power,actualLiteralSigns:singleSigns,remainingBoxes:ids.length};
}
`;
let single=new Function('F','LP','seed','leaves','U','phys','expectedLP','expectedPositive','signature','residual',one+'\n'+singleBody)(F,LP,seed,leaves,U,phys,expectedLP,expectedPositive,signature,residual);
let ext=S.slice(S.indexOf('function formulaClauses'),S.indexOf('function normI'))+S.slice(S.indexOf('function exactBox'),S.indexOf('function literalFalse'));
let code=J+ext+['pair-rebuild-base.js','independent-signature-groups.js','signature-group-audit-partial.js','lift-lp.js','physical-qp.js','pair-conditioned-literals.js','conditioned-signature-groups.js','pair-conditioned-center-regions.js','pair-reg-audit.js','pair-reg-direction-subdivision.js','pair-reg-face-audit.js','grouped-direction-face-audit-all-groups.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n');
let body=`
{
let A=independentSignatureGroups(F,LP.possible),summary={ids:A.ids,groups:A.groups,remain:A.remain,checks:A.checks,boxChecks:A.boxChecks,excluded:A.excluded,counts:A.counts,total:A.total};assert(JSON.stringify(summary)===JSON.stringify(signature)&&JSON.stringify(A.rows)===JSON.stringify(rows),'signature matrix replay');
let need=[...new Set(residual.flat())].sort((a,b)=>a-b),Q1=conditionBoxes(F,need);assert(JSON.stringify(Q1)===JSON.stringify(Q)&&Q1.every(r=>!r.empty&&!r.unknown),'conditional physical rows');
let D=conditionalSignatureScan(F,residual,Q);assert(JSON.stringify(D)===JSON.stringify(expectedCond)&&!D.empty.length,'conditioned signature replay');
let audit=signatureGroupAuditPartial(F,A,phys,D,100);assert(JSON.stringify(audit)===JSON.stringify(expectedAudit)&&JSON.stringify(audit.residualFine)===JSON.stringify(residual),'complete weighted signature audit');
let face=groupFaceAuditAllGroups(F,Q,D.remain,G,phys);assert(JSON.stringify(face)===JSON.stringify(expectedFace)&&face.covered===D.remain.length,'complete adaptive face coverage');
let ledger={fineBoxes:F.live.length,badLP:LP.bad.length,badDirectionAndTree:3,remainingBoxes:LP.possible.length,signatureGroups:A.groups.length,products:A.total,independentRemoved:A.excluded,afterIndependent:residual.length,conditionalGroups:D.groups.length,conditionalRemoved:D.covered.length,afterConditional:D.remain.length,faceGroups:G.length,faceRemoved:face.covered,remaining:0};assert(JSON.stringify(ledger)===JSON.stringify(expectedLedger),'ledger');return {ledger,audit:audit.stats,face:face.stats};
}
`;
console.log(JSON.stringify({single,...new Function('F','LP','phys','signature','rows','residual','Q','expectedCond','expectedAudit','expectedFace','G','expectedLedger',code+'\n'+body)(F,LP,phys,signature,rows,residual,Q,expectedCond,expectedAudit,expectedFace,G,expectedLedger)}));