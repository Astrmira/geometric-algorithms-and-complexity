# Two-boundary debt inequalities for a hypothetical minimum-budget counterexample

These are conditional necessary constraints on a hypothetical actual smallest-D counterexample, not a proof that it exists or that the weighted conjecture holds.

Let an actual GP no-four-cap stock have legal E,F,t,D, with t>=1, S=E-t=D-F and actual backward row lambda and incoming maximum e. Assume D is the least nonnegative budget at which some stock violates W<=D+1. The known tail comb handles D=0.

## Suffix reduction
For any k=1,...,D select only points with lambda>=k. Their induced u' is at most E-k: along every selected cup, if all edges are type1 then lambda increases by at least one per edge and e>=lambda; otherwise the first type2 injects its source e>=lambda, followed by unit increments. Set E'=E-k,D'=D-k,F'=F,t'=t,S'=S-k. Pair legality is unchanged and individual cup/cap bounds hold. Minimality implies this suffix weight<=D-k+1. Thus its complementary first k regular rows have weight strictly greater than k. Every regular row prefix in a least-D counterexample has strictly positive debt.

## Uniform two-row terminal debt cap
Select any nonempty induced stock Q of consecutive regular rows a<=lambda<=b<=D-1. Set d=b-a<D, and write u',v' and U',C' for its true induced cup/cap ranks. By the preceding cup propagation E'=E-a>=u'. Define

    Delta_i = max(0, S_i + v'_i - b);
    D'=d;
    E'_i=E_i-a;
    S'_i=S_i-a-Delta_i;
    F'_i=D'-S'_i;
    t'_i=t_i+Delta_i.

These labels are exact legal integers: F'_i=b-S_i+Delta_i>=v'_i, t'_i>=1, and E'_j-S'_i=E_j-S_i+Delta_i>=U'ij+C'ij-1 since induced ranks cannot increase. Therefore by budget minimality, sum_Q 2^(-t_i-Delta_i)<=d+1. It follows that

    W(Q)-(b-a+1) <= sum_Q (1-2^(-Delta_i))*2^(-t_i).

The entire right side resides in the final two rows: S_i<=lambda_i, v'_i<=2, so Delta_i=0 for lambda<=b-2; Delta<=1 at row b-1; Delta<=2 at row b. Each regular row has distinct nonnegative integer offsets e-lambda, t>=max(1,e-lambda), so mass<=1/2+1/2+1/4+1/8+...=3/2. Thus the exact end-cap loss potential gives uniform debt upper bound 15/8, independent of interval length, full budget, stock size and maximum fee. For one-row intervals omit the nonexistent preceding row, yielding 9/8. This is simply an upper envelope; actual loss can be much smaller because the induced v' ranks are used.

Unlike finite-alphabet reachable debt bounds, this is an arbitrary-fee structural necessary condition obtained by strict lower-budget induction. It does not discharge the remaining final debt, or establish that any interval has nonpositive debt. No finite numerical replay is needed: the transform uses only integer inequalities and arbitrary induced geometry.

## Consecutive sparse rows are forbidden in a least-budget counterexample

The uniform cap applies to every prefix before a potentially sparse run (the empty prefix has zero debt). A row with only t>=4 points has mass <=5/16+sum_{d>=5}2^(-d)=3/8. Three consecutive such regular rows therefore lose at least 15/8, forcing nonpositive debt at the next prefix, contrary to the strict prefix necessity. More generally, if L is a row's mass from t<=3 and L<=1/2, those low points occupy distinct offsets at most3. Each occupies a slot whose maximum high mass is 1/16, and their number is at least 2L. Hence full row mass <=3/8+L-(2L)/16<=13/16. Ten consecutive such rows lose at least 15/8 and likewise are impossible. These are exact arbitrary-fee restrictions, not claims of sufficiency.
