# Synthesizing an affine parity retraction by virtual row anchors on the actual matching domain

**Date:** 2026-12-29. **Scope:** a conditional randomized polynomial construction for supplied-three-dual-cover inventories and specified affine row readouts. It uses the complete degree-two evaluation span of the actual LR perfect matching domain, rather than the corresponding full binary cube. No universal favorable prescribed readout bank, or universal near-defect guarantee, is claimed. The strict actual cube shows why virtual affine readouts are more powerful than fixing one unchanged material in each protected L row.

## 1. Formulation

Let the cubic bipartite L/R graph of the actual three-cover inventory have \(N=3W\) material IDs, one per edge, and U row incidence \(A_U\). Put

\[
 C=\ker_{\mathbb F_2} A_{LR},\qquad H=A_U(C),\qquad s(x)=1+A_Ux .
\]

Every L/R perfect matching \(x\) has \(s(x)\in H\), since the all-one material word is L/R odd, and \(A_U1=1\). Compute a basis \(d_i\) of \(H\) and linear coordinate forms \(\alpha_i\) on \(H\) (extend to the ambient binary syndrome space by Gaussian basis completion). A gain section \(J:H\to C\) with \(A_UJ=\operatorname{id}_H\) gives the affine binary parity retraction

\[
 y(x)=x+J(s(x)).
\]

It has every original physical row odd, fixes every original physically odd word and hence every exact target, and fixes the all-one word. Every gain section can be represented by unknown material columns \(J_i=J(d_i)\in\mathbb F_2^N\), constrained by the explicit linear equations

\[
 A_{LR}J_i=0,\qquad A_UJ_i=d_i .
\tag{1}
\]

In particular \(y_e(x)=x_e+\sum_i (J_i)_e\alpha_i(s(x))\) is a binary affine form of the original material bits \(x\), with coefficients linear in the unknown entries of \(J\). We do not require that a gain section be a disjoint-cycle bank.

Choose a protected set of actual L row IDs \(L_0\). For each \(v\in L_0\), choose one of its actual material IDs \(e_v\) and prescribe a fixed binary affine function \(g_v(x)\) of the original matching material bits. It may differ from the original material readout \(x_{e_v}\). Choose also a second distinct material \(f_v\) of that row. Require

\[
 y_{e_v}(x)=g_v(x),\qquad g_v(x)y_{f_v}(x)=0
 \quad\text{for every LR perfect matching }x .
\tag{2}
\]

The first identity is affine in the unknown section entries, and the second is still **linear in the unknown section entries**, because \(g_v\) is prescribed. They are identities on the actual matching support, not all binary words. These two conditions exactly suffice to make the protected row's corrected count one: the section makes the row odd, so its only possible failure is \(111\), equivalently the first two corrected bits are both one. The product test excludes it. Conversely, an exact corrected row satisfying the prescribed first identity satisfies the product test.

Thus once we have a complete linear representation of all affine and quadratic evaluation identities on the matching domain, the synthesis of a section consistent with these protected readouts is a **linear system**.

## 2. Mechanical degree-two identity oracle in characteristic two

Let \(\Phi_2(x)\) list the constant, all actual single material bits and all squarefree material pairs, of dimension \(B=1+N+\binom N2\). Write \(E_2=\operatorname{span}_{\mathbb F_2}\{\Phi_2(x):x\text{ LR PM}\}\). A degree-at-most-two binary polynomial vanishes on the entire actual matching domain exactly when its coefficient vector annihilates \(E_2\). Squares reduce as \(x_e^2=x_e\) on binary inputs.

We can acquire this span probabilistically in polynomial time without enumerating matchings. Over an extension field \(\mathbb K=\mathbb F_{2^t}\) with cardinality at least \(2W\) (choose the smallest such power of two, and construct an irreducible polynomial by the elementary finite-field irreducibility test and finite search of polynomially many possibilities), consider the vector polynomial

\[
 V(X)=\sum_{M \text{ LR PM}}\left(\prod_{e\in M}X_e\right)\Phi_2(1_M).
\tag{3}
\]

Each scalar component is an ordinary determinant with its specified actual zero, one or two material edges forced, by removing competing edges at their endpoints. If the forced set conflicts, that component is zero. In characteristic two the determinant sign is one; no cancellation merges different matching **material monomials**, since the \(X_e\) are independent indeterminates for distinct physical material IDs, including actual parallel edges. This is a polynomial identity, not an assertion about a determinant specialized to all edge weights one.

Consequently the coefficient vectors of (3) are exactly the matching vectors whose binary span is \(E_2\). At a sampled point \(X\in\mathbb K^N\), expand the vector evaluation in a fixed binary basis of the extension field. Each coordinate slice is a vector of \(E_2\): it is the corresponding coefficient of a linear combination of the true binary vectors. Maintain the binary span of all sampled slices. If it is currently a proper subspace of \(E_2\), some binary functional vanishes on it but not on the true coefficient span, so its scalar polynomial applied to (3) is nonzero. Total degree is \(W\). Independent uniform sampling in \(\mathbb K\) gives a nonzero value with probability at least \(1-W/|\mathbb K|\ge1/2\); at least one binary coordinate slice then increases the acquired span.

As in the earlier nonlinear recourse coefficient-span learner, \(B\) blocks of \(O(\log(B/\epsilon))\) rounds each suffice to acquire the complete span with probability \(1-\epsilon\), by the conditional dimension-increase bound and a union bound. Each round has \(B\) determinants over a field of polynomial size, and binary elimination of polynomial dimensions. Thus this is randomized polynomial acquisition. No approximate rational parity evaluation or transfer to the wrong characteristic is involved.

## 3. Linear section synthesis and verified physical pay

Use the acquired basis of \(E_2\). For each protected row, expand the two expressions in (2) as binary degree-two polynomials in \(x\), with their coefficients linear affine in the section entries. This can be performed explicitly using the squarefree monomial basis: multiply the fixed \(g_v\) by the affine coefficient functions \(\alpha_i(s(x))\), and reduce repeated material bits. Test the coefficient vector's dot product against every acquired basis vector, giving one linear equation per basis vector. Together with (1), this is an ordinary finite binary linear system in at most \(N\dim H\) unknown bits. With the complete span, consistency is exactly equivalent to existence of a gain section satisfying the prescribed protected identities over the whole matching domain.

If a section is found, then with the high-probability complete span it corrects every protected L row for every matching. If \(P=W-|L_0|\), any corrected word has at most \(P\) count-three L rows. Its total weight is \(W+2a\), where \(a\le P\) is that overload count. The prior exact recourse trim deletes two selected materials from each overloaded L row (disjoint across L rows), yielding an actual legal weight-\(W\) word and

\[
 D\le 4a\le4P.
\]

This bound includes all original physical row parities and uses the fact that the gain section corrected U parity as well. In particular \(P=0\) gives a full-domain exact retraction. For a fixed-gap promise with \(\delta N>4P\), a verified legal output of this construction excludes NO.

In implementation, compute an ordinary L/R perfect matching, apply the section, and verify all original row parities/counts, legal weight and claimed defect after trim. If span acquisition happened to underestimate the true span, an invalid universal section can pass its reduced linear system, but the actual returned legal word is still verified; a failed word is rejected. Hence no false verified output is accepted. Inconsistency of the reduced linear constraints already rules out a solution to the complete constraints for the supplied readouts; it says nothing about other virtual anchors or other retractions. Without favorable supplied readouts this is not a general algorithm. If one wants a universal-domain section certificate rather than a single physical output, the randomized complete-span event has the stated failure probability; no deterministic full-support certificate is silently assumed.

## 4. Strict small actual virtual-readout control

Use the physical cube with L vertices \(l=0,\ldots,3\), edges \(e=3l+c\) for \(c=0,1,2\), R endpoint \(l+c+1\bmod4\), and U triples

\[
 (0,3,6),\ (1,4,9),\ (2,7,10),\ (5,8,11).
\]

Among its nine L/R matchings the exact physical target masks are \(891,462,30c\) in hexadecimal. Its raw binary nullity is two, kernel basis \(76e,b9d\), and the two material coordinates \(x_0,x_1\) at L row 0 distinguish all four raw odd words. The matching-compatible anchor profiles are \(10,01,00\), corresponding to these three targets.

For each L row prescribe the output of its first actual material (\(3l\)), by the virtual affine readouts

\[
 (g_0,g_1,g_2,g_3)=
 (x_0,\ 1+x_0+x_1,\ x_1,\ 1+x_0+x_1).
\]

These are the affine raw-odd chart values of the selected materials determined by the two anchors; no columns of the gain section are supplied to the linear solver. Three of the four prescribed functions differ from the corresponding unchanged material on at least one original matching. Using the acquired degree-two span, the linear system finds gain-section material columns \(770,d58,ad8\) (in its mechanically ordered gain basis). Every one of the nine original L/R matchings retracts to an actual exact physical target; all four L rows are protected, and actual defect zero was checked directly.

For comparison, exhaust all \(3^4=81\) sets consisting of one literal unchanged material per L row. For any such set the allowed ordinary cycle space avoiding it has U gain rank at most two, whereas the full gain rank is three. None can support a full unconditional gain section preserving those material bits. This is a strict actual virtual-over-literal distinction, not a claim of universal availability of virtual prescriptions.

The replay fixes the same formulas for all 56 proper U partitions of the cube, and one earlier connected \(N=24\) hard-pair control (with the formula repeated separately per strip). Each bank is tested with all L rows protected, only the first two L rows of each strip protected, and none protected; no alternative readouts are selected after seeing outcomes. Using exact GF(16) arithmetic and fixed reproducible sample points, it compares the acquired binary feature span with independent literal matching support. There are 57 exact support-span checks, 60,312 vector-coordinate/determinant evaluations, 696 sample rounds and 171 linear synthesis configurations (63 consistent, 108 inconsistent). Every consistent configuration independently checks its actual right inverse, every protected identity on every actual matching, true-target preservation, physical parity and the legal trim. There are 603 such actual matching checks. Only 2 of 56 cubes pass the full prescribed virtual bank and 4 pass the two-protected-row bank; both corresponding hard-pair prescribed configurations are inconsistent. The unprotected gain section is always available. This is an honest measured sufficient condition, not a general random favorable anchor phenomenon.

## 5. High-girth boundary for literal unchanged anchors

A prescribed literal anchor \(g_v=x_{e_v}\) on every protected L row is much more restrictive. For such an anchor, \(J_{e_v}(s(x))=0\) on every actual LR matching. These matching syndromes span the entire gain space \(H\). To recall the earlier exact-dual proof: contract any reference matching of the cubic bipartite graph and direct other edges left-to-right. The resulting digraph is balanced with two incoming and two outgoing arcs per vertex. Every weak component is strongly connected (a source component of a nontrivial condensation would have outgoing but no incoming arcs, contradicting degree balance). Directed simple cycles correspond to alternating matching flips. Any functional vanishing on all directed cycles vanishes on directed closed walks and is therefore a vertex-potential difference, by directed root paths and return paths. Their binary span is the full contracted ordinary cycle space, and the reference-edge bits lift it uniquely back to the original LR cycle space via equal incoming/outgoing parity. Thus differences of actual matching vectors span \(C\), and taking U gains proves the stated syndrome span.

Consequently every such literal material anchor has \(J_{e_v}\) identically zero on \(H\), not merely on a sampled finite profile. A section fixing them all must lie in the ordinary cycle space of the graph with every anchored material removed. Let \(P\) be the number of L rows with no literal anchor and let \(g\) be the original Berge girth. Delete degree-zero and degree-one vertices from this remaining graph until its two-core; these deletions do not change its cycle rank. Every surviving protected L vertex has degree two, and at most \(P\) L vertices can have degree three. Let their degree-two and degree-three counts be \(\ell_2,\ell_3\). The surviving R vertices are at least \((2\ell_2+3\ell_3)/3\), since their degrees are at most three. If the core has \(c'\) components, its ordinary cycle rank is bounded by

\[
 \beta \le (1/3)\ell_2+\ell_3+c'
         \le W/3+2P/3+c'
         \le W/3+2P/3+2W/g .
\]

The last step holds because every nonempty core component contains an ordinary cycle of length at least the original Berge girth, and there are at most \(2W\) vertices. A full gain section in this subspace requires \(\beta\ge\dim H\).

The earlier independently proven high-girth NAV binary peeling bound gives \(d_2=\dim\ker A\le(5/32+o(1))N\) for every such large-girth physical inventory; the companion congestion addendum reproduces the cavity recurrence and explains the constant. The exact dual gain-rank identity \(\dim H=W-d_2+c\) then gives \(\dim H\ge(17/32-o(1))W\). Combining with the core bound yields

\[
 \boxed{P\ge(19/64-o(1))W.}
\]

Thus on the high-girth supplied-dual family no full-gain unconditional affine section can fix one literal material in almost every L row. The virtual affine identities in Sections 1–3 escape this particular support-rank obstruction, though we have not proved favorable such identities exist on arbitrary high-girth inputs. This is a limitation of literal anchor preserving affine recourse, not a time lower bound or a restriction on all legal witnesses.

**Credit:** earlier C3/B4 exact matching coefficient-span/Pfaffian PIT and nonlinear recourse features; earlier C7/NAV full dual gain-span and binary high-girth peeling theorem. The new part is the degree-two matching-domain linear synthesis with prescribed virtual affine output anchors and its strict literal-anchor boundary.
