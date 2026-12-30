# Stable rank-two normal flats are saturated under affine Boolean virtual-readout acquisition

## 1. Scope

Take a verified nonempty current affine INTEGER lattice chart L, with a fixed finite bank of integer-valued affine readouts certified Boolean on exact targets. Use the earlier whole-normal-flat local Boolean integer affine hull procedure, where an independent set of r actual readout normals defines its full closure of ALL bank labels whose normals lie in its span. The simultaneous menu P consists of all basis-label Boolean patterns extending to one actual integer lattice point Boolean on the full closure. Assume the fixed bank has reached stability under every whole-flat hull of rank at most two: every such menu is nonempty and its integer affine hull equals its current true projected affine lattice. Otherwise perform the ordinary necessary refinement or exact empty-menu rejection first.

Complete affine virtual readout acquisition of a menu means all affine functions on its real affine hull taking Boolean values on every menu point (hence integer-valued on its imposed integer hull). Constants and complements are considered equivalent additions for purposes of Boolean constraints; adding the complement of an existing label changes no menu. The question is whether this acquisition can introduce substantively NEW Boolean normal directions or constraints at these low ranks.

## 2. Rank zero and one

A rank-zero flat is constant on L, and stability/nonempty menu implies all its actual constants are Boolean. Any affine Boolean function on its zero-dimensional menu is zero or one. No new constraint appears.

For rank one choose an independent actual basis readout a. The true projected affine lattice has real dimension one, and its stable Boolean menu must have the same real affine hull, so both a=0 and a=1 occur. An affine Boolean function on these two points is exactly one of 0,1,a,1−a. The coordinate a is already in the original bank. Again no new Boolean constraint or normal span direction appears.

## 3. Rank two

Choose two independent actual basis readouts a,b. The whole-flat simultaneous Boolean menu P⊆{0,1}² must have affine rank two by stability. Therefore it contains at least three cube vertices.

If P has all four vertices, an affine function f(a,b) has the parallelogram relation f(0,0)+f(1,1)=f(0,1)+f(1,0). If all four values are Boolean, their two sums are either both0 (constant zero), both2 (constant one), or both1. In the last case there are exactly four possibilities, corresponding to a,b and their complements. Thus nothing new.

If P has exactly three vertices, it is a triangle of the unit square. Those three points have difference determinant ±1, hence their INTEGER affine lattice hull is all Z². Stability means the current true projected integer affine lattice is therefore Z², with no hidden congruence excluding the fourth square vertex. The missing fourth point is integer-attainable, and must be excluded by at least one actual dependent bank label in the FULL closure whose value there is not Boolean (otherwise the simultaneous menu would include it). This dependent label is an affine function of a,b, and is Boolean at each of the three retained vertices.

There are exactly 2³=8 affine Boolean functions on the triangle (three affine-independent points determine an affine function uniquely). Among them, the six functions 0,1,a,b,1−a,1−b are distinct and Boolean also at the fourth corner. The two remaining functions are a complementary pair: complement maps the eight onto themselves, the six known functions are closed under complement, and no Boolean affine function equals its own complement. Both remaining functions fail Booleanity at the missing corner, since the full-square classification just proved allows only those six functions across all four. Thus the original dependent label excluding the corner is one of these last two, and the other is merely its complement.

Consequently EVERY affine Boolean virtual readout of any stable rank-two whole flat is already present in the bank up to complement/constants and equality on the actual current affine chart. This uses the FULL dependent closure, not a two-coordinate arity test or a nonprimitive projection approximation.

## 4. Consequence and sharp next-rank algebraic control

After fixed-bank rank≤2 whole-flat closure is stable, arbitrary repeated complete affine-menu virtual acquisition at rank≤2 adds no substantively new Boolean labels: new constants/complements duplicate existing endpoint conditions and have the same normal lines up to sign. Adding these cannot alter any simultaneous Boolean menu, normal-flat span or inverse integer hull. Thus no further lattice refinement can result from this particular adaptive virtual acquisition at rank≤2. This is a structural saturation statement, stronger than merely bounding the number of added labels in a fixed round. It does not apply to new readouts from other certificate methods, rank>2 menus, outside nonaffine constraints, or an unstabilized chart.

The next rank genuinely differs in an elementary algebraic example. Let

    L = { (a,b,c) ∈ Z³ : a+b+c even },

with the fixed actual abstract readout bank a,b,c, certified Boolean for the intended Boolean points of L. The full rank-three simultaneous menu is

    P = {000,110,101,011}.

The determinant of the three nonzero menu point columns is ±2. All their homogeneous differences have even sum; because L has index2 in Z³, their integer span equals L. Thus the full menu integer hull is already stable and has full real rank three. Every rank-one or rank-two coordinate subflat projects to the full integer lattice on its selected coordinates (choose a remaining coordinate to fit parity), with full binary cube menu, so all lower-rank flats are stable as well.

Nevertheless the affine readout n=(a+b+c)/2 is integer-valued on L, has value0 at 000 and1 at each other menu vertex, and is genuinely new (not equal to any coordinate, complement or constant on the full real rank-three chart). It is thus acquired by complete rank-three affine Boolean menu enumeration on a stable chart. Its addition does not itself prove an extra lattice refinement in this tiny chart; all its true Boolean profiles are already in P. It shows the low-rank no-new-normal saturation phenomenon cannot automatically be extended to rank three.

This parity example is an algebraic affine-readout control, not an asserted physical cubic native carrier. No general infinite-growth construction or bound at rank≥3 is claimed. The rank≤2 theorem applies equally to actual verified physical affine charts as to abstract readout lattices, but does not solve a generic Boolean feasibility problem. No near-word, fixed-gap, NP inclusion or arbitrary solver lower statement. No raw rerun.
