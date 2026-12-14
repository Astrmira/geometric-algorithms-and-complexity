#include "base.cpp"
#include "attach.h"
V opts;long long n[9]={};
void step(G const&g,int k,int j,int need){
 n[k]++;
 if(k==8){solve(g);return;}
 for(int i=j;i<opts.size();i++){
  int m=opts[i];
  if(pc(m)*(8-k)<need)break;
  if(pc(m)>need)continue;
  G h=g;for(int b=0;b<8;b++)if(m>>b&1)add(h,8+k,b);
  if(safe(h,9+k))step(h,k+1,i,need-pc(m));
 }
}
int main(){
 G g{};
 for(int i=0;i<4;i++)for(int j=4;j<8;j++)add(g,i,j);
 add(g,0,1);
 for(int m=0;m<256;m++)opts.push_back(m);
 sort(opts.begin(),opts.end(),[](int a,int b){return pc(a)>pc(b);});
 step(g,0,0,22);
 for(auto a:n)cout<<a<<" ";cout<<seen.size()<<" "<<mcount[17]<<" "<<full<<" "<<win<<endl;
}
