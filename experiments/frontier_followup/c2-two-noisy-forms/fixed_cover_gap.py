"""Exact checks for fixed-cover-gap.md, standard library."""
from fractions import Fraction as F
from itertools import product


def forward(point,e):
    a,b,d,u,v=point
    c=e*e
    U=d+c*v
    H=a+c*U+(1-2*c*c)*v
    W,Z=(H+U)/2,(H-U)/2
    P=b+c*u
    # J,V are represented after division by sqrt(1-c*c).
    return W,Z,P,u,e*v


def inverse(values,e):
    W,Z,P,J0,V0=values
    c=e*e
    U,H=W-Z,W+Z
    v=V0/e
    return H-c*U-(1-2*c*c)*v,P-c*J0,U-c*v,J0,v


def pencil(point):
    a,b,d,u,v=point
    return a*d-b*b,d*v-u*u,a*v-2*b*u+d*d


def check(point,e):
    values=forward(point,e)
    W,Z,P,J0,V0=values
    assert inverse(values,e)==point
    c=e**2
    L,B,D=pencil(point)
    assert W*W-Z*Z-P*P-(1-c*c)*(J0*J0+V0*V0)==L+B+c*D
    return values


def main():
    counts=[0,0,0]
    for n in (2,4,8,16,32):
        e=F(1,2**n)
        c=e**2
        for x in product((F(-1),F(0),F(1)),repeat=5):
            check(x,e)
            W,Z,P,J0,V0=x
            L,B,D=pencil(inverse(x,e))
            # Scaled pullbacks approach independent -V U and -V^2.
            assert abs(e*L+V0*(W-Z))<=32*e
            assert abs(c*D+V0*V0)<=32*e
            counts[0]+=1
        for i,j in product(range(17),range(-16,17)):
            t,y=1+F(i,16),F(j,16)
            r=e*y
            x=F(1),t,t*t,t**3+r,t**4+2*t*r+r*r/(t*t+c)
            W,Z,P,J0,V0=check(x,e)
            L,B,D=pencil(x)
            assert L==0 and B==-c*D and D==r*r/(t*t+c)
            assert W>=1 and abs(c*D/W**2)<=e**4
            counts[1]+=1
            a,b,d,u,v=inverse((F(1),Z/W,P/W,J0/W,V0/W),e)
            assert b/d==1/t and u/d==t+e*y/t**2
            assert d>F(1,32)
            counts[2]+=1
    print('exact inverse, signature and scaled pencil checks:',counts[0])
    print('double quartic sphere and residual checks:',counts[1])
    print('bounded inverse projection checks:',counts[2])


if __name__=='__main__':
    main()
