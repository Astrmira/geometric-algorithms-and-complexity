function loss(w,S){let z=-1,L=0;for(let x of w)if(!S.includes(x)&&x!==z){z=x;L++;}return w.length-L;}
function run(n,maxLen){let words=0,patterns=0,rev=0,big=0,small=0,neither=0,both=0,rank=0,high=0,max=0,maxWr=0;const U=[0,1,4,8,12,17,22,27,32];let w=[];
 function check(used){if(!w.length)return;words++;let cnt=Array(used).fill(0);w.forEach(x=>cnt[x]++);
  function one(i,flip){let a,b,z;if(!flip){a=w[i];z=w[i+1];b=w[i+3];if(w[i+2]!==a||w[i+4]!==a||w[i+5]!==b||w[i+6]!==z)return;}else{z=w[i];a=w[i+1];b=w[i+2];if(w[i+3]!==a||w[i+4]!==b||w[i+5]!==z||w[i+6]!==b)return;}
   if(new Set([a,b,z]).size!==3||Math.min(cnt[a],cnt[b],cnt[z])<3)return;
   patterns++;rev+=flip?1:0;let S=[a,b,z],blocks=[];for(let k=0;k<w.length;k++)if(S.includes(w[k])){let l=k;while(k+1<w.length&&S.includes(w[k+1]))k++;blocks.push([l,k]);}
   let main=blocks.filter(([l,r])=>l===i&&r===i+6);if(main.length!==1)throw Error('main '+w);
   let others=blocks.filter(([l,r])=>r>l&&l!==i);if(others.length>1)throw Error('other count');
   for(let [l,r] of others)if(r!==l+1||(!flip&&(l<=i+6||w[l]!==z||w[r]!==b))||(flip&&(r>=i||w[l]!==a||w[r]!==z)))throw Error('other pattern');
   let W=(l,r)=>l>0&&r+1<w.length&&w[l-1]===w[r+1]?1:0;
   let M=W(i,i+6),J=others.length?W(...others[0]):0;big+=M;small+=J;neither+=!M&&!J?1:0;both+=M&&J?1:0;
   if(loss(w,S)!==S.reduce((s,x)=>s+loss(w,[x]),0)-3+M+J)throw Error('identity');
   if(Math.min(cnt[a],cnt[b],cnt[z])>=4){high++;if(M){let q=w[i-1];if(!flip&&!(a<q&&q<z&&z<b)||flip&&!(a<z&&z<q&&q<b))throw Error('rank');rank++;}}
   if(w.length===U[used]){max++;if(J)throw Error('max small wrapper');maxWr+=M;}
  }
  for(let i=0;i+6<w.length;i++){one(i,false);one(i,true);}
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,patterns,rev,big,small,neither,both,rank,high,max,maxWr};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,15)],null,2));