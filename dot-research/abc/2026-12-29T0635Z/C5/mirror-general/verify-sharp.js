function run(){
const P=[[18,11,-14],[1,-4,-3],[-8,-5,-9],[5,17,14],[15,15,-7],[-18,-16,-17],[13,9,-11],[-11,-11,-9],[5,-14,11],[-16,-14,-15],[3,0,9]].map(p=>p.map(BigInt));
const H=10000n,n=P.length,F=(1<<3)|(1<<6)|(1<<8)|(1<<9);
const dot=(p,q)=>p.reduce((s,t,i)=>s+t*q[i],0n);
const det=A=>!A.length?1n:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(row=>row.filter((_,i)=>i!==j))),0n);
const fit=(A,v)=>{let d=det(A);if(!d)return null;let c=A[0].map((_,j)=>det(A.map((row,i)=>row.map((x,k)=>k===j?v[i]:x))));return d<0n?{d:-d,c:c.map(x=>-x)}:{d,c}};
const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
const ids=(m,n=11)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1), AA=P.map(p=>[1n,...p]),V=P.map(p=>dot(p,p));
const U=P.map(([x,y,z])=>[x,y,H-z]),Z=[...U,...U.map(([x,y,z])=>[x,y,-z])], bank=new Map;
const check=(c,d)=>{let R=dot(c.slice(1),c.slice(1))+4n*d*c[0],m=0;if(R<=0n)return -1;
for(let i=0;i<22;i++){let w=Z[i].map((x,j)=>2n*d*x-c[j+1]),dd=dot(w,w);if(dd===R)return -1;if(dd<R)m|=1<<i}return m};
for(let q=0;q<2048;q++)if(pc(q)===4){let I=ids(q),A=I.map(i=>AA[i]),vv=I.map(i=>V[i]),o=fit(A,vv);if(!o)continue;let outside=0,ok=true;
for(const i of ids(2047^q)){let e=dot(AA[i],o.c)-o.d*V[i];if(!e){ok=false;break}if(e>0n)outside|=1<<i}if(!ok)continue;
for(let sub=q;;sub=(sub-1)&q){let t=outside|sub;if(pc(t)===3&&!bank.has(t)){
 for(let k=1n;k<=1048576n;k*=2n){let v=vv.map((v,j)=>k*v+(sub>>I[j]&1?1n:-1n)),sol=fit(A,v),d=sol.d*k,c=sol.c.slice();c[0]+=c[3]*H-d*H*H;c[3]=2n*d*H-c[3];
 if(check(c,d)===t&&check([c[0],c[1],c[2],-c[3]],d)===(t<<11)){bank.set(t,[c,d]);break}}
}if(!sub)break}}
// The exact four source Farkas controls are included explicitly by sparse index/value.
const wts=[[[0,-2334],[3,956],[6,3052],[8,1289],[10,-2963]],[[0,-27],[2,-47],[3,5],[6,41],[9,28]],[[1,-11],[5,-265],[7,-140],[8,17],[9,399]],[[0,-2330],[1,-3099],[6,3880],[8,923],[9,626]]];
let ob=[];for(const [k,w] of wts.entries()){let coef=Array(11).fill(0n);for(let [j,x] of w)coef[j]=BigInt(x);let pos=coef.reduce((m,x,j)=>m|(x>0n?1<<j:0),0);
 let t=[(1<<3)|(1<<6)|(1<<8),(1<<3)|(1<<6)|(1<<9),(1<<3)|(1<<8)|(1<<9),(1<<6)|(1<<8)|(1<<9)][k];if((pos&t)!==pos||coef.some((x,j)=>x<0n&&(F>>j&1)))throw Error('bad dual support');
 for(let k=0;k<4;k++)if(coef.reduce((s,x,j)=>s+x*AA[j][k],0n)!==0n)throw Error('not affine null');let h=dot(coef,V);if(h<=0n)throw Error('wrong dual sign');ob.push([t,pos,String(h)])}
const safe=new Uint8Array(2048);for(let s=0;s<2048;s++)safe[s]=![...bank.keys()].some(t=>(s&t)===t);
const freeFour=Array.from({length:2048},(_,i)=>i).filter(i=>pc(i)===4&&safe[i]);if(freeFour.length!==1||freeFour[0]!==F)throw Error('unexpected four');
const Vmid=U.map(p=>dot(p,p)),ord=ids(2047).sort((i,j)=>Vmid[i]<Vmid[j]?-1:1);if(ord[0]!==3||ord[1]!==8)throw Error('mid order');
const cut=Vmid[ord[1]]+Vmid[ord[2]],actual=Z.reduce((m,p,i)=>m|(2n*dot(p,p)<cut?1<<i:0),0),pair=(1<<3)|(1<<8);
if(actual!==(pair|(pair<<11))||Z.some(p=>2n*dot(p,p)===cut))throw Error('mid sphere');
let counts={};for(let m=7;m<=11;m++){let J=m===11?2047:[0,1,2,4,5,6,7,8,9,10].slice(0,m).reduce((s,i)=>s|(1<<i),0),target=m===11?8:7,checks=0;
for(let a=J;;a=(a-1)&J){for(let b=J;;b=(b-1)&J){if(pc(a)+pc(b)===target){checks++;if(safe[a]&&safe[b]&&!(m===11&&(a&pair)===pair&&(b&pair)===pair))throw Error('uncovered omitted subset')}if(!b)break}if(!a)break}counts[m]={omissionSize:target,covered:checks}}
return {source:'repository main experiments/three_point_balls/lower.py TIGHT',height:Number(H),pureUpperFullSourceWitnesses:bank.size,strictFullSiteChecks:bank.size*2*22,uniqueSafeFour:F,dualControls:ob,midplaneDoubledIndices:ord.slice(0,2),midplaneRadiusSquaredTimesTwo:String(cut),counts}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(run(),null,2));