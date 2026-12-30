
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))yield [a[i],...p]}
function valid(w){let A=[...new Set(w)];for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let n=0,p='';for(let c of w)if((c===A[i]||c===A[j])&&c!==p){p=c;n++}if(n>4)return false}return true}
function weights(w,A){let idx=new Map(A.map((x,i)=>[x,i])),C=Array.from({length:A.length},()=>new Uint16Array(A.length));for(let i=1;i<w.length;i++){let a=idx.get(w[i-1]),b=idx.get(w[i]);C[a][b]++;C[b][a]++}return C}
function objective(C,c,R,wheel){let S=0;for(let i of R)S+=C[c][i];for(let i=1;i<R.length;i++)S+=C[R[i-1]][R[i]];if(wheel)S+=C[R.at(-1)][R[0]];return S}
function fanWord(d){let V=Array.from({length:d},(_,i)=>String.fromCharCode(65+i)),c=String.fromCharCode(65+d);return V.join('')+V.slice(0,-1).reverse().join('')+c+V.map(v=>v+c).join('')}
function wheelWord(d){let V=Array.from({length:d},(_,i)=>String.fromCharCode(65+i)),c=String.fromCharCode(65+d),L=V.slice(0,2),R=V.slice(2),left=L.join('')+L.slice(0,-1).reverse().join(''),right=R.join('')+R.slice(0,-1).reverse().join('');
let group=[(V[0]+V[d-1]).repeat(2),...V.slice(3,d-1).reverse(),(V[1]+V[2]).repeat(2)];
return left+c+group.join(c)+c+right}
let checks=0,words=0,missingchecks=0,maxfan={},maxwheel={};
function test(w,A){let n=A.length,d=n-1,C=weights(w,A);if(d<1)return;for(let c=0;c<n;c++)for(let R of perms([...Array(n).keys()].filter(x=>x!==c))){let f=objective(C,c,R,false);if(f>4*d-1)throw Error(JSON.stringify({w,A,c,R,f}));maxfan[d]=Math.max(maxfan[d]||0,f);checks++;if(d>=3){let q=objective(C,c,R,true);if(q>(d===3?11:4*d))throw Error(JSON.stringify({w,A,c,R,q}));maxwheel[d]=Math.max(maxwheel[d]||0,q);checks++}}}
function rec(w,n,L){if(w.length){words++;let A=[...new Set(w)];test(w,A);if(A.length<4){test(w,A.concat(String.fromCharCode(65+A.length)));missingchecks++}}
if(w.length===L)return;let A=[...new Set(w)];for(let c of A.concat(A.length<n?[String.fromCharCode(65+A.length)]:[])){let q=w+c;if(valid(q))rec(q,n,L)}}
rec('',5,12);
let sharpFan=0,sharpWheel=0,pairControls=0;
for(let d=1;d<=50;d++){let w=fanWord(d),A=Array.from({length:d+1},(_,i)=>String.fromCharCode(65+i)),C=weights(w,A),q=objective(C,d,[...Array(d).keys()],false);if(!valid(w)||q!==4*d-1||w.length!==4*d)throw Error('fan sharp '+d);sharpFan++;pairControls+=d*(d+1)/2;
if(d>=4){w=wheelWord(d);C=weights(w,A);q=objective(C,d,[...Array(d).keys()],true);if(!valid(w)||q!==4*d||w.length!==4*d+1)throw Error('wheel sharp '+d);sharpWheel++;pairControls+=d*(d+1)/2}}
console.log(JSON.stringify({words,checks,missingchecks,maxfan,maxwheel,sharpFan,sharpWheel,pairControls,match:true}))
