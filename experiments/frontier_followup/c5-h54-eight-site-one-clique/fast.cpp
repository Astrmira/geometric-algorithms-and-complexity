#include "shell.hpp"
using U=unsigned;
int pair_mask[256][256],may[9][256];V small;
bool dense(G const& g,int n,int size,int cap){
 if(n<size)return false;
 for(U m=(1u<<(size-1))-1;m<(1u<<(n-1));){
  U z=m|(1u<<(n-1));int e=0;
  for(int s=z;s;s&=s-1)e+=pc(g[__builtin_ctz(s)]&z);
  if(e>2*cap)return true;
  U a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return false;
}
bool extra(G const&g,int n){
 return safe(g,n)&&(n>11&&n<16||!dense(g,n,7,14)&&(n<=10||!dense(g,n,8,17)));
}

bool hard;
V opts;
int maxgain;
long long levels[9],good[9],vis[9][9],alive[9];
vector<array<int,256>> syms;
void light(G g,int n,int k,int rest,int need,int deficit,int start,V const &rows){
 vis[k][rest]++;
 if(!rest){assert(need==0);alive[k]++;if(alive[k]<=2){for(auto x:g)cout<<x<<" ";cout<<endl;}return;}
 int prev=n-8-k;
 for(int j=start;j<int(rows.size());j++){
   int m=rows[j],c=pc(m),loss=2-pc(m&255);
   if(need>rest*(c+prev)+rest*(rest-1)/2)break;
   if(deficit<loss||c>need)continue;
   for(int z=0;z<(1<<prev);z++){
    int cost=c+pc(z);
    if(cost>need||(rest==1&&cost!=need))continue;
    G h=g;
    for(int u=m|(z<<(8+k));u;u&=u-1)add(h,n,__builtin_ctz(u));
    if(prev&&(!extra(h,n+1)))continue;
    light(h,n+1,k,rest-1,need-cost,deficit-loss,j,rows);
   }
 }
}
void finish(G g,int k,int gain){
 int need=54-ed(g,8+k),q=8-k;good[k]++;
 if(need<0||need>q*(2+k)+q*(q-1)/2)return;
 V rows;
 if(q){
  if(!hard){
  int mx=-1;
  for(int m:small)if(may[k][m]>=0&&2-pc(m)<=gain-4)mx=max(mx,pc(m)+pc(may[k][m]));
  if(mx<0||q*mx+q*(q-1)/2<need)return;
  int mincost=need-q*(q-1)/2-(q-1)*mx;
  for(int m:small)if(may[k][m]>=0&&2-pc(m)<=gain-4&&pc(m)+pc(may[k][m])>=mincost){
    for(int p=may[k][m];p>=0;p=p?(p-1)&may[k][m]:-1){
      int t=m|(p<<8);
      if(pc(t)<mincost||pc(t)>need)continue;
      G h=g;for(int w=t;w;w&=w-1)add(h,8+k,__builtin_ctz(w));
      if(extra(h,9+k))rows.push_back(t);
    }
  }
  }else{
  int mx=-1;
  V buckets[10];
  int cutoff=(need-q*(q-1)/2+q-1)/q;
  for(int m:small)if(may[k][m]>=0&&2-pc(m)<=gain-4){
    for(int p=may[k][m];p>=0;p=p?(p-1)&may[k][m]:-1){
      int t=m|(p<<8);int c=pc(t);
      if(c<=need)buckets[c].push_back(t);
    }
  }
  for(int c=min(need,k+2);c>=0;c--){
    if(mx<0 ? c<cutoff : c+(q-1)*mx+q*(q-1)/2<need)break;
    for(int t:buckets[c]){
      G h=g;for(int w=t;w;w&=w-1)add(h,8+k,__builtin_ctz(w));
      if(extra(h,9+k)){mx=max(mx,c);rows.push_back(t);}
    }
  }
  }
  sort(rows.begin(),rows.end(),[](int a,int b){return pc(a)!=pc(b)?pc(a)>pc(b):a<b;});
 }
 light(g,8+k,k,q,need,gain-4,0,rows);
}
void dfs(G g,int r,int last,int gain,V const&sym,int prev=0){
 levels[r]++; if((levels[r]&65535)==0)cerr<<r<<" "<<levels[r]<<endl;maxgain=max(maxgain,gain);
 if(gain>=4)finish(g,r,gain);
 if(r==8)return;
 int need=54-ed(g,r+8),left=7-r;
 for(int m:opts)if(may[r][m]>=0&&(last==0||pc(m)<pc(last)||(pc(m)==pc(last)&&m>=last))){
   int minp=need-(left+1)*pc(m)-left*(r+1)-left*(left-1)/2;
   if(pc(may[r][m])<minp)continue;
   bool canon=true;V st;
   for(int u:sym){int t=syms[u][m];if(t<m){canon=false;break;}if(m==t)st.push_back(u);}
   if(!canon)continue;
   G w=g;for(int i=0;i<8;i++)if(m>>i&1)add(w,i,8+r);
   for(int j=0;j<256;j++){
      int t=pair_mask[m][j];
      may[r+1][j]=t==0?-1:(may[r][j]|((t>>1)<<r));
   }
   for(int p=may[r][m];p>=0;p=p?(p-1)&may[r][m]:-1){
     if(pc(p)<minp||pc(m)+pc(p)>need)continue;
     if(hard&&last&&pc(last)==pc(m)&&last==m&&(p&((1u<<(r-1))-1))<prev)continue;
     G h=w;for(int j=0;j<r;j++)if(p>>j&1)add(h,8+j,8+r);
     if(extra(h,9+r))dfs(h,r+1,m,gain+pc(m)-2,st,p);
   }
 }
}
int main(int argc,char**argv){
 init(17);
 for(int si=1;si<argc;++si){int s=atoi(argv[si])-1;hard=(s==2);fill(alive,alive+9,0);for(auto &r:vis)fill(r,r+9,0); G g=shells[s]; if(choose4(g,8)!=6)continue;maxgain=0;opts.clear();syms.clear();fill(levels,levels+9,0);fill(good,good+9,0);
 V p={0,1,2,3,4,5,6,7},sym;
 do{
  bool a=true;for(int i=0;i<8;i++)for(int j=0;j<i;j++)if((g[i]>>j&1)!=(g[p[i]]>>p[j]&1))a=false;
  if(a){array<int,256>x{};for(int m=0;m<256;m++)for(int i=0;i<8;i++)if(m>>i&1)x[m]|=1<<p[i];
    sym.push_back(syms.size());syms.push_back(x);}
 }while(next_permutation(p.begin(),p.end()));
 for(int m=0;m<256;m++){G h=g;for(int i=0;i<8;i++)if(m>>i&1)add(h,i,8);if(pc(m)>2&&safe(h,9)&&cap(h,9))opts.push_back(m);}
 small.clear();for(int m=0;m<256;m++)if(pc(m)<=2)small.push_back(m);
 for(int m:opts)for(int j=0;j<256;j++){
  G h=g;for(int i=0;i<8;i++){if(m>>i&1)add(h,i,8);if(j>>i&1)add(h,i,9);}
  int b=extra(h,10)?1:0;add(h,8,9);if(extra(h,10))b|=2;
  pair_mask[m][j]=b;
 }
 cout<<"start "<<s+1<<" "<<opts.size()<<endl;dfs(g,0,0,0,sym);
 cout<<"shell "<<s+1<<" maxgain "<<maxgain<<" rows";for(int i=0;i<8;i++)cout<<" "<<g[i];cout<<endl;
for(int k=0;k<=8;k++){cout<<k<<" "<<levels[k]<<" "<<good[k]<<" "<<alive[k]<<" steps";for(auto v:vis[k])cout<<" "<<v;cout<<endl;}}}
