#include "base.cpp"
#include <sstream>

G g;bool con[65536];int forcev[16][16];
V subsets(int k){V s;for(int m=0;m<65536;m++)if(pc(m)==k)s.push_back(m);return s;}
V fs=subsets(5);
bool conn(int m){int p=m&-m,done=0;while(p){int u=__builtin_ctz(p);done|=1<<u;p=(p|g[u])&m&~done;}return done==m;}
V bits(int m){V s;for(;m;m&=m-1)s.push_back(__builtin_ctz(m));return s;}
int main(){
 string l;while(getline(cin,l))if(l.find("SURVIVOR")==0){
  istringstream in(l);string s;in>>s;G h;for(int i=0;i<16;i++){in>>h[i];g[i]=65535^h[i]^(1<<i);}
  for(int m=0;m<65536;m++)con[m]=conn(m);
  vector<V> families;
  for(int i=0;i<16;i++)for(int j=0;j<16;j++)forcev[i][j]=0;
  for(int f:fs){
   V r;for(int a=f;a;a=(a-1)&f)if(pc(a)==3&&con[a])r.push_back(a);
   assert(!r.empty());if(r.size()==1){
    int t=r[0];for(auto i:bits(t))for(auto j:bits(t))if(h[i]>>j&1)forcev[i][j]|=t;
   }
   families.push_back(r);
  }
  sort(families.begin(),families.end(),[](auto&a,auto&b){return a.size()<b.size();});
  vector<int> C;
  for(int m=0;m<65536;m++){
   int k=pc(m);if(k<4)continue;
   int d=0;bool ok=1;
   for(int x=m;x;x&=x-1){
    int i=__builtin_ctz(x);int a=pc(m&g[i]);if(a<3){ok=0;break;}d+=a;
    for(unsigned y=x&h[i];y;y&=y-1)if(forcev[i][__builtin_ctz(y)]&~m){ok=0;break;}
    if(!ok)break;
   }
   if(!ok||d>6*k-12)continue;
   if(k!=4){
    for(int x=m;x;x&=x-1)for(int y=x&(x-1);y;y&=y-1)if(!con[m^(x&-x)^(y&-y)])ok=0;
    if(!ok)continue;
    for(auto &v:families){
     bool hit=0;for(auto t:v)if(con[t&m]&&con[m&~t]){hit=1;break;}
     if(!hit){ok=0;break;}
    }
    if(!ok)continue;
   }
   C.push_back(m);
  }
  for(int t:C)cout<<t<<" ";cout<<endl;
 }
}
