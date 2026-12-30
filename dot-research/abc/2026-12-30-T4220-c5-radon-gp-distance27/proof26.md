# One additional sign change above disjoint-pool quotas still impossible: uniform distance at least 26

## Statement

This packet continues the same fixed 16-site main-seven stock and its labeled rank-five homogeneous lift with pole. The independently verified disjoint determinant-pool certificate gives total quota 24, and the preceding exact-saturation proof rules out total 24 in any uniform final determinant table that destroys all seven original safe fives. We show **total 25 is also impossible**, hence the necessary uniform sign distance is at least 26 (again invariant under global sign negation). This is not a result about arbitrary sixteen sites or about coordinate perturbation distances.

At total 25, all seven disjoint pools must spend their quota, and there is exactly one additional changed minor. There are eight mutually exhaustive placements: the extra change lies in one of the seven pools or outside their union. There is no other case because the pools are disjoint.

## Seven overloaded-pool cases, deliberately permissive

When the extra lies in pool $H_*$, all six other pools are at exact saturation. Reuse their complete necessary local domains from the previous proof. The algorithm need not enumerate the overloaded pool's quota-plus-one candidates at all. Instead relax that pool far more strongly: **every one of its indices is permitted to change in any combination**, its own target and GP constraints are omitted, and its union of potentially changed indices is permanently the full pool. This is a superset of every true overloaded assignment. Its displayed domain size in the replay is simply the retained old placeholder; no claim about its actual candidate count is made.

All indices outside the seven pools stay unchanged. On the six non-overloaded domains, apply exactly the previous necessary propagation rule: remove target entries having an original aligned Radon circuit that cannot be hit by the local row or by any index possibly flipped in the other pools, and remove any row violating a GP identity whose potentially changed indices all belong to this row's pool. The relaxed pool's full index set is included whenever testing possible exterior changes, so it can only weaken exclusions. We never prune the overloaded pool placeholder or require it to satisfy any constraint.

Inductive correctness: any true final solution in this overloaded-pool case would induce one surviving exact-saturation row in each of the other six pools throughout, since each rejection ignores the overloaded pool except for the enlarged set of potential flips. Therefore any empty non-overloaded domain excludes the case.

For each of the seven choices, the complete deterministic two-pass necessary propagation leaves at least one non-overloaded domain empty. In pool order 0 through 6 (given by pack.json), final row counts are:
- overload 0: 289,1,1,1,0,0,0;
- overload 1: 1,477,1,1,0,0,0;
- overload 2: 1,1,1644,1,0,0,0;
- overload 3: 1,1,2,4749,1,1,0;
- overload 4: 1,1,1,1,625,0,0;
- overload 5: 1,1,1,1,0,8419,0;
- overload 6: 1,1,1,1,0,0,204.
The large count on each overloaded index is intentionally an ignored placeholder, as explained above.

## Extra sign change outside the seven pools

There are 6188 determinant indices in total and 1005 in the seven disjoint pools. At exact total 25 with an exterior change, each of the seven local domain choices is again at minimum quota; the remaining 5183 indices form an eighth, disjoint pool with a domain consisting of all 5183 possible singleton flip sets. This eighth domain has no target trace requirement, merely one selected change.

Apply the same propagation to the seven ordinary domains and the eighth singleton domain. For ordinary domains include the eighth union among possible exterior changes. For the eighth domain use only the GP rejection rule, because it has no original safe five or associated target. Such rejection applies only when all potentially flipped indices of a GP relation are within this eighth pool; all others remain unchanged in any surviving global solution. As always, a row whose chosen singleton cannot satisfy this real determinant sign identity is impossible independently of exterior choices.

The first pass leaves 181 of the 5183 exterior singleton candidates; 5002 fail the necessary unary GP checks. Ordinary pools at this point retain counts 289,443,1094,4185,575,5774,204. The second pass yields ordinary-domain counts 1,2,2,1,4,2,1 and exterior count 181. The third pass gives ordinary counts 1,2,1,1,1,1,0 and exterior count 147. The empty seventh ordinary domain proves contradiction. All eight extra-placement cases are thus excluded.

The propagation is exhaustive necessary-condition filtering, not a stochastic failure to find a choice. Its earlier base checker already verifies actual rational minor signs, the signed Radon dependences and GP identities. The code regenerates the exact saturation domain data and reuses the short-GP incidence table from the complete 680680 rank-five relations. All iteration counts are checked against recorded expected output, and every stated contradiction is a literal empty domain of a finite necessary relaxation.
