function twoSidedPhysical(P){
 const R=P.map(p=>p.concat([1n])),rhs=P.map(p=>dot(p,p)),T=[new Set,new Set],stats={supports:0,rankDef:0,powers:0,contact4:[0,0],contactLarge:[0,0],largeTests:[0,0],distinctSpheres:0},Sbank=new Set;
 assert(new Set(P.map(p=>p.join())).size===16,'actual distinct transformed stock');
 for(let F of C(16,4)){let D=determinant(F.map(i=>R[i]));if(!D){stats.rankDef++;continue;}stats.supports++;let v=Array.from({length:4},(_,k)=>determinant(F.map(i=>R[i].map((x,j)=>j===k?rhs[i]:x)))),key=v.map(x=>Q(x,D).join('/')).join(';');if(Sbank.has(key))continue;Sbank.add(key);stats.distinctSpheres++;
 let I=[0,0],S=[];for(let i=0;i<16;i++){let z=dot(R[i],v)-rhs[i]*D;if(!z)S.push(i);else if(z*D>0n)I[0]|=1<<i;else I[1]|=1<<i;stats.powers++;}
 assert(F.every(i=>S.includes(i)),'support contact');for(let side=0;side<2;side++){let k=pc(I[side]);if(k>3)continue;let l=3-k;if(S.length===4)stats.contact4[side]++;else stats.contactLarge[side]++;
 for(let J of C(S.length,l)){let K=J.map(i=>S[i]),m=mask(K);if(S.length>4&&l>0&&l<S.length){let N=K.flatMap(i=>S.filter(j=>!(m>>j&1)).map(j=>vsub(P[i],P[j])));stats.largeTests[side]++;if(!coneRayCatalogue(N).strict)continue;}T[side].add(I[side]|m);}
 }}
 return {inside:[...T[0]].sort((a,b)=>a-b),outside:[...T[1]].sort((a,b)=>a-b),union:[...new Set([...T[0],...T[1]])].sort((a,b)=>a-b),stats};
}
