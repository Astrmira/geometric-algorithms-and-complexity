
function concurrentWeakBank(d0,t0){
 let d=d0.map(r=>r.map(BigInt)),t=t0.map(r=>r.map(BigInt)),q=d.map(r=>dot(r,r)),T=[],finite=[],planePlus=[],planeMinus=[],planeZero=[],zero=Q(0),neg=a=>Q(-a[0],a[1]),minQ=a=>a.reduce((x,y)=>cmp(x,y)<0?x:y),maxQ=a=>a.reduce((x,y)=>cmp(x,y)>0?x:y),sumQ=a=>a.reduce(add,zero);
 assert(d.length===4&&[0,1,2].every(k=>d.reduce((s,r)=>s+r[k],0n)===0n)&&determinant(d.slice(0,3))!==0n,'direction relation rank3');
 for(let J of C(16,3)){let m=mask(J),rows=Array.from({length:4},(_,i)=>{let L=[],U=[];for(let j=0;j<4;j++){let v=t[i][j],sel=!!(m>>(4*i+j)&1),x={a:Q(-1n,2n*v),b:Q(q[i]*v,2n),t:v};((sel===(v>0n))?L:U).push(x);}return {L,U};});
 let lo=null,hi=null,ok=true;function lin(a,b){if(!ok)return;let e=sg(a[0]);if(!e){if(b[0]<0n)ok=false;return;}let z=div(neg(b),a);if(e>0&&(!lo||cmp(z,lo)>0))lo=z;if(e<0&&(!hi||cmp(z,hi)<0))hi=z;if(lo&&hi&&cmp(lo,hi)>0)ok=false;}
 for(let r of rows)for(let x of r.L)for(let y of r.U)lin(sub(y.a,x.a),sub(y.b,x.b));function rec(k,s,i,a,b){if(!ok)return;if(i===4){lin(s<0?neg(a):a,s<0?neg(b):b);return;}for(let r of rows[i][k])rec(k,s,i+1,add(a,r.a),add(b,r.b));}
 if(rows.every(r=>r.L.length))rec('L',-1,0,zero,zero);if(ok&&rows.every(r=>r.U.length))rec('U',1,0,zero,zero);
 if(ok)finite.push(m);
 function plane(beta){let L=rows.map(r=>r.L.length?maxQ(r.L.map(x=>Q(-beta,x.t))):null),U=rows.map(r=>r.U.length?minQ(r.U.map(x=>Q(-beta,x.t))):null);if(L.some((l,i)=>l&&U[i]&&cmp(l,U[i])>0))return false;return (!L.every(Boolean)||sumQ(L)[0]<=0n)&&(!U.every(Boolean)||sumQ(U)[0]>=0n);}
 let pp=plane(1n),pm=plane(-1n),pz=false;
 for(let i=0;i<4;i++)if(!rows[i].U.length)for(let j=0;j<4;j++)if(i!==j&&!rows[j].L.length)pz=true;
 if(pp)planePlus.push(m);if(pm)planeMinus.push(m);if(pz)planeZero.push(m);if(ok||pp||pm||pz)T.push(m);
 }
 let U=new Set(T),safe=[];for(let J of C(16,5))if([...C(5,3)].every(K=>!U.has(mask(K.map(i=>J[i])))))safe.push(mask(J));safe.sort((a,b)=>a-b);return {finite,planePlus,planeMinus,planeZero,T,safe};
}
