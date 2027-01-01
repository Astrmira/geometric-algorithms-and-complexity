from fractions import Fraction as F
from random import Random
from itertools import product
import json
rng=Random(2027010103);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(models=0,aggregate_short_moments=0,PSD_compressions=0,source_caps=0)
# Exact random physical pattern moment/cap identities. Construct PSD Q by
# choosing rare masses large P relative to their heights and small short
# interaction. Constant equal heights. Actual feasibility follows the
# separately established strict model theorem; no direct array merge claimed.
def form(M,w):return sum(M[i][j]*w[i]*w[j] for i in range(len(w)) for j in range(len(w)))
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**i*M[0][i]*det([r[:i]+r[i+1:] for r in M[1:]]) for i in range(len(M)))
def pd(M):return all(det([r[:i] for r in M[:i]])>0 for i in range(1,len(M)+1))
for n in range(2,20):
 for r in range(2,6):
  a0=F(1,n);C0=a0*(1-a0)
  for _ in range(10):
   P=[F(rng.randrange(8,17)) for i in range(r)];h=F(1,2*sum(P));m=[h*p for p in P];D=1-sum(m);ck(D==F(1,2))
   l1=rng.randrange(1,n+1);l2=rng.randrange(1,n+1)
   ss=[F(n,2*l1),F(n,2*l2)];pats=[]
   for s,l in zip(ss,[l1,l2]):
    j=[0]*r
    for k in range(rng.randrange(n-l+1)):j[rng.randrange(r)]+=1
    y=[v*F(l,n) for v in m];pats.append((s,l,j,y))
   ck(sum(s*l for s,l,j,y in pats)==n)
   for i in range(r):ck(sum(s*y[i] for s,l,j,y in pats)==m[i])
   C=[[sum(s*((a0*j[i]+y[i])*(a0*j[k]+y[k])-a0*a0*j[i]*(i==k)) for s,l,j,y in pats) for k in range(r)]for i in range(r)]
   merged=sum(s*((a0*sum(j)+sum(y))**2-a0*a0*sum(j)) for s,l,j,y in pats)
   ck(merged==sum(sum(row) for row in C));stats['aggregate_short_moments']+=1
   b=[[F(0) if i==j else F(n-1)*P[i]*P[j]/2 for j in range(r)]for i in range(r)]
   L=[C0*D*p for p in P]
   u=[p*h*h/2 for p in P];qq=[a0*h*sum(s*j[i] for s,l,j,y in pats) for i in range(r)]
   g=[u[i]+qq[i] for i in range(r)]
   ck(sum(u)<=sum(P)*h*h);ck(sum(qq)<=2*a0*h*sum(s*sum(j) for s,l,j,y in pats));ck(sum(g)<=2*n*sum(L));stats['source_caps']+=1
   Q=[[C0*D*D]+[F(0)]*r]+[[F(0)]+[C0*P[i]*P[j]-a0*a0*b[i][j]-C[i][j] for j in range(r)]for i in range(r)]
   ck(pd(Q))
   S0=[[Q[0][0],sum(Q[0][1:])],[sum(Q[0][1:]),sum(sum(row[1:]) for row in Q[1:])]]
   S1=[S0[0][:],S0[1][:]];S1[1][1]+=a0*a0*sum(sum(row) for row in b)
   ck(S1[1][1]==C0*sum(P)**2-merged);ck(pd(S0));ck(pd(S1))
   for _ in range(4):
    a,c=F(rng.randrange(-20,21),8),F(rng.randrange(-20,21),8)
    ck(form(Q,[a]+[c]*r)==form(S0,[a,c]));ck(form(S1,[a,c])>=form(S0,[a,c])>=0);stats['PSD_compressions']+=1
   stats['models']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
