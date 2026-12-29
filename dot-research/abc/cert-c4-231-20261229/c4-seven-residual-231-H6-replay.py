#!/usr/bin/env python3
"""Exact 6D physical interval certificate for residual A=H mirror classes at G=231/100."""
from fractions import Fraction as F
from math import isqrt
import json
G=F(231,100);K=G*G;m=1-1/K;kbase=F(11,100);rho=(G-1/G)/2;gamma=(G+1/G)/2;T=10**10
def down(x):return F((x*T)//1,T)
def up(x):return -down(-x)
def sqlo(x):
    assert x>=0
    n=isqrt((x*T*T)//1);lo=F(n,T)
    assert lo*lo<=x<(lo+F(1,T))**2
    return lo
def sqhi(x):return sqlo(x)+F(1,T)
Cmin=(K+kbase)/(K-1)
init=[(Cmin,K),(Cmin,K),(F(1),m*K-kbase/K),(F(1),m*K-kbase/K),(kbase,(K-1)*K-K),(F(0),G)]
def bounds(box):
 c,s,r,j,k,U=[list(a) for a in box]
 for it in range(5):
  c[0]=max(c[0],s[0]);s[0]=max(s[0],(K*r[0]+k[0])/(K-1));s[1]=min(s[1],c[1]);r[0]=max(r[0],j[0]);r[1]=min(r[1],m*s[1]-k[0]/K);j[1]=min(j[1],r[1])
  k[1]=min(k[1],up((K-1)*s[1]-K*r[0]))
  if any(a>b for a,b in (c,s,r,j,k,U)):return 'D',None
  c0,c1=c;s0,s1=s;r0,r1=r;j0,j1=j;kl,kh=k;ul,uh=U
  cp=min(c1,max(c0,1+(K-1)**2/(2*K)));uh=min(uh,sqhi(cp-K*(cp-1)**2/(K-1)**2))
  if uh<ul:return 'U',None
  U[1]=uh
  tl=sqlo(j0/r1);tu=min(1,sqhi(j1/r0));xl=sqlo(j0*r0);xu=sqhi(j1*r1)
  e0hi=r1+max(jv*(cv-2)-2*cv for cv in (c0,c1) for jv in (j0,j1))
  e=e0hi+2*tu*uh
  if e<=0:return 'E',None
  def zpart(cv):
   if s1*s1<=cv:lo=s1+cv/s1
   elif s0*s0>=cv:lo=s0+cv/s0
   else:lo=2*sqlo(cv)
   return j0*(cv-1)-2*cv+lo
  zlo=max(F(0),min(zpart(cv) for cv in (c0,c1)))
  span=s1-r0
  if span<=0:return 'D',None
  if (K-1)*span*e-(r0+kl)*zlo<=0:return 'F',None
  if zlo>0:kh=min(kh,up((K-1)*span*e/zlo-r0));k[1]=kh
  ul=max(ul,down(((r0+kl)*zlo/((K-1)*span)-e0hi)/(2*tu)));U[0]=ul
  if ul>uh or kl>kh:return 'F',None
  # Exact normalized metric PSD sandwich and monotone lambda refinement.
  dhlo=c0/K;cpeak=min(c1,max(c0,K/2));du=sqhi(cpeak*(1-cpeak/K)*m);q=ul-du
  w=max(F(-1),(q/(c1/K) if ul*ul<=m*c0 else q) if q>=0 else q/dhlo)
  # A sharper necessary lower W from the intersection of the exact hyperbolic ball disk and unit disk.
  if gamma*gamma*(c0-uh*uh)>1:
   cp=min(c1,max(c0,1+2*rho*rho));slack=rho*rho*(cp-ul*ul)-(cp-1)**2/4
   if slack<0:return 'B',None
   Vhi=sqhi(c1-ul*ul);num=(c0+1)/2*ul-gamma*Vhi*sqhi(slack)
   w=max(w,num/((c1+rho*rho*(c1-ul*ul)) if num>=0 else (c0+rho*rho*max(F(0),c0-uh*uh))))
  # Four normalized chord energies, for exact contrast M.
  q6lo=max(c0-uh*uh+max(F(0),xl-uh,ul-xu)**2,j0*r0-2*uh*xu+c0)
  q6hi=j1*r1-2*ul*xl+c1
  q0hi=tu*tu*kh*kh+2*tu*uh*kh+c1
  q0hbase=tl*tl*kl*kl+min(2*tl*w*kl,2*tu*w*kh)
  q6hbase=j1*r1+max(-2*w*xl,-2*w*xu)
  if q6hi<=0 or q0hi<=0:return 'D',None
  dotup=j1*kh+max(F(0),r1-kl)*uh*tu-c0
  dotlo=j0*kl+min(F(0),r0-kh)*uh*tu-c1
  sin2=F(1)
  if dotup<0:sin2=1-dotup*dotup/(q0hi*q6hi)
  if dotlo>0:sin2=1-dotlo*dotlo/(q0hi*q6hi)
  if sin2<0:return 'B',None
  M=min(K,(sqhi(1+rho*rho*sin2)+rho*sqhi(sin2))**2)
  if q6lo>0 and q0hbase+dhlo>0:
   RH=max((q6hbase+dh)/(q0hbase+dh) for dh in (dhlo,F(1)));M=min(M,q0hi*RH/q6lo)
  z2lo=max(F(0),zlo-(1-tl*tl)*span)
  if M<=1 or (M-1)*span*e-(r0+kl)*z2lo<=0:return 'M',None
  U[0]=max(U[0],down(((r0+kl)*z2lo/((M-1)*span)-e0hi)/(2*tu)))
  if z2lo>0:k[1]=min(k[1],up((M-1)*span*e/z2lo-r0))
  if any(a>b for a,b in (U,k)):return 'M',None
  Hmax=min(K*e,e*(q6hbase+1)/q6lo) if q6lo>0 else K*e
  # The separate crossing 02/15 requires reversal in I'_0−I'_1.
  if q0hbase+dhlo>0:
   bhi=Hmax/(q0hbase+dhlo);ahi=max(F(0),tu*(kh*bhi-1))
   cnum=(1-1/s1)*(c1-s0);cden=max(tl*s0-2*uh+c0/(tu*s1),2*sqlo(c0)-2*uh)
   if cden>0:
    chi=cnum/cden;dhi=1/s0+chi/(tl*s0);slo2=s0/c1
    if slo2>dhi and dhi<1:
     D1=(slo2-dhi)*(1-dhi);rest=ahi/dhlo+2*(bhi+dhi)/sqlo(dhlo);B=(bhi+1)*(bhi+c1/s0)
     if D1-chi*rest>0:ahi=min(ahi,chi*B/(D1-chi*rest));bhi=min(bhi,(1+ahi/tl)/kl)
   ell=(r0+kl)/span
   if ell>=M-1:return 'L',None
   Plo=max(F(0),tl*tl*s0-2*tu*uh+c0/s1)
   T0Llo=M*ell*Plo/(M-1-ell)
   if bhi*q0hi<=T0Llo:return 'X',None
  # Retain the positive h*kappa term in the physical T0,H lower bound.
  denom=Hmax+max(-2*tl*w,-2*tu*w)-(j0/r1)*kl
  if denom<=0:return 'H',None
  k[0]=max(k[0],down(dhlo/denom))
  if k[0]>k[1]:return 'H',None
 return None,[c,s,r,j,k,U]
stats={};nodes=depth=0
def rec(box,d=0):
 global nodes,depth
 nodes+=1;depth=max(depth,d)
 tag,b=bounds(box)
 if tag:stats[tag]=stats.get(tag,0)+1;return tag
 assert d<64,(d,b,nodes,stats)
 a=max(range(6),key=lambda a:(b[a][1]-b[a][0])/(init[a][1]-init[a][0]))
 lo,hi=b[a];mid=(lo+hi)/2
 left=[tuple(x) for x in b];right=left.copy();left[a]=(lo,mid);right[a]=(mid,hi)
 return str(a)+rec(left,d+1)+rec(right,d+1)
tree=rec(init)
print(json.dumps(dict(G=str(G),nodes=nodes,leaves=sum(stats.values()),depth=depth,types=stats,treePrefix=tree),separators=(",",":")))
