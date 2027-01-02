# Earliest antipodal outer block: exact shifted height formula and failure of local volume tax

## Scope and structural blocks

Use the established cyclic strict stage order and weighted box-child count body. Call two roots role-0 comparable when their stage-0 and stage-1 orders agree (both increasing in one direction). Its undirected comparability graph splits into components that are contiguous blocks in both stage-0 and stage-1 orders, with opposite block order. Indeed if x<z in stage0 and stage1, an outside-component y cannot lie between x,z in stage0: to avoid comparability with either, stage1(y)<stage1(x) and stage1(y)>stage1(z), contradiction. Each edge span in stage0 therefore contains only vertices of the same component. Connected edge spans cover the group's entire interval from minimum to maximum, except singleton groups which already are intervals. The argument is symmetric in the two stages. Distinct components cannot agree in both block orders, because any such pair would be role-0 comparable. Their stage-2 labels can interleave.

This does NOT imply that the volume of the full direct body is at least the sum of the actual bodies of its role-0 components. The explicit three-point weighted example at the end has two such components and gives volume 270 < 240+40.

## Exact formula for adding one earliest outer root

Let B be any nonempty weighted box macro. Add one root p with stage0(p) strictly smaller than every old root, stage1(p) strictly larger than every old root, and stage2(p) distinct from all old middle ranks. Thus p has no role0 comparable pair with old roots and can lie in any middle-order gap. Give p widths (w,u,v), u,v positive integers, w>=0. Old widths can be nonnegative integers (role0 widths may also be real nonnegative). Denote its middle-order gap by b, i.e. exactly b old labels are strictly before p in stage2.

For old positive pair cell (j,k) define H(j,k) as the highest old role0 width attainable, zero if absent. Extend H by zero for cells beyond its finite positive support. For nonnegative integer coordinates (s,t), including zero, define G_b(s,t) to be the highest width of an old role0 chain that can coexist with:
- a role1 chain of width >=s whose last stage2 label is strictly BEFORE p;
- a role2 chain of width >=t whose first stage2 label is strictly AFTER p.
The appropriate partner may be empty when its required width is zero. G_b is zero if no positive-width role0 chain qualifies. This is exactly the fixed-gap threshold table computed by the standard LCS oracle. In particular G_b(0,0)=M, the maximum old role0 chain width.

**Theorem (exact height formula).** For all positive integer (j,k), the new height equals

  H'(j,k)=max( H(j,k),
               G_b(max(0,j-u),max(0,k-v)),
               w 1_{j<=u,k<=v} ).                             (1)

Proof. A role0 chain cannot use p and another root because p is role0 incomparable to all old roots. If p itself is the role0 chain, the role1 partner must begin in stage1 at or above the largest stage1 label p, and role2 must end in stage0 at or below the smallest stage0 label p. Both thus consist of p alone or are absent. Its contribution is precisely the new own box (the last term).

Otherwise the role0 chain lies in B. If neither partner uses p, its contribution is already in H. If the role1 partner uses p, then p is its last root, because stage1(p) exceeds all old values. The role2 partner's first stage2 position must be at or above p. It may therefore prepend p if it does not already contain it: stage0(p) is smallest and p's stage2 position precedes all its other labels. This keeps all cross-role thresholds valid. Symmetrically, if the role2 partner uses p first, the role1 partner can append p. Its stage1 position is largest and the shared middle cut requires all role1 old labels before p. The different role copies are allowed at the same root. No old root in the two partner chains equals p, so strictly before/after holds for all their remaining labels. Hence after removing both p copies the remaining witnesses meet exactly the shifted fixed-gap capacities, including possibly zero. Conversely any old fixed-gap witness can append p to role1 and prepend p to role2, supplying exactly u and v; this remains compatible with an old role0 chain because p has the extreme outer ranks. Thus it provides the middle term. Both directions hold for arbitrary role0 chain widths and all positive pair cells.

Put

  Delta_b(u,v) = sum_{j,k>=1} max(0, G_b((j-u)_+,(k-v)_+) - H(j,k)).

Every sum is finite. On 1<=j<=u,1<=k<=v, the shifted G is M, which already bounds all old heights. Consequently the complete change in volume has the particularly simple exact law

  Vol D(B+p)-Vol D(B) = Delta_b(u,v) + u v max(0,w-M).          (2)

This equality also holds in lattice count for integer widths. It is legitimate to set w=0 for the auxiliary-body shift even though an actual positive-volume child has w>0. In particular the proposed "earliest root pays its own product over the old full volume for every w>=0" is equivalent to Delta_b(u,v)>=Muv.

## Exact actual counter, not merely a failed numeric search

The conjectured local tax Delta_b>=Muv is false. Take six old additive points (a,b,0):

 (46950,79930), (181524,167108), (144524,125102),
 (36756,119422), (103828,5674), (106922,40982).

Their role0 widths are all 1, role1 widths (3,4,5,1,1,1), role2 widths (1,1,1,2,1,2). Every stage order is strict. The maximum role0 chain width is M=4, and their old exact volume is 130. Insert p=(-1000000,99676,0), whose stage0 is smallest, stage1 largest, and stage2 in gap b=3. Give it widths (4,1,1). New volume is exactly 133. The only positive pair cells whose heights change are (j,k)=(6,3) from 3 to 4 and (7,4) from 0 to 2. Thus Delta_3(1,1)=3<4=Muv, and the old volume plus the own product exceeds new volume by one.

This is an ordinary strict additive macro and all widths are positive integers. It includes failure of a slice-by-slice gain of uv: the total over h=1..M is less than Muv. It does not refute the direct global count inequality: the six old products sum to only 17, the seven products sum to 21, while the new volume is 133. Old surplus can be spent. Nor does it refute the unweighted earliest-root insertion claim w=u=v=1; the counter's new role0 width is 4.

The companion exact checker computes both full body volumes by two independent methods (common-cut LCS table and exhaustive selected-root forbidden-role box composition) and verifies formula (1) on every pair cell, with no floating geometry. It also verifies the simpler three-point block counter: old A has coordinates (82109,25458), (77552,85640), old B has coordinate (1057520,67691), role widths (5,2,1), (4,6,5), (6,2,8) by role. A,B are separate role-0 comparability components in the stated outer block order. Volumes are 240,40, while full volume is 270; hence arbitrary previously accumulated body surplus cannot simply be preserved componentwise.

The exact formula (1) remains a usable local analytic tool. Any proof of the global direct count via block composition must track usable coverage or surplus rather than assume either all old body volume or each old height slice survives with a fresh full box increment.
