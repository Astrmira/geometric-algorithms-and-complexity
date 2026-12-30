"""Bounded numerical search over the exact necessary projection orders; only exact Fraction controls count."""
from pathlib import Path
import sys,math,json
sys.path.insert(0,'/tmp/c4-axis-order-cone-final')
from axis_order_cone import *
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog
rng=np.random.default_rng(6233);W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]

def vand(x,a,b,c):return (x[b]-x[a])*(x[c]-x[a])*(x[c]-x[b])
def linear(v,axis,code,order):
    dx,dy,_=determinants(code);M=[]
    for a,b,c in T:
        z=np.zeros(8);z[a]=v[c]-v[b];z[b]=v[a]-v[c];z[c]=v[b]-v[a];z*=ori(code,(a,b,c))*(1 if axis==1 else -1);M.append(z)
    for q in Q:
        z=np.zeros(8);sg=(dx if axis==1 else dy)[q]
        for k,i in enumerate(q):
            a,b,c=[j for j in q if j!=i];z[i]=sg*((-1)**(k+(1 if axis==1 else 0)))*vand(v,a,b,c)
        M.append(z)
    for a,b in zip(order,order[1:]):z=np.zeros(8);z[b]=1;z[a]=-1;M.append(z)
    M=np.asarray(M);scale=np.max(np.abs(M),axis=1)
    if min(scale)<1e-14:return None
    M/=scale[:,None];obj=[0.]*8+[-1.];bounds=[(0.,1.)]*8+[(0,None)];bounds[order[0]]=(0,0);bounds[order[-1]]=(1,1)
    res=linprog(obj,A_ub=np.column_stack([-M,np.ones(len(M))]),b_ub=np.zeros(len(M)),bounds=bounds,method='highs')
    if not res.success or res.x[-1]<1e-7:return None
    return res.x[:8],float(res.x[-1])

def bank(order,gaps=None):
    if gaps is None:gaps=np.ones(7)
    z=np.r_[0,np.cumsum(gaps)];z/=z[-1];out=np.zeros(8)
    for a,b in zip(order,z):out[a]=b
    return out

def verify(x,y,code):
    dx,dy,col=determinants(code);sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
    for sc in (10**6,10**8,10**10,10**12):
        P=[(F(round(a*sc),sc),F(round(b*sc),sc)) for a,b in zip(x,y)]
        if any(ori(code,(a,b,c))*cr(sub(P[b],P[a]),sub(P[c],P[a]))<=0 for a,b,c in T):continue
        def det(q,o):
            a,b,c,d=q;U,V,W=(sub(P[i],P[d]) for i in (a,b,c));z=[P[i][o]**2-P[d][o]**2 for i in (a,b,c)];return cr(U,V)*z[2]+cr(V,W)*z[0]+cr(W,U)*z[1]
        if any(dx[q]*det(q,0)<=0 or dy[q]*det(q,1)<=0 for q in Q):continue
        ts=[]
        for q in Q:
            cross=cross_edges(code,q)
            if cross is None:continue
            e,f=cross
            if col[e]:e,f=f,e
            a,b=(P[i] for i in e);c,d=(P[i] for i in f);u=sub(b,a);v=sub(d,c);D=cr(u,v);t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D;assert 0<t<1 and 0<s<1
            A=t*(1-t)*u[0]**2;B=t*(1-t)*u[1]**2;C0=s*(1-s)*v[0]**2;H=s*(1-s)*v[1]**2;assert A<C0 and B>H;ts.append((C0-A)/(B-H))
        g2=max(ts)/min(ts);L=min(ts)*F(999999,1000000);H=max(ts)*F(1000001,1000000)
        # Exact independent center half-plane interval verification for all 28 pairs.
        def edges(rho):
            S=set()
            for i,j in E:
                a,b=P[i],P[j];d=sub(b,a);v=(-d[1],d[0]);LL=[];UU=[]
                for k,p in enumerate(P):
                    if k in (i,j):continue
                    h=2*(v[0]*(p[0]-a[0])+v[1]*(p[1]-a[1]));assert h
                    c=(p[0]-a[0])*(p[0]-b[0])+rho*(p[1]-a[1])*(p[1]-b[1]);(UU if h>0 else LL).append(c/h)
                if LL and UU and max(LL)>=min(UU):continue
                lo=max(LL) if LL else None;hi=min(UU) if UU else None;z=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
                cc=((a[0]+b[0])/2+z*v[0],(a[1]+b[1])/2+z*v[1]/rho);power=lambda q:(q[0]-cc[0])**2+rho*(q[1]-cc[1])**2;R=power(a);assert R==power(b)>0 and all(power(p)>R for k,p in enumerate(P) if k not in (i,j));S.add((i,j))
            return S
        low,high=edges(L),edges(H);assert len(low|high)==28
        return {'P':[[str(t) for t in a] for a in P],'rho_low':str(L),'rho_high':str(H),'g2':str(g2),'g':math.sqrt(float(g2)),'strict_g':math.sqrt(float(H/L)),'edges':[len(low),len(high)]}
    return None

out=Path(sys.argv[1]);cls=[int(x) for x in sys.argv[2:]] or [2,3,4]
with out.open('x',buffering=1) as f:
 for cl in cls:
    w=W[cl];pairs=list(order_pairs(w));rng.shuffle(pairs);best=None;counts=[0,0,0,0]
    for ci,(X,Y) in enumerate(pairs):
        for t in range(2):
            x=bank(X) if t==0 else bank(X,rng.lognormal(0,.8,7));y=bank(Y);res=linear(x,1,w,Y);counts[0]+=1
            if res is None:continue
            y,_=res;counts[1]+=1
            for it in range(4):
                res=linear(y,0,w,X)
                if res is None:break
                x,_=res;counts[2]+=1;z=verify(x,y,w)
                if z:
                    counts[3]+=1
                    if best is None or F(z['g2'])<F(best['g2']):best=z;print('EXACT',cl,ci,t,it,z['g'],flush=True);f.write(json.dumps({'class':cl,'case':ci,'trial':t,'it':it,'exact':z})+'\n')
                    break
                res=linear(x,1,w,Y)
                if res is None:break
                y,_=res
        if ci%40==39:print('progress',cl,ci+1,len(pairs),counts,flush=True)
    print('CLASS',cl,counts,'best',None if best is None else best['g'],flush=True);f.write(json.dumps({'class':cl,'counts':counts,'best':best})+'\n')
