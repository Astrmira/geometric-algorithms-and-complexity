import json
from collections import defaultdict
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def S(D,a,j):return W(D,a)[:j]+D[j:]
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
 # a,b here are the transposed dimensions. Thus b is the original Xcup bound
 # and a is the original rotated-cup bound / original cap baseline.
 for a in range(2,13):
  for b in range(2,13):
   D=(0,)*b;O=W(D,a);T0=(a-1,)+(1,)*(b-1)
   # T0 transposes to first original cap source slot S'.
   for j in range(1,b):
    M=S(D,a,j);holes={M,O}
    for s in range(1,a):
     Ds=(s,)+(1,)*(j-1)+(0,)*(b-j);Ws=W(Ds,a)
     if j>=2:
      B0=S(D,a,j-1);E=list(Ds);E[j-1]-=1
      if s>1:E[0]-=1
      E=tuple(E);P=rem(W(E,a),B0,b-1,0)
      assert inter(Ds,E) and inter(T(Ds,a),T(E,a))
      assert len(P)-1==b-1 and P[-1]==B0 and safe(P) and not set(P)&holes
      assert diff(Ds,B0)=={(1,j)}
      assert diff(B0,Ds)=={(u,1) for u in range(s+1,a+1)}
      suffix=[S(D,a,k) for k in range(j-1,-1,-1)]
      assert len(suffix)-1==j-1 and safe(suffix) and not set(suffix)&holes
     # Connector has j cup edges (no C-track appended on the cup side).
     if j<b-1:
      A0=S(D,a,j+1);T1=S(D,a,b-1)
      P=[S(D,a,k) for k in range(b-1,j,-1)]
      assert len(P)-1==b-j-2 and P[-1]==A0 and safe(P)
      assert diff(T1,T0)=={(a,1)} and diff(T0,T1)=={(1,b)}
      assert diff(A0,Ds)=={(u,1) for u in range(s+1,a+1)}|{(1,j+1)}
      assert len(P)-1+1+j==b-1 # compare to original cap of a+1
      Det=rem(Ws,A0,b-1,0)
      assert len(Det)-1==b-1 and safe(Det) and not set(Det)&holes
      assert interval(Det[-2],A0)[1]<=s+1 and len(Det)-1+1==b
      st["saturated_nonhighest"]+=1
     else:
      Z=W((s,)+(0,)*(b-1),a)
      assert diff(T0,Ds)=={(u,1) for u in range(s+1,a)}|{(1,b)}
      assert diff(Z,T0)=={(a,1)}|{(u,2) for u in range(2,s+2)}
      P=rem(Ws,Z,b-1,1)
      assert len(P)-1==b-2 and P[-1]==Z and safe(P) and not set(P)&holes
      assert j+1==b and len(P)-1+2==b
      st["saturated_highest"]+=1
   if b<3:continue
   # Residual B.
   R=(1,)+(0,)*(b-1);W0=W(D,a);Wm=W(R,a);M=S(D,a,2);holes={Wm,M}
   A0=S(D,a,3);A2=(a,2)+(0,)*(b-2);B0=(a,)+(0,)*(b-1)
   P=[S(D,a,k) for k in range(b,2,-1)]
   assert len(P)-1==b-3 and safe(P) and not set(P)&holes
   assert diff(A0,A2)=={(1,3)} and diff(A2,A0)=={(2,2)}
   assert b-3+3==b
   Ds=(1,1)+(0,)*(b-2);Ws=W(Ds,a);P=rem(Ws,A2,b-1,1)
   assert len(P)-1==b-2 and safe(P) and not set(P)&holes
   assert b-2+2==b and diff(Ds,R)=={(1,2)} and diff(R,D)=={(1,1)}
   st["B_vertical_two"]+=1
   if a>=3:
    Ds=(2,1)+(0,)*(b-2);Ws=W(Ds,a);P=rem(Ws,A0,b-1,0)
    assert len(P)-1==b-1 and safe(P) and not set(P)&holes
    E=(2,)+(0,)*(b-1);Z=W(E,a);A3=(a,3)+(0,)*(b-2)
    assert inter(T(Ds,a),T(E,a)) and inter(Ds,E)
    P=rem(Z,A3,b-1,1)+[B0]
    assert len(P)-1==b-1 and safe(P) and not set(P)&holes
    assert diff(Ds,B0)=={(1,2)}
    assert b-3+3==b and b-1+1==b
    st["B_mixed_two"]+=1
   if b<4:continue
   j=b-1;Ds=(1,)*j+(0,);Ws=W(Ds,a);M=S(D,a,j);holes={Wm,M}
   A=S(R,a,b-1);suffix=[S(R,a,k) for k in range(b-1,-1,-1)]
   assert len(suffix)-1==b-1 and safe(suffix) and not set(suffix)&holes
   assert diff(W0,A)=={(1,b)} and diff(A,W0)=={(2,2)}
   P=rem(Ws,A,b-1,1)
   assert len(P)-1==b-2 and safe(P) and not set(P)&holes
   E=(1,)*(j-1)+(0,)*(b-j+1);B0=S(D,a,j-1)
   P=rem(W(E,a),B0,b-1,0)
   assert len(P)-1==b-1 and safe(P) and not set(P)&holes
   assert inter(T(Ds,a),T(E,a)) and inter(Ds,E)
   assert diff(Ds,B0)=={(1,j)}
   assert 1+j==b and b-2+2==b
   st["B_tall_top"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
