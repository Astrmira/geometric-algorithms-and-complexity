from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def S(D,a,j):return W(D,a)[:j]+D[j:]
def sub(D,E):return all(x<=y for x,y in zip(D,E))
def diff(A,B):return {(u,k+1) for k,(x,y) in enumerate(zip(A,B)) for u in range(y+1,x+1)}
def interval(A,B):
 assert sub(B,A) and A!=B
 d=diff(A,B);return min(u for u,c in d),max(u for u,c in d)
def safe(P):
 R=[interval(x,y) for x,y in zip(P,P[1:])]
 return all(x[1]<=y[0] for x,y in zip(R,R[1:]))
def rem(W0,D,start,stop):
 R=list(W0);P=[tuple(R)]
 for i in range(start,stop,-1):R[i]=D[i];P.append(tuple(R))
 return P
def inter(D,E):return all(D[k]>=E[k]>=(D[k+1] if k+1<len(D) else 0) for k in range(len(D)))
def events(D,a,b):
 c=[k for k in range(b-1) if D[k]>D[k+1]];S=defaultdict(set);O=defaultdict(set)
 for bits in product([0,1],repeat=len(c)):
  d=list(D)
  for k,v in zip(c,bits):d[k]-=v
  w=W(d,a);O[w].add(bits)
  for j in range(1,b):S[w[:j]+D[j:]].add(bits)
 return 2**len(c),S,O
def possible_interfering(D0,Ds,a,b,j):
 E=list(Ds);t=Ds[1];E[j-1]-=1
 if Ds[0]>t:E[0]-=1
 A=S(D0,a,j+1);D=rem(W(Ds,a),A,b-1,0)
 return {W(E,a)}|{v for v in D[1:-1] if v[-1]>0}
def structural(a,b,st):
 bank=[d+(0,) for d in ideals(a-1,b-1)]
 zero=(0,)*b;cell=(1,)+(0,)*(b-1)
 dat={D:events(D,a,b) for D in bank}
 outer=[W(D,a) for D in bank]
 sources=sorted({S(D,a,j) for D in bank for j in range(1,b)})
 for M in sources:
  mand={D for D in bank if len(dat[D][1].get(M,set()))==dat[D][0]}
  ords={D for D in mand if S(D,a,1)==M}
  ex=mand-ords;assert len(ex)<=1
  for R0,O in zip(bank,outer):
   Cand={}
   for D in bank:
    n,SM,OM=dat[D];z=SM.get(M,set());y=OM.get(O,set())
    if len(z&y)==n:Cand[D]=2
    elif len(z|y)==n:Cand[D]=1
   st["hole_pairs"]+=1
   if not Cand:continue
   for D,e in Cand.items():
    if e==2:assert D==zero and R0==zero and D in mand
   st["local_candidate_demands"]+=sum(Cand.values())
   # Any feasible overage with no saturated empty class needs three distinct
   # classes. Enforce the two actual geometric pair exclusions proved earlier.
   for X in combinations(Cand,3):
    P=[D for D in X if W(D,a)!=O]
    if sum(D in ords for D in P)>=2:continue
    if any(D in ords for D in P) and any(D in ex for D in P):
     Ds=next(D for D in P if D in ords);D0=next(D for D in P if D in ex)
     j=next(j for j in range(2,b) if S(D0,a,j)==M)
     if O not in possible_interfering(D0,Ds,a,b,j):continue
    if zero not in X or cell not in X:
     raise AssertionError((a,b,M,R0,X))
    D=next(D for D in X if D not in [zero,cell])
    if R0==zero:
     # saturated zero+others excluded; one-demand zero may still yield A.
     if Cand[zero]==2:continue
     assert D in mand and M[1]==2
     j=next(j for j in range(2,b) if S(cell,a,j)==M)
     assert M==(a,2)+(1,)*(j-2)+(0,)*(b-j)
     st["residual_A"]+=1
    else:
     assert R0==cell and zero in ex and D in ords
     j=next(j for j in range(2,b) if S(zero,a,j)==M)
     s=D[0]
     assert (j==2 and s in (1,2)) or (j==b-1 and s==1)
     assert D==(s,)+(1,)*(j-1)+(0,)*(b-j)
     st["residual_B"]+=1
def saturation(a,b,st):
 D=(0,)*b;O=W(D,a);T0=(a-1,)+(1,)*(b-1)
 for j in range(1,b):
  M=S(D,a,j);H={M,O}
  for s in range(1,a):
   Ds=(s,)+(1,)*(j-1)+(0,)*(b-j)
   E=(s,)+(0,)*(b-1);Z=W(E,a);Ws=W(Ds,a)
   assert inter(T(Ds,a),T(E,a))
   cap=rem(Z,D,b-1,1)+[D]
   assert len(cap)-1==b-1 and safe(cap) and not(set(cap)&H)
   if j>=2:
    B=S(D,a,j-1);E0=list(Ds);E0[j-1]-=1
    if s>1:E0[0]-=1
    E0=tuple(E0);P=rem(W(E0,a),B,b-1,0)
    assert len(P)-1==b-1 and P[-1]==B and safe(P) and not(set(P)&H)
    assert diff(Ds,B)=={(1,j)}
    assert diff(B,Ds)=={(u,1) for u in range(s+1,a+1)}
   if j<b-1:
    A=S(D,a,j+1);S0=S(D,a,b-1)
    P=[S(D,a,k) for k in range(b-1,j,-1)]
    assert P[-1]==A and len(P)-1==b-j-2 and safe(P)
    assert diff(S0,T0)=={(a,1)} and diff(T0,S0)=={(1,b)}
    assert diff(A,Ds)=={(u,1) for u in range(s+1,a+1)}|{(1,j+1)}
    Det=rem(Ws,A,b-1,0)
    assert len(Det)-1==b-1 and safe(Det) and not(set(Det)&H)
    assert interval(Det[-2],A)[1]<=s+1
    st["saturated_nonhighest"]+=1
   else:
    assert sub(Ds,T0) and diff(T0,Ds)=={(u,1) for u in range(s+1,a)}|{(1,b)}
    assert diff(Z,T0)=={(a,1)}|{(u,2) for u in range(2,s+2)}
    P=rem(Ws,Z,b-1,1)
    assert len(P)-1==b-2 and P[-1]==Z and safe(P) and not(set(P)&H)
    st["saturated_highest"]+=1
def main():
 st=defaultdict(int)
 for a in range(2,7):
  for b in range(2,7):structural(a,b,st)
 for a in range(2,13):
  for b in range(2,13):saturation(a,b,st)
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
