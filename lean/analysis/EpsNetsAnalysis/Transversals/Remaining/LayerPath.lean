module

public import EpsNetsAnalysis.Transversals.Remaining.LayerStable
public import Mathlib.Topology.LocallyConstant.Basic

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Nav Filter Topology
variable {A : Type} {U : Finset A} {K : Submodule ℝ Score} {w : A → Score →ₗ[ℝ] ℝ}
  {x y : Score}

variable [DecidableEq A] {F : Finset A → ℝ}

theorem Walls.path (r : Walls K w U F) (a : x ∈ K) (b : y ∈ K) (z : Clear w U x)
    (e : ∀ i ∈ U, ∀ j ∈ U, i ≠ j → Det w x i j y ≠ 0) :
    F (plusSet w U x) = F (plusSet w U y) := by
  let L := fun t : ℝ => (1-t) • x + t • y
  have c (i) : Continuous (fun t => w i (L t)) := by
    simp only [L,map_add,map_smul,smul_eq_mul]
    fun_prop
  have s (t) : Solo w U (L t) := by
    intro i m j u n p q
    by_cases g : t = 0
    · exact z i m (by simpa [L,g] using p)
    apply e _ m _ u n
    apply mul_left_cancel₀ g
    rw [mul_zero]
    simp only [L,map_add,map_smul,smul_eq_mul] at p q
    simp only [Det,LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul]
    linear_combination w i x * q - w j x * p
  have w0 : IsLocallyConstant (fun t => F (plusSet w U (L t))) := by
    apply (IsLocallyConstant.iff_eventually_eq _).mpr
    exact fun t => (stable_near w U L c t).mono fun _ p =>
      r.equal (K.add_mem (K.smul_mem _ a) (K.smul_mem _ b)) (s t) p
  simpa [L] using w0.apply_eq_of_preconnectedSpace 0 1

theorem Walls.invariant (r : Walls K w U F) (g : Crossable K w U)
    (a : x ∈ K) (b : y ∈ K) (zx : Clear w U x) (zy : Clear w U y) :
    F (plusSet w U x) = F (plusSet w U y) := by
  obtain ⟨c,h,m⟩ := g.center zx zy
  exact (r.path a h zx (fun i l j k z => (m i l j k z).1)).trans
    (r.path b h zy (fun i l j k z => (m i l j k z).2)).symm

end
end EpsNets3D.Transversals.Records
