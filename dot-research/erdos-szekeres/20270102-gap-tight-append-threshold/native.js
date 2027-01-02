let seed=27120928;const R=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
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

const pord=([p,f],[q,g])=>p>=q&&f<=g;
const dord=([p,f],[q,g])=>p<=q&&f<=g;
function code(P){let p=ranks(P,-1,true),f=ranks(P,1,false);return P.map((x,i)=>key(p[i],f[i]))}
function frontier(P){let z=down(code(P).map(parse));let w=hs(P)[0];for(let k=1;k<=w;k++){let h=Math.min(...Array.from({length:P.length+1},(_,i)=>hs(P.slice(i))[0]<k?hs(P.slice(0,i))[1]:Infinity));ok(h===Math.max(0,...[...z].map(parse).filter(a=>a[0]===k).map(a=>a[1])),"frontier gap identity");bump("frontier_rows")}return z}
function linExtra(S,before,T){let ix=new Map(T.map((x,i)=>[x,i]));return linear(S,(a,b)=>before(a,b)||(ix.has(key(...a))&&ix.has(key(...b))&&ix.get(key(...a))<ix.get(key(...b))))}
function mk(S,T=[],U=[]){let A=linExtra(S,pord,T),B=linExtra(S,dord,U),P=A.map(k=>B.indexOf(k));ok(A.every((x,i)=>x===code(P)[i]),"rank realization");ok(same(frontier(P),S)&&same(cells(rsk(P)),S),"gap-tight shape");return {P,A,B}}
function perm(a){let p=[...a];for(let i=p.length-1;i>0;i--){let j=R(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
function shape(){let H=1+R(6),W=1+R(5),P=[];for(let i=0;i<W;i++){H=1+R(H);P.push(H)}return cells(P)}
function merge(A,B){let z=code(B).map(parse),g=0,I=[],u=[];for(let i=0;i<=A.length;i++)I.push([]);let W=[],H=[];for(let i=0;i<=A.length;i++){W.push(hs(A.slice(i))[0]);H.push(hs(A.slice(0,i))[1])}let old=frontier(A),keep=[];for(let i=0;i<B.length;i++){let[p,f]=z[i],L=W.findIndex(w=>w<p),U=H.findLastIndex(h=>h<f);ok((L<=U)===!old.has(key(p,f)),"eligibility");if(L<=U){g=Math.max(g,L);ok(g<=U,"greedy feasibility");I[g].push(B[i]);keep.push(B[i])}}let V=I.flatMap((I,j)=>j<A.length?[...I,A[j]]:I),S=new Set([...old,...frontier(B)]),F=frontier(V);ok(contains(S,F),"closure");let c=new Map([...A.map((x,i)=>[x,code(A)[i]]),...B.map((x,i)=>[x,code(B)[i]])]);let v=code(V);for(let i=0;i<V.length;i++){let a=parse(v[i]),b=parse(c.get(V[i]));ok(a[0]<=b[0]&&a[1]<=b[1],"rank bound");if(A.includes(V[i]))ok(v[i]===c.get(V[i]),"old exact ranks")}return V}
function checkInterval(B,V){const d=B.flatMap(z=>z.stock).sort((a,b)=>a-b);for(let i=0;i<d.length;i++)for(let j=i;j<d.length;j++){let a=d[i],b=d[j],U=V.filter(x=>a<=x&&x<=b),[w,h]=hs(U),caps=B.map(z=>hs(z.stock.filter(x=>a<=x&&x<=b)));ok(w<=Math.max(...caps.map(z=>z[0]))&&h<=Math.max(...caps.map(z=>z[1])),"subset interval");bump("scalar_subset_interval_heights",2)}}

function* perms(a,i=0){if(i===a.length){yield a.slice();return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];yield*perms(a,i+1);[a[i],a[j]]=[a[j],a[i]]}}
let out={words:0,append_ranks:0,unchanged_no_shift:0,one_column:0,not_tight:0,new_threshold_positive:0};
for(let n=1;n<=8;n++)for(let P of perms(Array.from({length:n},(_,i)=>2*i))){let S=new Set(code(P));if(!same(S,cells(rsk(P))))continue;out.words++;let c=code(P).map(parse),H=hs(P)[1],last=P[c.findIndex(([p,f])=>p===1&&f===H)],e=P.slice();for(let i=n-1;i>=0;i--)if(c[i][0]>1)e[i]=Math.max(...P.map((x,j)=>j>i&&x<P[i]&&c[j][0]===c[i][0]-1?e[j]:-Infinity));ok(Math.max(...e)===last,"largest endpoint");let E=Math.max(-Infinity,...e.filter((x,i)=>c[i][1]<H)),height=c.filter(([p,f])=>f===H).length,prev=c.filter(([p,f])=>f===H-1).length;
for(let x=-1;x<=2*n-1;x+=2){let Q=[...P,x],s=code(Q).map(parse),tight=same(new Set(s.map(z=>key(...z))),cells(rsk(Q))),pred=x>last||x<last&&x>E&&(H===1||prev>height);ok(tight===pred,"threshold criterion");for(let i=0;i<n;i++)ok(s[i][0]===c[i][0]+(x<e[i]?1:0)&&s[i][1]===c[i][1],"shift iff endpoint");out.append_ranks++;if(!tight)out.not_tight++;else if(x>last)out.unchanged_no_shift++;else out.one_column++}
if(E<last&&(H===1||prev>height))out.new_threshold_positive++;
}
nodeOutput=JSON.stringify(out);

console.log(nodeOutput);
