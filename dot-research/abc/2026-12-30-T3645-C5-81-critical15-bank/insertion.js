
function exactInsertionBank(raw){
 let P=raw.map(a=>a.map(BigInt)),n=P.length,ns=P.map(p=>dot(p,p)),fn=[],S2=new Set,S3=new Set,sphereN=0,check=0;
 assert(n===15,'fixed critical15');
 function banks(I,F){let m=pc(I),p=[],t=[];if(m<=2)for(let J of C(F.length,2-m))p.push(I|mask(J.map(i=>F[i])));if(m<=3)for(let J of C(F.length,3-m))t.push(I|mask(J.map(i=>F[i])));return {p,t};}
 function row(d,L,k,F,I,bank){let z=gcd(gcd(d,k),L.reduce(gcd,0n));assert(z>0n,'primitive score');return {d:d/z,L:L.map(x=>x/z),k:k/z,F,I,...bank};}
 for(let F of C(n,4)){let a=P[F[0]],u=vsub(P[F[1]],a),v=vsub(P[F[2]],a),w=vsub(P[F[3]],a),A=cross(v,w),B=cross(w,u),C0=cross(u,v),d=dot(u,A);assert(d!==0n,'old affine GP');let b=ns[F[1]]-ns[F[0]],c=ns[F[2]]-ns[F[0]],e=ns[F[3]]-ns[F[0]],L=Array.from({length:3},(_,i)=>A[i]*b+B[i]*c+C0[i]*e),k=d*ns[F[0]]-dot(L,a);if(d<0n){d=-d;L=L.map(x=>-x);k=-k;}let I=0;
 for(let i=0;i<n;i++){let v=dot(L,P[i])+k-d*ns[i];assert((v===0n)===F.includes(i),'old lifted GP exact');check++;if(v>0n)I|=1<<i;}
 if(pc(I)>3)continue;let q=banks(I,F);q.p.forEach(t=>S2.add(t));q.t.forEach(t=>S3.add(t));fn.push(row(d,L,k,F,I,q));}
 sphereN=fn.length;
 for(let F of C(n,3)){let a=P[F[0]],N=cross(vsub(P[F[1]],a),vsub(P[F[2]],a));assert(N.some(x=>x!==0n),'old noncollinear');for(let sign of [1n,-1n]){let L=N.map(x=>sign*x),k=-dot(L,a),I=0;
 for(let i=0;i<n;i++){let v=dot(L,P[i])+k;assert((v===0n)===F.includes(i),'strict plane GP');check++;if(v>0n)I|=1<<i;}if(pc(I)>3)continue;let q=banks(I,F);fn.push(row(0n,L,k,F,I,{p:q.p.filter(t=>S2.has(t)),t:q.t.filter(t=>S3.has(t))}));}}
 let T=[...S3].sort((a,b)=>a-b),pair=[...S2].sort((a,b)=>a-b),F4=[...C(n,4)].map(mask).filter(m=>T.every(t=>(m&t)!==t)),F5=[...C(n,5)].map(mask).filter(m=>T.every(t=>(m&t)!==t));
 let pS=F4.map(f=>({f,ids:fn.reduce((s,b,i)=>{if(b.p.some(t=>(t&f)===t))s.push(i);return s;},[])})),nS=[...C(n,5)].map(mask).map(f=>({f,ids:fn.reduce((s,b,i)=>{if(b.t.some(t=>(t&f)===t))s.push(i);return s;},[])}));
 pS.sort((a,b)=>a.ids.length-b.ids.length);nS.sort((a,b)=>a.ids.length-b.ids.length);assert(!F5.length,'true no safe5');return {fn,sphereN,T,pair,F4,pS,nS,check};
}
function sphereBounds(f,box,D){
 let min,max;if(f.d===0n){min=max=f.k*D;for(let j=0;j<3;j++){let a=f.L[j]*box[j][0],b=f.L[j]*box[j][1];min+=a<b?a:b;max+=a>b?a:b;}}else{
 let d=f.d,B=f.L,base=(4n*d*f.k+dot(B,B))*D*D,mn=0n,mx=0n;
 for(let j=0;j<3;j++){let a=2n*d*box[j][0]-B[j]*D,b=2n*d*box[j][1]-B[j]*D,a2=a*a,b2=b*b;mn+=a<=0n&&b>=0n?0n:a2<b2?a2:b2;mx+=a2>b2?a2:b2;}
 max=base-mn;min=base-mx;}return [min,max];}
function independentBounds(f,box,D){let lo=Q(f.k),hi=Q(f.k);for(let j=0;j<3;j++){let a=Q(box[j][0],D),b=Q(box[j][1],D),ev=x=>sub(sc(x,f.L[j]),sc(mul(x,x),f.d)),u=ev(a),v=ev(b);lo=add(lo,cmp(u,v)<0?u:v);let m=cmp(u,v)>0?u:v;if(f.d){let h=Q(f.L[j],2n*f.d);if(cmp(a,h)<=0&&cmp(h,b)<=0)m=ev(h);}hi=add(hi,m);}return [sg(lo[0]),sg(hi[0])];}
function boxProof(raw,rootBound){
 let Z=exactInsertionBank(raw),{fn,pS,nS,F4}=Z,rootrow=pS.filter(a=>a.ids.length&&a.ids.every(i=>fn[i].d>0n)).sort((a,b)=>a.ids.length-b.ids.length)[0],box0=rootBound.map(a=>a.map(BigInt));assert(rootrow,'root no directions');
 let rootChecks=0;for(let i of rootrow.ids){let f=fn[i],d=f.d,B=f.L,rad=4n*d*f.k+dot(B,B);assert(rad>0n,'genuine sphere radius');for(let j=0;j<3;j++){let a=B[j]-2n*d*box0[j][0],b=2n*d*box0[j][1]-B[j];assert(a>=0n&&b>=0n&&a*a>=rad&&b*b>=rad,'all strict balls inside root');rootChecks+=2;}}
 let tree=[],leafP=0,leafN=0,maxDepth=0,evals=0,positiveChecks=0,negativeChecks=0;function rec(box,D,depth){let id=tree.length;tree.push(null);if(depth>maxDepth)maxDepth=depth;let mm=fn.map(f=>sphereBounds(f,box,D));evals+=fn.length;
 let r=pS.find(a=>a.ids.every(i=>mm[i][1]<=0n));if(r){leafP++;positiveChecks+=r.ids.length;tree[id]=['p',r.f];return;}
 r=nS.find(a=>a.ids.every(i=>mm[i][0]>=0n));if(r){leafN++;negativeChecks+=r.ids.length;tree[id]=['n',r.f];return;}
 assert(depth<100,'unclosed leaf');let j=box.map(a=>a[1]-a[0]).reduce((z,v,i,W)=>v>W[z]?i:z,0),m=box[j][0]+box[j][1],L=box.map(a=>a.map(x=>2n*x)),R=L.map(a=>a.slice());L[j][1]=m;R[j][0]=m;tree[id]=['s',j];rec(L,2n*D,depth+1);rec(R,2n*D,depth+1);}
 rec(box0,1n,0);return {T:Z.T,pair:Z.pair,F4,rootrow,rootBound,rootChecks,bankSize:fn.length,sphereN:Z.sphereN,oldPowers:Z.check,tree,stats:{nodes:tree.length,leaves:leafP+leafN,leafP,leafN,maxDepth,evals,positiveChecks,negativeChecks}};
}
function verifyBoxTree(raw,B){
 let Z=exactInsertionBank(raw),{fn,pS,nS}=Z,pMap=new Map(pS.map(r=>[r.f,r.ids])),nMap=new Map(nS.map(r=>[r.f,r.ids])),root=B.rootBound.map(a=>a.map(BigInt)),r=pMap.get(B.rootrow.f);assert(r.join(',')===B.rootrow.ids.join(','),'fixed root guard');let rootChecks=0;
 for(let i of r){let f=fn[i],d=f.d,c=f.L.map(a=>Q(a,2n*d)),r2=add(Q(f.k,d),sum(c.map(a=>mul(a,a))));assert(d>0n&&r2[0]>0n,'root sphere check');for(let j=0;j<3;j++)for(let a of root[j]){let z=sub(Q(a),c[j]);assert(cmp(mul(z,z),r2)>=0&&(a===root[j][0]?z[0]<=0n:z[0]>=0n),'independent root enclosure');rootChecks++;}}
 let i=0,checks=0,depthMax=0,leaves=0,pp=0,nn=0,zero=0;function rec(box,D,depth){let [t,j]=B.tree[i++];depthMax=Math.max(depthMax,depth);if(t==='s'){assert(j>=0&&j<3,'axis');let m=box[j][0]+box[j][1],L=box.map(a=>a.map(x=>2n*x)),R=L.map(a=>a.slice());L[j][1]=m;R[j][0]=m;rec(L,D*2n,depth+1);rec(R,D*2n,depth+1);return;}
 assert(t==='p'||t==='n','leaf type');let ids=(t==='p'?pMap:nMap).get(j);assert(ids!==undefined,'actual fixed guard');leaves++;if(t==='p')pp++;else nn++;for(let id of ids){let [mn,mx]=independentBounds(fn[id],box,D);if(t==='p'){assert(mx<=0,'independent strict positive impossible');if(!mx)zero++;}else{assert(mn>=0,'independent strict negative impossible');if(!mn)zero++;}checks++;}}
 rec(root,1n,0);assert(i===B.tree.length&&leaves*2===i+1,'full closed binary cover');return {nodes:i,leaves,pp,nn,depthMax,checks,zero,rootChecks};
}
