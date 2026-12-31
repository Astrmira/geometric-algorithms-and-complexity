const ck=(v,msg='assertion failed')=>{if(!v)throw Error(msg)};
function physicalAudit(comp,match,rot,old,ring,expected=null){
 const mate=new Map;for(let [a,b] of match){ck(!mate.has(a)&&!mate.has(b));mate.set(a,b);mate.set(b,a)}for(let x of old){ck(!mate.has(x));mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let[a,b]of comp){ck(mate.has(a)&&mate.has(b),'endpoint mate');arc(a,mate.get(b));arc(b,mate.get(a))}
 let H=[],self=[];for(let i=0;i<old.length;i++){let Q=[old[i]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(mate.get(old[i])))self.push(i);for(let j=i+1;j<old.length;j++)if(S.has(mate.get(old[j])))H.push([i,j]);}
 if(expected){ck(!self.length,'graft self');ck(JSON.stringify(H)===JSON.stringify(expected),'graft support')}
 let seen=new Set,darts=0,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]?.includes(v),'twin dart');darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j),'face walk');seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(comp.length+match.length+ring.length),'edge count');let components=0,seenV=new Set;for(let v of Object.keys(rot))if(!seenV.has(v)){components++;let Q=[v];seenV.add(v);for(let k=0;k<Q.length;k++)for(let w of rot[Q[k]])if(!seenV.has(w)){seenV.add(w);Q.push(w)}}ck(Object.keys(rot).length-darts/2+F.length===2*components,'plane Euler components');ck(F.some(Z=>Z.length===ring.length&&Z.every(v=>ring.includes(v))),'fixed outer ring');
 return {H,self,darts,faces:F.length,paid:match.length,vertices:Object.keys(rot).length}
}


function ek(a,b){return a<b?a+','+b:b+','+a}
function purePair(R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return purePair(S,R);return k<q&&!(l<p&&p<=k||q+1<=r&&r<s||p<l&&r>s)}
function quadraticFamily(m){ck(m>=2);let s=2*m,d=5*m,R=[],Gm=new Map,forcedL=[],forcedR=[];for(let i=1;i<=s;i++){let b=2*s-i+1;R.push({l:i-1,k:i-1,r:b-1});forcedL.push({a:i-1,b:b-1,D:[i,b-1]})}
 for(let j=1;j<=s;j++){let a=s+m-j+1,r=s+m+j;R.push({l:a-1,k:r-2,r:r-1});forcedR.push({a:a-1,b:r-1,D:[a-1,r-2]})}
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)ck(purePair(R[i],R[j]),'family compatible');
 for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)Gm.set(ek(a,b),[a,b]);let G=[...Gm.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 return{m,s,d,R,G,forcedL,forcedR}
}

function compactTwoChain(m,detail=false){
 const I=quadraticFamily(m),{s,d}=I,X='x',O=Array.from({length:d},(_,i)=>'o'+i).concat(X),
 B=i=>i?[i+1,2*s-i+1]:[1,d],A=k=>k?[m+k,2*s+m-k]:[1,d],
 label=(i,k)=>[Math.max(B(i)[0],A(k)[0]),Math.min(B(i)[1],A(k)[1])],
 vn=(i,k)=>'g'+i+'_'+k,valid=(i,k)=>i<=s&&k<=s&&i>=0&&k>=0&&label(i,k)[0]<=label(i,k)[1],
 V=new Map,E=new Map,R=new Map,L=new Map;let serial=0;
 const vertex=(v,xy,l=null)=>{ck(!V.has(v));V.set(v,xy);R.set(v,[]);if(l)L.set(v,l);return v};
 const add=(a,b,t,priority=0)=>{ck(a!==b&&V.has(a)&&V.has(b));let e=serial++;E.set(e,{a,b,t,priority});R.get(a).push(e);R.get(b).push(e);return e};
 function other(e,v){let q=E.get(e);ck(q&&(q.a===v||q.b===v),'other '+e+' '+v);return q.a===v?q.b:q.a}
 for(let i=0;i<=s;i++)for(let k=0;k<=s;k++)if(valid(i,k))vertex(vn(i,k),[10*i,10*k],label(i,k));
 for(let i=0;i<=s;i++)for(let k=0;k<=s;k++)if(valid(i,k)){if(valid(i+1,k))add(vn(i,k),vn(i+1,k),'P',k===0?2:0);if(valid(i,k+1))add(vn(i,k),vn(i,k+1),'P',i===0?2:0)}
 for(let i=1;i<=s;i++){let o=vertex(O[i-1],[10*i-5,-4]);add(vn(i-1,0),o,'P');add(o,vn(i,0),'H')}
 for(let j=1;j<=s;j++){let k=s+1-j,o=vertex(O[s+m+j-1],[-4,10*k-5]);add(vn(0,k-1),o,'P');add(o,vn(0,k),'H')}
 for(let r=s+1;r<=s+m;r++){let i=2*s+1-r,k=r-m;ck(label(i,k).join()===r+','+r&&!valid(i+1,k)&&!valid(i,k+1),'singleton frontier');let o=vertex(O[r-1],[10*i+3,10*k+3]);add(vn(i,k),o,'P')}
 vertex(X,[-5,-5]);add(X,vn(0,0),'P');
 let initialCells=L.size;for(let [v,C]of R){let [x,y]=V.get(v);C.sort((a,b)=>{let p=V.get(other(a,v)),q=V.get(other(b,v));let ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y,half=(u,v)=>+(v<0||v===0&&u<0);return half(ax,ay)-half(bx,by)-(ax*by-ay*bx)})}
 function faces(){let seen=new Set,F=[];for(let [a,C]of R)for(let e of C){let key=e+':'+a;if(seen.has(key))continue;let v=a,t=e,vs=[],es=[];do{let k=t+':'+v;ck(!seen.has(k),'face traversal repeated dart');seen.add(k);vs.push(v);es.push(t);let w=other(t,v),D=R.get(w),j=D.indexOf(t);ck(j>=0);t=D[(j+1)%D.length];v=w;}while(v!==a||t!==e);F.push({vs,es})}ck(seen.size===2*E.size&&V.size-E.size+F.length===2,'native Euler');return F}
 let F=faces(),outer=F.find(w=>O.every(o=>w.vs.includes(o)));ck(outer,'all old outer');let i=outer.vs.indexOf(O[0]),cycle=outer.vs.slice(i).concat(outer.vs.slice(0,i)).filter(v=>O.includes(v));ck(cycle.join()===O.join(),'exact old cyclic order '+cycle);
 // Add fixed rim; each old vertex has exactly one occurrence on exterior except none duplicated (degree1 gives once).
 let ring=[];
 for(let j=0;j<O.length;j++){let p=O[j],q=O[(j+1)%O.length],v=vertex('bd:'+j,[0,0]),pind=outer.vs.indexOf(p),qind=outer.vs.indexOf(q);ck(pind>=0&&qind>=0);
  let e=add(p,v,'R'),f=add(v,q,'R');
  // new outer face replaces path p...q by p-v-q. At p, add edge BEFORE outgoing exterior dart; at q, AFTER arriving.
  let C=R.get(p),D=R.get(q),pe=outer.es[pind],qe=outer.es[(qind+outer.es.length-1)%outer.es.length];C.pop();C.splice(C.indexOf(pe),0,e);D.pop();D.splice(D.indexOf(qe)+1,0,f);ring.push(p,v);
 }
 F=faces();ck(F.some(z=>z.vs.join()===ring.join()||z.vs.length===ring.length&&z.vs.every(x=>ring.includes(x))),'initial rim');
 function drop(e){let q=E.get(e);ck(q);for(let v of [q.a,q.b]){let C=R.get(v),i=C.indexOf(e);ck(i>=0);C.splice(i,1)}E.delete(e)}
 let contractions=0,loops=0,duplicateArcs=0,loopAliases=new Map;
 function contract(e,a,b){let q=E.get(e);ck(q&&other(e,a)===b);let C=R.get(a),D=R.get(b),i=C.indexOf(e),j=D.indexOf(e);ck(i>=0&&j>=0);
  let W=C.slice(i+1).concat(C.slice(0,i),D.slice(j+1),D.slice(0,j));R.set(a,W);
  for(let h of D)if(h!==e){let t=E.get(h);if(t.a===b)t.a=a;if(t.b===b)t.b=a}
  E.delete(e);R.delete(b);V.delete(b);L.delete(b);loopAliases.set(b,a);contractions++;
  for(let h of [...new Set(W)]){let t=E.get(h);if(t.a===t.b){drop(h);loops++}}
 }
 const eq=(a,b)=>L.has(a)&&L.has(b)&&L.get(a).join()===L.get(b).join();
 for(;;){let e=[...E].find(([h,q])=>q.t==='P'&&eq(q.a,q.b));if(!e)break;contract(e[0],e[1].a,e[1].b)}
 let labs=new Set([...L.values()].map(z=>z.join()));ck(labs.size===L.size,'all identical labels contracted');
 let c=(5*m*m-7*m)/2;ck(L.size===c+5*m-1,'closed label census '+L.size+' expected '+(c+5*m-1));
 // Absorb the m−2 interior singleton banks into their actual old terminal, keeping the two hinge endpoints.
 for(let r=s+2;r<s+m;r++){let b=[...L].find(([v,z])=>z[0]===r&&z[1]===r)?.[0],a=O[r-1];ck(b);let D=R.get(b).map(e=>E.get(e));ck(D.every(q=>q.t==='P'&&(q.b===b||q.b===a)),'no hinge in interior singleton');
  let e=R.get(a).find(h=>other(h,a)===b);ck(e!==undefined);contract(e,a,b);
 }
 let parallel=new Map;for(let [e,q]of E){let k=q.a+'|'+q.b+'|'+q.t;if(!parallel.has(k))parallel.set(k,e);else{let p=parallel.get(k);if(E.get(p).priority<q.priority){drop(p);parallel.set(k,e)}else drop(e);duplicateArcs++}}
 F=faces();ck(F.some(z=>z.vs.length===ring.length&&z.vs.every(x=>ring.includes(x))),'contracted rim');
 let H=new Set(L.keys()),adj=new Map([...V.keys()].map(v=>[v,[]]));for(let q of E.values())if(q.t==='P')adj.get(q.a).push(q.b);
 let descChecks=0;
 for(let v of H){let Q=[v],S=new Set(Q);for(let a of Q)for(let b of adj.get(a))if(!S.has(b)){S.add(b);Q.push(b)}let Z=O.slice(0,d).map((o,i)=>S.has(o)?i+1:-1).filter(a=>a>0),[a,b]=L.get(v);ck(Z.length===b-a+1&&Z[0]===a&&Z.at(-1)===b,'exact quotient descendant '+v);descChecks+=Z.length}
 const sgn=(v,h)=>{let q=E.get(h);if(q.t==='H')return '-';ck(q.t==='P');return q.a===v?'+':'-'},port=(v,h)=>H.has(v)?v+sgn(v,h):v;
 let comp=[...E].filter(([h,q])=>q.t!=='R').map(([h,q])=>[port(q.a,h),port(q.b,h)]),match=[...H].map(v=>[v+'+',v+'-']),rot={};
 for(let [v,C]of R){if(!H.has(v))rot[v]=C.map(e=>port(other(e,v),e));else for(let bit of ['+','-']){let i=C.findIndex((e,i)=>sgn(v,e)===bit&&sgn(v,C[(i+C.length-1)%C.length])!==bit);ck(i>=0,'both blocks '+v);let D=C.slice(i).concat(C.slice(0,i)),U=D.filter(e=>sgn(v,e)===bit);ck(D.slice(0,U.length).every(e=>sgn(v,e)===bit),'pole block noncontiguous '+v+' '+C.map(e=>sgn(v,e)).join());rot[v+bit]=U.map(e=>port(other(e,v),e)).concat(v+(bit==='+'?'-':'+'))}}
 let w=[...I.G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),q=physicalAudit(comp,match,rot,O,ring,w);
 ck(q.paid===c+4*m+1,'paid formula');
 return {m,d,c,intermediateLower:c+4*m,provedPrice:c+4*m+1,upper:q.paid,gap:0,initialCells,contractions,loops,duplicateArcs,descChecks,darts:q.darts,learned:q.H.length,faces:q.faces,...(detail?{physical:{comp,match,rot,old:O,ring},desc:[...L],G:I.G,gridFaces:F}: {})}
}

function auditForced(m){
 let W=compactTwoChain(m,true),I=quadraticFamily(m),{d,s}=I,B=W.physical,mt=new Map,D=new Map,H=new Set(B.match.flat()),X=B.old[d],old=B.old,edges=new Set(I.G.map(e=>ek(...e)));
 for(let [a,b]of B.match){mt.set(a,b);mt.set(b,a)}for(let a of old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}
 for(let [a,b]of B.comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!D.has(u))D.set(u,[]);D.get(u).push(v)}
 function bfs(a){let Q=[a],pre=new Map([[a,null]]);for(let u of Q)for(let v of D.get(u)||[])if(!pre.has(v)){pre.set(v,u);Q.push(v)}return pre}
 let P=bfs(X),N=new Set([...P.keys()].map(v=>mt.get(v))),memo=new Map,desc=v=>{if(!memo.has(v)){let q=bfs(v),p=old.slice(0,d).map((a,i)=>q.has(mt.get(a))?i+1:0).filter(k=>k);memo.set(v,{q,p})}return memo.get(v)};
 function recover(p,t){ck(p.has(t));let A=[];for(let v=t;v!==null;v=p.get(v))A.push(v);return A.reverse()}
 function forced(a,b){let Q=recover(bfs(old[a]),mt.get(old[b])),i=Q.findLastIndex(v=>N.has(v)),j=Q.findIndex(v=>P.has(v));ck(i>=0&&i<j);return {A:mt.get(Q[i]),B:Q[j],hinge:Q.slice(i,j+1),path:Q}}
 let L=I.forcedL.map(e=>{let v=forced(e.a,e.b).B,A=desc(v).p;ck(A[0]===e.D[0]+1&&A.at(-1)===e.D[1]+1&&A.length===e.D[1]-e.D[0]+1);return {v,A}}),R=I.forcedR.map(e=>{let v=forced(e.a,e.b).A,A=desc(v).p;ck(A[0]===e.D[0]+1&&A.at(-1)===e.D[1]+1&&A.length===e.D[1]-e.D[0]+1);return {v,A}});
 let paidBank=new Set;for(let {v,A}of [...L,...R])if(A.length>1){ck(H.has(v)&&!paidBank.has(v));paidBank.add(v)}ck(paidBank.size===4*m-2);
 let meetings=0,representatives=[];
 for(let a of L)for(let b of R){let l=a.A[0],p=a.A.at(-1),q=b.A[0],r=b.A.at(-1);if(!(l<q&&q<p&&p<r))continue;
  let A=desc(a.v).q,B=desc(b.v).q,C=[...A.keys()].filter(v=>B.has(v)&&H.has(v)&&desc(v).p[0]===q&&desc(v).p.at(-1)===p&&desc(v).p.length===p-q+1);ck(C.length===1&&!paidBank.has(C[0]),'one distinct real common descendant');paidBank.add(C[0]);meetings++;if(representatives.length<3)representatives.push({state:C[0],interval:[q,p],parents:[a.v,b.v]});
 }
 ck(meetings===W.c&&paidBank.size===W.c+4*m-2);
 let left=forced(s-1,s),right=forced(s+m-1,s+m),oldPairs=new Set([s-1,s,s+m-1,s+m]);
 ck(oldPairs.size===4);
 for(let [a,b]of [[s-1,s+m-1],[s,s+m],[s-1,s+m],[s,s+m-1]])ck(!edges.has(ek(a,b)),'both alternates forbidden');
 let pid=v=>H.has(v)?(P.has(v)?v:P.has(mt.get(v))?mt.get(v):[v,mt.get(v)].sort()[0]):null;
 let LP=new Set(left.path.map(pid).filter(Boolean)),RP=new Set(right.path.map(pid).filter(Boolean));ck([...LP].every(v=>!RP.has(v)),'actual two exceptional paths disjoint bank sets');
 let extra=z=>[...new Set(z.hinge.map(pid).filter(v=>v&&!paidBank.has(v)))];
 let eL=extra(left),eR=extra(right);ck(eL.length>=1&&eR.length>=1&&!eL.some(v=>eR.includes(v)));
 let first=recover(P,mt.get(old[0])),last=recover(P,mt.get(old[d-1])),p=first.at(-2),q=last.at(-2);ck(H.has(p)&&H.has(q)&&!paidBank.has(p)&&!paidBank.has(q));
 ck(p===q&&!eL.includes(p)&&!eR.includes(p),'actual optimum full root is third exceptional bank');
 let {physical,desc:labels,G,gridFaces,...row}=W;
 let result={...row,forcedNonsingleton:paidBank.size,actualStrictMeets:meetings,exceptionalBanks:[eL,eR,[p]],extremePaths:[first,last],representatives};
 if(m===2)Object.assign(result,{physical,labels,G,gridFaces});return result;
}
function packet(mode='default'){let M=mode==='small'?[2,3,4,6,8,10,16,24]:[2,3,4,6,8,10,16,24,32,40];return {scope:'exact fixed-order single-universal-center two-nested-interval-chain family, m>=2',stocks:M.map(auditForced)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||'default'),null,2));
