
function pairJetSigns(P,V,bank){P=P.map(p=>p.map(BigInt));V=V.map(p=>p.map(BigInt));let base=P.map(p=>[1n,...p,dot(p,p)]),tan=P.map((p,i)=>[0n,...V[i],2n*dot(p,V[i])]),M=new Map,sign=new Int8Array(bank.five.length);for(let [j,{F}] of bank.five.entries()){let k=F.map(i=>i===2*P.length?'p':(i>>1)+':'+(i%2&&F.includes(i-1)?1:0)).join(',');let s=M.get(k);if(s===undefined){let R=F.map(i=>i===2*P.length?[0n,0n,0n,0n,1n]:i%2&&F.includes(i-1)?tan[i>>1]:base[i>>1]);s=bsg(det(R));if(!s)return null;M.set(k,s);}sign[j]=s;}return sign;}

