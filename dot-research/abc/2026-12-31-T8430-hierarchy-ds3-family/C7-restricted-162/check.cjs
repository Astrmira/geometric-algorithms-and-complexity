
function canon(w){let m=new Map;return Array.from(w,c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join('')}
function interval(w,gain,emit=true){
 const a=Array.from(w,c=>c.charCodeAt(0)-65),L=a.length,n=new Set(w).size,pre=new Uint32Array(L+1),suf=new Uint32Array(L+1),next=Array.from({length:L+1},()=>new Int16Array(n).fill(L));
 for(let i=0;i<L;i++)pre[i+1]=pre[i]|(1<<a[i]);
 for(let i=L-1;i>=0;i--){suf[i]=suf[i+1]|(1<<a[i]);next[i].set(next[i+1]);next[i][a[i]]=i}
 const R=Array.from({length:L},()=>new Int16Array(L+1));
 for(let k=1;k<L;k++){let v=L;for(let i=k-1;i>=0;i--){v=Math.min(v,next[k][a[i]]);R[i][k]=v}}
 let count=0,intervals=0,words=new Set(),hist={},newc=String.fromCharCode(65+n);
 const choose=(c,k)=>{if(k<0||c<k)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(c-j+1)/j;return Math.round(v)};
 function make(s,f,cuts){let slots=[s,...cuts.map(k=>2*k),f],w1='',si=0;for(let i=0;i<L;i++){if(si<slots.length&&slots[si]===2*i){w1+=newc;si++}w1+=w[i];if(si<slots.length&&slots[si]===2*i+1){w1+=newc+w[i];si++}}if(si<slots.length&&slots[si]===2*L){w1+=newc;si++}if(si!==slots.length||w1.length!==L+gain)throw Error('bad insertion');words.add(canon(w1))}
 for(let i=0;i<L;i++){
  let span=0,active=0,expire=new Int32Array(L+2);
  for(let j=i+1;j<=L;j++){
   span|=1<<a[j-1];active-=expire[j];let k=j-1;if(k>i&&R[i][k]>=j){active++;expire[R[i][k]+1]++}
   for(let l=0;l<2;l++)for(let r=0;r<2;r++){
    let m=gain-l-r;if(m<2)continue;let kk=m-2;
    if(active<kk||((pre[i+l]&suf[j-r])&span))continue;
    let v=choose(active,kk);count+=v;intervals++;let h=m+'+'+(l+r);hist[h]=(hist[h]||0)+v;
    if(emit){let cuts=[];for(let z=i+1;z<j;z++)if(R[i][z]>=j)cuts.push(z);if(cuts.length!==active)throw Error('bad cut count');let rec=(p,k,Z)=>{if(!k){make(2*i+l,2*j-r,Z);return}for(let z=p;z<=cuts.length-k;z++)rec(z+1,k-1,Z.concat(cuts[z]))};rec(0,kk,[])}
   }
  }
 }
 return {gain,count,intervals,hist,words:emit?Array.from(words).sort():[]}
}
function valid(w){for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;let A=Array.from(new Set(w));for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let p=Array.from(w).filter(c=>c===A[i]||c===A[j]).filter((c,k,a)=>!k||c!==a[k-1]);if(p.length>4)return false}return true}
function brute(w,g){
 const L=w.length,z=String.fromCharCode(65+new Set(w).size),S=[];
 for(let p=0;p<=2*L;p++)S.push(p);
 let count=0,words=new Set(),sl=[];
 function rec(p,remaining){if(!remaining){let out='',j=0;for(let i=0;i<L;i++){if(sl[j]===2*i){out+=z;j++}out+=w[i];if(sl[j]===2*i+1){out+=z+w[i];j++}}if(sl[j]===2*L)out+=z;if(valid(out)){count++;words.add(canon(out))}return;}
 for(let k=p;k<S.length;k++){let a=1+(k%2);if(a>remaining)continue;sl.push(k);rec(k+1,remaining-a);sl.pop()}}
 rec(0,g);return {count,words:Array.from(words).sort()}
}


const D=JSON.parse(require("fs").readFileSync(process.argv[2]||"data.json","utf8"));
let P=new Set(),C=new Set(),C7=new Set(),r30=0,r31=0,g7=0,a30=0,a31=0,pairs=0;
for(let w of D.words150){if(w.length!==150||new Set(w).size!==29||!valid(w))throw Error("parent");let z=interval(w,6);r30+=z.count;if(z.count)a30++;for(let v of z.words)P.add(v)}
for(let w of P){if(w.length!==156||new Set(w).size!==30||!valid(w))throw Error("30 verification");let z=interval(w,6),g=interval(w,7);r31+=z.count;g7+=g.count;if(z.count)a31++;for(let v of z.words)C.add(v);for(let v of g.words)C7.add(v)}
for(let w of C){if(w.length!==162||new Set(w).size!==31||!valid(w))throw Error("31 verification");pairs+=465}
if(P.size!==118||C.size!==88||r30!==236||r31!==232||g7!==0||a30!==104||a31!==92)throw Error("inventory");
if([...C].sort().join("|")!==D.words162.slice().sort().join("|"))throw Error("explicit inventory");
console.log(JSON.stringify({input29:D.words150.length,active29:a30,raw30:r30,distinct30:P.size,active30:a31,raw31:r31,distinct31:C.size,gain7:g7,pairChecks:pairs}));