module

public import EpsNetsAnalysis.Transversals.Treetop.Plane
public import EpsNetsAnalysis.Transversals.Treetop.Mesh

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


open EpsNets3D.Branch

namespace Jet

def coeff (G : Gauge) (u : R) (d : ℝ) : Vec :=
  let s := mesh G^2/u.h
  ![s*d,s*u.x/mesh G,s*u.y/(mesh G*G.δ^2),s*u.z/(mesh G*G.δ^2)]

theorem identity (G : Gauge) {u : R} (d : ℝ) (e : 0 < u.h) (p : Pt) :
    norm3 p - ev (coeff G u d) (coords p) =
      mesh G^2/u.h * (u.pair (read G p)-d) := by
  have m := (mesh_pos G).ne'
  have v := G.dp.ne'
  simp [coeff,coords,read,ev,R.pair]
  field_simp
  ring

variable {I : Type} {P : I → Pt} {q : Quad I} {u : R}

theorem ball {G : Gauge} {d : ℝ} (hg : General P) (hq : Function.Injective q) (e : 0 < u.h)
    (w : ∀ i, u.pair (read G (P (q i)))=d)
    (f : ∀ i, i ∉ Set.range q → d < u.pair (read G (P i))) :
    Delaunay P q := by
  refine near_lift (c:=coeff G u d) (hg.1 q hq) ?_ ?_
  · intro j
    exact (sub_eq_zero.mp ((identity G d e (P (q j))).trans
      (by rw [w,sub_self,mul_zero]))).symm
  intro i hi
  rw [← sub_pos,identity G d e]
  exact mul_pos (div_pos (pow_pos (mesh_pos _) 2) e) (sub_pos.mpr (f i hi))

end Jet

end
end EpsNets3D.Transversals.Treetop
