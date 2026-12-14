#include "base.cpp"
int main(){
 int all=0,good=0;
 for(int r=0;r<64;r++)if(pc(r)<=2){
  for(int m:masks(62,r,8,false,true)){
   G g{};block(g,0,62);block(g,4,r);cross(g,0,4,m);
   if(!safe(g,8))continue;
   all++;
   bool improved=false;
   for(unsigned d=1;d<256;d++)if(pc(d)==4&&count4(g,d)==5&&count4(g,d^255)>pc(r))improved=true;
   if(!improved)good++;
  }
 }
 cout<<"low-residual saturated attachments "<<all<<" not improved "<<good<<endl;
 assert(!good);
}
