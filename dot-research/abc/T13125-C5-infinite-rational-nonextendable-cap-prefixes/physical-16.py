
import json,sys,itertools as it
from fractions import Fraction as Q
d=json.loads(sys.stdin.read());X=[tuple(map(Q,x)) for x in d['X']]
epsilon=Q(1,1024)
t=[Q(i,16384) for i in range(8,16)]
Y=X+[(2+a,a*a,2+a*a*a) for a in t]
H=[x+(sum(a*a for a in x),Q(1)) for x in Y]+[(Q(0),Q(0),Q(0),Q(1),Q(0))]
def dm(A,p):
 A=[[a.numerator*pow(a.denominator,-1,p)%p for a in row] for row in A];f=1
 for i in range(len(A)):
  j=next((k for k in range(i,len(A)) if A[k][i]),None)
  if j is None:return 0
  if j!=i:A[i],A[j]=A[j],A[i];f=-f
  z=A[i][i];f=f*z%p;iv=pow(z,-1,p)
  for j in range(i+1,len(A)):
   a=A[j][i]*iv%p
   for k in range(i+1,len(A)):A[j][k]=(A[j][k]-a*A[i][k])%p
   A[j][i]=0
 return f%p
def detm(I,p):return dm([H[j] for j in I],p)
bad=[];z=[0,0]
for I in it.combinations(range(17),5):
 a=detm(I,1000000007);b=detm(I,1000000009);z[0]+=not a;z[1]+=not b
 if not a and not b:bad.append(I)
if bad:print("BAD",bad)
assert not bad
power=[]
for rec in d["simple"]:
 if rec["T"]==[1,3,5]:c=(Q(0),Q(9),Q(2));R=Q(174081,2048)
 else:c=tuple(map(Q,rec["center"]));R=Q(rec["radius2"])
 P=[R-sum((a-b)**2 for a,b in zip(x,c)) for x in Y];assert tuple(i for i,z in enumerate(P) if z>0)==tuple(rec['T']) and all(P)
 power.append({"T":rec['T'],"center":list(map(str,c)),"radius2":str(R),"min_abs_power":str(min(abs(z) for z in P)),"all_new_negative":True})
print(json.dumps({"N":len(Y),"augmented_GP_subsets":6188,"zero_counts_each_prime":z,"joint_zero":len(bad),"t":list(map(str,t)),"powers":power,"rational_points":[list(map(str,x)) for x in Y]},sort_keys=True))
