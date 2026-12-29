function poleSearch(Praw,opt={}){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),N=P.map(p=>dot(p,p)),all=(1<<n)-1,Tri=ch(V,3).map(bit),F=ch(V,5).map(q=>({w:bit(q),t:ch(q,3).map(bit)})),Q4=ch(V,4),spheres=[];
for(let Q of Q4){let a=Q[0],U=Q.slice(1).map(i=>sub(P[i],P[a])),D=det(...U),rhs=Q.slice(1).map(i=>N[i]-N[a]);if(!D)throw Error("old gp");let C=[0,1,2].map(k=>det(...U.map((u,i)=>u.map((x,j)=>j===k?rhs[i]:x))));if(D<0n){D=-D;C=C.map(x=>-x)}let b=dot(C,P[a])-D*N[a],I=0,O=0,M=bit(Q);for(let i of V)if(!(M&1<<i)){let f=D*N[i]-dot(C,P[i])+b;if(!f)throw Error("old sphere gp");if(f<0n)I|=1<<i;else O|=1<<i}let inside=[],outside=[];for(let s=M;;s=(s-1)&M){if(pc(I|s)===3)inside.push(I|s);if(pc(O|s)===3)outside.push(O|s);if(!s)break}if(inside.length||outside.length)spheres.push({Q,D,C,b,inside,outside})}
let B=new Uint8Array(1<<n),calls=0,invalid=0,best={holes:1e9},hist=[],seed=711891,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296};
function ev(z,q,reason){calls++;if(q<=0n)throw Error("bad den");if(P.some(p=>p.every((x,i)=>q*x===z[i]))){invalid++;return null}B.fill(0);let zz=dot(z,z);for(let s of spheres){let f=s.D*zz-q*dot(s.C,z)+s.b*q*q;if(!f){invalid++;return null}for(let t of f>0n?s.inside:s.outside)B[t]=1}
let h=F.filter(x=>x.t.every(t=>!B[t])).map(x=>x.w),T=Tri.filter(t=>B[t]);if(h.length<best.holes){best={holes:h.length,tri:T.length,z:z.map(String),q:String(q),safe:h,reason};hist.push(best);notify({calls,holes:h.length,tri:T.length,reason})}return h.length}
let baseT=new Set(spheres.flatMap(s=>s.inside)),baseH=F.filter(x=>x.t.every(t=>!baseT.has(t))),target=new Set(baseH.flatMap(x=>x.t));let S=spheres.filter(s=>s.outside.some(t=>target.has(t)));
for(let s of S){let q=2n*s.D;for(let a of [0,1,2,3]){let z=s.C.slice();if(a<3)z[a]+=1n;let h=ev(z,q,"target-sphere-center-"+s.Q.join("-"));if(h===0)return{best,hist,calls,invalid,spheres:spheres.length,target:S.length};
 for(let j of V)for(let r of [2n,5n,10n,100n]){let zz=z.map((x,k)=>(r-1n)*q*P[j][k]+x);let u=ev(zz,r*q,"center-near-site-"+j);if(u===0)return{best,hist,calls,invalid,spheres:spheres.length,target:S.length}}
}}
for(let i=0;i<(opt.trials||10000);i++){let z,q;
 if(i%3===0){let s=spheres[Math.floor(rand()*spheres.length)];q=2n*s.D;z=s.C.map(x=>x+BigInt(Math.floor(rand()*4001)-2000));}
 else {let U=Array.from({length:3},()=>Math.floor(rand()*n)),K=Array.from({length:3},()=>BigInt(1+Math.floor(rand()*99)));q=K.reduce((s,x)=>s+x,0n);z=[0,1,2].map(k=>U.reduce((s,j,i)=>s+K[i]*P[j][k],0n));}
 if(ev(z,q,"generic")===0)break
}
return{best,hist,calls,invalid,spheres:spheres.length,target:S.length}
}
