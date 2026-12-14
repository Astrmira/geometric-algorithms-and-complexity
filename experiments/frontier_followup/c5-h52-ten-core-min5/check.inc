int main(int argc,char**argv){
 int n=atoi(argv[1]);
 int p=0,r=0;
 G g{};
 while(cin>>g[0]){
 for(int i=1;i<n;i++)cin>>g[i];
 p++;
 if(!closeF(g,n)||!lin(g,true,n))continue;
 bool okk=true;
 for(int j=1;j<(1<<n);j++)if(pc(j)==4){
 int z=(1<<n)-1;for(int i=j;i;i&=i-1)z&=g[__builtin_ctz(i)];
 if(pc(z)>=5)okk=false;
 }
 if(!okk)continue;
 r++;for(int j=0;j<n;j++)cout<<g[j]<<" ";cout<<endl;
 }
 cerr<<p<<" "<<r<<endl;
}
