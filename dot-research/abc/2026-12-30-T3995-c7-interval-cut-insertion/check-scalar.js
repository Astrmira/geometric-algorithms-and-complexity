
function canon(w){let m=new Map;return Array.from(w,c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join('')}
function interval(w,gain,emit=true){
 const a=Array.from(w,c=>c.charCodeAt(0)-65),L=a.length,n=new Set(w).size,next=Array.from({length:L+1},()=>new Int16Array(n).fill(L)),first=new Int16Array(n).fill(L),last=new Int16Array(n).fill(-1);
 for(let i=0;i<L;i++){first[a[i]]=Math.min(first[a[i]],i);last[a[i]]=i}
 for(let i=L-1;i>=0;i--){next[i].set(next[i+1]);next[i][a[i]]=i}
 const R=Array.from({length:L},()=>new Int16Array(L+1));
 for(let k=1;k<L;k++){let v=L;for(let i=k-1;i>=0;i--){v=Math.min(v,next[k][a[i]]);R[i][k]=v}}
 let count=0,intervals=0,words=new Set(),hist={},newc=String.fromCharCode(65+n);
 const choose=(c,k)=>{if(k<0||c<k)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(c-j+1)/j;return Math.round(v)};
 function make(s,f,cuts){let slots=[s,...cuts.map(k=>2*k),f],w1='',si=0;for(let i=0;i<L;i++){if(si<slots.length&&slots[si]===2*i){w1+=newc;si++}w1+=w[i];if(si<slots.length&&slots[si]===2*i+1){w1+=newc+w[i];si++}}if(si<slots.length&&slots[si]===2*L){w1+=newc;si++}if(si!==slots.length||w1.length!==L+gain)throw Error('bad insertion');words.add(canon(w1))}
 for(let i=0;i<L;i++){
  let Max=[-1,-1],active=0,expire=new Int32Array(L+2);
  for(let j=i+1;j<=L;j++){
   for(let l=0;l<2;l++)if(first[a[j-1]]<i+l)Max[l]=Math.max(Max[l],last[a[j-1]]);active-=expire[j];let k=j-1;if(k>i&&R[i][k]>=j){active++;expire[R[i][k]+1]++}
   for(let l=0;l<2;l++)for(let r=0;r<2;r++){
    let m=gain-l-r;if(m<2)continue;let kk=m-2;
    if(active<kk||Max[l]>=j-r)continue;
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
const D=JSON.parse(require('fs').readFileSync(process.argv[2]||'data.json','utf8'));
let checked=0;
function gen(w,n,maxL){
 if(w.length>=2&&new Set(w).size>=2){
  for(let g of [3,4,5,6]){let a=interval(w,g),b=brute(w,g);if(a.count!==b.count||a.words.join('|')!==b.words.join('|'))throw Error(JSON.stringify({w,g,a,b}));checked++}
 }
 if(w.length===maxL)return;
 const m=new Set(w).size;for(let i=0;i<=Math.min(m,n-1);i++){let c=String.fromCharCode(65+i),x=w+c;if(valid(x))gen(x,n,maxL)}
}
gen('A',3,7);
for(let g of [5,6]){let r=interval(D.word,g);console.log(JSON.stringify({small_controls:checked,gain:g,count:r.count,unique:r.words.length,intervals:r.intervals,hist:r.hist}));if(g===5&&r.count!==462||g===6&&r.count!==0)throw Error('parent count')}
