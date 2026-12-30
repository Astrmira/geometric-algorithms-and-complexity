
function bounds(m,s){return [Math.max(1,s-m),Math.min(m,s-1)];}
function cut(m,s,x){return Math.min(m-s+2*x,Math.floor((m+x)/2));}
function eligible(m,s,x,y){return x<y&&2*y-x<=m&&s+y-2*x<=m;}
function greedy(m,s){let [L,U]=bounds(m,s),starts=[],blocks=[];for(let x=L;x<=U;){starts.push(x);let e=Math.min(U,cut(m,s,x));if(e<x)throw Error('cut');blocks.push([x,e]);x=e+1;}return {starts,blocks};}
function exact(m,brute=false){let n0=0,upper=0,lower=0,pairs=0,clique=0,bcount=0,dpChecks=0,bruteMasks=0,targets=new Map,assert=(v,s)=>{if(!v)throw Error(s);};
 for(let s=2;s<=2*m;s++){let [L,U]=bounds(m,s),X=greedy(m,s);n0+=X.starts.length;if(s>=m+1)upper+=X.starts.length;else lower+=X.starts.length;
  for(let i=0;i<X.starts.length;i++)for(let j=i+1;j<X.starts.length;j++){assert(!eligible(m,s,X.starts[i],X.starts[j]),'all greedy pairs avoid');pairs++;}
  let b=0;for(let [x,y] of X.blocks){b+=y-x+1;for(let i=x;i<=y;i++)for(let j=i+1;j<=y;j++){assert(eligible(m,s,i,j),'same block clique');clique++;}}assert(b===U-L+1,'block partition');bcount+=b;
  // independent longest path using the two geometric inequalities.
  let D=[];for(let j=L;j<=U;j++){let a=1;for(let i=L;i<j;i++)if(!eligible(m,s,i,j))a=Math.max(a,1+D[i-L]);D.push(a);}assert(Math.max(...D)===X.starts.length,'DP optimum');dpChecks++;
  if(brute){let max=0,len=U-L+1;for(let mask=0;mask<1<<len;mask++){let a=[];for(let j=0;j<len;j++)if(mask>>j&1)a.push(L+j);if(a.length>max&&a.every((x,i)=>a.slice(i+1).every(y=>!eligible(m,s,x,y))))max=a.length;bruteMasks++;}assert(max===X.starts.length,'full subset optimum');}
  if(m<=128)for(let x=L;x<=U;x++)for(let y=x+1;y<=U;y++)if(eligible(m,s,x,y)){let J=2*y-x,K=s+y-2*x,k=J*m+K;targets.set(k,(targets.get(k)||0)+1);}
 }assert(bcount===m*m,'all grid positions');let targetChecks=0;if(m<=128)for(let J=1;J<=m;J++)for(let K=1;K<=m;K++){assert((targets.get(J*m+K)||0)===Math.floor((Math.min(J,K)-1)/2),'far-target exact multiplicity');targetChecks++;}
 return {m,U:n0,upper,lower,pairs,clique,bcount,dpChecks,bruteMasks,targetChecks};
}
function fast(m){let U=0,upper=0,lower=0;for(let s=2;s<=2*m;s++){let n=greedy(m,s).starts.length;U+=n;if(s>=m+1)upper+=n;else lower+=n;}return {m,U,upper,lower};}
function all(){return {small:[2,3,4,6,8,10,12,16,32,64,128].map(m=>exact(m,m<=12)),large:[256,1024,4096,16384,65536].map(fast)};}
