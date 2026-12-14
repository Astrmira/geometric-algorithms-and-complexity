#include "prefix.hpp"
int main(){
 G g{};
 long long counts[37][7][5]={};
 while(cin>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  int e=ed(g,12);assert(e>=34&&e<=36);
  for(int d=40-e;d<=6;d++){
   auto c=counts[e][d];c[0]++;
   for(int m=0;m<4096;m++)if(pc(m)==d){
    c[1]++;G h=g;for(int v=m;v;v&=v-1)add(h,12,__builtin_ctz(v));
    bool yes=true;for(int i=0;i<12;i++)if(pc(h[i])<d)yes=false;
    if(!yes)continue;c[2]++;
    if(!safe(h,13))continue;c[3]++;
    if(!passGF(h,13))continue;c[4]++;
    for(int i=0;i<13;i++)cout<<h[i]<<" ";cout<<endl;
   }
  }
 }
 for(int e=34;e<=36;e++)for(int d=40-e;d<=6;d++){
  cerr<<e<<" "<<d;for(auto x:counts[e][d])cerr<<" "<<x;cerr<<endl;
 }
}
