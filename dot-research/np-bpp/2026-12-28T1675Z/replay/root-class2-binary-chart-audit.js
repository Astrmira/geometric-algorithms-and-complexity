function rootClass2Audit(seed=0x8af14631,tests=100){
 let rng=seed>>>0;function rnd(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}
 const I=n=>Array.from({length:n},(_,i)=>i),mul=(a,b)=>b.map(j=>a[j]),eq=(a,b)=>a.every((v,i)=>v===b[i]),inv=a=>{let b=[];a.forEach((v,i)=>b[v]=i);return b},square=a=>mul(a,a),comm=(a,b)=>mul(mul(mul(a,b),inv(a)),inv(b)),perm=n=>{let x=I(n);for(let i=n-1;i>0;i--){let j=rnd(i+1);[x[i],x[j]]=[x[j],x[i]]}return x};
 function left(g,s){let a=g&1,b=g>>1&1,c=g>>2&1;return (a^(s&1))|((b^(s>>1&1))<<1)|((c^(s>>2&1)^(a&(s>>1&1)))<<2)}
 function orbitCoordinates(start,gens){let map=new Map([[start,0]]),basis=[];for(let p of gens){if(map.has(p[start]))continue;const bit=1<<basis.length,old=[...map];for(const [s,x]of old){const t=p[s];if(map.has(t))throw Error("not regular quotient");map.set(t,x|bit)}basis.push(p)}return {map,basis};}
 function chart(T,st){const n=T[0].zero.length,id=I(n),g=[];let base=id;for(let t of T){const d=mul(inv(t.zero),t.one);g.push(mul(mul(inv(base),d),base));base=mul(t.zero,base)}
 let C=[...g.map(square)];for(let i=0;i<g.length;i++)for(let j=0;j<i;j++)C.push(comm(g[i],g[j]));for(let c of C)if(!eq(square(c),id)||g.some(h=>!eq(mul(c,h),mul(h,c))))return null;
 let Oid=new Int32Array(n);Oid.fill(-1);let orbits=[];for(let s=0;s<n;s++)if(Oid[s]<0){let q=[s],k=orbits.length;Oid[s]=k;for(let j=0;j<q.length;j++)for(let c of C){let t=c[q[j]];if(Oid[t]<0){Oid[t]=k;q.push(t)}else if(Oid[t]!==k)throw Error("orbit partition")};orbits.push(q)}
 const induced=g.map(h=>orbits.map((q,k)=>{let z=Oid[h[q[0]]];if(q.some(x=>Oid[h[x]]!==z))throw Error("orbit action");return z}));const Q=orbitCoordinates(Oid[st],induced),V=orbitCoordinates(st,C);
 // independent lifting generator choice: map each quotient basis perm object to original switch by index
 const lift=Q.basis.map(p=>g[induced.indexOf(p)]);
 for(let h of induced){const shift=Q.map.get(h[Oid[st]]);for(const [k,u]of Q.map)if(Q.map.get(h[k])!==(u^shift))throw Error("quotient not regular")}
 for(let h of C){const shift=V.map.get(h[st]);for(const [k,u]of V.map)if(V.map.get(h[k])!==(u^shift))throw Error("central not regular")}
 function to(s){const u=Q.map.get(Oid[s]);if(u===undefined)return null;let L=id;for(let i=0;i<lift.length;i++)if(u>>i&1)L=mul(lift[i],L);const v=V.map.get(inv(L)[s]);if(v===undefined)throw Error("lift");return u|(v<<lift.length)}
 const range=orbits.flatMap((q,k)=>Q.map.has(k)?q:[]);if(new Set(range.map(to)).size!==range.length||range.length!==2**(Q.basis.length+V.basis.length))throw Error("chart bijection");return {baseInv:inv(base),to,r:Q.basis.length+V.basis.length,noncomm:g.some(a=>g.some(b=>!eq(mul(a,b),mul(b,a))))}
 }
 function gaussFromOracle(d,q){if(d===0)return q(0)?-1:1;let c=q(0),l=I(d).map(i=>q(1<<i)^c),a=-1,b=-1;for(let i=0;i<d&&a<0;i++)for(let j=i+1;j<d;j++)if(q((1<<i)|(1<<j))^c^l[i]^l[j]){a=i;b=j;break}
 if(a<0)return l.some(x=>x)?0:(c?-1:1)*(1<<d);
 let rem=I(d).filter(i=>i!==a&&i!==b);let back=y=>rem.reduce((z,i,j)=>z|((y>>j&1)<<i),0);
 return 2*gaussFromOracle(d-2,y=>{let z=back(y),f=q(z),fa=q(z|(1<<a))^f,fb=q(z|(1<<b))^f;return f^(fa&fb)})
 }
 let total={tests,noncomm:0,stateChecks:0,prefixChecks:0,gaussChecks:0,negativeRejected:0,ranks:{}};
 for(let it=0;it<tests;it++){
 const d=3+rnd(6),L=d+2+rnd(5),relabel=perm(8),gs=I(8).map(g=>{let h=I(8).map(s=>left(g,s));return mul(mul(relabel,h),inv(relabel))});let T=[],base=I(8);
 for(let l=0;l<L;l++){let x=l<d?l:rnd(d),zero=perm(8),g=gs[rnd(8)],D=mul(mul(base,g),inv(base)),one=mul(zero,D);T.push({x,zero,one});base=mul(zero,base)}
 let start=rnd(8),M=chart(T,start);if(!M)throw Error("recognized group");if(M.noncomm)total.noncomm++;total.ranks[M.r]=(total.ranks[M.r]||0)+1;
 let reject=I(8).map(()=>rnd(2));function actual(policy){let s=start;for(let t of T)s=(policy>>t.x&1?t.one:t.zero)[s];return s}
 let q=x=>M.to(M.baseInv[actual(x)]),c=q(0),lin=I(d).map(i=>q(1<<i)^c),pairs=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)pairs.push([i,j,q((1<<i)|(1<<j))^c^lin[i]^lin[j]]);
 function evaluate(x){let z=c;for(let i=0;i<d;i++)if(x>>i&1)z^=lin[i];for(let [i,j,p]of pairs)if((x>>i&1)&&(x>>j&1))z^=p;return z}
 let acceptByChart=new Map();for(let x=0;x<(1<<d);x++){let s=actual(x),z=q(x);if(evaluate(x)!==z)throw Error("degree violation");acceptByChart.set(z,reject[s]);total.stateChecks++}
 const parity=x=>{let p=0;while(x){p^=1;x&=x-1}return p};for(let h=0;h<4;h++){let prefix=rnd(d+1),p=rnd(1<<prefix),rest=d-prefix,direct=0,L=1<<M.r;for(let y=0;y<(1<<rest);y++)direct+=reject[actual(p|(y<<prefix))];let s=0;
 for(let l=0;l<L;l++){let k=0;for(let [z,b]of acceptByChart)if(b)k+=parity(l&z)?-1:1;k*=gaussFromOracle(rest,y=>parity(l&evaluate(p|(y<<prefix))));s+=k;total.gaussChecks++}
 // acceptByChart covers exactly states actually reached under legal policies; unobserved labels zero for this verification.
 if(s!==direct*L)throw Error("Gauss accepted count mismatch");total.prefixChecks++}
 }
 const S3=[{x:0,zero:I(3),one:[1,0,2]},{x:1,zero:I(3),one:[0,2,1]}],C8=[{x:0,zero:I(8),one:I(8).map(i=>(i+1)%8)}];
 for(let T of [S3,C8])if(chart(T,0)!==null)throw Error("bad class accepted");else total.negativeRejected++;
 return total;
}
if(typeof require!=="undefined")console.log(JSON.stringify(rootClass2Audit(),null,2));