
function orderPairCell(P,a,b){
 assert(a!==b,'different a,b');const ns=P.map(p=>dot(p,p)),R=P.map((p,i)=>({i,n:vsub(p,P[b]).map(x=>i===a?-x:x),h:(ns[i]-ns[b])*BigInt(i===a?-1:1)})).filter(r=>r.i!==b);
 function vdot(n,x){return sum(x.map((u,j)=>sc(u,n[j])));}
 const V=[],K=[],seen=new Set();let vchecks=0,rchecks=0;
 for(let J of C(R.length,3)){let A=J.map(i=>R[i]),u=A[0].n,v=A[1].n,w=A[2].n,U=cross(v,w),W=cross(w,u),Z=cross(u,v),d=dot(u,U);assert(d!==0n,'macro affine GP');let x=U.map((z,j)=>Q(z*A[0].h+W[j]*A[1].h+Z[j]*A[2].h,d)),ok=true;for(let r of R){vchecks++;if(cmp(vdot(r.n,x),Q(r.h))>0)ok=false;}if(ok)V.push(x);}
 for(let J of C(R.length,2)){let u=cross(R[J[0]].n,R[J[1]].n),g=u.reduce(gcd,0n);assert(g>0n,'independent normals');u=u.map(v=>v/g);for(let s of [-1n,1n]){let x=u.map(v=>s*v),ok=true;for(let r of R){rchecks++;if(dot(r.n,x)>0n)ok=false;}if(ok&&!seen.has(x.map(String).join(','))){seen.add(x.map(String).join(','));K.push(x);}}}
 let interior=null;if(V.length){interior=Array.from({length:3},(_,j)=>add(div(sum(V.map(x=>x[j])),Q(V.length)),Q(K.reduce((s,x)=>s+x[j],0n))));assert(R.every(r=>cmp(vdot(r.n,interior),Q(r.h))<0),'full interior point from all V/recession rays');}
 return {a,b,V,K,R,interior,vchecks,rchecks};}
function signedPairCatalog(P,U){
 let bank=[],pred=new Map,stats={vchecks:0,rchecks:0,empty:0,orderedCells:0,vertices:0,rays:0,signs:0,doubleSigns:0,directionChecks:0};
 for(let a=0;a<P.length;a++)for(let b=0;b<P.length;b++)if(a!==b){let B=orderPairCell(P,a,b);bank.push(B);stats.vchecks+=B.vchecks;stats.rchecks+=B.rchecks;if(!B.V.length){stats.empty++;continue;}stats.orderedCells++;stats.vertices+=B.V.length;stats.rays+=B.K.length;
 let d=vsub(U[b][1],U[b][0]),score=x=>sub(sum(x.map((v,j)=>sc(v,d[j]))),Q(2n*dot(P[b],d))),S=B.V.map(score),K=B.K.map(x=>dot(d,x));
 assert(S.every(v=>v[0]!==0n)&&K.every(x=>x!==0n),'generic ordered-cell vertex/ray signs');stats.directionChecks+=S.length+K.length;let bits=[];
 for(let s of [-1,1]){let v0=S.findIndex(x=>sg(x[0])===s),r0=K.findIndex(x=>sg(x)===s),x=null;if(v0>=0){let vv=B.V[v0],G=sc(score(vv),s),W=sc(score(B.interior),s),lambda=cmp(W,Q(0))>=0?Q(1,2):div(G,mul(Q(2),sub(G,W)));x=vv.map((v,j)=>add(mul(sub(Q(1),lambda),v),mul(lambda,B.interior[j])));}else if(r0>=0){let delta=sc(score(B.interior),s),speed=Q(BigInt(s)*K[r0]),t=cmp(delta,Q(0))>=0?Q(1):add(Q(1),div(sc(delta,-1),speed));x=B.interior.map((v,j)=>add(v,sc(t,B.K[r0][j])));}
 if(x){let m=(1<<(2*a))|(1<<(2*a+1))|(1<<(2*b+(s>0?1:0)));assert(B.R.every(r=>cmp(sum(x.map((v,j)=>sc(v,r.n[j]))),Q(r.h))<0)&&sg(score(x)[0])===s,'strict ordered witness');pred.set(m,x);bits.push(s);stats.signs++;}}
 if(bits.length===2)stats.doubleSigns++;assert(bits.length>=1,'nonempty cell has a sign');}
 return {bank,pred,stats};}
function allPairBank(e,pert,raw){
 let B=raw?macroBankFixed(raw.map(p=>p.map(BigInt))):macroBank(),P0=B.P,G=macroDirections(P0),eps=Q(1n,10n**BigInt(e)),Pq=[],idx=0,all=signedPairCatalog(P0,G.U),mixed=all.pred;
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){let a=P0[i].map((x,k)=>add(Q(x),sc(eps,G.U[i][j][k])));if(pert)a=a.map((x,k)=>add(x,sc(mul(eps,eps),[(idx*17+3)%13-6,(idx*19+9)%17-8,(idx*23+4)%19-9][k])));Pq.push(a);idx++;}
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(a!==b)assert(all.bank.find(x=>x.a===a&&x.b===b).V.length>0===B.edges.includes(mask([a,b])),'ordered cell vs true Delaunay edge');
 let triplePred=new Set();for(let {I,C0,rows} of G.cases){let cuts=rows.map(r=>r.t).filter(t=>(!C0.lo||cmp(C0.lo,t)<0)&&(!C0.hi||cmp(t,C0.hi)<0)).sort(cmp);for(let j=0;j<=cuts.length;j++){let t=mid(j?cuts[j-1]:C0.lo,j<cuts.length?cuts[j]:C0.hi);triplePred.add(mask(rows.map(r=>2*r.i+(add(r.a,sc(t,r.b))[0]>0n?1:0))));}}
 let pred=new Set([...mixed.keys(),...triplePred]),D=Pq.flat().reduce((s,x)=>s/gcd(s,x[1])*x[1],1n),P=Pq.map(a=>a.map(x=>x[0]*(D/x[1]))),A=projectedBallCatalog(P,3,true);
 assert(A.triples.length===pred.size&&A.triples.every(t=>pred.has(t)),'full true 3 trace catalogue vs first-order');let construct=0;for(let [m,x] of mixed){let c=x.map(v=>div(v,Q(2))),ds=Pq.map(p=>sum(p.map((v,k)=>{let d=sub(v,c[k]);return mul(d,d);}))),ins=ds.filter((_,i)=>m>>i&1),out=ds.filter((_,i)=>!(m>>i&1)),l=ins.reduce((a,b)=>cmp(a,b)>0?a:b),h=out.reduce((a,b)=>cmp(a,b)<0?a:b),r2=mid(l,h);assert(cmp(l,h)<0&&r2[0]>0n,'fixed first-order ordered ball');for(let [i,v] of ds.entries()){assert(cmp(v,r2)===(m>>i&1?-1:1),'direct unscaled actual pair power');construct++;}}
 let safe5=0,safe6=0;for(let J of C(16,5)){let m=mask(J);if(!A.triples.some(t=>(t&m)===t))safe5++;}for(let J of C(16,6)){let m=mask(J);if(!A.triples.some(t=>(t&m)===t))safe6++;}
 return {e,pert,stats:all.stats,macro:P0.map(a=>a.map(String)),directions:G.U.map(a=>a.map(v=>v.map(String))),D:String(D),P:P.map(a=>a.map(String)),pairs:[...mixed.keys()].sort((a,b)=>a-b),rainbow:[...triplePred].sort((a,b)=>a-b),allTrace:A.triples,powers:A.powers,negative:A.negative.length,construct,safe5,safe6};}
