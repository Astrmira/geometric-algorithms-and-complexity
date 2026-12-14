#include <set>
using Edge=pair<int,int>;
set<array<int,8>> seen;
long long mcount[30],win,full;
void complete(const G &g,const vector<Edge>&E,int i,int left){
 mcount[left]++;
 if(!left){
  full++;for(auto m:QUAD)if(count4(g,m)+crossn(g,m,65535^m)<20)return;
  win++;if(win<5){for(auto x:g)cout<<x<<" ";cout<<endl;}
  return;
 }
 for(int j=i;j+left<=E.size();j++){
  G h=g;add(h,E[j].first,E[j].second);if(safe(h,16))complete(h,E,j+1,left-1);
 }
}
void solve(G const&g){
 array<int,8> t{};for(int i=0;i<8;i++)t[i]=g[i+8];sort(t.begin(),t.end());if(seen.count(t))return;
 for(int u=0;u<4;u++){
  array<int,8> p{u%2,1-u%2,2+u/2,3-u/2,4,5,6,7};
  do{
   array<int,8>x{};for(int i=0;i<8;i++)for(int j=0;j<8;j++)if(t[i]>>j&1)x[i]|=1<<p[j];
   sort(x.begin(),x.end());seen.insert(x);
  }while(next_permutation(p.begin()+4,p.end()));
 }
 vector<Edge> E;
 for(int i=8;i<16;i++)for(int j=8;j<i;j++){
  G h=g;add(h,i,j);if(safe(h,16))E.emplace_back(i,j);
 }
 if(E.size()>=17)complete(g,E,0,17);
}
