# C7: pairwise inflection/root-sum consistency never obstructs a free DS3 sample word

## 1. Precise statement

Take any finite 2-sparse order-three Davenport--Schinzel word \(W\) on \(n\) effective labels (no alternating subsequence of length five on two labels). Rename labels \(0,\dots,n-1\) in order of first appearance. There is a single increasing rational sample-time schedule, and a single set of globally consistent, strictly increasing cubic leading coefficients \(A_i\) and quadratic coefficients \(B_i\), with this property:

For every distinct pair \(i<j\), considered **independently**, there exists a real cubic difference \(f_{ij}\) with leading coefficient \(A_j-A_i\) and quadratic coefficient \(B_j-B_i\), having the required strict signs at every sample occupied by \(i\) or \(j\) in \(W\) (positive at \(j\), negative at \(i\)). In particular, when the pair projection is \(ijij\), all three real roots lie strictly in their prescribed disjoint sign-change intervals and their sum is exactly
\[
                   -\frac{B_j-B_i}{A_j-A_i}.
\]
All individual differences can have rational coefficients. We do not claim their remaining linear and constant coefficients are differences of one common cubic bank. The latter global compatibility is still the problem.

Thus an obstruction using only all pairwise cubic leading and quadratic coefficients, including every weighted-average identity among their inflection coordinates, and the possible three-root sums from ordinal sign-change intervals, cannot disprove free-time sampled realizability of any DS3 word. This is a negative statement about a natural proof technique, not a realizability claim. Exact whole-axis words impose additional tail and hidden-switch restrictions not considered here.

## 2. A simultaneous schedule and coefficient construction

Write the word length as \(\ell\), number its sample positions \(s=0,\ldots,\ell-1\), and take
\[
              t_s=8^s .
\]
For every label \(i\), let \(L_i\) be its last sample position and put \(z_i=t_{L_i}/2\). Set a small positive rational
\[
             \rho=\frac{1}{100\,8^\ell},\qquad w_i=\rho^i
                      \quad(0\le i<n-1).
\]
Choose \(A_0=B_0=0\) and the increments
\[
      A_{i+1}-A_i=w_i,\qquad
      B_{i+1}-B_i=-3w_i z_i .
\]
All leading differences for \(i<j\) are positive, and the inflection coordinate of the cubic difference with these leading terms must be
\[
     \tau_{ij}:=-\frac{B_j-B_i}{3(A_j-A_i)}
            =\frac{\sum_{k=i}^{j-1}w_k z_k}
                    {\sum_{k=i}^{j-1}w_k}.                  \tag{1}
\]
The geometric decay gives, uniformly for every pair,
\[
         |\tau_{ij}-z_i|
             \le \frac{8^\ell}{2}\frac{\rho}{1-\rho}
                      <\frac1{100}.                         \tag{2}
\]
In particular these coordinates satisfy every required secant-slope weighted-average identity by construction, with the same positive weights \(A_j-A_i\) on all triples.

## 3. Real roots and strict pair signs

Because first appearances are ordered, a compressed two-label projection must be one of \(ij,\ iji,\ ijij\).

### Four runs

For the projection \(ijij\), let the disjoint open sign-change root intervals be \((l_k,u_k)\), \(k=1,2,3\), where all endpoints are actual sample times. Specifically root 1 is between the last \(i\) of the first projected run and the first \(j\), root 2 is between the last \(j\) of the second projected run and the first later \(i\), and root 3 is between the last \(i\) and the first later \(j\). Therefore \(l_3=t_{L_i}=T\), both earlier lower endpoints are at most \(T/8\), and \(u_3\ge8T\). As \(T\ge1\), we have
\[
 \frac{l_1+l_2+l_3}{3}
       \le \frac{(1+2/8)T}{3}
       =\frac{5T}{12}
       <\frac{T}{2}-\frac1{100}
       <\tau_{ij},
\]
and
\[
 \tau_{ij}<\frac{T}{2}+\frac1{100}
               <\frac{u_1+u_2+u_3}{3}.
\]
Thus a common interpolation factor \(\theta\in(0,1)\) gives \(r_k=l_k+\theta(u_k-l_k)\) with \(\sum_k r_k=3\tau_{ij}\). Explicitly choose
\[
            \theta=\frac{3\tau_{ij}-\sum_k l_k}
                                     {\sum_k(u_k-l_k)} .
\]
All three roots are strictly in their respective intervals and strictly ordered, even when adjacent interval closures share a sample endpoint. The polynomial
\[
                      f_{ij}(t)=(A_j-A_i)\prod_{k=1}^3(t-r_k)
\]
has exactly the required leading and quadratic coefficients and every requisite strict pair sign.

### Three runs

For the projection \(iji\), the first two sign-change intervals are available. Let \(T=t_{L_i}\). The lower endpoints of both intervals precede the final \(i\), hence are at most \(T/8\). Take \(r_1,r_2\) strictly in their respective intervals sufficiently close to their lower endpoints so that \(r_1+r_2<T/3\) (the sum of the lower endpoints is at most \(T/4\)). Set \(r_3=3\tau_{ij}-r_1-r_2\). By (2),
\[
             r_3>\frac{3T}{2}-\frac{3}{100}-\frac{T}{3}
                            >T ,
\]
since \(T\ge1\). Thus the third root is strictly after the last \(i\) and indeed after every sample of this projected pair. The same cubic product realizes all three pair runs with the prescribed leading terms. It may have another switch outside the observed sample range, which is allowed in this statement.

### Two runs

For \(ij\), choose the unique real root \(r\) strictly within the one sign-change interval. Choose any rational \(a=(3\tau_{ij}-r)/2\), and the polynomial
\[
       f_{ij}(t)=(A_j-A_i)(t-r)\big((t-a)^2+1\big).
\]
It has the required coefficient of \(t^2\), one sign change and all strict sampled signs. This covers every pair.

## 4. Why a weaker purely ordinal slope-order contradiction is also impossible

For a four-run pair \(ijij\), the upper endpoint of its first root interval is exactly the global first appearance of \(j\). For any other four-run pair \(klkl\), the lower endpoint of its first root interval strictly precedes the global first appearance of \(l\). Suppose comparing the two sets of root interval endpoints alone proves
\[
      \text{mean of the first pair's roots}
           <\text{mean of the second pair's roots}
\]
for **every** strictly increasing choice of sample times, independent of relations between their roots. The sum of the first pair's three upper endpoints must then be at most the sum of the second pair's three lower endpoints for every strictly increasing list of sample coordinates; otherwise roots sufficiently close to those endpoints would reverse it. For two sorted triples of indices such an inequality for arbitrary increasing coordinates is equivalent to componentwise domination of the first triple by the second. One proof is to sum the nonnegative coordinatewise differences for sufficiency, and for necessity choose coordinates approximating a single step between a violated pair of order statistics.

In particular the first root upper endpoint precedes or equals the other first root lower endpoint. It follows that the first appearance of \(j\) strictly precedes that of \(l\), i.e. \(j<l\). All such forced ordinal inflection comparisons alone are therefore already simultaneously satisfied by another simple global choice \(A_i=R^i,\ B_i=-3iR^i\), for sufficiently large \(R>n\): then
\[
         \tau_{ij}=j+\frac{(j-i)R^i}{R^j-R^i}\in(j,j+1).
\]
No propagation of the actual positive secant-average identities can contradict these consistent numbers. The more substantial construction in §§2–3 additionally chooses a concrete universal exponential sample schedule and makes every pair's individual root intervals compatible, not just these ordinal comparisons.

The unresolved issue is the compatibility of the two remaining difference coefficients across pairs, or stronger root-spacing geometry using the joint higher elementary symmetric functions. This result does not make an impossible fixed-time sample word feasible at its original specified times.

The companion native replay constructs many different DS3 words and verifies these coefficient and pair-root formulas exactly with rational arithmetic. It does not mistakenly assemble the independently chosen pair differences as one actual common cubic bank.
