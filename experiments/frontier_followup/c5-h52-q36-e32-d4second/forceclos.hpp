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
bool closeF(G const&g,int n){
 memset(F,0,sizeof F);vector<vector<T>>Q;
 for(int i=0;i<16;i++)for(int j=0;j<i;j++)if(g[i]>>j&1){
  int t=g[i]&g[j];for(int k=0;k<16;k++)if(k!=i&&k!=j&&pc(g[k]&t)>=2)F[i][j]|=1<<k;
 }
 for(unsigned m=31;m<(1u<<n);){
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
