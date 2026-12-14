struct Layout{array<int,6> deg,ext;};
vector<Layout> patterns;
void enumerate(){
 set<array<int,6>> known;
 for(int a=0;a<(1<<15);a++){
  int e=pc(a);if(e<9)continue;
  G g{};int k=0;for(int i=0;i<6;i++)for(int j=0;j<i;j++)if(a>>k++&1)add(g,i,j);
  if(!ok(g,6)||!force(g,6)||bad_five(g.data(),6))continue;
  assert(e<=11);
  for(int u=0;u<729;u++){
   int r=u,sum=0;Layout L;bool ok=true;
   for(int i=0;i<6;i++){
    L.ext[i]=g[i];L.deg[i]=3-r%3;r/=3;sum+=L.deg[i];
    if(pc(g[i])+L.deg[i]<5)ok=false;
   }
   if(!ok||sum+e!=27)continue;
   for(int i=0;i<6;i++)if(pc(g[i])+L.deg[i]==5)for(int j=0;j<6;j++)if(j!=i&&pc(g[j])+L.deg[j]-(int)(g[i]>>j&1)<6)ok=false;
   if(!ok)continue;
   array<int,6> idx={0,1,2,3,4,5},key{};Layout best;
   do{
    array<int,6> v{};Layout A;
    for(int i=0;i<6;i++){
     int m=0;for(int j=0;j<6;j++)m|=(g[idx[i]]>>idx[j]&1)<<j;
     A.ext[i]=m;A.deg[i]=L.deg[idx[i]];
     v[i]=A.deg[i]*64+m;
    }
    if(v>key){best=A;key=v;}
   }while(next_permutation(idx.begin(),idx.end()));
   if(known.insert(key).second)patterns.push_back(best);
  }
 }
}
