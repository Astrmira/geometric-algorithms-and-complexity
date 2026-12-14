# Three scales already obstruct a natural widening of the dynamic tree construction

## The seven-pair test

A label occupies any one vertex of a rooted tree and has two arbitrary priority values. Each test selects the labels on one root-to-leaf path satisfying both independent upper thresholds. The tree, paths and priorities are **all free**. Consider seven pairs p_i,q_i. The following requirements concern only the restrictions to these fourteen labels (any other hits are immaterial):

    S_i = {p_i,q_i},       T_i = {all p_j} ∪ {q_i},       U = {all p_j, all q_j}.

These restrictions cannot all occur. Indeed U puts all fourteen on a common branch. The intersection of every path with this branch is an initial segment, so each restricted test is a three-coordinate lower orthant, using depth as third coordinate. Ties are allowed.

Let M be the coordinatewise maximum over the p's. The vectors z_i=max(M,q_i) are pairwise incomparable: T_i's threshold vector is ≥z_i but fails to dominate q_j for every j≠i, so z_j cannot be ≤z_i. Hence each support E_i={h:q_ih>M_h} is nonempty. At most three indices have singleton support, since two with the same such support would give comparable z's. If |E_i|≥2 then S_i already admits every p on those coordinates, as its thresholds dominate q_i. Thus exactly one coordinate remains, on which p_i must be the **unique strict minimum** among all p's. At most three such indices exist. This gives at most six pairs, a contradiction.

In fact six is sharp for this abstract test. Use three p's with coordinates (0,3,3) and cyclic shifts and three more (3,1,1) and cyclic shifts. In the first group the associated q's are (0,4,4) and cyclic shifts; in the second use (5,1,1) and cyclic shifts. The vectors max(p_i,q_i) and max(M,q_i) give exactly S_i and T_i. Realize the third coordinate as depth along a chain, with a spare leaf child at every depth to stop the path. U is immediate.

## A direct widening ruled out

The note 49 even table at depth d has columns s and rows t from 0 to 2^d−1. For each horizontal prefix length h in [0,d], a label (h,x,y) specifies h initial bits x of s and d−h initial bits y of t; retain even x and even y (empty counts as zero). At scale a, relax only the horizontal test to the first max(0,h−a) bits, keeping the vertical test unchanged. For h>a every originally addressed horizontal block now has 2^a/2 active even alternatives for its retained prefix. This is a concrete proposal to increase hit mass on the same roster, not an assertion about its optimal transversal number.

For d≥8 take all vertical addresses zero. For i=0,…,6 use p_i at h=4 with x=2i and q_i at h=8 with x=16·2i. Query s with first four bits 2i and all later bits zero. Scales 0,4,8 give S_i,T_i,U on those labels exactly. This does not require any other label to be removed or to have any particular outcome. More generally for any a≥0 with a+8≤d, use h=a+4,a+8, with x the same four-bit word followed by zeros, and scales a,a+4,a+8. Even two gaps ≥4 suffice, by using h equal to the middle and largest scales, always putting the original four bits first and then padding with zeros.

This excludes the widening within the abstract tree-and-two-priorities mechanism, even with different encodings of sites and tests. It does not exclude unrestricted planar disk prefixes, even *static* disks: put the p_i at radius 1 on seven equally spaced rays, the q_i at radius 11/10 on those rays. A small disk about the midpoint of each pair isolates it, while a disk centered 1/20 along ray i of radius 1.051 includes every p and exactly q_i among the q's (the nearest other q has squared distance ≥1.21+.0025−.11 cos(2π/7)>1.051², using cos(2π/7)<3/4). A large disk contains all. Nor does this give a universal upper bound for all ways of using the tree mechanism.
