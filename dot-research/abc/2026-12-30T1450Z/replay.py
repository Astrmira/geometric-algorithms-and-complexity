#!/usr/bin/env python3
"""Exact rational high-dimensional rotating ellipsoid dyadic transfer control."""
from fractions import Fraction as F
from collections import defaultdict
from itertools import product
from random import Random
rng=Random(192813)
def eye(d):return [[F(i==j) for j in range(d)] for i in range(d)]
def tr(A):return list(zip(*A))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def mv(A,x):return tuple(dot(row,x) for row in A)
def mm(A,B):return [[dot(row,col) for col in tr(B)] for row in A]
def giv(d,i,j,t):
    A=eye(d);c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
    A[i][i]=A[j][j]=c;A[i][j]=-s;A[j][i]=s
    return A
def diff2(A,B):return sum((x-y)**2 for a,b in zip(A,B) for x,y in zip(a,b))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def chart(U,axes,x):return tuple(y/a for y,a in zip(mv(tr(U),x),axes))
def back(U,axes,x):return mv(U,tuple(y*a for y,a in zip(x,axes)))
def norm2(U,axes,x):
    v=chart(U,axes,x);return dot(v,v)
def floor(x):return x.numerator//x.denominator
def dyad(x):
    j=0;h=F(1)
    while h>x:j-=1;h/=2
    while 2*h<=x:j+=1;h*=2
    assert x/2<h<=x
    return j
def cell(p,j):return (j,tuple(floor(x/(F(2)**j)) for x in p))
def corners(C):
    j,p=C;h=F(2)**j
    return [tuple(h*(x+i) for x,i in zip(p,q)) for q in product((0,1),repeat=len(p))]
def contain(C,D):
    j,p=C;k,q=D
    return k<=j and tuple(x//(2**(j-k)) for x in q)==p

delta=F(1,3);beta=F(1,4);K=F(4);W=1+K*beta
for d in (3,4,6):
    A=tuple([F(4)]+[F(2)]*(d-2)+[F(1)])
    I=eye(d)
    reps=[mm(giv(d,0,d-1,t),giv(d,1,2,F(1,64))) for t in (F(0),F(1,32),F(1,16))]
    E=[]
    for k,U0 in enumerate(reps):
        for z,s in enumerate((F(1,4),F(1),F(4))):
            U=mm(U0,giv(d,0,1,F(z-1,2048)))
            assert mm(U,tr(U))==I
            assert diff2(U,I)<=beta*beta
            assert diff2(U,U0)<=(delta/(16*K))**2
            c=tuple(F((i+k+z)%3-1,64) for i in range(d))
            E.append((k,U,s,c))
    P=set(tuple(F((i*j)%7-3,128) for j in range(1,d+1))
          for i in range(7))
    P|=set((F(i,64),F(j,64),*([F(0)]*(d-2))) for i,j in product(range(-3,4),repeat=2))
    P|=set(tuple(F(rng.randrange(-4,5),4) for j in range(d)) for i in range(15))
    P=sorted(P)
    Pchart=[[chart(U,A,p) for p in P] for U in reps]
    caches=[]
    for PP in Pchart:
        low=-2
        while len({cell(p,low) for p in PP})!=len(PP):low-=1
        levels={}
        for j in range(low,7):
            bank=defaultdict(set)
            for i,p in enumerate(PP):bank[cell(p,j)].add(i)
            levels[j]=bank
        caches.append((low,levels))
    pc=pr=mc=0
    for k,U,s,c in E:
        U0=reps[k];PP=Pchart[k]
        low,levels=caches[k]
        j=dyad(delta*s/(32*d))
        robust=set()
        for i,p in enumerate(P):
            a=norm2(U,A,sub(p,c));b=norm2(U0,A,sub(p,c))
            assert a<=(1+delta/16)**2*b and b<=(1+delta/16)**2*a
            if a<=((1-delta)*s)**2:robust.add(i)
        pr+=len(robust)
        cells={cell(PP[i],j) for i in robust}
        for C in cells:
            for q in corners(C):
                assert norm2(U,A,sub(back(U0,A,q),c))<s*s;pc+=1
        for H in (2,3):
            terminals=[]
            for lev in range(low+1,7):
                for D,ids in levels[lev].items():
                    if len(ids)<H:continue
                    if not any(contain(D,X) and len(xx)>=H for X,xx in levels[lev-1].items()):
                        terminals.append(D)
            seen=set()
            for D in terminals:
                ids=levels[D[0]][D]
                assert not seen&ids;seen|=ids
            for C in cells:
                if sum(cell(p,j)==C for p in PP)>=H:
                    assert any(contain(C,D) for D in terminals);mc+=1
    PP=[chart(I,A,p) for p in P]
    levels=[dyad(delta*s/(8*d*W)) for _,_,s,_ in E]
    top=max(levels)+1;low=min(levels)-1
    while len({cell(p,low) for p in PP})!=len(PP):low-=1
    def key(p):
        _,root=cell(p,top)
        return (*root,*(tuple(x%2 for x in cell(p,j)[1]) for j in range(top-1,low-1,-1)))
    order=sorted(range(len(P)),key=lambda i:key(PP[i]))
    lab=[set() for p in P];rob=[set() for p in P]
    dc=dr=assigned_count=runs=0
    for ei,((k,U,s,c),j) in enumerate(zip(E,levels)):
        bank=defaultdict(list)
        for i,p in enumerate(PP):bank[cell(p,j)].append(i)
        assigned=[]
        for C,ids in bank.items():
            true=True
            for q in corners(C):
                true &= norm2(U,A,sub(back(I,A,q),c))<s*s;dc+=1
            if true:
                assigned.append(C)
                for i in ids:lab[i].add(ei)
            for i in ids:
                a=norm2(U,A,sub(P[i],c))
                if a<=((1-delta)*s)**2:assert true;rob[i].add(ei);dr+=1
                if true:assert a<s*s
        for C in assigned:
            pos=[k for k,i in enumerate(order) if cell(PP[i],j)==C]
            assert pos==list(range(pos[0],pos[-1]+1))
        nr=sum(ei in lab[i] and (k==0 or ei not in lab[order[k-1]]) for k,i in enumerate(order))
        assert nr<=len(assigned);assigned_count+=len(assigned);runs+=nr
    S=[lab[i] for i in order];V=[len(x^y) for x,y in zip(S,S[1:])]
    assert sum(V)<=2*runs<=2*assigned_count
    heavy=blocks=0
    for R in (2,3,4):
        H=F(len(E),R);acc=0;start=0;B=[]
        for j,v in enumerate(V):
            if acc+v>H/2:B.append((start,j));start=j+1;acc=0
            else:acc+=v
        B.append((start,len(S)-1));blocks+=len(B)
        for a,z in B:
            if any(len(rob[order[j]])>=H for j in range(a,z+1)):
                assert len(set.intersection(*S[a:z+1]))>=H/2;heavy+=1
    print("dimension",d,"sites",len(P),"ellipsoids",len(E),"true inner primal/dual",pr,dr,
          "primal/dual exact corners",pc,dc,"terminal descendants",mc,
          "assigned cells/run count",assigned_count,runs,"repair blocks/heavy",blocks,heavy)
    assert pr==dr
print("All exact high-dimensional robust rotation-ball controls passed.")
