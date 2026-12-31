// Exhaustive exact quota reference, independent of Hall test.
// Fresh symbols are compulsory singletons and disappear at introduction.
function dp(p,s,prev,u,memo){
 if(!s.length)return true;
 const K=p.join(',')+'|'+s.join(',')+'|'+prev+'|'+u;
 if(memo.has(K))return memo.get(K);
 if(u&&dp(p,s,-1,u-1,memo)){memo.set(K,true);return true;}
 for(let pos=p.length-1,min=1e9;pos>=0;pos--){
  let x=p[pos],eligible=x<min;min=Math.min(min,x);
  if(!eligible||x===prev)continue;
  let q=p.slice(),a=s.slice();q.splice(pos,1);--a[x];let pr;
  if(a[x]){q.push(x);pr=x;}else{a.splice(x,1);q=q.map(y=>y>x?y-1:y);pr=-1;}
  if(dp(q,a,pr,u,memo)){memo.set(K,true);return true;}
 }
 memo.set(K,false);return false;
}
function hall(p,s,prev,u){let pos=Array(p.length);p.forEach((x,k)=>pos[x]=k);let st=[],d=0,def=0;
 for(let x=0;x<p.length;x++){while(st.length&&pos[st.at(-1)]<pos[x])st.pop();d+=s[x]-1+(x===prev?1:0);def=Math.max(def,d-(x-st.length));st.push(x);}
 return {ok:def<=u,def};
}
function greedy(p,s,prev,u){
 let A=s.map((_,i)=>i),out=[],fresh=s.length,steps=0,used=0;
 while(s.length){if(!hall(p,s,prev,u).ok)throw Error('lost invariant');
  let x=-1;if(prev<0)x=p.at(-1);else if(prev===0){if(!u)throw Error('no token');out.push(fresh++);u--;used++;prev=-1;continue;}else{x=p.findLast(y=>y<prev);}
  if(x<0||x===prev||p.some((y,i)=>y<x&&i>p.indexOf(x)))throw Error('illegal step');
  out.push(A[x]);steps++;p=p.filter(y=>y!==x);s=s.slice();s[x]--;
  if(!s[x]){s.splice(x,1);A.splice(x,1);p=p.map(y=>y>x?y-1:y);prev=-1;}else{p.push(x);prev=x;}
 }
 while(u-->0)out.push(fresh++);
 return {out,steps,used};
}
function permutations(n){let P=[];function rec(p,V){if(!V.length){P.push(p);return;}for(let x of V){let ok=true;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>x&&x>p[j])ok=false;if(ok)rec([...p,x],V.filter(y=>y!==x));}}rec([],Array.from({length:n},(_,i)=>i));return P;}
function control(max=6){let rows=[],tot=0,yes=0,usedSum=0,strict=0,steps=0;let memo=new Map();for(let r=1;r<=max;r++){let P=permutations(r),cases=0,Y=0,strictR=0,S=0,U=0;
 for(let p of P)for(let c=0;c<3**r;c++){let s=[],v=c;for(let i=0;i<r;i++){s.push(1+v%3);v=Math.floor(v/3);}
  for(let prev of [-1,p.at(-1)])for(let u=0;u<=3;u++){let h=hall(p,s,prev,u),a=dp(p,s,prev,u,memo);if(a!==h.ok)throw Error(JSON.stringify({p,s,prev,u,h,a}));cases++;
   if(a){Y++;let g=greedy(p.slice(),s.slice(),prev,u),original=[...s,...Array(u).fill(1)],seen=Array(original.length).fill(0),last=prev;for(let x of g.out){if(x===last)throw Error('seam');last=x;seen[x]++;}
    if(seen.some((x,i)=>x!==original[i])||g.used!==h.def)throw Error(JSON.stringify({p,s,prev,u,g,h,seen,original}));U+=g.used;S+=g.steps;
   }
   if(h.def>u&&prev>=0&&hall(p,s,-1,u).ok)strictR++;
  }
 }
 rows.push({r,permutations:P.length,cases,yes:Y,strictSeamPrunes:strictR,greedyFresh:U,greedyOld:S});tot+=cases;yes+=Y;usedSum+=U;strict+=strictR;steps+=S;
 }return {rows,tot,yes,strict,usedSum,steps,memoStates:memo.size};}
console.log(JSON.stringify(control(6),null,2));