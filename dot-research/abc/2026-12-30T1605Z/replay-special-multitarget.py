"""Exact 3+1 contact event and 2+2 threshold replay in genuine guarded S3 banks."""
from fractions import Fraction as F
from itertools import combinations
from functools import reduce
from math import lcm
from collections import Counter
import json
C=Counter()
def det(a):
    a=[list(r) for r in a];n=len(a);prev=1;sg=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if a[i][k]),None)
        if i is None:return 0
        if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
        piv=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=a[i][j]*piv-a[i][k]*a[k][j]
                assert v%prev==0
                a[i][j]=v//prev
        for i in range(k+1,n):a[i][k]=0
        prev=piv
    return sg*a[-1][-1]
def normal(A):
    return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ff(t):return F(2,3)*t**3,t**4/6
def fp(t):return 2*t*t,F(2,3)*t**3
def pars(u,v):
    D=u*u+4*u*v+v*v
    return 3*(u+v)/D,6/D,D
def ddvec(x,T):
 a,b,c=T
 return [1/((x[i]-x[j])*(x[i]-x[h])) if i in T else F(0) for i in range(len(x)) for j,h in [tuple(q for q in T if q!=i) if i in T else (0,0)]]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
# Explicit rational simple events, followed by adding one rightmost
# label at a time with two new far-right event roots.
B=[F(0),F(0),F(46),F(106)]
G=[F(0),F(0),F(264),F(468)]
ev=[((0,1,2),F(-12)),((0,1,2),F(-11)),((0,1,3),F(-9)),((0,1,3),F(-26,3)),((1,2,3),F(-10)),((1,2,3),F(3))]
def H(B,G,v):return [F(i+1)**2*v*v+s*v+t for i,(s,t) in enumerate(zip(B,G))]
def valid(B,G,ev,check=True):
 for (a,b,c),v in ev:
  h=H(B,G,v);line=lambda i:h[a]+F(i-a,c-a)*(h[c]-h[a])
  if h[b]!=line(b) or any(h[i]<=line(i) for i in range(len(B)) if i not in (a,b,c)):return False
  x=list(map(F,range(1,len(B)+1)));l=ddvec(x,(a,b,c))
  if 2*v+dot(l,B)==0:return False
  if check:
   # Strict lower hull everywhere else (the one simple flat triple).
   stack=[]
   for i,y in enumerate(h):
    while len(stack)>=2 and (h[stack[-1]]-h[stack[-2]])*(i-stack[-1])>(y-h[stack[-1]])*(stack[-1]-stack[-2]):stack.pop()
    stack.append(i)
   flats=[tuple(stack[j:j+3]) for j in range(len(stack)-2) if (h[stack[j+1]]-h[stack[j]])*(stack[j+2]-stack[j+1])==(h[stack[j+2]]-h[stack[j+1]])*(stack[j+1]-stack[j])]
   assert flats==[(a,b,c)]
   C['exact_strict_event_other_label_signs']+=len(B)-3
   C['exact_simple_event_derivative_checks']+=1
 return True
family=[]
for k in range(4,9):
 assert len(B)==k and len(ev)==2*k-2 and len({v for I,v in ev})==len(ev)
 assert valid(B,G,ev)
 family.append((B[:],G[:],ev[:]))
 C['rational_nongeneric_event_banks']+=1
 C['rational_distinct_simple_events']+=len(ev)
 if k==8:break
 M=1+max(abs(v) for I,v in ev);M=max(10,(M.numerator+M.denominator-1)//M.denominator)
 while True:
  r,s=F(M),F(M+1)
  B1=B+[2*B[-1]-B[-2]-2*(r+s)]
  G1=G+[2*G[-1]-G[-2]+2*r*s]
  e1=ev+[((k-2,k-1,k),r),((k-2,k-1,k),s)]
  if valid(B1,G1,e1,False):break
  M*=2
 B,G,ev=B1,G1,e1

for A,G,events in family:
    k=len(A);shift=2-min(v for I,v in events);u=F(1)
    B1=[b-2*F(i+1)**2*shift for i,b in enumerate(A)]
    B2=[c-b*shift+F(i+1)**2*shift**2 for i,(b,c) in enumerate(zip(A,G))]
    Bu={i+1:((4*u*(i+1)**2-B1[i])/3,(B2[i]-u*u*(i+1)**2+u*(4*u*(i+1)**2-B1[i]))/6) for i in range(k)}
    banks={u:Bu};pred={}
    for j,(I,v0) in enumerate(events):
        l,m,r=I;a,b,c=l+1,m+1,r+1
        v=v0+shift
        assert v>u and v not in banks
        p,q,D=pars(u,v)
        Hu={i+1:x/D for i,x in enumerate(H(A,G,v0))}
        sec=lambda i: Hu[a]+F(i-a,c-a)*(Hu[c]-Hu[a])
        assert Hu[b]==sec(b) and all(Hu[i]>sec(i) for i in Hu if i not in [a,b,c])
        for i in Hu:assert Hu[i]==F(i*i)-p*Bu[i][0]+q*Bu[i][1]
        s=(Hu[c]-Hu[a])/(c-a)
        X=Bu[b][0]-Bu[a][0]-F(b-a,c-a)*(Bu[c][0]-Bu[a][0]);AA=(b-a)*(c-b)
        ru=-(3*X+AA*(2*u+4*v))/D
        rv=-(3*X+AA*(4*u+2*v))/D
        assert rv
        ss=-s*ru/rv
        g=3+(j%2);d=1+j%g
        Hv={z:F((z-d)**2)+ss*z for z in range(1,g+1)}
        Bv1={z:F(z**3+2*z) for z in Hv}
        Bv={z:(Bv1[z],(Hv[z]-z*z+p*Bv1[z])/q) for z in Hv}
        banks[v]=Bv
        stack=[]
        for z in Hu:
            while len(stack)>=2 and (Hu[stack[-1]]-Hu[stack[-2]])*(z-stack[-1])>(Hu[z]-Hu[stack[-1]])*(stack[-1]-stack[-2]):
                stack.pop()
            stack.append(z)
        assert any(stack[i:i+3]==[a,b,c] for i in range(len(stack)-2))
        base=[(x,y) for x,y in zip(stack,stack[1:]) if (x,y) not in [(a,b),(b,c)]]
        P={tuple(sorted([(u,a),(u,b),(u,c),(v,d)]))}
        for z in range(1,g):
            sv=Hv[z+1]-Hv[z]
            assert rv*(sv-ss)!=0
            E=base+([(a,c)] if rv*(sv-ss)>0 else [(a,b),(b,c)])
            for f,h in E:P.add(tuple(sorted([(u,f),(u,h),(v,z),(v,z+1)])))
        pred[v]=P
    match=False
    for pw in range(4,50,2):
        delta=F(1,2**pw);lam=delta**4
        rows=[];tags=[]
        for z,B in banks.items():
            f=ff(z);fpz=fp(z)
            for h in B:
                X=z+lam*h
                Z=tuple(x+lam*h*y+lam**2*w for x,y,w in zip(f,fpz,B[h]))
                rows.append((F(1),X,Z[0],Z[1],X*X+lam**4*dot(Z,Z)));tags.append((z,h))
            for i in [-1,1]:
                t0=z+i*delta;Z=ff(t0)
                rows.append((F(1),t0,Z[0],Z[1],t0*t0+lam**4*dot(Z,Z)));tags.append((z,'guard'+str(i)))
        den=lcm(*(x.denominator for r in rows for x in r))
        A4=[tuple(int(x*den) for x in r) for r in rows]
        complete=True;tot=0;checks=0
        for v,P in pred.items():
            main=[i for i,z in enumerate(tags) if z[0] in (u,v) and isinstance(z[1],int)]
            found=set();bad=0
            for I in combinations(main,4):
                if len({tags[i][0] for i in I})<2:continue
                n=normal([A4[i] for i in I])
                if not any(n):continue
                vals=[dot(n,x) for x in A4];checks+=len(vals)
                nz={z>0 for z in vals if z}
                if len(nz)!=1:continue
                Fset={j for j,z in enumerate(vals) if z==0}
                if Fset!=set(I) or n[4]*(1 if True in nz else -1)<=0:
                    bad+=1;continue
                found.add(tuple(sorted(tags[i] for i in I)))
            if found!=P or bad:
                complete=False;break
            tot+=len(found)
        if complete:
            match=True
            C['actual_multi_event_polytope_banks']+=1
            C['actual_single_source_event_targets']+=len(pred)
            C['actual_strict_three_plus_one_facets']+=len(pred)
            C['actual_all_source_target_cross_facets']+=tot
            C['exact_literal_support_comparisons']+=checks
            C['max_micro_exponent']=max(C['max_micro_exponent'],4*pw)
            C['actual_sites_total']+=len(rows)
            break
    assert match,(k,pw)
print(json.dumps(dict(C),sort_keys=True))
