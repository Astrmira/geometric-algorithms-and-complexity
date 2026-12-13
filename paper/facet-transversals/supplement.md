# Hitting Every Facet of an Inscribed 4-Polytope Can Require Almost Every Vertex

This supplement gives two independent checks. The Lean development proves the qualitative existence statements in dimensions three and four. The Python computation checks the empty spheres in small instances of the quantitative construction. Neither check is a premise of the proofs in the paper.

## Lean 4

Use Lean 4.36.0 with Lake. The manifests pin the dependencies, including Mathlib. With elan installed, run the following commands from this directory. Fetching the dependencies and the Mathlib cache requires network access on the first build.

```sh
cd lean
lake build
cd analysis
lake exe cache get Mathlib.Algebra.Polynomial.Roots Mathlib.Analysis.SpecialFunctions.Log.Basic Mathlib.LinearAlgebra.Matrix.NonsingularInverse Mathlib.Topology.Instances.Matrix
lake build
lake env lean checks/BranchTetrahedra.lean
```

The cache command is optional. The last command displays the three main statements and reports the axiom dependencies of ten declarations. Compare the result with `lean-audit.txt` in this directory. The expected axioms are subsets of `propext`, `Classical.choice` and `Quot.sound`.

### What the statements say

The namespace is `EpsNets3D.Branch`. The files below lie in `lean/analysis/EpsNetsAnalysis/`.

* `general_forcing` in `BranchGeneral.lean` gives, for every positive integer q, a finite injectively labelled set of n ≥ 5 sites in general position in three-space. Every set of more than n/q labels contains the four vertices of a tetrahedron with a strictly empty circumsphere in the full set. See `Forces` in `BranchCounts.lean` and `Delaunay` in `BranchLift.lean`.
* `facet_transversal` in `BranchInscribed.lean` gives distinct points on the unit 3-sphere. Every five affinely span four-space, and every point is individually exposed. A set S hitting every strictly exposed four-set satisfies q(n − |S|) ≤ n. In this position those four-sets are exactly the vertex sets of the facets.
* `BranchAlphabet`, `BranchSplit`, `BranchCross`, `BranchDuplicate` and `BranchCounts` implement a binary construction with repeated pairs. `BranchLift` transfers its support inequalities to Euclidean spheres. `BranchPerturb` and `BranchGeneral` preserve the strict inequalities in general position. `BranchInscribed` carries out inverse stereographic projection.

The binary proof allows n to depend on q. It does not certify the rate for every n, the bit bounds, the prescribed boundary, the higher-dimensional estimates or the construction without simplex facets.

## Exact arithmetic check

With Python 3.10 or later, run these commands from the directory containing this file.

```sh
python -B branch_tetrahedra.py
python -B -c "from branch_tetrahedra import verify; verify(4, 2, 52)"
```

The checker uses rational coordinates and clears denominators. It constructs each circumsphere directly from the four specified points and tests the power of every site. The sphere passes through exactly the specified four and all other sites have strictly positive power. The numerical scale ratios here are chosen for small examples. These checks concern the prescribed simplices before the general-position perturbation.

| Labels | Children | Sites | Spheres | Powers |
|---:|---:|---:|---:|---:|
| 2 | 5 | 10 | 10 | 100 |
| 3 | 2 | 24 | 28 | 672 |
| 3 | 3 | 81 | 351 | 28,431 |
| 4 | 2 | 256 | 2,016 | 516,096 |
