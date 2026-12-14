#include "shell.hpp"
using L=unsigned long long;
map<L,vector<G>> bags[2];long long stage[4];
bool iso(G const&g,G const&h,int n){
 int p[10];auto rec=[&](auto self,int i,int bits)->bool{
  if(i==n)return true;
  for(int z=bits;z;z&=z-1){int j=__builtin_ctz(z);if(pc(g[i])!=pc(h[j]))continue;
   bool ok=true;for(int k=0;k<i;k++)if((g[i]>>k&1)!=(h[j]>>p[k]&1)){ok=false;break;}
   if(ok){p[i]=j;if(self(self,i+1,bits^(1<<j)))return true;}}
 return false;};return rec(rec,0,(1<<n)-1);
}
L tag(G const&g,int n){L y[10]={};for(int i=0;i<n;i++){for(int v=g[i];v;v&=v-1)y[i]+=1ULL<<(4*pc(g[__builtin_ctz(v)]));y[i]=y[i]*16+pc(g[i]);}sort(y,y+n);L s=0;for(int i=0;i<n;i++)s=s*623091679ULL+y[i];return s;}

G core;
V labels;int pairmask[64][64],x[10];
vector<array<int,64>> perm;
long long candidates[21],cnt[21],nmax[21][46];
G ext(G h,int site,int mask){for(int z=mask;z;z&=z-1)add(h,site,__builtin_ctz(z));return h;}
void initO(){
 block(core,0,63);for(int j:{0,1})for(int i:{4,5})add(core,i,j);add(core,4,5);
 array<int,6> p={0,1,2,3,4,5};do{
 bool yes=true;for(int i=0;i<6;i++)for(int j=0;j<i;j++)if((core[i]>>j&1)!=(core[p[i]]>>p[j]&1))yes=false;
 if(yes){array<int,64> t{};for(int z=0;z<64;z++)for(int i=0;i<6;i++)if(z>>i&1)t[z]|=1<<p[i];perm.push_back(t);}
 }while(next_permutation(p.begin(),p.end()));
 for(int v=2;v>=0;--v)for(int m=0;m<64;m++)if(pc(m)==v&&safe(ext(core,6,m),7))labels.push_back(m);
 for(int m:labels)for(int n:labels)for(int b=0;b<2;b++)if(safe(ext(ext(core,6,m),7,n|(b<<6)),8))pairmask[m][n]|=1<<b;
 cout<<"perms "<<perm.size()<<" labels";for(int i:labels)cout<<" "<<i;cout<<endl;
}
int required;
G ro;
unsigned dom[10],pair0[64][2],triple[64][64][8];
int colmax[11][1024],lb[64],eq[64],hit[10],code[10];
long long alive0,visits[11];
void initJ(){
 initO();
 for(int x:labels){
 for(int i=0;i<int(perm.size());i++){
   if(perm[i][x]<x)lb[x]|=1<<i;if(perm[i][x]==x)eq[x]|=1<<i;
 }
 for(int j=0;j<int(labels.size());j++)for(int b=0;b<2;b++)if(pairmask[x][labels[j]]>>b&1)pair0[x][b]|=1u<<j;
 }
 for(int x:labels)for(int y:labels)for(int b=0;b<2;b++)if(pairmask[x][y]>>b&1){
 G h=ext(ext(core,6,x),7,y|(b<<6));
 for(int v=0;v<4;v++)for(int j=0;j<int(labels.size());j++){
  G g=ext(h,8,labels[j]|v<<6);if(safe(g,9))triple[x][y][b+2*v]|=1u<<j;
 }
 }
}
int wt(unsigned x){return x&16383?2:x&1048575?1:0;}
void dfs(G const&g,int r,int need,int sym,int exc){
 visits[r]++;
 if(r==10){assert(need==0);if(++alive0<3){for(int z:g)cout<<z<<" ";cout<<endl;}return;}
 for(unsigned z=dom[r];z;z&=z-1){
  int x=labels[__builtin_ctz(z)],rem=need-pc(x),ne=exc+(pc(x)==2&&!(x&3));
  if(rem<0||rem>2*(9-r)||ne>3||(lb[x]&sym))continue;
  int suffix=((ro[r]&((1<<r)-1))<<6);G h=ext(g,r+6,x|suffix);
  int cm=0;bool yes=true;
  for(int j=0;j<6;j++){int sc=colmax[r+1][h[j]>>6];if(sc<0){yes=false;break;}cm+=sc;}
  if(!yes||cm<required)continue;
  unsigned save[10];int mx=0;
  for(int j=r+1;j<10;j++){
   save[j]=dom[j];int v=ro[j]>>r&1;
   unsigned cur=dom[j]&pair0[x][v];
   for(int i=0;i<r&&cur;i++)cur&=triple[code[i]][x][(ro[r]>>i&1)+2*(ro[j]>>i&1)+4*v];
   if(!cur)yes=false;
   mx+=wt(cur);dom[j]=cur;
  }
  code[r]=x;
  if(yes&&mx>=rem&&(r<3||safe(h,r+7)))dfs(h,r+1,rem,sym&eq[x],ne);
  for(int j=r+1;j<10;j++)dom[j]=save[j];
 }
}
void solve(G const&g,int E){
 ro={};int p[10]={},used=0;
 for(int i=0;i<10;i++){
  int score=-1,t=-1;for(int j=0;j<10;j++)if(!(used>>j&1)){
   int w=pc(g[j]&used)*16+pc(g[j]);if(w>score){score=w;t=j;}
  }
  p[i]=t;used|=1<<t;for(int j=0;j<i;j++)if(g[t]>>p[j]&1)add(ro,i,j);
 }
 for(auto &s:colmax)fill(s,s+1024,-1);
 for(int m=0;m<1024;m++){
  G h=ext(ro,10,m);if(!safe(h,11))continue;
  for(int r=0;r<=10;r++){int&v=colmax[r][m&((1<<r)-1)];v=max(v,pc(m));}
 }
 fill(dom,dom+10,(1u<<labels.size())-1);required=43-E;
 dfs(core,0,required,65535,0);
}
void gen(G g,int n,int e,int E){
 stage[n-8]++;if(n==10){stage[3]++;solve(g,E);return;}
 int minD=10;for(int i=0;i<n;i++)minD=min(minD,pc(g[i]));
 int lo=n==8?(E-e)/2:E-e;
 int hi=n==8?min((E-e),minD+1):E-e;
 // if last two removed in reverse order, last degree <= previous + 1
 for(int m=0;m<(1<<n);m++){
  int d=pc(m);if(d<lo||d>hi||e+d>(n==8?21:26))continue;
  G h=g;bool ok=true;for(int j=0;j<n;j++){if(m>>j&1)add(h,n,j);if(pc(h[j])<d){ok=false;break;}}
  if(!ok||!safe(h,n+1)||!cliques(h,n+1).empty())continue;
  auto &v=bags[n-8][tag(h,n+1)^(1ULL<<(n+30))];
  for(auto&w:v)if(iso(h,w,n+1)){ok=false;break;}
  if(!ok)continue;
  v.push_back(h);gen(h,n+1,e+d,E);
 }
}
int main(){initJ();for(int E=26;E>=23;E--){
 fill(visits,visits+11,0);for(auto&b:bags)b.clear();fill(stage,stage+4,0);
 for(int e=17;e>=15;e--){if(e+(e*2/8+1)*2+1<E)continue;shells.clear();init(e);
 for(int i=0;i<int(shells.size());i++)if(cliques(shells[i],8).empty())gen(shells[i],8,e,E);
 cout<<E<<" "<<e;for(auto x:stage)cout<<" "<<x;cout<<" visits";for(auto x:visits)cout<<" "<<x;cout<<endl;
 }
}}
