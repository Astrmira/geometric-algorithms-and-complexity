# Polynomial versus algebraic scale laws: the interval length is not the distinction

This strengthens [§5 of the critical-rate note](critical-rate.md).
Use its notation and budgets. In particular 0<λ<3 is fixed,
m=6−2λ²/3, |g′|≤λ, |g″|≤m−γ, Lip(g″)≤L,

    B=1+min{1/γ,L},       V=min{B,R,S,T}.

All degree conditions here are on **g**, the log of the geometric
mean of the two semiaxes, not on the semiaxes themselves.

1. For polynomials g of degree ≤d, even over intervals of **arbitrary
   length ≤1**, the two orders in that note use the argument
   min{V,1+d}. No lower bound on the interval length is needed for
   the uniform upper bound.
2. On the **fixed** interval [0,b_λ] from that note, real analytic g
   lying on a real algebraic curve of total degree ≤8 already attain
   the unrestricted orders, i.e. use V unchanged. For finite B one
   such g suffices simultaneously for all R,S,T. For B=∞ the law may
   depend on the requested budgets.

Here “use the argument X” means Θ_λ(R[1+α(X)]) primal and
Θ_λ(R log(2+α(X))) dual. Thus at criticality without a derivative
modulus, fixed polynomial degree gives a uniform linear bound;
fixed algebraic degree need not. This is a class separation:
each one of these analytic laws on a compact interval has finite
Lip(g″), hence individually has linear nets.

## 1. Use the polynomial deficit, not the polynomial law

The loss 1/length in differentiating g″ in §5 is unnecessary.
On every subinterval I=[a,a+l], l>0,

    h=6−2(g′)²/3−g″

is a nonnegative polynomial of degree ≤2d+2. Let n=2d+2 and
H=max_I h. If H=0 the two U endpoints are identical and the secant
weights can be taken equal. Otherwise the same cosine-basis derivative
bound applied **on this interval to h itself** gives

    sup_I |h′| ≤ 4 n³ H/l.

Thus on an interval of length r=l/(8n³) next to a maximizer,
h≥H/2. Use whichever side has room. Its middle half is at least
r/4 from both endpoints of I, even for an endpoint maximizer.
The integral of h there is ≥rH/4, while the total is ≤lH.
Since −U′ is h times a uniformly comparable positive factor and
A′ is bounded above and below, both weights of the A′-averaged
secant in §1 of the rate note can be taken ≥c_λ(r/l)²≥c′_λ/n⁶.
Indeed each unit of drop there has at least c_λ r/l of the averaging
weight on either side. This estimate holds at **every** scale,
even within a very short interval. The word and net bounds in §§2–3
now give the stated polynomial upper bound, intersecting with the
original budgets as before. The lower bound already holds on the
fixed interval by §5 there. No polynomial approximation on a shrinking
domain is needed.

## 2. An algebraic smoothing that preserves the curvature sign

Use the i,t,δ of §4 of the rate note (t=i^(−8), δ=i^(−4)).
Write ε=i^(−2) and use the positive real branches throughout:

    Z=x²+ε²,           f(x)=Z^(1/4) − i (sqrt(Z)−x),
    g(s)=−λs+(m−γ)s²/2
         +δ t² [f(2−s/t)−f(2)+(s/t) f′(2)].

The correction has zero initial value and derivative. The integer i
is a positive parameter, not an imaginary unit. This law is analytic
on the real line. In fact y=f(x)−i x satisfies

    (y²+i² Z)² = (1−2i y)² Z,

since y=Z^(1/4)−i sqrt(Z). Substitute x=2−s/t and express y as
a constant multiple of g plus a polynomial of degree ≤2 in s.
The resulting nonzero polynomial equation has total degree ≤8
and degree four in g. The coefficient of g⁴ is nonzero.

A plain smoothing of sqrt(x) need not be concave to the left of
zero. Here the second term supplies exactly the needed sign:

    f″(x)=(2ε²−x²)/(4 Z^(7/4)) − ε^(3/2)/Z^(3/2) < 0.

When the first term is positive its ratio to the magnitude of the
second is at most 1/2, since Z^(1/4)≥sqrt(ε). Also

    |f″| ≤ C ε^(−3/2),       |f‴| ≤ C ε^(−5/2)

on the entire real line: substitute x=εv, so f(εv) is sqrt(ε)
times a fixed smooth function with bounded second and third
derivatives, directly by the formula. Consequently

    m−γ−O(1/i) ≤ g″ < m−γ,       Lip(g″) ≤ C i⁹ ≤ L

for sufficiently large i, as γ≤i^(−12), L≥i^12. In particular
g″≥m/2 and −λ≤g′≤−λ/2 throughout the fixed interval. The extension
past the narrow realization window has preserved all budgets,
not just the algebraic degree.

## 3. Precision of the hard window

For the table size control M in §4, M^100≤i. On x=1−u≥M^(−2)
up to 1 the above formula gives

    f″(x)=−1/(4x^(3/2)) + O(ε² x^(−7/2) + ε^(3/2) x^(−3))
          =−1/(4x^(3/2)) + O(i^(−3) M⁶).

Indeed ε²/x²≤1, so expanding the first term costs the first
displayed error, and the second term costs the other.
At s=t(1+u), g′=−λ+O_λ(t), and h/δ equals
1/[4(1−u)^(3/2)] up to O_λ(i^(−4)+i^(−3)M⁶).
The same fixed-slope transfer in §4 therefore has the additional
normalized error O_λ(i^(−3)M⁹)=o(1/M). Use the **new** law's own
U(t), G(t,w), J(t,w) in the tilt and row map: comparing absolute
values of the two laws instead of integrating the second coefficient
would not justify this step. All strict signs persist. Apply the
same sampling and replication arguments. For small effective budgets
use the same law's one-shape baseline, or a constant law for small B.

The proof uses only the crossing and quantitative transfer inputs
linked in the rate note. It is not a minimum algebraic-degree claim,
nor an assertion about every individual algebraic curve. For the
finite algebraic identities and the secant estimate run

    python3 -B algebraic-rate-check.py | diff -u ALGEBRAIC-CHECK.txt -

These controls do not substitute a numerical test for the global
derivative sign or the asymptotic transfer.
