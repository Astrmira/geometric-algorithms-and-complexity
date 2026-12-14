#include "base.cpp"
#include "guard.hpp"
#include <cstring>
#include "forceclos.hpp"
using L=unsigned long long;
L pw[12],best;
L score(G const&g,int m){
 int low=0;L z=0;
 for(int s=m;s;s&=s-1){
  int k=__builtin_ctz(s);int d=pc(g[k]&m);
  if(d<4)return ~0ULL;
  if(d==4){if(g[k]&low)return ~0ULL;low|=1<<k;}
  z+=pw[d];
 }
 return z;
}
bool touch(G const&g,int k,int e){
 int cap[]={32,36,41,47};
 for(int n=k-1;n>=12;n--){
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n-12]||(n==12&&e-t==32&&score(g,((1u<<k)-1)^m)>best))return false;
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
 }
 return true;
}
G extend(G g,int i,int m){for(int z=m;z;z&=z-1)add(g,i,__builtin_ctz(z));return g;}
bool safe(G const&g,int k,int e){return ok(g,k)&&force(g,k)&&touch(g,k,e)&&!bad_five(g.data(),k)&&closeF(g,k);}
int patterns[][8]={{2,4,4,4,14,13,11,7},{3,3,4,4,14,13,11,7},{3,4,4,4,14,13,3,3},{3,4,4,4,12,12,11,7},{4,4,4,4,14,9,1,3},{4,4,4,4,12,12,3,3}};
int *d,*o,M,used[4],dfive,lowext,rem[5];V rows[5]; long long visits[5],leaves2;
int avail[2][4096][4096],part;
G core;
bool together(int x,int y,int b){
 if(avail[b][x][y]!=part&&avail[b][x][y]!=-part){
  G a=extend(extend(core,12,x),13,y|(b<<12));
  avail[b][x][y]=avail[b][y][x]=safe(a,14,32+pc(x)+pc(y)+b)?part:-part;
 }
 return avail[b][x][y]==part;
}
void rec(G const&g,int i,int edges){
 visits[i]++;
 if(i==4){
  assert(edges==52);leaves2++;cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<'\n';return;
 }
 int lim=4095;
 int minsum=0,force=0,save=0,lock=0;
 for(int t=0;t<12;t++){
   int deg=pc(g[t]);
   int r=6+!!(g[t]&dfive)-deg;
   if(!dfive&&!(g[t]&lowext)&&r>0){save=1;if(r>4-i)lock++;}
   else if(r>4-i)return;
   if(r>5-i||lock>=2)return;
   if(r>0)minsum+=r;
 }
 if(minsum-save>rem[i])return;
 for(int j=0;j<i;j++)if(d[i]==d[j]&&(o[j]&~(1<<i))==(o[i]&~(1<<j)))lim=min(lim,used[j]);
 int u=o[i]&((1<<i)-1);
 for(int m:rows[d[i]]){
  if(m>lim)break;
  int miss=M&~m;bool bad=false;
  if(i==3)for(int t=miss;t;t&=t-1){int x=__builtin_ctz(t);if(pc(g[x])<5){bad=true;break;}}
  if(bad)continue;
  unsigned z=0;for(;z<i;z++)if(!together(m,used[z],u>>z&1))break;
  if(z!=i)continue;
  G a=extend(g,12+i,m|(u<<12));
  int e=edges+d[i]+pc(u);
  if(i==1||i==2){
   G z=a;for(int x=0;x<4;x++)z[12+x]|=o[x]<<12;
   if(!ok(z)||!::force(z,16))continue;
  }
  if(i>=2&&!safe(a,13+i,e))continue;
  used[i]=m;rec(a,i+1,e);
 }
}
void order(){
 for(auto&p:patterns){
  int idx[4]={0,1,2,3};array<int,8> b{};
  do{
   array<int,8> q{};
   for(int i=0;i<4;i++){
    q[i]=p[idx[i]];
    for(int j=0;j<4;j++)q[4+i]|=((p[4+idx[i]]>>idx[j])&1)<<j;
   }
   if(q>b)b=q;
  }while(next_permutation(idx,idx+4));
  copy(b.begin(),b.end(),p);
 }
}
int main(){
 order();
 pw[11]=1;for(int i=10;i>=4;i--)pw[i]=13*pw[i+1];
 long long c[5]={};
 while(cin>>core[0]){
  for(int i=1;i<12;i++){cin>>core[i];assert(cin);}
  part++;best=score(core,4095);assert(best!=~0ULL);M=0;
  for(int i=0;i<12;i++)if(pc(core[i])==4)M|=1<<i;
  for(int i=2;i<=4;i++)rows[i].clear();
  for(int m=1;m<4096;m++){
   int t=pc(m);if(t<2||t>4)continue;
   if((t==4?safe(extend(core,12,m),13,32+t):ok(extend(core,12,m),13)&&force(extend(core,12,m),13))){rows[t].push_back(m);c[t]++;}
  }
  for(auto&p:patterns){d=p;o=p+4;dfive=lowext=0;
   for(int l=3;l>=0;l--){int deg=d[l]+pc(o[l]);if(deg==5)dfive|=1<<(12+l);if(deg<=6)lowext|=1<<(12+l);rem[l]=rem[l+1]+d[l];}
   rec(core,0,32);}
  if(part%10==0)cerr<<"step "<<part<<" "<<c[2]<<" "<<c[3]<<" "<<c[4]<<" "<<leaves2<<endl;
 }
 cerr<<part<<" "<<c[2]<<" "<<c[3]<<" "<<c[4]<<" ";for(auto v:visits)cerr<<v<<" ";cerr<<leaves2<<endl;
}
