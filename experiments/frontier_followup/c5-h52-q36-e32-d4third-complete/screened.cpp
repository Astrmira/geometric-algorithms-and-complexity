#include <cstring>
#include "base.cpp"
#include "guard.hpp"
#include "forceclos.hpp"
using L=unsigned long long;
#include "cycle.hpp"
L pw[11],best;
int coreLow;
L score(G const&g,int m,int n) {
 L z=0; int low=0;
 for(int s=m;s;s&=s-1){
  int k=__builtin_ctz(s);int d=pc(g[k]&m);if(d<4)return ~0ULL;
  if(d==4){if(n==12&&(g[k]&low))return ~0ULL;low|=1<<k;}
  if(n==11)z+=pw[d];
 }
 if(pc(low)>(n==12?3:4))return ~0ULL;
 return z;
}
bool touch(G const&g,int k,int e){
 int cap[]={24,28,32,36,41,47};
 for(int n=k-1;n>=10;n--){
  for(unsigned m=(1u<<(k-n))-1;m<(1u<<(k-1));){
   int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
   if(e-t>cap[n-10]||(n==11&&e-t==28&&score(g,((1u<<k)-1)^m,n)>best)
      ||(n==12&&e-t==32&&score(g,((1u<<k)-1)^m,n)==~0ULL))return false;
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
 }
 return true;
}
G extend(G g,int i,int m){for(int z=m;z;z&=z-1)add(g,i,__builtin_ctz(z));return g;}
bool safe(G const&g,int k,int e){return ok(g,k)&&force(g,k)&&touch(g,k,e)&&!bad_five(g.data(),k)&&closeF(g,k)&&geometricPrefix(g,k);}
int patterns[][10]={
#include "profiles.hpp"
};
int *d,*o,used[5],dfive,lowext,rem[6];V rows[5]; long long visits[6],leaves2;
int avail[2][2048][2048],part;
G core;
bool together(int x,int y,int b){
 if(avail[b][x][y]!=part&&avail[b][x][y]!=-part){
  G a=extend(extend(core,11,x),12,y|(b<<11));
  avail[b][x][y]=avail[b][y][x]=safe(a,13,28+pc(x)+pc(y)+b)?part:-part;
 }
 return avail[b][x][y]==part;
}
void rec(G const&g,int i,int edges){
 visits[i]++;
 if(i==5){
  assert(edges==52);leaves2++;cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<'\n';return;
 }
 int lim=2047,minsum=0,save=0,lock=0;
 for(int t=0;t<11;t++){
   int deg=pc(g[t]);
   int r=6+!!(g[t]&dfive)-deg;
   for(int j=0;j<i;j++)for(int k=j+1;k<i;k++) {
     int need=16-(d[j]+pc(o[j]))-(d[k]+pc(o[k]))+(o[j]>>k&1)+(g[t]>>(11+j)&1)+(g[t]>>(11+k)&1);
     r=max(r,need-deg);
   }
   if(!dfive&&!(g[t]&lowext)&&r>0 && r==6-deg){save=1;if(r>5-i)lock++;}
   else if(r>5-i)return;
   if(r>6-i||lock>=2)return;
   if(r>0)minsum+=r;
 }
 if(minsum-save>rem[i])return;
 for(int j=0;j<i;j++)if(d[i]==d[j]&&(o[j]&~(1<<i))==(o[i]&~(1<<j)))lim=min(lim,used[j]);
 int u=o[i]&((1<<i)-1);
 for(int m:rows[d[i]]){
  if(m>lim)break;
  unsigned z=0;for(;z<i;z++)if(!together(m,used[z],u>>z&1))break;
  if(z!=i)continue;
  G a=extend(g,11+i,m|(u<<11));
  int e=edges+d[i]+pc(u);
  if(i<4){
   G w=a;for(int x=0;x<5;x++)w[11+x]|=o[x]<<11;
   if(!ok(w)||!::force(w,16))continue;
  }
  if(i>=2&&!safe(a,12+i,e))continue;
  if(i==4){bool dg=true;for(int t=0;t<11;t++){int u=pc(a[t]);if(u<5||(u==5&&((dfive!=0)||[&]{for(int v=0;v<16;v++)if((a[t]>>v&1)&&pc(a[v])<=6)return true;return false;}())))dg=false;}if(!dg)continue;}
  used[i]=m;rec(a,i+1,e);
 }
}
int main(int argc,char**argv){
 int start=argc>1?atoi(argv[1]):1,stop=argc>2?atoi(argv[2]):1000000;
 bool prefilterOnly=argc>3&&string(argv[3])=="prefilter";
 pw[10]=1;for(int i=9;i>=4;i--)pw[i]=12*pw[i+1];
 long long c[5]={};
 while(cin>>core[0]){
  for(int i=1;i<11;i++){cin>>core[i];assert(cin);}
  coreLow=0;for(int i=0;i<11;i++)if(pc(core[i])==4)coreLow|=1<<i;
  if(pc(coreLow)!=4)continue;
  part++;if(part<start)continue;if(part>stop){part--;break;}
  best=score(core,2047,11);assert(best!=~0ULL);
  for(int i=2;i<=4;i++)rows[i].clear();
  if(!closeF(core,11)||!geometricPrefix(core,11)){if(prefilterOnly)cout<<part<<" 0 -1\n";continue;}
  for(unsigned m=15;m<2048;){
   if(pc(m&coreLow)>=2&&safe(extend(core,11,m),12,32)){rows[4].push_back(m);c[4]++;}
   unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
  }
  if(prefilterOnly){cout<<part<<" "<<rows[4].size()<<" 0\n";continue;}
  if(rows[4].empty())continue;
  for(int m=1;m<2048;m++){
   int t=pc(m);if(t<2||t>3)continue;
   if(safe(extend(core,11,m),12,28+t)){rows[t].push_back(m);c[t]++;}
  }
  for(auto&p:patterns){int q[10]={}, ix[5]={0,1,2,3,4};
   sort(ix,ix+5,[&](int a,int b){return make_tuple(rows[p[a]].size(),-pc(p[5+a]),a)<make_tuple(rows[p[b]].size(),-pc(p[5+b]),b);});
   for(int i=0;i<5;i++){q[i]=p[ix[i]];
    for(int j=0;j<5;j++)q[i+5]|=((p[ix[i]+5]>>ix[j])&1)<<j;
   }
   d=q;o=q+5;dfive=lowext=0;
   for(int l=4;l>=0;l--){int deg=d[l]+pc(o[l]);if(deg==5)dfive|=1<<(11+l);if(deg<=6)lowext|=1<<(11+l);rem[l]=rem[l+1]+d[l];}
   rec(core,0,28);}
  if(part%5==0)cerr<<"step "<<part<<" "<<c[2]<<" "<<c[3]<<" "<<c[4]<<" "<<leaves2<<endl;
 }
 cerr<<start<<" "<<part<<" "<<c[2]<<" "<<c[3]<<" "<<c[4]<<" ";for(auto v:visits)cerr<<v<<" ";cerr<<leaves2<<endl;
}
