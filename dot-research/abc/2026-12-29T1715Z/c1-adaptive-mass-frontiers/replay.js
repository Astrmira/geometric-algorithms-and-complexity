"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}


const ck=assert;
let C={nodes:0,splits:0,centers:0,candidateTests:0,frontiers:0,mixedDepthFrontiers:0,fiveMatrices:0,inverseChecks:0,rankChecks:0,cloudChecks:0,actualBallQueries:0,exactPowerSigns:0,partialFrontierChecks:0,netChecks:0,identityChecks:0,maxPartial:0,ballWithMultiplePartial:0,maxBit:0};
const sum=(v)=>v.reduce((a,b)=>a.add(b),q(0)),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),add=(a,b)=>a.map((x,i)=>x.add(b[i])),mul=(a,t)=>a.map(x=>x.mul(t)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),norm2=a=>dot(a,a);
function bit(x){let z=x<0n?-x:x;return z===0n?1:z.toString(2).length}
function track(v){for(let x of v)C.maxBit=Math.max(C.maxBit,bit(x.n),bit(x.d))}
function comb(A,k){let out=[],a=[];function run(i){if(a.length===k){out.push([...a]);return}for(let j=i;j<=A.length-(k-a.length);j++){a.push(A[j]);run(j+1);a.pop()}}run(0);return out}
function detInt(A){let n=A.length;if(n===0)return 1n;A=A.map(r=>[...r]);let d=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}
 let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=A[i][j]*p-A[i][k]*A[k][j];ck(v%d===0n,'Bareiss exact');A[i][j]=v/d}for(let i=k+1;i<n;i++)A[i][k]=0n;d=p}return sign*A[n-1][n-1]}
function lift(a){return [q(1),...a,norm2(a)]}
function integerRow(a){let v=lift(a),D=v.reduce((D,x)=>x.d>D?x.d:D,1n);for(let x of v)ck(D%x.d===0n,'dyadic coordinates');return {D,row:v.map(x=>x.n*(D/x.d))}}
function fullRank(R){let n=R.length;if(n===0)return true;for(let cs of comb([0,1,2,3,4],n))if(detInt(R.map(r=>cs.map(i=>r[i])))!==0n)return true;return false}
function invNorm(Nodes){let S=Nodes.map(n=>integerRow(n.a)),M=S.map(x=>x.row),det=detInt(M);ck(det!==0n,'five lifted centers independent');let abs=x=>x<0n?-x:x,m=0n;for(let i=0;i<5;i++){let s=0n;for(let j=0;j<5;j++){let co=detInt(M.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)));s+=abs(co)*S[j].D}if(s>m)m=s}return new Q(m,abs(det))}
function floorPower(x){ck(x.sign()>0,'positive bound');let e=bit(x.n)-bit(x.d);if(x.cmp(p2(e))<0)e--;ck(x.cmp(p2(e))>=0,'dyadic lower radius');return p2(e)}
let all=[],id=0;function make(spec,d=0,parent=null){let u={id:id++,d,parent,kids:[],m:1,a:null,r:null,cap:null};all.push(u);C.nodes++;if(Array.isArray(spec)){u.kids=spec.map(x=>make(x,d+1,u));u.m=u.kids.reduce((a,v)=>a+v.m,0)}return u}
let root=make([ [[1,1,1],[1,1],1], [[1,1],[1,1]], [[1,1],1] ]);ck(root.m===13,'tree degree and masses');
root.a=[q(0),q(0),q(0)];root.cap=q(1,8);let frontier=[root],records=[];
function snap(s){
 ck(frontier.every(u=>u.m<=s),'mass frontier upper');ck(frontier.reduce((a,u)=>a+u.m,0)===root.m,'frontier partition mass');C.frontiers++;
 if(new Set(frontier.map(u=>u.d)).size>1)C.mixedDepthFrontiers++;
 let rec={s,nodes:[...frontier],five:[]};records.push(rec);
 if(frontier.length>=5&&frontier.some(u=>u.kids.length))for(let L of comb(frontier,5)){let iv=invNorm(L);C.fiveMatrices++;let bd=floorPower(q(1,100).div(iv));
   for(let u of L)if(u.kids.length)u.cap=min(u.cap,bd);
   rec.five.push({L,iv});
 }
}
snap(root.m);
let seed=196613;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function chooseChild(u,parent,live){
 let remain=live.map(v=>integerRow(v.a).row),k=Math.min(remain.length,4),groups=comb(remain,k);if(!groups.length)groups=[[]];
 let tried=new Set();for(let attempt=0;attempt<4094;attempt++){let num=1+(rnd()%4094);while(tried.has(num))num=num%4094+1;tried.add(num);let t=q(num,4096),a0=[t,t.pow(2),t.pow(3)],shift=parent.id%3,V=[0,1,2].map(i=>a0[(i+shift)%3].mul((parent.id+i)%2===0?1:-1));let a=add(parent.a,mul(V,parent.r.div(8))),row=integerRow(a).row;C.candidateTests++;
   if(!groups.every(R=>fullRank([...R,row])))continue;
   u.a=a;u.cap=parent.r.div(4);if(!u.kids.length)u.r=q(0);C.centers++;track(a);live.push(u);return;
 }throw Error('generic center fail')
}
for(let s=root.m-1;s>=1;s--){
 let S=frontier.filter(u=>u.m>s);if(S.length){frontier=frontier.filter(u=>u.m<=s);for(let u of S){ck(u.kids.length>0,'nonleaf split');u.r=u.cap;C.splits++;track([u.r]);for(let v of u.kids)chooseChild(v,u,frontier)}}
 snap(s)
}
let leaf=all.filter(u=>!u.kids.length);ck(leaf.length===13,'leaf count');
function below(u){return u.kids.length?u.kids.flatMap(below):[u]}
for(let u of all)for(let p of below(u)){ck(norm2(sub(p.a,u.a)).cmp(u.r.pow(2))<=0,'actual cloud containment');C.cloudChecks++}
for(let rec of records)for(let {L,iv} of rec.five){for(let u of L){ck(u.r.mul(12).mul(iv).cmp(q(1))<0,'mixed-frontier actual inverse criterion');C.inverseChecks++}}
for(let S of comb(leaf,5)){ck(fullRank(S.map(u=>integerRow(u.a).row)),'leaf lifted GP');C.rankChecks++}
function det4(A){return detInt(A.map(r=>{let D=r.reduce((D,x)=>x.d>D?x.d:D,1n);return r.map(x=>x.n*(D/x.d))}))}
ck(comb(leaf,4).some(L=>det4(L.map(u=>[q(1),...u.a]))!==0n),'noncoplanar free stock');
let lhs=records.reduce((a,r)=>a+r.nodes.length,0),rhs=1+all.filter(u=>u.kids.length).reduce((a,u)=>a+(u.kids.length-1)*u.m,0);ck(lhs===rhs,'mass frontier integral identity');C.identityChecks++;
function solve(A,B){let n=B.length;A=A.map((r,i)=>[...r,B[i]]);for(let k=0;k<n;k++){let i=k;while(i<n&&A[i][k].sign()===0)i++;if(i===n)return null;[A[k],A[i]]=[A[i],A[k]];let v=A[k][k];A[k]=A[k].map(x=>x.div(v));for(let j=0;j<n;j++)if(j!==k){let a=A[j][k];A[j]=A[j].map((x,l)=>x.sub(a.mul(A[k][l])))}}return A.map(r=>r[n])}
function circum(L){let a=L[0].a,v=L.slice(1).map(u=>sub(u.a,a)),t=solve(v.map(x=>v.map(y=>dot(x,y))),v.map(x=>norm2(x).div(2)));if(!t)return null;let c=t.reduce((c,w,i)=>add(c,mul(v[i],w)),a);return {c,rr:norm2(sub(c,a))}}
let queries=[],qkeys=new Set();function Qadd(c,rr){if(rr.sign()<=0)return;let k=c.map(x=>x.str()).join(',')+'|'+rr.str();if(!qkeys.has(k)){qkeys.add(k);queries.push({c,rr})}}
for(let u of all){let ds=[...new Map(leaf.map(v=>norm2(sub(u.a,v.a))).map(x=>[x.str(),x])).values()].sort((a,b)=>a.cmp(b));for(let i=0;i<ds.length-1;i++)Qadd(u.a,ds[i].add(ds[i+1]).div(2));Qadd(u.a,ds.at(-1).add(q(1,100)))}
let centerSets=new Set();for(let R of records.filter(x=>x.s>=2&&x.nodes.length>=3))for(let h of [2,3,4])for(let L of comb(R.nodes,Math.min(h,R.nodes.length))){let key=L.map(v=>v.id).sort((a,b)=>a-b).join(',');if(centerSets.has(key))continue;centerSets.add(key);let B=circum(L);if(B)Qadd(B.c,B.rr)}
let byS=new Map(records.map(r=>[r.s,r]));
for(let {c,rr} of queries){let H=new Set(leaf.filter(v=>{C.exactPowerSigns++;return norm2(sub(v.a,c)).cmp(rr)<0}).map(u=>u.id));C.actualBallQueries++;
  for(let rec of records){let cut=0;for(let u of rec.nodes){let kids=below(u),a=kids.filter(x=>H.has(x.id)).length;if(a>0&&a<kids.length)cut++}ck(cut<=4,'actual ball cuts at most four mixed-depth nodes');C.partialFrontierChecks++;C.maxPartial=Math.max(C.maxPartial,cut);if(cut>=2)C.ballWithMultiplePartial++}
  for(let r=1;r<=H.size;r++){let s=Math.floor((r-1)/4);let net=s===0?leaf:byS.get(s).nodes.map(u=>below(u)[0]);ck(net.some(u=>H.has(u.id)),'representative net hits actual heavy ball');C.netChecks++}
}
ck(C.mixedDepthFrontiers>0&&C.fiveMatrices>0&&C.ballWithMultiplePartial>0,'nonvacuous adaptive physical controls');
let result={checks:C,summary:{leaves:root.m,integratedFrontierCount:lhs,weightedInternalSum:rhs-1,averageLeafDepth:leaf.reduce((a,u)=>a+u.d,0)/leaf.length,frontiers:records.map(r=>({s:r.s,count:r.nodes.length,masses:r.nodes.map(u=>u.m),depths:r.nodes.map(u=>u.d)}))}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;