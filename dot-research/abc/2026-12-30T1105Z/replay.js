const W="ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZKJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSPMIYIYMYPYSYUYVYWYXY";
function search(w,target) {
 const n=w.length,L=2*n+1,D=new Map([...new Set(w)].map((x,i)=>[x,1<<i]));
 const I=Array.from({length:n+1},()=>new Int32Array(n+1));
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)I[i][j+1]=I[i][j]|D.get(w[j]);
 const pre=Array.from({length:L},(_,i)=>I[0][(i+1)>>1]),suf=Array.from({length:L},(_,i)=>I[i>>1][n]);
 const G=Array.from({length:L},(_,i)=>Int32Array.from({length:L},(_,j)=>j>i?I[i>>1][(j+1)>>1]:0));
 let out=[],visits=0,stack=[],first=0;
 function dfs(a,u,total){
  visits++;
  if(total>=target&&!(u&pre[first]&suf[a]))out.push(stack.slice());
  let g=G[a];for(let b=a+1;b<L;b++)if(!(g[b]&u)){stack.push(b);dfs(b,u|g[b],total+1+(b&1));stack.pop();}
 }
 for(first=0;first<L;first++){stack=[first];dfs(first,0,1+(first&1));}
 return{out,visits};
}
function make(w,s,X){let S=new Set(s),q="";for(let i=0;i<w.length;i++){if(S.has(2*i))q+=X;q+=w[i];if(S.has(2*i+1))q+=X+w[i];}if(S.has(2*w.length))q+=X;return q;}
function ds(w){const z=[...new Set(w)];for(let a of z)for(let b of z)if(a<b){let prev="",n=0;for(let c of w)if((c==a||c==b)&&c!=prev){prev=c;n++;}if(n>4)return false;}return true;}

const a=search(W,5),hist={},hist2={},records=[],seen=new Map();
let secondVisits=0,intermediates=0,orders=[];
function deleteLabel(w,c){let q="";for(let x of w)if(x!=c&&q[q.length-1]!=x)q+=x;return q;}
function canonical(w){let q=w.replaceAll("[","@").replaceAll("\\","[");q=q.replaceAll("@","\\");return w<q?w:q;}
for(let x of a.out){
 let v=make(W,x,"[");if(!ds(v))throw 1;
 let g=v.length-W.length;hist[g]=(hist[g]||0)+1;
 const b=search(v,144-v.length);secondVisits+=b.visits;
 for(let y of b.out){
  let q=make(v,y,"\\");
  if(!ds(q)||deleteLabel(q,"\\")!=v||deleteLabel(v,"[")!=W)throw 2;
  if(deleteLabel(deleteLabel(q,"["),"\\")!=W)throw 3;
  let L=q.length;hist2[L]=(hist2[L]||0)+1;orders.push({x,y,L});
  if(!seen.has(canonical(q))){seen.set(canonical(q),1);records.push({x,y,L,v,q});}
 }
 if(++intermediates%50==0)console.log("progress",intermediates,secondVisits,records.length,JSON.stringify(hist2));
}
console.log(JSON.stringify({firstVisits:a.visits,hist,intermediates,secondVisits,hist2,orders,unique:records.length,records}));
