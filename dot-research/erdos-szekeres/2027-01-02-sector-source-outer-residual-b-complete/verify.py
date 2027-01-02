from itertools import permutations
from collections import defaultdict
import json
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
 for a in range(2,13):
  for b in range(3,13):
   R=(1,)+(0,)*(b-1);D=(0,)*b;W0=W(D,a);Wm=W(R,a)
   M=S(D,a,2);holes={Wm,M}
   A0=S(D,a,3);A2=(a,2)+(0,)*(b-2);B0=(a,)+(0,)*(b-1)
   pre=[S(D,a,i) for i in range(b,2,-1)]
   assert len(pre)-1==b-3 and safe(pre) and not set(pre)&holes
   assert diff(A0,A2)=={(1,3)} and diff(A2,A0)=={(2,2)}
   assert all(u>=2 for u,c in diff(B0,R))
   Ds=(1,1)+(0,)*(b-2);Ws=W(Ds,a);P=rem(Ws,A2,b-1,1)
   assert P[-1]==A2 and len(P)-1==b-2 and safe(P) and not set(P)&holes
   assert interval(P[-2],P[-1])[1]<=2
   assert diff(A0,Ds)=={(u,1) for u in range(2,a+1)}|{(1,3)}
   assert diff(Ds,R)=={(1,2)}
   assert inter(T(Ds,a),T(D,a))
   st["vertical_two_cell_cases"]+=1
   if a>=3:
    Ds=(2,1)+(0,)*(b-2);Ws=W(Ds,a);P=rem(Ws,A0,b-1,0)
    assert len(P)-1==b-1 and safe(P) and not set(P)&holes
    assert interval(P[-2],P[-1])[1]<=3
    assert diff(A0,Ds)=={(u,1) for u in range(3,a+1)}|{(1,3)}
    E=(2,)+(0,)*(b-1);Z=W(E,a);A3=(a,3)+(0,)*(b-2)
    assert inter(T(Ds,a),T(E,a))
    P=rem(Z,A3,b-1,1)+[B0]
    assert len(P)-1==b-1 and safe(P) and not set(P)&holes
    assert diff(Ds,B0)=={(1,2)}
    assert diff(B0,Ds)=={(u,1) for u in range(3,a+1)}
    st["mixed_width_cases"]+=1
   if b<4:continue
   j=b-1;Ds=(1,)*j+(0,);Ws=W(Ds,a);M=S(D,a,j);holes={Wm,M}
   A=S(R,a,b-1)
   suff=[S(R,a,k) for k in range(b-1,-1,-1)]
   assert len(suff)-1==b-1 and safe(suff) and not set(suff)&holes
   assert diff(W0,A)=={(1,b)} and diff(A,W0)=={(2,2)}
   P=rem(Ws,A,b-1,1)
   assert len(P)-1==b-2 and safe(P) and not set(P)&holes
   assert interval(P[-2],P[-1])[1]<=2
   assert diff(W0,Ds)=={(u,1) for u in range(2,a+1)}|{(1,b)}
   E=(1,)*(j-1)+(0,)*(b-j+1);B=S(D,a,j-1)
   P=rem(W(E,a),B,b-1,0)
   assert len(P)-1==b-1 and safe(P) and not set(P)&holes
   assert inter(T(Ds,a),T(E,a))
   assert diff(Ds,B)=={(1,j)}
   assert diff(B,Ds)=={(u,1) for u in range(2,a+1)}
   suff=[S(D,a,k) for k in range(j-1,-1,-1)]
   assert len(suff)-1==j-1 and safe(suff) and not set(suff)&holes
   st["tall_plateau_cases"]+=1
 for n in range(2,9):
  for y in permutations(range(n)):
   succ=[{k for k in range(i+1,n) if y[i]<y[k]} for i in range(n)]
   for i in range(n):
    Q=[q for q in succ[i] if succ[q]]
    if Q:
     q=max(Q);assert all(not succ[k] for k in succ[q])
     st["terminal_cell_checks"]+=1
   st["permutations"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
