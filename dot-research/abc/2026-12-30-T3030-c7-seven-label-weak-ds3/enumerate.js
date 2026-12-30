const n=+process.argv[2]||7,P=[],touch=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){touch[i].push(P.length);touch[j].push(P.length);P.push([i,j])}
const R=new Uint8Array(P.length),last=new Int8Array(P.length).fill(-1),s=[],counts={};let words=0,maximalCount=0,visits=0;
const crypto=require('crypto'),H=crypto.createHash('sha256');
function ismax(){
 const L=s.length;
 if(L>=30){for(let i=0;i<=L;i++)for(let c=0;c<n;c++){if(s[i]===c||s[i-1]===c)continue;let good=true;for(let b=0;b<n;b++)if(b!==c){let p=-1,r=0;for(let j=0;j<=L;j++){let x=j===i?c:null;if(x!==null&&p!==x){r++;p=x}if(j<L&&(s[j]===b||s[j]===c)&&p!==s[j]){r++;p=s[j]}}if(r>4){good=false;break}}if(good)return false}return true}
 const F=new Int32Array(n),full=(1<<(L+1))-1;
 for(let i=0;i<L;i++)F[s[i]]|=(3<<i);
 for(let z=0;z<P.length;z++){if(R[z]<3)continue;const [a,b]=P[z];let prev=-1,v=-1;for(let i=0;i<L;i++)if(s[i]===a||s[i]===b){let w=s[i],c=a+b-w;
    if(prev<0){if(R[z]===4)F[c]|=(1<<(i+1))-1}
    else if(v===w)F[c]|=((1<<(i+1))-1)^((1<<(prev+1))-1);
    prev=i;v=w;
  }if(R[z]===4)F[a+b-v]|=full^((1<<(prev+1))-1)
 }
 for(let c=0;c<n;c++)if(F[c]!==full)return false;
 return true
}
function rec(k){visits++;if(k===n){words++;if(ismax()){maximalCount++;counts[s.length]=(counts[s.length]||0)+1;const w=s.map(x=>String.fromCharCode(65+x)).join('');H.update(w+'\n');if(process.argv.includes('--words'))console.log(w)}}
 for(let c=0;c<Math.min(k+1,n);c++){if(s.at(-1)===c)continue;let changes=[],bad=false;for(const z of touch[c])if(last[z]!==c){if(R[z]===4){bad=true;break}changes.push([z,last[z]])}if(bad)continue;
 for(const [z] of changes){R[z]++;last[z]=c}s.push(c);rec(Math.max(k,c+1));s.pop();for(const [z,v] of changes){R[z]--;last[z]=v}}
}
rec(0);(process.argv.includes('--words')?console.error:console.log)(JSON.stringify({n,words,maximalCount,visits,counts,orderedKeySHA256:H.digest('hex')}));
