from fractions import Fraction as F
from itertools import product
from math import pi
# Exact rational tangent harmonic line/ray algebra on rational midpoint and half-gap.
def A(x,y):return (x[0]+y[0],x[1]+y[1])
def P(x,y):return (x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0])
def C(x):return (x[0],-x[1])
def mul(x,t):return (x[0]*t,x[1]*t)
def pw(x,n):
    t=(F(1),F(0))
    for _ in range(n):t=P(t,x)
    return t
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def K(z,h):return 4*(z[0]-h[0])**2
controls=0
for N in range(3,23):
  for m0 in [circle(F(-1,3)),circle(F(2,5)),circle(F(7,11))]:
    for h in [circle(F(1,5)),circle(F(1,3)),circle(F(2,5))]:
      p=P(m0,C(h));q=P(m0,h);pp=pw(p,N);qq=pw(q,N)
      gp,gq=2*pp[0],2*qq[0];gpp,gqp=-2*N*pp[1],-2*N*qq[1]
      a=(gqp-gpp)/(2*h[1]);b=-(gq-gp)/(2*h[1])
      y=(gpp+gqp-h[0]/h[1]*(gq-gp))/(4*h[1]**2)
      alpha,beta=pw(m0,N),pw(h,N)
      assert y==-alpha[1]*(N*beta[0]-h[0]/h[1]*beta[1])/h[1]**2
      def W(z,s):
        x=z[0]-h[0]
        return 2*s*x*x+2*y*z[1]*x+a*x+2*pw(P(m0,z),N)[0]-(gp+gq)/2+b*z[1]
      def derivative(z,s):
        x=z[0]-h[0]
        return -4*s*x*z[1]+2*y*(z[0]*x-z[1]**2)-a*z[1]-2*N*pw(P(m0,z),N)[1]+b*z[0]
      for s in [F(-3),F(0),F(10)]:
        assert W(h,s)==W(C(h),s)==0
        assert derivative(h,s)==derivative(C(h),s)==0
        for z in [circle(F(-2,7)),circle(F(1,9)),circle(F(4,7))]:
          assert W(z,s)-W(z,0)==s*K(z,h)/2
          controls+=1
# Numerical convergence sanity for support start (not certification).
import numpy as np
v=np.linspace(0,2*pi,200001);A0=np.ones_like(v);B0=np.zeros_like(v)
A0[1:]=2*(1-np.cos(v[1:]))/v[1:]**2;B0[1:]=2*(v[1:]-np.sin(v[1:]))/v[1:]**2
def T_num(a):return np.max(np.cos(a)*A0+abs(np.sin(a))*B0)
san=0
for alpha,beta,h_star in [(0.8,2.0,.72),(2.9,.4,.99),(1.5,4.1,1.3)]:
    target=max(T_num(alpha-beta),T_num(alpha+beta))/(2*np.sin(h_star)**2)
    errors=[]
    for N in [64,256,1024,4096]:
      h=(2*pi*round((N*h_star-beta)/(2*pi))+beta)/N
      y=-np.sin(alpha)*(N*np.cos(beta)-np.cos(h)/np.sin(h)*np.sin(beta))/np.sin(h)**2
      a=-2*N*np.cos(alpha)*np.sin(beta)/np.sin(h);b=2*np.sin(alpha)*np.sin(beta)/np.sin(h)
      # dense near contacts and background; exclude near-zero ratio cancellation.
      u=np.concatenate((np.linspace(-pi,pi,100001),h+np.linspace(-30,30,60001)/N,-h+np.linspace(-30,30,60001)/N))
      d=np.cos(u)-np.cos(h);K0=4*d*d
      W=2*y*np.sin(u)*d+a*d+2*np.cos(alpha+N*u)-2*np.cos(alpha)*np.cos(beta)+b*np.sin(u)
      good=K0>1e-20
      est=np.max(-2*W[good]/K0[good])/N**2
      errors.append(abs(est-target));san+=1
    assert errors[-1]<.02 and errors[-1]<errors[0]
print("MATCH",controls,san)
