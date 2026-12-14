#include <cstring>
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
 auto cs=cliques(g,k);for(int a:cs)for(int b:cs)if(a<b&&pc(a&b)!=1)return false;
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
int lowerB[]={0,0,0,0,0,0,0,0,16,20,24,29,34};
long long cNodes[17][37],done[17][37],okcount[17][37];
bool final(G const&g,int n){
 auto&v=seen[n][tag(g,n)];for(auto &h:v)if(iso(g,h,n))return false;
 v.push_back(g);return true;
}

unsigned F[16][16]; // canonical larger first
bool admiss(G const&g,int a,int b,unsigned m){
 if(pc(m)>3)return false;
 for(int z=m;z;z&=z-1){
  int x=__builtin_ctz(z);int s=g[x]&(z&(z-1));if(!s)continue;
  if(pc(m)==3)return false;
  if(F[__builtin_ctz(s)][x]&~((1u<<a)|(1u<<b)))return false;
 }
 return true;
}
using T=tuple<int,int,int>;
bool closeF(G const&g){
 memset(F,0,sizeof F);vector<vector<T>>Q;
 for(int i=0;i<16;i++)for(int j=0;j<i;j++)if(g[i]>>j&1){
  int t=g[i]&g[j];for(int k=0;k<16;k++)if(k!=i&&k!=j&&pc(g[k]&t)>=2)F[i][j]|=1<<k;
 }
 for(unsigned m=31;m<65536;){
  bool yes=false;vector<T> q;
  for(int z=m;z&&!yes;z&=z-1){
   int b=__builtin_ctz(z);
   for(int t=z&(z-1);t;t&=t-1){
    int a=__builtin_ctz(t),u=m&~(g[a]|g[b]|(1<<a)|(1<<b));if(!u)continue;
    if(!(g[a]>>b&1)){yes=true;break;}
    if(F[a][b]&u){yes=true;break;}
    for(;u;u&=u-1)q.emplace_back(a,b,u&-u);
   }
  }
  if(!yes)Q.push_back(move(q));
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 bool changed=true;while(changed){
  changed=false;
  int sat[120],cnt=0;
  for(int a=0;a<16;a++)for(int b=0;b<a;b++){
   int m=F[a][b];if(!m)continue;
   if(!admiss(g,a,b,m))return false;
   if(pc(m)==3){for(int i=0;i<cnt;i++)if(sat[i]==m)return false;sat[cnt++]=m;}
   if(pc(m)==2){
    int x=__builtin_ctz(m),y=__builtin_ctz(m&(m-1));
    if((g[x]>>y&1)&&F[y][x]!=((1u<<a)|(1u<<b))){
      F[y][x]|=(1u<<a)|(1u<<b);changed=true;
    }
   }
  }
  for(auto &q:Q){
   bool ok=false;int cnt=0,aa=0,bb=0,ww=0;
   for(auto [a,b,w]:q){
    if(F[a][b]&w){ok=true;break;}
    if(admiss(g,a,b,F[a][b]|w)){
      aa=a;bb=b;ww=w;if(++cnt>=2)break;
    }
   }
   if(ok||cnt>=2)continue;
   if(!cnt)return false;
   F[aa][bb]|=ww;changed=true;
  }
 }
 return true;
}

constexpr int MAXVAR=12800;
L piv[MAXVAR][MAXVAR/64],rowbits[MAXVAR/64];
int xid[256][256],num=0;
bool used[MAXVAR];
void flip(int j){rowbits[j>>6]^=1ULL<<(j&63);}
bool insertrow(){
 for(int k=num>>6;k>=0;k--)while(rowbits[k]){
  int col=k*64+63-__builtin_clzll(rowbits[k]);if(!col)return false;
  if(!used[col]){used[col]=true;memcpy(piv[col],rowbits,(k+1)*sizeof(L));return true;}
  for(int i=0;i<=k;i++)rowbits[i]^=piv[col][i];
 }
 return true;
}
bool lin(G const&g,bool plus){
 vector<int> T;int extn[16][16]={};
 for(int a=0;a<16;a++)for(int b=a+1;b<16;b++)for(int c=b+1;c<16;c++){
  if(pc(g[a]&g[b]&g[c])>=2||(plus&&((F[b][a]>>c|F[c][a]>>b|F[c][b]>>a)&1))){
   T.push_back((1<<a)|(1<<b)|(1<<c));extn[a][b]|=1<<c;extn[a][c]|=1<<b;extn[b][c]|=1<<a;
  }
 }
 num=0;memset(used,0,sizeof used);memset(xid,0,sizeof xid);
 for(int t:T){
  int pid[16]={};
  for(int i=0;i<16;i++)if(!(t>>i&1))for(int j=i+1;j<16;j++)if(!(t>>j&1)){
   if((g[i]>>j&1)&&!(extn[i][j]&~t))continue;
   memset(rowbits,0,((num+5)/64+1)*sizeof(L));
   if(!pid[i])pid[i]=++num;if(!pid[j])pid[j]=++num;
   flip(pid[i]);flip(pid[j]);
   for(int a=t;a;a&=a-1)for(int b=a&(a-1);b;b&=b-1){
    int k=__builtin_ctz(a),m=__builtin_ctz(b);
    int x=16*i+j,y=16*k+m;
    int&v=xid[min(x,y)][max(x,y)];if(!v)v=++num;flip(v);
    if(i<k&&k<j&&j<m)flip(0);
   }
   if(!insertrow())return false;
  }
 }
 return true;
}
int main(int argc,char**){
 if(argc>1){string s;while(cin>>s&&s=="SURVIVOR"){G g;for(auto &v:g)cin>>v;cout<<lin(g,false)<<'\n';}return 0;}
 init(17);for(int i:V{6,13,15,18,20,26,28})allowed.insert(sig(shells[i-1],255));
 string s;long long cs[6]={};
 while(cin>>s&&s=="SURVIVOR"){
  G g;for(auto&x:g)cin>>x;cs[0]++;
  if(!final(g,16))continue;cs[1]++;
  if(!closeF(g))continue;cs[2]++;
  if(!lin(g,true))continue;cs[3]++;
  if(!caps(g,16))continue;cs[4]++;
  cout<<"SURVIVOR";for(auto x:g)cout<<" "<<x;cout<<endl;
 }
 for(long long x:cs)cerr<<x<<" ";cerr<<endl;
}
