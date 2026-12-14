#include "shell.hpp"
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
    if(prev&&(!safe(h,n+1)))continue;
    light(h,n+1,k,rest-1,need-cost,deficit-loss,j,rows);
   }
 }
}
void finish(G g,int k,int gain){
 int need=54-ed(g,8+k),q=8-k;good[k]++;
 if(need<0||need>q*(2+k)+q*(q-1)/2)return;
 V rows;
 if(q){
  int mincost=(need-q*(q-1)/2)-(q-1)*(2+k);
  for(int m=0;m<256;m++)if(pc(m)<=2&&2-pc(m)<=gain-4){
    for(int p=0;p<(1<<k);p++){
      int t=m|(p<<8);
      if(pc(t)<mincost||pc(t)>need)continue;
      G h=g;for(int w=t;w;w&=w-1)add(h,8+k,__builtin_ctz(w));
      if(safe(h,9+k))rows.push_back(t);
    }
  }
  sort(rows.begin(),rows.end(),[](int a,int b){return pc(a)!=pc(b)?pc(a)>pc(b):a<b;});
 }
 light(g,8+k,k,q,need,gain-4,0,rows);
}
void dfs(G g,int r,int last,int gain,V const&sym){
 levels[r]++;maxgain=max(maxgain,gain);
 if(gain>=4)finish(g,r,gain);
 if(r==8)return;
 for(int m:opts)if(m>=last){
   bool canon=true;V st;
   for(int u:sym){int t=syms[u][m];if(t<m){canon=false;break;}if(m==t)st.push_back(u);}
   if(!canon)continue;
   G w=g;for(int i=0;i<8;i++)if(m>>i&1)add(w,i,8+r);
   for(int p=0;p<(1<<r);p++){
     G h=w;for(int j=0;j<r;j++)if(p>>j&1)add(h,8+j,8+r);
     if(ok(h,9+r)&&force(h,9+r)&&cap(h,9+r)&&!bad_five(h.data(),9+r))dfs(h,r+1,m,gain+pc(m)-2,st);
   }
 }
}
int main(int argc,char**argv){
 init(18);
 int s=atoi(argv[1])-1;G g=shells[s];
 V p={0,1,2,3,4,5,6,7},sym;
 do{
  bool a=true;for(int i=0;i<8;i++)for(int j=0;j<i;j++)if((g[i]>>j&1)!=(g[p[i]]>>p[j]&1))a=false;
  if(a){array<int,256>x{};for(int m=0;m<256;m++)for(int i=0;i<8;i++)if(m>>i&1)x[m]|=1<<p[i];
    sym.push_back(syms.size());syms.push_back(x);}
 }while(next_permutation(p.begin(),p.end()));
 for(int m=0;m<256;m++){G h=g;for(int i=0;i<8;i++)if(m>>i&1)add(h,i,8);if(pc(m)>2&&safe(h,9)&&cap(h,9))opts.push_back(m);}
 dfs(g,0,0,0,sym);
 cout<<"shell "<<s+1<<" maxgain "<<maxgain<<" rows";for(int i=0;i<8;i++)cout<<" "<<g[i];cout<<endl;
 assert(s!=0&&s!=2&&s!=3||maxgain<2);assert(s!=4||maxgain<3);
 for(int k=0;k<=8;k++){
  cout<<s+1<<" "<<k<<" "<<levels[k]<<" "<<good[k]<<" alive "<<alive[k]<<" light";for(auto v:vis[k])cout<<" "<<v;cout<<endl;
 }
}
