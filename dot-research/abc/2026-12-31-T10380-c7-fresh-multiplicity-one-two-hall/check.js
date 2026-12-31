function ref(p,s,prev,q,M){
 if(!s.length&&!q.length)return true;
 const key=p.join(',')+'|'+s.join(',')+'|'+prev+'|'+q.join(',');if(M.has(key))return M.get(key);
 if(q.length){
  let v=q[0],rest=q.slice(1),ok=v===1?ref(p,s,-1,rest,M):ref([...p,s.length],[...s,v-1],s.length,rest,M);
  if(ok){M.set(key,true);return true;}
 }
 for(let i=p.length-1,m=1e9;i>=0;i--){let x=p[i],good=x<m;m=Math.min(m,x);if(!good||x===prev)continue;let P=p.filter(y=>y!==x),S=s.slice();S[x]--;let v=x;
  if(S[x]===0){S.splice(x,1);P=P.map(y=>y>x?y-1:y);v=-1;}else P.push(x);
  if(ref(P,S,v,q,M)){M.set(key,true);return true;}
 }
 M.set(key,false);return false;
}
function deficit(p,s,prev){let d=0,D=0;for(let x=0;x<p.length;x++){D+=s[x]-1+(x===prev?1:0);let e=0;for(let y=0;y<x;y++)if(p.indexOf(y)<p.indexOf(x))e++;d=Math.max(d,D-e);}return d;}
function gen(p,s,prev,u,A){let out=[],used=0,first=A.length?Math.max(...A)+1:0;
 p=p.slice();s=s.slice();A=A.slice();
 while(s.length){let x;if(prev<0)x=p.at(-1);else if(prev===0){if(!u)throw Error('token');out.push(first++);used++;u--;prev=-1;continue;}else x=p.findLast(y=>y<prev);
  out.push(A[x]);p=p.filter(y=>y!==x);s[x]--;
  if(!s[x]){s.splice(x,1);A.splice(x,1);p=p.map(y=>y>x?y-1:y);prev=-1;}else{p.push(x);prev=x;}
 }
 return{out,used};
}
function perm(n){let P=[];function rec(p,A){if(!A.length){P.push(p);return;}for(let x of A){if(p.some((a,i)=>a>x&&p.slice(i+1).some(b=>b<x)))continue;rec([...p,x],A.filter(y=>y!==x));}}rec([],Array.from({length:n},(_,i)=>i));return P;}
function prefix(p){if(!p.length)return[];let x=Math.min(...p),i=p.indexOf(x),left=p.slice(0,i),right=p.slice(i+1);return [x,...prefix(left),...(left.length?[x]:[]),...prefix(right)];}
function valid(w){for(let i=1;i<w.length;i++)if(w[i]===w[i-1])throw Error('adjacent');let labels=[...new Set(w)];for(let x of labels)for(let y of labels)if(y<x){let r=0,z=-1;for(let a of w)if((a===x||a===y)&&a!==z){r++;z=a;}if(r>4)throw Error('DS3 '+w);}}
function verify(p,s,prev,q,delta){
 let r=s.length,u=q.length,start=prefix(p),old=gen(p,s,prev,u,Array.from({length:r},(_,i)=>i));
 if(old.used!==delta)throw Error('minimal');if(prev<0)start.push(r+u);
 let out=old.out.slice(),at=out.length-1;while(at>=0&&out[at]>=r)at--;if(at!==out.length-1)throw Error('old final');
 let rest=Array.from({length:u-delta},(_,i)=>r+delta+i);out.splice(at,0,...rest);
 let A=[],S=[];q.forEach((x,i)=>{if(x>1){A.push(r+i);S.push(x-1);}});let pp=S.map((_,i)=>i);
 let tail=gen(pp,S,-1,0,A);out.push(...tail.out);valid([...start,...out]);
 let ct=Array(r+u).fill(0);for(let x of out)ct[x]++;let target=[...s,...q];if(ct.some((x,i)=>x!==target[i]))throw Error('quota');
 let first=[],V=new Set();for(let x of out)if(x>=r&&!V.has(x)){V.add(x);first.push(x);}if(first.some((x,i)=>x!==r+i))throw Error('birth order');
 return out.length;
}
function main(){let M=new Map(),rows=[];for(let r=1;r<=5;r++){let cases=0,double=0,doubleYes=0,strongYes=0,strongNo=0,necessaryNo=0,steps=0;
 for(let p of perm(r)){let pre=prefix(p);valid(pre);let seen=[...new Set(pre)];if(seen.some((x,i)=>x!==i))throw Error('prefix order');let pp=seen.slice().sort((x,y)=>pre.lastIndexOf(x)-pre.lastIndexOf(y));if(pp.join(',')!==p.join(','))throw Error('prefix last');
  for(let c=0;c<3**r;c++){let s=[],v=c;for(let j=0;j<r;j++){s.push(1+v%3);v=Math.floor(v/3);}
   for(let prev of [-1,p.at(-1)]){let d=deficit(p,s,prev);
    for(let u=0;u<=3;u++){let Q=r===5?2:3;for(let b=0;b<Q**u;b++){let q=[],v=b;for(let j=0;j<u;j++){q.push(1+v%Q);v=Math.floor(v/Q);}let a=ref(p,s,prev,q,M),nec=d<=u,R=q.filter(x=>x>1).map(x=>x-1),en=deficit(R.map((_,i)=>i),R,-1)===0,suff=nec&&en,all2=q.every(x=>x<=2);cases++;
     if(a&&!nec)throw Error('necessity');if(!nec)necessaryNo++;
     if(all2){double++;if(a!==nec)throw Error('double exact');if(a)doubleYes++;}
     if(suff){if(!a)throw Error('suff');strongYes++;steps+=verify(p,s,prev,q,d);}
     else if(a)strongNo++;
    }}}
  }
 }
 rows.push({r,cases,double,doubleYes,strongYes,strongNo,necessaryNo,steps});
 }return{rows,memoStates:M.size};}
console.log(JSON.stringify(main(),null,2));