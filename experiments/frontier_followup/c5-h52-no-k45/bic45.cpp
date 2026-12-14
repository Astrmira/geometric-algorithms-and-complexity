#include "base.cpp"
#include "guard.hpp"
#include <numeric>
vector<array<int,512>> syms;
int S,T,E;
G O{};
bool safe(G const&g,int n){return ok(g,n)&&force(g,n)&&!bad_five(g.data(),n);}
vector<G> shells;
void gen(){
 for(unsigned a=0;a<1u<<21;a++)if(pc(a)==E){
  G g{};int k=0;
  for(int i=0;i<7;i++)for(int j=0;j<i;j++)if(a>>k++&1)add(g,i,j);
  bool best=true;
  for(int i=1;i<7;i++)if(pc(g[i])>pc(g[i-1]))best=false;
  if(!best||!safe(g,7))continue;
  V p{0,1,2,3,4,5,6};
  do{
   G h{};
   bool same=true;
   for(int i=0;i<7;i++)if(pc(g[i])!=pc(g[p[i]]))same=false;
   if(!same)continue;
   for(int i=0;i<7;i++)for(int j=0;j<i;j++)if(g[p[i]]>>p[j]&1)add(h,i,j);
   if(h<g){best=false;break;}
  }while(next_permutation(p.begin(),p.end()));
  if(best)shells.push_back(g);
 }
}
long long cnt[8];
V masks45[2]; int heavy;
void rec(G g,int d,int left,int tips,V const& perms){
 cnt[d]++;
 if(d==7){
  if(!left){cout<<"SURVIVOR";for(int m:g)cout<<" "<<m;cout<<'\n';}
  return;
 }
 int rem=heavy>d?heavy-d:0;
 for(int m:masks45[rem>0]){
  int t=rem&&bool(m&15);
  int r=left-pc(m);
  if(t>tips||r<0||r>2*(6-d)+2*max(0,rem-1)+(rem>=2?tips-t:0)||pc(O[d])+pc(m)<4)continue;
  V next;
  bool bad=false;
  for(int k:perms){
   int v=syms[k][m];
   if(v<m){bad=true;break;}if(v==m)next.push_back(k);
  }
  if(bad)continue;
  G h=g;
  int z=m|((O[d]&((1<<d)-1))<<9);
  for(;z;z&=z-1)add(h,d+9,__builtin_ctz(z));
  if(safe(h,d+10))rec(h,d+1,r,tips-t,next);
 }
}
int main(int argc,char**argv){
 S=atoi(argv[1]);T=atoi(argv[2]);E=atoi(argv[3]);gen();
 G g{};for(int i=0;i<4;i++)for(int j=4;j<9;j++)add(g,i,j);
 if(S)add(g,0,1);if(T)add(g,4,5);
 V p{0,1,2,3,4,5,6,7,8},sym;
 do{
  bool good=true;
  for(int i=0;i<9;i++)for(int j=0;j<i;j++)if(((g[p[i]]>>p[j])^(g[i]>>j))&1)good=false;
  if(good){
   array<int,512> b{};
   for(int m=0;m<512;m++)for(int j=0;j<9;j++)if(m>>j&1)b[m]|=1<<p[j];
   sym.push_back(syms.size());syms.push_back(b);
  }
 }while(next_permutation(p.begin(),p.end()));
 for(int m=0;m<512;m++){
  int a=pc(m&15),b=pc(m>>4);
  if(a>1||b>4||(b>=2&&a+S>1))continue;
  masks45[b>=2].push_back(m);
 }
 int need=52-20-S-T-E;
 for(G const&h:shells)for(int c=0;c<128;c++){
  heavy=pc(c);if(!heavy||heavy>2-S)continue;
  V q{0,1,2,3,4,5,6};stable_sort(q.begin(),q.end(),[&](int i,int j){return (c>>i&1)>(c>>j&1);});
  O.fill(0);for(int i=0;i<7;i++)for(int j=0;j<i;j++)if(h[q[i]]>>q[j]&1)add(O,i,j);
  rec(g,0,need,1-S,sym);
 }
 cerr<<S<<T<<" "<<E<<" "<<shells.size()<<" "<<syms.size();for(auto c:cnt)cerr<<" "<<c;cerr<<endl;
}
