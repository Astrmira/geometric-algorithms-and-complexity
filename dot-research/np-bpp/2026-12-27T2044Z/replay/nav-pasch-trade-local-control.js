// Independent Pasch/grid trade local nonbinary witnesses and exact binary mode counts on actual odd chart.
function run(){const names=["A","B","C","D","E","F","X","Y","Z","U","V","W"],rows=[["A","B","C"],["A","D","E"],["F","B","D"],["F","X","U"],["C","Y","V"],["E","Z","W"],["X","Y","Z"]],ret=[["A","B","C"],["A","D","E"],["F","B","D"],["F","C","E"],["X","Y","Z"],["U","V","W"],["X","Y","Z"]];const count=R=>names.map(n=>R.flat().filter(x=>x===n).length);if(count(rows).join()!==count(ret).join())throw Error("trade");
const integer={A:0,B:0,C:1,D:0,E:1,F:1,X:0,Y:0,Z:1,U:0,V:0,W:-1},real={A:0,B:.25,C:.75,D:.25,E:.75,F:.5,X:.5,Y:.25,Z:.25,U:0,V:0,W:0};
for(const w of [integer,real])if(rows.some(r=>r.reduce((s,n)=>s+w[n],0)!==1)||w.A===w.F)throw Error("witness");
let exact=[0,0],odd=0,badPin=0,retExact=0,retExactOffChart=0;for(let w=0;w<1<<12;w++){let b={};names.forEach((n,i)=>b[n]=(w>>i)&1);let old=rows.map(r=>r.reduce((s,n)=>s+b[n],0)),ne=ret.map(r=>r.reduce((s,n)=>s+b[n],0)),oddOld=old.every(x=>x%2);if(oddOld)odd++;if(ne.every(x=>x===1)){if(oddOld)retExact++;else retExactOffChart++}if(old.every(x=>x===1)){exact[b.A]++;if(b.A!==b.F)badPin++;if(!ne.every(x=>x===1))throw Error("exact equivalence")}}
if(exact.join()!=="4,2"||badPin||retExact!==6||odd!==32)throw Error("count");
return {odd,exactByA:exact,retExactOnOddChart:retExact,retExactOffChart,tradeConserved:true,integerWitness:integer,boxedWitness:real,scope:"semantic core retains original odd chart, no cubic hub or random lift replay"};
}
run()
