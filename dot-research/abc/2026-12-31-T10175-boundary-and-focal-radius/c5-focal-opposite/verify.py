from fractions import Fraction as F
from itertools import combinations as C
import json
D=json.loads("{\"opposite\":{\"P\":[[-60,49],[44,-11],[-17,8],[-51,-68],[-30,55],[1,-15],[7,-63],[18,-2],[-5,16],[56,1]],\"configs\":[{\"typ\":\"doublefocal\",\"scales\":[\"1\",\"1\"],\"K\":[\"1\",\"-1\"],\"qplus\":[\"0\",\"2\"],\"qminus\":[\"2\",\"0\"],\"h\":\"1/100000000\",\"witness\":[{\"triple\":[0,2,3],\"sigma\":1,\"aff\":[\"3026/25\",\"1183/25\",\"7031/50\"]},{\"triple\":[1,4,9],\"sigma\":1,\"aff\":[\"-5633/50\",\"-5358/25\",\"58897/25\"]},{\"triple\":[5,6,7],\"sigma\":-1,\"aff\":[\"-2118/25\",\"-611/50\",\"-13813/50\"]},{\"triple\":[0,4,8],\"sigma\":1,\"aff\":[\"-53/5\",\"-129\",\"3626/5\"]},{\"triple\":[1,3,5],\"sigma\":1,\"aff\":[\"722/25\",\"5493/50\",\"-15303/50\"]},{\"triple\":[2,7,8],\"sigma\":1,\"aff\":[\"343/50\",\"-2086/25\",\"-1501/5\"]},{\"triple\":[0,8,9],\"sigma\":1,\"aff\":[\"-362/25\",\"-6749/50\",\"4707/5\"]},{\"triple\":[1,3,6],\"sigma\":1,\"aff\":[\"-281/5\",\"1106/5\",\"14633/5\"]},{\"triple\":[2,5,6],\"sigma\":-1,\"aff\":[\"199/5\",\"34/5\",\"219/5\"]},{\"triple\":[2,7,9],\"sigma\":1,\"aff\":[\"-71/10\",\"-921/25\",\"441/10\"]},{\"triple\":[4,5,8],\"sigma\":-1,\"aff\":[\"-59/5\",\"-34\",\"-503\"]},{\"triple\":[0,4,9],\"sigma\":1,\"aff\":[\"-1004/25\",\"-9853/50\",\"24421/10\"]},{\"triple\":[1,7,8],\"sigma\":-1,\"aff\":[\"-606/5\",\"-392/5\",\"597\"]},{\"triple\":[2,3,4],\"sigma\":-1,\"aff\":[\"466/5\",\"369/25\",\"9087/50\"]},{\"triple\":[0,3,6],\"sigma\":1,\"aff\":[\"15769/50\",\"10833/50\",\"87552/25\"]},{\"triple\":[2,8,9],\"sigma\":1,\"aff\":[\"-176/5\",\"-678/5\",\"1783/5\"]},{\"triple\":[0,2,4],\"sigma\":1,\"aff\":[\"207\",\"-47/5\",\"3377/5\"]},{\"triple\":[3,5,7],\"sigma\":1,\"aff\":[\"156/5\",\"531/5\",\"-2224/5\"]},{\"triple\":[1,5,6],\"sigma\":1,\"aff\":[\"-51/5\",\"132\",\"2212/5\"]},{\"triple\":[1,5,7],\"sigma\":1,\"aff\":[\"81/25\",\"427/25\",\"-4974/25\"]},{\"triple\":[1,6,7],\"sigma\":-1,\"aff\":[\"-5529/50\",\"-587/50\",\"-1638/25\"]},{\"triple\":[4,8,9],\"sigma\":1,\"aff\":[\"-4041/5\",\"-7384/5\",\"95373/5\"]},{\"triple\":[0,2,5],\"sigma\":1,\"aff\":[\"4353/50\",\"749/50\",\"-7859/25\"]},{\"triple\":[3,5,6],\"sigma\":1,\"aff\":[\"34\",\"124\",\"-1842/5\"]},{\"triple\":[2,6,8],\"sigma\":-1,\"aff\":[\"274/5\",\"9\",\"396/5\"]},{\"triple\":[0,3,4],\"sigma\":1,\"aff\":[\"16999/50\",\"-801/25\",\"295507/50\"]},{\"triple\":[1,6,9],\"sigma\":1,\"aff\":[\"-36\",\"758/5\",\"9309/5\"]},{\"triple\":[1,7,9],\"sigma\":1,\"aff\":[\"16/5\",\"83/5\",\"-1018/5\"]},{\"triple\":[7,8,9],\"sigma\":1,\"aff\":[\"-321/5\",\"-160\",\"4131/5\"]},{\"triple\":[4,7,8],\"sigma\":-1,\"aff\":[\"-3073/25\",\"-15819/50\",\"46487/50\"]},{\"triple\":[4,7,9],\"sigma\":-1,\"aff\":[\"-5033/25\",\"-11189/50\",\"126301/50\"]}],\"min_margin\":\"159999999999807428871/400000000000000000000\",\"base_v\":[\"1\",\"0\"],\"leading_scale\":[\"2\",\"2\"]},{\"typ\":\"focal-opposite-supercritical\",\"scales\":[\"37748601/50000000\",\"1/2\"],\"K\":[\"1\",\"-3\"],\"qplus\":[\"0\",\"1\"],\"qminus\":[\"1424956877457201/1250000000000000\",\"-1/2\"],\"h\":\"1/100000000\",\"witness\":[{\"triple\":[0,2,3],\"sigma\":1,\"aff\":[\"1513/25\",\"1183/50\",\"7031/100\"]},{\"triple\":[1,4,9],\"sigma\":1,\"aff\":[\"-5633/100\",\"-2679/25\",\"58897/50\"]},{\"triple\":[5,6,7],\"sigma\":-1,\"aff\":[\"-103/2\",\"-103/10\",\"151/20\"]},{\"triple\":[0,4,8],\"sigma\":1,\"aff\":[\"-53/10\",\"-129/2\",\"1813/5\"]},{\"triple\":[1,3,5],\"sigma\":1,\"aff\":[\"361/25\",\"5493/100\",\"-15303/100\"]},{\"triple\":[2,7,8],\"sigma\":1,\"aff\":[\"343/100\",\"-1043/25\",\"-1501/10\"]},{\"triple\":[2,4,6],\"sigma\":-1,\"aff\":[\"214/5\",\"-29/2\",\"546\"]},{\"triple\":[0,8,9],\"sigma\":1,\"aff\":[\"-181/25\",\"-6749/100\",\"4707/10\"]},{\"triple\":[1,3,6],\"sigma\":1,\"aff\":[\"-281/10\",\"553/5\",\"14633/10\"]},{\"triple\":[2,7,9],\"sigma\":1,\"aff\":[\"-71/20\",\"-921/50\",\"441/20\"]},{\"triple\":[5,6,8],\"sigma\":-1,\"aff\":[\"-1203/50\",\"-132/25\",\"11139/200\"]},{\"triple\":[1,4,7],\"sigma\":-1,\"aff\":[\"-359/5\",\"-471/10\",\"2473/5\"]},{\"triple\":[0,2,5],\"sigma\":1,\"aff\":[\"4353/100\",\"749/100\",\"-7859/50\"]},{\"triple\":[7,8,9],\"sigma\":1,\"aff\":[\"-321/10\",\"-80\",\"4131/10\"]},{\"triple\":[2,8,9],\"sigma\":1,\"aff\":[\"-88/5\",\"-339/5\",\"1783/10\"]},{\"triple\":[3,4,6],\"sigma\":-1,\"aff\":[\"631/50\",\"103/50\",\"6507/50\"]},{\"triple\":[3,5,7],\"sigma\":1,\"aff\":[\"78/5\",\"531/10\",\"-1112/5\"]},{\"triple\":[0,4,9],\"sigma\":1,\"aff\":[\"-502/25\",\"-9853/100\",\"24421/20\"]},{\"triple\":[1,6,9],\"sigma\":1,\"aff\":[\"-18\",\"379/5\",\"9309/10\"]},{\"triple\":[0,3,6],\"sigma\":1,\"aff\":[\"15769/100\",\"10833/100\",\"43776/25\"]},{\"triple\":[2,3,5],\"sigma\":1,\"aff\":[\"181/5\",\"161/5\",\"-2948/5\"]},{\"triple\":[1,7,8],\"sigma\":-1,\"aff\":[\"-1371/20\",\"-34\",\"1201/4\"]},{\"triple\":[1,7,9],\"sigma\":1,\"aff\":[\"8/5\",\"83/10\",\"-509/5\"]},{\"triple\":[2,4,8],\"sigma\":-1,\"aff\":[\"-115/4\",\"-1873/20\",\"-741/20\"]},{\"triple\":[0,2,8],\"sigma\":1,\"aff\":[\"-53/10\",\"-322/5\",\"721/2\"]},{\"triple\":[1,5,6],\"sigma\":1,\"aff\":[\"-51/10\",\"66\",\"1106/5\"]},{\"triple\":[4,8,9],\"sigma\":1,\"aff\":[\"-4041/10\",\"-3692/5\",\"95373/10\"]},{\"triple\":[1,6,7],\"sigma\":-1,\"aff\":[\"-2739/40\",\"-6709/200\",\"2943/10\"]}],\"min_margin\":\"53118637086615490723502983606079803735502731186063063719303163651307884559/1982912209582594284620690189844726562500000000000000000000000000000000000000\",\"base_v\":[\"9056895338473/3972442694210\",\"-1\"],\"leading_scale\":[\"1\",\"1/2\"]}]}}")
def det(A):
 A=[list(map(F,row))for row in A];d=F(1)
 for i in range(len(A)):
  p=next((j for j in range(i,len(A))if A[j][i]),None)
  if p is None:return F(0)
  if p!=i:A[i],A[p]=A[p],A[i];d=-d
  a=A[i][i];d*=a
  for j in range(i+1,len(A)):
   f=A[j][i]/a
   for k in range(i+1,len(A)):A[j][k]-=f*A[i][k]
 return d
nballs=0;nplan=0;nbranch=0;nspace=0;nlift=0;nfive=0
for name,B in D.items():
 P=[tuple(map(F,p))for p in B['P']]
 for J in C(P,3):assert det([(1,*p) for p in J]);nplan+=1
 for config in B['configs']:
  h=F(config['h']);s=tuple(map(F,config['scales']));K=tuple(map(F,config['K']));Qp=tuple(map(F,config['qplus']));Qm=tuple(map(F,config['qminus']))
  assert all(Qp[i]==s[i]**2*(1-K[i]) and Qm[i]==s[i]**2*(1+K[i])for i in range(2))
  assert K[0]==1
  assert K[1]==-1 if config['typ']=='doublefocal' else K[1]<-1
  for q in (Qp,Qm):
   for J in C(P,4):assert det([(1,x,y,q[0]*x*x+q[1]*y*y)for x,y in J]);nbranch+=1
  stock=[(h*s[0]*x,h*s[1]*y,(K[0]*(h*s[0]*x)**2+K[1]*(h*s[1]*y)**2)/2)for x,y in P]
  for J in C(stock,4):assert det([(1,*p)for p in J]);nspace+=1
  for J in C(stock,5):assert det([(1,*p,sum(a*a for a in p))for p in J]);nlift+=1
  mins=[]
  for w in config['witness']:
   sig=w['sigma'];a,b,g=map(F,w['aff']);q=Qp if sig==1 else Qm
   z=[q[0]*x*x+q[1]*y*y+a*x+b*y+g for x,y in P]
   orig=(F(0),F(1)) if sig==1 else tuple(map(F,config['base_v']));m=F(config['leading_scale'][0 if sig==1 else 1]);orig_z=[orig[0]*x*x+orig[1]*y*y+(a*x+b*y+g)/m for x,y in P];assert all(orig_z[i]<0 if i in w['triple'] else orig_z[i]>0 for i in range(10))
   assert all(z[i]<0 if i in w['triple'] else z[i]>0 for i in range(10))
   c=(-a/(2*s[0]),-b/(2*s[1]));center=(h*c[0],h*c[1],sig*(1+h*h*(g-c[0]**2-c[1]**2)/2))
   z=[sum((p[j]-center[j])**2 for j in range(3))-1 for p in stock]
   assert all(z[i]<0 if i in w['triple'] else z[i]>0 for i in range(10));mins.append(min(map(abs,z))/h**2);nballs+=1
  assert min(mins)==F(config['min_margin'])
  for J in C(range(10),5):assert any(set(w['triple'])<=set(J)for w in config['witness']);nfive+=1
  print(name,config['typ'],'K',*(round(float(k),9)for k in K),'strict_R1_balls',len(mins),'min_margin',str(min(mins)),flush=True)
print('ALL_RATIONAL_CHECKS_PASS',nballs,nfive,nplan,nbranch,nspace,nlift)
