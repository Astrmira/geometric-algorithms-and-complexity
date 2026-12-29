#!/usr/bin/env python3
from fractions import Fraction as F
for m in (1,2,4,8,16,32,64):
 E=F(1,m);q=1+E;A=q**(2*m-1);B=q**(4*m-1);kap=B/A**2;assert kap==q
 lo=(1-1/kap)**2/(2*A*A);hi=B*(1-1/kap)**2/(A*A*(B-1))
 assert E*E/648<=lo<=hi<=E*E/3
 kp=(1+kap)/2;gam=E/8;beta=kp/2-gam;assert beta==F(1,2)+E/8
 t=F(1)
 while t*t>E/100:t/=2
 assert E/400<t*t<=E/100
 p=(0,-gam*t*t);Qs=[(0,gam*t*t),(t,-kp*t*t/2),(-t,-kp*t*t/2)]
 def power(P):return (P[0]/A)**2+((P[1]+B)/B)**2
 delta=E*E/10**6
 assert power(p)<(1-delta)**2 and all(power(Q)>(1+delta)**2 for Q in Qs)
 h=2*gam*t*t;Q2=t*t+beta*beta*t**4
 lower=beta*t*t-Q2/2
 upper1=h/4-h*h/2
 upper2=F(15,16)*t-beta*t*t/4-Q2/2 # sqrt(15)/4 >= 15/16
 assert beta*t*t<t and min(lower,upper1,upper2)>delta
 assert max(Q2,h*h)<1-delta
 print('m',m,'lambda',3-E,'relative defect ratio lower/eps² float-display',float(lo/E**2),'upper/eps²',float(hi/E**2),'actual robust four-site gap >=',delta,'cover squared-margin >=',2*min(lower,upper1,upper2))
