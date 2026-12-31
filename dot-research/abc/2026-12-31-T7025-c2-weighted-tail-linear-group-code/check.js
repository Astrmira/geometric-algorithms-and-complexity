// Exact BigInt weights, threshold arithmetic and formal log-coefficient bookkeeping.
// Numerical entropy is not used. Synthetic probability laws exercise the two phase
// cut interface only; they are not asserted to be hard geometric ball rows.
function assert(ok,msg){if(!ok)throw Error(msg)}
const bi=x=>BigInt(x);
function mapAdd(M,k,v){if(!v)return;const z=(M.get(k)||0n)+v;if(z)M.set(k,z);else M.delete(k)}
function massMap(A){return A.reduce((s,x)=>s+x[0]*x[1],0n)}
function addCount(M,w,n){mapAdd(M,w.toString(),n)}
function asBank(M){return [...M].map(([w,n])=>[BigInt(w),n])}
function runCompressed(h){
 const W=1n<<bi(2*h),N=1n<<bi(h),startW=W/(N>>bi(h/64)),stopW=W/(N<<bi(h/16));
 // One unit per fixed height tie. Several roots are already small enough for
 // one or both cuts; three large roots cross on different synchronous rounds.
 const groups=[W/2n,W/4n,W/8n,3n*startW,stopW/2n,startW/2n,7n];
 groups.push(W-groups.reduce((a,b)=>a+b,0n));assert(groups.at(-1)>0n,"positive roots");
 let B=new Map();for(const g of groups)addCount(B,g,1n);
 let early=0,late=0,checks=0,earlyChildren=0n,lateChildren=0n;
 const step=(bank,threshold)=>{
  const C=new Map();let changed=false,splitMass=0n,carryMass=0n;
  for(const [w,n] of bank){if(w<=threshold){addCount(C,w,n);carryMass+=w*n;continue}
   const l=w/2n,r=w-l;assert(l>0n,"positive children");assert(5n*l>=2n*w&&5n*r<=3n*w,"median balance");
   addCount(C,l,n);addCount(C,r,n);changed=true;splitMass+=w*n;checks++;
  }
  const R=asBank(C);assert(massMap(R)===W&&splitMass+carryMass===W,"global mass");
  return [R,changed,splitMass]
 }
 B=asBank(B);while(true){let [C,ch,s]=step(B,startW);if(!ch)break;B=C;early++;earlyChildren+=s}
 assert(B.every(x=>x[0]<=startW),"first cut");
 const startCount=B.reduce((s,x)=>s+x[1],0n),alreadyTerminal=B.filter(x=>x[0]<=stopW).reduce((s,x)=>s+x[0]*x[1],0n);
 while(true){let [C,ch,s]=step(B,stopW);if(!ch)break;B=C;late++;lateChildren+=s}
 assert(B.every(x=>x[0]<=stopW),"final cut");
 let t=0,p=1n,q=1n;while(startW*p>stopW*q){p*=3n;q*=5n;t++}
 assert(late<=t,"late exact 3/5 depth");
 return {h,early,late,worstLate:t,checks,startCount:String(startCount),finalCount:String(B.reduce((s,x)=>s+x[1],0n)),alreadyTerminalMass:String(alreadyTerminal),earlySplitMass:String(earlyChildren),lateSplitMass:String(lateChildren)}
}
// Formal log basis. H(V|P,G)*W*m = sum_c w_c log w_c -
// sum_{v,c} w_vc log w_vc. Each refinement increment cancels parent
// terms from unaffected/carry nodes; no floating logs used.
function runConditional(seed){
 let S=seed>>>0;const rnd=n=>{S=(Math.imul(1664525,S)+1013904223)>>>0;return S%n};
 const colors=5,labels=63,groups=[];let idx=0;
 for(let g=0;g<19;g++){
  const nr=g===0?8:g===1?2:g===2?850:g===3?430:g===4?220:45+rnd(90),rows=[];
  for(let j=0;j<nr;j++){
   const marks=[];while(marks.length<colors){const p=rnd(labels);if(!marks.includes(p))marks.push(p)}
   rows.push({idx:idx++,w:bi(3+rnd(5)),height:Math.floor(j/2),marks})
  }groups.push(rows)
 }
 const W=groups.flat().reduce((s,r)=>s+r.w,0n);
 const startW=W/24n,stopW=W/140n;assert(startW>stopW&&stopW>40n,"threshold");
 const weight=R=>R.reduce((s,r)=>s+r.w,0n);
 const joint=R=>{const m=new Map();for(const r of R)for(let g=0;g<colors;g++)mapAdd(m,g+":"+r.marks[g],r.w);return m};
 const Hpart=bank=>{const M=new Map();for(const rows of bank)for(const w of joint(rows).values())mapAdd(M,w.toString(),-w);return M};
 const totjoint=joint(groups.flat());const total=bi(colors)*W;
 assert([...totjoint.values()].reduce((s,w)=>s+w,0n)===total,"joint total");
 const inc=new Map();let B=groups,rounds=[0,0],splitCounts=[0,0],carryCounts=[0,0],jointChecks=0,tieChecks=0;
 const initial=Hpart(B);
 for(let phase=0;phase<2;phase++){
  const cutoff=phase?stopW:startW;
  while(true){let next=[],did=false,mass=0n;
   for(const R of B){let w=weight(R);mass+=w;
    if(w<=cutoff){next.push(R);carryCounts[phase]++;continue}
    let best=-1,diff=null,Lw=0n;
    for(let k=1;k<R.length;k++){Lw+=R[k-1].w;if(R[k-1].height===R[k].height)continue;
      let d=2n*Lw-w;if(d<0n)d=-d;if(diff===null||d<diff){best=k;diff=d}}
    assert(best>0,"exists tie-preserving split");
    let L=R.slice(0,best),T=R.slice(best),wl=weight(L),wr=weight(T);
    assert(wl+wr===w&&5n*wl>=2n*w&&5n*wl<=3n*w&&5n*wr>=2n*w&&5n*wr<=3n*w,"split balance");
    assert(L.at(-1).height<T[0].height,"tie preserved");tieChecks++;
    const A=joint(R),Bl=joint(L),Br=joint(T);
    for(const [k,v] of A){assert((Bl.get(k)||0n)+(Br.get(k)||0n)===v,"conditional joint partition");jointChecks++;
       // p_v >= Pr(Pmark,G) Pr(v|Pmark,G), i.e. w*m >= joint count.
       assert(v<=w*bi(colors),"global node vs observation joint");mapAdd(inc,v.toString(),v)}
    for(const v of Bl.values())mapAdd(inc,v.toString(),-v);
    for(const v of Br.values())mapAdd(inc,v.toString(),-v);
    next.push(L,T);did=true;splitCounts[phase]++;
   }
   assert(mass===W&&next.reduce((s,R)=>s+weight(R),0n)===W,"mass carry");
   if(!did)break;B=next;rounds[phase]++;
  }
  assert(B.every(R=>weight(R)<=cutoff),"cut completeness")
 }
 const final=Hpart(B),direct=new Map(final);
 for(const [k,v] of initial)mapAdd(direct,k,-v);
 assert(direct.size===inc.size&&[...direct].every(([k,v])=>inc.get(k)===v),"formal log chain rule");
 let d=0,p=1n,q=1n;while(startW*p>stopW*q){p*=3n;q*=5n;d++}assert(rounds[1]<=d,"late depth");
 return {seed,rows:idx,W:String(W),rounds,splitCounts,carryCounts,jointChecks,tieChecks,formalLogCoefficients:direct.size,leaves:B.length,worstLate:d}
}
const ans={compressed:[64,128,256,512,1024].map(runCompressed),conditional:Array.from({length:16},(_,i)=>runConditional(i+17))};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
