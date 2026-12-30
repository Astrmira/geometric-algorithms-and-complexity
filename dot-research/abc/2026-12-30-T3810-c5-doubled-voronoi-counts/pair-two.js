
function firstOrder2(P,U,all){
 let T=new Map,stats={edges:0,K:0,facetSignPatterns:0,checks:0,nonedge:0,intersectionChecks:0};let ns=P.map(a=>dot(a,a));
 function vdot(n,x){return sum(n.map((v,k)=>sc(x[k],v)));}
 function strict2(R){let lo=null,hi=null,ok=true;function clip(a,b){stats.checks++;if(!a){if(cmp(b,Q(0))<=0)ok=false;return;}let v=div(b,Q(a));if(a>0n){if(!hi||cmp(v,hi)<0)hi=v;}else if(!lo||cmp(v,lo)>0)lo=v;}
 let L=R.filter(r=>r.b<0n),H=R.filter(r=>r.b>0n);for(let r of R)if(r.b===0n)clip(r.a,r.c);
 for(let l of L)for(let h of H)clip(h.b*l.a-l.b*h.a,sub(sc(l.c,h.b),sc(h.c,l.b)));if(!ok||lo&&hi&&cmp(lo,hi)>=0)return null;let x=mid(lo,hi),a=null,b=null;for(let r of R)if(r.b){let y=div(sub(r.c,sc(x,r.a)),Q(r.b));if(r.b>0n){if(!b||cmp(y,b)<0)b=y;}else if(!a||cmp(y,a)>0)a=y;}
 assert(!a||!b||cmp(a,b)<0,'strict2d y interval');let y=mid(a,b);assert(R.every(r=>cmp(add(sc(x,r.a),sc(y,r.b)),r.c)<0),'strict2d witness');return [x,y];}
 for(let i=0;i<P.length;i++)T.set((1<<(2*i))|(1<<(2*i+1)),null);
 for(let [i,j] of C(P.length,2)){let B=all.bank.find(b=>b.a===i&&b.b===j);if(!B.V.length){stats.nonedge++;continue;}stats.edges++;
 let n=vsub(P[j],P[i]),h=ns[j]-ns[i],p=n.findIndex(v=>v!==0n),J=[0,1,2].filter(k=>k!==p),z=Array.from({length:3},(_,k)=>k===p?Q(h,n[p]):Q(0)),v=J.map(l=>Array.from({length:3},(_,k)=>k===l?n[p]:k===p?-n[l]:0n)),d1=vsub(U[i][1],U[i][0]),d2=vsub(U[j][1],U[j][0]),c1=2n*dot(P[i],d1),c2=2n*dot(P[j],d2),convert=(q,h)=>({a:dot(q,v[0]),b:dot(q,v[1]),c:sub(Q(h),vdot(q,z))});
 let R=P.map((a,k)=>({k,n:vsub(a,P[i]),h:ns[k]-ns[i]})).filter(r=>r.k!==i&&r.k!==j),base=R.map(r=>convert(r.n,r.h));let found=0;
 for(let a of [-1n,1n])for(let b of [-1n,1n]){let w=strict2(base.concat([convert(d1.map(q=>-q*a),-a*c1),convert(d2.map(q=>-q*b),-b*c2)]));if(w){let x=z.map((q,k)=>add(q,add(sc(w[0],v[0][k]),sc(w[1],v[1][k]))));assert(cmp(vdot(n,x),Q(h))===0&&R.every(r=>cmp(vdot(r.n,x),Q(r.h))<0)&&sg(sub(vdot(d1,x),Q(c1))[0])===Number(a)&&sg(sub(vdot(d2,x),Q(c2))[0])===Number(b),'actual strict macro facet center and selected signs');let mask0=(1<<(2*i+(a>0n?1:0)))|(1<<(2*j+(b>0n?1:0)));T.set(mask0,x);found++;}}
 let A1=cross(d1,d2),A2=cross(d2,n),A3=cross(n,d1),D=dot(n,A1);assert(D!==0n,'split lines nonparallel on macro facet');let x=A1.map((v,k)=>Q(v*h+A2[k]*c1+A3[k]*c2,D)),crosses=R.every(r=>{stats.intersectionChecks++;return cmp(vdot(r.n,x),Q(r.h))<0;});for(let r of R)assert(cmp(vdot(r.n,x),Q(r.h))!==0,'two lines never meet on macro facet boundary');if(crosses)stats.K++;
 function both(a,b){let m0=(1<<(2*a))|(1<<(2*a+1))|(1<<(2*b)),m1=(m0^(1<<(2*b)))|(1<<(2*b+1));return all.pred.has(m0)&&all.pred.has(m1)?1:0;}
 assert(found===1+both(i,j)+both(j,i)+(crosses?1:0),'macro facet region identity');stats.facetSignPatterns+=found;
 }
 return {T,stats};}
