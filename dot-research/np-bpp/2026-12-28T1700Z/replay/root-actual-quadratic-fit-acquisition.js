function fitActualQuadratic(input,cap=8,sampleCount=512){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[],tr=Array.from({length:n},()=>[]);
 for(let ri=0;ri<rows.length;ri++){let pos=[],neg=[];for(let[v,s]of rows[ri])(s===gauge[v]?pos:neg).push(v);if(pos.length===3)R.push({p:pos,ri});else if(pos.length===2)C.push({p:pos,tail:neg[0],ri});else if(pos.length===1)H.push({head:pos[0],tails:neg,ri});else F.push({r:neg,ri})}
 const sizes=R.map(()=>3).concat(C.map(()=>2)),G=sizes.length,baseMode=Array(G).fill(0),mod=(x,p)=>(x%p+p)%p;
 R.forEach(({p,ri},g)=>p.forEach((v,o)=>tr[v].push({g,o,parents:[],ri})));C.forEach(({p,tail,ri},i)=>p.forEach((v,o)=>tr[v].push({g:R.length+i,o,parents:[tail],ri})));H.forEach(({head,tails,ri})=>tr[head].push({parents:tails,ri}));
 let evals=0,actualChecks=0;
 function closure(modes){evals++;let x=new Uint8Array(n);for(let i=0;i<R.length;i++)x[R[i].p[modes[i]]]=1;let changed=true;while(changed){changed=false;for(let i=0;i<C.length;i++){const {tail,p}=C[i],v=p[modes[R.length+i]];if(x[tail]&&!x[v]){x[v]=1;changed=true}}for(const{head,tails}of H)if(!x[head]&&tails.every(v=>x[v])){x[head]=1;changed=true}}return x}
 const b=closure(baseMode),singles=[],pairs=[],valid3=new Uint8Array(n);valid3.fill(1);let support2=Array.from({length:n},()=>new Set()),support3=Array.from({length:n},()=>new Set()),pairRefute=Array(n).fill(null);
 for(let g=0;g<G;g++){let s=[new Uint8Array(n)];for(let a=1;a<sizes[g];a++){let p=baseMode.slice();p[g]=a;const x=closure(p);s.push(Int8Array.from(x,(v,i)=>v-b[i]));for(let v=0;v<n;v++)if(s[a][v]){support2[v].add(g);support3[v].add(g)}}singles.push(s)}
 for(let i=0;i<G;i++)for(let j=i+1;j<G;j++){let table=Array.from({length:sizes[i]},()=>Array.from({length:sizes[j]},()=>new Int8Array(n))),c3=new Uint8Array(n);for(let a=1;a<sizes[i];a++)for(let c=1;c<sizes[j];c++){let p=baseMode.slice();p[i]=a;p[j]=c;let x=closure(p);for(let v=0;v<n;v++){let w=x[v]-b[v]-singles[i][a][v]-singles[j][c][v];table[a][c][v]=w;if(w&1){support2[v].add(i);support2[v].add(j)}if(a===1&&c===1){c3[v]=mod(w,3);if(c3[v]){support3[v].add(i);support3[v].add(j)}}else if(mod(w,3)!==mod(c3[v]*a*c,3)&&valid3[v]){valid3[v]=0;pairRefute[v]={i,j,a,c,actual:mod(w,3),pred:mod(c3[v]*a*c,3)}}}}
 pairs.push({i,j,table,c3})}
 function predict(p){let x=Int32Array.from(b),y=Int32Array.from(b);for(let g=0;g<G;g++)if(p[g])for(let v=0;v<n;v++){x[v]+=singles[g][p[g]][v];y[v]+=singles[g][p[g]][v]}for(let {i,j,table,c3}of pairs)if(p[i]&&p[j])for(let v=0;v<n;v++){x[v]+=table[p[i]][p[j]][v];y[v]+=c3[v]*p[i]*p[j]}
 return [Uint8Array.from(x,v=>v&1),Uint8Array.from(y,v=>mod(v,3))]}
 let state=(seed^0x2a5a7481)>>>0;function rng(p){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%p}
 let fail2=new Uint32Array(n),fail3=new Uint32Array(n),w2=Array(n).fill(null),w3=Array(n).fill(null),samplePolicies=[];
 for(let k=0;k<sampleCount;k++){let p=sizes.map(rng),x=closure(p),[u,v]=predict(p);samplePolicies.push(p);for(let i=0;i<n;i++){if(u[i]!==x[i]){fail2[i]++;if(w2[i]===null)w2[i]=k}if(valid3[i]&&v[i]!==x[i]){fail3[i]++;if(w3[i]===null)w3[i]=k}}
 let q=0;for(let row of rows){actualChecks++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++}if(q!==F.filter(x0=>x0.r.every(v=>x[v])).length)throw Error("actual bad rows")}
 const small=new Map(),unknown=[];
 // Verify candidate Boolean truth on entire measured essential support, then store exact table.
 function modeDecode(k,gs){let p=baseMode.slice();for(let g of gs){p[g]=k%sizes[g];k=Math.floor(k/sizes[g])}return p}
 for(let v=0;v<n;v++){let fields=[];if(!fail2[v])fields.push([2,support2[v]]);if(valid3[v]&&!fail3[v])fields.push([3,support3[v]]);fields.sort((a,b)=>a[1].size-b[1].size);let which=fields.find(x=>x[1].size<=cap);if(!which){unknown.push({v,reason:fields.length?"support cap":"refuted"});continue}
 let [p,s]=which,gs=[...s].sort((a,b)=>a-b),L=gs.reduce((x,g)=>x*sizes[g],1),table=new Uint8Array(L),ok=true;
 for(let k=0;k<L;k++){let m=modeDecode(k,gs),x=b[v];for(let g of gs)x+=singles[g][m[g]][v];for(let {i,j,table,c3}of pairs)if(m[i]&&m[j])x+=p===2?table[m[i]][m[j]][v]:c3[v]*m[i]*m[j];x=mod(x,p);if(x>1){ok=false;break}table[k]=x}
 if(ok)small.set(v,{p,gs,table});else unknown.push({v,reason:"nonBoolean"})}
 function val(v,m,A,unknownValue=1){let t=A.get(v);if(!t)return unknownValue;let k=0,s=1;for(let g of t.gs){k+=m[g]*s;s*=sizes[g]}return t.table[k]}
 function verify(v,A,kind,ranked){let t=A.get(v),rules=kind==="lower"?tr[v].filter(t=>t.parents.every(x=>ranked.has(x))):tr[v];let gs=[...new Set([...t.gs,...rules.flatMap(t=>[...(t.g===undefined?[]:[t.g]),...t.parents.flatMap(w=>A.get(w)?.gs??[])])])].sort((a,b)=>a-b);if(gs.length>cap)return false;
 let L=gs.reduce((x,g)=>x*sizes[g],1);for(let k=0;k<L;k++){let m=modeDecode(k,gs),h=val(v,m,A),u=rules.some(t=>(t.g===undefined||m[t.g]===t.o)&&t.parents.every(w=>val(w,m,A)));if(kind==="lower"?h&&!u:!h&&u)return false}return true}
 let UP=new Map(small),passes=0;for(;;){let del=[];for(let v of UP.keys())if(!verify(v,UP,"upper"))del.push(v);if(!del.length)break;passes++;for(let v of del)UP.delete(v)}
 let ranked=new Set(),rounds=0;for(;;){let add=[];for(let v of UP.keys())if(!ranked.has(v)&&verify(v,UP,"lower",ranked))add.push(v);if(!add.length)break;rounds++;for(let v of add)ranked.add(v)}
 let confirmed=[...ranked].map(v=>({v,p:UP.get(v).p,groups:UP.get(v).gs}));
 return {seed,n,m:rows.length,groups:G,pairEdits:evals-sampleCount,seedGroups:R.length,binaryGroups:C.length,negativeRows:F.length,sampleCount,originalChecks:actualChecks,gf3PairCompatible:valid3.filter(x=>x).length,gf2Survive:fail2.filter(x=>x===0).length,gf3Survive:valid3.filter((x,v)=>x&&fail3[v]===0).length,eitherSurvive:Array.from({length:n},(_,i)=>!fail2[i]||valid3[i]&&!fail3[i]).filter(Boolean).length,measuredSmallBoolean:small.size,upperVerified:UP.size,upperPasses:passes,exactConfirmed:ranked.size,lowerRounds:rounds,allExactNegativeRows:F.filter(x=>x.r.every(w=>ranked.has(w))).length,confirmed,unknown,perVariable:Array.from({length:n},(_,v)=>({v,gf2Support:support2[v].size,gf3Support:support3[v].size,valid3:!!valid3[v],fail2:fail2[v],fail3:fail3[v],w2:w2[v],w3:w3[v],pairRefute:pairRefute[v]})),samplePolicies};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(u=>fitActualQuadratic(u)),null,2))}
