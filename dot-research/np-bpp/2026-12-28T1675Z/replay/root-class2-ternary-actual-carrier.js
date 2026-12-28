function generator(d,seed){
 if(d%2)throw Error("even d required");let names=[],rows=[],fixed=[],rails=[],S=[],inactive=[],state=seed>>>0;
 const rng=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0};
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rng()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function v(s){let i=names.length;names.push(s);return i}
 function row(ps,ns){rows.push([...ps.map(x=>[x,1]),...ns.map(x=>[x,0])])}
 function root(x,a=null){if(!a){a=[v(names[x]+"_a"),v(names[x]+"_b")];inactive.push(...a)}row([x,...a],[]);fixed.push(x)}
 S.push(Array.from({length:27},(_,s)=>v("S0_"+s)));const dummy=Array.from({length:12},(_,i)=>v("dummy"+i));const init=S[0].slice(1);inactive.push(...init);[S[0][0],...dummy].forEach((r,i)=>root(r,init.slice(2*i,2*i+2)));
 function left(i,epsilon,s){let a=s%3,b=Math.floor(s/3)%3,c=Math.floor(s/9);if(i%2===0)b=(b+epsilon)%3;else{c=(c+epsilon*b)%3;a=(a+epsilon)%3}return a+3*b+9*c}
 for(let i=0;i<d;i++){
 let B=Array.from({length:3},(_,e)=>v("b"+i+"_"+e));rails.push(B);row(B,[]);
 let leaf=B.map((b,e)=>{let mid=Array.from({length:2},(_,j)=>v("M"+i+"_"+e+"_"+j));for(let j=0;j<2;j++){let a=v("Manchor"+i+"_"+e+"_"+j);root(a);row([mid[j]],[b,a]);}let L=Array.from({length:7},(_,j)=>v("L"+i+"_"+e+"_"+j));for(let j=0;j<7;j++){let a=v("Lanchor"+i+"_"+e+"_"+j);root(a);row([L[j]],[mid[j<4?0:1],a]);}return L});
 let R=Array.from({length:27},(_,s)=>v("R"+i+"_"+s)),T=Array.from({length:27},(_,s)=>v("S"+(i+1)+"_"+s));S.push(T);
 for(let e=0;e<3;e++)for(let s=0;s<27;s++){const dest=left(i,e,s);row([e===2?T[dest]:R[dest]],[S[i][s],leaf[e][Math.min(6,Math.floor(s/4))]])}
 for(let s=0;s<27;s++){const a=v("bridge"+i+"_"+s);root(a);row([T[s]],[R[s],a])}
 }
 for(let s=9;s<18;s++){const a=v("finalA"+s),b=v("finalB"+s);root(a);root(b);row([],[S[d][s],a,b])}
 const n=names.length,m=5*n/3,core=rows.length,F=m-core;if(n!==246*d+93||core!==190*d+40)throw Error("size mismatch");
 const deg=new Uint8Array(n),pos=new Uint8Array(n);for(const r of rows)for(const [x,s]of r){deg[x]++;pos[x]+=s};let stubs=[];for(let i=0;i<n;i++){if(deg[i]>5)throw Error("degree");for(let k=deg[i];k<5;k++)stubs.push(i)}
 const II=new Set(inactive),coreScope=new Set(rows.map(r=>r.map(t=>t[0]).sort((a,b)=>a-b).join(",")));if(coreScope.size!==core)throw Error("core duplicate");
 let valid=false,trials=0;
 while(!valid&&++trials<=20000){let a=shuffle(stubs.filter(x=>II.has(x))),b=shuffle(stubs.filter(x=>!II.has(x)).concat(a.slice(F)));if(a.length<F||b.length!==2*F)throw Error("inactive cardinality");let used=new Set(coreScope),newRows=[];valid=true;for(let i=0;i<F;i++){let q=[a[i],b[2*i],b[2*i+1]],key=q.slice().sort((u,v)=>u-v).join(",");if(new Set(q).size!==3||used.has(key)){valid=false;break}used.add(key);newRows.push(q.map(x=>[x,0]))}if(valid)rows.push(...newRows)}
 if(!valid)throw Error("filler failure");const occ=Array.from({length:n},()=>[]),rr=new Uint8Array(n),pp=new Uint8Array(n);for(let k=0;k<m;k++)for(const [x,s]of rows[k]){rr[x]++;pp[x]+=s;occ[x].push(k)}
 if(rr.some(x=>x!==5)||pp.some(x=>x!==1&&x!==2)||pp.filter(x=>x===2).length!==54*d)throw Error("degree or minority");
 let seen=new Set([0]),que=[0];for(let j=0;j<que.length;j++)for(const rid of occ[que[j]])for(const [x]of rows[rid])if(!seen.has(x)){seen.add(x);que.push(x)}if(seen.size!==n)throw Error("connectivity");
 return {d,seed,n,m,core,filler:F,trials,fixed,rails,states:S,names,rows,positive2:pp.filter(x=>x===2).length};
}
function check(G){const {d,n,m,rows,fixed,rails,states}=G;let rules=[],headIndex=Array.from({length:n},()=>[]);for(const r of rows.filter(r=>r.filter(x=>x[1]===1).length===1)){let head=r.find(x=>x[1]===1)[0],guards=r.filter(x=>x[1]===0).map(x=>x[0]),i=rules.length;rules.push({head,guards});for(const v of guards)headIndex[v].push(i)}
 let prng=(G.seed^0x8b52c133)>>>0;function rnd(){prng^=prng<<13;prng^=prng>>>17;prng^=prng<<5;return prng>>>0};const L=3**d,count=d<=6?L:500;let Q=0,statesChecked=0,checks=0;
 for(let it=0;it<count;it++){let k=d<=6?it:rnd()%L;const modes=Array.from({length:d},()=>{const a=k%3;k=Math.floor(k/3);return a});let x=new Uint8Array(n),active=[],remain=new Uint8Array(rules.length);remain.fill(2);const add=v=>{if(!x[v]){x[v]=1;active.push(v)}};
 for(const v of fixed)add(v);for(let i=0;i<d;i++)add(rails[i][modes[i]]);for(let j=0;j<active.length;j++)for(const r of headIndex[active[j]])if(--remain[r]===0)add(rules[r].head);
 let q=0;for(const row of rows){checks++;if(row.every(([v,s])=>x[v]!==s))q++}let a=0,b=0,c=0;for(let i=0;i<d;i++){const z=modes[i];if(i%2===0)b=(b+z)%3;else{a=(a+z)%3;c=(c+z*b)%3}const r=a+3*b+9*c;if(states[i+1].filter(v=>x[v]).length!==1||!x[states[i+1][r]])throw Error("state mismatch");statesChecked++}if(q!==Number(c===1))throw Error("source mismatch");Q+=q;
 }
 return {d,n,m,core:G.core,filler:G.filler,trials:G.trials,positive2:G.positive2,count,Q,statesChecked,checks};
}
function fourier(d){const L=3**d,f=new Uint8Array(L);for(let x=0;x<L;x++){let k=x,b=0,c=0;for(let i=0;i<d;i+=2){b=(b+k%3)%3;k=Math.floor(k/3);c=(c+(k%3)*b)%3;k=Math.floor(k/3)}f[x]=Number(c===1)}const mass=f.reduce((a,b)=>a+b,0);for(let s=1;s<L;s*=3)for(let i=0;i<L;i+=3*s)for(let j=i;j<i+s;j++){const a=f[j],b=f[j+s],c=f[j+2*s];f[j]=(a+b+c)%7;f[j+s]=(a+4*b+2*c)%7;f[j+2*s]=(a+2*b+4*c)%7}return {d,mass,support:f.filter(a=>a!==0).length,constant:f[0]}}
function run(){return {cases:[2,4,6,8,12].map(d=>check(generator(d,0xca34b971^d))),fourier:[2,4,6,8].map(fourier)}}
if(typeof require!=="undefined")console.log(JSON.stringify(run(),null,2));