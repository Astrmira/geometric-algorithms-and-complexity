function make(s=60){
 let rows=[],vars=[],T=[],C=[],P=[],W=[];function v(type,i){let x=vars.length;vars.push({type,i});return x;}
 for(let i=0;i<s;i++)T.push(v('T',i));for(let i=0;i<s;i++)C.push(v('C',i));
 for(let i=0;i<s;i++)for(let r=0;r<3;r++)rows.push([T[i],C[(i+r)%s]]);
 let U=[0,8,16].map(i=>3*i+1),donors=[32,40,48],ds=donors.map(j=>3*((j-2+s)%s)+2),marked=new Set(U.flatMap(r=>rows[r]).concat(donors.map(j=>C[j]))),W0=v('W',0);
 // Surgery on donor non-tree edge type2; retain the T incidence and later its P.
 for(let i=0;i<3;i++){let j=donors[i],r=U[i],d=ds[i];if(rows[d][1]!==C[j]||rows[r].includes(C[j]))throw Error('donor');rows[d][1]=W0;rows[r].push(C[j]);}
 let markRows=[],other=[];for(let r=0;r<rows.length;r++)if(!U.includes(r)){let k=rows[r].filter(v=>marked.has(v)).length;if(k>1)throw Error('two marks same row');(k?markRows:other).push(r);}
 if(markRows.length!==18||other.length<36)throw Error('mark count');
 let groups=[];for(let r of markRows)groups.push([r,other.shift(),other.shift()]);while(other.length)groups.push(other.splice(0,3));if(groups.some(a=>a.length!==3))throw Error('P groups');
 for(let [i,G]of groups.entries()){let p=v('P',i);P.push(p);for(let r of G)rows[r].push(p);}let n=rows.length;
 if(vars.length!==n||rows.some(a=>a.length!==3||new Set(a).size!==3))throw Error('square proper');
 let col=Array.from({length:n},()=>[]);rows.forEach((a,r)=>a.forEach(v=>col[v].push(r)));if(col.some(a=>a.length!==3))throw Error('variable degree');
 let rowKey=new Set(rows.map(a=>[...a].sort((a,b)=>a-b).join(',')));if(rowKey.size!==n)throw Error('distinct rows');
 let seen=new Set([0]),Q=[0];for(let j=0;j<Q.length;j++){let x=Q[j];for(let y of x<n?rows[x].map(v=>v+n):col[x-n])if(!seen.has(y)){seen.add(y);Q.push(y);}}if(Q.length!==2*n)throw Error('connected');
 let covered=rows.map((_,r)=>!U.includes(r)),oldP=rows.map((a,r)=>covered[r]?a.find(v=>vars[v].type==='P'):-1);
 let actualMarked=new Set(U.flatMap(r=>rows[r]));if(actualMarked.size!==3*U.length||actualMarked.size!==marked.size||[...marked].some(v=>!actualMarked.has(v)))throw Error('marked U');
 let seenP=new Set(),markDegrees=[];for(let v of marked){let ps=col[v].filter(r=>covered[r]).map(r=>oldP[r]);if(ps.length!==2||ps.some(p=>seenP.has(p))||new Set(ps).size!==ps.length)throw Error('marked P neighbor');ps.forEach(p=>seenP.add(p));markDegrees.push(ps);}
 let y=rows.map((a,r)=>covered[r]?oldP[r]:C[donors[U.indexOf(r)]]),targ=rows.map(a=>a.find(v=>vars[v].type==='T'));if(targ.some(v=>v===undefined))throw Error('target');
 return{n,rows,vars,col,U,covered,oldP,marked,P,y,targ,groups,markDegrees};
}
function run(s){
 let A=make(s),{n,rows,vars,col,U,covered,oldP,marked,P,y,targ}=A,base=new Int8Array(n);y.forEach(v=>base[v]++);const g=k=>k===1||k===2?1:0,Tcost=y=>{let b=new Int8Array(n);y.forEach(v=>b[v]++);return b.reduce((z,k)=>z+g(k),0);};
 if(Tcost(y)!==U.length||Tcost(targ)!==0)throw Error('source exact');
 let cv=Array.from({length:n},(_,r)=>r).filter(r=>covered[r]),forestTests=0,cycTests=0,min=Infinity,by={};
 function test(ch){
  // Count all selected covered rows of new assignment, temporarily ignore U rows; minimize over U assignments exactly since U supports disjoint.
  let counts=new Int8Array(n);for(let r of cv)counts[oldP[r]]++;
  let parent=new Map(),cycle=false,vertices=new Set();function root(x){if(!parent.has(x))parent.set(x,x);let q=parent.get(x);if(q!==x)parent.set(x,root(q));return parent.get(x);}
  for(let[r,v]of ch){counts[oldP[r]]--;counts[v]++;vertices.add(oldP[r]);vertices.add(v);let a=root(oldP[r]),b=root(v);if(a===b)cycle=true;else parent.set(a,b);}
  let t=counts.reduce((a,k)=>a+g(k),0);for(let r of U){let a=rows[r].reduce((z,v)=>Math.min(z,g(counts[v]+1)-g(counts[v])),Infinity);t+=a;}
  if(cycle){cycTests++;return;}let c=new Set([...vertices].map(root)).size;
  if(t<U.length+c)throw Error('forest bound');forestTests++;min=Math.min(min,t);let key=ch.length+'',a=by[key]||{count:0,min:Infinity};a.count++;a.min=Math.min(a.min,t);by[key]=a;
 }
 for(let i=0;i<cv.length;i++){let r=cv[i],a=rows[r].filter(v=>v!==oldP[r]);for(let v of a)test([[r,v]]);for(let j=i+1;j<cv.length;j++){let q=cv[j],b=rows[q].filter(v=>v!==oldP[q]);for(let v of a)for(let w of b)test([[r,v],[q,w]]);}}
 // Conditional target-correction submodular identity for a bank of actual disjoint T triples that includes all three marked target vars.
 let bank=[...new Set(U.map(r=>targ[r]))];for(let v of targ)if(!bank.includes(v)&&bank.length<9)bank.push(v);
 let set=new Set(bank),owner=new Map();for(let v of bank)for(let r of col[v]){if(owner.has(r))throw Error('not disjoint');owner.set(r,v);}
 let F=[];for(let mask=0;mask<2**bank.length;mask++){let S=new Set(bank.filter((v,i)=>(mask>>i)&1)),z=[...y];for(let v of S)for(let r of col[v])z[r]=v;let energy=U.length;
  for(let v=0;v<n;v++){let k=base[v];if(set.has(v)){if(S.has(v)&&g(k))energy--;continue;}let d=col[v].filter(r=>y[r]===v&&S.has(owner.get(r))).length;energy+=g(k-d)-g(k);}
  if(energy!==Tcost(z))throw Error('exchange score');F.push(energy);}
 let tests=0;for(let a=0;a<F.length;a++)for(let b=0;b<F.length;b++){if(F[a]+F[b]<F[a&b]+F[a|b])throw Error('submodular');tests++;}
 text({s,n,U:U.length,currentMixed:Tcost(y),targetMixed:Tcost(targ),properConnected:true,marked:marked.size,markPNeighborsDisjoint:true,forestTests,cyclicCasesSkipped:cycTests,minForestMixed:min,by,correctionBank:bank.length,submodularityChecks:tests,bestBankCost:Math.min(...F)});
}
run();
