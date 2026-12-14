# C5 H56: exclude maximum packing two via a minimum-join exchange

In the sixteen-site open-ball C5 problem with minimum strong net size 12 at threshold three, assume the missing exact-pair graph H is K4-free with 56 edges. We exclude a maximum packing of exactly two vertex-disjoint diamonds.

## Choose a *minimum* join

Suppose the maximum is two. Fix two disjoint diamonds A,B with the least possible mutual edge count e. For their eight-site residual R let E denote internal edges and a,b contacts to A,B. The [H56 core](../c5-h56-core/README.md) gives e≤7. As R is diamond-free, E≤16. Neither A+R nor B+R packs two diamonds. Therefore the [single-anchor bound](../c5-h58-packing-two-complete/README.md) gives E+2a,E+2b≤42 with equality possible only at E=10 or 12. Then

    56 = 10+e+E+a+b ≤ 52+e,
    |a−b| ≤ e−4,    (16−a)+(16−b)=E−(14−e).

For e=6 and E≥13 even the weaker |a−b|≤1 suffices since equality at two units difference would saturate one single-anchor bound.

## Residual first at e=4,5,6

Adapt the [corrected H57 search](../c5-h57-packing-two-complete/README.md). Put g=e−4, reduced to 1 at e=6,E≥13. For each E=14−e,…,16 let d=E−(14−e). With individual deficits d₁≤d₂, both single-row and paired-row compatibility tables and the whole attachment search use the *larger* budget floor((d+g)/2). Only the smaller side's outer index runs through floor(d/2). At pairing require d₂=d−d₁, d₂−d₁≤g.

Each residual is split into a densest four-set and its complement, enumerating both shapes up to permutation, with row-major joins normalized under the two shape automorphism groups. Cap neighbors into the densest set at two for each exterior site, reversed only in a tie. Check the actual four-site maximum and diamond freedom. For one anchor try every neighborhood of size at most two per residual site in smallest-domain order, checking the local tests and rejecting a second disjoint diamond inside this twelve-set at each insertion. Only normalize by this anchor's own automorphisms, retaining labeled R. Thus the two sides can be paired, even when identical, with all labeled e-edge joins tried. Local predicates and the full three-diamond packing test are necessary; no minimum-join pruning is needed here.

## Anchor first at e=7

Normalize the seven-edge join by the two anchor automorphism groups and interchange. The ten core representatives are the same as in H57. For this case *every* disjoint diamond pair has exactly seven mutual edges. This gives a pruning rule even when the edges within R have not yet been chosen:

* For a new R vertex, and for any two R vertices with their attachments fixed, find each already present diamond disjoint from A (or B). Its join to that untouched anchor is entirely fixed. Reject a join smaller than seven. The pair test initially leaves their mutual edge absent: a detected five-edge diamond cannot disappear on later insertion since becoming K4 is forbidden. Repeat the same test on single possible internal R edge insertions. This use of minimum e is specific to e=7.
* Sort R attachment types by decreasing total contacts and then a fixed tie order. Enumerate nondecreasing lists with repetitions; prune by slot count times the next total deficit. Each individual deficit is at most eight since [every four-set touches at least twenty edges](../c5-h12-strength/README.md) and a diamond touches 5+7+16 minus its deficit. The total is at most nine and the difference at most three.
* At a full roster E=7+d. Try every potential residual edge alone and retain an optimistic union of eligible edges. It must have enough edges and meet the touch bound. Try every size-E subset of those edges, testing hereditary local predicates, diamond freedom on R and absence of a triple packing at insertion, touch at completion. The 339,350 rosters give 2,639 potential edge searches, 15,719 edge nodes and no survivors.

Throughout we use the inherited hereditary guards: common neighborhoods of size at most five inducing matchings with at most one edge at five and none for adjacent endpoints. For an edge every other site seeing two common neighbors forces a completion. These number at most three, a triple independent and unique and an adjacent pair subject to the [reciprocal rule](../c5-reciprocal-diagonal-completions/README.md). Violations persist on adding edges since exceeding saturation is itself forbidden.

Run `sh replay.sh` with C++17. The residual program reports ordered pairs, pair-safe counts, and joined charts as worlds; these are not isomorphism counts.

Final join counts at e=4,5,6 are respectively 12,830, 1,120,064 and 276,529,044; no survivors. Together with the minimum-join seven case this rules out maximum packing two.
