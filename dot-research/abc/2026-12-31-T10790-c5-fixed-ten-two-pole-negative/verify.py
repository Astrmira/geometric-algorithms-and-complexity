
from fractions import Fraction as F
from itertools import combinations as C
from collections import Counter
import json
D=json.loads(r'''{"t_num":[61578,394388,825031,1571119,3873319,-16239657,-2535573,-1212076,-636489,-258177],"t_den":1000000,"h_num":[0,0,0,-1449764,-2119790,-4236730,-5238786,-4239803,-3071124,-503402],"h_den":1000000,"A":[7,11,14,28,44,56,67,74,76,98,104,112,224,259,322,352,385,386,448,515,769,896],"B":[7,14,21,22,25,28,56,112,176,224,448,515,517,529,536,560,672,704,769,784,800,896],"source_pair":[9521,129367]}''')
t=[F(x,D['t_den'])for x in D['t_num']]
U=[((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t]
A=[F(x,D['h_den'])for x in D['h_num']];B=[3*a+x*x for a,(x,y)in zip(A,U)]
n=10
def mask(T):return sum(1<<i for i in T)
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
J4=list(C(range(n),4));T2=list(map(mask,C(range(n),2)));T3=list(map(mask,C(range(n),3)));X=T2+T3
F4=list(map(mask,C(range(n),4)));F5=list(map(mask,C(range(n),5)))
M2=len(T2);M3=len(T3);ALL=(1<<len(X))-1
data=[];roots=set()
for J in J4:
 lam=[(-1)**k*det([(1,*U[i])for i in J if i!=J[k]])for k in range(4)];assert [v>0 for v in lam]==[True,False,True,False]
 da=sum(v*A[i]for v,i in zip(lam,J));db=sum(v*B[i]for v,i in zip(lam,J))
 j=mask(J);p=mask((J[0],J[2]));q=j^p
 fpos=sum(1<<k for k,m in enumerate(X)if m&j==p);fneg=sum(1<<k for k,m in enumerate(X)if m&j==q)
 data.append((da,db,fpos,fneg))
 if db:roots.add(-da/db)
 else:assert da
roots=sorted(roots)
reps=[roots[0]-1]+[(a+b)/2 for a,b in zip(roots,roots[1:])]+[roots[-1]+1]
bank=[]
for t in reps:
 f=0
 for da,db,fp,fn in data:
  d=da+t*db;assert d
  f|=fp if d>0 else fn
 ok=ALL^f;P=ok&((1<<M2)-1);T=ok>>M2
 assert P.bit_count()==17 and T.bit_count()==22
 bank.append((P,T))
# Precompute pair/triple mask membership for every four and five.
q4=[sum(1<<i for i,p in enumerate(T2)if p&S==p)for S in F4]
q3=[sum(1<<i for i,p in enumerate(T2)if p&S==p)for S in T3]
F4T=[sum(1<<i for i,t in enumerate(T3)if t&S==t)for S in F4]
F5T=[sum(1<<i for i,t in enumerate(T3)if t&S==t)for S in F5]
cnt=Counter();survive=[];best=None
for i,(P1,T1)in enumerate(bank):
 union=0
 for j in range(i,len(bank)):
  P2,T2j=bank[j];union|=T2j
  safe5=sum(not union&f for f in F5T)
  if safe5:continue
  cnt['full_A5']+=1
  safe4=[k for k,T in enumerate(F4T)if not union&T]
  fail4a=[k for k in safe4 if not P1&q4[k]];fail4b=[k for k in safe4 if not P2&q4[k]]
  if fail4a or fail4b:cnt['fail_safe4_pair']+=1
  else:cnt['pass_safe4_pair']+=1
  fail3=[k for k in range(M3)if not union>>k&1 and not (P1|P2)&q3[k]]
  if fail3:cnt['fail_3pair']+=1
  else:cnt['pass_3pair']+=1
  fails=len(fail4a)+len(fail4b)+len(fail3)
  if not fails:survive.append((i,j,len(safe4),union.bit_count()))
  if best is None or fails<best[0]:best=(fails,i,j,len(safe4),fail4a,fail4b,fail3)
print('RESULT',json.dumps(dict(roots=len(roots),chambers=len(bank),counts=dict(cnt),survivors=len(survive),best=best,examples=survive[:20])),flush=True)
print('ROOTS',json.dumps(list(map(str,roots)),separators=(',',':')))
print('BANK',json.dumps(dict(bank=[[hex(p),hex(t)]for p,t in bank],survive=survive,best=best),separators=(',',':')))
