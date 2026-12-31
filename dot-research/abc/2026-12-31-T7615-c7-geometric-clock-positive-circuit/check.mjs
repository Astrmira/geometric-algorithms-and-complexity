function matrix(w,t){let n=Math.max(...w)+1;return t.map((s,i)=>{let row=Array(4*(n-1)).fill(0n);for(let j=0,v=1n;j<4;j++,v*=s){if(w[i])row[4*(w[i]-1)+j]=v;if(w[i+1])row[4*(w[i+1]-1)+j]=-v;}return row;});}
function bareiss(L){let m=L.map(a=>a.slice()),n=m.length,p=1n,sign=1n;for(let j=0;j<n-1;j++){let k=j;while(k<n&&!m[k][j])k++;if(k===n)return 0n;if(k!==j){[m[k],m[j]]=[m[j],m[k]];sign=-sign}
 let q=m[j][j];for(let i=j+1;i<n;i++){for(let h=j+1;h<n;h++)m[i][h]=(m[i][h]*q-m[i][j]*m[j][h])/p;m[i][j]=0n;}p=q;}return sign*m[n-1][n-1];}

function rows(W,T){let n=Math.max(...W)+1;return W.flatMap((a,i)=>Array.from({length:n},(_,j)=>j).filter(b=>b!==a).map(b=>{let r=Array(4*(n-1)).fill(0n),v=1n;for(let k=0;k<4;k++){if(a)r[4*(a-1)+k]=v;if(b)r[4*(b-1)+k]=-v;v*=T[i]}return r}))}

const W=[..."01020303214142434"].map(Number),sel=[49,67,33,17,12,47,4,0,18,50,26,8,55,41,34,20,63];let B=1n<<52n,P=rows(W,W.map((_,i)=>B**BigInt(i))),S=sel.map(i=>P[i]);
let ps=S.map((_,j)=>{let v=(j%2?-1n:1n)*bareiss(S.filter((_,i)=>i!==j)),p=[];while(v){let k=v%B;if(k>B/2n)k-=B;if(k<-(B/2n))k+=B;p.push(k);v=(v-k)/B;}return p});
function shift(a,base){let q=[];for(let k of a.slice().reverse()){let p=Array(q.length+1).fill(0n);q.forEach((v,j)=>{p[j]+=base*v;p[j+1]+=v});p[0]+=k;q=p}return q;}

let asserts=0;function ok(a,s){asserts++;if(!a)throw Error(s)}
function evalq(p,a,b=1n){let v=0n,d=1n;for(let j=p.length-1;j>=0;j--){v=v*a+p[j]*d;d*=b}return v}
let nums=[],positiveShift=0;
for(let [i,p] of ps.entries()){
 ok(p.length<=385&&p.every(x=>x>=-20922789888000n&&x<=20922789888000n),"integer encoding coefficient bound");
 // x=10 R-23; the following polynomial is 10^deg p * p((23+x)/10).
 let q=shift(p.map((c,j)=>c*10n**BigInt(p.length-1-j)),23n);ok(q.every(c=>c>0n),"not positive at R>=23/10");positiveShift+=q.length;
 let r=shift(p,2n),signs=r.map(v=>v>0n?1:v<0n?-1:0).filter(v=>v),changes=signs.slice(1).filter((v,i)=>v!==signs[i]).length;
 if([6,7,11].includes(i)){ok(changes===1&&r[0]<0n&&r.at(-1)>0n,"unique crossing missing");}else ok(r.every(v=>v>0n),"uniform easy cofactor");
 nums.push({index:i,degree:p.length-1,nonzero_terms:p.filter(x=>x).length,sign_at_9_over_4:Math.sign(Number(evalq(p,9n,4n)>0n?1:-1)),sign_at_229_over_100:evalq(p,229n,100n)>0n?1:-1});
}
for(let i of [6,7])ok(evalq(ps[i],9n,4n)>0n,"early critical root");
ok(evalq(ps[11],229n,100n)<0n&&evalq(ps[11],23n,10n)>0n,"critical root isolation");
for(let R of [2n,3n,8n,10n]){
 let TT=W.map((_,i)=>R**BigInt(i)),A=rows(W,TT),SS=sel.map(s=>A[s]),y=ps.map(p=>evalq(p,R));
 for(let j=0;j<17;j++)ok(y[j]===(j%2?-1n:1n)*bareiss(SS.filter((_,i)=>i!==j)),"cofactor readback");
 for(let j=0;j<16;j++)ok(y.reduce((a,b,i)=>a+b*SS[i][j],0n)===0n,"oriented circuit relation");
}
const good=["-10281982225514762213292534398976","10411980797546512139119553937408","-2173395159931527375902824464384","21666428671958320971169923072","-223571612848026674705339380662272","45328924186712611688540297756672","-2314810545285032288869597315072","21698875804288411745655980032","-721498640756557963681235302612992","78440070826679507169251212394496","-2439406138182009096329502916608","21709899595960048463003910144","-174455887668562198347223113893150720","485265389482095979045271512285184","-2457745972759082652530636786176","21710085335462226946588104397"].map(BigInt),A2=rows(W,W.map((_,s)=>2n**BigInt(s))),margins=A2.map(r=>r.reduce((s,a,i)=>s+a*good[i],0n));
ok(margins.every(v=>v>0n),"R=2 positive control");
let allSigns=true; // Verify DS3 as an independent necessary check.
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let runs=0,old=-1;for(let a of W)if(a===i||a===j){if(a!==old)runs++;old=a}ok(runs<=4,"not order three")}
console.log(JSON.stringify({word:W.join(""),strict_inequality_ids:sel,cofactor_degrees:nums.map(u=>u.degree),cofactor_nonzero_counts:nums.map(u=>u.nonzero_terms),shifted_positive_coefficients:positiveShift,unique_last_critical_cofactor:11,critical_root_interval:["229/100","23/10"]}));
console.log(JSON.stringify({R2_integer_bank:good.map(String),min_strict_margin:String(margins.reduce((a,b)=>a<b?a:b)),strict_comparisons:margins.length,exact_assertions:asserts}));
