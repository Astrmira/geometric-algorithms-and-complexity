function physicalConcentricTrace(A,B,a){
 let den=A.P.concat(B.P).reduce((z,p)=>z*p[3]/gcd(z,p[3]),1n),M=den*a[1],P=A.P.map(p=>p.slice(0,3).map(x=>x*(den/p[3])*a[0])).concat(B.P.map(p=>p.slice(0,3).map(x=>x*(den/p[3])*a[1]))),R=P.map(p=>p.concat([1n])),rhs=P.map(p=>dot(p,p)),T=new Set,stats={supports:0,rankDef:0,powers:0,contact4:0,contactLarge:0,largeTests:0,distinctSpheres:0},Sbank=new Set;
 assert(new Set(P.map(p=>p.join())).size===16,'actual sixteen distinct sites at positive ratio');
 for(let F of C(16,4)){let D=determinant(F.map(i=>R[i]));if(!D){stats.rankDef++;continue;}stats.supports++;let v=Array.from({length:4},(_,k)=>determinant(F.map(i=>R[i].map((x,j)=>j===k?rhs[i]:x)))),key=v.map(x=>Q(x,D).join('/')).join(';');if(Sbank.has(key))continue;Sbank.add(key);stats.distinctSpheres++;
 let I=0,S=[];for(let i=0;i<16;i++){let z=dot(R[i],v)-rhs[i]*D;if(!z)S.push(i);else if(z*D>0n)I|=1<<i;stats.powers++;}
 assert(F.every(i=>S.includes(i)),'Cramer support contact');let k=pc(I);if(k>3)continue;let l=3-k;
 if(S.length===4)stats.contact4++;else stats.contactLarge++;
 for(let J of C(S.length,l)){let K=J.map(i=>S[i]),m=mask(K);if(S.length>4&&l>0&&l<S.length){let N=K.flatMap(i=>S.filter(j=>!(m>>j&1)).map(j=>vsub(P[i],P[j])));stats.largeTests++;if(!coneRayCatalogue(N).strict)continue;}T.add(I|m);}
 }
 return {T:[...T].sort((a,b)=>a-b),stats,M:String(M)};
}
function physicalAllConcentric(uv,W){let A=layerSphereBank(uv[0]),B=layerSphereBank(uv[1]),stats={supports:0,rankDef:0,powers:0,contact4:0,contactLarge:0,largeTests:0,distinctSpheres:0},results=[];
 function pred(row,a){return row.all||row.p==='inf'||row.q==='inf'||(row.p&&cmp(Q(...row.p),a)>0)||(row.q&&cmp(Q(...row.q),mul(Q(-1),a))>0);}
 for(let [i,c]of W.checks.entries()){let a=Q(...c.a),R=physicalConcentricTrace(A,B,a),T=W.rows.filter(r=>pred(r,a)).map(r=>r.m).sort((a,b)=>a-b);assert(JSON.stringify(T)===JSON.stringify(R.T),'actual finite support sphere catalogue match ratio '+a);for(let k of Object.keys(stats))stats[k]+=R.stats[k];results.push({a:c.a,T:T.length,stats:R.stats});if(i%15===14)text({i,stats});}
 return {stats,results};
}