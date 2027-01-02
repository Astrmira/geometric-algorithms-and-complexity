from itertools import combinations_with_replacement,product
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def S(D,a,j):return W(D,a)[:j]+D[j:]
def V(D,a,b,i):return T(S(T(D,a),b,i),b)
def sub(A,B):return all(x<=y for x,y in zip(A,B))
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
def choices(D):
 c=[k for k in range(len(D)-1) if D[k]>D[k+1]]
 for bits in product([0,1],repeat=len(c)):
  d=list(D)
  for k,v in zip(c,bits):d[k]-=v
  yield tuple(d),bits
def events(D,a,b):
 S0=defaultdict(set);V0=defaultdict(set);Dt=T(D,a);n=0
 for E,bits in choices(D):
  wt=T(W(E,a),a);ww=W(E,a)
  for j in range(1,b):S0[ww[:j]+D[j:]].add(bits)
  for i in range(1,a):V0[T(wt[:i]+Dt[i:],b)].add(bits)
  n+=1
 return n,S0,V0
def ph(D):return sum(x>0 for x in D)
def structural(a,b,st):
 small=[d+(0,) for d in ideals(a-1,b-1)];oo=(0,)*b
 data={D:events(D,a,b) for D in small};MandS=defaultdict(set);MandV=defaultdict(set)
 for D,(n,ss,vv) in data.items():
  for M,z in ss.items():
   if len(z)==n:MandS[M].add(D)
  for N,z in vv.items():
   if len(z)==n:MandV[N].add(D)
 for D in small:
  width=D[0];h=ph(D);n,ss,vv=data[D]
  for M,z in ss.items():
   if len(z)!=n:continue
   j=next(j for j in range(1,b) if S(D,a,j)==M)
   for N,y in vv.items():
    if len(y)!=n:continue
    i=next(i for i in range(1,a) if V(D,a,b,i)==N)
    if D!=oo:
     assert ph(M)==h and N[0]==width
     if j>=2:assert M[1]==width+1
     if i>=2:assert T(N,a)[1]==h+1
    for X,(nn,ssx,vvx) in data.items():
     if X==D:continue
     z1,z2=ssx.get(M,set()),vvx.get(N,set())
     assert len(z1)<nn and len(z2)<nn and len(z1|z2)<nn or len(z1)==nn or len(z2)==nn
     st["complementary_exclusion_checks"]+=1
    for X in MandS[M]-{D}:
     if D==oo:
      s=X[0];assert X==(s,)+(1,)*(j-1)+(0,)*(b-j)
      if s>N[0]:assert not sub(X,N)
      elif s<N[0]:
       for E,_ in choices(X):
        if any(E):
         wt=T(W(E,a),a);Xt=T(X,a)
         assert all(T(wt[:k]+Xt[k:],b)!=N for k in range(1,a))
      st["empty_other_source_checks"]+=1
      continue
     if sub(D,X):
      assert X[0]>D[0] and not sub(X,N)
      st["larger_source_candidates"]+=1;continue
     assert sub(X,D)
     if not any(V(X,a,b,k)==N for k in range(1,a)):continue
     if S(X,a,1)==M:
      assert h==1 and X[0]==i-1
      if X==oo:assert j==i==1
      else:
       r=X[0];E=(r-1,)+(0,)*(b-1);WT=T(W(E,a),a);XT=T(X,a)
       assert all(T(WT[:k]+XT[k:],b)!=N for k in range(1,a))
       Aalt=(a,r)+(0,)*(b-2);Walt=W(E,a)
       P=rem(Walt,Aalt,b-1,1);assert len(P)-1==b-2 and safe(P) and M not in P
       st["ordinary_rectangle_alt"]+=1
     else:
      t=M[1];J=2
      while J<b-1 and M[J]==t:J+=1
      assert i==t and h==J and X==(t-1,)*J+(0,)*(b-J)
      if t==1:assert X==oo and i==1
      else:
       E=list(X);E[J-1]-=1;E=tuple(E);WT=T(W(E,a),a);XT=T(X,a)
       assert all(T(WT[:k]+XT[k:],b)!=N for k in range(1,a))
       A=W(E,a)[:J+1]+X[J+1:];P=rem(W(D,a),A,b-1,0)
       assert len(P)-1==b-1 and P[-1]==A and safe(P) and M not in P
       assert diff(A,D)=={(u,1) for u in range(D[0]+1,a+1)}|{(u,J+1) for u in range(1,t)}
       st["exceptional_rectangle_alt"]+=1
     st["shared_canonical_small"]+=1
    st["saturated_parameters"]+=1
def hook(a,b,st):
 D=(0,)*b;W0=W(D,a)
 for w in range(1,a):
  for h in range(1,b):
   H=(w,)+(1,)*(h-1)+(0,)*(b-h);M=S(D,a,h);N=V(D,a,b,w)
   for x in range(2 if w>=2 else 1):
    for y in range(2 if h>=2 else 1):
     E=list(H);E[0]-=x;E[h-1]-=y;E=tuple(E)
     assert inter(H,E) and inter(T(H,a),T(E,a))
     Z=W(E,a)
     if h>=2:
      if y==1:
       B0=S(D,a,h-1);P=rem(Z,B0,b-1,0)
       assert len(P)-1==b-1 and safe(P) and M not in P
       assert interval(P[-2],B0)[1]<=w+1
       st["cap_connector_starts"]+=1
      else:
       A0=S(D,a,h+1);P=rem(Z,A0,b-1,0)
       assert len(P)-1==b-1 and safe(P) and M not in P
       st["cap_high_starts"]+=1
     else:
      u=E[0];A=(a,u+1)+(0,)*(b-2);A1=(a,1)+(0,)*(b-2)
      P=rem(Z,A,b-1,1)+[A1]
      assert len(P)-1==b-1 and safe(P) and M not in P
      Q=rem(Z,D,b-1,1)+[D]
      assert len(Q)-1==b-1 and safe(Q) and M not in Q
      st["ordinary_both_starts"]+=1
   st["hook_parameters"]+=1
def main():
 st=defaultdict(int)
 for a in range(2,7):
  for b in range(2,7):structural(a,b,st)
 for a in range(2,13):
  for b in range(2,13):hook(a,b,st)
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
