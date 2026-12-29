# A4 — Finite radial-level K=2 equality under an arbitrary fixed strict progress factor

The preceding sharp finite-radius-level theorem was for strict
progress \(\|u-t\|<\|t\|\). Its sharp interpolation is actually
unchanged for any fixed stronger metric progress factor:
\[
             0<\tau\le1,\qquad \|u-t\|<\tau\|t\|.
\]
All sites remain actual nonzero planar vectors and both
candidates and targets, all costs one. This is a modified
coverage radius requirement; **it is not** a promise that all
pair comparisons are separated from some threshold by a
specified two-sided margin. Required signs in the construction
are strict but may be arbitrarily close to the threshold.

**Corollary.** If the integer optimum is \(K=2\) and the
site stock has at most \(L\) distinct radii from its source,
the exact worst LP gap under this stricter progress rule is
again
\[
                             2-\frac1L.
\]
For any fixed \(\tau>0\) it is attained by \(4L\) rational
actual sites in exactly \(L\) arbitrarily close radial levels
(any positive-width annulus). The source and all sites are
rational. Rational input \(\tau\) is convenient for bit-exact
controls; the analytic construction is valid for real fixed
\(\tau\) as well.

## 1. Upper bound unchanged

For a candidate of radius \(r\) and target of radius \(R\),
with angular difference \(\theta\), the new rule is
\[
       2rR\cos\theta > r^2+(1-\tau^2)R^2 ,
\qquad
       \cos\theta > \frac{r/R+(1-\tau^2)R/r}{2}.
\]
Thus every nonempty candidate-angle interval on a fixed
radius layer still has length strictly less than \(\pi\)
(the cosine threshold is always positive). On the same
radius level its half-angle is
\[
                  A_\tau(0)=\arccos(1-\tau^2/2)
                      \in(0,\pi/3].
\]
Let \(W_r\) be total primal mass on any fixed radius level,
\(W\) total optimum and \(\delta=W-1\). If \(W_r>2\delta\),
every pair of target rows has a common positive-support
candidate on that layer. In particular every pair of actual
sites on this layer has shorter angular distance
\(<2A_\tau(0)\le2\pi/3\), so the layer lies in one short arc,
as proved in the preceding theorem. Every other target's
coverer arc intersects this short containing arc in a single
linear interval (their combined angular lengths are less
than \(2\pi\)). The pairwise-common weighted support condition
therefore implies a common candidate by linear interval
Helly. This contradicts \(K\ge2\). Hence \(W_r\le2\delta\)
on every level, and summing gives \(W\ge2L/(2L-1)\).

## 2. Real and rational equality family for every tau

Write \(x=\log r\), \(y=\log R\), and define
\[
 \begin{split}
 g_\tau(s)&=\frac{e^s+(1-\tau^2)e^{-s}}2,\\
 A_\tau(s)&=\arccos g_\tau(s).
 \end{split}
\]
The function is defined in a neighborhood of zero because
\(0<g_\tau(0)=1-\tau^2/2<1\). On a sufficiently small
neighborhood with \(0<g_\tau(s)<1\), we have
\(g_\tau''=g_\tau>0\) and
\[
 A_\tau''(s)=
 -\frac{g_\tau''(s)}{\sqrt{1-g_\tau(s)^2}}
 -\frac{g_\tau(s)(g_\tau'(s))^2}
            {(1-g_\tau(s)^2)^{3/2}}<0.
\]
Strict concavity, not a globally monotone derivative sign,
is the key ingredient.

Choose distinct symmetric log-radii \(x_i\) very close to zero
(\(x_1=0\) if \(L=1\)), and set
\[
 a_\tau(x)= A_\tau(0)/10+
           \tfrac12(A_\tau(2x)-A_\tau(0)).
\]
Shrink the log-radius interval so every \(a_\tau(x)\) lies
in \([.09A_\tau(0),.11A_\tau(0)]\), and all relevant
cross-radius half-angles \(A_\tau(x-y)\) lie in
\([.98A_\tau(0),1.02A_\tau(0)]\).
This is possible by continuity for each fixed \(\tau>0\).

At level \(x\), put two support sites at angles
\(\pm a_\tau(x)\). Their mutual angle separations are at most
\(.22A_\tau(0)\), so all \(2L\) supports cover each other.
At target level \(y\), the lower angular endpoint of cover by
the plus support of log-radius \(x\) is
\[
 b_y(x)=a_\tau(x)-A_\tau(x-y).
\]
Now
\(b_y'(x)=A_\tau'(2x)-A_\tau'(x-y)\); since \(A_\tau'\)
is strictly decreasing this is positive for \(x<-y\) and
negative for \(x>-y\). Thus it has a strict unique maximum
at the sampled log-radius \(x=-y\).
Minus-support lower endpoints are lower by \(2a_\tau(x)>0\).
Choose a negative witness angle strictly between the largest
and second-largest lower endpoints, then reflect to get
the positive witness. Both are below all upper endpoints
in the left-witness test and the signs are strict. As before,
the left witness misses exactly the unique plus support
of level \(-y\) and the right witness exactly the minus one.
Monotone angle order is unambiguous because all relevant
lower endpoints lie between \(-1.13A_\tau(0)\) and
\(-.87A_\tau(0)\), and all upper endpoints positive.

The two witnesses at a given level have shorter angular
separation between \(1.74A_\tau(0)\) and \(2.26A_\tau(0)\),
the latter at most \(2.26\pi/3<\pi\).
They strictly fail to cover one another under the same-level
threshold \(A_\tau(0)\). Therefore the identical finite
certificate applies: all 2L support rows see all supports;
every witness row sees exactly \(2L-1\), missing a different
support; every witness candidate misses its mirrored witness.
Primal mass \(1/(2L-1)\) per support, dual mass
\(1/(2L-1)\) per witness give exact
\(W=2L/(2L-1)\). Any two support candidates suffice; no
candidate is universal, so \(K=2\). The ratio is
\(2-1/L\), attained.

All required inequalities are strict. Approximate each
distinct real radius by a rational and each direction by
a rational unit direction, retaining one exact rational
radius for all its four sites. Sufficiently close
approximations retain all required signs and the arbitrary
positive annulus width. The same conclusion holds for
real \(\tau\); with rational \(\tau\) all required checks use
ordinary rational arithmetic.

## 3. Exact controls

The companion replay specializes the previous rational
reciprocal-radius construction to \(g_\tau\): the support
half-angle cosines and sines are obtained from certified
square-root bounds for \((1\pm g_\tau(2x))/2\), and witness
lower endpoints use the exact cosine \(g_\tau(x-y)\) and
a certified square root for its sine. A fixed rational
base rotation near the constant in \(a_\tau\) is used; all
required sign claims are independently recomputed on the
actual rational sites with the strict inequality
\(2u\cdot t>\|u\|^2+(1-\tau^2)\|t\|^2\).
The primal, dual and integer certificates are checked on
the full shared-site matrix. This control uses no
two-sided margin inference.

### Exact replay results

The fixed-point rational construction uses a base rotation
with stereographic parameter \(-\tau/5\), so its constant
angle is close to the analytic choice in §2; the same
unique-maximum derivative applies. The 75 banks test
\(\tau\in\{3/4,1/2,1/10,1/100,1/10000\}\),
\(L\in\{1,2,4,8,20\}\), and radial thickness scales
\(10^{-8},10^{-16},10^{-24}\). All geometry, square-root
enclosures and threshold comparisons are exact BigInt.
There are 2,100 sites, 525 reciprocal radius-level tests,
2,100 exact unit/radius norm checks, 15,600 certified root
enclosures, 525 unique witness-endpoint order checks, and
116,400 actual strict comparison signs, including 29,100
all-support cover signs, 1,050 unique witness missed signs
and 1,050 strict mirror failures. Every one of 2,100 actual
primal row and dual column certificate checks passes,
along with 14,025 literal two-support covers and 2,100
nonuniversal tests. Forty-five small banks use direct
exhaustive integer-cover enumeration (987,075 subsets),
always obtaining two. The \(L=20,\tau=1/10000\),
thickness \(10^{-24}\) bank still gives exact gap \(39/20\)
with 80 rational sites. No numerical angle threshold or
two-sided margin promise is used.
