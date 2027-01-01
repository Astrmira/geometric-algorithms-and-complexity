from fractions import Fraction as Q
from itertools import combinations,product
from math import prod,lcm,gcd,isqrt,ceil,floor
import json

def prime(x):return x>=2 and all(x%d for d in range(2,isqrt(x)+1))
def primes(n):
 while True:
  if prime(n):yield n
  n+=1

def crt(a,m,b,n):
 assert gcd(m,n)==1
 return (a+m*((b-a)*pow(m,-1,n)%n))%(m*n),m*n
def points(origin,gaps):
 x=[origin]
 for a in gaps:x.append(x[-1]+a)
 return x

def averaged(X,index,S,w):
 return sum(v*X[index+s]for s,v in zip(S,w))

def group(origin,h,S,w,ell,G,delta,target=None):
 u=max(S)//h;R={s%h for s in S};f=next(i for i in range(h)if i not in R);K=ell+u
 gaps=[delta if i%h in R else G for i in range(h*K)]
 X=points(origin,gaps);Y=[averaged(X,h*j,S,w)for j in range(ell)]
 if target is None:return gaps,X,Y,0
 D=[target[j+1]-target[j]-(Y[j+1]-Y[j])for j in range(ell-1)]
 M=[[Q(0)for i in range(ell-1)]for j in range(ell-1)]
 for j in range(ell-1):
  for s,v in zip(S,w):
   a,b=divmod(s,h);t=j+a+(f<b)
   if t<ell-1:M[j][t]+=v
  assert all(M[j][i]==0 for i in range(j)) and M[j][j]>=w[0]>0
 change=[Q(0)]*(ell-1)
 for j in range(ell-2,-1,-1):
  change[j]=(D[j]-sum(M[j][v]*change[v]for v in range(j+1,ell-1)))/M[j][j]
 for t,v in enumerate(change):gaps[t*h+f]+=v
 X=points(origin,gaps)
 for j in range(ell-1):
  actual=averaged(X,h*(j+1),S,w)-averaged(X,h*j,S,w)
  assert actual-Y[j+1]+Y[j]==D[j]
 shift=target[0]-averaged(X,0,S,w);origin+=shift;X=points(origin,gaps)
 assert all(averaged(X,h*j,S,w)==target[j] for j in range(ell))
 assert all(averaged(X,h*j+1,S,w)-target[j]==delta for j in range(ell))
 assert all(x>0 and (x==delta if i%h in R else x>delta)for i,x in enumerate(gaps))
 return gaps,X,target,(ell-1)*(ell-1)+ell*3

def bank(d,r,h,S,wn,ell,groups,L,m):
 w=[Q(v,sum(wn))for v in wn];R={s%h for s in S};u=max(S)//h
 assert len(R)<h and S[0]==0 and len(S)==len(w) and min(w)>0
 J=list(combinations(range(r),d));P={I:p for I,p in zip(J,primes(3))}
 B={I:p for I,p in zip(J,primes(max(P.values())+2))}
 AP=[lcm(*(P[I]for I in J if i in I))for i in range(r)]
 AB=[lcm(*(P[I]*B[I]for I in J if i in I))for i in range(r)]
 H=[AP[i]*prod(B[I]for I in J if i in I)for i in range(r)]
 delta=[Q(i+1,r*d+1)for i in range(r)]
 assert all(sum(delta[i]for i in I)<P[I]for I in J)
 s=[v*ell for v in groups];T=[];sites=[];indices=[];targets=[];checks=0;gap_checks=0
 for i in range(r):
  N=groups[i]*len(R)*(ell+u);p=L-N
  inside=(h-len(R))*(ell+u);outside=p-groups[i]*inside
  assert outside>=groups[i]
  ext=[outside//groups[i]+(j<outside%groups[i])for j in range(groups[i])]
  # Large simplified superincreasing blocks; dominate every bounded CRT/triangular correction.
  t=AB[i]*ceil(Q(10**6*L*(H[i]+sum(T)+1),AB[i]));T.append(t)
  G=(t-N*delta[i])/p
  base=Q(0);blocks=[];Yall=[]
  for g in range(groups[i]):
   _,X,Y,_=group(base,h,S,w,ell,G,delta[i])
   Ys=[]
   for j,target in enumerate(Y):
    phase=g*ell+j;a,M=0,AP[i]
    for I in J:
     if i not in I:continue
     digit=prod(s[z]for z in I if z<i)
     a,M=crt(a,M,phase*digit%B[I],B[I])
    assert M==H[i]
    real=a+floor((target-a)/M+Q(1,2))*M
    assert abs(real-target)<=Q(M,2) and real%AP[i]==0
    for I in J:
     if i in I:assert real%B[I]==phase*prod(s[z]for z in I if z<i)%B[I];checks+=1
    Ys.append(Q(real))
   _,XX,YY,ch=group(base,h,S,w,ell,G,delta[i],Ys);checks+=ch
   blocks.append(XX);Yall.extend(YY)
   base=X[-1]+ext[g]*G
  assert base==t
  # Join every perturbed group and wrap exactly to translated first group.
  x=[blocks[0][0]];chosen=[]
  for g,X in enumerate(blocks):
   assert x[-1]==X[0]
   chosen.extend(len(x)-1+h*j for j in range(ell))
   x.extend(X[1:])
   stop=blocks[g+1][0]if g+1<len(blocks)else blocks[0][0]+t
   gap=(stop-x[-1])/ext[g];assert gap>delta[i]
   for _ in range(ext[g]):x.append(x[-1]+gap)
  assert len(x)==L+1 and x[-1]-x[0]==t
  gaps=[b-a for a,b in zip(x,x[1:])]
  assert min(gaps)==delta[i]
  assert sum(g==delta[i]for g in gaps)==N
  # Validate maximum broad correction explicitly in geometry; finite controls do not optimize this large t.
  assert all(g>0 for g in gaps)
  gap_checks+=len(gaps)
  full=list(x)
  for z in range(1,m):full.extend(q+z*t for q in x[1:])
  ix=[z*L+g for z in range(m)for g in chosen]
  for z in range(m):
   for j,I in enumerate(chosen):
    a=averaged(full,z*L+I,S,w);b=averaged(full,z*L+I+1,S,w)
    assert a==z*t+Yall[j] and b-a==delta[i];checks+=2
  sites.append(full);indices.append(ix);targets.append(Yall)
 phases=windows=0
 for I in J:
  table={}
  for phase in product(*(range(s[i])for i in I)):
   z=sum(p0*prod(s[j]for j in I if j<i)for i,p0 in zip(I,phase))%B[I];table.setdefault(z,phase)
  assert len(table)==min(prod(s[i]for i in I),B[I]);phases+=len(table)
  W=[]
  for phase,zs in product(table.values(),product(range(m),repeat=d)):
   a=sum(averaged(sites[i],indices[i][z*s[i]+p],S,w)for i,z,p in zip(I,zs,phase))
   b=sum(averaged(sites[i],indices[i][z*s[i]+p]+1,S,w)for i,z,p in zip(I,zs,phase))
   assert a.denominator==1 and a.numerator%P[I]==0 and b-a==sum(delta[i]for i in I)<P[I]
   W.append((a,b))
  W.sort();assert all(a[1]<b[0]for a,b in zip(W,W[1:]));windows+=len(W)
 return dict(d=d,r=r,h=h,support=S,residues=sorted(R),ell=ell,groups=groups,site_count_per_stock=m*L+1,phase_combinations=phases,actual_real_windows=windows,original_gap_checks=gap_checks,true_endpoint_crt_triangular_checks=checks)
if __name__=='__main__':
 C=[bank(2,4,2,[0,2,6],[2,3,7],4,[3,2,2,1],72,2),bank(3,4,2,[0,4,8],[1,9,2],3,[2,2,1,1],56,2),bank(3,4,3,[0,3,9],[4,1,6],3,[2,1,1,1],64,2),bank(2,4,3,[0,1,3],[1,3,5],4,[2,2,1,1],60,3),bank(3,4,4,[0,1,4,9],[1,5,7,3],3,[2,1,1,1],64,2)]
 print(json.dumps(dict(cases=C,real_windows=sum(c['actual_real_windows']for c in C),endpoint_controls=sum(c['true_endpoint_crt_triangular_checks']for c in C),gap_controls=sum(c['original_gap_checks']for c in C)),sort_keys=True))
