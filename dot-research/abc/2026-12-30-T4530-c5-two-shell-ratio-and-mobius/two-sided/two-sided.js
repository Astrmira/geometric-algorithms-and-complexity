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
function twoSidedReplay(uv,ratios){let A=layerSphereBank(uv[0]),B=layerSphereBank(uv[1]),D=twoLayerRelax(A,B),R=D.T,stats={supports:0,rankDef:0,powers:0,contact4:[0,0],contactLarge:[0,0],largeTests:[0,0],distinctSpheres:0},result=[];
 const addStats=s=>{for(let k of Object.keys(stats)){if(Array.isArray(stats[k]))for(let j=0;j<2;j++)stats[k][j]+=s[k][j];else stats[k]+=s[k];}};
 function points(a){return A.P.map(p=>p.slice(0,3).map(x=>mul(Q(x,p[3]),a))).concat(B.P.map(p=>p.slice(0,3).map(x=>Q(x,p[3]))));}
 function integral(P){let den=P.flat().reduce((z,x)=>z*x[1]/gcd(z,x[1]),1n);return P.map(p=>p.map(x=>x[0]*(den/x[1])));}
 function inv(P,o){return P.map(p=>{let d=p.map((x,i)=>sub(x,o[i])),s=d.reduce((z,x)=>add(z,mul(x,x)),Q(0));assert(s[0]>0n,'no point at inversion pole');return d.map(x=>div(x,s));});}
 for(let a0 of ratios){let a=Q(...a0),r=twoSidedPhysical(integral(points(a)));assert(JSON.stringify(r.union)===JSON.stringify(R),'two-sided angular union independent of ratio');addStats(r.stats);result.push({a:a0,inside:r.inside.length,outside:r.outside.length,union:r.union.length,stats:r.stats});}
 let inversions=[],poles=[[Q(0),Q(0),Q(0)],[Q(2),Q(-1),Q(3)],[Q(1,7),Q(-2,9),Q(1,13)],[Q(2,3),Q(1,4),Q(-1,5)],[Q(-7,6),Q(1,8),Q(3,5)]],P=points(Q(2,5));
 for(let o of poles){let Qp=inv(P,o),r=twoSidedPhysical(integral(Qp));assert(JSON.stringify(r.union)===JSON.stringify(R),'true two-sided inversion invariant');addStats(r.stats);inversions.push({pole:o.map(x=>x.map(String)),inside:r.inside.length,outside:r.outside.length,union:r.union.length,stats:r.stats});}
 // Literal separated equal spheres at distance 5/2: inversion pole t=1/2.
 const d=Q(5,2),r=Q(1),s=Q(1),t=Q(1,2),e=mul(t,t),u=sub(d,t),v=mul(u,u),den1=sub(e,mul(r,r)),den2=sub(v,mul(s,s)),c1=div(mul(Q(-1),t),den1),c2=div(u,den2),r1=div(r,Q(abs(den1[0]),den1[1])),r2=div(s,Q(abs(den2[0]),den2[1]));
 assert(cmp(c1,c2)===0&&cmp(c1,Q(2,3))===0&&cmp(r1,Q(4,3))===0&&cmp(r2,Q(1,3))===0,'separated spheres map to concentric');
 return {stats,result,inversions,union:R,safe:D.safe,example:{d:d.map(String),t:t.map(String),center:c1.map(String),radii:[r1.map(String),r2.map(String)]}};
}