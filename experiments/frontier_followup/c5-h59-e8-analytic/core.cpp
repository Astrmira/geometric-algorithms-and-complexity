#define main inherited_main
#include "base.cpp"
#undef main
int main(){for(int z:masks(62,62,8,true,true)){
 G g{};block(g,0,62);block(g,4,62);cross(g,0,4,z);
 if(!safe(g,8))continue;
 cout<<z<<" ";for(int i=0;i<8;i++)cout<<g[i]<<" ";cout<<endl;
 for(int n=0;n<=4;n++){
  int k=0;for(int m=0;m<256;m++)if(pc(m)==n&&pc(m&15)<=2&&pc(m>>4)<=2){
   G h=g;for(unsigned q=m;q;q&=q-1)add(h,8,__builtin_ctz(q));
   if(safe(h,9)){k++;if(n>=3)cout<<m<<" ";}
  }cout<<"degree "<<n<<" count "<<k<<endl;
 }
}}
