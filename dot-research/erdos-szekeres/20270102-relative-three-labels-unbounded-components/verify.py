"""Independent exact base curvature and all actual forbidden sections, no search dependency."""
from fractions import Fraction as Q
from pathlib import Path
from itertools import combinations,product
from math import lcm
import json
P=Path(__file__).resolve().parent
A=[(Q(10**10),Q(-9999999990)),(Q(7999999994),Q(-9999999970)),(Q(728891,2000),Q(-84099,200))]
B=[(0,0),(10,-10),(26,-30)];E=[(1,0),(0,1),(Q(-4,5),2)];N=[(-v,u)for u,v in E];e=Q(1,10**10)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def x(i,u,v=0):return add(B[i],add(mul(E[i],u),mul(N[i],v)))
def params(i,p):q=sub(p,B[i]);D=dot(E[i],E[i]);return dot(q,E[i])/D,dot(q,N[i])/D
def f1(t):return ((1-40*e)*t+400*e)/(1-e*t)
def f0num(p):return -cross(sub(p,A[0]),sub(B[1],A[0]))
def f0den(p):return cross(sub(p,A[0]),E[1])
def g2num(p):return -cross(sub(B[2],A[2]),sub(p,A[2]))
def g2den(p):return cross(E[2],sub(p,A[2]))
def f0(p):return f0num(p)/f0den(p)
def g2(p):return g2num(p)/g2den(p)
def nd(p,eta=0,extra=0):
 a,b=f0num(p),f0den(p);c,d=g2num(p),g2den(p);a-=eta*b
 return (c+extra*d)*(b-e*a)-d*((1-40*e)*a+400*e*b),d*(b-e*a)
def h(p):z,d=nd(p);return z/d
def exact_base():
 q1=x(1,Q(1,2));q2=x(2,f1(Q(1,2)));v,w=sub(q1,A[0]),sub(q2,A[2]);q0=add(A[0],mul(v,cross(sub(A[2],A[0]),w)/cross(v,w)));X=[q0,q1,q2]
 z,d=nd(q0);assert z==0 and d!=0
 # numerator N is degree<=2: central finite differences recover derivatives exactly.
 R=(Q(1),Q(0));S=(Q(0),Q(1));f=lambda p:nd(p)[0]
 gu=(f(add(q0,R))-f(sub(q0,R)))/2;gv=(f(add(q0,S))-f(sub(q0,S)))/2
 guu=f(add(q0,R))+f(sub(q0,R))-2*z;gvv=f(add(q0,S))+f(sub(q0,S))-2*z
 guv=(f(add(add(q0,R),S))-f(add(sub(q0,R),S))-f(sub(add(q0,R),S))+f(sub(sub(q0,R),S)))/4
 assert gv/d<0
 slope=-gu/gv;curv=-(guu+2*guv*slope+gvv*slope*slope)/gv;assert curv>0
 assert det(*A)!=0 and det(*X)!=0 and all(det(a,b,q)!=0 for a,b in combinations(A,2)for q in X)
 for i,p in enumerate(A):
  for j,k in combinations(range(3),2):assert (det(p,X[j],X[k])==0)==({j,k}=={i,(i+1)%3})
 L=[(0,(1,slope)),(0,(0,1)),(0,(1,1)),(1,E[1]),(1,N[1]),(2,E[2]),(2,N[2])]
 for i,v in L:
  assert all(cross(v,sub(p,X[i]))!=0 for p in A+[q for j,q in enumerate(X)if j!=i])
 assert all(cross(v,w)!=0 for (i,v),(j,w)in combinations(L,2)if i==j)
 assert all(1-e*t>0 and det(A[1],x(1,t),x(2,f1(t)))==0 for t in(Q(0),Q(1,2),Q(1)))
 return {'base':[[str(z)for z in p]for p in X],'curvature':str(curv),'curvature_decimal':float(curv),'slope':str(slope),'F_v':str(gv/d),'guard_limit_lines':7,'anchor_zero_triples':3}
def hom(p):
 D=lcm(*(Q(v).denominator for v in p));return (int(p[0]*D),int(p[1]*D),D)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
def signs(X):return tuple(hs(*t)for t in combinations(map(hom,X),3))
def in_tri(p,T):
 D=hs(*T);return D!=0 and all(hs(T[i],T[(i+1)%3],p)==D for i in range(3))
def case(k):
 Z=json.loads((P/f'case{k}.json').read_text());O=[tuple(map(Q,p))for p in Z['old']];W=[[tuple(map(Q,p))for p in T]for T in Z['states']];assert O[:3]==A and len(W)==k and len(O)==2*k+23
 S=signs(O+W[0]);assert 0 not in S
 for T in W[1:]:assert signs(O+T)==S
 H=[hom(p)for p in O];tri=[]
 for T in W:
  tri.append([next([i,j,k]for i,j,k in combinations(range(len(O)),3)if in_tri(hom(p),[H[i],H[j],H[k]]))for p in T])
 width=Q(Z['width']);assert width>0
 U=[tuple(map(Q,u))for u in Z['bounds']];guard0=[];used=set();guard=[set(),set()]
 for f,i,p,q in Z['guards']:
  assert p>=3 and q>=3 and p not in used and q not in used and p!=q;used.update((p,q));a,b=O[p],O[q]
  if f==0:
   assert i==0 and a[0]!=b[0];sl=(b[1]-a[1])/(b[0]-a[0]);c=a[1]-sl*a[0];assert all(T[0][1]>sl*T[0][0]+c for T in W);guard0.append((sl,c))
  elif f==1:
   assert i==0 and a[0]==b[0] and all(sgn(T[0][0]-a[0])==sgn(W[0][0][0]-a[0])!=0 for T in W)
  elif f==2:
   assert i==0 and b[1]-a[1]==b[0]-a[0]!=0;up=a[1]-a[0];assert all(T[0][1]<T[0][0]+up for T in W)
  else:
   assert i in(1,2)and f in(2*i+1,2*i+2);j=1 if f==2*i+1 else 0;Q0,Q1=params(i,a),params(i,b);t=Q0[j];assert t==Q1[j]and Q0[1-j]!=Q1[1-j]
   v=[params(i,T[i])[j]for T in W];s=sgn(v[0]-t);assert s!=0 and all(sgn(vv-t)==s for vv in v);guard[i-1].add((j,t,s))
 assert used==set(range(3,len(O)))and len(guard0)==k-1
 for j,(lo,hi)in enumerate(U):assert guard[j]=={(0,lo,1),(0,hi,-1),(1,-width,1),(1,width,-1)}
 for i in range(3):
  for T in W:
   if i==0:assert params(1,T[1])[0]>f0(T[0])and sgn(det(A[i],T[i],T[(i+1)%3]))==sgn(f0den(T[0]))
   elif i==1:assert params(2,T[2])[0]>f1(params(1,T[1])[0])
   else:assert params(2,T[2])[0]<g2(T[0])and sgn(det(A[i],T[i],T[(i+1)%3]))==-sgn(g2den(T[0]))
  assert len({sgn(det(A[i],T[i],T[(i+1)%3]))for T in W})==1
 lo1,hi1=U[0];lo2,hi2=U[1]
 assert -2<lo1<hi1<2 and -2<lo2<hi2<2
 K=[cross(sub(x(1,t),A[1]),E[2])for t in(lo1,hi1)];assert sgn(K[0])==sgn(K[1])!=0
 assert sgn(K[0])==sgn(det(A[1],W[0][1],W[0][2]))
 eta1=(width*(max(abs(cross(N[1],sub(x(2,t),A[1])))for t in(lo2,hi2))+max(abs(cross(sub(x(1,t),A[1]),N[2]))for t in(lo1,hi1)))+width**2*abs(cross(N[1],N[2])))/min(map(abs,K))
 mins=[]
 for j,(u,v)in enumerate([tuple(map(Q,x))for x in Z['forbidden']]):
  assert W[j][0][0]<u<W[j+1][0][0] and any(sl*u+c==v for sl,c in guard0);hi=u+up;assert v<hi
  PP=[(u,v),(u,hi)]
  K0=[f0den(p)for p in PP];K2=[g2den(p)for p in PP];assert sgn(K0[0])==sgn(K0[1])==sgn(det(A[0],W[0][0],W[0][1]))!=0
  assert sgn(K2[0])==sgn(K2[1])==-sgn(det(A[2],W[0][2],W[0][0]))!=0
  eta0=width*max(abs(cross(sub(p,A[0]),N[1]))for p in PP)/min(map(abs,K0))
  eta2=width*max(abs(cross(N[2],sub(p,A[2])))for p in PP)/min(map(abs,K2))
  assert all(-2<f0(p)-eta0<2 for p in PP)
  # f0 is fractional linear in v with no pole, so its extrema are endpoints.
  ZZ=[nd((u,y),eta0,eta1+eta2)for y in(v,(v+hi)/2,hi)]
  # Each denominator factor affine; verify endpoint signs separately.
  for f in (g2den,lambda p:f0den(p)-e*(f0num(p)-eta0*f0den(p))):
   assert sgn(f(PP[0]))==sgn(f(PP[1]))!=0
  s=sgn(ZZ[0][1]);assert all(sgn(d)==s for z,d in ZZ)
  z0,zm,z1=[z*s for z,d in ZZ];b1=2*zm-(z0+z1)/2;assert max(z0,b1,z1)<0
  mx=max(abs(ZZ[t][1])for t in(0,1));
  # Return only normalized endpoint margin for reporting, not a stronger uniform estimate.
  mins.append(float(-max(z0,b1,z1)/mx))
 return {'k':k,'old':len(O),'states':len(W),'triples_per_state':len(S),'mid_sections':len(mins),'minimum_normalized_bernstein_margin_display':min(mins),'old_guard_lines':len(Z['guards']),'all_state_new_points_inside_old_triangle':True,'example_triangle_indices_first_state':tri[0]}
if __name__=='__main__':
 R={'base':exact_base(),'cases':[case(5),case(9)]}
 s=json.dumps(R,indent=2)+'\n';print(s,end='')
 if(P/'results.json').exists():assert (P/'results.json').read_text()==s
 else:(P/'results.json').write_text(s)
 print('MATCH base curvature and exact all states/forbidden sections')
