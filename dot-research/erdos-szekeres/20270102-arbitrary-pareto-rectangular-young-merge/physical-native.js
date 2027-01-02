let seed=202701022101;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const key=(i,j)=>i+","+j,parse=k=>k.split(",").map(Number);
const C={};const bump=(k,n=1)=>{C[k]=(C[k]||0)+n};const ok=(b,s)=>{if(!b)throw Error(s)};
function rsk(p){let T=[];for(let x of p){let a=false;for(let row of T){let j=row.findIndex(v=>v>x);if(j<0){row.push(x);a=true;break}[row[j],x]=[x,row[j]]}if(!a)T.push([x])}return T.map(r=>r.length)}
const hs=p=>{let s=rsk(p);return[s.length,s[0]||0]};
function D(p){let M=new Set();for(let d of p){let W=hs(p.filter(x=>x<=d))[0],H=hs(p.filter(x=>x>=d))[1];for(let i=1;i<=W;i++)for(let j=1;j<=H;j++)M.add(key(i,j))}return M}
function cells(s){let M=new Set();for(let i=0;i<s.length;i++)for(let j=1;j<=s[i];j++)M.add(key(i+1,j));return M}
const same=(a,b)=>a.size===b.size&&[...a].every(k=>b.has(k));
const contains=(a,b)=>[...b].every(k=>a.has(k));
function down(C){let M=new Set();for(let [w,h]of C)for(let i=1;i<=w;i++)for(let j=1;j<=h;j++)M.add(key(i,j));return M}
function linear(S,before){let Q=[...S],P=[];while(Q.length){let A=Q.filter(x=>!Q.some(y=>y!==x&&before(parse(y),parse(x))));ok(A.length,"extension");let x=A[R(A.length)];P.push(x);Q.splice(Q.indexOf(x),1)}return P}
function ranks(p,s,st){let h=Array(p.length).fill(0);for(let i=st?p.length-1:0;st?i>=0:i<p.length;i+=st?-1:1){let a=0;for(let j=st?i+1:0;st?j<p.length:j<i;j++)if((p[j]-p[i])*s*(st?1:-1)>0)a=Math.max(a,h[j]);h[i]=a+1}return h}
function tight(S){let A=linear(S,([p,q],[r,s])=>p>=r&&q>=s),B=linear(S,([p,q],[r,s])=>p<=r&&q>=s),v=new Map(B.map((x,i)=>[x,i])),P=A.map(k=>v.get(k));let p=ranks(P,-1,true),q=ranks(P,1,true);ok(A.every((k,i)=>k===key(p[i],q[i])),"tight ranks");ok(same(D(P),S)&&same(cells(rsk(P)),S),"tight shape");bump("tight_generated");return P}

function* perms(a,i=0){if(i===a.length){yield a.slice();return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];yield*perms(a,i+1);[a[i],a[j]]=[a[j],a[i]]}}
function perm(a){let p=[...a];for(let i=p.length-1;i>0;i--){let j=R(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
function checkInterval(B,V){const d=B.flatMap(z=>z.stock).sort((a,b)=>a-b);for(let i=0;i<d.length;i++)for(let j=i;j<d.length;j++){let a=d[i],b=d[j],U=V.filter(x=>a<=x&&x<=b),[w,h]=hs(U),caps=B.map(z=>hs(z.stock.filter(x=>a<=x&&x<=b)));ok(w<=Math.max(...caps.map(z=>z[0]))&&h<=Math.max(...caps.map(z=>z[1])),"subset interval");bump("scalar_subset_interval_heights",2)}}
function run(Q,allSub){let B=[],M=new Set();for(let j=0;j<Q.length;j++){let[W,H]=Q[j],S=down([[W,H]]),p=tight(S),stock=p.map(x=>x+100000000*j),P=ranks(p,-1,true),F=ranks(p,1,true),L=ranks(p,1,false),E=ranks(p,-1,false),w=Math.max(0,...B.filter(z=>z.W<W).map(z=>z.W)),h=Math.max(0,...B.filter(z=>z.W>W).map(z=>z.H)),I=stock.map((x,i)=>i).filter(i=>P[i]>w&&F[i]<=H-h),V=I.map(i=>stock[i]),pp=ranks(V,-1,true),qq=ranks(V,1,true),ff=ranks(V,1,false);ok(stock.every((x,i)=>L[i]===H-F[i]+1&&E[i]===W-P[i]+1),"rect ending rank");
ok(V.length===(W-w)*(H-h),"count");
ok(I.every((i,j)=>pp[j]===P[i]-w&&qq[j]===F[i]&&ff[j]===H-h-F[i]+1),"subgrid ranks");
let map=new Map(I.map(i=>[stock[i],key(P[i],H-F[i]+1)]));let newArea=new Set([...S].filter(x=>!M.has(x)));ok(same(newArea,new Set(map.values())),"increment rectangle");
B.push({W,H,stock,V,map});for(let x of S)M.add(x);bump("tight_rectangle_suppliers");bump("selected_subgrid_roots",V.length);bump("original_rect_roots",stock.length);
if(allSub&&B.length<=4){for(let m=1;m<1<<B.length;m++){let Z=B.filter((z,i)=>m>>i&1),Q=Z.slice().sort((a,b)=>b.W-a.W).flatMap(z=>z.V);checkInterval(Z,Q);bump("subset_checks")}}
}
let V=B.slice().sort((a,b)=>b.W-a.W).flatMap(z=>z.V),m=new Map(B.flatMap(z=>[...z.map])),pp=ranks(V,-1,true),ff=ranks(V,1,false);ok(V.length===M.size&&same(cells(rsk(V)),M),"literal exact union shape");ok(same(new Set(V.map((x,i)=>key(pp[i],ff[i]))),M),"final mixed rank set");for(let i=0;i<V.length;i++){let[p,q]=parse(m.get(V[i]));ok(pp[i]<=p&&ff[i]<=q,"mixed target bound")}
checkInterval(B,V);bump("full_merges");
// Actual score-plane embedding with common real parent.
let P=[];for(let j=0;j<B.length;j++)for(let i=0;i<B[j].stock.length;i++){let d=B[j].stock[i],a=-10000000*j+1000*i;P.push([a,-a-d,d])}
let d=50000000+100000000*R(B.length),a=Math.max(Math.max(...P.map(z=>z[0])),-d-Math.min(...P.map(z=>z[1])))+1,x=[a,-a-d,d];P.push(x);
for(let i=0;i<3;i++)ok(new Set(P.map(p=>p[i])).size===P.length,"actual distinct");let U=[...V,d],pts=new Map(P.map(z=>[z[2],z])),vals=P.map(z=>z[2]).sort((a,b)=>a-b);
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){let p=pts.get(U[i]),q=pts.get(U[j]);if((p[0]-q[0])*(p[1]-q[1])<0)ok(p[0]<q[0],"actual F order")}
for(let i=0;i<vals.length;i++)for(let j=i;j<vals.length;j++){let l=vals[i],r=vals[j],S=P.filter(z=>z[2]>=l&&z[2]<=r),T=U.filter(z=>z>=l&&z<=r),[w,h]=hs(T),A=S.slice().sort((a,b)=>a[1]-b[1]).map(z=>z[2]),B0=S.slice().sort((a,b)=>a[2]-b[2]).map(z=>z[0]);ok(w<=hs(A)[1]&&h<=hs(B0)[1],"parent physical interval");bump("actual_parent_interval_heights",2)}
let f=cells(rsk(U));ok(contains(f,M)&&f.size===M.size+1,"parent budget");bump("actual_stocks");bump("actual_roots",P.length)
}
for(let k=1;k<=4;k++)for(let P of perms(Array.from({length:k},(_,i)=>i)))run(P.map(i=>[i+1,k-i]),true);
for(let j=0;j<180;j++){let k=2+R(5),W=[],H=[],w=0,h=0;for(let i=0;i<k;i++){w+=1+(k<=4?R(2):0);h+=1+(k<=4?R(2):0);W.push(w);H.push(h)}H.reverse();let order=perm(Array.from({length:k},(_,i)=>i));run(order.map(i=>[W[i],H[i]]),k<=3)}
nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
