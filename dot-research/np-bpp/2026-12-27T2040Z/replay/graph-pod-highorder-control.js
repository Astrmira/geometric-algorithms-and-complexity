// Independent full-port guarded odd-cycle semantic table (private consistent witnesses).
function run(){const out=[];for(const l of [3,5,7]){const K=2*l,states=1<<K;let hist=[0,0];for(let p=0;p<states;p++){let best=K;for(let w=0;w<1<<l;w++){let d=0;for(let i=0;i<l;i++){let a=(w>>i)&1,b=(w>>((i+1)%l))&1;if(!a&&!b&&((p>>(2*i))&1))d++;if(a&&b&&((p>>(2*i+1))&1))d++}best=Math.min(best,d)}if(best!==(p===states-1?1:0))throw Error("high-order table");hist[best]++}out.push({l,K,portProfiles:states,hist})}return {out,scope:"actual semantic full-port table; lower with arbitrary private clone cheating is analytic in supplied proof"};
}
run()
