# Whole arbitrary-D weighted subclasses from separated high cost alphabets

Use actual finite GP no-four-cap stock with legal integer labels, all costs in {1} union S where S is any subset of integers {2,3,...} (finite or infinite). Define the weight envelope

    w(d) = 2^(-min{t in S : t>=d}), if that set nonempty;
    w(d) = 0 otherwise,

for every integer offset d>=0. Then w(0)=w(1), w(d)<=2^(-d) for d>=2; all series below converge.

**Theorem.** If

    w(0) + Σ_{d=2}^∞ d w(d) <= 1/2,

then every such actual stock, at arbitrary integer D>=0 and arbitrary heterogeneous allowed costs, satisfies W=Σ 2^(-t)<=D+1. No upper speed/cost cap is assumed, and labels need not be canonical.

## 1. Double-head runs and their high mass

Use the proved actual row scores lambda,e and double-head localization theorem. Each regular row y<D has at most two t=1 members, and any row with two has them at e=y and y+1, with the second tight S=y. Call a maximal consecutive interval of such rows a double-head run. Its baseline cost-one mass is exactly its number of rows.

Any nonhead in its row with k later rows in the same run must occur after all those later second heads, by the actual cup/cap extension proof of double-head localization. Thus its distinct offset d=e−y satisfies d>=k+2, and since t>=d and t belongs to S, its weight is at most w(d). The total high mass of that row is at most Σ_{d>=k+2}w(d).

Sum over the rows of a finite run. A fixed offset d>=2 can appear only in the last d−1 rows, at most once in each, so run excess is at most

    R_S = Σ_{d=2}^∞ (d−1) w(d).

This proof covers arbitrary high cost mixtures and arbitrary-length runs.

## 2. Unique subsequent deficient row and disjoint compensation

Every maximal run containing a nonhead must end before the last regular row y=D−1. Otherwise take the largest row in this run containing a nonhead q. If it is the top row, its second head has S=y=D−1 and a later same-row member; that edge is type two, hence its v>=2, contradicting S+v<=D. If it is earlier, the immediately next row in the run is double-headed and has no nonheads. Localization puts q after both next-row heads, yet e_q>lambda_q requires a first subsequent witness in precisely that next row, a contradiction. Therefore the run has an immediate following regular row, not double-headed by maximality. This following row is unique. Distinct maximal runs are disjoint; their immediate following nondouble rows are different and are outside every double-head run. Hence no compensation overlaps.

A nondouble row contains at most one t=1 point. If it has one, that point occupies one of d=0 or1, of equal envelope weight w(0), leaving high mass at most Σ_{d>=0}w(d)−w(0). Its total mass is at most B_S=1/2+Σ_{d>=0}w(d)−w(0). If no t=1 point, row mass<=Σw<=B_S since w(0)<=1/4. Thus every nondouble row has at least 1−B_S spare.

Now R_S+B_S=1/2+w(0)+Σ_{d>=2}d w(d)<=1 by the alphabet condition. Charge each high-containing double-head run's excess to its unique subsequent nondouble row, which has sufficient spare. The combined mass of that run plus the following row is at most their total row count. Runs without high members already exactly match their row count; all other nondouble rows have B_S<=1. Thus total regular mass<=D. The established actual tail comb bounds mass of lambda>=D by one. The theorem follows, including D=0 (regular part empty).

## 3. Explicit useful alphabets

- S=[T,infinity) integers. Here w(d)=2^(-max(T,d)). Condition left side is [(T^2+3T+4)/2]·2^(-T). At T=6 it is 29/64<1/2, and it decreases thereafter. Thus all costs in {1} union [6,infinity) satisfy the full weighted bound for any D, with no top cost bound. R_S=(T(T+1)/2+1)·2^(-T) and B_S=1/2+(T+1)·2^(-T). At T=6, R=22/64, B=39/64, combined 61/64. The T=5 unrestricted-high alphabet fails this sufficient condition (not necessarily the target theorem).
- S={T} singleton. Condition left side is [T(T+1)/2]·2^(-T), valid for every T>=5 (at T=5, 15/32). So all arbitrary mixtures of costs 1 and 5 are closed, as are mixtures 1,T for every larger T. At T=5, R=10/32, B=21/32, combined31/32.
- S={5} union [11,infinity). First contribution through d=5 is15/32; d=6,...,11 contribute51/2048 and tail d>=12 contributes13/2048. Sum exactly1/2, so this alphabet also closes. R=697/2048, B=1351/2048. Thus the criterion allows lower high costs when subsequent high fees are far enough separated.
- Any subset of a certified alphabet also meets the condition, since its envelope can only decrease.

This is a general explicit sufficient alphabetical subclass, not the unrestricted cost-one theorem. In particular it does not claim S=[5,infinity) or S containing costs 2 through4 is solved by this argument.
