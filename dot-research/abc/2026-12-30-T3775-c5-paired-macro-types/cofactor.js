
function parse(s){let z=s.indexOf(':'),id=s.slice(0,z).trim(),P=s.slice(z+1).match(/\[([^\[\]]+)\]/g).map(a=>a.slice(1,-1).split(',').map(x=>{let v=x.trim().split('/');return Q(v[0],v[1]||1);}));assert(P.length===9&&P.every(a=>a.length===4),'valid rational dataset points');let V=P.map(a=>{let D=a.reduce((s,x)=>s/gcd(s,x[1])*x[1],1n);return [D,...a.map(x=>x[0]*(D/x[1]))];});return {id,V};}
let stats={polytopes:0,cofactors:0,supportDots:0,cofactorZeros:0,nonfacetAffineZeros:0,facetMatches:0,unitSphereChecks:0,notUnitStocks:[]};
for(let i=0;i<A.length;i++){
 const {id,V}=parse(A[i]);assert(id===expected[i][0],'ordered id');
 if(!V.every(v=>v.slice(1).reduce((s,x)=>s+x*x,0n)===v[0]*v[0]))stats.notUnitStocks.push(id);else stats.unitSphereChecks+=9;
 let facets=[];for(let F of C(9,4)){const R=F.map(j=>V[j]),n=Array.from({length:5},(_,k)=>BigInt(k%2?-1:1)*determinant(R.map(row=>row.filter((_,j)=>j!==k))));stats.cofactors+=5;assert(n.some(x=>x!==0n),'four points affinely independent');
 let S=[];for(let j=0;j<9;j++)if(F.includes(j)){assert(V[j].reduce((s,x,k)=>s+x*n[k],0n)===0n,'cofactor hyperplane equality');}else{let z=sg(V[j].reduce((s,x,k)=>s+x*n[k],0n));S.push(z);stats.supportDots++;if(!z)stats.nonfacetAffineZeros++;}
 if(S.every(x=>x>0)||S.every(x=>x<0))facets.push(mask(F));}
 assert(JSON.stringify(facets)===JSON.stringify(expected[i][1]),'all cofactor facets match');stats.facetMatches++;stats.polytopes++;
 if(i%200===199)text({i,stats});
}return stats;