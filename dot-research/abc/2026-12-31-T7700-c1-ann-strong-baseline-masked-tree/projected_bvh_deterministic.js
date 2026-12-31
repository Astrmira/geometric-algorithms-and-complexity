'use strict';
// Exact best-first lower-bound search on a projection and an optional quantized
// orthogonal-norm interval. Site read counts and node bounding-box work separate.
const B=BigInt,sg=x=>x<0n?-1:x>0n?1:0;
function isqrt(n){if(n<2n)return n;let x=1n<<B((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function normBox(n){let a=isqrt(n);return[a,a*a===n?a:a+1n];}
function features(P0,axis=2,scale=64,radial=true){let P=P0.map(p=>p.map(B)),L=B(scale);if(!P.length||!Number.isInteger(axis)||axis<0||axis>P[0].length||L<1n||(!axis&&!radial))throw Error('bad features');
 let feats=P.map(p=>{let box=p.slice(0,axis).map(x=>[x*L,x*L]);if(radial)box.push(normBox(p.slice(axis).reduce((s,x)=>s+x*x,0n)*L*L));return box;});return{P,axis,L,radial,feats};}
function mergeSort(A,cmp){
 if(A.length<2)return A.slice();let mid=A.length>>1,L=mergeSort(A.slice(0,mid),cmp),R=mergeSort(A.slice(mid),cmp),i=0,j=0,out=[];
 while(i<L.length&&j<R.length){if(cmp(L[i],R[j])<=0)out.push(L[i++]);else out.push(R[j++]);}
 while(i<L.length)out.push(L[i++]);while(j<R.length)out.push(R[j++]);return out;
}
function tree(F,ids){if(!ids.length)throw Error('empty tree');let dim=F.feats[0].length,count=0,buildTouches=0,buildSortComparisons=0;
 function rec(A){count++;buildTouches+=A.length;let box=F.feats[A[0]].map(p=>[...p]),min=A[0];for(let id of A){min=Math.min(min,id);for(let h=0;h<dim;h++){let z=F.feats[id][h];if(z[0]<box[h][0])box[h][0]=z[0];if(z[1]>box[h][1])box[h][1]=z[1];}}
 if(A.length===1)return{box,min,id:A[0]};let h=0;for(let j=1;j<dim;j++)if(box[j][1]-box[j][0]>box[h][1]-box[h][0])h=j;
 A=mergeSort(A,(a,b)=>{buildSortComparisons++;return sg(F.feats[a][h][0]+F.feats[a][h][1]-F.feats[b][h][0]-F.feats[b][h][1])||a-b;});
 let m=A.length>>1;return{box,min,l:rec(A.slice(0,m)),r:rec(A.slice(m))};}
 let root=rec(ids),rank=new Map,order=[];function number(n){n.lo=order.length;if('id' in n){rank.set(n.id,order.length);order.push(n.id);}else{number(n.l);number(n.r);}n.hi=order.length;}number(root);return{root,nodes:count,buildTouches,buildSortComparisons,rank,order};}
function qbox(F,q){let h=q.slice(0,F.axis).map(x=>[x*F.L,x*F.L]);if(F.radial)h.push(normBox(q.slice(F.axis).reduce((s,x)=>s+x*x,0n)*F.L*F.L));return h;}
function lower(box,Q,d){let s=0n;for(let i=0;i<box.length;i++){let l=box[i][0]*d,r=box[i][1]*d,v=Q[i][0]>r?Q[i][0]-r:l>Q[i][1]?l-Q[i][1]:0n;s+=v*v;}return s;}
function pair(a,b){return sg(a.v-b.v)||a.i-b.i;}
function push(H,x){let j=H.length;H.push(x);while(j){let p=(j-1)>>1;if(pair(H[p],x)<=0)break;H[j]=H[p];j=p;}H[j]=x;}
function pop(H){let x=H[0],v=H.pop();if(!H.length)return x;let j=0;for(;;){let c=2*j+1;if(c>=H.length)break;if(c+1<H.length&&pair(H[c+1],H[c])<0)c++;if(pair(H[c],v)>=0)break;H[j]=H[c];j=c;}H[j]=v;return x;}
function search(F,T,nums,den,k,mask=null){
 let q=nums.map(B),d=B(den),QB=qbox(F,q),L2=F.L*F.L,H=[],win=[],reads=0,boxChecks=0,pops=0,maskComparisons=0;
 function add(n,lo,hi){if(mask!==null&&hi===lo)return;let key={v:lower(n.box,QB,d),i:n.min,n,lo,hi};boxChecks++;if(win.length<k||pair(key,win[k-1])<0)push(H,key);}
 add(T.root,0,mask===null?0:mask.length);while(H.length){let x=pop(H);pops++;if(win.length===k&&pair(x,win[k-1])>=0)break;let n=x.n;
 if('id' in n){reads++;let i=n.id,v=F.P[i].reduce((s,a,h)=>s+(q[h]-d*a)**2n,0n)*L2;
 let e={v,i},j=win.length;while(j>0&&pair(win[j-1],e)>0)j--;win.splice(j,0,e);if(win.length>k)win.pop();}
 else{if(mask===null){add(n.l,0,0);add(n.r,0,0);}else{let a=x.lo,b=x.hi;while(a<b){let m=(a+b)>>1;maskComparisons++;if(mask[m]<n.l.hi)a=m+1;else b=m;}add(n.l,x.lo,a);add(n.r,a,x.hi);}}}
 if(win.length<k)throw Error('insufficient IDs');return {ids:win.map(z=>z.i),kval:win[k-1],reads,boxChecks,pops,maskComparisons};}
function preCount(F,ids,nums,den,kval){let q=nums.map(B),Q=qbox(F,q),d=B(den),count=0;for(let i of ids)if(pair({v:lower(F.feats[i],Q,d),i},kval)<=0)count++;return count;}
function maskFor(T,ids){let R=ids.map(i=>T.rank.get(i));if(R.some(i=>i===undefined))throw Error('unknown ID');return R.sort((a,b)=>a-b);}
module.exports={features,tree,search,preCount,maskFor};
