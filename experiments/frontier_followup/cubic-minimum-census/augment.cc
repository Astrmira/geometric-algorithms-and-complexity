#include "score.hpp"
#include "iso.hpp"
struct Record{DD D;std::vector<int> f;};
using Graph=std::vector<U>;
using Edge=std::pair<int,int>;
std::map<std::vector<int>,std::vector<Record>> table;
std::vector<Graph> small[19], rooted[19];
bool root_mode=false;
uint64_t attempts;
void setn(int k){n=k;full=(1u<<n)-1;table.clear();attempts=0;}
std::vector<Edge> ed(const Graph&g){
 std::vector<Edge>E;
 for(unsigned v=0;v<g.size();v++)for(U w=g[v]>>(v+1);w;w&=w-1)
   E.emplace_back(v,v+1+std::countr_zero(w));
 return E;
}
void add(Graph&g,int i,int j){if(i==j||g[i]>>j&1u)std::abort();g[i]|=1u<<j;g[j]|=1u<<i;}
void drop(Graph&g,int i,int j){if(!(g[i]>>j&1u))std::abort();g[i]^=1u<<j;g[j]^=1u<<i;}
void enter(const Graph&g){
 ++attempts;
 auto D=dist(g);auto f=feat(D);
 if(root_mode)f[0]^=0x80000000u;
 // A separate exact root parity guard, independent of a possible signature collision.
 if(root_mode)for(int i=0;i<n;i++)f[i]=(static_cast<uint32_t>(f[i])&~1u)+(i==0);
 auto F=f;std::sort(F.begin(),F.end());
 auto&R=table[F];
 for(const auto&s:R)if(same(D,s.D,f,s.f))return;
 R.push_back({D,f});
 (root_mode?rooted[n]:small[n]).push_back(g);
}
void rootBFS(Graph&g,int i,int width){
 if(i==n){enter(g);return;}
 if(i==width)return;
 int need=(i?3:2)-std::popcount(g[i]);if(need<0||need>3)return;
 U eligible=0;
 for(int j=i+1;j<width;j++)if(std::popcount(g[j])<3)eligible|=1u<<j;
 auto visit=[&](auto&self,U left,U chosen,int k)->void{
   if(k<=n-width){
     U newverts=((1u<<k)-1)<<width,W=chosen|newverts,save=W;
     while(W){int j=std::countr_zero(W);W&=W-1;add(g,i,j);}
     rootBFS(g,i+1,width+k);
     W=save;while(W){int j=std::countr_zero(W);W&=W-1;drop(g,i,j);}
   }
   if(!k)return;
   while(left){U b=left&-left;left^=b;self(self,left,chosen|b,k-1);}
 };
 visit(visit,eligible,0,need);
}
void gen(){
 if(n==4){Graph t(4);for(int i=0;i<4;i++)for(int j=i+1;j<4;j++)add(t,i,j);enter(t);return;}
 for(const auto&g:small[n-2]){
   auto E=ed(g);
   for(size_t i=0;i<E.size();i++)for(size_t j=i+1;j<E.size();j++){
     Graph f=g;f.resize(n);
     auto [a,b]=E[i];auto [c,d]=E[j];
     drop(f,a,b);drop(f,c,d);
     add(f,a,n-2);add(f,b,n-2);add(f,c,n-1);add(f,d,n-1);add(f,n-2,n-1);enter(f);
   }
   for(int i=0;i<n-2;i++){
     Graph f=g;f.resize(n);
     U w=g[i];int a[3];
     for(int j=0;j<3;j++){a[j]=std::countr_zero(w);w&=w-1;drop(f,i,a[j]);}
     add(f,i,n-2);add(f,n-2,n-1);add(f,n-1,i);
     add(f,i,a[0]);add(f,n-2,a[1]);add(f,n-1,a[2]);enter(f);
   }
 }
 for(const auto&g:small[n-4]){
   for(auto [a,b]:ed(g)){
     Graph f=g;f.resize(n);drop(f,a,b);
     add(f,a,n-4);add(f,b,n-3);
     for(int i=n-4;i<n;i++)for(int j=i+1;j<n;j++)if(!(i==n-4&&j==n-3))add(f,i,j);
     enter(f);
   }
 }
 for(int i=5;i<=n/2;i+=2)
   for(const auto&a:rooted[i])for(const auto&b:rooted[n-i]){
     Graph f=a;f.resize(n);
     for(int j=0;j<n-i;j++)f[i+j]=b[j]<<i;
     add(f,0,i);enter(f);
   }
}
int main(int argc,char**argv){
  int K=atoi(argv[1]);if(K>18||K<4||K%2)std::abort();
  root_mode=true;
  for(int j=5;j<=K-5;j+=2){
    setn(j);Graph g(j);rootBFS(g,0,1);
    std::cout<<"roots "<<j<<" attempts "<<attempts<<" classes "<<rooted[j].size()<<std::endl;
  }
  root_mode=false;
  for(int j=4;j<=K;j+=2){
    setn(j);gen();
    int qt[4]{};
    for(auto&g:small[n]){
      adj=g;
      for(auto w:g)if(std::popcount(w)!=3)std::abort();
      if(valid(3)){int q=verdict();qt[q]++;if(q>=3)output(q);}
    }
    std::cout<<"n "<<n<<" attempts "<<attempts<<" all "<<small[n].size()
             <<" twin-free nonbip qmin 1,2,>=3 "<<qt[1]<<" "<<qt[2]<<" "<<qt[3]<<std::endl;
  }
}
