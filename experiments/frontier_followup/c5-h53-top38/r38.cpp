#include "base.cpp"
#include "guard.hpp"
using L=long long;
constexpr int N=13,ALL=(1<<N)-1;int E,loD;
int groups[16][16],ng[16],deg[16],pfx[16];L cnt[17],okcnt[17];
bool improve(G const&g,int d,int depth,const int*bb){
 if(d==depth)return false;
 for(int z=bb[0]&((1<<depth)-1);z;z&=z-1){
  int a=__builtin_ctz(z),next[16],q=0,cmp=0;
  for(int i=0;i<ng[d];i++){
   int t=bb[i]&~(1<<a);
   cmp=pc(t&g[a])-pc(groups[d][i]&g[d]);if(cmp)break;
   if(t&g[a])next[q++]=t&g[a];
   if(t&~g[a])next[q++]=t&~g[a];
  }
  if(cmp>0)return true;
  if(!cmp){assert(q==ng[d+1]);if(improve(g,d+1,depth,next))return true;}
 }
 return false;
}
void rec(G const&g,int d);
void build(G const&g,int d,int k,int need,int mask,int q){
 if(k==ng[d]){
  if(need)return;
  cnt[d]++;
  G h=g;for(int z=mask;z;z&=z-1)add(h,d,__builtin_ctz(z));
  ng[d+1]=q;
  for(int j=d+1;j<N;j++){int r=deg[j]-pc(h[j]);if(r<0||r>N-2-d)return;}
  if(!ok(h,N)||!force(h,N)||improve(h,0,d+1,groups[0]))return;
  okcnt[d]++;rec(h,d+1);return;
 }
 int b=groups[d][k]&~(1<<d),t=0;
 int lo=max(0,need-pfx[k+1]),hi=min(need,pc(b));
 if(b){
   int a=__builtin_ctz(b),r=deg[a]-pc(g[a]);
   if(!r)hi=0; if(r==N-1-d)lo=pc(b);
 }
 for(int i=0;i<=hi;i++){
   if(i>=lo){
    int u=q;
    if(t)groups[d+1][u++]=t;
    if(b^t)groups[d+1][u++]=b^t;
    int saved[16];copy(pfx,pfx+16,saved);build(g,d,k+1,need-i,mask|t,u);copy(saved,saved+16,pfx);
   }
   if(b^t)t|=(b^t)&-(b^t);
 }
}
void rec(G const&g,int d){
 if(d==N){
  assert(ed(g,N)==E);cnt[N]++;
  if(bad_five(g.data(),N))return;
  okcnt[N]++;for(int i=0;i<N;i++)cout<<g[i]<<" ";cout<<'\n';return;
 }
 pfx[ng[d]]=0;
 for(int i=ng[d]-1;i>=0;i--)pfx[i]=pfx[i+1]+pc(groups[d][i]);
 build(g,d,0,deg[d]-pc(g[d]),0,0);
}
int type=0;
void lists(int i,int prev,int r){
 if(i<N){
  for(int d=min(prev,loD+r);d>=loD;d--){
   if((d-loD)*(N-i)<r)break;deg[i]=d;lists(i+1,d,r-(d-loD));
  }
  return;
 }
 if(r)return;
 type++;
 fill(cnt,cnt+17,0);fill(okcnt,okcnt+17,0);
 ng[0]=0;
 for(int j=0;j<N;j++){
  if(!j||deg[j]!=deg[j-1])groups[0][ng[0]++]=0;
  groups[0][ng[0]-1]|=1<<j;
 }
 G g{};rec(g,0);
 cerr<<type<<" ";for(int j=0;j<N;j++)cerr<<deg[j]<<",";
 cerr<<" "<<cnt[N]<<" "<<okcnt[N]<<endl;
}
int main(int argc,char**argv){E=atoi(argv[1]);loD=E-33;lists(0,12,2*E-13*loD);}
