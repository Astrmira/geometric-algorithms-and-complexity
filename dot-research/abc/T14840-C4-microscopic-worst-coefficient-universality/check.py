from fractions import Fraction as F
from itertools import combinations
from math import comb
import json
def h(T,k):
 D=[F(1)]+[F(0)]*k
 for t in T:
  for i in range(1,k+1):D[i]+=t*D[i-1]
 return D[k]
def physical(T,r,kappa,d,e):
 P=[]
 for t in T:
  x=e*t;g=sum(F(comb(2*j-2,j-1),j)*kappa**(j-1)*x**(2*j)for j in range(1,r//2+1))
  P.append((x,g+d*x**r))
 return P
def oneguard(P,i,j,o,h):
 def val(p):
  x,y=p;return y,x*x,2*x*y,y*y
 x,y=P[i][0],P[j][0];vi,vj=val(P[i]),val(P[j])
 def ratio(a):
  p=P[a];t=(p[0]-x)/(y-x);v=tuple(z-(1-t)*u-t*w for z,u,w in zip(val(p),vi,vj));assert v[0]
  return tuple(z/v[0]for z in v[1:])
 return tuple(a-b for a,b in zip(ratio(o),ratio(h)))
def guard(T,P,r,kappa,d,e,i,j,o,a):
 assert i<a<j and (o<i or o>j)
 sg=1 if o>j else -1
 S=T[i]+T[j]+T[o]+T[a];H=d*h([T[x]for x in(i,j,o,a)],r-3)
 A,B,C=oneguard(P,i,j,o,a);u=B*e**(r-3)/2;v=C*e**(r-4);c=A+kappa*C;assert (u>0)==(sg>0)
 return (S,H,sg),(v/u,-c/u,sg)
def bounds(R):
 L=[(s,h)for s,h,g in R if g>0];U=[(s,h)for s,h,g in R if g<0];lo=None;hi=None
 for s,h in L:
  for t,k in U:
   if t==s:
    if h>=k:return True,None,None
    continue
   z=(k-h)/(t-s)
   if t>s:hi=z if hi is None else min(hi,z)
   else:lo=z if lo is None else max(lo,z)
 return lo is not None and hi is not None and lo>hi,lo,hi
def check_triple(D):
 m=D['m'];r=D['r'];kap=F(D['kappa']);d=F(D['d']);e=F(D['eps']);R=F(D['ratio']);del0=F(D['width'])
 T=[R**a+b*del0 for a in range(1,m+1)for b in(-1,0,1)]
 assert T==sorted(set(T));P=physical(T,r,kap,d,e)
 req=[(3*a+1,3*b+1)for a,b in combinations(range(m),2)]
 rows=[];actual=[]
 for i,j in req:
  S=[];A=[]
  for o,h0 in [(i-1,j-1),(j+1,i+1),(i-1,i+1),(j+1,j-1)]:
   a,b=guard(T,P,r,kap,d,e,i,j,o,h0);S.append(a);A.append(b)
  rows.append(S);actual.append(A)
 for a,b in combinations(range(len(req)),2):
  assert bounds(rows[a]+rows[b])[0],(D,a,b);assert bounds(actual[a]+actual[b])[0],(D,a,b)
 # Verify every selected pair individually has one actual witness (and moreover all guards) at sufficiently large v in its original parabolic window.
 for i,j in req:
  lo=T[i-1]+T[i]+T[j-1]+T[j];hi=T[i]+T[i+1]+T[j]+T[j+1];z=(lo+hi)/2
  V=F(1)
  R=[]
  for o in list(range(i))+list(range(j+1,len(T))):
   for h0 in range(i+1,j):
    a,b=guard(T,P,r,kap,d,e,i,j,o,h0);R.append(b)
  # Actual representative direction from strict normalized rows; each linear coefficient (S-z)*sg is positive.
  for S,H,sg in R:
   c=(S-z)*sg;assert c>0;V=max(V,sg*H/c+1)
  u=-z*V;assert kap+e**(r-4)*V>(e**(r-3)*u/2)**2
  assert all(sg*(u+S*V-H)>0 for S,H,sg in R)
 return {'n':len(T),'r':r,'kappa':str(kap),'d':str(d),'individually_supported_requests':len(req),'incompatible_pairs':comb(len(req),2),'model_and_physical_rows':4*len(req)}
def tfrom(d):
 T=[F(0)]
 for x in d:T.append(T[-1]+F(x))
 return T
def greedy(V):
 P=[];end=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if end is None or l>=end:P.append((l,u,i,j));end=u
 return P
def motifs(A,B):
 X=[a+b for a,b in zip(A,A[1:])];Y=[a+b for a,b in zip(B,B[1:])]
 return greedy([(X[i-1]+Y[j-1],X[i]+Y[j],i,j)for i in range(1,len(A)-1)for j in range(1,len(B)-1)])
def check_sentinel(D,data):
 A=tfrom(data['A_gaps']);B=tfrom(data['B_gaps']);m=D['m'];r=D['r'];kap=F(D['kappa']);d=F(D['d']);e=F(D['eps']);L=F(data['separation']);T=[];S=[]
 Q=(A,B);M={(i,j):motifs(Q[i],Q[j])for i in range(2)for j in range(2)}
 for i in range(2*m):T.extend(t+L*2**i for t in Q[i%2])
 for i,j in combinations(range(2*m),2):
  for l,u,a,b in M[i%2,j%2]:
   p=9*i+a;q=9*j+b;lo=T[p-1]+T[p]+T[q-1]+T[q];hi=T[p]+T[p+1]+T[q]+T[q+1];S.append((lo,hi,p,q))
 S.sort();assert len(S)==22*m*m-9*m
 # All contacts structural, all other windows separated.
 for a,b in zip(S,S[1:]):
  assert a[1]<=b[0]
  if a[1]==b[0]:assert (a[2]+1,a[3]+1)==(b[2],b[3])
 sentinel=F(D['sentinel'])*T[-1]
 if d>0:
  T.append(sentinel);s=len(T)-1
 else:
  assert (r-3)%2==0;T.insert(0,-sentinel);s=0;S=[(lo,hi,p+1,q+1)for lo,hi,p,q in S]
 assert T==sorted(set(T));P=physical(T,r,kap,d,e)
 RR=[];AA=[]
 for lo,hi,i,j in S:
  Z=[];Y=[]
  for o,h0 in [(i-1,j-1),(j+1,i+1),(s,i+1 if d>0 else j-1)]:
   a,b=guard(T,P,r,kap,d,e,i,j,o,h0);Z.append(a);Y.append(b)
  RR.append(Z);AA.append(Y)
 gaps=touch=0
 for a,b in combinations(range(len(S)),2):
  if S[a][1]==S[b][0]:
   assert (S[a][2]+1,S[a][3]+1)==(S[b][2],S[b][3]);touch+=1
  else:
   assert S[a][1]<S[b][0];assert bounds(RR[a]+RR[b])[0],(D,a,b);assert bounds(AA[a]+AA[b])[0],(D,a,b);gaps+=1
 return {'n':len(T),'r':r,'d':str(d),'packed_requests':len(S),'strict_gap_exclusions':gaps,'structural_crossing_exclusions':touch,'model_and_physical_rows':3*len(S)}
def par_window(T,i,j):
 if j==i+1 or (i==0 and j==len(T)-1):return None,None
 return (T[i-1]+T[i]+T[j-1]+T[j]if i else None,T[i]+T[i+1]+T[j]+T[j+1]if j+1<len(T)else None)
def before(a,b):return a[1]is not None and b[0]is not None and a[1]<=b[0]
def check_all_sentinel(D):
 X=[F(t)for t in D['base']];N=len(X);sums=[sum(x)for x in combinations(X,4)];assert len(sums)==len(set(sums))
 r=D['r'];kap=F(D['kappa']);d=F(D['d']);e=F(D['eps']);R=F(D['sentinel'])*X[-1]
 T=[X[0]-1]+X+[R]if d>0 else [-R]+X+[X[-1]+1];s=len(T)-1 if d>0 else 0
 P=physical(T,r,kap,d,e);req=[(i,j)for i,j in combinations(range(N),2)if j>i+1];W={p:par_window(X,*p)for p in req}
 rows={};actual={}
 for i,j in req:
  a,b=i+1,j+1;M=[];A=[]
  for o,h0 in [(a-1,b-1),(b+1,a+1),(s,a+1 if d>0 else b-1)]:
   x,y=guard(T,P,r,kap,d,e,a,b,o,h0);M.append(x);A.append(y)
  rows[i,j]=M;actual[i,j]=A
 strict=touch=0
 for a,b in combinations(req,2):
  if before(W[b],W[a]):a,b=b,a
  if not before(W[a],W[b]):continue
  if W[a][1]==W[b][0]:
   assert a[0]<b[0]<a[1]<b[1];touch+=1
  else:
   assert bounds(rows[a]+rows[b])[0]and bounds(actual[a]+actual[b])[0];strict+=1
 return {'n_before':N,'n_after':len(T),'r':r,'d':str(d),'strict_gap_exclusions':strict,'structural_crossing_exclusions':touch}
def tope_witnesses(L):
 V=sorted(set(F(H-K,S-T)for (S,H),(T,K)in combinations(L,2)));vs=[V[0]-1]+[(a+b)/2 for a,b in zip(V,V[1:])]+[V[-1]+1];W={}
 for v in vs:
  O=sorted((H-S*v,i)for i,(S,H)in enumerate(L));mask=0;W.setdefault(mask,(O[0][0]-1,v))
  for j,(z,i)in enumerate(O):
   mask|=1<<i;u=(z+O[j+1][0])/2 if j+1<len(O)else z+1;W.setdefault(mask,(u,v))
 return W
def check_zoom(D):
 X=[F(t)for t in D['base']];k=D['k'];d=F(D['d']);t0=F(D['t0']);delta=F(D['delta']);I=list(combinations(range(len(X)),4))
 C0=d*comb(k+3,k)*t0**k;V0=d*comb(k+3,k-1)*t0**(k-1);d2=d*comb(k+3,k-2)*t0**(k-2);L=[];A=[]
 for q in I:
  xt=[X[i]for i in q];S=sum(xt);HH=d*h([t0+delta*x for x in xt],k);H=d2*h(xt,2)
  L.append((S,H));A.append((S,(HH-C0-delta*S*V0)/(delta*delta)))
 assert len(set(S for S,H in L))==len(I)
 def sg(x):return (x>0)-(x<0)
 tri=zero=0
 for i,j,l in combinations(range(len(I)),3):
  def det(B):
   x,y=B[i];z,u=B[j];w,v=B[l];return (z-x)*(v-y)-(w-x)*(u-y)
  z,zz=det(L),det(A);assert (z==0)==(len(set(I[i])|set(I[j])|set(I[l]))==5)
  assert sg(z)==sg(zz);tri+=1;zero+=z==0
 if D['half']and V0<0:
  bound=-V0/delta
  assert all(F(H-K,S-T)<bound for(S,H),(T,K)in combinations(A,2))
  return {'k':k,'d':str(d),'half':True,'t0':str(t0),'triple_checks':tri,'structural_zero':zero,'parabolic_order_for_entire_halfplane':True}
 W=tope_witnesses(L);cnt=0
 for mask,(u,v)in W.items():
  assert not D['half']or V0+delta*v>0
  assert all(sg(u+S*v-H)==(1 if mask>>i&1 else -1) for i,(S,H)in enumerate(A));cnt+=len(A)
 return {'k':k,'d':str(d),'half':D['half'],'t0':str(t0),'triple_checks':tri,'structural_zero':zero,'full_h2_topes':len(W),'true_line_signs':cnt}
def check(d):return {'triple_clusters':[check_triple(D)for D in d['triples']],'sentinel_motifs':[check_sentinel(D,d['motifs'])for D in d['sentinels']],'all_original_sentinel':[check_all_sentinel(D)for D in d['all_original']],'secondary_zoom':[check_zoom(D)for D in d['zooms']]}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
