#include "shell.hpp"
using L=unsigned long long;using Wide=__uint128_t;int ctz(Wide x){return L(x)?__builtin_ctzll(L(x)):64+__builtin_ctzll(L(x>>64));}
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
V labels;int pairmask[128][128];
vector<array<int,128>> perm;
G ext(G h,int site,int mask){for(int z=mask;z;z&=z-1)add(h,site,__builtin_ctz(z));return h;}
int bridge=0;
void initO(){
 block(core,0,63);for(int i:{4,5,6}){add(core,i,0);for(int j=4;j<i;j++)add(core,i,j);}
 if(bridge)add(core,1,4);
 array<int,7> p={0,1,2,3,4,5,6};do{
 bool yes=true;for(int i=0;i<7;i++)for(int j=0;j<i;j++)if((core[i]>>j&1)!=(core[p[i]]>>p[j]&1))yes=false;
 if(yes){array<int,128> t{};for(int z=0;z<128;z++)for(int i=0;i<7;i++)if(z>>i&1)t[z]|=1<<p[i];perm.push_back(t);}
 }while(next_permutation(p.begin(),p.end()));
 for(int v=4-bridge;v>=0;--v)for(int m=0;m<128;m++)if(pc(m)==v&&safe(ext(core,7,m),8))labels.push_back(m);
 for(int m:labels)for(int n:labels)for(int b=0;b<2;b++)if(safe(ext(ext(core,7,m),8,n|(b<<7)),9))pairmask[m][n]|=1<<b;
 cout<<"perms "<<perm.size()<<" labels";for(int i:labels)cout<<" "<<i;cout<<endl;
}
int required;
G ro;
Wide dom[10],pair0[128][2],triple[128][128][8];
int colmax[11][1024],code[10];Wide lb[128],eq[128];
long long alive0,visits[11];
void initJ(){
 initO();
 for(int x:labels){
 for(int i=0;i<int(perm.size());i++){
   if(perm[i][x]<x)lb[x]|=Wide(1)<<i;if(perm[i][x]==x)eq[x]|=Wide(1)<<i;
 }
 for(int j=0;j<int(labels.size());j++)for(int b=0;b<2;b++)if(pairmask[x][labels[j]]>>b&1)pair0[x][b]|=Wide(1)<<j;
 }
 for(int x:labels)for(int y:labels)for(int b=0;b<2;b++)if(pairmask[x][y]>>b&1){
 G h=ext(ext(core,7,x),8,y|(b<<7));
 for(int v=0;v<4;v++)for(int j=0;j<int(labels.size());j++){
  G g=ext(h,9,labels[j]|v<<7);if(safe(g,10)&&cliques(g,10).size()==2)triple[x][y][b+2*v]|=Wide(1)<<j;
 }
 }
}
int wt(Wide x){return x?pc(labels[ctz(x)]):0;}
void dfs(G const&g,int r,int need,Wide sym){
 visits[r]++;
 if(r==9){assert(need==0);if(++alive0<3){for(int z:g)cout<<z<<" ";cout<<endl;}return;}
 for(Wide z=dom[r];z;z&=z-1){
  int x=labels[ctz(z)],rem=need-pc(x);
  if(rem<0||rem>(4-bridge)*(8-r)||(lb[x]&sym))continue;
  int suffix=((ro[r]&((1<<r)-1))<<7);G h=ext(g,r+7,x|suffix);
  int cm=0;bool yes=true;
  for(int j=0;j<7;j++){int sc=colmax[r+1][h[j]>>7];if(sc<0){yes=false;break;}cm+=sc;}
  if(!yes||cm<required)continue;
  Wide save[10];int mx=0;
  for(int j=r+1;j<9;j++){
   save[j]=dom[j];int v=ro[j]>>r&1;
   Wide cur=dom[j]&pair0[x][v];
   for(int i=0;i<r&&cur;i++)cur&=triple[code[i]][x][(ro[r]>>i&1)+2*(ro[j]>>i&1)+4*v];
   if(!cur)yes=false;
   mx+=wt(cur);dom[j]=cur;
  }
  code[r]=x;
  if(yes&&mx>=rem&&(r<3||(safe(h,r+8)&&cliques(h,r+8).size()==2)))dfs(h,r+1,rem,sym&eq[x]);
  for(int j=r+1;j<9;j++)dom[j]=save[j];
 }
}
void solve(G const&g,int E){
 ro={};int p[10]={},used=0;
 for(int i=0;i<9;i++){
  int score=-1,t=-1;for(int j=0;j<9;j++)if(!(used>>j&1)){
   int w=pc(g[j]&used)*16+pc(g[j]);if(w>score){score=w;t=j;}
  }
  p[i]=t;used|=1<<t;for(int j=0;j<i;j++)if(g[t]>>p[j]&1)add(ro,i,j);
 }
 for(auto &s:colmax)fill(s,s+1024,-1);
 for(int m=0;m<512;m++){
  G h=ext(ro,9,m);if(!safe(h,10)||!cliques(h,10).empty())continue;
  for(int r=0;r<=9;r++){int&v=colmax[r][m&((1<<r)-1)];v=max(v,pc(m));}
 }
 fill(dom,dom+10,(Wide(1)<<labels.size())-1);required=42-E-bridge;
 dfs(core,0,required,~Wide(0));
}
void gen(G g,int n,int e,int E){
 stage[n-8]++;if(n==9){stage[3]++;solve(g,E);return;}
 int minD=10;for(int i=0;i<n;i++)minD=min(minD,pc(g[i]));
 int lo=E-e;
 int hi=min(E-e,minD+1);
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
int main(int argc,char**argv){
 initJ();vector<G> cache[18];bool done[18]={};
 int lo=argc>1?atoi(argv[1]):6,hi=argc>2?atoi(argv[2]):18;
 for(int E=lo;E<=hi;E++){
 fill(visits,visits+11,0);for(auto&b:bags)b.clear();fill(stage,stage+4,0);
 for(int e=min(E,17);e>=E-2*E/9;e--){
 if(!done[e]){shells.clear();init(e);for(auto&g:shells)if(cliques(g,8).empty())cache[e].push_back(g);done[e]=true;}
 for(auto&g:cache[e])gen(g,8,e,E);
 cout<<E<<" "<<e;for(auto x:stage)cout<<" "<<x;cout<<" visits";for(auto x:visits)cout<<" "<<x;cout<<endl;
 }
 }
}
