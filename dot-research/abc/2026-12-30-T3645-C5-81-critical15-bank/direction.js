
function localBounds(f,p,r,box,D){
 let v=dot(f.L,p)+f.k-f.d*dot(p,p),g=f.L.map((x,j)=>x-2n*f.d*p[j]);if(v!==0n){let l=p.map(x=>[x-r,x+r]);let [mn,mx]=sphereBounds(f,l,1n);return [sg(mn),sg(mx)];}
 let lo=0n,hi=0n,norm2=0n;for(let j=0;j<3;j++){let a=g[j]*box[j][0],b=g[j]*box[j][1];lo+=a<b?a:b;hi+=a>b?a:b;let c=box[j][0]**2n,d=box[j][1]**2n;norm2+=c>d?c:d;}
 return [sg(lo*D-f.d*r*norm2),sg(hi)];
}
function localDirectionProof(raw,pi,r=1n,maxD=70){
 let Z=exactInsertionBank(raw),p=raw[pi].map(BigInt),{fn,pS,nS}=Z,mS=mixedFourGuards(Z),trees=[],counts={nodes:0,p:0,n:0,m:0,checks:0,maxDepth:0},unknown=[];for(let j=0;j<3;j++)for(let s of [-1n,1n]){let root=Array.from({length:3},(_,i)=>i===j?[s,s]:[-1n,1n]),tree=[];trees.push({j,s:Number(s),tree});function rec(box,D,d){let id=tree.length;tree.push(null);counts.nodes++;counts.maxDepth=Math.max(counts.maxDepth,d);let mm=fn.map(f=>localBounds(f,p,r,box,D));let a=pS.find(o=>o.ids.every(i=>mm[i][1]<=0));if(a){tree[id]=['p',a.f];counts.p++;counts.checks+=a.ids.length;return;}a=nS.find(o=>o.ids.every(i=>mm[i][0]>=0));if(a){tree[id]=['n',a.f];counts.n++;counts.checks+=a.ids.length;return;}a=mS.find(o=>o.p.every(i=>mm[i][1]<=0)&&o.n.every(i=>mm[i][0]>=0));if(a){tree[id]=['m',a.f];counts.m++;counts.checks+=a.p.length+a.n.length;return;}if(d>=maxD||counts.nodes>200000){tree[id]=['u',0];unknown.push({j,s:Number(s),d,box:box.map(a=>a.map(x=>Q(x,D).map(String)))});if(unknown.length>=10)throw {unknown,counts};return;}let axis=box.map(a=>a[1]-a[0]).reduce((z,v,i,W)=>v>W[z]?i:z,0),m=box[axis][0]+box[axis][1],L=box.map(a=>a.map(x=>2n*x)),R=L.map(a=>a.slice());L[axis][1]=m;R[axis][0]=m;tree[id]=['s',axis];rec(L,2n*D,d+1);rec(R,2n*D,d+1);}rec(root,1n,0);}
 return {pi,r:String(r),trees,counts,unknown};
}
