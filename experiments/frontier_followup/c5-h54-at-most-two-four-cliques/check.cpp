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
int pair0[1024][1024],row[7];
void dfs(G g,int r,int need,int last,V const&syms){
 paths[r]++;int cnt=16-n-r;
 if(!cnt){assert(!need);if(paths[r]<=2){for(auto v:g)cout<<v<<" ";cout<<endl;}return;}
 int cap=cnt<=4?cnt*(cnt-1)/2:cnt==5?8:cnt==6?11:14;
 for(int z=last;z<int(opts.size());z++){
  int m=opts[z],d=pc(m);
  if(d>need)continue;
  if(need>cnt*(d+r)+cap)break;
  bool yes=true;int lo=0,hi=0;
  for(int j=0;j<r;j++){
    int c=pair0[row[j]][m];if(!c){yes=false;break;}
    if(c==2)lo|=1<<j;if(c&2)hi|=1<<j;
  }
  if(!yes||pc(hi)<need-(cnt-1)*(d+r)-cap-d)continue;
  V st;for(int s:syms){int u=perms[s][m];if(u<m){yes=false;break;}if(u==m)st.push_back(s);}
  if(!yes)continue;
  row[r]=m;
  for(int t=hi;t>=0;t=t?(t-1)&hi:-1){
   int e=need-d-pc(t);if((t&lo)!=lo||e<0||e>(cnt-1)*(d+r)+cap)continue;
   G h=extend(g,n+r,m|(t<<n));
   if(r>=2&&!safe(h,n+r+1))continue;
   dfs(h,r+1,e,z,st);
  }
 }
}
void go(G g,int k){
 n=k;tag0++;cout<<"core "<<tag0<<" "<<n<<" "<<ed(g,n);
 if(!safe(g,n)||!caps(g,n)){cout<<" rejected"<<endl;return;}
 symmetries(g);V st;for(int i=0;i<int(perms.size());i++)st.push_back(i);
 opts.clear();for(int x=0;x<(1<<n);x++){G h=extend(g,n,x);if(safe(h,n+1)&&caps(h,n+1))opts.push_back(x);}
 sort(opts.begin(),opts.end(),[](int a,int b){return pc(a)>pc(b)||(pc(a)==pc(b)&&a<b);});
 cout<<" sym "<<st.size()<<" rows";for(int w=0;w<=6;w++){int cnt=0;for(int m:opts)cnt+=pc(m)==w;cout<<" "<<cnt;}cout<<endl;
 for(int x:opts)for(int y:opts){
  G h=extend(extend(g,n,x),n+1,y);int v=safe(h,n+2);add(h,n,n+1);if(safe(h,n+2))v|=2;
  pair0[x][y]=v;
 }
 fill(paths,paths+8,0);dfs(g,0,54-ed(g,n),0,st);
 cout<<"paths";for(long long v:paths)cout<<" "<<v;cout<<endl;
}
int main(){
 init(17);for(int i:V{6,13,15,18,20,26,28})allowed.insert(sig(shells[i-1],255));
 G s{};link(s,{0,1,2,3});link(s,{0,4,5,6});link(s,{0,7,8,9});
 go(s,10);add(s,1,4);go(s,10);
 for(int a=0;a<2;a++){G h=s;add(h,1+a,7);go(h,10);}
 for(int k=0;k<=3;k++){G h=s;add(h,1+(k>=1),7);add(h,4+(k>=2),7+(k>=3));go(h,10);}
 G t{};link(t,{0,1,3,4});link(t,{1,2,5,6});link(t,{2,0,7,8});go(t,9);
}
