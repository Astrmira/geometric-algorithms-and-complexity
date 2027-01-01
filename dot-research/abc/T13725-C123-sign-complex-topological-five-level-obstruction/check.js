// 266 direct XOR boundary and cup-product certificate verification.
// No Gaussian-elimination solver is needed to validate these cycles.
const cases=[{"n":6,"S":[4,43,50,0,59,61,60,15,31],"critical":false,"k":5,"faces":[[63,0],[63,26],[63,62],[63,2],[63,36],[63,60],[95,64],[95,30],[95,66],[95,28],[159,26],[159,134],[159,24],[159,132],[287,262],[287,24],[111,64],[111,46],[111,66],[111,44],[175,8],[175,10],[175,166],[175,164],[303,8],[303,294],[119,64],[119,54],[119,66],[119,52],[183,18],[183,16],[183,164],[183,166],[311,16],[311,294],[187,128],[187,144],[187,18],[187,32],[187,168],[187,130],[187,16],[187,56],[187,154],[187,40],[187,146],[187,42],[187,58],[187,170],[219,18],[219,16],[219,202],[219,200],[347,18],[347,16],[347,322],[347,24],[347,320],[347,330],[347,328],[347,26],[411,256],[411,264],[411,144],[411,146],[411,266],[411,154],[235,34],[235,32],[235,202],[235,200],[363,34],[363,40],[363,32],[363,322],[363,330],[363,320],[363,328],[363,42],[427,256],[427,264],[427,136],[427,266],[427,168],[427,258],[427,160],[427,162],[427,290],[427,170],[243,50],[243,192],[243,48],[243,194],[435,144],[435,290],[317,292],[317,24],[441,288],[441,152]]},{"n":5,"S":[12,29,4,27,8,25],"critical":true,"k":4,"faces":[[31,0],[31,2],[31,30],[31,12],[31,28],[31,6],[31,24],[31,18],[47,32],[47,8],[47,14],[47,38],[55,0],[55,2],[55,54],[55,52],[55,36],[55,6],[55,48],[55,18],[59,32],[59,8],[59,26],[59,50],[61,12],[61,36],[61,48],[61,24]]}];
let assertions=0,simplexChecks=0,boundaryToggles=0,apSigns=0,padSigns=0,prefixSimpleSigns=0,seed=183749;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const bin=(x,n)=>n?x.toString(2).padStart(n,"0"):"",rev=s=>s.split("").reverse().join("");
const repeat=(s,d)=>s.split("").map(c=>c.repeat(d)).join(""),bits=n=>Array.from({length:n},()=>String(rnd(2))).join("");
function fd(w,x){for(let i=0;i<w.length;i++)if(w[i]!==x[i])return i+1;return 0}
function mask(S,x,y,L){
 let m=0;for(let k=0;k<S.length;k++){let w=S[k],i=fd(w,x),j=fd(rev(w),y);if(i&&j&&i+j===L&&w[i-1]===w[w.length-j])m|=1<<k;}return m
}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
const norm=(p,L)=>{p&=L;return p&(L&-L)?p^L:p};
function comb(m,k){let out=[];function go(a,s){if(pc(a)===k){out.push(a);return}for(let i=s;i<m;i++)go(a|(1<<i),i+1)}go(0,0);return out}
function projectiveCount(M,L){return new Set(M.map(p=>norm(p,L))).size}
function ordinaryCount(M,L){return new Set(M.map(p=>p&L)).size}
let stats=[];
for(const C of cases){
 const S=C.S.map(x=>bin(x,C.n)),Q=new Map;
 for(let L=C.critical?C.n:2;L<=C.n;L++)for(let x=0;x<(1<<L);x++)for(let y=0;y<(1<<L);y++){
   const a=bin(x,L)+"0".repeat(C.n-L),b=bin(y,L)+"0".repeat(C.n-L),p=mask(S,a,b,L);
   if(!Q.has(p))Q.set(p,{a,b,L,p});
 }
 const M=Array.from(Q.keys()),R=[],boundary=new Set,faceSet=new Set;
 let alt=0;
 for(const [L,p] of C.faces){
    ok(pc(L)===C.k+1&&norm(p,L)===p,"canonical simplex");
    let key=L+":"+p;ok(!faceSet.has(key),"distinct listed face");faceSet.add(key);
    const row=Array.from(Q.values()).find(q=>norm(q.p,L)===p);ok(!!row,"actual query supports face");R.push(row);simplexChecks++;
    const inds=[];for(let i=0;i<S.length;i++)if(L&(1<<i))inds.push(i);
    if(inds.every((i,j)=>j===0||((p>>>i)&1)!==((p>>>inds[j-1])&1)))alt++;
    for(const i of inds){const l=L^(1<<i),f=l+":"+norm(p,l);if(boundary.has(f))boundary.delete(f);else boundary.add(f);boundaryToggles++;}
 }
 ok(boundary.size===0,"exact mod2 cycle");ok(alt%2===1,"nonzero cup pairing");
 const local=comb(S.length,C.k+1).map(L=>projectiveCount(M,L)),maxProj=Math.max(...local);
 ok(maxProj<2**C.k,"no local projective shattering at certified rank");
 const maxOrd4=Math.max(...comb(S.length,4).map(L=>ordinaryCount(M,L)));
 const maxOrd3=Math.max(...comb(S.length,3).map(L=>ordinaryCount(M,L)));
 if(!C.critical){ok(maxOrd4<16&&maxOrd3===8,"restricted VC exactly three")}
 stats.push({n:C.n,labels:S.length,rows:M.length,faces:C.faces.length,alt,maxProj,maxOrd4,maxOrd3});
 // Critical or full-table leading-zero padding of all actual supporting rows.
 for(let t=0;t<=12;t++){let prefix=bits(t),stock=S.map(w=>prefix+w);for(const q of R){
   ok(mask(stock,prefix+q.a,q.b+bits(t),q.L+t)===q.p,"all supporting rows preserve common padding");padSigns+=S.length;
 }}
 if(!C.critical){
    for(let d=1;d<=4;d++)for(let p=0;p<=3;p++)for(let q=0;q<=3;q++)for(let g=0;g<=3;g++){
       const n=p+q+12*d+g,A=bits(p),B=bits(q),G=bits(g),stock=S.map(w=>A+repeat(w,d)+G+repeat(w,d)+B);
       for(const t of R){let x=A+repeat(t.a,d)+bits(n-p-6*d),y=rev(B)+repeat(t.b,d)+bits(n-q-6*d),L=p+q+d*(t.L-2)+2;
           ok(mask(stock,x,y,L)===t.p,"five-term AP supports entire cycle");apSigns+=S.length;}
    }
 }
}
const S5=[3,6,12,24,27].map(x=>bin(x,5));
const W=[[0,16,0],[0,8,1],[2,4,2],[0,4,3],[4,2,4],[14,28,5],[2,2,6],[0,2,7],[8,0,8],[26,26,9],[28,14,10],[14,24,20],[4,0,12],[24,14,18],[2,0,14],[0,0,15]];
for(let i=0;i<W.length;i++){let [x,y,p]=W[i];ok(mask(S5,bin(x,5),bin(y,5),5)===p,"critical simple projective witness");ok((p&16?31^p:p)===i,"critical simple class");prefixSimpleSigns+=5;}
console.log(JSON.stringify({scope:"266 direct digital sign-complex cycles, no solver or asymptotic inference",stats,simplexChecks,boundaryToggles,apSigns,padSigns,prefixSimpleSigns,assertions}));
