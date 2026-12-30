// Exact rational uniform-BP loop, branch parity and bootstrap matching controls.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);ok(!!d,'rational denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],show=a=>a.map(String).join('/'),c=(x)=>Q(x),wt=x=>{let z=0;for(;x;x&=x-1)z++;return z},bit=i=>1<<i;
const cyc=(n,k)=>Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+k)%n]);
function graph(A){let n=A.length,E=[],inc=Array.from({length:2*n},()=>[]);for(let [r,row]of A.entries())for(let v of row){let e={u:r,v:n+v,i:E.length};E.push(e);inc[e.u].push(e);inc[e.v].push(e)}ok(inc.every(q=>q.length===3),'cubic');let im=inc.map(q=>q.reduce((z,e)=>z|bit(e.i),0));return{A,n,E,inc,im,L:(1<<E.length)-1,V:(1<<(2*n))-1}}
function hist(G){let h=Array(G.n+1).fill(0n),a=Array(G.n).fill(0);function rec(i){if(i===G.n){h[a.filter(x=>x===1||x===2).length]++;return}for(let v of G.A[i]){a[v]++;rec(i+1);a[v]--}}rec(0);return h}
function params(u){if(u===null)return {t:c(0),u:null,m2:c(2),m3:c(2),zB:null};let t=div(sub(c(1),mul(c(2),pow(u,3))),mul(c(3),pow(u,2))),Z=add(add(add(c(1),mul(c(3),mul(t,u))),mul(c(3),mul(t,pow(u,2)))),pow(u,3));
 let p=div(add(add(mul(t,u),mul(c(2),mul(t,pow(u,2)))),pow(u,3)),Z);ok(eq(p,Q(1,3)),'exact BP singleton');
 let p2=div(add(mul(t,pow(u,2)),pow(u,3)),Z),p3=div(pow(u,3),Z),m2=sub(mul(c(9),p2),c(1)),m3=add(mul(c(27),sub(p3,p2)),c(2)),zB=div(mul(div(c(3),mul(c(2),u)),Z),pow(Q(3,2),3));
 return {t,u,m2,m3,zB};
}
function control(A,u){let G=graph(A),n=G.n,P=params(u),h=hist(G),Z=h.reduce((z,w,k)=>add(z,mul(Q(w),pow(P.t,k))),c(0)),ZB=u===null?div(pow(Q(4,3),n),c(2**(2*n/3))):pow(P.zB,n);
 let D=P.m2[1]*P.m3[1]/gcd(P.m2[1],P.m3[1]),v2=P.m2[0]*(D/P.m2[1]),v3=P.m3[0]*(D/P.m3[1]),den=D**BigInt(n)*2n**BigInt(3*n);
 let vp=Array.from({length:n+1},(_,k)=>D**BigInt(k)),v2p=Array.from({length:n+1},(_,k)=>v2**BigInt(k)),v3p=Array.from({length:n+1},(_,k)=>v3**BigInt(k));
 function term(f){let b=0,d=0,r2=0,r3=0,v0=0,n2=0,n3=0;for(let i=0;i<2*n;i++){let k=wt(f&G.im[i]);if(k===1)return null;if(k===0){d|=bit(i);if(i>=n)v0++}else if(k===2){if(i<n)r2++;else n2++}else{b|=bit(i);if(i<n)r3++;else n3++}}
  let w=(r2&1?-1n:1n)*2n**BigInt(3*n-wt(f)+r3)*vp[v0]*v2p[n2]*v3p[n3];return {b,d,w};}
 let B=new Map,C=new Map,total=0n,loops=0,nonzero=0;for(let f=0;f<=G.L;f++){let a=term(f);if(!a)continue;loops++;if(a.w)nonzero++;total+=a.w;let p=B.get(a.b)||{sum:0n,count:0};p.sum+=a.w;p.count++;B.set(a.b,p);p=C.get(a.d)||{sum:0n,count:0};p.sum+=a.w;p.count++;C.set(a.d,p)}
 ok(eq(Q(total,den),div(Z,ZB)),'exact signed loop ratio');
 function parity(f){return G.E.reduce((z,e)=>f&bit(e.i)?z^bit(e.u)^bit(e.v):z,0)}
 let basisChecks=0,branchFeasible=0,branchSum=0n;for(let b=0;b<=G.V;b++){
  let F=G.E.reduce((z,e)=>b&(bit(e.u)|bit(e.v))?z|bit(e.i):z,0),T=parity(F)^b,base=0,Cyc=[],piv=new Map;
  for(let e of G.E)if(!(F&bit(e.i))){let a=bit(e.u)^bit(e.v),x=bit(e.i);while(a){let p=31-Math.clz32(a);if(piv.has(p)){let q=piv.get(p);a^=q.a;x^=q.x}else{piv.set(p,{a,x});break}}if(!a)Cyc.push(x)}
  while(T){let p=31-Math.clz32(T);if(!piv.has(p))break;let q=piv.get(p);T^=q.a;base^=q.x}
  let ex=B.get(b)||{sum:0n,count:0};if(T){ok(ex.count===0,'infeasible boundary exact');continue}branchFeasible++;ok(parity(F|base)===b,'base parity fits B');let z=0n,count=0;
  for(let j=0;j<1<<Cyc.length;j++){let y=base;for(let k=0;k<Cyc.length;k++)if(j>>k&1)y^=Cyc[k];let a=term(F|y);ok(a&&a.b===b,'branch parity backfill exact');z+=a.w;count++;basisChecks++}
  ok(z===ex.sum&&count===ex.count,'branch coefficient exact');branchSum+=z;
 }
 ok(branchSum===total,'sum branch grouping');let closedChecks=0,closed=0,closedSum=0n;
 for(let d=0;d<=G.V;d++){let Nbr=0,good=true;for(let i=0;i<2*n;i++)if(!(d>>i&1)){let k=G.inc[i].filter(e=>d>>(e.u===i?e.v:e.u)&1).length;if(k>1){good=false;break}if(k)Nbr|=bit(i)}let ex=C.get(d)||{sum:0n,count:0};if(!good){ok(!ex.count,'bootstrap closure necessity');continue}closed++;
  let r=G.V&~(d|Nbr),forced=G.E.reduce((z,e)=>d&(bit(e.u)|bit(e.v))?z|bit(e.i):z,0),edges=G.E.filter(e=>(r&bit(e.u))&&(r&bit(e.v))),z=0n,count=0,baseTerm=term(G.L^forced);ok(baseTerm&&baseTerm.d===d,'empty matching correct');
  function rec(i,u,x){if(i===edges.length){let a=term(G.L^(forced|x));ok(a&&a.d===d,'literal complement matching backfill');z+=a.w;count++;closedChecks++;
   if(P.m3[0]){let lam=neg(div(P.m2,P.m3));ok(eq(Q(a.w),mul(Q(baseTerm.w),pow(lam,wt(x)))),'matching activity factor');}return}
   rec(i+1,u,x);let e=edges[i],v=bit(e.u)|bit(e.v);if(!(u&v))rec(i+1,u|v,x|bit(e.i));}
  rec(0,0,0);ok(z===ex.sum&&count===ex.count,'bootstrap closed grouping exact');closedSum+=z;
 }
 ok(closedSum===total,'sum closed grouping');
 let I=[],blocked=0;for(let e of G.E)if(!(blocked&(bit(e.u)|bit(e.v)))){I.push(e);for(let q of G.inc[e.u].concat(G.inc[e.v]))blocked|=bit(q.u)|bit(q.v)}
 let cube=0n,cubeChecks=0,base=term(G.L).w;for(let j=0;j<1<<I.length;j++){let x=0;for(let k=0;k<I.length;k++)if(j>>k&1)x|=bit(I[k].i);let a=term(G.L^x);ok(a&&B.get(a.b).count===1,'induced cube unique fixed branch');cube+=a.w;cubeChecks++}
 if(P.m3[0])ok(eq(Q(cube),mul(Q(base),pow(add(c(1),neg(div(P.m2,P.m3))),I.length))),'cube collapse');
 return {n,A,t:show(P.t),u:u?show(u):'2^-1/3',m2:show(P.m2),m3:show(P.m3),Z:show(Z),ZB:show(ZB),ratio:show(Q(total,den)),loops,nonzero,branchFeasible,basisChecks,closed,closedChecks,induced:I.length,cubeChecks,cubeZero:!cube};
}
let cases=[];for(let A of [cyc(3,2),cyc(6,2),cyc(6,3)])for(let u of [null,Q(3,4),Q(2,3),Q(1,2)])cases.push(control(A,u));
return {cases};})();
text(result);store("bp_loop_resum_result",result);