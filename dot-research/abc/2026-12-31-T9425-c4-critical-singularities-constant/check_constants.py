#!/usr/bin/env python3
"""Exact arithmetic controls for the critical-cutoff constants (not a statistical proof)."""
from fractions import Fraction as F
from math import factorial, comb

# Four nonnegative half-gap marks, total-length pushforward density ell^3/6.
assert F(1, factorial(3)) == F(1, 6)
# Uniform separated unordered endpoints: 4 per site and factor one half.
uniform_coefficient = F(4*4, 2) / factorial(3)
# Singular+far distinguished roles: no further factor one half.
mixed_coefficient = F(4*4, factorial(3))
assert uniform_coefficient == F(4, 3)
assert mixed_coefficient == 2*uniform_coefficient
# Greedy triangle intensity coefficient integrates ell^3*(t-ell).
triangle = uniform_coefficient * (F(1, 4)-F(1, 5))
assert triangle == F(1, 15)

# For positive integer exponents G(s)=s^m, integer power law cutoff masses.
# Compare exact H((3/5)T)/H(T) with predicted kappa for increasing T.
checks = 0
for m in range(10):
    kappa = F(3, 5)**(m+1)
    prev_err = None
    for T in (10, 100, 1000, 10000):
        total = (F(T)**(m+1)-1)/(m+1)
        cutoff = ((F(3*T, 5))**(m+1)-1)/(m+1)
        err = kappa-cutoff/total
        assert err == (1-kappa)/(F(T)**(m+1)-1)
        assert err > 0 and (prev_err is None or err < prev_err)
        prev_err = err
        checks += 1
# Multiple branch weights, cubic constants c_j^3, and a difference in RV indices:
# r2 dominates r1 as the integer powers separate.
for p in range(4):
    for q in range(p+1, 6):
        T = F(10000)
        H_p = (T**(p+1)-1)/(p+1)
        H_q = (T**(q+1)-1)/(q+1)
        A = 1+H_p+H_q
        W_p = F(8)*(((F(3,5)*T)**(p+1)-1)/(p+1))/A
        W_q = F(27)*(((F(3,5)*T)**(q+1)-1)/(q+1))/A
        assert 0 < W_p < F(1,100)
        assert abs(W_q-F(27)*F(3,5)**(q+1)) < F(1,100)
        checks += 1

# Algebraic checks of the near/far scaling, using symbolic power exponents.
# h=(n^6 A)^(-1/5); b=n^3 h^2; N_*=b A;
# N_*(n h)^3=1 and b^2 A=M_n.
n_h = (F(-1,5),F(-1,5))
b = (F(3,5),F(-2,5))
Nstar = (b[0],b[1]+1)
M = (F(6,5),F(1,5))
assert tuple(Nstar[i]+3*n_h[i] for i in range(2)) == (0,0)
assert (2*b[0],2*b[1]+1) == M
# z_j=(n h)^3 G, n z_j^(2/3) g = b G since G=g^3.
z = (3*n_h[0],3*n_h[1],F(1))
assert (1+F(2,3)*z[0],F(2,3)*z[1],F(2,3)*z[2]+F(1,3)) == (*b,F(1))
print("PASS", checks, "cutoff/weight rational controls;",
      "coefficients", uniform_coefficient, mixed_coefficient, triangle,
      "; near/far scaling exact")
