from fractions import Fraction as F
from itertools import combinations
import json
def generic(T):
 T=[F(t)+F(2**i,2**24)for i,t in enumerate(T)]
 S=[sum(c)for c in combinations(T,4)];assert len(S)==len(set(S))
 return T
def stock(T,e,k,d):
 P=[]
 for t in T:
  x=e*t;y=x*x+k*x**4+d*x**5;P.append((x,y))
 assert all((P[b][0]-P[a][0])*(P[c][1]-P[a][1])>(P[b][1]-P[a][1])*(P[c][0]-P[a][0])for a,b,c in combinations(range(len(P)),3))
 return P
def rows(P,i,j):
 def vals(p):
  x,y=p;return y,x*x,2*x*y,y*y
 x,y=P[i][0],P[j][0];vi,vj=vals(P[i]),vals(P[j]);R={}
 for a,p in enumerate(P):
  if a in(i,j):continue
  t=(p[0]-x)/(y-x);v=tuple(z-(1-t)*u-t*w for z,u,w in zip(vals(p),vi,vj))
  assert (v[0]<0)==(i<a<j)and v[0]
  R[a]=tuple(z/v[0]for z in v[1:])
 return [(tuple(u-v for u,v in zip(R[o],R[h])),o,h)for o in R if not i<o<j for h in R if i<h<j]
def win(T,i,j):
 if j==i+1 or i==0 and j==len(T)-1:return None,None
 return (T[i-1]+T[i]+T[j-1]+T[j]if i else None,T[i]+T[i+1]+T[j]+T[j+1]if j+1<len(T)else None)
def inside(w,z):return (w[0]is None or z>w[0])and(w[1]is None or z<w[1])
def strict(R,Q):return all(sum(a*b for a,b in zip(r,Q))>0 for r,o,h in R)
def crossing(a,b):i,j=a;k,l=b;return i<k<j<l or k<i<l<j
def lo_hi(R,k,e):
 L=[];U=[]
 for (a,b,c),o,h in R:
  zc=-e*b/2;assert zc and (zc>0)==(o<h)
  a0=-c/zc;a1=-(c+(a+k*c)*(-1/k))/zc
  if zc>0:L.append(min(a0,a1))
  else:U.append(max(a0,a1))
 return max(L)if L else None,min(U)if U else None
def check_negative(d):
 out=[]
 for D in d['negative']:
  T=generic(D['base']);e=F(D['epsilon']);k=F(D['quartic']);c=F(D['quintic']);assert k<0
  P=stock(T,e,k,c);N=len(T);pairs=list(combinations(range(N),2));W={a:win(T,*a)for a in pairs};R={a:rows(P,*a)for a in pairs};V={a:lo_hi(R[a],k,e)for a in pairs}
  ends=sorted(set(x for w in W.values()for x in w if x is not None));Z=[ends[0]-1]+[(a+b)/2 for a,b in zip(ends,ends[1:])]+[ends[-1]+1]
  pos=guard=0
  D0=(1-k)/2
  for z in Z:
   Q=(F(1,2),-e*D0*z/2,F(1,2));assert Q[0]*Q[2]>Q[1]**2
   for a in pairs:
    if inside(W[a],z):
     assert strict(R[a],Q);pos+=1;guard+=len(R[a])
  separated=touch=compatible=0
  for a,b in combinations(pairs,2):
   def order(A,B):return A[1]is not None and B[0]is not None and A[1]<=B[0]
   if order(W[b],W[a]):a,b=b,a
   if not order(W[a],W[b]):compatible+=1;continue
   if W[a][1]==W[b][0]:
    assert crossing(a,b);touch+=1
   else:
    assert V[a][1] is not None and V[b][0]is not None and V[a][1]<V[b][0],(a,b)
    separated+=1
  out.append({'sites':N,'metric_cells':len(Z),'positive_pair_checks':pos,'positive_guard_rows':guard,'structural_crossing_exclusions':touch,'strict_gap_exclusions':separated,'remaining_compatible_pairs_of_requests':compatible})
 return out
def check_positive(d):
 D=d['positive'];T=generic(D['base']);e=F(D['epsilon']);k=F(D['quartic']);c=F(D['quintic']);u=F(D['u']);v=F(D['v']);P=stock(T,e,k,c);Q=(F(1),e*e*u/2,k+e*v)
 assert k>0 and Q[0]*Q[2]>Q[1]**2
 S=[tuple(p)for p in D['requests']];a,b=S;wa,wb=win(T,*a),win(T,*b);assert wa[0]>wb[1] or wb[0]>wa[1]
 guards=0;min_margin=None
 for i,j in S:
  R=rows(P,i,j);assert strict(R,Q);guards+=len(R)
  for _,o,h in R:
   z=[T[i],T[j],T[o],T[h]];H=sum(z[a]*z[b] for a in range(4)for b in range(a,4))
   dd=1 if o>h else -1; margin=dd*(u+v*sum(z)-c*H)
   assert margin>F(1,2)
   if min_margin is None or margin<min_margin:min_margin=margin
 return {'sites':len(T),'requests':S,'full_guard_rows':guards,'minimum_tangent_signed_margin_gt_half':min_margin>F(1,2)}
def check(d):return {'negative':check_negative(d),'positive_osculating_quintic':check_positive(d)}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
