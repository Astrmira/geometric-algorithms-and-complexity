using Col=array<L,16>;
Col colors(G const&g){
 Col x{},y{};
 for(int i=0;i<16;i++)x[i]=pc(g[i]);
 for(int round=0;round<4;round++){
  for(int i=0;i<16;i++){
   L z=1000033ULL*x[i]+97;
   for(int v=g[i];v;v&=v-1){L a=x[__builtin_ctz(v)];z+=(a+65537ULL)*(a+3511ULL);}
   y[i]=z^(z>>21);
  }
  x=y;
 }
 return x;
}
bool iso(G const&g,G const&h,int n){
 auto a=colors(g),b=colors(h);int p[16],c[16]={};
 for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(a[i]==b[j])c[i]|=1<<j;
 auto rec=[&](auto self,int i,int bits)->bool{
  if(i==n)return true;
  for(int z=bits&c[i];z;z&=z-1){int j=__builtin_ctz(z);
   bool ok=true;for(int k=0;k<i;k++)if((g[i]>>k&1)!=(h[j]>>p[k]&1)){ok=false;break;}
   if(ok){p[i]=j;if(self(self,i+1,bits^(1<<j)))return true;}}
 return false;};return rec(rec,0,(1<<n)-1);
}
L tag(G const&g,int n){auto x=colors(g);sort(x.begin(),x.end());L z=0;for(L w:x)z=z*788081523ULL+w;return z;}
