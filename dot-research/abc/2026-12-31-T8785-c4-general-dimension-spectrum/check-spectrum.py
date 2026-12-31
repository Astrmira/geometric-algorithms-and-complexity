# Exact signed-continuant, slope monotonicity and parabolic induction checks.
from fractions import Fraction as F
from itertools import product
def mul(A,B):
    return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(2)) for j in range(2)) for i in range(2))
ID=((F(1),F(0)),(F(0),F(1)))
def matrix(w,a):
    A=ID
    for j,e in w:A=mul(A,((0,e*a),(1,j*(a+1))))
    return A
def extrema(A,det):
    c,d=A[1]
    assert d>c>=0
    return F(det,(d+c)**2),F(det,(d-c)**2)
def norm_derivative(w,lam):
    u=lam+1/lam;du=1-1/lam**2
    d0=F(0);d=F(1);D0=F(0);D=F(0)
    for j,e in w:
        dn=j*u*d+e*d0
        Dn=j*du*d+j*u*D+e*D0
        d0,d=d,dn;D0,D=D,Dn
    z=d-d0/lam;dz=D-D0/lam+d0/lam**2
    return z,dz

letters=[(j,e) for j in range(1,5) for e in [-1,1]]
lams=[F(101,100),F(6,5),F(3,2),F(2),F(3),F(7)]
counts=dict(word_matrix_derivative=0,word_comparisons=0,induced_pairs=0,
            induced_words=0,parabolic_shells=0)
for k in range(1,5):
    for w in product(letters,repeat=k):
        prev=None;pu=None
        for lam in lams:
            a=lam**2;u=lam+1/lam;du=1-1/lam**2
            A=matrix(w,a);c,d=A[1]
            assert c>0 and d>=a*c
            low,high=extrema(A,a**k)
            assert high/low<=((a+1)/(a-1))**2
            z,dz=norm_derivative(w,lam)
            assert z==(d-c)/lam**k and high==1/z**2
            assert dz>0 and dz/z>=F(k-1,2)*du/u
            if prev is not None:
                assert high<=prev*(u/pu)**(-(k-1))
                counts['word_comparisons']+=1
            prev=high;pu=u;counts['word_matrix_derivative']+=1
print("Signed derivative and monotonicity exact controls:",counts)

# Parabolic a=1 induction: exact prefix matrices and uniform two-step bound.
P=((0,-1),(1,2));Bs=[(j,e) for j,e in letters if (j,e)!=(1,-1)]
As=[]
for k in range(8):
    PP=((1-k,-k),(k,1+k))
    if k==0:assert PP==ID
    else:assert PP==matrix([(1,-1)]*k,F(1))
    for j,e in Bs:
        A=mul(PP,matrix([(j,e)],F(1)))
        c,d=A[1];assert c>=0 and d>=2*c
        low,high=extrema(A,F(1))
        assert high/low<=9
        if k or (j,e)!=(1,1):assert high<=F(9,25)
        As.append(A);counts['induced_words']+=1
for A,B in product(As,repeat=2):
    M=mul(A,B);c,d=M[1];assert d>=2*c
    lo,hi=extrema(M,F(1));assert hi<=F(9,25) and hi/lo<=9
    counts['induced_pairs']+=1
# At finite cutoff J the ordinary nonparabolic branch image lengths
# telescope to full shell length minus the independent central tail.
for J in [2,4,7,20,51]:
    for k in range(8):
        PP=((1-k,-k),(k,1+k))
        def app(A,x):return F(A[0][0]*x+A[0][1],A[1][0]*x+A[1][1])
        s=F(0)
        for j in range(1,J+1):
            for e in [-1,1]:
                if (j,e)==(1,-1):continue
                B=mul(PP,matrix([(j,e)],F(1)))
                s+=abs(app(B,F(1))-app(B,F(-1)))
        # Full base shell [-1/3,1], minus (-1/(2J+1), 1/(2J+1)).
        full=app(PP,F(1))-app(PP,F(-1,3))
        t=F(1,2*J+1);tail=app(PP,t)-app(PP,-t)
        assert s==full-tail
        counts['parabolic_shells']+=1
print("Exact totals:",counts)
print("MATCH")
