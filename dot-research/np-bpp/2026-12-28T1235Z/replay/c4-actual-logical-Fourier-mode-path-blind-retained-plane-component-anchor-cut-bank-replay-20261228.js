// Fixed logical Fourier path controls, no native physical compiler or lift.
const md=(x,p)=>(x%p+p)%p;
function rank(A,p,n=A[0]?.length||0){A=A.map(r=>r.map(x=>md(x,p)));let k=0;for(let j=0;j<n&&k<A.length;j++){let t=k;while(t<A.length&&!A[t][j])t++;if(t===A.length)continue;[A[k],A[t]]=[A[t],A[k]];let u=1;while(md(u*A[k][j],p)!==1)u++;A[k]=A[k].map(x=>md(u*x,p));for(let i=k+1;i<A.length;i++){const c=A[i][j];if(c)A[i]=A[i].map((x,z)=>md(x-c*A[k][z],p))}k++}return k}
function parity(x){let z=0;while(x){z^=1;x&=x-1}return z}
function build(q,m){let rows=[],labels=[],owners=Array.from({length:m+1},()=>[]),H=[],pins=[],X=[];
 function add(owner,fn,name){let k=labels.length;labels.push({fn,name});owners[owner].push(k);return k}
 for(let i=0;i<m;i++){let owner=i+1;
 const x=Array.from({length:q},(_,t)=>add(owner,U=>+(U[i]===t),"x"+i+"."+t));X.push(x);
 const P=add(owner,U=>1,"P"+i),F=add(owner,U=>0,"F"+i),G=add(owner,U=>0,"G"+i),J=add(owner,U=>0,"J"+i);pins.push(P,F,G,J);rows.push([P,F,G],[P,G,J],[P,J,F]);
 function chain(set){let cur=x[set[0]];for(let a=1;a<set.length;a++){const pre=set.slice(0,a+1),z=add(owner,U=>+pre.includes(U[i]),"sum"+i+"."+labels.length),b=add(owner,U=>1-+pre.includes(U[i]),"bar"+i+"."+labels.length);
 rows.push([cur,x[set[a]],b],[b,z,F]);cur=z}return cur}
 let bank=[];for(let a=1;a<q;a++)bank.push(chain(Array.from({length:q},(_,t)=>t).filter(t=>parity(a&t))));H.push(bank);
 let comp=chain(Array.from({length:q},(_,t)=>t).filter(t=>!parity(t&1)));rows.push([bank[0],comp,F]);
 }
 let slack=[];for(let i=0;i<m-1;i++){let ss=[];for(let a=1;a<q;a++){let z=add(i+1,U=>1-parity(a&U[i])-parity(a&U[i+1]),"slack"+i+"."+a);ss.push(z);rows.push([H[i][a-1],H[i+1][a-1],z])}slack.push(ss)}
 // Logical source rows untouched. Packet0 uses extra readout copies of H1; these are normal views for analytic physical-owner proof, not extra logical labels.
 owners[0]=H[0].slice();
 const V=labels.length,R=rows.length;if(R!==m*(q*(q-2)+4)+(m-1)*(q-1)||V!==m*(q*q-q+4)+(m-1)*(q-1))throw Error('counts');
 if(rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join())).size!==R)throw Error("proper");
 const adj=Array.from({length:V},()=>[]);for(const r of rows)for(const a of r)for(const b of r)if(a!==b)adj[a].push(b);
 let seen=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(const v of adj[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v)}
 if(seen.size!==V)throw Error("connected");
 return {V,R,rows,labels,pins,X,H,owners,slack}
}
let summary={stocks:0,logicalRows:0,properChecks:0,homogeneousRowChecks:0,blockSupportChecks:0,cutChecks:0,localChecks:0,modeChecks:0,trueWordRowChecks:0,bankChecks:0,blindGroupingRows:0,blindRetainedLines:0,blindMixedLabels:0,blindGroupingLabels:0,blindAnchorChecks:0,blindCutBankChecks:0,blindPacketChecks:0,cases:[]};
for(const [q,m] of [[4,3],[4,5],[8,3],[8,4]]){
 const S=build(q,m),d=m*(q-1),z=new Array(m).fill(0),origin=S.labels.map(L=>L.fn(z)),dirs=[];
 for(let i=0;i<m;i++)for(let t=1;t<q;t++){const u=z.slice();u[i]=t;dirs.push(S.labels.map((L,j)=>L.fn(u)-origin[j]))}
 for(const r of S.rows){if(r.reduce((a,j)=>a+origin[j],0)!==1)throw Error("origin");
 for(const v of dirs){if(r.reduce((a,j)=>a+v[j],0)!==0)throw Error("homogeneous");summary.homogeneousRowChecks++}}
 const N=S.labels.map((_,j)=>dirs.map(v=>v[j])),A=S.rows.map(r=>S.labels.map((_,j)=>+r.includes(j))).concat(S.pins.map(i=>S.labels.map((_,j)=>+(i===j))));
 for(const p of [2,3]){if(rank(A,p)!==S.V-d||rank(dirs,p)!==d)throw Error("full chart")}
 function supp(v,p){let out=[];for(let i=0;i<m;i++)if(v.slice(i*(q-1),(i+1)*(q-1)).some(x=>md(x,p)!==0))out.push(i);return out}
 for(const v of N){let a=supp(v,2),b=supp(v,3);if(a.length>2||a.join()!==b.join())throw Error("support");summary.blockSupportChecks++}
 // Blind line-plane grouping from actual GF2 row normals alone.
 const line=v=>v.reduce((b,x,i)=>b|(md(x,2)?1<<i:0),0);
 const sig=N.map(line),planes=new Map(),use=new Map();
 for(const r of S.rows){const L=[...new Set(r.map(j=>sig[j]).filter(Boolean))].sort((a,b)=>a-b);
 if(L.length===3){if((L[0]^L[1]^L[2])!==0)throw Error("GF2 row plane");const key=L.join(",");if(!planes.has(key))planes.set(key,L)}}
 for(const L of planes.values())for(const x of L)use.set(x,(use.get(x)||0)+1);
 const keep=[...new Set(sig.filter(x=>x&&(use.get(x)||0)>=2))],parents=keep.map((_,i)=>i);
 const find=i=>parents[i]===i?i:parents[i]=find(parents[i]);
 const un=(a,b)=>{a=find(a);b=find(b);if(a!==b)parents[b]=a};
 let piv=[],basisIDs=[];
 function red(x){let z=0n;for(let j=d-1;j>=0;j--)if((x>>j)&1&&piv[j]){x^=piv[j].x;z^=piv[j].z}return{x,z}}
 for(let id=0;id<keep.length;id++){let R=red(keep[id]);if(R.x){const j=31-Math.clz32(R.x),b=basisIDs.length;basisIDs.push(id);piv[j]={x:R.x,z:R.z^(1n<<BigInt(b))}}else for(let b=0;b<basisIDs.length;b++)if((R.z>>BigInt(b))&1n)un(id,basisIDs[b]);}
 if(basisIDs.length!==d)throw Error("retained span");
 const comps=new Set(keep.map((_,i)=>find(i)));if(comps.size!==m)throw Error("component count");
 const compOf=[];for(let i=0;i<m;i++){let roots=new Set();for(const v of S.X[i].slice(1)){const k=keep.indexOf(sig[v]);if(k<0)throw Error("selector removed");roots.add(find(k))}if(roots.size!==1)throw Error("split mode");compOf.push([...roots][0]);}
 if(new Set(compOf).size!==m)throw Error("merged modes");
 let graph=new Set(),mixed=0,rootSupport=[];const rootAdj=new Map([...comps].map(c=>[c,new Set()]));
 for(let id=0;id<sig.length;id++){const R=red(sig[id]);if(R.x)throw Error("projection not spanned");
 const C=new Set();for(let b=0;b<basisIDs.length;b++)if((R.z>>BigInt(b))&1n)C.add(find(basisIDs[b]));
 rootSupport[id]=[...C];if(C.size===2){const [a,b]=[...C];rootAdj.get(a).add(b);rootAdj.get(b).add(a)}
 const idx=[...C].map(c=>compOf.indexOf(c)).sort((a,b)=>a-b),expected=supp(N[id],2);if(idx.join()!==expected.join())throw Error("bound group wrong");
 if(idx.length===2){graph.add(idx.join(","));mixed++;if(keep.includes(sig[id]))throw Error("mixed retained")}
 }
 if(graph.size!==m-1||[...graph].some(x=>{let[a,b]=x.split(",").map(Number);return b!==a+1}))throw Error("path");
 const ep=[...comps].filter(c=>rootAdj.get(c).size===1).sort((a,b)=>a-b);if(ep.length!==2||[...comps].some(c=>rootAdj.get(c).size>2))throw Error("blind path structure");
 const order=[ep[0]];for(let i=0;i<order.length;i++){const nn=[...rootAdj.get(order[i])].filter(c=>i===0||c!==order[i-1]);if(nn.length>1)throw Error("blind branch");if(nn.length)order.push(nn[0])}
 if(order.length!==m||new Set(order).size!==m)throw Error("blind path walk");
 const own=Array.from({length:m},()=>[]),anchors=Array.from({length:m},()=>new Set());
 for(let j=0;j<S.V;j++){const z=rootSupport[j].map(c=>order.indexOf(c));own[z.length?Math.min(...z):0].push(j)}
 for(const r of S.rows){const su=r.map(j=>rootSupport[j]),mix=su.findIndex(x=>x.length===2);
 if(mix>=0&&su.filter(x=>x.length===1).length===2){for(let k=0;k<3;k++)if(su[k].length===1)anchors[order.indexOf(su[k][0])].add(r[k])}
 }
 for(let i=0;i<m;i++){const A=[...anchors[i]],pure=own[i].filter(j=>rootSupport[j].length===1);
 if(rank(A.map(j=>N[j]),2)!==Math.log2(q)||rank(A.map(j=>N[j]),3)!==q-1||rank(pure.map(j=>N[j]),3)!==q-1)throw Error("blind anchor");summary.blindAnchorChecks++}
 const cuts=[];
 for(let i=0;i<m-1;i++){const L=own.slice(0,i+1).flat(),R=own.slice(i+1).flat(),B=[];
 const base={};for(const p of [2,3])base[p]=[rank(L.map(j=>N[j]),p),rank(R.map(j=>N[j]),p)];
 for(let j=0;j<S.V;j++){let ok=true;for(const p of [2,3])if(rank(L.concat(j).map(k=>N[k]),p)!==base[p][0]||rank(R.concat(j).map(k=>N[k]),p)!==base[p][1]){ok=false;break}if(ok)B.push(j)}
 if(rank(B.map(j=>N[j]),2)!==Math.log2(q)||rank(B.map(j=>N[j]),3)!==q-1)throw Error("blind bank");cuts.push(B);summary.blindCutBankChecks++;
 }
 for(let i=0;i<m;i++){const B=[...(i>0?cuts[i-1]:[...anchors[0]]),...(i<m-1?cuts[i]:[])];if(rank(B.map(j=>N[j]),2)>2*Math.log2(q)||rank(B.concat(own[i]).map(j=>N[j]),3)!==rank(B.map(j=>N[j]),3))throw Error("blind local span");summary.blindPacketChecks++}
 summary.blindGroupingRows+=planes.size;summary.blindRetainedLines+=keep.length;summary.blindMixedLabels+=mixed;summary.blindGroupingLabels+=sig.length;
 for(let i=0;i<m;i++){if(rank(S.H[i].map(j=>N[j]),2)!==Math.log2(q)||rank(S.H[i].map(j=>N[j]),3)!==q-1)throw Error("H rank");summary.bankChecks++}
 for(let i=0;i<m;i++){const L=S.owners.slice(0,i+1).flat(),R=S.owners.slice(i+1).flat();
 for(const p of [2,3]){let rl=rank(L.map(j=>N[j]),p),rr=rank(R.map(j=>N[j]),p),rb=rank([...L,...R].map(j=>N[j]),p),h=p===2?Math.log2(q):q-1;
 if(rb!==d||rl+rr-rb!==h||rank(L.concat(S.H[i]).map(j=>N[j]),p)!==rl||rank(R.concat(S.H[i]).map(j=>N[j]),p)!==rr)throw Error("cut bank");summary.cutChecks++;
 }}
 for(let i=0;i<=m;i++){let h=i===0?S.H[0]:i===m?S.H[m-1]:S.H[i-1].concat(S.H[i]);
 if(rank(h.map(j=>N[j]),3)!==rank(h.concat(S.owners[i]).map(j=>N[j]),3)||rank(h.map(j=>N[j]),2)!==(i>0&&i<m?2:1)*Math.log2(q))throw Error("local span");summary.bankChecks++}
 for(let i=0;i<m-1;i++){let accepted=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++){let u=z.slice();u[i]=a;u[i+1]=b;
 let good=S.slack[i].every(j=>{const v=S.labels[j].fn(u);return v===0||v===1});if(good!==(a===0||b===0))throw Error("local menu");if(good)accepted++;summary.localChecks++}if(accepted!==2*q-1)throw Error("local count")}
 let count=0;for(let U=0;U<q**m;U++){const t=Array.from({length:m},(_,i)=>Math.floor(U/q**i)%q),word=S.labels.map(L=>L.fn(t)),valid=word.every(v=>v===0||v===1)&&S.rows.every(r=>r.reduce((a,j)=>a+word[j],0)===1),expect=t.slice(1).every((v,i)=>v===0||t[i]===0);
 if(valid!==expect)throw Error("mode");if(valid){count++;summary.trueWordRowChecks+=S.R;}summary.modeChecks++}
 let dp=[1,q];for(let i=2;i<=m;i++)dp[i]=dp[i-1]+(q-1)*dp[i-2];if(count!==dp[m])throw Error("global DP count");
 summary.stocks++;summary.logicalRows+=S.R;summary.properChecks+=S.R;summary.cases.push({q,m,logicalRows:S.R,logicalLabels:S.V,dim:d,adhesion:[Math.log2(q),q-1],trueModeCount:count});
}
console.log(JSON.stringify(summary));
// Verified output:
// {"stocks":4,"logicalRows":513,"properChecks":513,"homogeneousRowChecks":11440,"blockSupportChecks":601,"cutChecks":30,"localChecks":416,"modeChecks":5696,"trueWordRowChecks":60156,"bankChecks":34,"blindGroupingRows":232,"blindRetainedLines":237,"blindMixedLabels":53,"blindGroupingLabels":601,"blindAnchorChecks":15,"blindCutBankChecks":11,"blindPacketChecks":15,"cases":[{"q":4,"m":3,"logicalRows":42,"logicalLabels":54,"dim":9,"adhesion":[2,3],"trueModeCount":19},{"q":4,"m":5,"logicalRows":72,"logicalLabels":92,"dim":15,"adhesion":[2,3],"trueModeCount":97},{"q":8,"m":3,"logicalRows":170,"logicalLabels":194,"dim":21,"adhesion":[3,7],"trueModeCount":71},{"q":8,"m":4,"logicalRows":229,"logicalLabels":261,"dim":28,"adhesion":[3,7],"trueModeCount":176}]}
