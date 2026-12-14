#include "shell.hpp"
int main(){
 init(17);assert(shells.size()==39);
 for(int i=0;i<39;i++){
  auto &g=shells[i];int md=8;for(int j=0;j<8;j++)md=min(md,pc(g[j]));
  cout<<i+1<<" "<<cliques(g,8).size()<<" "<<md<<endl;
 }
}
