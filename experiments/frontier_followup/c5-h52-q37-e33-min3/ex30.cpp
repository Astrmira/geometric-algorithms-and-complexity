#include "base.cpp"
#include "guard.hpp"
#include <bitset>
using W=unsigned long long;
using B=bitset<220>;
int d2=-1,outer[5],chosen[5],twin[5];long long visits[6];
G core,temp; V mrows;
B allowed[2][220];
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
W coeff[11],best;
W rank0(G const&g,int M){
 W t=0;for(int z=M;z;z&=z-1)t+=coeff[pc(g[__builtin_ctz(z)]&M)];return t;
}
bool touch(G const&g,int k,int e){
 for(int n=11;n<k;n++){
  int cap[]={30,33,37,42,48};
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n-11]||(n==11&&e-t==30&&rank0(g,((1u<<k)-1)^m)>best))return false;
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

  leaves++;cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<'\n';return;
 }
 B cand=lists[i];int l=220;
 for(int j=0;j<i;j++)if(i!=d2&&j!=d2&&(outer[j]&~(1<<i))==(outer[i]&~(1<<j)))l=min(l,chosen[j]);
 int u=outer[i]&((1<<i)-1);
 for(int j=cand._Find_first();j<220&&j<=l;j=cand._Find_next(j)){
  auto next=lists;bool viable=true;
  for(int q=i+1;q<5;q++)if((next[q]&=allowed[(outer[q]>>i)&1][j]).none()){viable=false;break;}
  if(!viable)continue;
  G a=extend(g,11+i,mrows[j]|(u<<11));
  int e=edges+pc(mrows[j])+pc(u);
  if(i>=2&&(!safe(a,12+i)||!touch(a,12+i,e)))continue;
  chosen[i]=j;rec(a,i+1,e,next);
 }
}
int main(int argc,char**argv){
 int p=atoi(argv[1]);
 if(p<4){
   int omit[4][3]={{1,2,12},{1,2,4},{1,12,23},{1,2,34}};
   for(int i=0;i<5;i++)for(int j=i+1;j<5;j++)if(find(omit[p],omit[p]+3,10*i+j)==omit[p]+3)add(temp,i,j);
 }else{
   block(temp,0,63);add(temp,0,4);add(temp,1,4);d2=(p-4)*2;
 }
 assert(ed(temp,5)==7+(d2!=-1));
 for(int j=0;j<5;j++)outer[j]=temp[j];
 coeff[10]=1;for(int j=9;j>=0;j--)coeff[j]=coeff[j+1]*12;
 int rows=0;
 while(cin>>core[0]){
  for(int j=1;j<11;j++){cin>>core[j];assert(cin);}
  assert(ed(core,11)==30);
  rows++;best=rank0(core,2047);mrows.clear();
  for(int m=0;m<2048;m++)if(pc(m)==3||(d2!=-1&&pc(m)==2)){
   G g=extend(core,11,m);if(safe(g,12)&&touch(g,12,30+pc(m)))mrows.push_back(m);
  }
  array<B,5> lists{};
  for(int j=0;j<(int)mrows.size();j++){
   allowed[0][j].reset();allowed[1][j].reset();
   for(int b=0;b<5;b++)if(pc(mrows[j])==3-(b==d2))lists[b][j]=1;
  }
  for(int j=0;j<(int)mrows.size();j++){
   G g=extend(core,11,mrows[j]);
   for(int k=0;k<=j;k++)for(int b=0;b<2;b++){
    G h=extend(g,12,mrows[k]|(b<<11));
    if(safe(h,13)&&touch(h,13,30+pc(mrows[j])+pc(mrows[k])+b))allowed[b][j][k]=allowed[b][k][j]=1;
   }
  }
  rec(core,0,30,lists);if(rows%20==0)cerr<<"step "<<rows<<" "<<leaves<<endl;
 }
 cerr<<p<<" ";for(auto v:visits)cerr<<v<<" ";cerr<<leaves<<endl;
}
