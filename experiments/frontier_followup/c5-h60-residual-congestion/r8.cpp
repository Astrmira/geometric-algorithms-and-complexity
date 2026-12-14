#define main inherited_main
#include "ddbase.cpp"
#undef main
int main(){
 V types;
 for(int c=0;c<64;c++)if(pc(c)<=4){
  G g{};block(g,0,c);array<int,4>p{0,1,2,3};bool ok=true;
  do{int q=0,k=0;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++,k++)if(g[p[i]]>>p[j]&1)q|=1<<k;if(q<c)ok=false;}while(next_permutation(p.begin(),p.end()));
  if(ok)types.push_back(c);
 }
 for(int E=14;E<=16;E++){
  int n=0,bip=0,zero1=0,two1=0,disabled=0;
  for(int a:types)for(int b:types){int c=E-pc(a)-pc(b);
   if(c>8||pc(a)<pc(b))continue;
   for(int z:normal(masks(a,b,c,pc(a)==pc(b),true),a,b)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,z);
    if(!df(g,8)||!safe(g,8)||choose4(g,8)>pc(a))continue;n++;
    bool found=0;
    for(int m=0;m<256;m++)if(pc(m)==4){
     int yes=1;for(int i=0;i<8;i++)if(g[i]&((m>>i&1)?m:(255^m)))yes=0;
     if(yes){found=1;break;}
    }
    bip+=found;
    V T;
    for(int i=0;i<8;i++)for(int j=0;j<i;j++)for(int k=0;k<j;k++)
     if(pc(g[i]&g[j]&g[k])>=4)T.push_back((1<<i)|(1<<j)|(1<<k));
    zero1+=T.empty(); bool two=false;
    for(int x:T)for(int y:T)if(!(x&y))two=true;
    two1+=two;
    if(!found||(E==14&&T.empty())){
     for(int i=0;i<8;i++)cout<<g[i]<<" ";cout<<"E"<<E<<" bip"<<found<<" T"<<T.size()<<endl;
    }
   }
  }cout<<"E "<<E<<" orbits "<<n<<" bip4x4 "<<bip<<" noTrip "<<zero1<<" disjointTrip "<<two1<<endl;
 }
}
