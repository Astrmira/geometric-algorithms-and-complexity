// Fixed raw K=2 L=1 positive OR3 parser and negative 2CNF-control; no random or tuning.
function bi(i){return 1n<<BigInt(i)}
function low(x){return (x&-x).toString(2).length-1}
function biter(x){let a=[];while(x){let p=low(x);a.push(p);x^=bi(p)}return a}
function echelon(rows){let E=new Map;for(let w of rows){while(w){let p=low(w);if(E.has(p))w^=E.get(p);else{E.set(p,w);break}}}return E}
const PRIME=65521,mod=x=>((x%PRIME)+PRIME)%PRIME;
function inv(a){let b=PRIME-2,r=1;while(b){if(b&1)r=r*a%PRIME;a=a*a%PRIME;b=Math.floor(b/2)}return r}
function modEchelon(rows){let E=new Map;for(let r of rows){let w=new Map;for(let i of r)w.set(i,mod((w.get(i)||0)+1));for(let[i,v]of w)if(v===0)w.delete(i);while(w.size){let p=Math.min(...w.keys()),c=w.get(p);if(E.has(p)){for(let[j,v]of E.get(p)){let nv=mod((w.get(j)||0)-c*v);if(nv)w.set(j,nv);else w.delete(j)}}else{let a=inv(c);for(let[j,v]of w)w.set(j,v*a%PRIME);E.set(p,w);break}}}return E}
function signatures(rows,N){let E=modEchelon(rows),free=[];for(let i=0;i<N;i++)if(!E.has(i))free.push(i);let d=free.length,Q=Array.from({length:N},()=>new Uint32Array(d));free.forEach((v,j)=>Q[v][j]=1);
for(let p of [...E.keys()].sort((a,b)=>b-a)){for(let[i,c]of E.get(p))if(i!==p){let a=Q[p],b=Q[i];for(let j=0;j<d;j++)a[j]=mod(a[j]-c*b[j])}}
function gcd(a,b){return b?gcd(b,a%b):a}
let lookup=new Map;for(let b=1;b<=16;b++)for(let a=-16;a<=16;a++)if(gcd(Math.abs(a),b)===1||(a===0&&b===1)){let key=mod(a*inv(b));if(lookup.has(key)){let [c,e]=lookup.get(key);if(a*e!==c*b)throw Error("ambiguous rational");}else lookup.set(key,[a,b])}
let lcm=Array(d).fill(1),denMax=1,numMax=0;for(let i=0;i<N;i++)for(let j=0;j<d;j++){let f=lookup.get(Q[i][j]);if(!f)throw Error("fixed rational reconstruction cap");let[a,b]=f;lcm[j]=lcm[j]/gcd(lcm[j],b)*b;denMax=Math.max(denMax,b);numMax=Math.max(numMax,Math.abs(a))}
let qi=Array.from({length:N},(_,i)=>{let a=new Int32Array(d);for(let j=0;j<d;j++){let[p,q]=lookup.get(Q[i][j]);a[j]=p*(lcm[j]/q)}return a});let checks=0;for(let r of rows)for(let j=0;j<d;j++){let sum=r.reduce((a,i)=>a+qi[i][j],0);if(sum!==0)throw Error("integer kernel verification");checks++}
for(let j=0;j<d;j++)for(let k=0;k<d;k++)if(qi[free[j]][k]!== (j===k?lcm[j]:0))throw Error("free identity");
return{q:qi.map(a=>a.join(",")),qi,d,rank:E.size,checks,denMax,numMax,free};}
function makeBase(kind){let sem=[],rows=[];
if(kind==="OR3"){sem=["a0","a1","a2"];for(let r=0;r<1;r++)for(let j=0;j<3;j++)sem.push("h"+r+"_"+j,"l"+r+"_"+j);}
else{for(let j=0;j<6;j++)sem.push("a"+j,"u"+j);}
for(let w of sem)rows.push([w,"bar_"+w,"c_"+w],["s_"+w,"t_"+w,"c_"+w],["s_"+w,"t_"+w,"d_"+w],["c_"+w,"d_"+w,"e_"+w]);
if(kind==="OR3"){for(let r=0;r<1;r++){rows.push([0,1,2].map(j=>"h"+r+"_"+j));for(let j=0;j<3;j++)rows.push(["h"+r+"_"+j,(r===1&&j>0?"a":"bar_a")+j,"l"+r+"_"+j]);}}
else{for(let j=0;j<6;j++)rows.push(["bar_u"+j,"bar_a"+j,"bar_a"+((j+1)%6)]);}
return rows;}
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
function parser(raw){let {q,qi,d,rank,checks,denMax,numMax}=signatures(raw.rows,raw.N),M=new Map,cls=[],sz=[],cQ=[];for(let v of q){let key=v.toString();if(!M.has(key)){M.set(key,sz.length);sz.push(0);cQ.push(v)}let i=M.get(key);cls.push(i);sz[i]++}
let C=sz.length,z=M.get(Array(d).fill(0).join(",")),max=Math.max(...sz),mn=Math.min(...sz),heavy=sz.map((s,i)=>[s,i]).filter(([s])=>2*s>=max).map(x=>x[1]);let out={N:raw.N,rows:raw.rows.length,proper:raw.proper,distinct:raw.distinct,cubic:raw.cubic,connected:raw.connected,rankMod65521:rank,nullity:d,classes:C,min:mn,max,halfMaxClasses:heavy.length,zeroClassSize:z===undefined?0:sz[z]};
function reject(reason){return {...out,status:"UNKNOWN",reason}}
out.realKernelChecks=checks;out.reconDenMax=denMax;out.reconNumMax=numMax;out.zeroNormal=z!==undefined;if(z!==undefined)return reject("zero normal fixed 1/3");
let dict=0;for(let i=0;i<raw.N;i++){let t=raw.type[i];if(t.startsWith("c_")&&t.endsWith(":a0")){let tail=t.slice(2),j=raw.type.indexOf("d_"+tail),k=raw.type.indexOf("e_"+tail);if(j<0||k<0||q[i]!==q[j]||q[i]===q[k]||!qi[k].every((v,h)=>v===-2*qi[i][h]))throw Error("real c/d/e dictionary");dict++}}out.realCDETriples=dict;
let priv=sz.map(s=>s<3*mn),project=raw.rows.map(r=>r.map(i=>cls[i])),pairs=new Map,owned=new Map,ex=[],pins=[];
for(let r of project){let pp=r.filter(i=>priv[i]),aa=r.filter(i=>!priv[i]);if(pp.length===0){ex.push(r);continue}if(pp.length!==2||aa.length!==1)return reject("row type");
pp.sort((x,y)=>x-y);let key=pp.join(",")+"|"+aa[0];for(let p of pp){if(owned.has(p)&&owned.get(p)!==key)return reject("pair ownership");owned.set(p,key)}pairs.set(key,[...pp,aa[0]]);}
for(let i=0;i<C;i++)if(priv[i]&&!owned.has(i))return reject("unused private");
for(let [p,q,a]of pairs.values())if(p===q)pins.push(a);
let aliasRank=modEchelon(project).size;
out.aliasedRealDim=C-aliasRank;out.pairs=pairs.size;out.exterior=ex.length;
if(C-aliasRank!==d)return reject("aliased real dimension mismatch");
let P=Array.from({length:C+1},(_,i)=>i),X=Array(C+1).fill(0),cn=C;
function find(i){if(P[i]!==i){let p=P[i],[r,f]=find(p);X[i]^=f;P[i]=r}return[P[i],X[i]]}
function join(i,j,a){let [p,u]=find(i),[q,v]=find(j);if(p===q){if((u^v)!==a)throw Error("DSU contradiction");return false}P[p]=q;X[p]=a^u^v;return true}
for(let a of pins)join(a,cn,1);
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
if(groups.length!==1)return reject("fixed one-clause scope");let vals=new Map(rt.map(r=>[r,0]));vals.set(groups[0][0].L.r,1^groups[0][0].L.f);
for(let g of groups){let chosen=g.findIndex(x=>(vals.get(x.n.r)^x.n.f)===0);for(let j=0;j<3;j++){let x=g[j],h=Number(j===chosen),n=vals.get(x.n.r)^x.n.f,s=1-h-n;if(s<0||s>1)throw Error("slack backfill");vals.set(x.h.r,h^x.h.f);vals.set(x.s.r,s^x.s.f)}}
let cv=Array(C).fill(0),[cr,cf]=find(cn);for(let i=0;i<C;i++)if(!priv[i]){let[r,f]=find(i);cv[i]=r===cr?cf^f:(vals.get(r)||0)^f}
for(let[p,q,a]of pairs.values()){cv[p]=0;cv[q]=p===q?0:1-cv[a]}
let word=cls.map(i=>cv[i]);out.weight=word.reduce((a,b)=>a+b,0);out.rawBad=raw.rows.filter(r=>r.reduce((s,i)=>s+word[i],0)!==1).length;out.status=out.rawBad===0?"PARSED_AND_VERIFIED_YES":"BACKFILL_FAILED";return out}
let result={realParser:parser(cloud(makeBase("OR3")))};
console.log(JSON.stringify(result,null,2));