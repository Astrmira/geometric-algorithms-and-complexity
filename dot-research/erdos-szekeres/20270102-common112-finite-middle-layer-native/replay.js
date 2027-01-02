
const assert=(x,msg="assert")=>{if(!x)throw Error(msg)};
function stock(m){const B=8n,D=10n**8n,L=4*m+18,T=B**BigInt(L),P=[],add=(x,t,name)=>P.push({x,t,name});for(let i=0;i<=m;i++){add(D*(B**BigInt(4*i)),-D*(B**BigInt(L-4*i-2)),"A"+i);add(D*(B**BigInt(4*i+6)),-D*(B**BigInt(L-4*i)),"B"+i)}add(D*B**6n+1000n,-D*T+T,"B0c");add(D*B**6n+10000n,-3n*D*T,"p");add(D*B**BigInt(4*m+8),-2n*D*T,"E2");add(D*B**BigInt(8*m+10),-D*T/2n,"E1");P.sort((a,b)=>a.x<b.x?-1:1);return P}
function audit(m){let P=stock(m),n=P.length,b=m+2,T=19,ix=new Map(P.map((p,i)=>[p.name,i])),U=["A0","B0"].map(x=>ix.get(x)),V=["A"+m,"B"+m].map(x=>ix.get(x)),I=x=>ix.get(x);
 let R=Array.from({length:n},()=>new Uint8Array(n)),Hin=new Int32Array(n),Hout=new Int32Array(n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(P[i].x<P[j].x&&P[i].t!==P[j].t);if(P[i].t<P[j].t){R[i][j]=1;Hin[j]=Math.max(Hin[j],Hin[i]+1);}}
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(R[i][j])Hout[i]=Math.max(Hout[i],Hout[j]+1);
 assert(Math.max(...Hin)===b-1);let rows=new Map();for(let i=0;i<n;i++)if(Hin[i]>0&&Hout[i]>0){let a=rows.get(Hin[i])||[];a.push(i);rows.set(Hin[i],a);}
 function from(s){let d=new Int32Array(n);d.fill(-9999);d[s]=0;for(let i=s;i<n;i++)if(d[i]>=0)for(let j=i+1;j<n;j++)if(R[i][j])d[j]=Math.max(d[j],d[i]+1);return d}
 function to(t){let d=new Int32Array(n);d.fill(-9999);d[t]=0;for(let j=t;j>=0;j--)if(d[j]>=0)for(let i=0;i<j;i++)if(R[i][j])d[i]=Math.max(d[i],d[j]+1);return d}
 let F=U.map(from),G=V.map(to),H=F.map(f=>V.map(v=>f[v])),delta=H.map(row=>row.map(h=>b-h));assert(String(H)===String([[m,m],[m,m+1]]));
 let miss=new Set(),paths=[];for(let i=0;i<2;i++)for(let q=0;q<2;q++){let cur=U[i],path=[cur];while(cur!==V[q]){let j=cur+1;while(j<n&&!(R[cur][j]&&G[q][j]===G[q][cur]-1))j++;assert(j<n);cur=j;path.push(j)}assert(path.length===H[i][q]+1);let levels=new Set(path.map(v=>Hin[v]));assert(levels.size===path.length);for(let r=0;r<=b;r++)if(!levels.has(r))miss.add(r);paths.push(path);}
 let eligible=[...rows.keys()].filter(r=>r>=1&&r<=b-1&&!miss.has(r)).sort((a,b)=>a-b);assert(eligible.length>0);
 let tests=[eligible[0],eligible[Math.floor(eligible.length/2)],eligible.at(-1)];
 if(b>=686){let r=eligible.find(r=>r>=19&&r<=b-19);assert(r!==undefined);tests.push(r);}
 let B=[...new Set([...U,...V,I("B0c"),I("p"),I("E1"),I("E2")])],before=new Map(B.map(a=>[a,from(a)])),after=new Map(B.map(a=>[a,to(a)])),record=[];
 for(let r of [...new Set(tests)]){let A=rows.get(r),Pr=B.map(a=>A.map(v=>Math.min(T,r-before.get(a)[v]))),Sr=A.map(v=>B.map(a=>Math.min(T,b-r-after.get(a)[v])));assert(A.length<=6);
 for(let j=1;j<A.length;j++)assert(P[A[j-1]].t>P[A[j]].t);
 let id=a=>B.indexOf(a),p=(a,j)=>Pr[id(a)][j],s=(j,a)=>Sr[j][id(a)],D=(a,z)=>Math.min(T,...A.map((_,j)=>p(a,j)+s(j,z)));
 for(let a of B){assert(Pr[id(a)].every(x=>x>=0)&&Sr.every(row=>row[id(a)]>=0));if(r>=19&&r<=b-19)assert(!(Pr[id(a)].some(x=>x<T)&&Sr.some(row=>row[id(a)]<T)));
  for(let j=0;j<A.length;j++){if(p(a,j)<T){assert(a===A[j]||R[a][A[j]]);assert(p(a,j)>=Hin[a]);}if(s(j,a)<T){assert(a===A[j]||R[A[j]][a]);assert(s(j,a)>=Hout[a]);}}
  for(let z of B){let h=before.get(a)[z],d=Math.min(T,b-h);assert(d<=D(a,z));if(R[a][z])for(let j=0;j<A.length;j++){if(p(z,j)<T)assert(p(a,j)<=p(z,j)-1);if(s(j,a)<T)assert(s(j,z)<=s(j,a)-1);}}
 }
 let M=U.map(a=>V.map(z=>D(a,z)));assert(String(M)===String(delta));for(let path of paths)assert(path.filter(v=>A.includes(v)).length===1);
 if(r>=19&&r<=b-19){for(let a of B)for(let j=0;j<A.length;j++){if(p(a,j)<T){assert(R[a][A[j]]&&r-p(a,j)>=1);}if(s(j,a)<T){assert(R[A[j]][a]&&b-r-s(j,a)>=1);}}}
 record.push({r,anchor:A.map(v=>P[v].name),D:M,P:U.map(a=>A.map((_,j)=>p(a,j))),S:A.map((_,j)=>V.map(a=>s(j,a)))});
 }
 return {m,n,b,H,delta,commonRows:eligible.length,missed:miss.size,tests:record};
}
function packet(mode){return{mode,stockFamily:"previous proven asymmetric ladder",out:(mode==="small"?[5,8,20]:[5,8,20,100,700,1200]).map(audit)}}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||"default")));
