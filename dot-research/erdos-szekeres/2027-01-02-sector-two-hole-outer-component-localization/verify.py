import json
from collections import defaultdict
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def S(D,a,j):return W(D,a)[:j]+D[j:]
def E(D):return tuple(max(0,x-1) for x in D[1:])+(0,)
def sub(A,B):return all(x<=y for x,y in zip(A,B))
def near(A,B):return sub(E(A),B) and sub(E(B),A)
def diff(A,B):return {(u,k+1) for k,(x,y) in enumerate(zip(A,B)) for u in range(y+1,x+1)}
def interval(A,B):
 assert all(x>=y for x,y in zip(A,B)) and A!=B
 d=diff(A,B);return min(u for u,c in d),max(u for u,c in d)
def safe(P):
 R=[interval(x,y) for x,y in zip(P,P[1:])]
 return all(x[1]<=y[0] for x,y in zip(R,R[1:]))
def rem(W0,D,start,stop):
 R=list(W0);P=[tuple(R)]
 for i in range(start,stop,-1):R[i]=D[i];P.append(tuple(R))
 return P
def inter(D,E):return all(D[k]>=E[k]>=(D[k+1] if k+1<len(D) else 0) for k in range(len(D)))
def main():
 st=defaultdict(int)
 for a in range(2,15):
  for b in range(3,15):
   D=(0,)*b;R=(1,)+(0,)*(b-1);W0=W(D,a);WR=W(R,a)
   for j in range(2,b):
    M=S(R,a,j);holes={W0,M}
    L=S(R,a,j+1);B=S(D,a,j)
    assert diff(L,B)=={(1,j+1),(2,2)}
    pre=[S(R,a,k) for k in range(b,j,-1)]
    assert pre[-1]==L and len(pre)-1==b-j-1 and safe(pre) and not set(pre)&holes
    assert all(near(M,N) for N in pre);st["A_near_slots"]+=len(pre)
    suf=[S(D,a,k) for k in range(j,0,-1)]+[R]
    assert suf[0]==B and len(suf)-1==j and safe(suf) and not set(suf)&holes
    assert all(near(M,N) for N in suf[:-1]);st["A_near_slots"]+=len(suf)-1
    assert len(pre)-1+1+len(suf)-1+1==b+1
    assert len(pre)-1+1+len(suf)-1==b
    Ds=(1,)*j+(0,)*(b-j);Ws=W(Ds,a)
    P=rem(Ws,L,b-1,1)
    assert P[-1]==L and len(P)-1==b-2 and safe(P) and not set(P)&holes
    assert all(near(M,N) for N in P);st["A_near_slots"]+=len(P)
    assert interval(P[-2],L)[1]<=2 if len(P)>1 else True
    assert diff(B,Ds)=={(u,1) for u in range(2,a+1)}
    assert len(P)-1+1+1+1==b+1
    st["exceptional_cases"]+=1
    for s in range(2,a):
     Ds=(s,2)+(1,)*(j-2)+(0,)*(b-j);Ws=W(Ds,a)
     P=rem(Ws,L,b-1,0)
     assert P[-1]==L and len(P)-1==b-1 and safe(P) and not set(P)&holes
     assert all(near(M,N) for N in P);st["A_near_slots"]+=len(P)
     assert interval(P[-2],L)[1]<=s+1
     assert diff(L,Ds)=={(1,j+1)}|{(u,1) for u in range(s+1,a+1)}
     E=list(Ds);E[j-1]-=1;E=tuple(E)
     assert inter(Ds,E) and inter(T(Ds,a),T(E,a))
     C=S(R,a,j-1) if j>=3 else B
     Q=rem(W(E,a),C,b-1,0)
     assert len(Q)-1==b-1 and Q[-1]==C and safe(Q) and not set(Q)&holes
     assert all(near(M,N) for N in Q);st["A_near_slots"]+=len(Q)
     assert interval(Q[-2],C)[1]<=s+1
     assert diff(C,Ds)=={(u,1) for u in range(s+1,a+1)}
     if j>=3:
      assert diff(Ds,C)=={(1,j)}
      suffix=[S(R,a,k) for k in range(j-1,-1,-1)]
      assert len(suffix)-1==j-1 and safe(suffix) and not set(suffix)&holes
      assert all(near(M,N) for N in suffix[:-1]);st["A_near_slots"]+=len(suffix)-1
      connector=1+len(suffix)-1+1
      st["ordinary_tall"]+=1
     else:
      B0=S(D,a,1)
      assert diff(B,B0)=={(1,2)}
      assert diff(Ds,B0)=={(1,2),(2,2)}
      assert diff(B0,R)=={(u,1) for u in range(2,a+1)}
      connector=3
      st["ordinary_two_row"]+=1
     assert connector==j+1 and (len(pre)-1+1)+connector==b+1
     assert (len(pre)-1+1)+(connector-1)==b
    if j==b-1:st["top_plateaus"]+=1
   st["dimensions"]+=1
 return dict(st)
def bc():
 st=defaultdict(int)
 for a in range(2,13):
  for b in range(2,13):
   D=(0,)*b;R=(1,)+(0,)*(b-1);W0=W(D,a)
   for j in range(1,b):
    M=S(D,a,j)
    for s in range(1,a):
     Ds=(s,)+(1,)*(j-1)+(0,)*(b-j);Ws=W(Ds,a)
     # Saturation C: all outer starts and row states below them.
     Z=W((s,)+(0,)*(b-1),a)
     P=rem(Z,D,b-1,1)
     assert all(near(M,N) for N in P);st["C_near_slots"]+=len(P)
     if j>=2:
      c=list(Ds);c[j-1]-=1
      if s>1:c[0]-=1
      B=S(D,a,j-1);P=rem(W(c,a),B,b-1,0)
      assert all(near(M,N) for N in P);st["C_near_slots"]+=len(P)
     if j<b-1:
      A=S(D,a,j+1);P=rem(Ws,A,b-1,0)
     else:P=rem(Ws,Z,b-1,1)
     assert all(near(M,N) for N in P);st["C_near_slots"]+=len(P)
   if b<3:continue
   M=S(D,a,2);A=S(D,a,3);A2=(a,2)+(0,)*(b-2);B0=S(D,a,1)
   Ds=(1,1)+(0,)*(b-2);P=rem(W(Ds,a),A2,b-1,1)+[A,B0]
   assert all(near(M,N) for N in P);st["B_near_slots"]+=len(P)
   if a>=3:
    Ds=(2,1)+(0,)*(b-2);P=rem(W(Ds,a),A,b-1,0)
    Z=W((2,)+(0,)*(b-1),a);A3=(a,3)+(0,)*(b-2)
    P+=rem(Z,A3,b-1,1)+[B0]
    assert all(near(M,N) for N in P);st["B_near_slots"]+=len(P)
   if b<4:continue
   j=b-1;M=S(D,a,j);Ds=(1,)*j+(0,);A=S(R,a,b-1)
   P=rem(W(Ds,a),A,b-1,1)+[W0]
   E=(1,)*(j-1)+(0,)*(b-j+1);B=S(D,a,j-1)
   P+=rem(W(E,a),B,b-1,0)
   assert all(near(M,N) for N in P);st["B_near_slots"]+=len(P)
 return dict(st)
if __name__=="__main__":print(json.dumps({**main(),**bc()},sort_keys=True))
