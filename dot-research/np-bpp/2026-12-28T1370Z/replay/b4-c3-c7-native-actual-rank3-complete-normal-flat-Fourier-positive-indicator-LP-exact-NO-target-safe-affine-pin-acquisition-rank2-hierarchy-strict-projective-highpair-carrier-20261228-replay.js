(()=>{
const bit=i=>1n<<BigInt(i),pivot=x=>{let i=0;while(!(x&bit(i)))i++;return i},par=x=>{let r=0;for(;x;x&=x-1)r^=1;return r},pc=x=>{let r=0;for(;x;x&=x-1)r++;return r},key=A=>[...A].sort((a,b)=>a-b).join(','),gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
function chart(R,n,pins=[],rhs=0){let mask=bit(n)-1n,D=new Map,rows=R.map(r=>r.reduce((a,i)=>a^bit(i),rhs?bit(n):0n));for(let [i,v] of pins)rows.push(bit(i)^(v?bit(n):0n));for(let t of rows){for(let [i,u] of [...D].sort((a,b)=>a[0]-b[0]))if(t&bit(i))t^=u;if(!(t&mask)){if(t>>BigInt(n))throw Error('inconsistent');continue}let i=pivot(t&mask);for(let [j,u] of D)if(u&bit(i))D.set(j,u^t);D.set(i,t)}let F=[];for(let i=0;i<n;i++)if(!D.has(i))F.push(i);let N=Array(n).fill(0n),x0=Array(n).fill(0);for(let j=0;j<F.length;j++){let i=F[j];N[i]=bit(j);for(let [k,u] of D)if(u&bit(i))N[k]|=bit(j)}for(let [i,u] of D)x0[i]=+(!!(u&bit(n)));return {N,x0,d:F.length}}
function flats(N,k){
 let S=new Set(N),T=new Map;
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)for(let l=j+1;l<N.length;l++){let a=N[i],b=N[j],c=N[l],v=[a,b,c,a^b,a^c,b^c,a^b^c].sort((x,y)=>x-y);if(v.includes(0)||new Set(v).size!==7||v.some(x=>!S.has(x)))continue;T.set(v.join(','),v)}return [...T.values()]}
function physical(k,mode){
 const n=(1<<k)-1,m=1<<(k-1),L=new Map;
 if(mode==='highpair'){for(let a=m;a<=n;a++)for(let b=a+1;b<=n;b++){let r=[a,b,a^b].sort((x,y)=>x-y);L.set(key(r),r.map(x=>x-1))}}
 else{for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let r=[a,b,a^b].sort((x,y)=>x-y);L.set(key(r),r.map(x=>x-1))}}
 let logical=[...L.values()],M=logical.length,occ=Array.from({length:n},()=>[]),R=[],nv=0;
 for(let r of logical)for(let j=0;j<3;j++)R.push(r.map(v=>{occ[v].push(nv);return nv++}));
 for(let a of occ){let d=a.length/3;if(!d||!Number.isInteger(d))throw Error('occ');let H=[];for(let j=0;j<3;j++)for(let i=0;i<d;i++)H.push([i,d+(i+j)%d]);for(let v=0;v<2*d;v++){let p=nv++,q=nv++;for(let e=0;e<H.length;e++)if(H[e].includes(v))R.push([a[e],p,q])}}
 let deg=Array(nv).fill(0),keys=new Set,adj=Array.from({length:nv},()=>[]);for(let r of R){let z=key(r);if(keys.has(z)||new Set(r).size!==3)throw Error('proper');keys.add(z);for(let a of r){deg[a]++;for(let b of r)if(a!==b)adj[a].push(b)}}
 if(nv!==21*M||R.length!==nv||deg.some(v=>v!==3))throw Error('degree');let queue=[0],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(let v of adj[queue[i]])if(!seen.has(v)){seen.add(v);queue.push(v)}if(seen.size!==nv)throw Error('conn');
 let raw=chart(R,nv),freq=new Map,rep=new Map;for(let i=0;i<nv;i++){let x=raw.N[i];freq.set(x,(freq.get(x)||0)+1);rep.set(x,i)}
 let lo=new Set([...freq].filter(([x,c])=>c===1).map(([x])=>x)),hi=new Set([...freq].filter(([x,c])=>c>=3).map(([x])=>x));if(lo.size+hi.size!==freq.size)throw Error('freq');
 let partner=new Map,highOf=new Map,payload=[];for(let r of R){let N=r.map(i=>raw.N[i]),A=N.filter(x=>lo.has(x)),B=N.filter(x=>hi.has(x));if(!A.length&&B.length===3){payload.push(r);continue}if(A.length!==2||B.length!==1)throw Error('type');let [a,b]=A,c=B[0];for(let [x,y] of [[a,b],[b,a]]){if(partner.has(x)&&(partner.get(x)!==y||highOf.get(x)!==c))throw Error('owner');partner.set(x,y);highOf.set(x,c)}if(a===b||(a^b)!==c)throw Error('parity')}
 let pins=[],used=new Set;for(let a of lo)if(!used.has(a)){let b=partner.get(a);if(b===undefined||partner.get(b)!==a)throw Error('partner');used.add(a);used.add(b);pins.push([rep.get(a<b?a:b),0])}
 let pinned=chart(R,nv,pins,1);if(raw.d!==k+6*M||pins.length!==6*M||pinned.d!==k)throw Error('ranks');
 let hiIDs=Array.from({length:nv},(_,i)=>i).filter(i=>hi.has(raw.N[i])),h0=-1;for(let h=0;h<1<<k;h++)if(hiIDs.every(i=>(par(Number(pinned.N[i])&h)^pinned.x0[i])===1)){h0=h;break}if(h0<0)throw Error('reference');
 let c=Array(1<<k).fill(0),C=payload.length;for(let r of payload){if(new Set(r.map(i=>Number(pinned.N[i]))).size!==3)throw Error('rank2');for(let i of r)c[Number(pinned.N[i])]++}if(c[0]||c.slice(1).some(v=>v===0)||c.reduce((a,b)=>a+b,0)!==3*C)throw Error('coeff');
 let ns=Array.from({length:n},(_,i)=>i+1),H=mode==='highpair'?new Set(ns.filter(a=>c[a]===3*m/2)):null,O=mode==='highpair'?ns.filter(a=>c[a]===3*(m-1)):null;
 if(mode==='highpair'&&(H.size!==m-1||O.length!==m||ns.some(a=>!H.has(a)&&!O.includes(a))))throw Error('H');
 let fs=flats(ns,k).filter(F=>!H||F.some(x=>!H.has(x)));
 let nc=Array(n+1).fill(0);for(let f of fs)for(let x of f)nc[x]++;
 let denominator=mode==='highpair'?m-2:nc[1],t=mode==='highpair'?12:c[1],u=mode==='highpair'?(m-1)*denominator:0;
 if(mode==='highpair'){for(let a of ns)if(nc[a]!== (H.has(a)?m*(m-2)/8:(m-1)*(m-2)/6))throw Error('incidence')}
 else if(nc.slice(1).some(x=>x!==denominator))throw Error('uniform facets');
 if(denominator<=0)throw Error('empty');
 for(let a of ns)if(c[a]*denominator!==nc[a]*t+(O?.includes(a)?u:0))throw Error('coeff identity');
 let beta=C*denominator-fs.length*t-(O?O.length*u:0);if(mode==='highpair'?beta!==0:beta<=0)throw Error('beta');
 let targets=[],minQ=nv,checks=0;for(let h=0;h<1<<k;h++){let state=h^h0,w=pinned.N.map((l,i)=>par(Number(l)&state)^pinned.x0[i]),Q=0;for(let r of R){let s=r.reduce((a,v)=>a+w[v],0);if(s!==1&&s!==3)throw Error('odd');Q+=s===3;checks++}let rhs=beta+fs.filter(F=>F.every(a=>!par(a&h))).length*8*t+(O?O.filter(a=>!par(a&h)).length*2*u:0);if(4*Q*denominator!==rhs)throw Error('pointwise certificate');if(!Q){targets.push(h);if(O&&O.some(a=>!par(a&h)))throw Error('unary pin')}minQ=Math.min(minQ,Q)}
 if(mode==='highpair'?targets.length!==1:targets.length!==0)throw Error('target count');
 return {mode,k,logicalRows:M,N:nv,rawNullity:raw.d,pins:pins.length,pinnedDimension:pinned.d,rank3Flats:fs.length,incidenceH:mode==='highpair'?m*(m-2)/8:nc[1],incidenceO:mode==='highpair'?(m-1)*(m-2)/6:null,scale4Coefficient:{flatNumerator:t,denominator,unaryNumerator:u,betaNumerator:beta},minQ,targets:targets.length,actualRowsChecked:checks,rank2EqualityBarrier:3*C===c.reduce((a,b)=>a+b,0)}
}
return [physical(3,'highpair'),physical(4,'highpair'),physical(3,'alllines'),physical(4,'alllines')]})()