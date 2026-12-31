"""Exact generic orthogonal-simplex sharp controls for minimal absent repair bounds."""
from fractions import Fraction as F
from pathlib import Path
import itertools as I,json,collections
from core import dot,sub,row,det,mask
D=Path(__file__).parent
C=I.combinations
def simplex(m):
 if m==0:return [()], [F(1)]
 A=[tuple(F(i==j)for i in range(m))for j in range(m)]
 if m==1:v=(F(-1),)
 else:
  z=4*(m-1);v=tuple([F(-4,1+z)]*(m-1)+[F(1-z,1+z)])
 assert dot(v,v)==1 and all(a<0 for a in v)
 A.append(v);w=[-a for a in v]+[F(1)];s=sum(w);w=[a/s for a in w];assert all(sum(t*p[j]for t,p in zip(w,A))==0 for j in range(m))
 return A,w
def ball(P,u,b,T):
 c=[x/2 for x in u];r=dot(c,c)+b
 assert r>0 and all((r-dot(sub(p,c),sub(p,c)))*(1 if i in T else -1)>0 for i,p in enumerate(P))
 return dict(trace=mask(T),center=list(map(str,c)),radius2=str(r))
def run():
 O=[];tot=collections.Counter()
 for d in range(2,8):
  for k in range(2,d+2):
   e=k-1;f=d-e;A,wa=simplex(e);B,wb=simplex(f)
   P=[tuple(2*x for x in p)+tuple(F(0)for _ in range(f))for p in A]+[tuple(F(0)for _ in range(e))+p for p in B];n=len(P)
   assert n==d+2 and len(set(P))==n
   # Every d+1 physical points affinely independent; additionally the complete lifted set independent.
   Y=[row([*p,F(1),dot(p,p)])for p in P];assert det(Y)
   for J in C(range(n),d+1):
    assert det([row([*P[i],F(1)])for i in J]);tot['physical_gp_checks']+=1
   F2=F(1)if f else F(0)
   assert all(dot(p,p)==4 for p in P[:k]) and all(dot(p,p)==F2 for p in P[k:])
   # Radon certificate: zero means, strictly positive weights within both simplices.
   assert all(sum(w*p[j]for w,p in zip(wa,P[:k]))==0 and sum(w*p[j]for w,p in zip(wb,P[k:]))==0 for j in range(d))
   S=set(range(k));U=set(range(k,n));W=[]
   for q in range(k):
    for J in C(range(k),q):
     if not J:
      # Empty ordinary ball in far field.
      c=[F(100)]*d;u=[2*x for x in c];b=F(1)-dot(c,c);W.append(ball(P,u,b,set()));continue
     a=sum(wa[i]for i in J);h=[F(5)if i in J else -5*a/(1-a)for i in range(k)];assert sum(t*v for t,v in zip(wa,h))==0
     u=[v/2 for v in h[:e]]+[F(0)]*f;assert all(dot(u,p)==v for p,v in zip(P[:k],h))
     W.append(ball(P,u,F(-1,2),set(J)))
   H=[]
   for q in range(1,len(U)+1):
    for J in C(range(len(U)),q):
     if q==len(U):u=[F(0)]*d
     else:
      a=sum(wb[i]for i in J);h=[6*(1-a)/a if i in J else F(-6)for i in range(len(U))];assert sum(t*v for t,v in zip(wb,h))==0
      u=[F(0)]*e+h[:f];assert all(dot(u,p)==v for p,v in zip(P[k:],h))
     H.append(ball(P,u,F(5),S|{k+i for i in J}))
   assert len(W)==(1<<k)-1 and len(H)==(1<<len(U))-1
   tot['controls']+=1;tot['proper_subset_witnesses']+=len(W);tot['repair_supertrace_witnesses']+=len(H);tot['strict_label_signs']+=(len(W)+len(H))*n;tot['single_repairs']+=len(U)
   O.append(dict(d=d,target_size=k,physical=[[str(x)for x in p]for p in P],target=sorted(S),repair_piercing_face=sorted(U),target_weights=list(map(str,wa)),piercing_weights=list(map(str,wb)),proper_subset_witnesses=W,repair_supertrace_witnesses=H,piercing_empty_sphere=dict(center=['0']*d,radius2=str(F2))))
  print('d',d,'all minimal absent target sizes sharp',flush=True)
 print('TOTAL',dict(tot),flush=True)
 (D/'sharp-replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
