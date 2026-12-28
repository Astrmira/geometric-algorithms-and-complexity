function actualSeparatorCarrier(d,seed){
 if(d%3||d%2===0)throw Error("d must be odd multiple of3");
 let names=[],rows=[],roots=[],p=[],rails=[],copies=[],anchors=[],S=[],inactive=[],state=seed>>>0;
 const rng=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0};
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rng()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function v(s){let i=names.length;names.push(s);return i}
 function row(ps,ns){rows.push([...ps.map(x=>[x,1]),...ns.map(x=>[x,0])])}
 function fresh(s){let a=[v(s+"_a"),v(s+"_b")];inactive.push(...a);return a}
 function root(x,a=fresh(names[x])){row([x,...a],[]);roots.push(x)}
 for(let i=0;i<=d;i++)S.push(Array.from({length:8},(_,s)=>v("S"+i+"_"+s)));
 const dummy=Array.from({length:3},(_,i)=>v("dummy"+i)),lastExtra=v("init_extra");inactive.push(...S[0].slice(1),lastExtra);
 const initialAlt=[...S[0].slice(1),lastExtra];
 [S[0][0],...dummy].forEach((r,i)=>root(r,initialAlt.slice(2*i,2*i+2)));
 const c=v("final_c"),e=v("final_e");root(c);root(e);
 for(let i=0;i<d;i++){p.push(v("p"+i));root(p[i]);rails.push([v("r"+i+"_0"),v("r"+i+"_1")]);copies.push(Array.from({length:2},(_,j)=>Array.from({length:2},(_,k)=>v("cp"+i+"_"+j+"_"+k))));anchors.push(Array.from({length:2},(_,j)=>Array.from({length:2},(_,k)=>{const x=v("anchor"+i+"_"+j+"_"+k);root(x);return x})))}
 for(let i=0;i<d;i++)row(rails[i],[p[i]]);
 for(let i=0;i<d;i++)for(let z=0;z<2;z++)for(let j=0;j<2;j++)row([copies[i][z][j]],[rails[i][z],anchors[i][z][j]]);
 function left(g,s){const G=[g&1,g>>1&1,g>>2&1],a=s&1,b=s>>1&1,c=s>>2&1;return (G[0]^a)|((G[1]^b)<<1)|((G[2]^c^(G[0]&b))<<2)}
 function next(i,bit,s){const mid=(d-1)/2;if(!bit)return s;if(i===mid)return s===0?2:s===2?0:s;const j=i<mid?i:i-mid-1;return left(j%2?1:2,s)}
 for(let i=0;i<d;i++)for(let r=0;r<8;r++)for(let bit=0;bit<2;bit++)row([S[i+1][next(i,bit,r)]],[S[i][r],copies[i][bit][r>=4?1:0]]);
 for(let r=4;r<8;r++)row([],[S[d][r],c,e]);
 const n=names.length,core=rows.length,m=5*n/3; if(n!==29*d+18||core!==26*d+10)throw Error("core counts");
 const degrees=new Uint8Array(n),pos=new Uint8Array(n);for(const r of rows)for(const [x,s]of r){degrees[x]++;pos[x]+=s}let stubs=[];for(let i=0;i<n;i++){if(degrees[i]>5)throw Error("core degree");for(let k=degrees[i];k<5;k++)stubs.push(i)}
 const F=m-core,II=new Set(inactive),coreScope=new Set(rows.map(r=>r.map(t=>t[0]).sort((a,b)=>a-b).join(",")));
 let valid=false,trials=0;
 while(!valid && ++trials<=10000){let a=shuffle(stubs.filter(x=>II.has(x))),b=shuffle(stubs.filter(x=>!II.has(x)).concat(a.slice(F)));if(a.length<F||b.length!==2*F)throw Error("inactive cardinality");let used=new Set(coreScope),newRows=[];valid=true;
 for(let i=0;i<F;i++){let q=[a[i],b[2*i],b[2*i+1]],key=q.slice().sort((u,v)=>u-v).join(",");if(new Set(q).size!==3||used.has(key)){valid=false;break}used.add(key);newRows.push(q.map(x=>[x,0]))}if(valid)rows.push(...newRows)}
 if(!valid)throw Error("filler failure");const occ=Array.from({length:n},()=>[]),rr=new Uint8Array(n),pp=new Uint8Array(n);for(let k=0;k<m;k++)for(const [x,s]of rows[k]){rr[x]++;pp[x]+=s;occ[x].push(k)}
 if(rr.some(x=>x!==5)||pp.some(x=>x!==1&&x!==2))throw Error("degree or minority");
 let seen=new Set([0]),que=[0];for(let j=0;j<que.length;j++)for(const rid of occ[que[j]])for(const [x]of rows[rid])if(!seen.has(x)){seen.add(x);que.push(x)}if(seen.size!==n)throw Error("connectivity");
 return {d,seed,n,m,core,filler:F,trials,roots,rails,states:S,names,rows,positive2:pp.filter(x=>x===2).length};
}
function checkCarrier(G,sampleCount=1000){const {d,n,m,rows,roots,rails,states}=G;let rules=[],headIndex=Array.from({length:n},()=>[]);const R=rows.filter(r=>r.filter(x=>x[1]===1).length===1);
 for(const r of R){let head=r.find(x=>x[1]===1)[0],guards=r.filter(x=>x[1]===0).map(x=>x[0]),i=rules.length;rules.push({head,guards});for(const v of guards)headIndex[v].push(i)}
 let prng=(G.seed^0x55f76b23)>>>0;function rnd(){prng^=prng<<13;prng^=prng>>>17;prng^=prng<<5;return prng>>>0}
 const count=d<=12?(1<<d):sampleCount;let Q=0,statesChecked=0,checks=0,pinTotals=[0,0],pinBad=[0,0],truth=d===9?new Uint8Array(256):null;
 for(let it=0;it<count;it++){const bits=d<=12?it:rnd()&((1<<d)-1);let x=new Uint8Array(n),active=[],remain=new Uint8Array(rules.length);remain.fill(2);const add=v=>{if(!x[v]){x[v]=1;active.push(v)}};
 for(const v of roots)add(v);for(let i=0;i<d;i++)add(rails[i][bits>>i&1]);for(let j=0;j<active.length;j++)for(const r of headIndex[active[j]])if(--remain[r]===0)add(rules[r].head);
 let q=0;for(const row of rows){checks++;if(row.every(([v,s])=>x[v]!==s))q++}
 let r=0;const mid=(d-1)/2;for(let i=0;i<d;i++){let z=bits>>i&1;if(z){if(i===mid)r=r===0?2:r===2?0:r;else{const j=i<mid?i:i-mid-1,a=r&1,b=r>>1&1,c=r>>2&1;r=j%2?((a^1)|(b<<1)|((c^b)<<2)):(a|((b^1)<<1)|(c<<2));}}if(states[i+1].filter(v=>x[v]).length!==1||!x[states[i+1][r]])throw Error("state mismatch");statesChecked++}
 if(q!==(r>>2&1))throw Error("actual row mismatch");Q+=q;const pin=bits>>mid&1;pinTotals[pin]++;pinBad[pin]+=q;if(truth&&pin){const lo=bits&((1<<mid)-1),hi=bits>>(mid+1);truth[lo|(hi<<mid)]=q;}
 }
 let degree=null;if(truth){for(let s=1;s<truth.length;s*=2)for(let i=0;i<truth.length;i+=2*s)for(let j=i;j<i+s;j++)truth[j+s]^=truth[j];degree=0;for(let x=0;x<truth.length;x++)if(truth[x]){let k=x,w=0;while(k){k&=k-1;w++}degree=Math.max(degree,w)}}return {d,n,m,core:G.core,filler:G.filler,trials:G.trials,positive2:G.positive2,count,Q,statesChecked,checks,pinTotals,pinBad,degree};
}
function run(){const cases=[9,15,21].map(d=>actualSeparatorCarrier(d,0xed571a32^d));return {cases:cases.map(g=>checkCarrier(g))}}
if(typeof require!=="undefined")console.log(JSON.stringify(run(),null,2));