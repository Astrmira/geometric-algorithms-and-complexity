function prep(){
const P=[[18,11,-14],[1,-4,-3],[-8,-5,-9],[5,17,14],[15,15,-7],[-18,-16,-17],[13,9,-11],[-11,-11,-9],[5,-14,11],[-16,-14,-15],[3,0,9]], n=P.length;
const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2],sub=(u,v)=>u.map((x,i)=>x-v[i]),cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],w=P.map(x=>dot(x,x));
let spheres=[],rays=[],pairs={},triples=new Set(),q3={};
for(let i=0;i<n;i++)for(let j=0;j<i;j++)pairs[(1<<i)|(1<<j)]={v:[],r:[]};
for(let x=0;x<n;x++)for(let y=0;y<x;y++)for(let z=0;z<y;z++)q3[(1<<x)|(1<<y)|(1<<z)]={v:[],r:[]};const len=n=>{let c=0;while(n){n&=n-1;c++}return c};
for(let i=0;i<n;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
 let a=sub(P[j],P[i]),b=sub(P[k],P[i]),R=cross(a,b);
 for(let h of [1,-1]){let A=R.map(x=>x*h),B=-dot(A,P[i]),sg=P.map(p=>dot(A,p)+B),q=sg.reduce((s,t,i)=>s|(t>0?1<<i:0),0),z=sg.reduce((s,t,i)=>s|(t===0?1<<i:0),0);if(len(z)!==3)throw Error('plane deg');let id=rays.length;rays.push([B,...A]);for(let s=z;;s=(s-1)&z){let t=q|s;if(len(t)===2)pairs[t].r.push(id);if(len(t)===3)q3[t].r.push(id);if(!s)break}}
 for(let l=0;l<k;l++){let z=sub(P[l],P[i]),D=dot(a,cross(b,z)),Q=[cross(b,z),cross(z,a),cross(a,b)];if(!D)throw Error('coplanar');let A=[0,1,2].map(t=>((w[j]-w[i])*Q[0][t]+(w[k]-w[i])*Q[1][t]+(w[l]-w[i])*Q[2][t])*Math.sign(D));D=Math.abs(D);let B=w[i]*D-dot(A,P[i]),sg=P.map((p,i)=>dot(A,p)+B-D*w[i]),q=sg.reduce((s,t,i)=>s|(t>0?1<<i:0),0),z1=sg.reduce((s,t,i)=>s|(t===0?1<<i:0),0);if(len(z1)!==4)throw Error('five cosph');let id=spheres.length;spheres.push([B,...A,D]);for(let s=z1;;s=(s-1)&z1){let t=q|s;if(len(t)===2)pairs[t].v.push(id);if(len(t)===3){triples.add(t);q3[t].v.push(id);}if(!s)break}}
}let F=[3,6,8,9],U=[0,1,2,3,4,5,6,7,8,9,10],rows=[];for(let ii=0;ii<U.length;ii++)for(let jj=0;jj<ii;jj++)for(let kk=0;kk<jj;kk++){let I=[U[ii],U[jj],U[kk]],m=I.reduce((m,i)=>m|(1<<i),0);if(triples.has(m))continue;let gw=[m^(1<<I[0]),m^(1<<I[1]),m^(1<<I[2])].map(j=>pairs[j]),v=[...new Set(gw.flatMap(cc=>cc.v))],r=[...new Set(gw.flatMap(cc=>cc.r))];rows.push({I,m,v,r})}
let four=[];for(let a=0;a<U.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)for(let d=0;d<c;d++){let I=[U[a],U[b],U[c],U[d]],M=I.reduce((s,k)=>s|(1<<k),0),T=I.map(k=>M^(1<<k)).filter(t=>triples.has(t));four.push({I,m:M,T,v:[...new Set(T.flatMap(t=>q3[t].v))],r:[...new Set(T.flatMap(t=>q3[t].r))]})}return {P,spheres,rays,rows,four,q3}}
function certificate(){
const g=prep(), {P,spheres,rays,rows,four}=g,L=104n,K=1n<<24n,p=P[8].map(BigInt),RHO=32n, tot=spheres.length,N=p.reduce((s,x)=>s+x*x,0n);
const abs=x=>x<0n?-x:x, sq=x=>x*x;
const S=[...spheres,...rays].map(t=>{if(t.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe base coefficient');let [b,a1,a2,a3,d=0n]=t.map(BigInt),a=[a1,a2,a3],w=a.map((v,j)=>v-2n*d*p[j]),at=b+a.reduce((s,x,j)=>s+x*p[j],0n)-d*N,lim=w.reduce((s,x)=>s+abs(x),0n)*RHO+3n*d;
if(at&&abs(at)*RHO*RHO<=lim)throw Error('near sign guard');return {b,a,d,w,at}});
const candidates=[...four.map(v=>({...v,old:true})),...rows.map(v=>({...v,old:false,m:v.m|2048}))].map(v=>({...v,list:[...v.v,...v.r.map(i=>tot+i)]}));
const pair=(evalSign)=>{let safe=[];for(const v of candidates){if(v.list.some(i=>!(evalSign(i)&(v.old?1:2))))continue;let q=safe.find(s=>!(s&v.m));if(q!==undefined)return [q,v.m];safe.push(v.m)}return null};
const middleSign=(s,l,h)=>{let {b,a,d}=s,mn=b*K*K,mx=b*K*K*(d?4n*d:1n),mult=d?4n*d:1n;
for(let j=0;j<3;j++){let A=a[j]*K,v=A*l[j]-d*l[j]*l[j],w=A*h[j]-d*h[j]*h[j];mn+=v<w?v:w;
mx+=d&&A>=2n*d*l[j]&&A<=2n*d*h[j]?A*A:(v>w?v:w)*mult}return Number(mn>=0n)+2*Number(mx<=0n)};
const mids=[],inversion=[];let maxDepth=0,patches=0;let stack=[{l:[-L*K,-L*K,-L*K],h:[L*K,L*K,L*K],path:''}];
while(stack.length){let {l,h,path}=stack.pop(),depth=path.length;maxDepth=Math.max(maxDepth,depth);
if(l.every((v,j)=>v>=p[j]*K-K/RHO&&h[j]<=p[j]*K+K/RHO)){mids.push([path,'near']);patches++;continue}
let a=new Int8Array(S.length).fill(-1);let hit=pair(i=>a[i]<0?(a[i]=middleSign(S[i],l,h)):a[i]);if(hit){mids.push([path,...hit]);continue}
let j=depth%3;if((l[j]+h[j])%2n)throw Error('uncovered middle');let u=(l[j]+h[j])/2n,l1=l.slice(),h0=h.slice();l1[j]=h0[j]=u;stack.push({l:l1,h,path:path+'1'},{l,h:h0,path:path+'0'})}
const Kf=1n<<20n;for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
let loc=[],stack=[{l:[-Kf,-Kf,0n],h:[Kf,Kf,3n*Kf/RHO],path:''}];while(stack.length){let {l,h,path}=stack.pop(),mem=new Int8Array(S.length).fill(-1);let w=pair(i=>{if(mem[i]>=0)return mem[i];let {at,w,d}=S[i];if(at)return mem[i]=at>0n?1:2;
let A=[w[(axis+1)%3],w[(axis+2)%3],-d],low=w[axis]*BigInt(sign)*Kf,high=low;for(let k=0;k<3;k++){let a=A[k]*l[k],b=A[k]*h[k];low+=a<b?a:b;high+=a>b?a:b}return mem[i]=Number(low>=0n)+2*Number(high<=0n)});if(w){loc.push([path,...w]);continue}
let j=path.length%2;if((l[j]+h[j])%2n)throw Error('uncovered inversion chart');let u=(l[j]+h[j])/2n,l1=l.slice(),h0=h.slice();l1[j]=h0[j]=u;stack.push({l:l1,h,path:path+'1'},{l,h:h0,path:path+'0'})}
inversion.push({axis,sign,leaves:loc})}
const outer=candidates.find(v=>!v.old&&v.I.includes(10)&&v.I.includes(2)&&v.I.includes(0));if(outer.r.length||outer.m&840)throw Error('bad exterior pair');for(const i of outer.v){let {a,b,d}=S[i],rad=a.reduce((s,x)=>s+x*x,0n)+4n*d*b;
if(a.some(x=>2n*d*L<=abs(x)||sq(2n*d*L-abs(x))<=rad))throw Error('exterior cutoff')}
return {P,outer:{boxRadius:Number(L),pair:[840,outer.m],sphereCount:outer.v.length},near:{index:8,linfRadius:'1/32',charts:inversion},middle:mids,summary:{coefficients:S.length,oldFours:four.length,newFours:rows.length,maxMiddleDepth:maxDepth,middleLeaves:mids.length,middleDelegatedToInversion:patches,nearLeaves:inversion.reduce((s,q)=>s+q.leaves.length,0)}}
}
if(typeof module!=='undefined'&&!module.parent){let cert=certificate();if(process.argv.includes('--certificate'))console.log(JSON.stringify(cert));else console.log(JSON.stringify(cert.summary,null,2));}