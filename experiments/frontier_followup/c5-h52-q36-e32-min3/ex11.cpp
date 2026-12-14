#include "base.cpp"
#include "guard.hpp"
#include <bitset>
using W=unsigned long long;
using B=bitset<165>;
int outer[5],chosen[5],twin[5];long long visits[6];
G core,temp; V mrows;
B allowed[2][165];
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
W coeff[11],best;
W rank0(G const&g,int M){
 W t=0;for(int z=M;z;z&=z-1)t+=coeff[pc(g[__builtin_ctz(z)]&M)];return t;
}
bool touch(G const&g,int k,int e){
 for(int n=11;n<k;n++){
  int cap[]={29,32,36,41,47};
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n-11]||(n==11&&e-t==29&&rank0(g,((1u<<k)-1)^m)>best))return false;
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
 }
 return true;
}
G extend(G g,int i,int m){for(int z=m;z;z&=z-1)add(g,i,__builtin_ctz(z));return g;}
void rec(G const&g,int i,int edges,array<B,5> const&lists){
 visits[i]++;
 if(i==5){
  assert(edges==52);
  for(int x=0;x<16;x++)if(pc(g[x])==5)for(int y=0;y<16;y++)if(y!=x&&pc(g[y])-(int)(g[x]>>y&1)<6)return;
  leaves++;cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<'\n';return;
 }
 B cand=lists[i];int l=165;
 for(int j=0;j<i;j++)if((outer[j]&~(1<<i))==(outer[i]&~(1<<j)))l=min(l,chosen[j]);
 int u=outer[i]&((1<<i)-1);
 for(int j=cand._Find_first();j<165&&j<=l;j=cand._Find_next(j)){
  auto next=lists;bool viable=true;
  for(int q=i+1;q<5;q++)if((next[q]&=allowed[(outer[q]>>i)&1][j]).none()){viable=false;break;}
  if(!viable)continue;
  G a=extend(g,11+i,mrows[j]|(u<<11));
  int e=edges+3+pc(u);
  if(i>=2&&(!safe(a,12+i)||!touch(a,12+i,e)))continue;
  chosen[i]=j;rec(a,i+1,e,next);
 }
}
int main(int argc,char**argv){
 int p=atoi(argv[1]);
 if(!p){
   // wheel: rim order 0,1,2,3 then universal 4
   block(temp,0,45); for(int j=0;j<4;j++)add(temp,j,4);
 }else{
   // clique 0..3, pendant 4 sees 0,1
   block(temp,0,63);add(temp,0,4);add(temp,1,4);
 }
 for(int j=0;j<5;j++)outer[j]=temp[j];
 coeff[10]=1;for(int j=9;j>=0;j--)coeff[j]=coeff[j+1]*12;
 int rows=0;
 while(cin>>core[0]){
  for(int j=1;j<11;j++){cin>>core[j];assert(cin);}
  assert(ed(core,11)==29);
  rows++;best=rank0(core,2047);mrows.clear();
  for(int m=0;m<2048;m++)if(pc(m)==3){
   G g=extend(core,11,m);if(safe(g,12)&&touch(g,12,32))mrows.push_back(m);
  }
  array<B,5> lists{};
  for(int j=0;j<(int)mrows.size();j++){
   allowed[0][j].reset();allowed[1][j].reset();
   for(int b=0;b<5;b++)lists[b][j]=1;
  }
  for(int j=0;j<(int)mrows.size();j++){
   G g=extend(core,11,mrows[j]);
   for(int k=0;k<=j;k++)for(int b=0;b<2;b++){
    G h=extend(g,12,mrows[k]|(b<<11));
    if(safe(h,13)&&touch(h,13,35+b))allowed[b][j][k]=allowed[b][k][j]=1;
   }
  }
  rec(core,0,29,lists);if(rows%20==0)cerr<<"step "<<rows<<" "<<leaves<<endl;
 }
 cerr<<p<<" ";for(auto v:visits)cerr<<v<<" ";cerr<<leaves<<endl;
}
