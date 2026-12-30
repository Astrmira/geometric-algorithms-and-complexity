#!/usr/bin/env python3
import numpy as np
from scipy.optimize import linprog
from fractions import Fraction as F
import json,math
g=[0.9196529534868325,0.9207126819607241,-0.5053958234291588,5.277343827684449,3.66957249497126,5.62418194837853,0.3565499083690199]
q0=[0.40609993,0.45263408,-0.72827894,0.31593515]
D=10**10
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(t,x):return tuple(t*v for v in x)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return add(a,mul(-1,b))
def rational_sphere(p):
 p=np.array(p);p=p/np.linalg.norm(p)
 t=[F(round(float(x/(1-p[3]))*D),D)for x in p[:3]]
 r=dot(t,t)
 out=tuple(2*x/(1+r)for x in t)+((r-1)/(1+r),)
 assert dot(out,out)==1
 return out
def geom():
 A=[];idx=np.arange(7)*2*np.pi/7
 ph=[0,g[3],g[5]];ps=[0,g[4],g[6]]
 for z in range(3):
  for i in range(7):
   a=ph[z]+idx[i];b=ps[z]+3*idx[i];c=np.cos(g[z]);s=np.sin(g[z])
   A.append(rational_sphere([c*np.cos(a),c*np.sin(a),s*np.cos(b),s*np.sin(b)]))
 return A
P=geom();pole=rational_sphere(q0);assert len(set(P+[pole]))==22
V=sub(pole,(F(0),F(0),F(0),F(1)));vv=dot(V,V);assert vv>0
def H(x):return sub(x,mul(2*dot(x,V)/vv,V))
assert H(pole)==(0,0,0,1)
def stereo(x):
 y=H(x);assert dot(y,y)==1 and y[3]<1
 return tuple(v/(1-y[3])for v in y[:3])
phys=list(map(stereo,P));assert len(set(phys))==21
A0=np.array([list(map(float,p))for p in P+[pole]])
caps=[];balls=[];stats={"sphere_sites":21,"caps":49,"exact_sphere_signs":0,"strict_pole_signs":0,"physical_power_signs":0,"power_identity_checks":0}
mincap=None;minpole=None;minpower=None;minradius=None;LPm=[]
for i in range(7):
 for j in range(7):
  I={i,7+j,14+(4*(i+j))%7}
  s=np.array([1 if t in I else -1 for t in range(22)])
  A=np.c_[-s[:,None]*A0,s,np.ones(22)]
  z=linprog([0,0,0,0,0,-1],A_ub=A,b_ub=np.zeros(22),bounds=[(-1,1)]*4+[(-4,4),(None,None)],method="highs")
  assert z.success and z.x[-1]>1e-5
  LPm.append(z.x[-1])
  n=tuple(F(round(float(x)*D),D)for x in z.x[:4]);c=F(round(float(z.x[4])*D),D)
  for k,p in enumerate(P):
   w=dot(n,p)-c;assert (w>0 if k in I else w<0)
   val=abs(w);mincap=val if mincap is None else min(mincap,val);stats["exact_sphere_signs"]+=1
  w=c-dot(n,pole);assert w>0;minpole=w if minpole is None else min(minpole,w);stats["strict_pole_signs"]+=1
  nn=H(n);alpha=c-nn[3];assert alpha==w>0
  center=tuple(x/alpha for x in nn[:3]);r2=dot(center,center)-(c+nn[3])/alpha;assert r2>0
  minradius=r2 if minradius is None else min(minradius,r2)
  for k,x in enumerate(phys):
   pw=dot(sub(x,center),sub(x,center))-r2
   assert pw==-(1+dot(x,x))*(dot(n,P[k])-c)/alpha
   stats["power_identity_checks"]+=1
   assert (pw<0 if k in I else pw>0)
   val=abs(pw);minpower=val if minpower is None else min(minpower,val);stats["physical_power_signs"]+=1
  caps.append({"i":i,"j":j,"labels":sorted(I),"n":list(map(str,n)),"c":str(c)})
  balls.append({"i":i,"j":j,"labels":sorted(I),"center":list(map(str,center)),"radius2":str(r2)})
cert={"seed_double_angles":g,"sphere": [list(map(str,p))for p in P],"pole":list(map(str,pole)),"physical":[list(map(str,x))for x in phys],"caps":caps,"balls":balls}
stats.update(min_cap_slack=str(mincap),min_cap_slack_float=float(mincap),min_pole_slack=str(minpole),min_pole_slack_float=float(minpole),
             min_power_slack=str(minpower),min_power_slack_float=float(minpower),min_radius2=str(minradius),min_radius2_float=float(minradius),
             min_independent_lp_margin=float(min(LPm)),max_rational_coordinate_bit=max(max(F(v).numerator.bit_length(),F(v).denominator.bit_length())for x in phys for v in x),
             max_ball_bit=max(max(F(v).numerator.bit_length(),F(v).denominator.bit_length())for b in balls for v in b["center"]+[b["radius2"]]))
print(json.dumps({"cert":cert,"stats":stats},separators=(',',':')))
