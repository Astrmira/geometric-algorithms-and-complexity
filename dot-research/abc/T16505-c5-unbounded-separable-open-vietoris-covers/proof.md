# Countable mass-good covers without boundedness: arbitrary separable Vietoris families

This is an extension of the preceding countable mass-good-cover theorem (see external ledger EXT024 and related entries), using the same good cover mechanism. It removes all metric boundedness, completeness, and dimension requirements from the finite-support result.

## Theorem

Let X be any separable metric space, and W any open cover of X. Let V(W) be the abstract Vietoris complex whose finite simplices lie in one member of W. Let F(W) consist of finite-support probabilities whose support lies in one member of W; give it either the weak topology or the W_p topology for any finite 1≤p<∞ (all finite measures have finite moments). Then the natural barycentric probability map |V(W)|→F(W) is a homotopy equivalence in either topology.

The same holds for the space T_cpt(W) of all Radon probabilities with *compact support* lying in one member of W, with weak or finite-p Wasserstein topology, and the natural maps |V(W)|→F(W)→T_cpt(W) are both equivalences. More generally the common proof applies to any downward-hereditary support family having a countable inner open palette that covers each admitted support, as in the earlier theorem. No claim for arbitrary noncompact supports of arbitrary covers is made.

In particular, in any proper separable metric space (possibly unbounded), the strict ordinary p∞ VR/Čech support thickenings of all Radon probabilities have the same homotopy type as their abstract complexes and finite-support thickenings, because each admitted support is closed bounded, hence compact, and the strict distance margin gives the necessary inner palette. For these uniformly bounded-diameter support spaces the weak and finite-p Wasserstein topologies in fact coincide, but the theorem does not require that identification.

## Proof

Take a countable basis of open balls in X. Consider the countable palette of all finite unions W_i of basis balls whose closure in X is contained in some actual member W of the given open cover. Every finite or compact subset S of a member W is contained in one such union: at each s∈S choose sufficiently small basis ball containing s with closure inside W, and take a finite subcover, possible for finite or compact S. The closure of the union is a finite union of closures. Thus every admitted support lies in some W_i and each closure W_i is safe. For arbitrary totally bounded incomplete strict VR/Čech supports, the positive metric margin supplies the same finite union via the earlier argument.

Choose ε_i>0 with ∑ε_i<1. In either topology the sets
  V_i={μ: μ(W_i)>1−ε_i}
form an open cover of the admitted probability space. Indeed mass in an open set is weak lower semicontinuous; convergence in W_p implies weak convergence. For each finite I, V_I nonempty iff W_I=∩_{i∈I}W_i nonempty by the union bound and Dirac converse.

For nonempty W_I use the bounded continuous cutoff ψ=min(1,dist(x,X\W_I)), or ψ=1 if W_I=X. Define
  R_I(μ)=ψ μ/∫ψdμ.
The denominator is positive because μ(W_I)>0. This measure remains Radon, has finite p-moment whenever μ does because of bounded density, and is weakly continuous. It has mass one in W_I and support within supp μ∩closure W_I. Hence the two-stage straight homotopy μ→R_I(μ)→δ_x for fixed x∈W_I stays admissible (first stage support within original support, second stage in safe closure W_I), and preserves all V_i constraints because they are affine inequalities in the measure. Finite supports and compact supports are preserved on their respective domains.

For clarity, this reweighting is continuous in W_p as well, with no diameter bound. If μ_n→μ in W_p, then weak convergence and uniform integrability of d(x,x0)^p under μ_n follow from the standard Wasserstein moment criterion (or near-optimal transport couplings and the triangle inequality). To see the latter directly, a near-optimal coupling (x_n,x) has E d(x_n,x)^p→0, so
  d(x_n,x0)^p ≤ 2^{p−1}[d(x_n,x)^p+d(x,x0)^p].
On far tails, the first expectation is uniformly small for sufficiently large n; the second is uniformly integrable because x has fixed law and the tail-event probability is controlled by Markov, together with any finite number of initial n. This yields uniform integrability. The positive denominators ∫ψdμ_n converge to ∫ψdμ, so the bounded normalized density multipliers remain uniformly bounded. The new measures thus inherit uniform p-moment integrability and converge weakly by testing bounded continuous functions fψ. The same Wasserstein moment characterization then implies R_I(μ_n)→R_I(μ) in W_p. Mixtures and their homotopies are jointly W_p-continuous by the usual mixed-coupling bounds. This argument works for Radon measures on separable incomplete metric X as well (one may embed isometrically into its completion for the moment criterion, noting the original measures are carried by X and transports are the same).

Weak topology on Radon probabilities of separable metric X is metrizable (use bounded Lipschitz / W_1 for a bounded equivalent metric), and W_p is metric by definition. Thus both covers are numerable. Their intersections are contractible by the same formula. The common nerves coincide for finite and compact support, and partition-of-unity nerve maps can be chosen on the larger domain then restricted, giving the actual inclusion as a homotopy equivalence. The abstract Vietoris complex is covered by the full subcomplexes on W_i with the same nerve, and the explicit barycentric carrier proof in the preceding packet gives the actual natural barycentric map as a homotopy equivalence.

This proves all claims. On a proper metric space the strict VR/Čech admissible supports are compact (closed bounded), so the last transfer follows.

## Prior scope

Adams, Karassev, Virk, *Vietoris thickenings and complexes of manifolds are homotopy equivalent*, arXiv:2512.23108, Theorem3.1, establishes natural equivalence for finite-dimensional Polish X and uniformly bounded open covers, using finite-support metric thickenings. The present argument covers arbitrary separable metric X and open covers, with no finite-dimensional, complete, or uniformly bounded requirement, and also compact-support Radon variant. This is an extension of scope, not a claim of priority or exhaustive literature review. It is a useful general companion to the totally bounded strict ∞ Q1/Q2 closure.
