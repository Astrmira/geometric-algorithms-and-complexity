"""Rational control of the C1 arbitrary-rotation shape metric speed."""
from fractions import Fraction as F
import random
rng=random.Random(721)
def mm(A,B):return [[sum(A[i][k]*B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
def tr(A):return [[A[j][i] for j in range(2)] for i in range(2)]
def det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def inv(A):
 d=det(A);return [[A[1][1]/d,-A[0][1]/d],[-A[1][0]/d,A[0][0]/d]]
for i in range(160):
 t=F(rng.randint(-15,15),rng.randint(1,12));c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 R=[[c,-s],[s,c]];r=F(rng.randint(1,50),rng.randint(1,30));h=F(rng.randint(-15,15),rng.randint(1,12));theta=F(rng.randint(-15,15),rng.randint(1,12))
 D=[[r,0],[0,1/r]]
 Dd=[[r*h,(r-1/r)*theta],[(r-1/r)*theta,-h/r]]
 S=mm(mm(R,D),tr(R));S1=mm(mm(R,Dd),tr(R))
 M=mm(inv(S),S1)
 assert det(S)==1 and M[0][0]+M[1][1]==0
 assert -det(M)==h*h+(r-1/r)**2*theta*theta
print("160 exact rational speed identities")
