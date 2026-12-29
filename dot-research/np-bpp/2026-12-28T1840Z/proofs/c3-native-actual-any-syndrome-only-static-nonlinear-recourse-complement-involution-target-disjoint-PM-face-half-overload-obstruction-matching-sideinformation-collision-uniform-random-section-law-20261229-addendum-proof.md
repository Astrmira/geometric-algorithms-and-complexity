# The complement-cut obstruction applies even to arbitrary nonlinear syndrome-only responses

**Date:** 2026-12-29. **Scope:** an exact consequence of the preceding high-girth YES complement-cut theorem. It excludes a particular response-law restriction, not all nonlinear recourse, all matching input distributions, or all algorithms.

Let \(T\) be an actual exact physical target in a supplied-three-dual-cover inventory of \(N=3W\) materials. Write \(B_T\) for the minimum uncut-edge count in its actual complement graph (one vertex for each material outside \(T\), one edge for each original row joining that row's two nonselected materials). Let \(C=\ker A_{LR}\), \(H=A_U(C)\), and \(s(M)=1+A_U1_M\in H\) for any L/R perfect matching.

## 1. No linearity assumption on the syndrome-only correction

Consider **any** static correction function

\[
 c:H\longrightarrow C,\qquad A_Uc(s)=s,
 \qquad y(M)=1_M+c(s(M)).
\]

The function \(c\) can be an arbitrary nonlinear table, piecewise linear selection of different right inverses, a minimum-norm choice, or other computed map; it need not be linear or satisfy \(c(0)=0\). The corrected binary word is physically odd by the displayed constraints. The crucial assumption is only that the chosen correction depends on the original syndrome \(s\), not on additional information distinguishing matching inputs of the same syndrome.

Let \(\mathcal M_T\) be the nonempty domain of L/R perfect matchings disjoint from \(T\). The L/R complement of \(T\) is 2-regular bipartite; such matchings are exactly the choices of alternate factors on its even cycle components. There is a fixed-point-free involution on this entire matching face,

\[
 M\longmapsto \overline M,\qquad
 1_{\overline M}=\boldsymbol1+T+1_M .
\]

Together \(T,M,\overline M\) partition all actual material IDs. In particular their three syndrome vectors XOR to zero, since \(A_U\boldsymbol1=\boldsymbol1\), and the target syndrome is zero. Hence \(s(M)=s(\overline M)\). A syndrome-only response must use exactly the same correction for these two inputs, even if selected in some nonlinear manner. Their corrected XOR therefore satisfies

\[
 y(M)+y(\overline M)
   =1_M+1_{\overline M}
   =\boldsymbol1+T .
\tag{1}
\]

This identity requires neither \(c(0)=0\) nor an affine response. If \(c(0)=0\), actual original targets are fixed as in the previous unconditional section theorem, but that property is unnecessary for the obstruction.

Let \(a(M)\) be the number of count-three L rows of the corrected physically odd word \(y(M)\). Restrict its bits to the nonselected materials to make a two-coloring of the actual complement graph. By (1), the two corrected words have complementary nonselected bits and identical bits on the target-selected materials. Their odd row parities imply that a residual edge is uncut if and only if its row's target material has common bit one; each target material is in precisely three actual rows. On the L shore, exactly one of the two words has count three precisely for each such target material. Thus identically, as in the affine proof,

\[
 B_T\le 3\,|T\cap y(M)|=
 3\bigl(a(M)+a(\overline M)\bigr).
\tag{2}
\]

Consequently every involution pair has at least one input with \(a\ge B_T/6\). Because the pairs partition \(\mathcal M_T\), **at least half of this entire target-disjoint matching face** has overload at least \(B_T/6\), and its uniform-face average overload is also at least \(B_T/6\).

The preceding random-pairing and same-color repair theorem gives a genuine connected logarithmic-Berge-girth YES family with a designated exact target and \(B_T\ge\epsilon W/2\), \(\epsilon=1/1000\). On that family the same quantitative overload threshold \(N/36000\) holds for **all** syndrome-only correction functions, irrespective of their computational cost, and on at least half of the designated target-disjoint matching face. This is not a statement about the fraction of the entire L/R matching domain (the face may be a small subset). Nor does it lower-bound the defect of every legal word or of optimal trims; \(T\) is itself exact.

### Randomized syndrome-only laws

If a response uses fresh random choices with a distribution depending only on \(s\), the same marginal bounds hold. Couple the random corrections of \(M,\overline M\) by using the same sample from their common correction distribution; each sample obeys (1)–(2). The expected sum of their overloads is at least \(B_T/3\), and the sum of their probabilities of overload at least \(B_T/6\) is at least one. This conclusion only depends on the marginals, so it is valid even if an implementation samples independent corrections for the two inputs. Thus under the uniform target-disjoint face and any valid randomized syndrome-only response, average overload is at least \(B_T/6\) and the probability of reaching that threshold is at least one half.

## 2. What matching-dependent information must break, and what it need not break

Suppose a response additionally accesses a matching readout \(q(M)\) and chooses its correction from \((s(M),q(M))\). Whenever \(q(M)=q(\overline M)\), the foregoing pair argument is unchanged. In particular, for a fixed affine binary sketch \(q(M)=Q1_M+b\),

\[
 q(M)+q(\overline M)=Q(\boldsymbol1+T).
\]

A necessary condition for avoiding all such pair collisions on a target with \(B_T>0\) is \(Q(\boldsymbol1+T)\ne0\). This criterion can be read as a statement about which actual material information is retained beyond the syndrome. Activation gates, whose values depend on the full matching, are one way responses may avoid the collision.

There is **no** large universal lower bound on the number of linear side bits from this argument. Two material bits at any single original row suffice to distinguish every complementary pair for every possible exact target: the vector \(1+T\) contains exactly two ones at that row, so among the two fixed material coordinates at least one is one. Hence a two-bit anchor readout always separates this particular involution. It need not make the residual correction favorable, consistent, or solvable. It only shows why a lower bound on syndrome-only responses cannot be extended indiscriminately to matching-dependent methods.

## 3. Blind uniform random affine sections do not improve the raw odd density

There is a separate exact distribution identity that helps distinguish structured section acquisition from random selection. Let \(K=\ker A\) be the full physical binary kernel. Fix any one gain right inverse \(J_0:H\to C\). All binary linear gain sections are exactly

\[
 J=J_0+L,\qquad L\in\operatorname{Hom}_{\mathbb F_2}(H,K).
\]

For a fixed nonzero syndrome \(s\), the evaluation map \(L\mapsto L(s)\) is surjective onto \(K\) (complete \(s\) to an input basis). Consequently if \(J\) is uniform on this affine space of sections and \(M\) is a fixed matching with nonzero syndrome, then \(1_M+J(s(M))\) is exactly uniform on the full physical odd affine chart: its base corrected word is physically odd, and the independent additive term \(L(s)\) is uniform on \(K\).

For any matching seed distribution independent of that uniformly sampled section, write \(p_0=\Pr(s(M)=0)\), and let \(\theta\) be the density of actual exact physical targets in the full odd affine chart. A matching with \(s=0\) is already exact and fixed by a linear section. Therefore the unconditional exact-target probability is precisely

\[
 p_0+(1-p_0)\theta .
\]

Blind uniform selection of an affine section gives the same raw-odd target density for every nonzero-syndrome input, not an automatic gain from the matching-domain geometry. The identity does not rule out better nonuniform section distributions, selecting sections correlated with the matching, or structured/learned deterministic sections. It is compatible with the preceding strict full-domain high-girth YES carrier (a special nonuniform section there was mechanically acquired).

## 4. Scope and related exact control

The preceding complement proof and its independent replay enumerated all linear sections on the 56 actual cube controls, with 6,528 direct factorization/section identity checks, and separately constructed a connected physical \(N=3072\) YES configuration with 101 explicit edge-disjoint odd cycles in the target complement. For any fixed nonzero syndrome, arbitrary syndrome-only corrections at that one syndrome are realizable as the corresponding column image of some linear section (extend the correction from the given syndrome to a gain basis), so those finite pair checks are also literal controls of all possible local correction choices at the nonzero complementary-pair syndromes. The algebra above proves the broader static nonlinear and randomized marginal assertions without needing to enumerate all large response maps.

The major remaining constructive question is whether matching-dependent information can be systematically acquired that controls these and other overload patterns on arbitrary legal instances. The stronger obstruction rules out one tempting restriction on such a construction, without implying any general NP algorithm lower bound.
