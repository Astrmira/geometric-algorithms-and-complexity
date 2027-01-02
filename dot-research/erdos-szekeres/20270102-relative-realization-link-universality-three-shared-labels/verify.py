"""Exact independent control: actual virtual target, actual facets, and full forbidden-state exclusion."""
from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations,product
from math import lcm
import json
P=Path(__file__).resolve().parent;S=json.loads((P/'stock.json').read_text())
O=[tuple(map(Q,p))for p in S['old']];OV=O[:];OV[1]=tuple(map(Q,S['virtual_p1']))
W=[{int(i):tuple(map(Q,p))for i,p in T.items()}for T in S['states']]
FAC=[tuple(f)for f in S['facets']];k=len(FAC);m=3;n=len(O);NV=n+6
Z=[tuple(map(Q,z))for z in S['nodes']];assert k==3 and len(W)==k+1 and n==71
B=[(0,0),(10,-10),(26,-30)];E=[(1,0),(0,1),(Q(-4,5),2)];N=[(-v,u)for u,v in E];e=Q(1,10**10)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def x(i,u,v=0):return add(B[i],add(mul(E[i],u),mul(N[i],v)))
def params(i,p):v=sub(p,B[i]);D=dot(E[i],E[i]);return dot(v,E[i])/D,dot(v,N[i])/D
def fa(p):return -cross(sub(p,O[0]),sub(B[1],O[0]))
def fb(p):return cross(sub(p,O[0]),E[1])
def gc(p):return -cross(sub(B[2],O[2]),sub(p,O[2]))
def gd(p):return cross(E[2],sub(p,O[2]))
def f0(p):return fa(p)/fb(p)
def g2(p):return gc(p)/gd(p)
def f1(t):return ((1-40*e)*t+400*e)/(1-e*t)
def f1inv(t):return (t-400*e)/(1-40*e+e*t)
def hom(p):
 d=lcm(*(Q(x).denominator for x in p));return (int(p[0]*d),int(p[1]*d),d)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
# Actual full T from virtual (with one old point moved), each fixed-old facet
# witness restricts precisely its orientation table.
t=list(map(hom,OV+[W[-1][i]for i in range(6)]));T={V:hs(*(t[i]for i in V))for V in combinations(range(NV),3)};assert 0 not in T.values()
counts=[]
for j,F in enumerate(FAC):
 assert sorted(W[j])==[0,1,2]+[i+3 for i in F]
 data={i:hom(p)for i,p in enumerate(O)};data.update({n+i:hom(p)for i,p in W[j].items()})
 count=0
 for V in combinations(sorted(data),3):assert hs(*(data[i]for i in V))==T[V];count+=1
 counts.append(count)
# All specified guards are genuine old pair lines with fixed appropriate sides.
low=[];upper=None;caps=set();box=[{}, {}, {}];selectors={};guard=[set(),set()];used=set()
for f,i,p,q,g in S['guards']:
 assert p>=15 and q>=15 and p!=q and p not in used and q not in used;used.update((p,q));a,b=O[p],O[q];normal=(-sub(b,a)[1],sub(b,a)[0])
 vals=[dot(normal,sub(Y[i],a))for Y in W if i in Y];s=sgn(vals[0]);assert s!=0 and all(sgn(z)==s for z in vals)
 if i==0:
  if g=='lower' or g=='upper':
   sl=(b[1]-a[1])/(b[0]-a[0]);c=a[1]-sl*a[0]
   assert all((Y[0][1]>sl*Y[0][0]+c) if g=='lower' else (Y[0][1]<sl*Y[0][0]+c)for Y in W)
   if g=='lower':low.append((sl,c))
   else:upper=(sl,c)
  else:assert a[0]==b[0];caps.add((a[0],sgn(W[0][0][0]-a[0])))
 elif i<3:
  j=0 if g=='cap' else 1;uv0,uv1=params(i,a),params(i,b);assert uv0[j]==uv1[j] and uv0[1-j]!=uv1[1-j]
  q0=uv0[j];w0=sgn(params(i,W[0][i])[j]-q0);assert all(sgn(params(i,Y[i])[j]-q0)==w0 for Y in W)
  guard[i-1].add((j,q0,w0))
 else:
  if g.startswith('selector:'):
   j=int(g.split(':')[1]);assert i-3 not in FAC[j];assert (i-3,j)not in selectors;selectors[i-3,j]=(mul(normal,s),a)
  else:
   axis=0 if a[0]==b[0]else 1;assert a[axis]==b[axis] and a[1-axis]!=b[1-axis]
   s=sgn(W[-1][i][axis]-a[axis]);assert all(sgn(Y[i][axis]-a[axis])==s for Y in W if i in Y)
   box[i-3][axis,s]=a[axis]
assert used==set(range(15,n));assert len(low)==k-1 and upper is not None
cap=tuple(map(Q,S['carrier_cap']));assert caps=={(cap[0],1),(cap[1],-1)}
UB=[tuple(map(Q,u))for u in S['carrier_bounds']];width=Q(S['width']);assert width>0
for g,(lo,hi)in zip(guard,UB):assert g=={(0,lo,1),(0,hi,-1),(1,-width,1),(1,width,-1)}
# Global actual carrier rectangle and uniform signed determinant perturbation.
lo=min(a*u+b for a,b in low for u in cap);hi=max(upper[0]*u+upper[1]for u in cap);R0=list(product(cap,(lo,hi)))
assert all(sgn(fb(p))==sgn(fb(R0[0]))!=0 and sgn(gd(p))==sgn(gd(R0[0]))!=0 for p in R0)
for Y in W[:k]:
 assert sgn(det(O[0],Y[0],Y[1]))==sgn(fb(R0[0]))
 assert sgn(det(O[2],Y[2],Y[0]))==-sgn(gd(R0[0]))
 assert all(params(i,Y[i])[1]==0 for i in (1,2))
for u in (Q(0),Q(1,2),Q(1)):assert det(O[1],x(1,u),x(2,f1(u)))==0
K=[cross(sub(x(1,u),O[1]),E[2])for u in UB[0]];assert sgn(K[0])==sgn(K[1])==sgn(det(O[1],W[0][1],W[0][2]))!=0
eta1=(width*(max(abs(cross(N[1],sub(x(2,t),O[1])))for t in UB[1])+max(abs(cross(sub(x(1,t),O[1]),N[2]))for t in UB[0]))+width**2*abs(cross(N[1],N[2])))/min(map(abs,K))
eta0=width*max(abs(cross(sub(p,O[0]),N[1]))for p in R0)/min(abs(fb(p))for p in R0)
eta2=width*max(abs(cross(N[2],sub(p,O[2])))for p in R0)/min(abs(gd(p))for p in R0)
def nd(p):
 a,b,c,d=fa(p)-eta0*fb(p),fb(p),gc(p),gd(p);return (c+(eta1+eta2)*d)*(b-e*a)-d*((1-40*e)*a+400*e*b),d*(b-e*a)
den=sgn(nd(R0[0])[1]);assert den!=0
assert all(sgn(fb(p)-e*(fa(p)-eta0*fb(p)))==sgn(fb(R0[0])-e*(fa(R0[0])-eta0*fb(R0[0])))!=0 for p in R0)
assert all(-2<f0(p)-eta0<2 for p in R0)and all(-2<u<2 for D in UB for u in D)
# If carrier signs hold then nd(z).numerator * denominator sign >0.
# Tensor Bernstein certificate over a linear-sided strip parameterized by s,t.
def bern(vals):return (vals[0],2*vals[1]-(vals[0]+vals[2])/2,vals[2])
def eliminate(a,b,L,U):
 M=[]
 for s in(Q(0),Q(1,2),Q(1)):
  u=a+s*(b-a);v0=L[0]*u+L[1];v1=U[0]*u+U[1];assert v0<=v1
  M.append(bern([nd((u,v0+t*(v1-v0)))[0]*den for t in(Q(0),Q(1,2),Q(1))]))
 V=[c for j in range(3)for c in bern([M[i][j]for i in range(3)])]
 assert max(V)<0
 return float(max(V)/max(abs(nd(p)[1])for p in R0))
rho=Q(1,10**18);rho_v=Q(1,10**15)
# Exclude each u-gap outside tiny state windows.
gap=[]
for j in range(k-1):
 a,b=Z[j][0]+rho,Z[j+1][0]-rho;mid=(a+b)/2;L=max(low,key=lambda l:l[0]*mid+l[1]);assert a<b
 gap.append(eliminate(a,b,L,upper))
assert cap[0]>Z[0][0]-rho and cap[1]<Z[-1][0]+rho
# Bound actual carrier z near a node in both coordinates. Lower by actual guard
# of adjacent secant; upper by complete Bernstein exclusion above node+rho_v.
C=[];hi_proof=[]
for j,z in enumerate(Z):
 a,b=max(cap[0],z[0]-rho),min(cap[1],z[0]+rho);assert a<b
 L=max(low,key=lambda l:l[0]*z[0]+l[1]);assert min(L[0]*u+L[1]for u in(a,b))>z[1]-rho_v
 hi_proof.append(eliminate(a,b,(0,z[1]+rho_v),upper))
 R=list(product((a,b),(z[1]-rho_v,z[1]+rho_v)))
 # Exact t1/t2 rectangular enclosing ranges through the three necessary signs.
 t1lo=min(f0(p)for p in R)-eta0;t1hi=f1inv(max(g2(p)for p in R)+eta1+eta2)
 t2lo=f1(t1lo)-eta1;t2hi=max(g2(p)for p in R)+eta2
 assert t1lo<t1hi and t2lo<t2hi
 b1=[x(1,u,v)for u,v in product((t1lo,t1hi),(-width,width))]
 Q1=tuple((min(p[d]for p in b1),max(p[d]for p in b1))for d in range(2));Q0=((a,b),(z[1]-rho_v,z[1]+rho_v))
 assert nd(z)[1]!=0 and g2(z)==f1(f0(z))
 C.append((Q0,Q1,x(1,f0(z))))
# Two opposite-anchor pairs force a narrow intersection around each reference
# node; one actual selector guard excludes it for every disallowed state.
RPs={}
for i,j,a,b in S['reference_pairs']:
 assert i in range(m)and j in (0,1) and {a,b}<=set(range(3,15));assert (i,j)not in RPs
 assert sgn(det(O[a],W[-1][j],W[-1][3+i]))*sgn(det(O[b],W[-1][j],W[-1][3+i]))==-1
 RPs[i,j]=(mul(add(O[a],O[b]),Q(1,2)),mul(sub(O[a],O[b]),Q(1,2)))
assert len(RPs)==6
def bounding_rectangle(d):return tuple((d[j,1],d[j,-1])for j in range(2))
def corners(B):return list(product(*B))
def normal(v):return (-v[1],v[0])
def meet(a,u,b,v):return add(a,mul(u,cross(sub(b,a),v)/cross(u,v)))
margins=[]
for (i,j),(L,p)in sorted(selectors.items()):
 Q0,Q1,q1=C[j];Qnode=[Z[j],q1];B0=bounding_rectangle(box[i]);assert all(a<b for a,b in B0)
 A0=[];dirs=[]
 for t,(QB,q)in enumerate(zip((Q0,Q1),Qnode)):
  r,o=RPs[i,t];dirs.append(sub(q,r))
  # |det(r,c,y)| <= |det(c-y,o)| since opposite anchors bracket the line.
  E0=max(abs(cross(sub(c,y),o))for c in corners(QB)for y in corners(B0))
  # Move the carrier from c in QB to q; the bilinear bound is attained at corners.
  E1=max(abs(cross(sub(c,q),sub(y,r)))for c in corners(QB)for y in corners(B0))
  A0.append(E0+E1)
 r0,_=RPs[i,0];r1,_=RPs[i,1];a,b=map(normal,dirs);D=abs(cross(a,b));assert D>0;ref=meet(r0,dirs[0],r1,dirs[1])
 erx=(abs(b[1])*A0[0]+abs(a[1])*A0[1])/D;ery=(abs(b[0])*A0[0]+abs(a[0])*A0[1])/D
 wrong=dot(L,sub(ref,p));assert wrong<0
 g0=-(wrong+abs(L[0])*erx+abs(L[1])*ery);assert g0>0
 margins.append({'label':i,'state':j,'selector_margin_display':float(g0),'bound_x':float(erx),'bound_y':float(ery)})
assert set(selectors)=={(i,j)for i in range(m)for j in range(k)if i not in FAC[j]}
print('MATCH actual target and all facet signs; all carrier states confined; all disallowed selectors excluded')
R={'old':n,'new':6,'full_target_triples':len(T),'facet_triples':counts,'gap_bernstein_max_display':gap,'height_bernstein_max_display':hi_proof,'node_u_radius':str(rho),'node_v_radius':str(rho_v),'selector_proofs':margins,'link_faces':[list(I)for j in range(m+1)for I in combinations(range(m),j)if any(set(I)<=set(F)for F in FAC)]}
s=json.dumps(R,indent=2)+'\n';print(s,end='')
if(P/'results.json').exists():assert(P/'results.json').read_text()==s
else:(P/'results.json').write_text(s)
