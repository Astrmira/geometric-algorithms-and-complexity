# Exact two-bit normal form and maximal-cup+cap blocker constraints

## Statement

Every actual finite GP no-four-cap legal stock of nonnegative integer budget D and positive integral fees admits a legal regular part normal form, with no decrease in total weight and **the actual backward state table A, lambda, e unchanged**:

    E_i=e_i+epsilon_E(i),  S_i=lambda_i-epsilon_S(i),
    t_i=d_i+epsilon_E(i)+epsilon_S(i), d_i=e_i-lambda_i,
    epsilon_E,epsilon_S in {0,1}   (regular lambda_i<D).

For tail vertices E-e is also 0 or 1; every nonfinal tail vertex has S=D-v (so its epsilon_S=lambda-D+v>=1), and final S=min(D,E-1), with E=e=lambda for final. The transformations are legal fixed-E fee reduction followed by legal E reduction at fixed S. This is an exact reduction of all arbitrary fees to two bits per regular point plus the realized geometry and states, not a bounded-fee theorem: offsets d themselves remain unbounded.

Further, the pair constraints on these labels have an exact binary blocker graph description. For i<j draw a blocker edge from S-bit of i to E-bit of j iff

    C_ij=2 and U_ij=e_j-lambda_i.

Then pair legal margins are equivalent to epsilon_S(i)+epsilon_E(j)>=1 on precisely these edges (no restrictions on nonedges). For regular vertices additionally d=0 forces epsilon_E+epsilon_S>=1 (positive fee), and λ=D-1 with v=2 forces epsilon_S=1 (individual outgoing cap). The other individual rank constraints are automatic. For tail vertices nonfinal S fixed as above, tail final E fixed as above, and all outgoing tail blockers already covered by epsilon_S>=1.

## 1. Rank envelope using actual cup paths

For every actual edge i<j, A_ij>=lambda_i+1 from the backward min recurrence. For a real cup turn i,j,k (not inferred from equality of A and lambda), A_jk>=A_ij+1 because in A_ij recurrence its successor-turn cost is zero. Thus along any actual cup path i=i0<...<iL=j, the last incoming A>=lambda_i+L, and <=e_j. Consequently

    U_ij <= e_j-lambda_i <= E_j-lambda_i,
    u_j = max incoming U <= e_j (all lambda>=0).

This proof uses actual strict slope cups and does not use any shorthand about incoming zero anchors. Actual C_ij is 1 or 2 for i<j by no-four-cap; actual outgoing v_i<=2.

## 2. Legal fixed-E fee reduction preserves every state

All backward min recurrences use E as truncation and nonnegative t at actual cap-turn terms. Decreasing t with E fixed makes A,lambda,e monotonically nonincreasing by reverse-index induction. If new labels are legal, S'_i=E_i-t'_i<=lambda'_i<=old lambda_i, by the independently proved backward-score inequality. Thus t'_i>=E_i-old lambda_i. Recompute backward from the end, assuming all downstream A unchanged. Every cap candidate A_ij-1+t'_i>=old lambda_i+(E_i-old lambda_i)=E_i>=old A_hi; noncap candidates and truncation unchanged. So new A_hi>=old A_hi. Combining monotonicity gives equality; all lambda,e also unchanged. Fee positivity supplies t'>=1 in zero-fee edge conditions. This argument applies to simultaneous legal reductions on arbitrary vertices.

Now maximize each S_i independently, with E and D fixed, by

    S_i^*=min(E_i-1, D-v_i, min_{j>i}(E_j-U_ij-C_ij+1)).

The empty minimum is ignored. Every original S_i<=S_i^*. This is a legal simultaneous fee reduction to maximal S, since positive fee, cap bound and every pair legal margin are precisely these independent inequalities; E and incoming u unchanged. The actual states remain fixed by the lemma above.

For regular λ<D, all three upper-cap terms in this minimum are >=λ-1: E>=λ; D-v>=D-2>=λ-1; pair margin term >=E_j-(e_j-λ_i)-1>=λ_i-1. Thus S_i^*>=λ_i-1. Legal score inequality and state invariance also give S_i^*<=λ_i. This establishes regular epsilon_S exactly in {0,1}, including λ=0 (allowed S=-1 or0). No hidden nonnegativity assumption on S is used.

For tail nonfinal λ>=D and 1<=v<=2, D-v<=D-1<=λ-1. Consequently all other terms of the maximum S minimum are at least D-v and S^*=D-v. For final v=0, λ=E, S^*=min(D,E-1), as claimed. Original fee-one points cannot decrease further and are unchanged.

## 3. Legal fixed-S E reduction, preserving states

After maximizing S, lower E independently to

    E_i^*=max(e_i, u_i, S_i+1, max_{h<i}(S_h+U_hi+C_hi-1)).

All terms <= original E_i. With S fixed each pair margin depends on target E only, and each individual bound/positive fee maintained; F=D-S unchanged. Thus this is a legal simultaneous reduction of t=E-S along with E. Backward monotonicity again gives A',lambda',e'<=old. Recompute reverse from end, with downstream A unchanged: E_i' >= old e_i >= old A_hi; every cap candidate satisfies

    A_ij-1+t'_i >= old lambda_i + E'_i-S_i
                 >= e_i + old lambda_i-S_i >= old e_i >= old A_hi.

Noncap terms unchanged. Hence A' >= old A and equality by monotonicity. The state table remains fixed. Every S_i is still maximal: lowering E can only decrease the upper bounds in §2, but the same S is feasible, so those minima remain exactly attained at S.

Finally u_i<=e_i by §1, S_i+1<=lambda_i+1<=e_i+1, and any incoming pair bound S_h+U_hi+C_hi-1<=lambda_h+(e_i-lambda_h)+1=e_i+1. Therefore e_i<=E_i^*<=e_i+1 on every vertex. This proves the claimed two-bit normal form.

Note that when the original stock has an actual weak fee-one zero per regular row (and saturated tail), both transformations retain those anchors and all states. A newly created fee-one high must have offset0 or1; offset0 already occupied by the unique weak zero, so only a new peak can appear. Thus the weak-anchor family is invariant under the full normal form.

## 4. Exact blocker graph and both critical witness directions

Write epsilon_E(i)=E_i-e_i and epsilon_S(i)=lambda_i-S_i (for tail the latter need not be a bit, but is nonnegative). Actual pair margin is

    E_j-S_i = e_j-lambda_i + epsilon_E(j)+epsilon_S(i).

By §1, U<=e_j-lambda_i. If C=1, it is automatically legal. If C=2 but U<=e_j-lambda_i-1, again automatic. In the remaining case (exactly a blocker edge), legal iff the two indicated epsilons sum to at least1. Individual incoming u<=e holds automatically. For regular outgoing v<=2, D-lambda>=1, so only λ=D-1,v=2 needs epsilon_S=1. Fee positivity imposes epsilon_E+epsilon_S>=1 only on d=0. For tail nonfinal the S formula makes v legal and ε_S>=1, hence its outgoing blockers automatically covered; final E=e=λ fixed. These conditions are sufficient for legal labels on the actual stock even for alternate choices of bits (the new backward states may change if arbitrary choices increase fees; no state-preservation assertion for such arbitrary assignments).

The graph also gives canonical complementary blocker witnesses:

* A regular high with epsilon_S=1 must have either fee-ceiling E=lambda (then t=1, so not genuinely high), or terminal cap-boundary λ=D-1,v=2, or a tight outgoing pair. In the last case E_j-(λ_i-1)=U_ij+C_ij-1. By §1 this forces C=2, E_j=e_j and U_ij=e_j-λ_i, i.e. actual blocker into an epsilon_E=0 target. Any real maximum cup path witnesses exact A progress: first A=λ_i+1, each subsequent cup increases by exactly one, final A=e_j. This follows because all inequalities in the rank envelope must be equalities.
* A genuinely high vertex with epsilon_E=1 (E=e+1) must have actual tight incoming pair. Incoming individual u<=e and S_i+1<=lambda_i+1<=e_i+1; the fee ceiling can force E=e+1 only when S_i=lambda_i=e_i and t=1 (not high). Therefore some h<i attains E_i=S_h+U_hi+C_hi-1=e_i+1, forcing S_h=lambda_h, C=2 and U=e_i-lambda_h. This is actual blocker from epsilon_S=0, again with full A progression.
* Hence any nonboundary double-slack point (both bits1) is witnessed by both a saturated-source incoming blocker and a nongap-E outgoing blocker, giving a concrete local two-sided obstruction, not an arbitrary high-fee penalty.

## 5. Exact weight accounting and optimization formulation

For occupied regular slot d define beta_d=2^(-d-1). The row baseline is sum of all slots d>=0 beta_d=1. An exact point (bits00) has weight 2 beta, neutral one-bit point has beta, double (11) has beta/2. Thus

    W_regular-D =
      sum_exact beta_d
      - sum_double beta_d/2
      - sum_vacant beta_d.

This is the precise blocker-flow debt identity (tail comb contributes at most1). Eg an exact vertex forces every outgoing blocker target to set E-bit1, and every incoming blocker source to set S-bit1. A blocker edge with nonincreasing absolute e necessarily increases lambda strictly by actual type1, so its target offset shrinks by at least1 and its baseline size doubles. Such edges are natural weighted transfer candidates; increasing-e blockers require global compensation. The ordinary fixed-E prefix retiming potential corresponds exactly to removing future blockers and terminal caps, possibly turning constrained S-bits off while keeping realized states.

On a fixed realized table, legal choices of regular bits are a weighted bipartite blocker-cover problem plus local zero-offset and top-boundary requirements. Objective loss from all-zero bits is per vertex

    2^(-d) * (epsilon_E/2 + epsilon_S/2 - epsilon_E*epsilon_S/4).

The single-point product term couples the two copies; it is not an ordinary linear weighted bipartite vertex cover or automatically a min-cut. This reduction is useful for exact flow/debt proofs and optimization of a fixed witness, but does not itself prove the required universal weighted bonus inequality.

## Scope

This is a general actual no-four-cap normal form, not restricted to weak anchors or near-saturated rows. It leaves full weighted W open. The nonnegative potential and blocker constraints are rigorous; the hard step is still to show on realized geometry that total exact bonuses can always be paid by double/vacant credits, including terminal and increasing-e blockers, not merely to find a finite binary formulation.
