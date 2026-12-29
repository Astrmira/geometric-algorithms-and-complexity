function audit(Z){
const P=Z.P.map(p=>p.map(BigInt)),dot=(p,q)=>p.reduce((s,t,i)=>s+t*q[i],0n),sqr=x=>x*x,abs=x=>x<0n?-x:x,pc=x=>{let s=0;while(x){s++;x&=x-1}return s};
if(P.length!==11)throw Error('template count');
const orig=[[18,11,-14],[1,-4,-3],[-8,-5,-9],[5,17,14],[15,15,-7],[-18,-16,-17],[13,9,-11],[-11,-11,-9],[5,-14,11],[-16,-14,-15],[3,0,9]];
if(JSON.stringify(Z.P)!==JSON.stringify(orig))throw Error('wrong TIGHT template');
const det=A=>!A.length?1n:A[0].reduce((s,v,j)=>s+(j%2?-1n:1n)*v*det(A.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n),A=P.map(p=>[1n,...p]),W=P.map(p=>dot(p,p)),catalog=new Map,polys=[];
const get=m=>{if(!catalog.has(m))catalog.set(m,{v:[],r:[]});return catalog.get(m)};
function add(d,b,a,contacts,ray){let pos=0,zero=0;for(let i=0;i<11;i++){let val=b+dot(a,P[i])-d*W[i];if(val>0n)pos|=1<<i;if(!val)zero|=1<<i}if(zero!==contacts)throw Error('not in strict general position');
const j=polys.length;polys.push({d,b,a});for(let s=zero;;s=(s-1)&zero){let m=pos|s;if(pc(m)===2||pc(m)===3)get(m)[ray?'r':'v'].push(j);if(!s)break}}
for(let m=0;m<2048;m++){
let ids=A.map((_,i)=>i).filter(i=>m>>i&1),M=ids.map(i=>A[i]);
if(ids.length===3){let c=[0,1,2,3].map(j=>(j%2?-1n:1n)*det(M.map(v=>v.filter((_,k)=>k!==j))));for(let s of [-1n,1n])add(0n,s*c[0],c.slice(1).map(x=>s*x),m,true)}
if(ids.length===4){let d=det(M);if(!d)throw Error('coplanar');let c=[0,1,2,3].map(j=>det(M.map((v,k)=>v.map((x,i)=>i===j?W[ids[k]]:x))));if(d<0n){d=-d;c=c.map(x=>-x)}add(d,c[0],c.slice(1),m,false)}}
const p=P[8],K=1n<<24n,Q=32n,L=104n;
for(let s of polys){s.at=s.b+dot(s.a,p)-s.d*dot(p,p);s.grad=s.a.map((a,k)=>a-2n*s.d*p[k]);if(s.at&&abs(s.at)*Q*Q<=Q*s.grad.reduce((v,x)=>v+abs(x),0n)+3n*s.d)throw Error('near sign not stable')}
const required=new Map;
function certFor(m){if(required.has(m))return required.get(m);if(pc(m)!==4||m>=4096)throw Error('invalid quartet');
const newSite=Boolean(m&2048),old=m&2047;let L=[];
if(newSite){if(get(old).v.length)throw Error('old exact triple');for(let i=0;i<11;i++)if(old>>i&1){let q=get(old^(1<<i));if(q.v.length)L.push(...q.v,...q.r)}}
else for(let i=0;i<11;i++)if(m>>i&1){let q=get(m^(1<<i));if(q.v.length)L.push(...q.v,...q.r)}
let def={newSite,ids:[...new Set(L)]};required.set(m,def);return def}
let sideChecks=0;
function checkPair(m,n,sign){if(m&n)throw Error('four-sets intersect');for(let f of [m,n]){let c=certFor(f),bit=c.newSite?2:1;for(let i of c.ids){if(!(sign(polys[i])&bit))throw Error('strict certificate not established');sideChecks++}}}
function tree(leaves,init,split,verify){let tab=new Map;for(let a of leaves){if(tab.has(a[0]))throw Error('duplicate');tab.set(a[0],a.slice(1))}
let ct=0;function go(path,l,u){if(tab.has(path)){verify(tab.get(path),l,u);ct++;return}if(path.length>80)throw Error('missing leaf');
let j=split(path.length),v=(l[j]+u[j])/2n;if(2n*v!==l[j]+u[j])throw Error('grid loss');let left=u.slice(),right=l.slice();left[j]=right[j]=v;go(path+'0',l,left);go(path+'1',right,u)}
go('',...init);if(ct!==leaves.length)throw Error('dangling leaf')}
let mids=0,deferred=0;tree(Z.middle,[[ -L*K,-L*K,-L*K],[L*K,L*K,L*K]],k=>k%3,(row,l,h)=>{
mids++;if(row.length===1){if(row[0]!=='near'||!l.every((x,j)=>x>=p[j]*K-K/Q&&h[j]<=p[j]*K+K/Q))throw Error('near redirect');deferred++;return}
function sign({d,b,a}){let min=b*K*K,max=min*(d?4n*d:1n);
for(let j=0;j<3;j++){let f=x=>a[j]*K*x-d*x*x,lo=f(l[j]),hi=f(h[j]);min+=lo<hi?lo:hi;
let greatest=d&&(2n*d*l[j]<=a[j]*K)&&(a[j]*K<=2n*d*h[j])?sqr(a[j]*K):(lo>hi?lo:hi)*(d?4n*d:1n);max+=greatest}return Number(min>=0n)+2*Number(max<=0n)}
checkPair(row[0],row[1],sign)
});
let ns=0,ch=new Set;
for(let g of Z.near.charts){if(![0,1,2].includes(g.axis)||![-1,1].includes(g.sign)||ch.has(g.axis+':'+g.sign))throw Error('chart identity');ch.add(g.axis+':'+g.sign);let den=1n<<20n;
tree(g.leaves,[[-den,-den,0n],[den,den,3n*den/Q]],k=>k%2,(row,l,h)=>{ns++;
function sign({at,grad,d}){if(at)return at>0n?1:2;
const A=[grad[(g.axis+1)%3],grad[(g.axis+2)%3],-d],init=den*BigInt(g.sign)*grad[g.axis];let low=init,high=init;
for(let j=0;j<3;j++){let p=A[j]*l[j],q=A[j]*h[j];low+=p<q?p:q;high+=p>q?p:q}return Number(low>=0n)+2*Number(high<=0n)}checkPair(row[0],row[1],sign)})}
if(ch.size!==6)throw Error('incomplete inversion cover');
if(Z.outer.boxRadius!==104)throw Error('wrong radius');let [u,v]=Z.outer.pair;if(u&v)throw Error('exterior overlap');let F=certFor(u),N=certFor(v);
if(F.newSite||F.ids.length||!N.newSite)throw Error('invalid outer masks');for(const i of N.ids){let {a,b,d}=polys[i],R=dot(a,a)+4n*d*b;if(d<=0n||R<=0n||a.some(x=>2n*d*L<=abs(x)||sqr(2n*d*L-abs(x))<=R))throw Error('outer boundary');}
return {independentlyConstructedFunctions:polys.length,verifiedMiddleLeaves:mids,redirected:deferred,verifiedInversionLeaves:ns,
checkedPolynomialIntervalSigns:sideChecks,distinctUsedQuartets:required.size,outerSphereChecks:N.ids.length};
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(audit(require('./cover.json')),null,2));