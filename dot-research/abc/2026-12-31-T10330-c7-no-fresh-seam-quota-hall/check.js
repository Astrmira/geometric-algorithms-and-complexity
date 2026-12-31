function exact(p,s,prev,memo){
 if(!p.length)return true;let key=p.join(",")+"|"+s.join(",")+"|"+prev;if(memo.has(key))return memo.get(key);let mn=100000;
 for(let i=p.length-1;i>=0;i--){let x=p[i];if(x>mn)continue;mn=x;if(x===prev)continue;let q=p.filter(y=>y!==x),ss=s.slice();ss[x]--;let v;if(ss[x]){q.push(x);v=x}else{q=q.map(y=>y-(y>x?1:0));ss.splice(x,1);v=-1}if(exact(q,ss,v,memo)){memo.set(key,true);return true}}
 memo.set(key,false);return false;
}
function hall(p,s,prev){let at=Array(p.length);p.forEach((x,i)=>at[x]=i);let stack=[],d=0;for(let x=0;x<p.length;x++){while(stack.length&&at[stack.at(-1)]<at[x])stack.pop();let a=x-stack.length;d+=s[x]-1+(x===prev?1:0);if(d>a)return false;stack.push(x)}return true}
function greedy(p0,s0,prev0){let p=p0.slice(),s=s0.slice(),prev=prev0,out=[];if(!hall(p,s,prev))return null;let labels=p.map(x=>x).sort((a,b)=>a-b);
 while(p.length){let x;if(prev<0)x=p.at(-1);else{for(let i=p.length-1;i>=0;i--)if(p[i]<prev){x=p[i];break}}if(x===undefined||x===prev||p.slice(p.indexOf(x)+1).some(y=>y<x))throw Error("greedy invalid");out.push(labels[x]);p=p.filter(y=>y!==x);s[x]--;if(s[x]){p.push(x);prev=x}else{p=p.map(y=>y-(y>x?1:0));s.splice(x,1);labels.splice(x,1);prev=-1}if(!hall(p,s,prev))throw Error("invariant lost")}
 return out
}
function perms(r){let out=[];function gen(p,U){if(!U.length){out.push(p);return;}for(let x of U){let q=[...p,x];let ok=true;for(let i=0;i<q.length-2;i++)for(let j=i+1;j<q.length-1;j++)if(q[i]>x&&x>q[j])ok=false;if(ok)gen(q,U.filter(y=>y!==x))}}gen([],Array.from({length:r},(_,i)=>i));return out}
let memo=new Map(),total=0,positive=0,steps=0,records=[];
for(let r=1;r<=6;r++){let before=total,bp=positive;for(let p of perms(r)){let S=[];function go(){if(S.length===r){for(let prev of [-1,p.at(-1)]){let a=exact(p,S,prev,memo),b=hall(p,S,prev),g=greedy(p,S,prev);if(a!==b||b!==(g!==null))throw Error("criterion mismatch");if(g){positive++;steps+=g.length;let count=Array(r).fill(0);for(let x of g)count[x]++;if(count.some((x,i)=>x!==S[i])||g.some((x,i)=>i?x===g[i-1]:x===prev))throw Error("greedy quota or seam");}total++}return}
 for(let k=1;k<=3;k++){S.push(k);go();S.pop()}}go()}records.push({r,comparisons:total-before,positive:positive-bp})}
console.log(JSON.stringify({records,total,positive,greedySteps:steps,memo:memo.size},null,2));