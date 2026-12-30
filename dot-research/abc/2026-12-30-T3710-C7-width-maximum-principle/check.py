#!/usr/bin/env python3
"""Exact interval replay of a nonlinear middle-root width chain."""
from fractions import Fraction as F
import hashlib,json
def g(t,m):return t*(t-m)*(t-4)
def gp(t,m):return 3*t*t-2*(m+4)*t+4*m
def inverse_bracket(m,r,y,bits):
 assert y>0
 lo=y/16;hi=y/4
 assert g(r+lo,m)<y<g(r+hi,m),(m,r,y,lo,hi)
 for _ in range(bits):
  mid=(lo+hi)/2;v=g(r+mid,m)
  if v==y:return mid,mid
  if v<y:lo=mid
  else:hi=mid
 assert g(r+lo,m)<=y<=g(r+hi,m)
 return lo,hi
def check(N):
 h=F(1,10*N);X=[j*h for j in range(1,N)]
 M=[2+x/10 for x in X]
 # derivatives near the three roots: g increasing around 0,4,
 # decreasing around m_j, on the entire common macro argument domain.
 checks=0
 for m in M:
  for r in [F(0),F(2),F(4)]:
   lo=r-F(7,20);hi=r+F(1,4);crit=(m+4)/3
   vals=[gp(lo,m),gp(hi,m)]+([gp(crit,m)] if lo<=crit<=hi else [])
   if r==2:assert max(vals)<-3
   else:assert min(vals)>3
   # tighter near each selected root (needed inverse bound).
   if r!=2:
    for t in [r,r+h/4]:assert 4<gp(t,m)<16
   checks+=len(vals)+(2 if r!=2 else 0)
 # Use factor 4 expansion bound since near root derivatives between 4,16.
 Delta=F(h,100*4**N)
 intervals=[(Delta,Delta)];shifts=[];nonlinear=0
 bits=2*N+30
 for j in range(N-2):
  r=F(0) if j%2==0 else F(4)
  a,b=intervals[-1]
  L=inverse_bracket(M[j],r,a,bits);R=inverse_bracket(M[j],r,b,bits)
  U=(L[0],R[1]);assert 0<U[0]<=U[1]<h/4
  V=(g(r+U[0],M[j+1]),g(r+U[1],M[j+1]))
  assert 0<V[0]<=V[1]<h/100
  den=1<<(8*N+100)
  vlo=F((V[0].numerator*den)//V[0].denominator,den)
  vhi=F(-((-V[1].numerator*den)//V[1].denominator),den)
  assert 0<vlo<=V[0]<=V[1]<=vhi<h/100
  intervals.append((vlo,vhi));shifts.append(U)
  # Genuine nonlinear donor mean: derivative ratio varies with h.
  z0=h/1000;z1=h/500
  p=gp(r+z0,M[j]);q=gp(r+z0,M[j+1]);p1=gp(r+z1,M[j]);q1=gp(r+z1,M[j+1])
  assert p*q1!=q*p1;nonlinear+=1
  checks+=4
 # root-bracket shifts for both outer branches of every edge, and middle
 # branch through m_j. Distinct ordering survives all possible exact offsets.
 for j,(a,b) in enumerate(intervals):
  assert 0<a<=b<h/100
  for r in [F(0),F(4)]:
   assert g(r,M[j])<a and g(r+h/4,M[j])>b
   checks+=2
  assert g(M[j]-h/4,M[j])>b>g(M[j],M[j]);checks+=2
 # Old/new endpoints adjacent signs ensure full winner order around outer bands.
 # Verify at rational midpoints: all adjacent differences exact sign with Delta interval.
 strict=0
 for r in [F(0),F(4)]:
  for j in range(N):
   t=r+(j+F(1,2))*h
   for i in range(N-1):
    z=g(t-X[i],M[i])
    a,b=intervals[i]
    if i<j:assert z>b
    else:assert z<a and z<0
    strict+=1
  # selected j indices alternate in this band, spans separated by h−h/4.
  ids=[j+1 for j in range(N-2) if (j%2==0)==(r==0)]
  assert all(b-a>=2 for a,b in zip(ids,ids[1:]))
 max_rel=max((b-a)/a for a,b in shifts)
 assert max_rel<F(1,10**6)
 lo=sum(a for a,b in intervals);hi=sum(b for a,b in intervals)
 return dict(N=N,marks=N-2,nonlinear_means=nonlinear,root_derivative_bounds=checks,strict_increment_signs=strict,max_relative_shift_enclosure=str(max_rel.numerator.bit_length()-max_rel.denominator.bit_length()),boundary_offset_bits=max(hi.numerator.bit_length(),hi.denominator.bit_length()))
if __name__=='__main__':
 H=hashlib.sha256();tot={}
 for N in [3,4,6,9,16,32,64]:
  d=check(N);s=json.dumps(d);print(s);H.update(s.encode())
  for k in ['marks','nonlinear_means','root_derivative_bounds','strict_increment_signs']:tot[k]=tot.get(k,0)+d[k]
 print(json.dumps(dict(banks=7,**tot,sha256=H.hexdigest())))
