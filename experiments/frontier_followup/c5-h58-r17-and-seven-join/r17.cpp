#include "base.cpp"
int main(){for(int b:{30,39}){int n=0;for(int m:masks(62,b,8,false,true)){
 G g{};block(g,0,62);block(g,4,b);cross(g,0,4,m);if(!safe(g,8))continue;
 bool bad=false;for(unsigned s:QUAD)if(s<=255&&count4(g,s)==5&&count4(g,255^s)==5)bad=true;
 if(!bad){n++;cout<<m<<": ";for(int i=0;i<8;i++)cout<<g[i]<<" ";cout<<endl;}
} cout<<b<<" "<<n<<endl;}}
