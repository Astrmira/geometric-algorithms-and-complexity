function primitiveRow(r){let g=r.reduce((z,x)=>gcd(z,x),0n);return g?r.map(x=>x/g):r;}
function clipDirection(rows,wantCert=true){
 let stats={faces:0,clips:0,degenerate:0,discarded:0},dead=[];
 function norm(v){let g=v.reduce((z,x)=>gcd(z,x),0n);assert(g>0n&&v[2]!==0n,'finite homogeneous polygon vertex');if(v[2]<0n)g=-g;return v.map(x=>x/g);}
 function clip(P,r){let f=P.map(x=>dot(x,r)),Q=[];for(let i=0;i<P.length;i++){let j=(i+1)%P.length,k=f[i],l=f[j];if(k>=0n)Q.push(P[i]);if(k*l<0n)Q.push(norm(P[i].map((x,h)=>l*x-k*P[j][h])));}return [...new Map(Q.map(x=>[x.join(),x])).values()];}
 for(let axis=0;axis<3;axis++)for(let sign of [-1n,1n]){
 let J=[0,1,2].filter(i=>i!==axis),R=rows.map(r=>[r[J[0]],r[J[1]],r[axis]*sign]),P=[[-1n,-1n,1n],[1n,-1n,1n],[1n,1n,1n],[-1n,1n,1n]],active=[],failed=false;stats.faces++;
 for(let [i,r]of R.entries()){
   let p=clip(P,r);stats.clips++;
   if(!p.length){dead.push(active.concat(i));failed=true;break;}
   let ids=active.concat(i);
   if(ids.some(j=>p.every(v=>dot(v,R[j])===0n))){dead.push(ids);stats.degenerate++;failed=true;break;}
   let next=ids.filter(j=>p.some(v=>dot(v,R[j])===0n));stats.discarded+=ids.length-next.length;active=next;P=p;
 }
 if(!failed){let z=P.reduce((s,x)=>s.map((v,i)=>v+x[i]),[0n,0n,0n]),u=[0n,0n,0n];u[axis]=sign*z[2];u[J[0]]=z[0];u[J[1]]=z[1];u=primitiveRow(u);assert(rows.every(r=>dot(r,u)>0n),'cube chart strict exact witness');return {yes:true,u,stats};}
 }
 let cert=[...new Set(dead.flat())].sort((a,b)=>a-b);if(wantCert)assert(!clipDirection(cert.map(i=>rows[i]),false).yes,'union of six chart-death supports infeasible');return {yes:false,cert,stats};
}
function positiveDependence(rows){
 // Minimal strict-infeasible subset in original 3-space: 1 zero row or a positive circuit.
 let r=clipDirection(rows);assert(!r.yes,'certificate on infeasible rows');let I=r.cert.slice(),initial=I.length,checks=0;for(let j=0;j<I.length;){let J=I.filter((_,k)=>k!==j),q=clipDirection(J.map(i=>rows[i]),false);checks++;if(!q.yes)I=J;else j++;}
 assert(I.length<=4&&I.length>=1,'Caratheodory minimal positive dependence size');let V=I.map(i=>rows[i]),w;if(I.length===1){assert(V[0].every(x=>x===0n),'zero row circuit');w=[1n];}else{let J=[...C(3,I.length-1)].find(J=>V.some((_,i)=>determinant(V.filter((_,j)=>j!==i).map(r=>J.map(k=>r[k])))!==0n));assert(J,'rank support minor');w=V.map((_,i)=>(i%2?-1n:1n)*determinant(V.filter((_,j)=>j!==i).map(r=>J.map(k=>r[k]))));if(w[0]<0n)w=w.map(x=>-x);w=primitiveRow(w);assert(w.every(x=>x>0n),'positive circuit weights');}
 assert([0,1,2].every(k=>V.reduce((s,r,i)=>s+w[i]*r[k],0n)===0n),'literal exact positive dependence');return {I,w:w.map(String),initial,checks};
}
function generalStock(P0,o0){let P=P0.map(p=>p.map((x,i)=>BigInt(x)-BigInt(o0[i]))),M=new Map;assert(new Set(P.map(p=>p.join())).size===P.length,'distinct physical points');for(let [i,p]of P.entries()){let s=dot(p,p);if(!M.has(s))M.set(s,[]);M.get(s).push(i);}
 let layers=[...M].sort((a,b)=>sg(a[0]-b[0])).map(([s,labels])=>({s:Q(s),labels}));return {P,layers};
}
function generalRows(S,K){
 let m=mask(K),L=S.layers.map(Q=>({s:Q.s,I:Q.labels.filter(i=>m>>i&1),E:Q.labels.filter(i=>!(m>>i&1))})),P=S.P,rows=[],meta=[];
 function put(row,t,labels){rows.push(primitiveRow(row));meta.push({t,labels});}
 for(let A of L)for(let i of A.I)for(let j of A.E)put(vsub(P[i],P[j]),0,[i,j]);
 for(let [i,j]of C(L.length,2))for(let x of L[j].I)for(let y of L[i].E)put(vsub(P[x],P[y]),1,[x,y]);
 for(let [i,j,k]of C(L.length,3)){let l=div(sub(L[k].s,L[j].s),sub(L[k].s,L[i].s)),d=l[1],a=l[0],b=d-a;
 for(let x of L[i].I)for(let y of L[j].E)for(let z of L[k].I)put(P[x].map((p,h)=>a*p+b*P[z][h]-d*P[y][h]),2,[x,y,z]);
 for(let x of L[i].E)for(let y of L[j].I)for(let z of L[k].E)put(P[y].map((p,h)=>d*p-a*P[x][h]-b*P[z][h]),3,[x,y,z]);}
 let M=new Map;for(let [i,r]of rows.entries())if(!M.has(r.join()))M.set(r.join(),{r,meta:meta[i]});
 return {rows:[...M.values()].map(x=>x.r),meta:[...M.values()].map(x=>x.meta),total:rows.length};
}
function actualBallFromDirection(P,K,u){let m=mask(K),I=K,E=P.map((_,i)=>i).filter(i=>!(m>>i&1)),s=P.map(p=>dot(p,p)),lo=Q(0),hi=null;
 for(let i of I)for(let j of E){let ds=s[i]-s[j],v=dot(vsub(P[i],P[j]),u);if(!ds)assert(v>0n,'same radius strict');else{let z=Q(v,ds);if(ds>0n){if(!hi||cmp(z,hi)<0)hi=z;}else if(cmp(z,lo)>0)lo=z;}}
 assert(!hi||cmp(lo,hi)<0,'positive radial slope feasible');let g=hi?mid(lo,hi):add(lo,Q(1));assert(g[0]>0n,'positive ball coefficient');let f=P.map((p,i)=>sub(Q(dot(p,u)),mul(g,Q(s[i])))),selected=I.map(i=>f[i]).sort(cmp)[0],excluded=E.map(i=>f[i]).sort(cmp).at(-1);assert(cmp(selected,excluded)>0,'strict offset gap');let b=mul(Q(-1),mid(selected,excluded)),c=u.map(x=>div(Q(x),mul(Q(2),g))),r2=add(c.reduce((s,x)=>add(s,mul(x,x)),Q(0)),div(b,g));assert(r2[0]>0n,'positive physical radius');let powers=P.map(p=>sub(r2,p.reduce((z,x,i)=>{let d=sub(Q(x),c[i]);return add(z,mul(d,d));},Q(0))));assert(powers.every((x,i)=>x[0]!==0n&&(x[0]>0n)===Boolean(m>>i&1)),'physical balls from direction witnesses');return {u:u.map(String),c:c.map(x=>x.map(String)),r2:r2.map(String),minMargin:powers.map(x=>Q(abs(x[0]),x[1])).sort(cmp)[0].map(String)};
}
function generalReplay(P0,o0,certify=true){
 let S=generalStock(P0,o0),T=[],negative=[],positive=[],hist={},stats={rawRows:0,distinctRows:0,faces:0,clips:0,degenerate:0,discarded:0,certificateChecks:0,initialMax:0,physicalPowers:0};for(let K of C(S.P.length,3)){let m=mask(K),G=generalRows(S,K),D=clipDirection(G.rows),n=G.rows.length;stats.rawRows+=G.total;stats.distinctRows+=n;for(let k of Object.keys(D.stats))stats[k]+=D.stats[k];
 if(D.yes){T.push(m);if(certify){positive.push({m,...actualBallFromDirection(S.P,K,D.u)});stats.physicalPowers+=S.P.length;}}else if(certify){let c=positiveDependence(G.rows);hist[c.I.length]=(hist[c.I.length]||0)+1;stats.certificateChecks+=c.checks;stats.initialMax=Math.max(stats.initialMax,c.initial);negative.push({m,rows:c.I.map(i=>G.meta[i]),normal:c.I.map(i=>G.rows[i].map(String)),w:c.w});}
 }
 return {origin:o0,layers:S.layers.map(x=>({s:x.s.map(String),labels:x.labels})),T:T.sort((a,b)=>a-b),positive,negative,hist,stats};
}