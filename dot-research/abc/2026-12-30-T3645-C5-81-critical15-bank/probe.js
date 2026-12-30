
function probe(raw,maxDepth=48){let Z=exactInsertionBank(raw),root=automaticRoot(raw);if(!root)return {status:'no bounded guard'};let {fn,pS,nS}=Z,pS0=pS.filter(a=>a.ids.length&&a.ids.every(i=>fn[i].d>0n)).sort((a,b)=>a.ids.length-b.ids.length)[0],box0=root.map(a=>a.map(BigInt)),pLocal=raw.map(a=>a.map(BigInt)),local=new Map,tree=[],stats={nodes:0,p:0,n:0,l:0,unknown:0,depth:0,checks:0};let unknown=[];
 function rec(box,D,depth){let id=tree.length;tree.push(null);stats.nodes++;stats.depth=Math.max(stats.depth,depth);let localI=-1;for(let [i,p] of pLocal.entries())if(box.every((a,j)=>a[0]>=(p[j]-8n)*D&&a[1]<=(p[j]+8n)*D)){localI=i;break;}
 if(localI>=0){if(!local.has(localI)){try{let F=localDirectionProof(raw,localI,16n,20);local.set(localI,F.unknown.length?null:F);}catch(z){local.set(localI,null);}}
 if(local.get(localI)){tree[id]=['l',localI];stats.l++;return;}}
 let mm=fn.map(f=>sphereBounds(f,box,D));let a=pS.find(x=>x.ids.every(i=>mm[i][1]<=0n));if(a){tree[id]=['p',a.f];stats.p++;stats.checks+=a.ids.length;return;}a=nS.find(x=>x.ids.every(i=>mm[i][0]>=0n));if(a){tree[id]=['n',a.f];stats.n++;stats.checks+=a.ids.length;return;}
 if(depth>=maxDepth||stats.nodes>12000){tree[id]=['u',0];stats.unknown++;if(unknown.length<5)unknown.push({box:box.map(a=>a.map(x=>Q(x,D).map(String))),depth});return;}
 let j=box.map(a=>a[1]-a[0]).reduce((z,v,i,W)=>v>W[z]?i:z,0),m=box[j][0]+box[j][1],L=box.map(a=>a.map(x=>2n*x)),R=L.map(a=>a.slice());L[j][1]=m;R[j][0]=m;tree[id]=['s',j];rec(L,2n*D,depth+1);rec(R,2n*D,depth+1);}
 rec(box0,1n,0);return {status:unknown.length?'partial':'closed',stats,unknown,root,rootrow:pS0,tree,local:[...local.entries()].filter(a=>a[1]),s4:Z.F4.length,T:Z.T.length};
}
