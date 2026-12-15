module

public import EpsNetsAnalysis.Transversals.Proof17.ConvexBound

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

/-- 只规定每一列是一个圆盘，允许各自选择是否包含边界。 -/
def Disks (R : I → J → Prop) (v : I → Space 2) : Prop :=
  ∀ j, ∃ (c : Space 2) (r : ℝ), 0 ≤ r ∧
    ((∀ i, R i j ↔ dist (v i) c < r) ∨ (∀ i, R i j ↔ dist (v i) c ≤ r))

def coordinates : (Space 2 × ℝ) ≃ₗ[ℝ] Space 3 :=
  LinearEquiv.ofFinrankEq (R:=ℝ) _ _ (by
    rw [Module.finrank_prod,Module.finrank_self,finrank_euclideanSpace,finrank_euclideanSpace,
      Fintype.card_fin,Fintype.card_fin])

def liftDisk (x : Space 2) := coordinates (x,‖x‖^2)

def tangent (x : Space 2) : Score :=
  ((2:ℝ) • ((innerSL ℝ x).toLinearMap.comp (LinearMap.fst ℝ (Space 2) ℝ)) -
    LinearMap.snd ℝ (Space 2) ℝ).comp coordinates.symm.toLinearMap

theorem disk_eval (x y : Space 2) :
    tangent x (liftDisk y) = ‖x‖^2 - dist y x ^ 2 := by
  simp only [tangent,liftDisk,LinearMap.comp_apply,LinearEquiv.coe_coe,
    LinearEquiv.symm_apply_apply,LinearMap.sub_apply,LinearMap.smul_apply,
    LinearMap.fst_apply,LinearMap.snd_apply,smul_eq_mul]
  change 2*inner ℝ x y - ‖y‖^2 = _
  rw [dist_eq_norm,norm_sub_sq_real,real_inner_comm]
  ring

theorem disk_model {y : I → Space 2} (i : Function.Injective y) (h : Disks R y) :
    ConvexTable R := by
  refine ⟨liftDisk ∘ y,fun j => ?_,eq_univ_of_forall fun k =>
    mem_filter.mpr ⟨mem_univ _,tangent (y k),fun b _ n => ?_⟩⟩
  · obtain ⟨x,r,r0,d|d⟩ := h j
    · refine ⟨tangent x,‖x‖^2-r^2,fun k => ?_⟩
      rw [d,Function.comp_apply,disk_eval]
      constructor
      · intro l;nlinarith [dist_nonneg (x:=y k) (y:=x)]
      intro l;by_contra! b;nlinarith
    obtain ⟨s,m,b⟩ := FreeSites.threshold y (fun z => dist z x ^ 2) (r^2)
    refine ⟨tangent x,‖x‖^2-s,fun k => ?_⟩
    rw [d,Function.comp_apply,disk_eval]
    constructor
    · intro l;nlinarith [dist_nonneg (x:=y k) (y:=x)]
    intro l
    by_contra! n
    have w := b k (show r^2 < dist (y k) x ^ 2 by nlinarith)
    linarith
  · rw [Function.comp_apply,Function.comp_apply,disk_eval,disk_eval,dist_self]
    nlinarith [sq_pos_of_pos (dist_pos.mpr (i.ne n))]

theorem weighted_disks [Fintype J] (pl : Atlas.Plane4) {y : I → Space 2}
    (i : Function.Injective y) (h : Disks R y) (z : 0 < q) (r : Rich R p q) :
    q * (opt R:ℝ) < 744/125 := weighted_convex pl (disk_model i h) z r

end
end EpsNets3D.Transversals.Records.Large
