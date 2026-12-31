from fractions import Fraction as F
from pathlib import Path
import itertools,math,json
D=Path(__file__).resolve().parent
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def sub(x,y):return [a-b for a,b in zip(x,y)]
def row(x):
 d=math.lcm(*(a.denominator for a in x));return [int(a*d)for a in x]
def det(A):
 A=[list(r)for r in A];n=len(A);sg=1;last=1
 for k in range(n-1):
  h=next((i for i in range(k,n)if A[i][k]),None)
  if h is None:return 0
  if h!=k:A[h],A[k]=A[k],A[h];sg=-sg
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    q=A[i][j]*b-A[i][k]*A[k][j];assert q%last==0;A[i][j]=q//last
   A[i][k]=0
  last=b
 return sg*A[-1][-1]
def solve(A,b):
 d=det(A);assert d
 return [F(det([[b[i]if j==k else a for j,a in enumerate(r)]for i,r in enumerate(A)]),d)for k in range(len(A))]
def sphere_catalogue(P):
 # Strict ordinary score arrangement independent from projective cone proof.
 n=len(P);H={};scorechecks=0;skip=0
 for I in itertools.combinations(range(n),4):
  s=P[I[0]];A0=[[2*x for x in sub(P[i],s)]for i in I[1:]];b0=[dot(P[i],P[i])-dot(s,s)for i in I[1:]]
  M=[row(a+[b])for a,b in zip(A0,b0)];A=[a[:3]for a in M];b=[a[3]for a in M]
  if not det(A):
   assert I==(0,1,2,3);skip+=1;continue
  c=solve(A,b);r=dot(sub(c,s),sub(c,s));assert r>0
  pos=[];Z=[]
  for i,p in enumerate(P):
   v=r-dot(sub(p,c),sub(p,c));scorechecks+=1
   if v>0:pos.append(i)
   if not v:Z.append(i)
  assert tuple(Z)==I
  if len(pos)>3:continue
  for J in itertools.combinations(Z,3-len(pos)):H[tuple(sorted(pos+list(J)))]=(I,c,r)
 assert skip==1
 return H,scorechecks
def strict_witness(P,T,W):
 I,c,r=W;T=set(T);M=[row([*P[i],F(1),F(1 if i in T else -1)])for i in I];h=solve([a[:4]for a in M],[a[4]for a in M]);eps=F(1)
 for i,p in enumerate(P):
  f=r-dot(sub(p,c),sub(p,c));q=dot(h,[*p,1])
  if i in I:assert not f and q==(1 if i in T else -1)
  elif q:eps=min(eps,abs(f)/(2*abs(q)))
 a=[2*x+eps*y for x,y in zip(c,h[:3])];b=r-dot(c,c)+eps*h[3];d=[x/2 for x in a];r2=b+dot(d,d);assert r2>0
 assert all((r2-dot(sub(p,d),sub(p,d)))*(1 if i in T else -1)>0 for i,p in enumerate(P))
 return {'target':sorted(T),'center':[str(x)for x in d],'radius2':str(r2),'contact_source':list(I),'perturbation':str(eps)}
def norm(x):
 a,b,c=x;assert c
 v=[a/-c,b/-c,1/-c,dot(x,x)/-c];assert v[2]*v[3]==v[0]**2+v[1]**2+1
 return v
def check(S):
 P=[[F(a)for a in p]for p in S['P']];t=S['type'];m=S['count'];n=len(P);assert n==m+(5 if t==3 else 4) and len(set(map(tuple,P)))==n
 K=P[:4];pole=[0,0,0,0,1];Y=[row([*x,F(1),dot(x,x)])for x in P]+[pole];zero=[I for I in itertools.combinations(range(n+1),5)if not det([Y[i]for i in I])];assert zero==[(0,1,2,3,n)]
 k=[[x,y,F(1),x*x+y*y]for x,y,z in K];assert all(z==0 for _,_,z in K);k.append([0,0,0,1]) # pole in wall span
 if t==3:
  assert K==[[-2,0,0],[2,0,0],[0,-1,0],[0,1,0]]
  c=[1,1,-1,-1,-6];T={0,1,4};E=list(range(5,n));B=P[4];assert B[2]>0
 else:
  assert K==[[1,0,0],[F(-3,5),F(4,5),0],[F(-3,5),F(-4,5),0],[0,0,0]]
  c=[F(3,8),F(5,16),F(5,16),-1,-1];T={0,1,2};E=list(range(4,n))
 assert all(sum(c[i]*k[i][j]for i in range(5))==0 for j in range(4))
 assert all(P[i][2]<0 for i in E);V={i:norm(P[i])for i in E}
 records=[]
 def cert(u,sv,cc,target,theta):
  assert all(x>0 for x in cc)
  assert [sum(sv[i]*cc[i]*k[i][j]for i in range(5))for j in range(4)]==u
  records.append({'target':sorted(target),'theta':str(theta),'positive':[str(x)for x in cc]})
 if t==3:
  Bn=norm(B);assert Bn[2]<0 and Bn[3]<0
  W=V[5]
  for i in E[1:]:
   v=V[i]
   for a,theta in ((0,F(5,8)),(1,F(3,8))):
    u=[x-theta*y-(1-theta)*z for x,y,z in zip(v,Bn,W)];X,Yv,Z,Q=u;assert X>0 if a==0 else X<0
    cc=[abs(X)/4,abs(X)/4,(Z-Yv)/2,(Z+Yv)/2,Q-Z]
    cert(u,[-1 if i==a else 1 for i in range(5)],cc,{a,4,i},theta)
 else:
  if m>=2:
   w1,w2=V[4],V[5]
   for i in E[2:]:
    for exc,theta in ((0,F(1,2)),(1,F(1,6)),(2,F(5,6))):
     v=V[i];u=[x-theta*y-(1-theta)*z for x,y,z in zip(v,w1,w2)];X,Yv,Z,Q=u;a=F(1,10)
     if exc==0:
      s=F(5,3)*(X-a);b=(s-F(5,4)*Yv)/2;c0=(s+F(5,4)*Yv)/2
      cc=[a,b,c0]
     elif exc==1:
      b=F(5,4)*Yv-a;c0=F(3,5)*(b-a)-X;cc=[c0,a,b]
     else:
      b=-F(5,4)*Yv-a;c0=F(3,5)*(b-a)-X;cc=[c0,b,a]
     ss=[1 if j==exc else -1 for j in range(3)];r=sum(s*w for s,w in zip(ss,cc));cc += [Z-r,Q-r]
     cert(u,ss+[1,1],cc,(T-{exc})|{i},theta)
 H,checks=sphere_catalogue(P);marked=sorted(i for i in E if any(tuple(sorted((a,b,i)))in H for a,b in itertools.combinations(T,2)))
 assert marked==(E[:1] if t==3 else E[:min(2,m)])
 pairs=[list(q)for q in sorted(H)if len(set(q)&T)==2 and any(i in E for i in q)]
 # Type IV lower mechanism: each of the 3 target pairs has an actual outside witness.
 if t==4:assert all(any(tuple(sorted((*q,i)))in H for i in E)for q in itertools.combinations(T,2))
 H5=[set(q)for q in itertools.combinations(range(n),5)if not any(set(h)<=set(q)for h in H)];off=sum(not T<=q for q in H5)
 if n>=11:assert off>0
 witness=[strict_witness(P,q,H[tuple(q)])for q in pairs];return dict(type=t,n=n,strict_marked_witness_scores=n*len(witness),witnesses=witness,sole_wall_minor_checks=math.comb(n+1,5),wall=zero[0],conic_rows=len(records),positive_coefficients=5*len(records),conic_coordinate_checks=4*len(records),ordinary_catalogue_scores=checks,ordinary_triples=len(H),marked=marked,marked_triples=pairs,safe_fives=len(H5),off_target_safe_fives=off,records=records)
if __name__=='__main__':print(json.dumps([check(S)for S in json.loads((D/'input.json').read_text())],indent=2,sort_keys=True))
