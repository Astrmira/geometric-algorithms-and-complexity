from fractions import Fraction as F
from itertools import permutations
from pathlib import Path
import json,math
Z=json.loads(Path('SITES.json').read_text())
D=int(Z['D']); P=[[F(int(y),D)for y in x]for x in Z['P']]
fixture=json.loads(Path('ROBUST.json').read_text());R=fixture['certificates']
perm=list(permutations(range(3)))
cap=F(1,2**60)
def det(A):
 return sum((-1)**sum(p[i]>p[j]for i in range(3)for j in range(i+1,3))*math.prod(A[i][p[i]]for i in range(3))for p in perm)
def calc(item):
 ss=item['support']; I=set(item['targets'])
 assert len(ss)==5 and len(set(ss))==5 and 0<len(I.intersection(ss))<5
 K=[[P[i][j]-P[ss[0]][j] for j in range(3)] for i in ss]
 cc=[];berr=[]
 for i in range(5):
  C=K[:i]+K[i+1:]
  A=[[u-v for u,v in zip(r,C[0])]for r in C[1:]]
  cc.append((-1)**i*det(A))
  minors=[abs(A[i][j]*A[k][l]-A[i][l]*A[k][j]) for i in range(3) for k in range(i+1,3) for j in range(3) for l in range(j+1,3)]
  berr.append(2*sum(minors)+8*cap*sum(abs(x) for a in A for x in a)+48*cap**2)
 if min((x if j in I else -x) for j,x in zip(ss,cc))<=0:cc=[-x for x in cc]
 assert sum(cc)==0 and all(sum(c*k[d]for c,k in zip(cc,K))==0 for d in range(3))
 if min((x if j in I else -x) for j,x in zip(ss,cc))<=0:return
 norm=[sum(a*a for a in k)for k in K]
 L=sum(c*d for c,d in zip(cc,norm))
 if L<=0:return
 B=sum(b*sum((abs(x)+1)**2 for x in k)+abs(c)*sum(2*abs(x)+1 for x in k)for b,c,k in zip(berr,cc,K))
 return min(cap, L/(2*B), *(abs(c)/(2*b)for c,b in zip(cc,berr)if b))
works=[]
for r in R:
 e=calc(r)
 if e:works.append((e,F(r['packing']),r))
best=F(0);weight=F(0); keep=[]
for e in sorted({e for e,_,_ in works},reverse=True):
 pp=[(w,z)for d,w,z in works if d>=e];w=sum(x for x,_ in pp)
 if w>24:best=e;weight=w;keep=pp;break
assert best>0
assert all(sum(w for w,r in keep if i in r['support'])<=1 for i in range(135))
e=0
while F(1,2**e)>best:e+=1
out={'all_robust_positive':len(works),'minimum_move_linf_dyadic_exp':e,'packed_weight':str(weight),'blockers':len(keep)}
assert out==fixture["summary"] and F(fixture["threshold"])==F(1,2**e)
print(json.dumps(out,sort_keys=True))
