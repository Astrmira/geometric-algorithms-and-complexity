#!/usr/bin/env python3
"""Exact exponent constraints for rate proof; numerical unitary twisted-action controls."""
from fractions import Fraction
import cmath,math,random
rng=random.Random(833120)
rate=0
for p in [Fraction(i,13) for i in range(2,13)]:
    for q in [Fraction(i,14) for i in range(2,14)]:
        r=1/(1/p+1/q-1); th=r/2
        u=(p-th)/(1-th); v=(q-th)/(1-th)
        assert 0<r<min(p,q)<1 and 0<u<p and 0<v<q
        assert 0<r/(2*p)<Fraction(1,2) and 0<r/(2*q)<Fraction(1,2)
        assert min(r*(1-v/q)/2,v/4)>0 and min(r*(1-u/p)/2,u/4)>0
        al=u/p;be=v/q;ga=-(th/(1-th))/(r/(r-1))
        assert al+be+ga==2 and 0<al<1 and 0<be<1 and 0<ga<1
        rate+=1
def mm(A,B):
    n=len(A);return [[sum(A[i][k]*B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]
def eye(n):return [[complex(i==j) for j in range(n)] for i in range(n)]
def conj(A):return [[a.conjugate() for a in row] for row in A]
def tr(A):return list(zip(*A))
def trace(A):return sum(A[i][i] for i in range(len(A)))
def make(n):
    A=eye(n)
    for _ in range(20):
        i,j=rng.sample(range(n),2)
        t=rng.uniform(-2,2); ph=rng.uniform(-3,3); z=cmath.exp(1j*ph)*math.sin(t)
        U=eye(n); U[i][i]=U[j][j]=math.cos(t);U[i][j]=z;U[j][i]=-z.conjugate()
        A=mm(A,U)
    return A
twist=0
for n in range(3,9):
    x=eye(n);x[0][0]=x[1][1]=math.cos(.6);x[0][1]=math.sin(.6);x[1][0]=-math.sin(.6)
    assert abs(trace(mm(x,conj(x)))-n)>0.1
    diag=eye(n);diag[0][0]=diag[1][1]=cmath.exp(1j*math.pi/3);diag[2][2]=cmath.exp(-2j*math.pi/3)
    assert abs(trace(diag)-trace(conj(diag)))>0.1
    for _ in range(50):
        x=make(n);g=make(n)
        y=mm(mm(g,x),tr(g))
        assert abs(trace(mm(y,conj(y)))-trace(mm(x,conj(x))))<1e-11
        twist+=1
print(f"exact reverse rate exponent checks={rate}; twisted trace numerical action controls={twist}; MATCH")
