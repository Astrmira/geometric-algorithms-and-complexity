const N=4,wires=8,bit=(i,j)=>1<<(4*i+j);
function* perms(a,p=[]){if(!a.length){yield p;return}for(let i=0;i<a.length;i++)yield*perms(a.filter((_,j)=>j!==i),[...p,a[i]])}
let all=0,candidates=0,success=0,failPatterns=[],profile={},stateCount=0;
const memo=new Map;
function sweep(mask,order){
 let key0=mask+"|"+order.join("");if(memo.has(key0))return memo.get(key0);
 let seen=new Set;
 function go(mask,O){
  stateCount++;if(!mask)return true;
  let active=w=>w<4?!!(mask&(15<<(4*w))):!!(mask&(0x1111<<(w-4)));
  O=O.filter(active);let key=mask+"|"+O.join("");if(seen.has(key))return false;seen.add(key);
  for(let k=0;k+1<O.length;k++){let a=O[k],b=O[k+1];if((a<4)===(b<4))continue;let i=a<4?a:b,j=a<4?b-4:a-4,bb=bit(i,j);if(!(mask&bb))continue;let V=O.slice();[V[k],V[k+1]]=[V[k+1],V[k]];if(go(mask^bb,V))return true}
  return false
 }
 let r=go(mask,order);memo.set(key0,r);return r
}
for(let p of perms([0,1,2,3,4,5,6,7])){all++;let rank=Array(8);p.forEach((v,i)=>rank[v]=i);let pos=0,neg=0,up=[],down=[];
 for(let i=0;i<4;i++){let E=rank[i]<rank[i+4]?[i,i+4]:[i+4,i];up.push(...E);down.push(...E.slice().reverse());for(let j=0;j<4;j++)if(i!==j){if((j-i)*(rank[i]-rank[j+4])>0)pos|=bit(i,j);else neg|=bit(i,j)}}
 let sr=0,sc=0;for(let i=0;i<4;i++){if((pos&(15<<(4*i)))&&(neg&(15<<(4*i))))sr|=1<<i;if((pos&(0x1111<<i))&&(neg&(0x1111<<i)))sc|=1<<i}
 if((sr&6)&&(sc&6))continue;candidates++;
 if(sweep(pos,up)&&sweep(neg,down)){success++;if(failPatterns.length<10)failPatterns.push({p,sr,sc,pos,neg})}
}
console.log(JSON.stringify({all,candidates,success,failPatterns,stateCount,memo:memo.size},null,2));
