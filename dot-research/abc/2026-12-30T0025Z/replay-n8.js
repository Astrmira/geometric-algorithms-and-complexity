
function search(n,m,Lmax,config={}){
 const full=(1<<n)-1, W=[], memo=new Map(), groups=new Map(), cache=new Map();
 let visits=0,pruned=0,words=0,markRecords=0,cyclePrunes=0,rankCodes=0,cacheHits=0,found=null,prefixCount=0,selectedPrefixes=0;
 function standard(a){let b=a.slice().sort((x,y)=>x-y);return a.map(x=>b.indexOf(x))}
 function move(a,i){let x=a[i];return a.slice(0,i).concat(a.slice(i+1).filter(y=>y>x),[x])}
 function maxmore(sv,u){let a=standard(sv),key=u+":"+a.join(',');if(memo.has(key))return memo.get(key);let best=0;if(u)best=1+maxmore(a.concat(a.length),u-1);for(let i=0;i<a.length-1;i++)best=Math.max(best,1+maxmore(move(a,i),u));memo.set(key,best);return best}
 function addEdge(R,x,y){
    if(x===y||(R[y]>>x&1))return null;
    if(R[x]>>y&1)return R;
    let T=R.slice(),d=R[y]|(1<<y);
    for(let j=0;j<n;j++)if(j===x||(R[j]>>x&1))T[j]|=d;
    return T;
 }
 function codes(R,owners){
    let key=R.join(',')+':'+owners.join(',');let old=cache.get(key);if(old){cacheHits++;return old}
    let pred=new Int16Array(n),mp=new Int8Array(n);mp.fill(-1);
    owners.forEach((a,i)=>mp[a]=i);
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(R[a]>>b&1)pred[b]|=1<<a;
    let ans=new Set(),seen=new Set(),markMask=owners.reduce((m,a)=>m|(1<<a),0);
    function dfs(done,pos,code){
       if((done&markMask)===markMask){ans.add(code);return}
       let key=done+':'+code;if(seen.has(key))return;seen.add(key);
       for(let a=0;a<n;a++)if(!(done>>a&1)&&!(pred[a]&~done)){
          let j=mp[a];if(j>=0&&(pos===0||pos===n-1))continue;
          dfs(done|(1<<a),pos+1,j>=0?code+pos*16**j:code)
       }
    }
    dfs(0,0,0);cache.set(key,ans);return ans;
 }
 function emit(side,R,marks,owners,pat){
    markRecords++;let pattern=pat.join(',');
    let g=groups.get(pattern);if(!g){g=[new Map(),new Map()];groups.set(pattern,g)}
    let rec=null;
    for(let c of codes(R,owners)){
       rankCodes++;
       if(g[side].has(c))continue;
       if(!rec)rec={w:W.map(a=>String.fromCharCode(65+a)).join(''),marks:marks.slice(),owners:owners.slice(),pattern};
       g[side].set(c,rec);
       if(g[1-side].has(c)){found={code:c,old:side===0?rec:g[0].get(c),new:side===1?rec:g[1].get(c)};return true}
    }
    return false;
 }
 function marks(side,pos,R,M,owners,pat,mp){
    if(found)return;
    if(M.length===m){emit(side,R,M,owners,pat);return}
    for(let i=pos;i<W.length-1;i++){
       if(W.length-1-i<2*(m-M.length)-1)break;
       let a=W[i],b=side===0?W[i+1]:W[i-1],T=addEdge(R,side===0?a:b,side===0?b:a);if(!T){cyclePrunes++;continue}
       let j=mp[a],fresh=j<0;if(fresh&&owners.length>=n-2)continue;
       if(fresh){j=owners.length;mp[a]=j;owners.push(a)}
       M.push(i);pat.push(j);marks(side,i+2,T,M,owners,pat,mp);pat.pop();M.pop();
       if(fresh){owners.pop();mp[a]=-1}if(found)return;
    }
 }
 function dfs(sv,used){
    if(found)return;visits++;if(W.length+maxmore(sv,n-used)<2*m+1){pruned++;return}
    if(W.length>=2*m+1){
       words++;
       for(let side=0;side<2;side++){let mp=new Int8Array(n);mp.fill(-1);marks(side,1,new Int16Array(n),[],[],[],mp);if(found)return;}
    }
    if(W.length>=Lmax)return
    for(let i=0;i<sv.length-1;i++){W.push(sv[i]);dfs(move(sv,i),used);W.pop();if(found)return}
    if(used<n){W.push(used);dfs(sv.concat(used),used+1);W.pop()}
 }
 if(maxmore([],n)!==Lmax)throw Error('lambda mismatch');

 if(config.shards>1){
    const depth=config.depth||6;
    function prefixes(sv,used){
       if(found)return;
       if(W.length===depth){let p=prefixCount++;if(p%config.shards===config.shard){selectedPrefixes++;dfs(sv,used)}return}
       for(let i=0;i<sv.length-1;i++){W.push(sv[i]);prefixes(move(sv,i),used);W.pop()}
       if(used<n){W.push(used);prefixes(sv.concat(used),used+1);W.pop()}
    }
    prefixes([],0);
 }else dfs([],0);
 let stored=0;for(let g of groups.values())stored+=g[0].size+g[1].size;
 let result={n,m,Lmax,visits,pruned,states:memo.size,words,markRecords,cyclePrunes,groups:groups.size,rankCodes,stored,cacheSize:cache.size,cacheHits,found};
 if(config.shards>1){
    result.shard={count:config.shards,index:config.shard,depth:config.depth||6,prefixCount,selectedPrefixes};
    result.codes=[];for(let [pattern,g] of groups)if(g[0].size||g[1].size)result.codes.push([pattern,[...g[0].keys()],[...g[1].keys()]]);
 }
 return result;
}
function merge(files){
 const fs=require('fs'),shards=files.map(f=>JSON.parse(fs.readFileSync(f,'utf8')));if(!shards.length)throw Error('no shards');
 let a=shards[0],base=a.shard,ids=new Set(),prefixes=0,groups=new Map(),counts={words:0,markRecords:0,cyclePrunes:0,rankCodes:0},found=null;
 for(let r of shards){
    if(r.n!==a.n||r.m!==a.m||r.Lmax!==a.Lmax||!r.shard||r.shard.count!==base.count||r.shard.depth!==base.depth||r.shard.prefixCount!==base.prefixCount)throw Error('parameters');
    if(r.shard.index<0||r.shard.index>=base.count||ids.has(r.shard.index))throw Error('duplicate/invalid shard');
    ids.add(r.shard.index);prefixes+=r.shard.selectedPrefixes;
    for(let key of Object.keys(counts))counts[key]+=r[key];
    if(r.found)found={shard:r.shard.index,local:r.found};
    for(let [p,O,N] of r.codes){
       let g=groups.get(p);if(!g){g=[new Set(),new Set()];groups.set(p,g)}
       for(let c of O){g[0].add(c);if(g[1].has(c))found={pattern:p,code:c}}
       for(let c of N){g[1].add(c);if(g[0].has(c))found={pattern:p,code:c}}
    }
 }
 if(ids.size!==base.count||prefixes!==base.prefixCount)throw Error('missing shard(s)');
 let stored=0;for(let g of groups.values())stored+=g[0].size+g[1].size;
 return {n:a.n,m:a.m,Lmax:a.Lmax,mergedShards:ids.size,prefixes,groupsWithCodes:groups.size,stored,...counts,found}
}
function get(k,d){let i=process.argv.indexOf(k);return i<0?d:Number(process.argv[i+1])}
if(process.argv.includes('--merge'))console.log(JSON.stringify(merge(process.argv.slice(process.argv.indexOf('--merge')+1))));
else{
 let n=get('--n',8),m=get('--m',13),L=get('--max-length',32),shards=get('--shards',1),shard=get('--shard',0),depth=get('--prefix-depth',6);
 if(!Number.isInteger(shards)||shards<1||!Number.isInteger(shard)||shard<0||shard>=shards)throw Error('bad shard');
 if(shards>1&&(!Number.isInteger(depth)||depth<1||depth>2*m+1))throw Error('bad prefix depth');
 console.log(JSON.stringify(search(n,m,L,{shards,shard,depth})));
}
