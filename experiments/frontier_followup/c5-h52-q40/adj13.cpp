#include "prefix.hpp"
int main(){
 G g{};int ii=0;
 while(cin>>g[0]){
  for(int j=1;j<13;j++){cin>>g[j];assert(cin);}
  for(int d=3;d<=6;d++){
   int viable=0,full=0;
   for(int m=0;m<8192;m++)if(pc(m)==d){
    G h=g;for(int v=m;v;v&=v-1)add(h,13,__builtin_ctz(v));
    bool good=true;for(int i=0;i<13;i++)if(pc(h[i])<d)good=false;
    if(!good||!safe(h,14))continue;viable++;
    if(!passGF(h,14))continue;full++;
    for(int i=0;i<14;i++)cout<<h[i]<<" ";cout<<endl;
   }
   cerr<<ii<<" "<<d<<" "<<viable<<" "<<full<<endl;
  }
  ii++;
 }
}
