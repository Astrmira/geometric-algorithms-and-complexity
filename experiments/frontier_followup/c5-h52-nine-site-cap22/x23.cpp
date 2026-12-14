#include <numeric>
#include "base.cpp"
#include "guard.hpp"
using P9=array<int,9>;
vector<P9> aut9;
long long cnt[8];
G ext{};
void rec(G g,int d,vector<int> const& perms){
 cnt[d]++;
 if(d==7){
  cout<<"SURVIVOR";for(int m:g)cout<<" "<<m;cout<<'\n';return;
 }
 for(int a=0;a<4;a++)for(int b=4;b<9;b++){
  int m=(1<<a)|(1<<b);
  vector<int> next;
  bool bad=false;
  for(int k:perms){
   int r=(1<<aut9[k][a])|(1<<aut9[k][b]);
   if(r<m){bad=true;break;}if(r==m)next.push_back(k);
  }
  if(bad)continue;
  G h=g;add(h,d+9,a);add(h,d+9,b);
  for(int j=0;j<d;j++)if(ext[d]>>j&1)add(h,d+9,j+9);
  if(ok(h,d+10)&&force(h,d+10)&&!bad_five(h.data(),d+10))rec(h,d+1,next);
 }
}
int main(){
 G g{};for(int i=0;i<9;i++)if(!(cin>>g[i]))return 1;
 for(int i=0;i<9;i++){int r;if(cin>>r)return 1;break;}
 P9 v{};iota(v.begin(),v.end(),0);
 do{
  bool good=true;
  for(int i=0;i<9;i++)for(int j=0;j<i;j++)if(((g[v[i]]>>v[j])^(g[i]>>j))&1)good=false;
  if(good)aut9.push_back(v);
 }while(next_permutation(v.begin(),v.end()));
 vector<int> p(aut9.size());iota(p.begin(),p.end(),0);
 block(ext,0,63);
 add(ext,4,5);add(ext,5,6);add(ext,4,6);
 for(int i:{4,5,6}){int a=i==6?2:0;add(ext,i,a);add(ext,i,a+1);}
 rec(g,0,p);
 cerr<<aut9.size();for(long long c:cnt)cerr<<" "<<c;cerr<<endl;
}
