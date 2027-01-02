let seed=202701022021;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const key=(i,j)=>i+","+j,parse=k=>k.split(",").map(Number);
const C={};const bump=(k,n=1)=>{C[k]=(C[k]||0)+n};const ok=(b,s)=>{if(!b)throw Error(s)};
function rsk(p){const T=[],Q=new Map();for(let t=0;t<p.length;t++){let x=p[t],placed=false;for(let i=0;i<T.length;i++){const r=T[i];let j=r.findIndex(z=>z>x);if(j<0){r.push(x);Q.set(key(i+1,r.length),t+1);placed=true;break}const y=r[j];r[j]=x;x=y}if(!placed){T.push([x]);Q.set(key(T.length,1),t+1)}}return {sh:T.map(r=>r.length),Q,D:new Set(Q.keys())}}
function hs(p){let s=rsk(p).sh;return [s.length,s[0]||0]}
function lis(p){let t=[];for(let x of p){let j=t.findIndex(z=>z>x);if(j<0)t.push(x);else t[j]=x}return t.length}
function role(P,r){return lis([...P].sort((a,b)=>a[r]-b[r]).map(p=>p[(r+1)%3]))}
function D(P){let S=new Set();for(let t of P.map(p=>p[2])){let w=role(P.filter(p=>p[2]<=t),1),h=role(P.filter(p=>p[2]>=t),2);for(let i=1;i<=w;i++)for(let j=1;j<=h;j++)S.add(key(i,j))}return S}
const same=(a,b)=>a.size===b.size&&[...a].every(k=>b.has(k));
function addable(O){const out=new Set([key(1,1)]);for(let k of O){let [i,j]=parse(k);out.add(key(i+1,j));out.add(key(i,j+1))}return [...out].filter(k=>{if(O.has(k))return false;let [i,j]=parse(k);return(i===1||O.has(key(i-1,j)))&&(j===1||O.has(key(i,j-1)))})}
function reverseSlide(T,b){let [i,j]=parse(b);for(;;){let k1=key(i-1,j),k2=key(i,j-1),v1=T.get(k1)||0,v2=T.get(k2)||0;if(!v1&&!v2)break;let k=v1>v2?k1:k2;T.set(key(i,j),T.get(k));T.delete(k);[i,j]=parse(k)}}
function word(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function tree(P,F){const n=P.length,anc=P.map((p,i)=>new Set([i]));for(let i=0;i<n;i++){let j=F[i];while(j>=0){anc[i].add(j);j=F[j]}}ok(P.every(p=>p[0]+p[1]+p[2]===0),"sum");for(let r=0;r<3;r++)ok(new Set(P.map(p=>p[r])).size===n,"duplicate");for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let z=(P[i][0]-P[j][0])*(P[i][1]-P[j][1])<0;ok(z===(anc[i].has(j)||anc[j].has(i)),"F");if(anc[i].has(j))ok(P[i][0]<P[j][0]&&P[i][1]>P[j][1],"order")}const sub=P.map((p,i)=>P.filter((q,j)=>anc[j].has(i))),ds=sub.map(D);return {anc,sub,ds}}

function maxima(D){return [...D].filter(k=>{let[a,b]=parse(k);return ![...D].some(v=>{let[i,j]=parse(v);return v!==k&&i>=a&&j>=b})})}
function rank(p,s,st){let h=Array(p.length).fill(0);for(let i=st?p.length-1:0;st?i>=0:i<p.length;i+=st?-1:1){let a=0;for(let j=st?i+1:0;st?j<p.length:j<i;j++)if((p[j]-p[i])*s*(st?1:-1)>0)a=Math.max(a,h[j]);h[i]=a+1}return h}
function subset(p,k,accept){let a=[];function go(i){if(a.length===k)return accept(a)?[...a]:null;if(p.length-i<k-a.length)return null;for(let j=i;j<p.length;j++){a.push(p[j]);let z=go(j+1);a.pop();if(z)return z}return null}return go(0)}
function crop(p,W){let k=rsk(p).sh.slice(0,W).reduce((a,b)=>a+b,0);let q=subset(p,k,p=>hs(p)[0]<=W);ok(q!==null,"Greene crop");return q}
function rect(p,W,H){let A=crop(p,W),q=subset(A,W*H,p=>{let[h,w]=hs(p);return h===W&&w===H});ok(q!==null,"rectangular crop");return q}
function doubleTrim(A,Q){let[W,H]=hs(A),high=Math.min(...Q)>Math.max(...A);ok(high||Math.max(...Q)<Math.min(...A),"range");let p=rank(Q,high?-1:1,true),f=rank(Q,high?1:-1,false),w=high?W:H,h=high?H:W,t=Q.findIndex((x,i)=>p[i]<=w&&f[i]>h);if(t<0)t=Q.length;return [...Q.slice(0,t).filter((x,i)=>p[i]>w),...A,...Q.slice(t).filter((x,i)=>f[i+t]>h)]}
function solve(P,F,Y,Z,x){const {anc,sub,ds}=tree(P,F),DD=ds[x],G=[...DD].sort(),mask=ds.map(s=>[...s].reduce((a,k)=>a|(1<<G.indexOf(k)),0)),ch=F.map((p,i)=>F.map((z,j)=>z===i?j:-1).filter(j=>j>=0)),memo=new Map();function color(i,ban){let id=i+":"+ban;if(memo.has(id))return memo.get(id);let v=mask[i]&~ban;while(v){let a=v&-v;v-=a;if(ch[i].every(j=>color(j,ban|a))){memo.set(id,true);return true}}memo.set(id,false);return false}
ok(G.length<29,"mask");ok(color(x,0),"actual colorable");if(G.some((c,k)=>color(x,1<<k)))return false;
let Yword=Y.map(i=>P[i][2]),mu=rsk(Yword).D,b=[...rsk([...Yword,P[x][2]]).D].find(k=>!mu.has(k));ok(b!==undefined,"new box");
let [a0,b0]=parse(b),c=maxima(DD).find(k=>{let[a,b]=parse(k);return a>=a0&&b>=b0});ok(c!==undefined&&!mu.has(c),"ancestor max");
const M=new Set([...DD].filter(k=>k!==c)),side=Z.map(A=>A[A.length-1]);ok(side.every(i=>!ds[i].has(c)),"outside c");
let supply=[];
for(let v of maxima(M)){if(mu.has(v))continue;let t=side.find(i=>ds[i].has(v)&&!color(i,1<<G.indexOf(v)));ok(t!==undefined,"compulsory support");ok(maxima(ds[t]).includes(v),"support maximal");while([...ds[t]].some(k=>color(t,1<<G.indexOf(k)))){t=ch[t].find(j=>ds[j].has(v)&&!color(j,1<<G.indexOf(v)));ok(t!==undefined,"descend support")}supply.push(t)}
supply=[...new Set(supply)].filter(i=>!supply.some(j=>i!==j&&anc[i].has(j)));
let B=[{p:Yword,D:mu,stocks:sub[Y[Y.length-1]]}];for(let i of supply){let p=P.filter((z,j)=>anc[j].has(i)).map(z=>z[2]);ok(p.length===ds[i].size&&same(rsk(p).D,ds[i]),"tight support");B.push({p,D:ds[i],stocks:sub[i]})}
B.sort((a,b)=>Math.min(...a.stocks.map(z=>z[2]))-Math.min(...b.stocks.map(z=>z[2])));
ok(same(new Set(B.flatMap(t=>[...t.D])),M),"M cover");
let corners=maxima(M).sort((a,b)=>parse(a)[0]-parse(b)[0]),ass=new Map(corners.map(k=>[k,B.findIndex(z=>z.D.has(k))])),inv=[];
for(let i=0;i<corners.length;i++)for(let j=i+1;j<corners.length;j++)if(ass.get(corners[i])>ass.get(corners[j]))inv.push([corners[i],corners[j]]);
let V=[];
if(inv.length===0){let W0=0;for(let j=0;j<B.length;j++){let A=corners.filter(c=>ass.get(c)===j).map(k=>parse(k)[0]);if(!A.length)continue;let W=Math.max(...A),Q=crop(B[j].p,W),w=hs(V)[0],p=rank(Q,-1,true);V=[...Q.filter((x,i)=>p[i]>w),...V];ok(hs(V)[0]<=W,"ordered width");W0=W}ok(V.length>=M.size,"ordered length");bump("ordered_supplement_merges")}
else{ok(inv.length===1,"multiple inversions");let [e,a]=inv[0],A=ass.get(a),J=ass.get(e);let[w,h]=parse(a),[w2,h2]=parse(e);ok(w===w2+1&&h2===h+1,"unit notch");let base=A,other=J,b=a;if(corners.length>2){let O=new Set(corners.filter(k=>k!==a&&k!==e).map(k=>ass.get(k)));ok(O.size===1,"inside");other=[...O][0];ok(other===A||other===J,"inside supplier");base=other===A?J:A;b=base===A?a:e}
let [W,H]=parse(b);V=doubleTrim(rect(B[base].p,W,H),B[other].p);ok(V.length>=M.size,"cross length");bump("one_cross_supplement_merges")}
V.push(P[x][2]);ok(V.length===DD.size&&same(rsk(V).D,DD),"full certificate");
let pts=new Map(P.map(p=>[p[2],p])),roots=[...pts.keys()].sort((a,b)=>a-b);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let u=pts.get(V[i]),v=pts.get(V[j]);if((u[0]-v[0])*(u[1]-v[1])<0)ok(u[0]<v[0],"virtual F order")}
for(let i=0;i<roots.length;i++)for(let j=i;j<roots.length;j++){let l=roots[i],r=roots[j],U=P.filter(p=>p[2]>=l&&p[2]<=r),Q=V.filter(d=>d>=l&&d<=r),[w,h]=hs(Q);ok(w<=role(U,1)&&h<=role(U,2),"virtual interval");bump("certificate_interval_heights",2)}
bump("full_certificates");bump("support_descendants",supply.length);bump("covered_cells",DD.size);return true
}
for(let t=0;t<180000;t++){let m=3+R(8),Y=word(m).map((d,i)=>[1000*i,-1000*i-10*d,10*d]),P=[...Y],F=Y.map((z,i)=>i===m-1?-1:i+1),kids=[],D0=D(Y);if(D0.size===m)continue;
for(let j=0;j<1+R(3);j++){let Z=word(1+R(6)).map((d,i)=>[100*i,-100*i-d,d]),sg=R(2)?1:-1;let a,c;if(sg===1){a=Math.max(...P.map(p=>p[0]))+10-Math.min(...Z.map(p=>p[0]));c=Math.max(...P.map(p=>p[1]))+10-Math.min(...Z.map(p=>p[1]))}else{a=Math.min(...P.map(p=>p[0]))-10-Math.max(...Z.map(p=>p[0]));c=Math.min(...P.map(p=>p[1]))-10-Math.max(...Z.map(p=>p[1]))}Z=Z.map(([u,v,d])=>[u+a,v+c,d-a-c]);let k=P.length;P.push(...Z);kids.push(Array.from({length:Z.length},(_,i)=>k+i));for(let i=0;i<Z.length;i++)F.push(i===Z.length-1?-1:k+i+1)}
let d=10*R(m-1)+5,a=Math.max(Math.max(...P.map(p=>p[0])),-d-Math.min(...P.map(p=>p[1])))+1,x=P.length;F=F.map(p=>p<0?x:p);F.push(-1);P.push([a,-a-d,d]);if(!same(D(P),D0)||D0.size>=29)continue;
bump("zero_growth_trials");solve(P,F,Array.from({length:m},(_,i)=>i),kids,x);if(C.support_descendants>=40)break
}
ok((C.full_certificates||0)>0,"no mandatory case");nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
