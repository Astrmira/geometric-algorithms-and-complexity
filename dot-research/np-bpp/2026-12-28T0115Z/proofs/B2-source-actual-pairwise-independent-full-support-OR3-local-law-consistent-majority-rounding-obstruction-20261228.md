# Full-support pairwise-independent OR3 local laws force a global two-true assignment
## Exact scope

This concise lemma concerns actual signed proper ternary source rows (three distinct Boolean root variables per row), not an arbitrary clause pseudoexpectation. Let each root v have one common marginal p_v, shared across all its real row occurrences; a positive literal then has true marginal p_v and a negative literal 1−p_v. Suppose each actual row has its own probability law on its three literal truth bits L_1,L_2,L_3, supported on actual satisfying patterns (not 000), with pairwise-independent bits, matching these literal marginals. No global joint law is assumed.

The prior actual native OR3 parity-even scalar/joint pseudomoment construction uses exactly the marginal-half boundary of this class: row root truth patterns 111,100,010,001 each have probability 1/4, followed by uniform actual true-literal selection. That law is pairwise independent but lacks all doubletrue patterns.

## 1. Exact local identity

Write p_i=E L_i and t=P(111). Pair independence gives P(L_i=L_j=1)=p_i p_j. Inclusion–exclusion and P(000)=0 imply

    t = 1 − (p_1+p_2+p_3) + (p_1 p_2+p_1 p_3+p_2 p_3).

Therefore the probability of the actual singleton-false pattern (L_i,L_j,L_k)=(0,1,1) is

    p_j p_k − t
    = (1−p_i)(p_j+p_k−1).

This is an exact nonnegative quantity. In particular, if each of the three singleton-false patterns has strictly positive probability, then every pair of literal marginals has sum strictly larger than one. Full support on all seven satisfying patterns is sufficient, but not necessary, for that premise.

## 2. Consistent deterministic rounding

Choose one Boolean root value per actual v: set it to one for p_v>1/2, zero for p_v<1/2, and choose ties arbitrarily but consistently across every occurrence. For positive and negative literal truth values alike, a false rounded literal necessarily has p_i≤1/2. Hence two false rounded literals in any row would have pairwise marginal sum ≤1, contradicting the strict inequalities above. All actual rows therefore have at least TWO true literals.

Consequences: an unsatisfiable signed OR3 source cannot admit a full-support pairwise-independent row-law family with consistent root marginals. Even a SAT source without a two-true-per-row global assignment cannot admit one. This is stronger than merely extracting a one-true satisfying assignment. No graph girth, sign balance, occurrence cap, independence across rows, or algorithmic complexity assumption is used. With nonstrict support or nonstrict pair-sum conditions, ties need not be roundable; the marginal-half parity law explicitly demonstrates why the strict assumption matters.

## 3. Relation to local perturbation

This does NOT forbid a short-region perturbation that destroys pair independence in selected rows while preserving each root's one-dimensional marginal. In fact, the symmetric full-support law assigning probability 5/24 to each soletrue truth pattern, 1/12 to each doubletrue pattern and 1/8 to 111 has all marginals 1/2 and pair joint probability 5/24<1/4. A tiny mixture with the parity-even law preserves each one-root marginal, gains support on every satisfying pattern, and changes pair correlations only in those selected rows. On an actual incidence forest the two row-law types can be glued by their common one-root marginals. A separate proof is required to extend such local moments consistently to a global positive semidefinite second-moment functional.

This lemma is an elementary probability/rounding obstruction, not a general SAT lower bound. It explains why simply imposing global pairwise independence and demanding full support cannot establish the stronger local-menu invariant on the fixed-gap NO sources.
