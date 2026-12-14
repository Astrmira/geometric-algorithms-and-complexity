#include "shell.hpp"
using L=unsigned long long;
set<L> allowed;
L sig(G const&g,int mask){
 L x[16]={},y[8]={};int cnt=0;
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);x[i]=pc(g[i]&mask);
 }
 for(int s=mask;s;s&=s-1){
 int i=__builtin_ctz(s);
 L z=0;for(int j=g[i]&mask;j;j&=j-1)z+=1ULL<<(3*x[__builtin_ctz(j)]);
 y[cnt++]=z*16+x[i];}
 sort(y,y+8);
 L z=0;for(L w:y)z=z*788081523ULL+w;return z;
}

using Cloud=vector<array<int,1024>>;
Cloud perms;
int n,tag0;
long long paths[8];
void link(G&g,V v){for(int i:v)for(int j:v)if(j<i)add(g,i,j);}
bool caps(G const&g,int k){
 auto cs=cliques(g,k);if(cs.size()>1)return false;for(int a:cs)for(int b:cs)if(a<b&&pc(a&b)!=1)return false;
 for(int mask=0;mask<(1<<k);mask++)if(pc(mask)==8||pc(mask)==7){
  int e=0,c=0;for(int a:cs)if((a&mask)==a)c++;
  for(int z=mask;z;z&=z-1)e+=pc(g[__builtin_ctz(z)]&mask);e/=2;
  if(pc(mask)==7&&e>14-(c>=2))return false;
  if(pc(mask)==8&&(e>17-(c>=2)||(e==17&&c&&!allowed.count(sig(g,mask)))))return false;
 }
 return true;
}
bool iso(G const&g,G const&h,int n){
 int p[16];auto rec=[&](auto self,int i,int bits)->bool{
  if(i==n)return true;
  for(int z=bits;z;z&=z-1){int j=__builtin_ctz(z);if(pc(g[i])!=pc(h[j]))continue;
   bool ok=true;for(int k=0;k<i;k++)if((g[i]>>k&1)!=(h[j]>>p[k]&1)){ok=false;break;}
   if(ok){p[i]=j;if(self(self,i+1,bits^(1<<j)))return true;}}
 return false;};return rec(rec,0,(1<<n)-1);
}
L tag(G const&g,int n){L y[16]={};for(int i=0;i<n;i++){for(int v=g[i];v;v&=v-1)y[i]+=1ULL<<(4*pc(g[__builtin_ctz(v)]));y[i]=y[i]*16+pc(g[i]);}sort(y,y+n);L s=0;for(int i=0;i<n;i++)s=s*623091679ULL+y[i];return s;}


map<L,vector<G>> seen[17];
int lowerB[]={0,0,0,0,0,0,0,0,15,19,23,27,32};
long long cNodes[17][37],done[17][37],okcount[17][37];
bool final(G const&g,int n){
 auto&v=seen[n][tag(g,n)];for(auto &h:v)if(iso(g,h,n))return false;
 v.push_back(g);return true;
}
void rec(G const&g,int n,int e){
 if(n>8&&!final(g,n))return;
 done[n][e]++;if(!caps(g,n))return;
 okcount[n][e]++;
 if(n==12){cout<<e;for(int i=0;i<12;i++)cout<<" "<<g[i];cout<<endl;return;}
 int md=16;for(int i=0;i<n;i++)md=min(md,pc(g[i]));
 for(int m=0;m<(1<<n);m++){
   int d=pc(m);if(d>md+1||e+d<lowerB[n+1]||e+d>33||(n==8&&e+d>21))continue;
   bool yes=true;G h=g;for(int i=0;i<n;i++){if(m>>i&1)add(h,i,n);if(pc(h[i])<d){yes=false;break;}}
   if(!yes)continue;cNodes[n+1][e+d]++;
   if(safe(h,n+1))rec(h,n+1,e+d);
 }
}
int main(){
 init(17);for(int i:V{6,13,15,18,20,26,28})allowed.insert(sig(shells[i-1],255));
 for(int e:{17,16,15}){
 if(e<17){shells.clear();init(e);}
 for(G g:shells)rec(g,8,e);
 }
 for(int i=8;i<=12;i++)for(int j=0;j<=36;j++)if(cNodes[i][j]+done[i][j])cerr<<i<<" "<<j<<" "<<cNodes[i][j]<<" "<<done[i][j]<<" "<<okcount[i][j]<<endl;
}
