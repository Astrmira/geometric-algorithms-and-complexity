#include "base.cpp"
#include "guard.hpp"
#include <numeric>
int main(){
 for(int a=0;a<(1<<15);a++){
  int e=pc(a);if(e<8||e>11)continue;
  G g{};int k=0;for(int i=0;i<6;i++)for(int j=0;j<i;j++)if(a>>k++&1)add(g,i,j);
  bool bad=false;
  for(int i=1;i<6;i++)if(pc(g[i])>pc(g[i-1]))bad=true;
  if(bad||!ok(g,6)||!force(g,6)||bad_five(g.data(),6))continue;
  V p{0,1,2,3,4,5};
  vector<V> maps;
  do{
   bool match=true;G h{};
   for(int i=0;i<6;i++)if(pc(g[i])!=pc(g[p[i]]))match=false;
   if(!match)continue;
   for(int i=0;i<6;i++)for(int j=0;j<i;j++)if(g[p[i]]>>p[j]&1)add(h,i,j);
   if(h<g){bad=true;break;}
   if(h==g)maps.push_back(p);
  }while(next_permutation(p.begin(),p.end()));
  if(bad)continue;
  for(int u=0;u<4096;u++){
   V d(6);int sum=e;int H=0;
   for(int i=0;i<6;i++){d[i]=(u>>(2*i))&3;sum+=d[i];if(d[i]==3)H|=1<<i;}
   if(sum!=26)continue;
   bool good=true;
   for(const V&p:maps){
    V w(6);for(int i=0;i<6;i++)w[i]=d[p[i]];
    if(w>d)good=false;
   }
   if(!good)continue;
   int cap[]={26,29,33,37,42,48,52};
   for(int b=1;b<64;b++){
    int count=26;
    for(int r=b;r;r&=r-1){int i=__builtin_ctz(r);count+=d[i]+pc(g[i]&r);}
    if(count>cap[pc(b)])good=false;
   }
   if(!good)continue;
   int m=0,md=0;
   for(int z=H;z;z&=z-1){int i=__builtin_ctz(z);m+=pc(g[i]&z);md=max(md,pc(g[i]&H));}
   cout<<e<<" "<<pc(H)<<" "<<m<<" "<<md;
   for(int i=0;i<6;i++)cout<<" "<<g[i];
   for(int i=0;i<6;i++)cout<<" "<<d[i];cout<<'\n';
  }
 }
}
