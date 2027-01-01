from fractions import Fraction as F
from itertools import combinations
from math import comb,lcm
import json
def h(T,k):
 D=[1]+[0]*k
 for t in T:
  for i in range(1,k+1):D[i]+=t*D[i-1]
 return D[k]
def sign(x):return (x>0)-(x<0)
def integerline(S,H):
 S,H=F(S),F(H);q=lcm(S.denominator,H.denominator)
 return q,int(q*S),int(q*H)
def det(a,b,c):
 x,y,z=a;u,v,w=b;p,q,r=c
 return x*(v*r-w*q)-y*(u*r-w*p)+z*(u*q-v*p)
def oneguard(P,i,j,o,h):
 def val(p):
  x,y=p;return y,x*x,2*x*y,y*y
 x,y=P[i][0],P[j][0];vi,vj=val(P[i]),val(P[j])
 def ratio(a):
  p=P[a];t=(p[0]-x)/(y-x);v=tuple(z-(1-t)*u-t*w for z,u,w in zip(val(p),vi,vj));assert v[0]
  return tuple(z/v[0]for z in v[1:])
 return tuple(a-b for a,b in zip(ratio(o),ratio(h)))
def tope_witnesses(L,half):
 N=len(L);V=sorted(set(F(H-K,S-T)for (S,H),(T,K)in combinations(L,2)))
 if half:
  V=[v for v in V if v>0];V=[F(0)]+V
  vs=[(a+b)/2 for a,b in zip(V,V[1:])]+[V[-1]+1]
 else:
  vs=[V[0]-1]+[(a+b)/2 for a,b in zip(V,V[1:])]+[V[-1]+1]
 W={}
 for v in vs:
  order=sorted((H-S*v,i)for i,(S,H)in enumerate(L));assert all(a[0]<b[0]for a,b in zip(order,order[1:]))
  mask=0
  W.setdefault(mask,(order[0][0]-1,v))
  for j,(z,i)in enumerate(order):
   mask|=1<<i;u=(z+order[j+1][0])/2 if j+1<N else z+1
   W.setdefault(mask,(u,v))
 return W,len(vs)
def check_case(D):
 T=D['T'];r=D['order'];k=F(D['kappa']);d=F(D['d']);e=F(D['eps']);assert r>=5 and k>=0 and d!=0
 P=[]
 for t in T:
  x=e*t;g=sum(F(comb(2*j-2,j-1),j)*k**(j-1)*x**(2*j)for j in range(1,r//2+1))
  P.append((x,g+d*x**r))
 assert all((P[b][0]-P[a][0])*(P[c][1]-P[a][1])>(P[b][1]-P[a][1])*(P[c][0]-P[a][0])for a,b,c in combinations(range(len(P)),3))
 I=list(combinations(range(len(T)),4));L=[];R=[];LI=[];RI=[]
 for a,b,c,f in I:
  q=[T[i]for i in(a,b,c,f)];S=sum(q);H=d*h(q,r-3);L.append((F(S),H));LI.append(integerline(S,H))
  def line(g,sg):
   x,y,z=g;u=y*e**(r-3)/2;v=z*e**(r-4);c=x+k*z;assert sign(u)==sg
   return v/u,-c/u
  a0=line(oneguard(P,a,c,f,b),1);a1=line(oneguard(P,b,f,a,c),-1)
  assert a0==a1
  R.append(a0);RI.append(integerline(*a0))
 assert len({S for S,H in L})==len(I)
 assert len({H for S,H in L})==len(I)
 pair_checks=0
 for i,j in combinations(range(len(I)),2):
  assert sign(L[i][0]-L[j][0])==sign(R[i][0]-R[j][0])
  if k==0:assert sign(L[i][1]-L[j][1])==sign(R[i][1]-R[j][1])
  pair_checks+=1
 sets=[set(a)for a in I];tri=zero=0
 for i,j,l in combinations(range(len(I)),3):
  z=det(LI[i],LI[j],LI[l]);q=det(RI[i],RI[j],RI[l]);assert (z==0)==(len(sets[i]|sets[j]|sets[l])==5)
  assert sign(z)==sign(q);tri+=1;zero+=z==0
 W,slices=tope_witnesses(L,k==0);guard=0
 for mask,(u,v)in W.items():
  assert (k>0 or v>0)and k+e**(r-4)*v>(e**(r-3)*u/2)**2
  for i,(a,b,c)in enumerate(RI):
   z=a*u+b*v-c;assert sign(z)==(1 if mask>>i&1 else -1)
   guard+=1
 return {'n':len(T),'order':r,'kappa':str(k),'d':str(d),'distinct_lines':len(I),'pair_slope_checks':pair_checks,'triple_determinants':tri,'structural_concurrences':zero,'vertical_slices':slices,'topes_replayed':len(W),'actual_line_signs':guard}
def check_conic(D):
 T=D['T'];k=F(D['kappa']);e=F(D['eps']);P=[]
 for t in T:
  x=e*t;P.append((x/(1+k*x*x),x*x/(1+k*x*x)))
 assert all(x*x+k*y*y==y for x,y in P)
 I=list(combinations(range(len(T)),4));L=[];R=[]
 for a,b,c,f in I:
  S=sum(T[i]for i in(a,b,c,f));L.append((F(S),F(0)))
  def line(g,sg):
   x,y,z=g;assert x+k*z==0;u=y*e/2;v=z;assert sign(u)==sg
   return v/u
  z=line(oneguard(P,a,c,f,b),1);assert z==line(oneguard(P,b,f,a,c),-1)
  R.append(z)
 assert all(sign(L[i][0]-L[j][0])==sign(R[i]-R[j])!=0 for i,j in combinations(range(len(I)),2))
 W,slices=tope_witnesses(L,k<=0);ng=0
 for mask,(u,v)in W.items():
  scale=k/(2*(1+abs(v)))if k>0 else F(1)
  B=e*scale*u/2;C=k+scale*v;assert C>B*B
  for i,z in enumerate(R):
   assert sign(scale*(u+z*v))==(1 if mask>>i&1 else -1);ng+=1
 return {'n':len(T),'kappa':str(k),'distinct_lines':len(I),'topes_replayed':len(W),'actual_line_signs':ng}
def order_specific(d):
 T=d['T'];I=list(combinations(range(len(T)),4))
 def rows(k,E):
  plus=[];minus=[]
  for a,b,c,f in I:
   S=sum(T[i]for i in(a,b,c,f));H=h([T[i]for i in(a,b,c,f)],k)
   if (a,c)in E:plus.append((S,H,(a,b,c,f)))
   if (b,f)in E:minus.append((S,H,(a,b,c,f)))
  return plus,minus
 result=[]
 for D in d['witnesses']:
  E={tuple(p)for p in D['edges']};k=D['k'];u=F(D['u']);v=F(D['v'])
  L,U=rows(k,E);assert all(u+S*v>H for S,H,q in L)and all(u+S*v<H for S,H,q in U)
  L,U=rows(D['excluded_k'],E);lo=[];hi=[]
  for S,H,q in L:
   for Z,W,p in U:
    assert Z!=S
    b=F(W-H,Z-S);(hi if Z>S else lo).append((b,q,p))
  a,b=max(lo),min(hi);assert a[0]>b[0]
  result.append({'included_order':k+3,'excluded_order':D['excluded_k']+3,'positive_guard_count':len(rows(k,E)[0])+len(rows(k,E)[1]),'excluded_v_lower':str(a[0]),'excluded_v_upper':str(b[0]),'lower_guard_quads':[a[1],a[2]],'upper_guard_quads':[b[1],b[2]]})
 return result
def check(d):return {'cases':[check_case(D)for D in d['jets']],'exact_conic_cases':[check_conic(D)for D in d['exact_conics']],'different_same_parity_orders':order_specific(d['order_compare'])}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
