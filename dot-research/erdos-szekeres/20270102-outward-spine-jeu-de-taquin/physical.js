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
for(let t=0;t<12000;t++){let m=4+R(8),q=1+R(3),Y=word(m).map((d,i)=>[1000*i,-1000*i-10*d,10*d]);let P=[...Y],F=Y.map((z,i)=>i===m-1?-1:i+1),children=[],Q=[],D0=D(Y),valid=true;
for(let j=0;j<q;j++){let cur=P.length-1,side=[],branchSize=1+R(5),Z=word(branchSize).map((d,i)=>[100*i,-100*i-d,d]),sg=R(2)?1:-1;let a,c;
if(sg===1){a=Math.max(...P.map(p=>p[0]))+10-Math.min(...Z.map(p=>p[0]));c=Math.max(...P.map(p=>p[1]))+10-Math.min(...Z.map(p=>p[1]))}else{a=Math.min(...P.map(p=>p[0]))-10-Math.max(...Z.map(p=>p[0]));c=Math.min(...P.map(p=>p[1]))-10-Math.max(...Z.map(p=>p[1]))}Z=Z.map(([u,v,d])=>[u+a,v+c,d-a-c]);let k=P.length;P.push(...Z);for(let i=0;i<Z.length;i++){F.push(i===Z.length-1?-1:k+i+1);side.push(k+i)}
let d=10*R(m-1)+1+R(8);while(P.some(p=>p[2]===d)){d++;if(d>=10*(m-1)){d=1}}let b=Math.max(Math.max(...P.map(p=>p[0])),-d-Math.min(...P.map(p=>p[1])))+1;
let il=P.length;F[cur]=il;F[k+Z.length-1]=il;F.push(-1);P.push([b,-b-d,d]);Q.push(il);children.push({j,Z:side});if(!same(D(P),D0)){valid=false;break}}
if(!valid)continue;
const {anc,ds}=tree(P,F);let {Q:T,D:O}=rsk([...Y.map(p=>p[2]),...Q.map(i=>P[i][2])]);ok([...O].every(k=>D0.has(k)),"shape");T=new Map([...T].filter(z=>z[1]>m));while(!same(O,D0)){let b=addable(O).find(k=>D0.has(k));ok(b!==undefined,"add");O.add(b);reverseSlide(T,b)}
let colors=new Map();const recolor=J=>{let W=rsk(J.map(i=>P[i][2])).Q;for(let [k,t] of W)colors.set(J[t-1],k)}
recolor(Array.from({length:m},(_,i)=>i));for(let Z of children)recolor(Z.Z);for(let [k,i] of T)colors.set(Q[i-m-1],k);
ok(colors.size===P.length,"color count");for(let [i,c] of colors){ok(ds[i].has(c),"list");for(let j of anc[i])if(j!==i){ok(c!==colors.get(j),"F conflict");bump("ancestor_color_checks")}}
for(let {j,Z} of children){let A=Q.slice(j),S=A.map(i=>P[i][2]),[W,H]=hs(S),low=Math.max(...Z.map(i=>P[i][2]))<Math.min(...S);ok(low||Math.min(...Z.map(i=>P[i][2]))>Math.max(...S),"separation");let DZ=D(Z.map(i=>P[i]));for(let v of DZ){let [a,b]=parse(v);ok(D0.has(low?key(a,b+H):key(a+W,b)),"dilation");for(let i of A)ok(colors.get(i)!==v,"branch avoid");bump("branch_dilation_checks")}}
bump("real_equal_body_stocks");bump("real_roots",P.length);bump("spine_length_"+q);if(C.real_equal_body_stocks>=220)break
}
ok((C.real_equal_body_stocks||0)>0,"no controls");
// Exact fixture for failed free-gap count.
{
const P=[[0,0,0],[6,9,-15],[10,31,-41],[13,10,-23],[19,35,-54],[49,6,-55],[51,39,-90],[56,48,-104],[63,46,-109],[64,-40,-24]];
const F=[9,5,3,5,5,9,9,8,9,-1],{ds}=tree(P,F),G=[...ds[9]].sort(),root=9;
const mask=ds.map(s=>[...s].reduce((a,k)=>a|(1<<G.indexOf(k)),0)),children=F.map((z,i)=>F.map((p,j)=>p===i?j:-1).filter(x=>x>=0));
const memo=new Map();
function color(i,ban){let id=i+":"+ban;if(memo.has(id))return memo.get(id);let v=mask[i]&~ban;while(v){let a=v&-v;v-=a;if(children[i].every(j=>color(j,ban|a))){memo.set(id,true);return true}}memo.set(id,false);return false}
ok(G.length===4&&color(root,0),"fixture");for(let j=0;j<G.length;j++)ok(!color(root,1<<j),"not mandatory");
let spine=[root],side=[],u=root;for(;;){let v=children[u].filter(j=>same(ds[j],ds[root]));if(!v.length){side.push(...children[u]);break}ok(v.length===1,"spine");side.push(...children[u].filter(j=>j!==v[0]));u=v[0];spine.push(u)}
let M=new Set(side.flatMap(j=>[...ds[j]]));ok(spine.length===2&&M.size===3,"gap fixture");bump("free_gap_counterexamples")
}
nodeOutput=JSON.stringify(C);
console.log(nodeOutput);
