#include "base.cpp"
#include "guard.hpp"
#include <fstream>
#include <numeric>
using S=array<int,8>;using W=unsigned long long;
vector<S> maps(G g){vector<S> out;S p;iota(p.begin(),p.end(),0);do{bool yes=1;for(int i=0;i<8&&yes;i++)for(int j=0;j<i;j++)if(((g[i]>>j)^(g[p[i]]>>p[j]))&1){yes=0;break;}if(yes)out.push_back(p);}while(next_permutation(p.begin(),p.end()));return out;}
G extend(G g,int j,int m){for(int z=m;z;z&=z-1)add(g,j,__builtin_ctz(z));return g;}
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
int perm(int m,S p){int s=0;for(int z=m;z;z&=z-1)s|=1<<p[__builtin_ctz(z)];return s;}
W pairOK[2][37];V rows;G A,H;long long visits[9];array<W,8> cand;
vector<S> au,bu;
int pick[8],deg[8],tr[256][1000],cnum[8];
bool canon(int k){
 for(auto &p:bu){
  int i=0;while(i<k&&p[i]==i)i++;
  if(i<k&&p[i]>=k)continue;
  int a=0;
  for(auto &q:au){
   for(int j=0;j<k&&p[j]<k;j++){
    int u=tr[pick[p[j]]][a]-pick[j];
    if(u>0)return false;if(u<0)break;
   }
   a++;
  }
 }
 return true;
}
int cap[]={0,0,1,3,6,8,11,15,19,21,25,28,32,36,41,47,52};
bool test(G const&g,int k,int e){
 for(int n=12;n<k;n++){
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n])return false;
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
 }
 return true;
}
void rec(G const&g,int i,int e,array<W,8> v){
 visits[i]++;
 if(i==8){leaves++;cout<<"SURVIVOR";for(auto x:g)cout<<" "<<x;cout<<'\n';return;}
 for(W z=v[i];z;z&=z-1){
  int j=__builtin_ctzll(z);pick[i]=rows[j];if(!canon(i+1))continue;
  auto next=v;bool pass=1;
  for(int y=i+1;y<8;y++)if(!(next[y]&=pairOK[(H[i]>>y)&1][j])){pass=0;break;}
  if(!pass)continue;
  int b=pick[i]|((H[i]&((1<<i)-1))<<8);
  G h=extend(g,8+i,b);int E=e+pc(b);
  if(E>cap[9+i])continue;
  if(i>=2){
   G t=h;for(int q=0;q<8;q++)t[q+8]|=H[q]<<8;
   if(!ok(t,16)||!safe(h,9+i)||!test(h,9+i,E))continue;
  }
  rec(h,i+1,E,next);
 }
}
void choose(int k,int rem){
 if(rem<0||rem>2*(8-k))return;
 if(k<8){for(int i=max(0,5-pc(H[k]));i<=min(2,rem);i++){deg[k]=i;choose(k+1,rem-i);}return;}
 for(int i=0;i<8;i++)for(int j=0;j<i;j++)if(deg[i]+pc(H[i])+deg[j]+pc(H[j])-(int)(H[i]>>j&1)<11)return;
 for(int m=1;m<256;m++){int e=19;for(int z=m;z;z&=z-1){int j=__builtin_ctz(z);e+=deg[j]+pc(H[j]&(z-1)&z);}if(e>cap[8+pc(m)])return;}
 bu.clear();for(auto p:maps(H)){
  bool fix=1;for(int j=0;j<8;j++){int u=deg[p[j]]-deg[j];if(u>0)return;if(u<0){fix=0;break;}}
  if(fix)bu.push_back(p);
 }
 for(int i=0;i<8;i++){cand[i]=0;for(int j=0;j<rows.size();j++)if(pc(rows[j])==deg[i])cand[i]|=1ULL<<j;}
 cores++;rec(A,0,19,cand);
}
int main(){
 while(cin>>A[0]){for(int j=1;j<8;j++)cin>>A[j];au=maps(A);assert(au.size()<1000);rows.clear();
  for(int m=0;m<256;m++)if(pc(m)<=2&&safe(extend(A,8,m),9))rows.push_back(m);
  for(int m:rows)for(int j=0;j<au.size();j++)tr[m][j]=perm(m,au[j]);
  for(int j=0;j<rows.size();j++)for(int b=0;b<2;b++){pairOK[b][j]=0;for(int q=0;q<rows.size();q++)if(safe(extend(extend(A,8,rows[j]),9,rows[q]|(b<<8)),10))pairOK[b][j]|=1ULL<<q;}
  for(int s:{19,18,17}){ifstream f("core8"+to_string(s));while(f>>H[0]){for(int j=1;j<8;j++)f>>H[j];choose(0,33-s);cerr<<cores<<" "<<leaves<<" ";for(auto x:visits)cerr<<x<<" ";cerr<<endl;}}
 }
}
