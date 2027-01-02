const R=(()=>{let s=202701022007;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}})();
const key=(x,y)=>x+","+y;
const parse=k=>k.split(",").map(Number);
const C={};
const bump=(k,n=1)=>{C[k]=(C[k]||0)+n};
const ok=(b,s)=>{if(!b)throw Error(s)};
function rsk(p){const T=[],Q=new Map();for(let t=0;t<p.length;t++){let x=p[t],placed=false;for(let i=0;i<T.length;i++){const r=T[i];let j=r.findIndex(z=>z>x);if(j<0){r.push(x);Q.set(key(i+1,r.length),t+1);placed=true;break}const y=r[j];r[j]=x;x=y}if(!placed){T.push([x]);Q.set(key(T.length,1),t+1)}}return {sh:T.map(r=>r.length),Q,D:new Set(Q.keys())}}
function heights(p){let s=rsk(p).sh;return [s.length,s[0]||0]}
const shapeEq=(x,y)=>x.length===y.length&&x.every((a,i)=>a===y[i]);
function isDown(D){for(let k of D){let [i,j]=parse(k);if(i>1&&!D.has(key(i-1,j)))return false;if(j>1&&!D.has(key(i,j-1)))return false}return true}
function addable(D){let out=new Set([key(1,1)]);for(let k of D){let [i,j]=parse(k);out.add(key(i+1,j));out.add(key(i,j+1))}return [...out].filter(k=>{if(D.has(k))return false;let [i,j]=parse(k);return (i===1||D.has(key(i-1,j)))&&(j===1||D.has(key(i,j-1)))})}
function reverseSlide(T,b){let [i,j]=parse(b);for(;;){let k1=key(i-1,j),k2=key(i,j-1),v1=T.get(k1)||0,v2=T.get(k2)||0;if(!v1&&!v2)break;let k=v1>v2?k1:k2;T.set(key(i,j),T.get(k));T.delete(k);[i,j]=parse(k)}}
function read(T,k){return [...T].filter(z=>z[1]>=k).sort((a,b)=>{let u=parse(a[0]),v=parse(b[0]);return v[0]-u[0]||u[1]-v[1]}).map(z=>z[1])}
function checkTail(P,Q,outer,T){const q=Q.length;const mu=new Set([...outer].filter(k=>!T.has(k)));ok(isDown(outer)&&isDown(mu),"not a skew tableau");const core=rsk(P).D;ok([...core].every(k=>mu.has(k)),"core moved");for(let [k,v] of T){let [i,j]=parse(k),a=T.get(key(i+1,j)),b=T.get(key(i,j+1));ok(!a||a>v,"column");ok(!b||b>v,"row")}for(let i=1;i<=q;i++){let m=P.length+q-i+1;let s=read(T,m);ok(s.length===i,"suffix size");let [W,H]=heights(Q.slice(q-i));ok(shapeEq(rsk(s).sh,rsk(Q.slice(q-i)).sh),"suffix rectification");let S=new Set([...T].filter(z=>z[1]>=m).map(z=>z[0]));ok(isDown(new Set([...outer].filter(k=>!S.has(k)))),"suffix not upset");let row={},col={};for(let k of S){let [a,b]=parse(k);row[a]=(row[a]||0)+1;col[b]=(col[b]||0)+1}ok(Object.values(row).every(x=>x<=H)&&Object.values(col).every(x=>x<=W),"suffix band");bump("suffix_checks")}}
function shuffle(p){let a=[...p];for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function word(n){return shuffle(Array.from({length:n},(_,i)=>i))}
function fullBand(D,W,H){let r={},c={};for(let k of D){let [i,j]=parse(k);r[i]=Math.max(r[i]||0,j);c[j]=Math.max(c[j]||0,i)}return [...D].filter(k=>{let [i,j]=parse(k);return r[i]-j+1<=H&&c[j]-i+1<=W})}
function parts(n,max=n){if(!n)return [[]];let a=[];for(let k=1;k<=Math.min(n,max);k++)for(let u of parts(n-k,k))a.push([k,...u]);return a}
for(let n=1;n<=13;n++)for(let p of parts(n)){let D=new Set();for(let i=0;i<p.length;i++)for(let j=1;j<=p[i];j++)D.add(key(i+1,j));for(let W=1;W<=p.length+1;W++)for(let H=1;H<=p[0]+1;H++){let B=fullBand(D,W,H);ok(B.length>=[...D].filter(k=>{let [i,j]=parse(k);return i<=W&&j<=H}).length,"band area");ok(isDown(new Set([...D].filter(k=>!B.includes(k)))),"band not upset");bump("band_checks")}bump("young_diagrams")}
for(let t=0;t<1000;t++){let m=1+R(11),q=1+R(6),P=word(m+q),A=P.slice(0,m),Q=P.slice(m),{Q:T,D:outer}=rsk(P);T=new Map([...T].filter(z=>z[1]>m));checkTail(A,Q,outer,T);let N=1+R(20);for(let k=0;k<N;k++){let v=addable(outer),b=v[R(v.length)];outer.add(b);reverseSlide(T,b);checkTail(A,Q,outer,T);bump("reverse_slides")}bump("skew_words")}
nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
