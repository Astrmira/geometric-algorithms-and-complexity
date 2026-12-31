from fractions import Fraction as F
import itertools as it, json,math
from pathlib import Path
D=json.loads(Path(__file__).with_name('cert.json').read_text());P=[tuple(map(F,p))for p in D['P']];s1,s2=map(F,D['s']);k1,k2=map(F,D['K'])
assert k1>1 and k2<-1
qminus=tuple(map(F,D['q'][0]));qplus=tuple(map(F,D['q'][1]));assert qminus==(s1*s1*(1+k1),s2*s2*(1+k2));assert qplus==(s1*s1*(1-k1),s2*s2*(1-k2))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
# exact local leading sign and coverage
for w in D['cert']:
 T=w['triple'];s=w['sigma'];ell1,ell2,gamma=map(F,w['aff']);q=qminus if s==-1 else qplus
 z=[q[0]*x*x+q[1]*y*y+ell1*x+ell2*y+gamma for x,y in P]
 assert all(a<0 if i in T else a>0 for i,a in enumerate(z))
assert all(any(set(w['triple'])<=set(S)for w in D['cert'])for S in it.combinations(range(10),5))
for n in (1000000,):
 h=F(1,n);stock=[(h*s1*x,h*s2*y,(k1*(h*s1*x)**2+k2*(h*s2*y)**2)/2)for x,y in P]
 ok=True;mins=[];centers=[]
 for w in D['cert']:
  T=w['triple'];sigma=w['sigma'];ell1,ell2,gamma=map(F,w['aff']);a=(-ell1/(2*s1),-ell2/(2*s2));center=(h*a[0],h*a[1],sigma*(1+h*h*(gamma-dot(a,a))/2))
  z=[sum((p[j]-center[j])**2 for j in range(3))-1 for p in stock]
  if not all(v<0 if i in T else v>0 for i,v in enumerate(z)):ok=False;break
  mins.append(min(abs(v)/h**2 for v in z));centers.append([str(t)for t in center])
 if ok:
  print('ACTUAL_FIXED_R_PASS','h',str(h),'R',1,'capballs',len(centers),'five',252,'min_scaled_margin',str(min(mins)),flush=True);break
else:raise RuntimeError('no strict')

def det(A):
 A=[[F(x)for x in row]for row in A];sg=1;n=len(A)
 for i in range(n):
  j=next((j for j in range(i,n)if A[j][i]),None)
  if j is None:return F(0)
  if j!=i:A[i],A[j]=A[j],A[i];sg=-sg
  for j in range(i+1,n):
   t=A[j][i]/A[i][i]
   for k in range(i,n):A[j][k]-=t*A[i][k]
 return sg*math.prod(A[i][i]for i in range(n))
assert all(det([(1,*P[i])for i in J])for J in it.combinations(range(10),3))
for q in (qminus,qplus):
 assert all(det([(1,*P[i],q[0]*P[i][0]**2+q[1]*P[i][1]**2)for i in J])for J in it.combinations(range(10),4))
lift=[(1,*p,sum(x*x for x in p))for p in stock]
assert all(det([lift[i]for i in J])for J in it.combinations(range(10),5))
print('GP_PASS',120,420,252)
