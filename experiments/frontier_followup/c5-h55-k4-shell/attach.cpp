#include "base.cpp"
using Key=vector<int>;
map<Key,vector<G>> rep;
bool iso(G const&g,G const&h){
 auto rec=[&](auto&& self,int i,int used,int*p)->bool{
  if(i==12)return true;
  for(int j=0;j<12;j++)if(!(used>>j&1)&&pc(g[i])==pc(h[j])){
   bool yes=true;for(int k=0;k<i;k++)if(((g[i]>>k)&1)!=((h[j]>>p[k])&1)){yes=false;break;}
   if(!yes)continue;p[i]=j;if(self(self,i+1,used|(1<<j),p))return true;
  }
  return false;
 };int p[12];return rec(rec,0,0,p);
}
bool novel(G const&g){
 Key k;
 for(int i=0;i<12;i++)for(int j=0;j<i;j++){
  int a=pc(g[i]),b=pc(g[j]);if(a>b)swap(a,b);
  k.push_back(10000*a+100*b+10*pc(g[i]&g[j])+((g[i]>>j)&1));
 }
 sort(k.begin(),k.end());auto&v=rep[k];
 for(auto&h:v)if(iso(g,h))return false;
 v.push_back(g);return true;
}
long long visits[5],surv=0;
V pool[13]; int E;
void rec(G const&g,int i,int left,int prev,int lim,unsigned once,unsigned twice){
 visits[i]++;
 if(i==4){
  if(!left&&all(g,16)&&touch12(g)){surv++;if(surv){cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<endl;}}
  return;
 }
 for(int d=min(prev,left);d*(4-i)>=left;d--){
  for(int m:pool[d]){
   if((d==prev&&m>lim)||(m&twice))continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12+i,__builtin_ctz(w));
   for(int j=0;j<i;j++)add(h,12+i,12+j);
   if(all(h,13+i))rec(h,i+1,left-d,d,m,once|m,twice|(once&m));
  }
 }
}
int main(int argc,char**argv){
 E=atoi(argv[1]);int rows=0,n=0;
 G g{};
 while(cin>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  rows++;assert(ed(g,12)==E&&all(g,12));
  if(!novel(g))continue;
  n++;
  for(auto&v:pool)v.clear();
  for(int m=0;m<4096;m++){bool viable=true;for(int z=0;z<12;z++)if(pc(m)>33-E+pc(g[z])+((m>>z)&1))viable=false;if(!viable)continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12,__builtin_ctz(w));
   if(all(h,13))pool[pc(m)].push_back(m);
  }
  rec(g,0,49-E,12,4096,0,0);
  if(n%100==0)cerr<<n<<" "<<rows<<" "<<visits[1]<<" "<<visits[2]<<" "<<visits[3]<<endl;
 }
 cout<<"E "<<E<<" rows "<<rows<<" unique "<<n<<" visits ";for(auto x:visits)cout<<x<<" ";cout<<"survivors "<<surv<<endl;
}
