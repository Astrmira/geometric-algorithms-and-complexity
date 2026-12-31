// Exact native JavaScript (Node >=18). Rational linear corrections and independent Sturm audit.
const Z=BigInt,ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0;
function gcd(a,b){a=ab(a);b=ab(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a=0n,b=1n){if(typeof a==="object")return a;a=Z(a);b=Z(b);if(!b)throw Error("zero den");let g=gcd(a,b);if(b<0n)g=-g;return {n:a/g,d:b/g}}
const plus=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n);
const z=Q(0),one=Q(1),two=Q(2);
const pv=(f,x)=>f.reduceRight((s,a)=>plus(mul(s,x),a),z);
const trim=f=>{let g=f.slice();while(g.length&&!g.at(-1).n)g.pop();return g};
function add(f,g){return trim(Array.from({length:Math.max(f.length,g.length)},(_,i)=>plus(f[i]||z,g[i]||z)))}
const sc=(f,a)=>trim(f.map(q=>mul(q,a))),minus=(f,g)=>add(f,sc(g,Q(-1)));
function prod(f,g){let h=Array(f.length+g.length).fill(z);f.forEach((a,i)=>g.forEach((b,j)=>h[i+j]=plus(h[i+j],mul(a,b))));return trim(h)}
const roots=r=>r.reduce((f,t)=>prod(f,[neg(t),one]),[one]);
const der=f=>trim(f.slice(1).map((a,i)=>mul(a,Q(i+1))));
function rem(f,g){let r=trim(f);while(r.length>=g.length){let k=r.length-g.length,a=div(r.at(-1),g.at(-1));g.forEach((b,i)=>r[i+k]=sub(r[i+k],mul(a,b)));r=trim(r)}return r}
function sturm(p){let v=[trim(p),der(p)];if(!v[1].length)return v.slice(0,1);while(true){let r=sc(rem(v.at(-2),v.at(-1)),Q(-1));if(!r.length)return v;v.push(r)}}
function side(f,x,dir){if(x===null)return (dir<0&&(f.length-1)%2?-1:1)*sg(f.at(-1).n);
 let g=f,d=0;while(g.length){let a=pv(g,x);if(a.n)return sg(a.n)*(dir<0&&d%2?-1:1);g=der(g);d++}return 0}
function varat(S,x,dir){let a=S.map(g=>side(g,x,dir)).filter(Boolean);return a.slice(1).filter((v,i)=>v!==a[i]).length}
function noRoots(S,a,b){return varat(S,a,a===null?-1:1)===varat(S,b,b===null?1:-1)}
function mid(a,b){if(a===null&&b===null)return z;if(a===null)return sub(b,one);if(b===null)return plus(a,one);return div(plus(a,b),two)}
const tpl3=[0,1,0,2,0,2,1,2],tpl2=[0,1,0,1];
function templ(ts,k){
 if(k===2)return [[],roots(ts)];
 const [b1,b2,c1,c2,c3,v,w]=ts,P=roots([b1,b2]),C=roots([c1,c2,c3]),H=t=>div(pv(C,t),pv(P,t));
 let slope=div(sub(H(w),H(v)),sub(w,v)),inter=sub(H(v),mul(slope,v));
 return [[],prod(P,[inter,slope]),C];
}
let auditChecks=0,linearSolves=0,attempts=0,refinements=0,nonzero_rhs=0,hidden=0;let stress=1n;
function audit(F,word,T){
 let k=F.length,bank=new Map;
 function reg(i,j){let h=i+","+j;if(!bank.has(h)){let p=minus(F[i],F[j]);bank.set(h,p.length?{p,S:sturm(p)}:null)}return bank.get(h)}
 for(let s=0;s<word.length;s++){
 let i=word[s],a=s?T[s-1]:null,b=s<T.length?T[s]:null,m=mid(a,b);
 for(let j=0;j<k;j++)if(j!==i){auditChecks++;let g=reg(i,j);if(!g||pv(g.p,m).n<=0n||!noRoots(g.S,a,b))return false}
 if(s<T.length){let j=word[s+1],t=T[s],g=reg(i,j);auditChecks++;if(pv(g.p,t).n||pv(der(g.p),t).n>=0n)return false;
 for(let u=0;u<k;u++)if(u!==i&&u!==j){auditChecks++;if(pv(reg(i,u).p,t).n<=0n)return false}}
 }return true;
}
// Solve the equalities r_i(t)-r_j(t)=risk exactly, fixing r_0=0.
function correct(k,w,t,b){
 let n=4*(k-1),m=t.length,A=t.map((s,i)=>{let row=Array(n+1).fill(z),p=one;for(let d=0;d<4;d++){let a=w[i],c=w[i+1];if(a)row[4*(a-1)+d]=p;if(c)row[4*(c-1)+d]=neg(p);p=mul(p,s)}row[n]=b[i];return row});
 let pivot=[];for(let j=0;j<n&&pivot.length<m;j++){let s=pivot.length,l=s;while(l<m&&!A[l][j].n)l++;if(l===m)continue;[A[l],A[s]]=[A[s],A[l]];let den=A[s][j];A[s]=A[s].map(x=>div(x,den));for(let i=0;i<m;i++)if(i!==s){let v=A[i][j];if(v.n)A[i]=A[i].map((x,h)=>sub(x,mul(v,A[s][h])))}pivot.push(j)}
 if(pivot.length!==m)throw Error("not full row rank");linearSolves++;
 const x=Array(n).fill(z);pivot.forEach((j,i)=>x[j]=A[i][n]);return [[],...Array.from({length:k-1},(_,j)=>trim(x.slice(4*j,4*j+4)))];
}
function shape(levels){
 let end=0;function rec(d){if(d>=levels.length)return {id:end++};
 let k=levels[d],kids=[];for(let i=0;i<k;i++)kids.push(i===k-1?rec(d+1):{id:end++});return {kids};}
 return rec(0);
}
function wordOf(u){if(!u.kids)return [u.id];let W=u.kids.length===2?tpl2:tpl3;let banks=u.kids.map(wordOf);
 return W.flatMap((i,s)=>W.lastIndexOf(i)===s?banks[i]:[banks[i][0]])}
function compileTree(u,word,T){
 if(!u.kids)return {ids:[u.id],F:[[]],T:[],word:[0]};
 // For each node select local swap times between successive different active child runs. A hidden
 // child-to-child change takes place inside an inactive global interval, never at a global boundary.
 const allIds=u=>u.kids?u.kids.flatMap(allIds):[u.id],kids=u.kids.map(allIds);
 let occ=word.map((l,s)=>[kids.findIndex(x=>x.includes(l)),s]).filter(([i])=>i>=0);
 let groups=[];for(let [i,s] of occ){if(groups.at(-1)?.i!==i)groups.push({i,first:s,last:s});else groups.at(-1).last=s}
 let W=groups.map(q=>q.i),expected=kids.length===2?tpl2:tpl3;if(W+""!==expected+"")throw Error("bad template");
 // choose unique hidden clocks using distinct rational offsets encoded by the node's minimum leaf
 let tag=4+Math.min(...allIds(u))+allIds(u).length*20;
 let clocks=groups.slice(1).map((g,j)=>{let a=groups[j].last,b=g.first;if(b===a+1)return T[a];hidden++;return plus(T[a],div(sub(T[b-1],T[a]),Q(tag)))});
 let subtrees=u.kids.map(ch=>compileTree(ch,word,T));for(let p of subtrees)p.F=p.F.map(f=>sc(f,Q(stress)));let base=templ(clocks,kids.length);
 function winner(j,t){let F=subtrees[j].F,vs=F.map(f=>pv(f,t));let a=0;for(let i=1;i<F.length;i++)if(sub(vs[i],vs[a]).n>0n)a=i;if(vs.some((v,i)=>i!==a&&!sub(v,vs[a]).n))throw Error("child tie with clock");return vs[a]}
 let delta=clocks.map((t,i)=>sub(winner(W[i+1],t),winner(W[i],t))),R=correct(kids.length,W,clocks,delta);nonzero_rhs+=delta.filter(q=>q.n!==0n).length;
 const ids=subtrees.flatMap(s=>s.ids);
 // Compute the exact composed target word within this node, also while its parent may be inactive.
 let all=[...clocks,...subtrees.flatMap(q=>q.T)].sort((a,b)=>sg(sub(a,b).n));
 if(all.some((v,i)=>i&&!sub(v,all[i-1]).n))throw Error("hidden-clock collision");
 let final=[],finalT=[];
 for(let s=0;s<=all.length;s++){let t=mid(s?all[s-1]:null,s<all.length?all[s]:null);
  let j=W[clocks.filter(c=>sub(t,c).n>0n).length],subt=subtrees[j],c=subt.word[subt.T.filter(v=>sub(t,v).n>0n).length],winnerId=ids.indexOf(subt.ids[c]);
  if(!s||final.at(-1)!==winnerId){if(s)finalT.push(all[s-1]);final.push(winnerId)}
 }
 for(let n=0;n<80;n++){attempts++;let eps=Q(1n,2n**Z(2+4*n));
 const F=subtrees.flatMap((q,j)=>q.F.map(f=>add(base[j],sc(add(R[j],f),eps))));
 if(audit(F,final,finalT)){refinements++;return {ids,F,word:final,T:finalT,min_eps_power:2+4*n}}}
 throw Error("no certified scale");
}
let simpleCases=0;
for(let zt=0;zt<50;zt++){let ts=[],a=Q(-80+3*zt);for(let i=0;i<7;i++){a=plus(a,Q(1+((zt*17+i*13)%27),1+((i*3+zt)%9)));ts.push(a)}
 if(!audit(templ(ts,3),tpl3,ts))throw Error("ternary rational clocks");simpleCases++}
console.log(JSON.stringify({arbitrary_clock_ternary_controls:simpleCases}));
for(const pat of [[3],[3,2],[3,3],[3,3,2],[3,3,3],[3,3,3,2]]){
 let u=shape(pat),w=wordOf(u),n=Math.max(...w)+1,len=w.length;
 let ts=[],a=Q(-len);for(let i=0;i<len-1;i++){a=plus(a,Q(1+(i*5%13),1+(i%3)));ts.push(a)}
 let c=compileTree(u,w,ts),global=c.word.map(x=>c.ids[x]);if(global+""!==w+""||ts.length!==c.T.length||ts.some((v,i)=>sub(v,c.T[i]).n))throw Error("clock mismatch");
 let maxbits=Math.max(...c.F.flatMap(f=>f.flatMap(q=>[ab(q.n).toString(2).length,q.d.toString(2).length])));
 console.log(JSON.stringify({module_arities:pat,labels:n,whole_axis_length:len,prescribed_clocks:ts.length,max_coefficient_bits:maxbits,root_epsilon_power:c.min_eps_power}));
}

{
 stress=65536n;
 let u={kids:[{id:0},{kids:[{id:1},{id:2}]},{kids:[{id:3},{id:4},{id:5}]}]};
 let w=[0,1,2,0,3,4,3,0,5,3,1,2,5,4,5];
 let ts=[],a=Q(-10);for(let i=0;i<w.length-1;i++){a=plus(a,Q(1+(i*13)%19,1+i%5));ts.push(a)}
 let c=compileTree(u,w,ts);if(c.word.map(x=>c.ids[x])+""!==w+""||ts.some((v,i)=>sub(v,c.T[i]).n))throw Error("hidden clock interleave mismatch");
 console.log(JSON.stringify({mixed_interleave:true,labels:6,length:w.length,prescribed:ts.length,upper_gain:65536,root_epsilon_power:c.min_eps_power}));
}
console.log(JSON.stringify({nonzero_switch_compensation_rows:nonzero_rhs,hidden_child_transitions: hidden,sturm_and_switch_checks:auditChecks,full_rank_solves:linearSolves,tried_scales:attempts,certified_nodes:refinements}));
