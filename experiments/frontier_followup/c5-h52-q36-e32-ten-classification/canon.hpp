vector<array<int,1024>> perms;
void group(){
 perms.clear();
 array<int,10> p{};for(int i=0;i<10;i++)p[i]=i;
 do{
  bool ok=true;
  for(int i=0;i<10&&ok;i++)for(int j=0;j<i;j++)
   if(((core[i]>>j)^(core[p[i]]>>p[j]))&1){ok=false;break;}
  if(!ok)continue;
  array<int,1024> tr{};
  for(int m=1;m<1024;m++)tr[m]=tr[m&(m-1)]|(1<<p[__builtin_ctz(m)]);
  perms.push_back(tr);
 }while(next_permutation(p.begin(),p.end()));
}
bool canon(int i,int j){
 for(auto const&tr:perms)if(tr[mrows[j]]>mrows[j]){
  int k=0;for(;k<i;k++)if(tr[mrows[chosen[k]]]!=mrows[chosen[k]])break;
  if(k==i)return false;
 }
 return true;
}
