# Sharp logarithmic lower for dual strong nets of congruent ellipses with varying aspect budget

For every sufficiently large R,kappa (min(R,kappa) above an absolute threshold), a finite ground family of genuinely congruent planar ellipses of aspect exactly kappa has dual strong 1/R-net number at least c R log(min(R,kappa)). Here a dual range is the set of ground ellipses containing one query point, and a dual strong net is a subfamily of the ground ellipses meeting every heavy such range. All witness incidences and heaviness can be strict. In particular kappa>=R gives the sharp universal O(R log R) order. This result concerns dual, not weak or primal nets. The previous primal lower in ../c4_strong_congruent_ellipse_HS already established the source scales; the new geometry realizes its incidence matrix with the roles of planar sites and ellipse ground objects reversed, with *the same linear aspect budget*, not an uncontrolled projective blowup.

## 1. Combinatorial source

Use the ground V=[n]^2, n=r M, r=2 floor(gamma log M), and directions h/M for a sufficiently large prime M, with absolute gamma in (0,1/3), from Hoshen–Samotij, arXiv:2608.11457, https://arxiv.org/abs/2608.11457, §4 and Theorem 1.2. Their special lines have equation
  x = (h/M)y + beta,  beta=x0-(h/M)y0,
where 1<=h<=floor(M/2), 1<=x0<=n/2, 1<=y0<=M. Their r points in V are (x0+t h,y0+t M), t=0,...,r-1.
As in the primal packet, there is a substock P⊂V such that every strong (r/(4N))-net for their line ranges on P has at least alpha N/2 points, N=n², for an absolute alpha>0. Keep all their line traces that have size at least r |P|/(4N). Define R0=8N/r=8nM. These queries have size >=2|P|/R0, i.e. a factor-two heavy margin at the desired threshold.

## 2. True congruent ellipse transpose

For each p=(x,y) in P, let its dual affine line in physical (U,V) coordinates be
  V = x-(y/n) U.
Its slope is in [-1,0]. For each selected original line, define a dual physical query
  q_L = (n h/M, beta).
The original incidence p∈L is exactly q_L on the stated dual line. All q_L have U in [0,n/2]; no projective infinity is used. The affine dual scaling U=n h/M is essential: it makes all ground dual line slopes bounded by one while retaining a uniform rational separation of nonincidences.

Replace each dual line by the ellipse E_p of semiaxes a=2n, b=1/(4M), center
  c_p=(n/4, x-y/4),
and physical major direction vector v_p=(n,-y). Its exact equation is
  ((q-c_p)·v_p)^2/(a² ||v_p||²) + det(v_p,q-c_p)^2/(b² ||v_p||²) <= 1.
These are all congruent noncircular ellipses of aspect a/b=8nM=R0. They are distinct: their physical major-axis slope determines y, and their center then determines x. Query points for distinct selected lines are distinct by h and beta.

If p∈L, q_L is on the major line at horizontal coordinate U∈[0,n/2], so its Euclidean axial distance from c_p is at most sqrt(2)n/4 < a/4. It is strictly interior. If p is not on L, the residual V-x+(y/n)U equals (M(x0-x)-h(y0-y))/M, a nonzero integer multiple of 1/M. Its perpendicular line distance is at least 1/(M sqrt(1+(y/n)^2)) >=1/(sqrt(2)M) >1/(2M)=2b. Thus q_L is strictly outside E_p. Replacing b by a/kappa for any kappa>=R0 retains all these strict tests.

Consequently, on the ground family {E_p:p∈P}, the query q_L dual range is precisely {E_p:p∈P∩L}, and a subfamily hits every selected heavy dual range iff its label set hits the corresponding original heavy line traces. At R0 this costs at least alpha N/2=Omega(R0 log R0). This is an actual literal ellipse containment matrix, not a separate abstract dual-combinatorial model. The underlying HS existence theorem is cited, not reproved by the finite controls.

## 3. All large parameter scales

Let S=min(R,kappa). The sequence R0(M)=8 M² (2 floor(gamma log M)) over sufficiently large primes is increasing and has bounded consecutive ratios by Bertrand's postulate and the floor-log factor. Choose maximal R0<=S, so R0>=c0 S for some absolute c0>0. Now shrink b to a/kappa, and put J=floor(R/R0)>=1 copies of the actual ellipse stock and actual query points separated by horizontal translations of 20n (or more). Ground ellipses and queries within each copy have horizontal coordinates of center/point of absolute value at most n and circumradius a=2n; other-copy query points cannot be in them. Every selected query now contains >=2|P|/R0>=2J|P|/R, hence is heavy on the full J|P| ground family. Each copy requires alpha N/2 selected ellipses independently, so the full dual strong net requires
  J alpha N/2 >= c R log S.
All ellipses have the identical true axis lengths throughout all copies. Generic perturbation of query points, if desired, preserves the finite strict containment table; no general-position hypothesis is needed for the dual family.

## 4. Independent actual controls

replay.py directly enumerates four complete original grid stocks and all their special lines, checks original integer membership against the true transformed congruent ellipse inequality using only integers (multiplying by the squared rational denominator), tests aspect stretch by a factor of three, and checks disjoint-copy room. It verifies 1,248,780 actual point/line pairs, 4,814 inclusions and 1,243,966 exclusions, 2,497,560 strict ellipse score comparisons, plus exact query injectivity and per-line trace size. All pass. This geometric transfer does not claim a matching weak lower, nor does it replace the combinatorial source existence argument.
