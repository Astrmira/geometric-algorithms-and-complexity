// Fixed raw K=2 L=1 positive OR3 parser and negative 2CNF-control; no random or tuning.
function bi(i){return 1n<<BigInt(i)}
function low(x){return (x&-x).toString(2).length-1}
function biter(x){let a=[];while(x){let p=low(x);a.push(p);x^=bi(p)}return a}
function echelon(rows){let E=new Map;for(let w of rows){while(w){let p=low(w);if(E.has(p))w^=E.get(p);else{E.set(p,w);break}}}return E}
function signatures(rows,N){let E=echelon(rows.map(r=>r.reduce((a,i)=>a^bi(i),0n))),q=Array(N).fill(0n),j=0;for(let i=0;i<N;i++)if(!E.has(i))q[i]=bi(j++);for(let p of [...E.keys()].sort((a,b)=>b-a)){let w=E.get(p)^bi(p),v=0n;for(let i of biter(w))v^=q[i];q[p]=v;}return{q,d:j,rank:E.size}}
function makeBase(kind){let clauses=[];
if(kind==="K33"){for(let i=0;i<3;i++){let v=[3*i,3*i+1,3*i+2];clauses.push(v.map(x=>[x,1]),v.map(x=>[x,-1]))}
for(let j=0;j<3;j++){let v=[3*((j+1)%3)+j,3*((j+2)%3)+j,3*j+j];for(let sg of [[1,1,-1],[-1,-1,1],[-1,-1,-1]])clauses.push(v.map((x,i)=>[x,sg[i]]))}}
else{clauses=[[[0,1],[1,1],[2,1]],[[0,1],[1,-1],[2,-1]]]}
let sem=[...new Set(clauses.flat().map(([v])=>"a"+v))],rows=[];
for(let r=0;r<clauses.length;r++)for(let j=0;j<3;j++)sem.push("h"+r+"_"+j,"l"+r+"_"+j);
for(let w of sem)rows.push([w,"bar_"+w,"c_"+w],["s_"+w,"t_"+w,"c_"+w],["s_"+w,"t_"+w,"d_"+w],["c_"+w,"d_"+w,"e_"+w]);
for(let r=0;r<clauses.length;r++){rows.push([0,1,2].map(j=>"h"+r+"_"+j));for(let j=0;j<3;j++){let[v,sg]=clauses[r][j];rows.push(["h"+r+"_"+j,(sg===1?"bar_a":"a")+v,"l"+r+"_"+j]);}}
return rows;}
function groupedSolve(groups,rt){let counts=new Map(rt.map(r=>[r,[0,0]]));for(let g of groups)for(let a of g)counts.get(a.L.r)[a.L.f]++;
let fail=reason=>({ok:false,reason}),flip=new Map;
for(let[r,[p,n]]of counts){if(p+n!==5||Math.min(p,n)!==2)return fail("root exact5/sign balance");flip.set(r,p===3?1:0)}
let classes=new Map;
for(let g of groups){let lits=g.map(x=>[x.L.r,x.L.f^flip.get(x.L.r)]),roots=lits.map(x=>x[0]).sort((a,b)=>a-b),k=roots.join(",");if(!classes.has(k))classes.set(k,{roots,rows:[]});let c=classes.get(k);c.rows.push(roots.map(v=>lits.find(x=>x[0]===v)[1]))}
let As=[],Bs=[];for(let c of classes.values()){if(c.rows.length===2)As.push(c);else if(c.rows.length===3)Bs.push(c);else return fail("scope multiplicity");if(new Set(c.rows.map(r=>r.join(""))).size!==c.rows.length)return fail("duplicate signed row")}
if(As.length!==Bs.length)return fail("shore sizes");let rootA=new Map,rootB=new Map;
for(let i=0;i<As.length;i++){let c=As[i];if(!c.rows.some(r=>r.every(x=>x===0))||!c.rows.some(r=>r.every(x=>x===1)))return fail("A not uniform NAE");for(let r of c.roots){if(rootA.has(r))return fail("two A groups");rootA.set(r,i)}}
for(let i=0;i<Bs.length;i++){let c=Bs[i];let pos=c.rows.map(r=>r.map((x,j)=>x===0?j:-1).filter(j=>j>=0));if(c.roots.some((r,j)=>pos.filter(p=>p.includes(j)).length!==1))return fail("B positive partition");let sizes=pos.map(p=>p.length).sort().join(",");if(sizes==="1,1,1")c.bad=null;else if(sizes==="0,1,2")c.bad=c.roots[pos.find(p=>p.length===1)[0]];else return fail("B menu");for(let r of c.roots){if(rootB.has(r))return fail("two B groups");rootB.set(r,i)}}
if(rt.some(r=>!rootA.has(r)||!rootB.has(r)))return fail("missing endpoint");
let VA=new Set([0]),VB=new Set(),qa=[0];for(let h=0;h<qa.length;h++)for(let e of As[qa[h]].roots){let j=rootB.get(e);if(!VB.has(j)){VB.add(j);for(let f of Bs[j].roots){let i=rootA.get(f);if(!VA.has(i)){VA.add(i);qa.push(i)}}}}if(VA.size!==As.length||VB.size!==Bs.length)return fail("support disconnected");
let M=new Set;let bads=Bs.map(c=>c.bad);let preferred=bads.every(x=>x!==null)&&new Set(bads.map(e=>rootA.get(e))).size===As.length;
if(preferred)bads.forEach(e=>M.add(e));else{let matchB=Array(Bs.length).fill(null);function augA(i,seen){for(let e of As[i].roots){let j=rootB.get(e);if(seen.has(j))continue;seen.add(j);if(matchB[j]===null||augA(rootA.get(matchB[j]),seen)){matchB[j]=e;return true}}return false}for(let i=0;i<As.length;i++)if(!augA(i,new Set))return fail("PM algorithm");matchB.forEach(e=>M.add(e))}
let needs=Bs.map((c,i)=>[c,i]).filter(([c])=>c.bad!==null&&M.has(c.bad)).map(([c,i])=>i),matchA=Array(As.length).fill(null);
function augB(j,seen){for(let e of Bs[j].roots){if(M.has(e))continue;let i=rootA.get(e);if(seen.has(i))continue;seen.add(i);if(matchA[i]===null||augB(rootB.get(matchA[i]),seen)){matchA[i]=e;return true}}return false}
for(let j of needs)if(!augB(j,new Set))return fail("extra extension");let J=new Set(matchA.filter(x=>x!==null)),selected=new Set([...M,...J]),z=new Map(rt.map(r=>[r,Number(selected.has(r))^flip.get(r)]));
let badCount=values=>groups.filter(g=>g.every(a=>(values.get(a.L.r)^a.L.f)===0)).length,initial=new Map(rt.map(r=>[r,Number(M.has(r))^flip.get(r)]));
return{ok:true,vals:z,report:{A:As.length,B:Bs.length,rootEdges:rt.length,canonicalFlipCount:[...flip.values()].filter(Boolean).length,preferredAllBadMatching:preferred,initialMatching:M.size,initialBad:badCount(initial),badMatchedB:needs.length,extraMatching:J.size,finalSourceBad:badCount(z)}}}
function cloud(base){let D=new Map;for(let r of base)for(let w of r)D.set(w,(D.get(w)||0)+1);
let rows=[],N=0,S=new Map,type=[];function fresh(w){type.push(w);return N++}
for(let [w,d] of D){let P=4*d,Y=[],Z=[],sing=[];for(let i=0;i<P;i++){Y.push(fresh(w+":y"+i));Z.push(fresh(w+":z"+i));}
let edges=[];for(let i=0;i<P;i++)edges.push([i,(i+1)%P]);for(let i=0;i<P/2;i++)edges.push([i,i+P/2]);
for(let [i,j] of edges){let x=fresh(w+":a"+sing.length);sing.push(x);rows.push([x,Y[i],Z[i]],[x,Y[j],Z[j]])}S.set(w,sing);}
let at=new Map;for(let r of base)for(let c=0;c<6;c++)rows.push(r.map(w=>{let i=at.get(w)||0;at.set(w,i+1);return S.get(w)[i]}));
for(let[w,l]of S)if(at.get(w)!==l.length)throw Error("singleton use");
let deg=Array(N).fill(0),uniq=new Set,proper=true;for(let r of rows){if(new Set(r).size!==3)proper=false;r.forEach(i=>deg[i]++);uniq.add(r.slice().sort((a,b)=>a-b).join(","));}
let incident=Array.from({length:N},()=>[]);rows.forEach((r,j)=>r.forEach(i=>incident[i].push(j)));
let V=new Set([0]),R=new Set(),Q=[0];for(let h=0;h<Q.length;h++)for(let j of incident[Q[h]])if(!R.has(j)){R.add(j);for(let v of rows[j])if(!V.has(v)){V.add(v);Q.push(v)}}
return{N,rows,type,proper,distinct:uniq.size===rows.length,cubic:deg.every(d=>d===3),connected:V.size===N&&R.size===rows.length};}
function parser(raw){let {q,d,rank}=signatures(raw.rows,raw.N),M=new Map,cls=[],sz=[],cQ=[];for(let v of q){let key=v.toString();if(!M.has(key)){M.set(key,sz.length);sz.push(0);cQ.push(v)}let i=M.get(key);cls.push(i);sz[i]++}
let C=sz.length,z=M.get("0"),max=Math.max(...sz),mn=Math.min(...sz),heavy=sz.map((s,i)=>[s,i]).filter(([s])=>2*s>=max).map(x=>x[1]);let out={N:raw.N,rows:raw.rows.length,proper:raw.proper,distinct:raw.distinct,cubic:raw.cubic,connected:raw.connected,rankGF2:rank,nullity:d,classes:C,min:mn,max,heavy:heavy.length,zeroClassSize:z===undefined?0:sz[z]};
function reject(reason){return {...out,status:"UNKNOWN",reason}}
if(heavy.length!==1||heavy[0]!==z)return reject("heavy not exact zero");
let priv=sz.map(s=>s<3*mn),project=raw.rows.map(r=>r.map(i=>cls[i])),pairs=new Map,owned=new Map,ex=[],pins=[];
for(let r of project){let pp=r.filter(i=>priv[i]),aa=r.filter(i=>!priv[i]);if(pp.length===0){ex.push(r);continue}if(pp.length!==2||aa.length!==1)return reject("row type");
pp.sort((x,y)=>x-y);let key=pp.join(",")+"|"+aa[0];for(let p of pp){if(owned.has(p)&&owned.get(p)!==key)return reject("pair ownership");owned.set(p,key)}pairs.set(key,[...pp,aa[0]]);}
for(let i=0;i<C;i++)if(priv[i]&&!owned.has(i))return reject("unused private");
for(let [p,q,a]of pairs.values())if(p===q)pins.push(a);
let aliasRows=project.map(r=>r.reduce((a,i)=>a^bi(i),0n));aliasRows.push(bi(z));let aliasRank=echelon(aliasRows).size;
out.aliasedParityDim=C-aliasRank;out.pairs=pairs.size;out.exterior=ex.length;
if(C-aliasRank!==d)return reject("branch parity mismatch");
let P=Array.from({length:C+1},(_,i)=>i),X=Array(C+1).fill(0),cn=C;
function find(i){if(P[i]!==i){let p=P[i],[r,f]=find(p);X[i]^=f;P[i]=r}return[P[i],X[i]]}
function join(i,j,a){let [p,u]=find(i),[q,v]=find(j);if(p===q){if((u^v)!==a)throw Error("DSU contradiction");return false}P[p]=q;X[p]=a^u^v;return true}
join(z,cn,1);for(let a of pins)join(a,cn,1);
function menu(row){let [cr,cf]=find(cn),l=row.map(i=>{let[r,f]=find(i);return r===cr?{const:f^cf}:{r,f}}),vars=[...new Set(l.filter(x=>x.r!==undefined).map(x=>x.r))],good=[];
for(let a=0;a<1<<vars.length;a++){let count=l.reduce((n,x)=>n+(x.const!==undefined?x.const:((a>>vars.indexOf(x.r)&1)^x.f)),0);if(count===1)good.push(a)}return{l,vars,good}}
let steps=0;
for(;;){let changed=false;outer:for(let r of ex){let {vars,good}=menu(r);if(!good.length)return reject("row UNSAT");for(let i=0;i<vars.length;i++){let x=good[0]>>i&1;if(good.every(a=>(a>>i&1)===x)&&join(vars[i],cn,x)){changed=true;break outer}}
for(let i=0;i<vars.length;i++)for(let j=i+1;j<vars.length;j++){let x=(good[0]>>i^good[0]>>j)&1;if(good.every(a=>((a>>i^a>>j)&1)===x)&&join(vars[i],vars[j],x)){changed=true;break outer}}}
if(!changed)break;steps++}
let rows=[],D=new Set;for(let r of ex){let {l,vars,good}=menu(r);if(good.length===1<<vars.length)continue;if(vars.length!==3||l.some(x=>x.const!==undefined))return reject("nonproper residual");let k=l.map(x=>x.r+":"+x.f).sort().join(",");if(!D.has(k)){D.add(k);rows.push(l)}}
let occ=new Map;rows.forEach((r,i)=>r.forEach(x=>{let a=occ.get(x.r)||[];a.push(i);occ.set(x.r,a)}));let heads=rows.map((r,i)=>r.every(x=>occ.get(x.r).length>=2)?i:-1).filter(i=>i>=0),headSet=new Set(heads),headVars=new Set,usedEligibility=new Set,slacks=new Set,groups=[],roots=new Set;
out.simplifySteps=steps;out.residualRows=rows.length;out.heads=heads.length;
if(!heads.length||rows.length!==4*heads.length)return reject("head/eligibility count");
for(let h of heads)for(let x of rows[h]){if(headVars.has(x.r)||occ.get(x.r).length!==2)return reject("head slot");headVars.add(x.r)}
for(let h of heads){let group=[];for(let x of rows[h]){let ei=occ.get(x.r).find(j=>j!==h);if(headSet.has(ei)||usedEligibility.has(ei))return reject("eligibility reuse");usedEligibility.add(ei);let row=rows[ei],hh=row.filter(a=>headVars.has(a.r));if(hh.length!==1||hh[0].r!==x.r||hh[0].f!==x.f)return reject("head sign");let oth=row.filter(a=>a.r!==x.r),s=oth.find(a=>occ.get(a.r).length===1);if(!s||slacks.has(s.r))return reject("slack");slacks.add(s.r);let n=oth.find(a=>a.r!==s.r);roots.add(n.r);group.push({h:x,s,n,L:{r:n.r,f:n.f^1}})}
if(new Set(group.map(a=>a.L.r)).size!==3)return reject("source repeated root");groups.push(group)}
if(usedEligibility.size!==rows.length-heads.length||[...roots].some(r=>slacks.has(r)||headVars.has(r)))return reject("partition");
let rt=[...roots],rid=new Map(rt.map((r,i)=>[r,i]));out.sourceN=rt.length;out.sourceM=groups.length;out.formula=groups.map(g=>g.map(a=>(a.L.f?"-":"+")+rid.get(a.L.r)));
let grouped=groupedSolve(groups,rt);if(!grouped.ok){out.status="PARSED_OR3_GROUPED_UNKNOWN";out.groupedReason=grouped.reason;return out}out.grouped=grouped.report;let vals=grouped.vals;
for(let g of groups){let chosen=g.findIndex(x=>(vals.get(x.n.r)^x.n.f)===0);for(let j=0;j<3;j++){let x=g[j],h=Number(j===chosen),n=vals.get(x.n.r)^x.n.f,s=1-h-n;if(s<0||s>1)throw Error("slack backfill");vals.set(x.h.r,h^x.h.f);vals.set(x.s.r,s^x.s.f)}}
let cv=Array(C).fill(0),[cr,cf]=find(cn);for(let i=0;i<C;i++)if(!priv[i]){let[r,f]=find(i);cv[i]=r===cr?cf^f:(vals.get(r)||0)^f}
for(let[p,q,a]of pairs.values()){cv[p]=0;cv[q]=p===q?0:1-cv[a]}
let word=cls.map(i=>cv[i]);out.weight=word.reduce((a,b)=>a+b,0);out.rawBad=raw.rows.filter(r=>r.reduce((s,i)=>s+word[i],0)!==1).length;out.status=out.rawBad===0?"PARSED_AND_VERIFIED_YES":"BACKFILL_FAILED";return out}
let result={K33Composition:parser(cloud(makeBase("K33"))),N2856GroupedReject:parser(cloud(makeBase("OR3")))};
console.log(JSON.stringify(result,null,2));