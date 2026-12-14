constexpr int MAXVAR=5504;
L piv[MAXVAR][MAXVAR/64],rowbits[MAXVAR/64];
int xid[256][256],num=0;
bool pivotUsed[MAXVAR];
void flip(int j){rowbits[j>>6]^=1ULL<<(j&63);}
bool insertrow(){
 for(int k=num>>6;k>=0;k--)while(rowbits[k]){
  int col=k*64+63-__builtin_clzll(rowbits[k]);if(!col)return false;
  if(!pivotUsed[col]){pivotUsed[col]=true;memcpy(piv[col],rowbits,(k+1)*sizeof(L));return true;}
  for(int i=0;i<=k;i++)rowbits[i]^=piv[col][i];
 }
 return true;
}
bool geometricPrefix(G const&g,int n){
 vector<int> T;int extn[16][16]={};
 for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++){
  if(pc(g[a]&g[b]&g[c])>=2||((F[b][a]>>c|F[c][a]>>b|F[c][b]>>a)&1)){
   T.push_back((1<<a)|(1<<b)|(1<<c));extn[a][b]|=1<<c;extn[a][c]|=1<<b;extn[b][c]|=1<<a;
  }
 }
 num=0;memset(pivotUsed,0,sizeof pivotUsed);memset(xid,0,sizeof xid);
 for(int t:T){
  unsigned link[16]={}; int pred[16]; fill(pred,pred+16,-1);
  for(int i=0;i<n;i++)if(!(t>>i&1))for(int j=i+1;j<n;j++)if(!(t>>j&1)){
   if((g[i]>>j&1)&&!(extn[i][j]&~t))continue;
   link[i]|=1<<j;link[j]|=1<<i;
  }
  for(int r=0;r<n;r++)if(pred[r]<0&&link[r]){
    int fifo[16]={r},w=1;pred[r]=r;
    for(int u=0;u<w;u++){
      int a=fifo[u];
      for(unsigned q=link[a];q;q&=q-1){int b=__builtin_ctz(q);if(pred[b]<0){pred[b]=a;fifo[w++]=b;}}
    }
  }
  auto insert_edge=[&](int i,int j){
   if(i>j)swap(i,j);
   for(int a=t;a;a&=a-1)for(int b=a&(a-1);b;b&=b-1){
    int k=__builtin_ctz(a),m=__builtin_ctz(b);
    int x=16*i+j,y=16*k+m;
    int&v=xid[min(x,y)][max(x,y)];if(!v)v=++num;flip(v);
    if(i<k&&k<j&&j<m)flip(0);
   }
  };
  for(int i=0;i<n;i++)for(unsigned q=link[i]&((1<<i)-1);q;q&=q-1){
   int j=__builtin_ctz(q);if(pred[i]==j||pred[j]==i)continue;
   memset(rowbits,0,sizeof(rowbits));
   insert_edge(i,j);
   for(int a=i;pred[a]!=a;a=pred[a])insert_edge(a,pred[a]);
   for(int a=j;pred[a]!=a;a=pred[a])insert_edge(a,pred[a]);
   if(!insertrow())return false;
  }
 }
 return true;
}
