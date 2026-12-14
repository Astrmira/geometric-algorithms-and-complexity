#include "base.cpp"
#include "guard.hpp"
#include <cstring>
#include "forceclos.hpp"
#include <bitset>
#include <fstream>
struct Layout{array<int,6> deg,ext;};
vector<Layout> patterns;
void enumerate(){
 ifstream in("PROFILES.txt"); int e,h,m,z; Layout a;
 while(in>>e>>h>>m>>z){
  for(int &x:a.ext)in>>x;for(int &x:a.deg)in>>x;assert(in);
  if(e==10&&h==4)patterns.push_back(a);
 }
}
using W=unsigned long long;
using B=bitset<176>;
int outer[6],chosen[6],need[6];long long visits[7];
G core,temp; V mrows;
B allowed[2][176];
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
bool touch(G const&g,int k,int e){
 for(int n=10;n<k;n++){
  int cap[]={26,29,33,37,42,48};
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n-10])return false;
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
 }
 return true;
}
G extend(G g,int i,int m){for(int z=m;z;z&=z-1)add(g,i,__builtin_ctz(z));return g;}

B contain[10];int nbuttons[10][64],active[10][64];
void initialize(){
 G outerg{};
 for(int i=0;i<6;i++)outerg[i]=outer[i];
 for(int x=0;x<10;x++){
  int l=pc(core[x]);int a[64]={};
  for(int m=0;m<64;m++){
   int d=pc(m)+l;
   if(d<4)continue;
   bool okx=true;
   for(int j=0;j<6;j++){
    int e=pc(outer[j])+need[j];
    if(d+e-(m>>j&1)<10)okx=false;
   }
   if(!okx||!safe(extend(outerg,6,m),7))continue;
   a[m]=1;
  }
  for(int i=0;i<6;i++)for(int r=0;r<(1<<i);r++){
   int flags=0;
   for(int p=r;p<64;p+=1<<i)if(a[p])flags|=1<<((p>>i)&1);
   nbuttons[x][(1<<i)|r]=flags;
  }
 }
}
vector<array<int,1024>> perms;
void group(){
 perms.clear();
 array<int,10> p{};for(int i=0;i<10;i++)p[i]=i;
 do{
  bool ok=true;
  for(int i=0;i<10&&ok;i++)for(int j=0;j<i;j++)
   if(((core[i]>>j)^(core[p[i]]>>p[j]))&1){ok=false;break;}
  if(!ok)continue;
  array<int,1024> tr{};
  for(int m=1;m<1024;m++)tr[m]=tr[m&(m-1)]|(1<<p[__builtin_ctz(m)]);
  perms.push_back(tr);
 }while(next_permutation(p.begin(),p.end()));
}
bool canon(int i,int j){
 for(auto const&tr:perms)if(tr[mrows[j]]>mrows[j]){
  int k=0;for(;k<i;k++)if(tr[mrows[chosen[k]]]!=mrows[chosen[k]])break;
  if(k==i)return false;
 }
 return true;
}
void rec(G const&g,int i,int edges,array<B,6> const&lists){
 visits[i]++;
 if(i==6){
  assert(edges==52);
  leaves++;cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<'\n';return;
 }
 B cand=lists[i];int l=176;
 int forceyes=0,forceno=0;
 for(int x=0;x<10;x++){
  int flags=nbuttons[x][(1<<i)|(g[x]>>10)];
  if(!flags)return;
  if(flags==1){cand&=~contain[x];forceno|=1<<x;}
  if(flags==2){cand&=contain[x];forceyes|=1<<x;}
 }
 if(cand.none())return;
 for(int j=0;j<i;j++)if(need[i]==need[j]&&(outer[j]&~(1<<i))==(outer[i]&~(1<<j)))l=min(l,chosen[j]);
 int u=outer[i]&((1<<i)-1);
 for(int j=cand._Find_first();j<176&&j<=l;j=cand._Find_next(j)){
  if(!canon(i,j))continue;
  auto next=lists;bool viable=true;
  for(int q=i+1;q<6;q++)if((next[q]&=allowed[(outer[q]>>i)&1][j]).none()){viable=false;break;}
  if(!viable)continue;
  G a=extend(g,10+i,mrows[j]|(u<<10));
  int e=edges+need[i]+pc(u);
  if(i>=2&&i<5){
    G z=a;
    for(int q=0;q<6;q++)z[10+q]|=outer[q]<<10;
    if(!ok(z,16))continue;
  }
  if(i>=2&&(!safe(a,11+i)||!touch(a,11+i,e)))continue;
  if(i>=3&&!closeF(a,11+i))continue;
  chosen[i]=j;rec(a,i+1,e,next);
 }
}
int main(int argc,char**argv){
 enumerate();assert(patterns.size()==21);
 int rows=0;
 while(cin>>core[0]){
  for(int j=1;j<10;j++){cin>>core[j];assert(cin);}
  assert(ed(core,10)==26);
  rows++;group();mrows.clear();
  B valid[4]={};
  for(int m=0;m<1024;m++)if(pc(m)<=3){
   G g=extend(core,10,m);if(safe(g,11)&&touch(g,11,26+pc(m))){valid[pc(m)][mrows.size()]=1;mrows.push_back(m);}
  }
  for(int j=0;j<(int)mrows.size();j++){
   allowed[0][j].reset();allowed[1][j].reset();
  }
  for(int j=0;j<(int)mrows.size();j++){
   G g=extend(core,10,mrows[j]);
   for(int k=0;k<=j;k++)for(int b=0;b<2;b++){
    G h=extend(g,11,mrows[k]|(b<<10));
    if(safe(h,12)&&touch(h,12,26+pc(mrows[j])+pc(mrows[k])+b))allowed[b][j][k]=allowed[b][k][j]=1;
   }
  }
  for(int x=0;x<10;x++){contain[x].reset();for(int j=0;j<(int)mrows.size();j++)if(mrows[j]>>x&1)contain[x][j]=1;}
  int p=0;
  for(auto L:patterns){
   p++;if(argc>1&&atoi(argv[1])!=p)continue;
   array<B,6> lists{};
   for(int j=0;j<6;j++){outer[j]=L.ext[j];need[j]=L.deg[j];lists[j]=valid[need[j]];}
   initialize();rec(core,0,26,lists);
  }
  cerr<<"step "<<rows<<" "<<leaves<<endl;
 }
 cerr<<rows<<" ";for(auto v:visits)cerr<<v<<" ";cerr<<leaves<<endl;
}
