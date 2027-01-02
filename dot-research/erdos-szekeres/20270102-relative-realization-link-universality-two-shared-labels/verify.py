"""Exact standard-library two-carrier link control with rational polynomial exclusion."""
from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations,product
from math import lcm
import json
P=Path(__file__).resolve().parent;S=json.loads((P/'stock.json').read_text())
O=[tuple(map(Q,p))for p in S['old']];OV=O[:];OV[0]=tuple(map(Q,S['virtual_old0']))
W=[{int(i):tuple(map(Q,p))for i,p in T.items()}for T in S['states']]
FAC=[tuple(f)for f in S['facets']];k=len(FAC);m=3;n=len(O);NV=n+5
Z=[tuple(map(Q,z))for z in S['nodes']];assert k==3 and len(W)==k+1 and n==72
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def hom(p):
 d=lcm(*(Q(x).denominator for x in p));return (int(p[0]*d),int(p[1]*d),d)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
def normal(v):return (-v[1],v[0])
def corners(B):return list(product(*B))
def maxcross(a,b):return max(abs(cross(x,y))for x in a for y in b)
RP={}
for i,t,a,b in S['reference_pairs']:
 assert 2<=a<16 and 2<=b<16 and a!=b and (i,t)not in RP
 u=t;v=1 if i==-1 else i+2
 assert sgn(det(O[a],W[-1][u],W[-1][v]))*sgn(det(O[b],W[-1][u],W[-1][v]))==-1
 RP[i,t]=(mul(add(O[a],O[b]),Q(1,2)),mul(sub(O[a],O[b]),Q(1,2)))
p,dp=RP[-1,0];assert p==(4,2)
def fa(z):return -cross(sub(z,p),sub((2,0),p))
def fb(z):return cross(sub(z,p),(0,1))
def f(z):return fa(z)/fb(z)
def nd(z,r,s):
 a=sub(z,r);b=((2-s[0])*fb(z),fa(z)-s[1]*fb(z))
 D=cross(a,b);C=cross(sub(s,r),b);return add(mul(r,D),mul(a,C)),D
def y(z,r,s):N,D=nd(z,r,s);return mul(N,1/D)
# Independent exact base Jacobian and curvature using degree-two polynomials.
def base():
 r,s=(-1,2),(3,-2);z=(Q(0),Q(0));N,D=nd(z,r,s);Y=mul(N,1/D)
 def deriv(q):
  Np,Dp=nd(q,r,s);Nm,Dm=nd(mul(q,-1),r,s);Nu,Du=mul(sub(Np,Nm),Q(1,2)),(Dp-Dm)/2
  U=mul(sub(Nu,mul(Y,Du)),1/D)
  Nuu,Duu=sub(add(Np,Nm),mul(N,2)),Dp+Dm-2*D
  UU=mul(sub(sub(Nuu,mul(Y,Duu)),mul(U,2*Du)),1/D);return U,UU
 U,UU=deriv((1,0));V,VV=deriv((0,1));assert Y==(7,-14) and U==(-15,46) and V==(-10,28) and UU==(85,-262)
 assert cross(U,V)==40 and cross(U,UU)==20
 return {'Y0':list(map(str,Y)),'Y_u':list(map(str,U)),'Y_v':list(map(str,V)),'Y_uu':list(map(str,UU)),'jacobian':40,'signed_curvature_numerator':20}
# Full actual T, old restrictions all strict identical.
H=list(map(hom,OV+[W[-1][i]for i in range(5)]));T={I:hs(*(H[i]for i in I))for I in combinations(range(NV),3)};assert 0 not in T.values()
counts=[]
for j,F in enumerate(FAC):
 D={i:hom(z)for i,z in enumerate(O)};D.update({n+i:hom(z)for i,z in W[j].items()})
 assert sorted(W[j])==[0,1]+[i+2 for i in F]
 z=0
 for I in combinations(sorted(D),3):assert hs(*(D[i]for i in I))==T[I];z+=1
 counts.append(z)
assert O[0][1]==O[1][1]==0 and O[0][0]!=O[1][0] and all(Y[0][1]<0 for Y in W[:k])
# Virtual moved old line still gives same side; verified in full signs.
cap=tuple(map(Q,S['carrier0_cap']));tb=tuple(map(Q,S['carrier1_bounds']));width=Q(S['width'])
caps=set();strip=set();box=[{}for i in range(m)];chord={};select={};lower=None;used=set()
for h,i,a,b,g in S['guards']:
 assert a>=16 and b>=16 and a!=b and a not in used and b not in used;used.update((a,b))
 A,B=O[a],O[b];N=normal(sub(B,A));s=sgn(dot(N,sub(W[-1][i],A)));assert s!=0 and all(sgn(dot(N,sub(Y[i],A)))==s for Y in W if i in Y);N=mul(N,s)
 if i==0:
  if g=='cap':assert A[0]==B[0];caps.add((A[0],sgn(W[0][0][0]-A[0])))
  else:sl=(B[1]-A[1])/(B[0]-A[0]);co=A[1]-sl*A[0];lower=(sl,co);assert all(Y[0][1]>sl*Y[0][0]+co for Y in W)
 elif i==1:
  j=1 if g=='cap' else 0;assert A[j]==B[j] and A[1-j]!=B[1-j];strip.add((j,A[j],sgn(W[0][1][j]-A[j])))
 else:
  if g.startswith('chord:'):chord[i-2,int(g.split(':')[1])]=(N,A)
  elif g.startswith('selector:'):select[i-2,int(g.split(':')[1])]=(N,A)
  else:
   j=0 if A[0]==B[0]else 1;assert A[j]==B[j] and A[1-j]!=B[1-j];box[i-2][j,sgn(W[-1][i][j]-A[j])]=A[j]
assert used==set(range(16,n))and caps=={(cap[0],1),(cap[1],-1)}and lower is not None
assert strip=={(0,2-width,1),(0,2+width,-1),(1,tb[0],1),(1,tb[1],-1)}
B0=(cap,(min(lower[0]*u+lower[1]for u in cap),Q(0)));B1=((2-width,2+width),tb);C0=corners(B0);C1=corners(B1);assert all(sgn(fb(z))==sgn(fb(C0[0]))!=0 for z in C0)
# Common opposite anchors bound c1's t parameter relative to exact projection.
errp=max(abs(cross(sub(a,b),dp))for a in C0 for b in C1)+width*max(abs(cross(sub(z,p),(1,0)))for z in C0)
eta=errp/min(abs(fb(z))for z in C0)
F=(min(f(z)for z in C0),max(f(z)for z in C0))
def bern(vals):return (vals[0],2*vals[1]-(vals[0]+vals[2])/2,vals[2])
def coeff(func,ua,ub,L,U):
 M=[]
 for a in(Q(0),Q(1,2),Q(1)):
  u=ua+a*(ub-ua);v0=L[0]*u+L[1];v1=U[0]*u+U[1];assert v0<=v1
  M.append(bern([func((u,v0+t*(v1-v0)))for t in(Q(0),Q(1,2),Q(1))]))
 return [c for j in range(3)for c in bern([M[i][j]for i in range(3)])]
rho=Q(1,10**8);assert cap[0]>Z[0][0]-rho and cap[1]<Z[-1][0]+rho
proofs=[]
for i in range(m):
 r,dr=RP[i,0];s,ds=RP[i,1];B2=tuple((box[i][j,1],box[i][j,-1])for j in range(2));C2=corners(B2)
 # Reference-pair determinant errors. Moving carrier1 from actual to exact
 # x=2,t=f(z) increases second error by bilinear bound.
 E0=maxcross([sub(a,b)for a in C0 for b in C2],[dr])
 E1=maxcross([sub(a,b)for a in C1 for b in C2],[ds])+maxcross(list(product((-width,width),(-eta,eta))),[sub(y,s)for y in C2])
 # determinant of the exact two normals is nd.D / fb. Certify its sign
 # and positive lower magnitude over the whole enclosing rectangle.
 DD=[sgn(nd(C0[0],r,s)[1])*v for v in coeff(lambda z:nd(z,r,s)[1],*cap,(0,B0[1][0]),(0,0))]
 assert min(DD)>0
 detlower=min(DD)/max(abs(fb(z))for z in C0)
 AA=[normal(sub(z,r))for z in C0];BB=[normal(sub((2,t),s))for t in F]
 erx=(max(abs(b[1])for b in BB)*E0+max(abs(a[1])for a in AA)*E1)/detlower
 ery=(max(abs(b[0])for b in BB)*E0+max(abs(a[0])for a in AA)*E1)/detlower
 sd=sgn(nd(C0[0],r,s)[1])
 def eliminate(L,p,a,b):
  err=abs(L[0])*erx+abs(L[1])*ery
  def P0(z):
   N,D=nd(z,r,s);return sd*(dot(L,sub(N,mul(p,D)))+err*D)
  V=coeff(P0,a,b,lower,(0,0));assert max(V)<0
  return float(max(V))
 gaps=[]
 for j in range(k-1):
  a,b=Z[j][0]+rho,Z[j+1][0]-rho;assert a<b
  gaps.append(eliminate(*chord[i,j],a,b))
 sels=[]
 for j in range(k):
  if i in FAC[j]:continue
  a,b=max(cap[0],Z[j][0]-rho),min(cap[1],Z[j][0]+rho)
  sels.append([j,eliminate(*select[i,j],a,b)])
 proofs.append({'label':i,'uniform_y_error_x':float(erx),'uniform_y_error_y':float(ery),'gap_bernstein_max_display':gaps,'selector_bernstein_max_display':sels})
assert set(chord)=={(i,j)for i in range(m)for j in range(k-1)}
assert set(select)=={(i,j)for i in range(m)for j in range(k)if i not in FAC[j]}
R={'base':base(),'old':n,'new':5,'virtual_full_triples':len(T),'facet_triples':counts,'node_u_radius':str(rho),'proofs':proofs,'link_faces':[list(I)for j in range(m+1)for I in combinations(range(m),j)if any(set(I)<=set(F)for F in FAC)]}
s=json.dumps(R,indent=2)+'\n';print(s,end='')
if(P/'results.json').exists():assert(P/'results.json').read_text()==s
else:(P/'results.json').write_text(s)
print('MATCH exact two-carrier link full target, facets, all gaps and disallowed states')
