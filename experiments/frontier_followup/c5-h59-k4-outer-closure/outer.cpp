#include "base.cpp"
V single(V const&a,int b){
 auto p=aut(b); V r;
 for(int m:a){
  bool f=true;
  for(auto&i:p){int z=0;for(int j=0;j<4;j++)z|=((m>>(4*j))&15)<<(4*i[j]);if(z<m){f=false;break;}}
  if(f)r.push_back(m);
 }
 return r;
}
int main(int argc,char**argv){
 int E=atoi(argv[1]);assert(E>=34&&E<=36);
 map<tuple<int,int,int,bool,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both,bool half=false)->V const&{
  auto k=make_tuple(a,b,e,both,half);auto it=store.find(k);
  if(it==store.end()){V r;for(int m:masks(a,b,e,both,false)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);
    if(all(g,8)&&choose4(g,8)<=pc(a))r.push_back(m);
  }it=store.emplace(k,half?single(r,a):r).first;}
  return it->second;
 };
 const V types={63,62,30,39,7,11,19,3,12,1,0};
 long long charts=0,valid=0;
 for(int a:types)for(int b:types)for(int c:types){
  int da=pc(a),db=pc(b),dc=pc(c),e=E-da-db-dc;
  if(da<db||db<dc||e>24)continue;
  for(int bc=e-16;bc<=8;bc++){
   long long h=0;
   for(int m:normal(M(b,c,bc,db==dc),b,c)){
    G B{};block(B,0,a);block(B,4,b);block(B,8,c);cross(B,4,8,m);
    for(int ab=e-bc-8;ab<=8;ab++){
     int ac=e-bc-ab;
     for(int u:M(a,b,ab,da==db,true)){
      G H=B;cross(H,0,4,u);
      for(int v:M(a,c,ac,da==dc)){
       charts++;G g=H;cross(g,0,8,v);
       if(!all(g,12)||(da<6&&choose4(g,12)>da))continue;
       h++;valid++;
       for(int t=0;t<12;t++)cout<<g[t]<<" ";cout<<'\n';
      }
     }
    }
   }
   if(h)cerr<<"profile "<<a<<","<<b<<","<<c<<" BC="<<bc<<" count "<<h<<endl;
  }
 }
 cerr<<"charts "<<charts<<" all survivors "<<valid<<endl;
}
