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
function sep(a){if(a.length===1)return [a[0]];let j=1+R(a.length-1),L=sep(a.slice(0,j)),H=sep(a.slice(j));return R(2)?[...L,...H]:[...H,...L]}
function split(B){if(B.length===1)return B[0];for(let i=1;i<B.length;i++){let X=B.slice(0,i),Y=B.slice(i),a=X.flatMap(z=>z.corners.map(k=>k[0])),b=Y.flatMap(z=>z.corners.map(k=>k[0]));if(Math.max(...a)<Math.min(...b)||Math.max(...b)<Math.min(...a))return [split(X),split(Y)]}throw Error("nonseparable")}
function fis(x){return Array.isArray(x)}
function merge(T){if(!fis(T))return T;let A=merge(T[0]),B=merge(T[1]);if(hs(A.p)[0]>hs(B.p)[0])[A,B]=[B,A];let W=hs(A.p)[0],high=Math.min(...B.stock)>Math.max(...A.stock);ok(high||Math.max(...B.stock)<Math.min(...A.stock),"d block");let h=ranks(B.p,-1,high),Q=B.p.filter((x,i)=>h[i]>W),P=high?[...Q,...A.p]:[...A.p,...Q],Y=new Set([...A.target,...B.target]);ok(contains(cells(rsk(P)),Y),"merged shape");let [w,z]=hs(P);ok(w===Math.max(...[...Y].map(k=>parse(k)[0]))&&z===Math.max(...[...Y].map(k=>parse(k)[1])),"axes");bump("valid_merge_steps");return{p:P,target:Y,stock:[...A.stock,...B.stock]}}
function actual(B,V,x){let P=[],groups=[],m=0;for(let j=0;j<B.length;j++){let Q=B[j].stock.map((d,i)=>[-1000000*j+1000*i,1000000*j-1000*i-d,d]);groups.push(Q);P.push(...Q);m+=Q.length}
let a=Math.max(Math.max(...P.map(z=>z[0])),-x-Math.min(...P.map(z=>z[1])))+1,X=[a,-a-x,x];P.push(X);for(let i=0;i<3;i++)ok(new Set(P.map(p=>p[i])).size===P.length,"distinct score");
let pts=new Map(P.map(p=>[p[2],p])),Q=[...V,x];for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let u=pts.get(Q[i]),v=pts.get(Q[j]);if((u[0]-v[0])*(u[1]-v[1])<0)ok(u[0]<v[0],"actual F")}
let ds=P.map(p=>p[2]).sort((a,b)=>a-b);for(let i=0;i<ds.length;i++)for(let j=i;j<ds.length;j++){let l=ds[i],r=ds[j],T=P.filter(y=>y[2]>=l&&y[2]<=r),S=Q.filter(y=>y>=l&&y<=r),[W,H]=hs(S);let A=T.slice().sort((a,b)=>a[1]-b[1]).map(z=>z[2]),B=T.slice().sort((a,b)=>a[2]-b[2]).map(z=>z[0]);ok(W<=hs(A)[1]&&H<=hs(B)[1],"interval profile");bump("actual_interval_heights",2)}bump("actual_roots",P.length);bump("real_stocks")
}
for(let t=0;t<220;t++){let k=2+R(5),corners=Array.from({length:k},(_,i)=>[i+1,k-i]),M=down(corners),blocks=[],i=0;while(i<k){let j=Math.min(k,i+1+R(Math.min(k-i,2)));blocks.push(corners.slice(i,j));i=j}if(blocks.length===1)continue;
let order=sep(Array.from({length:blocks.length},(_,i)=>i)),B=[];for(let j=0;j<order.length;j++){let A=blocks[order[j]],Y=down(A),W=Math.max(...A.map(k=>k[0])),H=Math.max(...A.map(k=>k[1])),S=new Set(Y);
let missing=[...M].filter(k=>!S.has(k));for(let k of missing){if(R(2))continue;let [i,j]=parse(k);for(let a=1;a<=i;a++)for(let b=1;b<=j;b++)S.add(key(a,b))}
let Q=tight(S),stock=Q.map(d=>d+100000*j),p=ranks(Q,-1,true),q=ranks(Q,1,true);let V=stock.filter((d,i)=>p[i]<=W&&q[i]<=H);ok(contains(cells(rsk(V)),Y)&&hs(V)[0]===W&&hs(V)[1]===H,"tight crop");if(A.length>1)bump("multi_corner_suppliers");if(V.length<Q.length)bump("actual_crops");B.push({p:V,target:Y,stock,corners:A,original:S})}
let V=merge(split(B));ok(same(V.target,M),"target union");let x=50000+100000*R(B.length),out=rsk([...V.p,x]);ok(contains(cells(out),M),"parent shape");ok(sumDummy(out)>=M.size+1,"new box");actual(B,V.p,x);
}
function sumDummy(a){return a.reduce((s,v)=>s+v,0)}
nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
