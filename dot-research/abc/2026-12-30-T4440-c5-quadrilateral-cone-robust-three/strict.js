
function concurrentExact(d0,t0){
 let d=d0.map(r=>r.map(BigInt)),t=t0.map(r=>r.map(BigInt));assert(d.length===4&&d.every(r=>r.length===3)&&t.every(r=>r.length===4&&new Set(r.map(String)).size===4&&r.every(x=>x!==0n)),'actual line inputs');
 assert([0,1,2].every(k=>d.reduce((s,r)=>s+r[k],0n)===0n)&&determinant(d.slice(0,3))!==0n,'concurrent directions rank3 sum zero');let P=t.flatMap((a,i)=>a.map(v=>d[i].map(x=>x*v)));assert(new Set(P.map(r=>r.join())).size===16,'16 distinct sites');
 const zero=Q(0),one=Q(1),neg=a=>Q(-a[0],a[1]),absQ=a=>Q(abs(a[0]),a[1]),sumQ=a=>a.reduce(add,zero),minQ=a=>a.reduce((x,y)=>cmp(x,y)<0?x:y),maxQ=a=>a.reduce((x,y)=>cmp(x,y)>0?x:y),q=d.map(r=>dot(r,r));
 let T=[],safe=[],negative=0,positive=0,weightChecks=0,powerChecks=0,witnesses=[],negKinds={local:0,lowerSum:0,upperSum:0,constant:0,cross:0};
 for(let J of C(16,3)){let m=mask(J),rows=Array.from({length:4},(_,i)=>{let L=[],U=[];for(let k=0;k<4;k++){let z=t[i][k],j=4*i+k,s=m>>j&1?1:-1,r={a:Q(-1n,2n*z),b:Q(q[i]*z,2n),idx:j,w:Q(1n,2n*abs(z))};((s===sg(z))?L:U).push(r);}return {L,U};});
 let lo=null,hi=null,fail=null,bounds=0;
 function lin(a,b,V,kind){if(fail)return;bounds++;let s=sg(a[0]);if(!s){if(cmp(b,zero)<=0)fail={kind:'constant',V};return;}let z=div(neg(b),a),r={a,b,V,z,kind};if(s>0&&(!lo||cmp(z,lo.z)>0))lo=r;if(s<0&&(!hi||cmp(z,hi.z)<0))hi=r;if(lo&&hi&&cmp(lo.z,hi.z)>=0){fail={kind:'cross',V:lo.V.map(([i,w])=>[i,mul(w,neg(hi.a))]).concat(hi.V.map(([i,w])=>[i,mul(w,lo.a)]))};}}
 for(let R of rows)for(let a of R.L)for(let b of R.U)lin(sub(b.a,a.a),sub(b.b,a.b),[[a.idx,a.w],[b.idx,b.w]],'local');
 function recSum(key,s,i,V,a,b){if(fail)return;if(i===4){if(s<0){a=neg(a);b=neg(b);}lin(a,b,V,key==='L'?'lowerSum':'upperSum');return;}for(let r of rows[i][key])recSum(key,s,i+1,V.concat([[r.idx,r.w]]),add(a,r.a),add(b,r.b));}
 if(rows.every(r=>r.L.length))recSum('L',-1,0,[],zero,zero);if(rows.every(r=>r.U.length))recSum('U',1,0,[],zero,zero);
 if(fail){let b=zero,C=[zero,zero,zero],K=zero;for(let [i,w]of fail.V){assert(w[0]>0n,'positive multiplier');let sign=m>>i&1?1n:-1n;b=add(b,mul(w,Q(sign)));for(let k=0;k<3;k++)C[k]=add(C[k],mul(w,Q(2n*sign*P[i][k])));K=add(K,mul(w,Q(-sign*dot(P[i],P[i]))));}assert(b[0]===0n&&C.every(x=>x[0]===0n)&&K[0]<=0n,'literal physical Farkas contradiction');weightChecks+=fail.V.length;negative++;negKinds[fail.kind]++;continue;}
 let b=lo&&hi?div(add(lo.z,hi.z),Q(2)):lo?add(lo.z,one):hi?sub(hi.z,one):zero;
 let L=rows.map(r=>r.L.length?maxQ(r.L.map(x=>add(mul(x.a,b),x.b))):null),U=rows.map(r=>r.U.length?minQ(r.U.map(x=>add(mul(x.a,b),x.b))):null),M=add(Q(8),sumQ(L.concat(U).filter(Boolean).map(absQ)));L=L.map(x=>x??neg(M));U=U.map(x=>x??M);assert(L.every((x,i)=>cmp(x,U[i])<0)&&cmp(sumQ(L),zero)<0&&cmp(sumQ(U),zero)>0,'strict interval sums');let delta=minQ(L.map((x,i)=>div(sub(U[i],x),Q(3))).concat([div(neg(sumQ(L)),Q(8)),div(sumQ(U),Q(8))]));assert(delta[0]>0n,'interior displacement');let l=L.map(x=>add(x,delta)),u=U.map(x=>sub(x,delta)),alpha=div(neg(sumQ(l)),sub(sumQ(u),sumQ(l))),z=l.map((x,i)=>add(x,mul(alpha,sub(u[i],x))));assert(sumQ(z)[0]===0n&&z.every((x,i)=>cmp(x,L[i])>0&&cmp(x,U[i])<0),'exact sum-zero witness');
 let common=z.slice(0,3).reduce((s,x)=>s*x[1],1n),rhs=z.slice(0,3).map(x=>x[0]*(common/x[1])),D=determinant(d.slice(0,3)),c=Array.from({length:3},(_,k)=>Q(determinant(d.slice(0,3).map((r,i)=>r.map((x,j)=>j===k?rhs[i]:x))),D*common));assert([0,1,2,3].every(i=>cmp(sumQ(d[i].map((x,k)=>mul(Q(x),c[k]))),z[i])===0),'physical center projection');
 let r2=add(b,sumQ(c.map(x=>mul(x,x))));assert(r2[0]>0n,'positive radius square');for(let i=0;i<16;i++){let score=sub(add(b,sumQ(P[i].map((x,k)=>mul(Q(2n*x),c[k])))),Q(dot(P[i],P[i])));assert(sg(score[0])===(m>>i&1?1:-1),'direct ordinary strict score');powerChecks++;}
 T.push(m);positive++;if(witnesses.length<3)witnesses.push({m,b:b.map(String),c:c.map(x=>x.map(String)),r2:r2.map(String)});
 }
 let set=new Set(T);for(let J of C(16,5)){let m=mask(J);if([...C(5,3)].every(K=>!set.has(mask(K.map(i=>J[i])))))safe.push(m);}
 return {T,safe,negative,positive,powerChecks,weightChecks,negKinds,witnesses};
}
