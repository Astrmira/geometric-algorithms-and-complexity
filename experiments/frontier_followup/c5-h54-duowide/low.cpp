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
int n;
void link(G&g,V v){for(int i:v)for(int j:v)if(j<i)add(g,i,j);}
bool caps(G const&g,int k){
 auto cs=cliques(g,k);if(cs.size()>2)return false;for(int a:cs)for(int b:cs)if(a<b&&pc(a&b)!=1)return false;
 for(int mask=0;mask<(1<<k);mask++)if(pc(mask)==8||pc(mask)==7){
  int e=0,c=0;for(int a:cs)if((a&mask)==a)c++;
  for(int z=mask;z;z&=z-1)e+=pc(g[__builtin_ctz(z)]&mask);e/=2;
  if(pc(mask)==7&&e>14-(c>=2))return false;
  if(pc(mask)==8&&(e>17-(c>=2)||(e==17&&c&&!allowed.count(sig(g,mask)))))return false;
 }
 return true;
}
void symmetries(G const&g){
 perms.clear();int p[11]={};auto rec=[&](auto self,int i,int avail)->void{
 if(i==n){array<int,1024>x{};for(int m=1;m<(1<<n);m++)x[m]=x[m&(m-1)]|(1<<p[__builtin_ctz(m)]);perms.push_back(x);return;}
 for(int v=avail;v;v&=v-1){
 int j=__builtin_ctz(v);if(pc(g[i])!=pc(g[j]))continue;
 bool ok=true;for(int k=0;k<i;k++)if((g[i]>>k&1)!=(g[j]>>p[k]&1)){ok=false;break;}
 if(ok){p[i]=j;self(self,i+1,avail^(1<<j));}}
 };rec(rec,0,(1<<n)-1);
}
G extend(G h,int i,int m){for(int z=m;z;z&=z-1)add(h,i,__builtin_ctz(z));return h;}
V opts;

int B[]={0,0,1,3,5,8,10,14,17,21},basecost;
bool extra(G const&g,int k){
 if(!safe(g,k))return false;
 if(k<=10)return caps(g,k);
 int z=g[k-1];
 for(int a=z;a;a&=a-1)for(int b=(a&(a-1))&g[__builtin_ctz(a)];b;b&=b-1)if((b&(b-1))&g[__builtin_ctz(b)])return false;
 return true;
}
int pair_mask[128][128],may[10][128];V small;
bool hard;

int maxgain;
long long levels[10],good[10],vis[10][10],alive[10];

void light(G g,int n,int k,int rest,int need,int deficit,int start,V const &rows){
 vis[k][rest]++;
 if(!rest){assert(need==0);alive[k]++;if(alive[k]<=2){for(auto x:g)cout<<x<<" ";cout<<endl;}return;}
 int prev=n-7-k;
 for(int j=start;j<int(rows.size());j++){
   int m=rows[j],c=pc(m),loss=2-pc(m&127);
   if(need>rest*(c+prev)+B[rest])break;
   if(deficit<loss||c>need)continue;
   for(int z=0;z<(1<<prev);z++){
    int cost=c+pc(z);
    if(cost>need||(rest==1&&cost!=need))continue;
    G h=g;
    for(int u=m|(z<<(7+k));u;u&=u-1)add(h,n,__builtin_ctz(u));
    if(prev&&(!extra(h,n+1)))continue;
    light(h,n+1,k,rest-1,need-cost,deficit-loss,j,rows);
   }
 }
}
void finish(G g,int k,int gain){
 int need=54-ed(g,7+k),q=9-k;good[k]++;
 if(need<0||need>q*(2+k)+B[q])return;
 V rows;
 if(q){
  {
  int mx=-1;
  V buckets[11];
  int cutoff=(need-B[q]+q-1)/q;
  for(int m:small)if(may[k][m]>=0&&2-pc(m)<=gain-basecost){
    for(int p=may[k][m];p>=0;p=p?(p-1)&may[k][m]:-1){
      int t=m|(p<<7);int c=pc(t);
      if(c<=need)buckets[c].push_back(t);
    }
  }
  for(int c=min(need,k+2);c>=0;c--){
    if(mx<0 ? c<cutoff : c+(q-1)*mx+B[q]<need)break;
    for(int t:buckets[c]){
      G h=g;for(int w=t;w;w&=w-1)add(h,7+k,__builtin_ctz(w));
      if(extra(h,8+k)){mx=max(mx,c);rows.push_back(t);}
    }
  }
  }
  sort(rows.begin(),rows.end(),[](int a,int b){return pc(a)!=pc(b)?pc(a)>pc(b):a<b;});
 }
 light(g,7+k,k,q,need,gain-basecost,0,rows);
}
void dfs(G g,int r,int last,int gain,V const&sym,int prev=0){
 levels[r]++; maxgain=max(maxgain,gain);
 if(gain>=basecost)finish(g,r,gain);
 if(r==9)return;
 int need=54-ed(g,r+7),left=8-r;
 for(int m:opts)if(may[r][m]>=0&&(last==0||pc(m)<pc(last)||(pc(m)==pc(last)&&m>=last))){
   int minp=need-(left+1)*pc(m)-left*(r+1)-B[left];
   if(pc(may[r][m])<minp)continue;
   bool canon=true;V st;
   for(int u:sym){int t=perms[u][m];if(t<m){canon=false;break;}if(m==t)st.push_back(u);}
   if(!canon)continue;
   G w=g;for(int i=0;i<7;i++)if(m>>i&1)add(w,i,7+r);
   for(int j=0;j<128;j++){
      int t=pair_mask[m][j];
      may[r+1][j]=t==0?-1:(may[r][j]|((t>>1)<<r));
   }
   for(int p=may[r][m];p>=0;p=p?(p-1)&may[r][m]:-1){
     if(pc(p)<minp||pc(m)+pc(p)>need)continue;
     if(hard&&last&&pc(last)==pc(m)&&last==m&&(p&((1u<<(r-1))-1))<prev)continue;
     G h=w;for(int j=0;j<r;j++)if(p>>j&1)add(h,7+j,7+r);
     if(extra(h,8+r))dfs(h,r+1,m,gain+pc(m)-2,st,p);
   }
 }
}

int main(int argc,char**argv){
 init(17);for(int i:V{6,13,15,18,20,26,28})allowed.insert(sig(shells[i-1],255));
 G g{};link(g,{0,1,2,3});link(g,{0,4,5,6});basecost=3;
 add(g,1,4);basecost=5;
 n=7;hard=true;symmetries(g);V sym;for(int i=0;i<int(perms.size());i++)sym.push_back(i);
 for(int m=0;m<128;m++)if(pc(m)<=2)small.push_back(m);else if(extra(extend(g,7,m),8))opts.push_back(m);
 for(int m:opts)for(int j=0;j<128;j++){
  G h=extend(extend(g,7,m),8,j);int b=extra(h,9)?1:0;add(h,7,8);if(extra(h,9))b|=2;
  pair_mask[m][j]=b;
 }
 cout<<"start "<<basecost<<" "<<opts.size()<<endl;dfs(g,0,0,0,sym);
 cout<<"maxgain "<<maxgain<<endl;
 for(int k=0;k<=9;k++){cout<<k<<" "<<levels[k]<<" "<<good[k]<<" "<<alive[k]<<" steps";for(auto v:vis[k])cout<<" "<<v;cout<<endl;}
}
