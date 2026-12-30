function valid(w){for(let k=1;k<w.length;k++)if(w[k]===w[k-1])return false;let A=[...new Set(w)];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let r=0,p='';for(let x of w)if((x===A[i]||x===A[j])&&x!==p){p=x;r++}if(r>4)return false}return true}
function test(w){
 let letters=[...new Set(w)], n=letters.length, defect=0, by=[0,0,0],edges=new Set(),repl=new Set();
 for(let i=1;i<w.length;i++)edges.add([w[i-1],w[i]].sort().join(''));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let A=letters[i],B=letters[j],occ=[];for(let k=0;k<w.length;k++)if(w[k]===A||w[k]===B){if(!occ.length||occ.at(-1).x!==w[k])occ.push({x:w[k],l:k,r:k});else occ.at(-1).r=k}
  let act=[];for(let k=1;k<occ.length;k++)if(occ[k-1].r+1===occ[k].l)act.push(k);
  if(!act.length||occ.length===4&&act.includes(2))continue;
  defect++;by[occ.length-2]++;
  let insert=(x,k)=>{if(!valid(w.slice(0,k)+x+w.slice(k)))throw Error(JSON.stringify({w,A,B,occ,act,x,k}));repl.add(x+':'+k)};
  if(occ.length===2){insert(A,occ[1].l+1)}
  else if(occ.length===3){
    if(act.includes(2))insert(B,occ[2].r+1);
    if(act.includes(1))insert(B,occ[0].l);
  }else{
    if(act.includes(1))insert(A,occ[1].r+1);
    if(act.includes(3))insert(B,occ[2].l);
  }
 }
 if((defect===0)!==(w.length===edges.size+2*n-1))throw Error('tight mismatch '+w);
 return {defect,by,insertions:repl.size}
}
for(let n=2;n<=5;n++){let count=0,strict=0,defect=0,by=[0,0,0],ins=0,tight=0,nonmaxTight=0,example=null;function rec(w){let A=[...new Set(w)];if(A.length===n){const z=test(w);count++;defect+=z.defect;for(let j=0;j<3;j++)by[j]+=z.by[j];ins+=z.insertions;if(!z.defect){tight++;let M=true;for(let i=0;i<=w.length&&M;i++)for(let c of A){if(c===w[i-1]||c===w[i])continue;if(valid(w.slice(0,i)+c+w.slice(i))){M=false;break}}if(!M){nonmaxTight++;example=example||w}else strict++}}for(let c of A.concat(A.length<n?[String.fromCharCode(65+A.length)]:[])){if(valid(w+c))rec(w+c)}}rec('');console.log(JSON.stringify({n,count,defect,by,ins,tight,maximal:strict,nonmaxTight,example}))}
