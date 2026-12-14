#include "base.cpp"
int main(){
 G g{};
 for(int u:{0,8}){
  for(int i=0;i<4;i++)for(int j=4;j<8;j++)add(g,i+u,j+u);
  add(g,u,u+1);add(g,u+2,u+3);
 }
 for(int i=0;i<4;i++)add(g,i+4,i+8),add(g,i,i+12);
 long long total=0,ok=0;
 for(int z=0;z<16;z++){
  G h=g;
  for(int i=0;i<2;i++)for(int j=0;j<2;j++)for(int a=0;a<2;a++)add(h,i*2+a,8+j*2+(a^(z>>(2*i+j)&1)));
  array<int,4> p{0,1,2,3};
  do{
   G q=h;
   for(int i=0;i<4;i++)add(q,i+4,p[i]+12);
   assert(ed(q,16)==56);
   total++;if(safe(q,16)){ok++;if(ok<3){for(auto a:q)cout<<a<<" ";cout<<endl;}}
  }while(next_permutation(p.begin(),p.end()));
 }
 cout<<total<<" "<<ok<<endl;
}
