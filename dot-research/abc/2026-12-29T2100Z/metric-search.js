function metricSearch(Praw){
 let P=Praw.map(p=>p.map(BigInt)),n=16,V=Array.from({length:n},(_,i)=>i),choose=(k)=>{let R=[];function r(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=n-(k-S.length);j++){S.push(j);r(j+1,S);S.pop()}}r(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),Tri=choose(3).map(bit),Q5=choose(5).map(q=>{let M=bit(q),T=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)T.push(M^(1<<q[i])^(1<<q[j]));return {m:M,T}}),inc=new Map(Tri.map(t=>[t,[]]));
 Q5.forEach((q,i)=>q.T.forEach(t=>inc.get(t).push(i)));
 const Cir=choose(5).map(Q=>{let λ=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>i!==j).map(j=>P[j])));if(λ.some(x=>!x))throw Error("non GP");let S=bit(Q.filter((_,i)=>λ[i]>0n)),B=bit(Q.filter((_,i)=>λ[i]<0n)),M=S|B,W=Array(6).fill(0n);for(let i=0;i<5;i++){let [x,y,z]=P[Q[i]],a=λ[i];[x*x,y*y,z*z,2n*x*y,2n*x*z,2n*y*z].forEach((v,j)=>W[j]+=a*v)}
 function Ts(A){if(pc(A)===3)return[A];if(pc(A)===2)return V.filter(i=>!(M&(1<<i))).map(i=>A|(1<<i));return []}
 return {W,S,B,Ts:Ts(S),Tb:Ts(B)};
 });
 let dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),add=(a,b)=>a.map((x,i)=>x+b[i]),subv=(a,b)=>a.map((x,i)=>x-b[i]),abs=x=>x<0n?-x:x;
 function spd(Q){let [a,b,c,x,y,z]=Q;return a>0n&&a*b-x*x>0n&&a*b*c+2n*x*y*z-a*z*z-b*y*y-c*x*x>0n}
 function state(signs){let cnt=new Int16Array(65536),cover=new Uint8Array(Q5.length),holes=Q5.length,nt=0;for(let i=0;i<Cir.length;i++)for(let t of signs[i]?Cir[i].Ts:Cir[i].Tb)cnt[t]++;
 function up(t,z){let was=cnt[t]===0;cnt[t]+=z;if(cnt[t]<0)throw Error("negative");let is=cnt[t]===0;if(was===is)return;nt+=is?1:-1;for(let j of inc.get(t)){let before=cover[j];cover[j]+=is?1:-1;if(before===0&&cover[j]>0)holes--;if(before>0&&cover[j]===0)holes++}}
 for(let t of Tri)if(cnt[t]===0){nt++;for(let j of inc.get(t)){if(!cover[j])holes--;cover[j]++}}
 return {flip:i=>{let c=Cir[i],old=signs[i]?c.Ts:c.Tb,newT=signs[i]?c.Tb:c.Ts;for(let t of old)up(t,-1);for(let t of newT)up(t,1);signs[i]=!signs[i]},score:()=>({holes,triples:nt})};
 }
 function evaluate(Q){if(!spd(Q))return null;let signs=[];for(let c of Cir){let v=dot(c.W,Q);if(!v)return null;signs.push(v>0n)}return state(signs).score()}
 function cmpRat(a,b){let x=a.n*b.d-b.n*a.d;return x<0n?-1:x>0n?1:0}let mid=(a,b)=>({n:a.n*b.d+b.n*a.d,d:2n*a.d*b.d});
 let better=(a,b)=>a.holes<b.holes||a.holes===b.holes&&a.triples>b.triples;
 function scan(Q,R){if(!spd(add(Q,R))||!spd(subv(Q,R)))throw Error("SPD endpoints");let P=Cir.map(c=>[dot(c.W,Q),dot(c.W,R)]),roots=[];
 for(let i=0;i<P.length;i++){let [a,b]=P[i];if(!b){if(!a)return null;continue}let t={n:-a,d:b,i};if(t.d<0n){t.n=-t.n;t.d=-t.d}if(t.n>-t.d&&t.n<t.d)roots.push(t)}
 roots.sort(cmpRat);let left={n:-1n,d:1n},right=roots[0]||{n:1n,d:1n},t0=mid(left,right),sign=P.map(([a,b])=>a*t0.d+b*t0.n>0n),S=state(sign),best={...S.score(),t:t0,left,right},cells=1,zeroGroups=0,groups=0;
 for(let i=0;i<roots.length;){let j=i+1;while(j<roots.length&&cmpRat(roots[i],roots[j])===0)j++;for(let k=i;k<j;k++)S.flip(roots[k].i);groups++;if(j-i>1)zeroGroups++;
 let a=roots[i],b=roots[j]||{n:1n,d:1n},res=S.score();cells++;if(better(res,best)){best={...res,t:mid(a,b),left:{n:a.n,d:a.d},right:{n:b.n,d:b.d}}}i=j;
 }
 let t=best.t,metric=Q.map((x,i)=>x*t.d+R[i]*t.n),check=evaluate(metric);if(!check||check.holes!==best.holes||check.triples!==best.triples)throw Error("scan exact mismatch");
 return {best,metric,cells,groups,zeroGroups,roots:roots.length};
 }
 function compress(Q,target){let T=Q[0]+Q[1]+Q[2];for(let K of [1000000000000n,1000000000000000000n,1000000000000000000000000n,1000000000000000000000000000000n]){
 let R=Q.map(x=>{let r=x*K;return r>=0n?(r+T/2n)/T:(r-T/2n)/T});R[2]=K-R[0]-R[1];let e=evaluate(R);if(e&&e.holes===target.holes&&e.triples===target.triples)return R;
 }
 return Q;
 }
 let seed=123456789,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296},Q=[1000000000000n,1000000000000n,1000000000000n,0n,0n,0n],score=evaluate(Q),best={Q:Q.map(String),...score},history=[{i:-1,...score,Q:best.Q}],stats={lines:0,cells:0,roots:0,groups:0,sameRootGroups:0},directions=[];
 let bases=[[1,-1,0,0,0,0],[1,0,-1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1]];
 for(let it=0;it<180;it++){let T=Q[0]+Q[1]+Q[2],step=T/BigInt(it<80?4:it<130?10:30),R;
 if(it%12<5)R=bases[it%12].map(v=>BigInt(v)*step);
 else{let a=BigInt(Math.round((rand()*2-1)*1000)),b=BigInt(Math.round((rand()*2-1)*1000)),c=-a-b;R=[a,b,c,...Array.from({length:3},()=>BigInt(Math.round((rand()*2-1)*1000)))].map(x=>x*step/1000n);R[2]=-R[0]-R[1]}
 while(!spd(add(Q,R))||!spd(subv(Q,R))){R=R.map(x=>x/2n);R[2]=-R[0]-R[1];if(R.every(x=>!x))break}if(R.every(x=>!x))continue;
 let res=scan(Q,R);if(!res)continue;stats.lines++;stats.cells+=res.cells;stats.roots+=res.roots;stats.groups+=res.groups;stats.sameRootGroups+=res.zeroGroups;
 directions.push({i:it,R:R.map(String),base:Q.map(String),best:{holes:res.best.holes,triples:res.best.triples},cells:res.cells,roots:res.roots});
 if(better(res.best,score)){Q=compress(res.metric,res.best);score=evaluate(Q);if(better(score,best)){best={...score,Q:Q.map(String)};history.push({i:it,...score,Q:best.Q,interval:[res.best.left,res.best.right].map(t=>[String(t.n),String(t.d)]),cells:res.cells});notify({i:it,holes:score.holes,triples:score.triples})}if(!score.holes)break}
 if(it===80||it===130){Q=best.Q.map(BigInt);score=evaluate(Q);}
 }
 return {best,history,stats,directions};
}
const fs=require("fs");const notify=()=>{};console.log(JSON.stringify(metricSearch(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
