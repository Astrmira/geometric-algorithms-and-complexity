(()=>{
const bit=i=>1n<<BigInt(i),pivot=x=>{let i=0;while(!(x&bit(i)))i++;return i},par=x=>{let r=0;for(;x;x&=x-1)r^=1;return r},pc=x=>{let r=0;for(;x;x&=x-1)r++;return r},key=A=>[...A].sort((a,b)=>a-b).join(','),gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
function chart(R,n,pins=[],rhs=0){let mask=bit(n)-1n,D=new Map,rows=R.map(r=>r.reduce((a,i)=>a^bit(i),rhs?bit(n):0n));for(let [i,v] of pins)rows.push(bit(i)^(v?bit(n):0n));for(let t of rows){for(let [i,u] of [...D].sort((a,b)=>a[0]-b[0]))if(t&bit(i))t^=u;if(!(t&mask)){if(t>>BigInt(n))throw Error('inconsistent');continue}let i=pivot(t&mask);for(let [j,u] of D)if(u&bit(i))D.set(j,u^t);D.set(i,t)}let F=[];for(let i=0;i<n;i++)if(!D.has(i))F.push(i);let N=Array(n).fill(0n),x0=Array(n).fill(0);for(let j=0;j<F.length;j++){let i=F[j];N[i]=bit(j);for(let [k,u] of D)if(u&bit(i))N[k]|=bit(j)}for(let [i,u] of D)x0[i]=+(!!(u&bit(n)));return {N,x0,d:F.length}}
function moduleBank(g){
 let logical=[],labelSet=new Set,add=r=>{logical.push(r);for(let a of r)labelSet.add(a)};
 for(let i=0;i<g;i++){let a=1,b=2,c=1<<(2+i);add([a,b,a^b]);add([a,c,a^c]);add([b,c,b^c]);add([a^b,a^c,b^c])}
 let labels=[...labelSet].sort((a,b)=>a-b),ix=new Map(labels.map((a,i)=>[a,i])),n=labels.length,M=logical.length,k=g+2,occ=Array.from({length:n},()=>[]),R=[],nv=0;
 logical=logical.map(r=>r.map(a=>ix.get(a)));
 for(let r of logical)for(let j=0;j<3;j++)R.push(r.map(v=>{occ[v].push(nv);return nv++}));for(let a of occ){let d=a.length/3,H=[];if(!d||!Number.isInteger(d))throw Error('occ');for(let j=0;j<3;j++)for(let i=0;i<d;i++)H.push([i,d+(i+j)%d]);for(let v=0;v<2*d;v++){let p=nv++,q=nv++;for(let e=0;e<H.length;e++)if(H[e].includes(v))R.push([a[e],p,q])}}
 let deg=Array(nv).fill(0),keys=new Set,adj=Array.from({length:nv},()=>[]);for(let r of R){let z=key(r);if(keys.has(z)||new Set(r).size!==3)throw Error('proper');keys.add(z);for(let a of r){deg[a]++;for(let b of r)if(a!==b)adj[a].push(b)}}if(nv!==21*M||R.length!==nv||deg.some(v=>v!==3))throw Error('degree');let queue=[0],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(let v of adj[queue[i]])if(!seen.has(v)){seen.add(v);queue.push(v)}if(seen.size!==nv)throw Error('conn');
 let raw=chart(R,nv),freq=new Map,rep=new Map;for(let i=0;i<nv;i++){let x=raw.N[i];freq.set(x,(freq.get(x)||0)+1);rep.set(x,i)}
 let lo=new Set([...freq].filter(([x,c])=>c===1).map(([x])=>x)),hi=new Set([...freq].filter(([x,c])=>c>=3).map(([x])=>x));if(lo.size+hi.size!==freq.size)throw Error('freq');let partner=new Map,highOf=new Map,payload=[];for(let r of R){let N=r.map(i=>raw.N[i]),A=N.filter(x=>lo.has(x)),B=N.filter(x=>hi.has(x));if(!A.length&&B.length===3){payload.push(r);continue}if(A.length!==2||B.length!==1)throw Error('type');let [a,b]=A,c=B[0];for(let [x,y] of [[a,b],[b,a]]){if(partner.has(x)&&(partner.get(x)!==y||highOf.get(x)!==c))throw Error('owner');partner.set(x,y);highOf.set(x,c)}if(a===b||(a^b)!==c)throw Error('pair')}
 let pins=[],used=new Set;for(let a of lo)if(!used.has(a)){let b=partner.get(a);if(b===undefined||partner.get(b)!==a)throw Error('partner');used.add(a);used.add(b);pins.push([rep.get(a<b?a:b),0])}
 let pinned=chart(R,nv,pins,1);if(raw.d!==k+6*M||pins.length!==6*M||pinned.d!==k)throw Error('ranks');
 let hiIDs=Array.from({length:nv},(_,i)=>i).filter(i=>hi.has(raw.N[i])),h0=-1;for(let h=0;h<1<<k;h++)if(hiIDs.every(i=>(par(Number(pinned.N[i])&h)^pinned.x0[i])===1)){h0=h;break}if(h0<0)throw Error('reference');
 let freq4=new Map;for(let r of payload){if(new Set(r.map(i=>Number(pinned.N[i]))).size!==3)throw Error('rank2');for(let i of r){let a=Number(pinned.N[i]);freq4.set(a,(freq4.get(a)||0)+1)}}
 let C4=payload.length,T=[...freq4.keys()].sort((a,b)=>a-b),S=new Set(T);if(T.length!==3+3*g||S.has(0))throw Error('dict');
 let bank=new Map;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)for(let l=j+1;l<T.length;l++){let a=T[i],b=T[j],c=T[l],v=[a,b,c,a^b,a^c,b^c,a^b^c].sort((x,y)=>x-y);if(v.includes(0)||new Set(v).size!==7)continue;bank.set(v.join(','),v)}
 let all=[...bank.values()],full=all.filter(v=>v.every(a=>S.has(a))),six=all.filter(v=>v.filter(a=>S.has(a)).length===6),missing=six.map(v=>v.find(a=>!S.has(a)));
 if(full.length||six.length!==g||new Set(missing).size!==g)throw Error('panels');
 let lead=new Map;for(let a of missing){let q=a;for(let [i,b] of lead)if(q&(1<<i))q^=b;if(!q)throw Error('pin rank');lead.set(pivot(BigInt(q)),q)}
 let rhs=new Map;for(let F of six)for(let a of F)rhs.set(a,(rhs.get(a)||0)+6);for(let a of missing)rhs.set(a,(rhs.get(a)||0)-6);
 if(12*g!==C4||18*g+18*g!==3*C4||[...new Set([...rhs.keys(),...T])].some(a=>(rhs.get(a)||0)!==(freq4.get(a)||0)))throw Error('identity');
 let checks=0,targets=0,acceptedPins=0;for(let h=0;h<1<<k;h++){let w=pinned.N.map((a,i)=>par(Number(a)&(h^h0))^pinned.x0[i]),Q=0;for(let r of R){let v=r.reduce((a,i)=>a+w[i],0);if(v!==1&&v!==3)throw Error('odd');Q+=v===3;checks++}
 let q=3*missing.filter(a=>par(a&h)).length+12*six.filter(F=>F.every(a=>!par(a&h))).length;if(Q!==q)throw Error('eval');
 if(!Q){if(missing.some(a=>par(a&h)))throw Error('pin');targets++}if(missing.every(a=>!par(a&h)))acceptedPins++}
 if(targets!==3||acceptedPins!==4)throw Error('targets');
 return {g,logicalRows:M,logicalLabels:n,N:nv,rawNullity:raw.d,privatePins:pins.length,pinnedDimension:k,actualNormals:T.length,allRank3Candidates:all.length,fullRank3:full.length,sixOfSevenPanels:six.length,virtualPins:missing.length,virtualPinRank:lead.size,remainingPhaseRank:k-lead.size,remainingPhaseCount:acceptedPins,exactTargets:targets,actualRowsChecked:checks}
}
return [moduleBank(1),moduleBank(2),moduleBank(5)]})()