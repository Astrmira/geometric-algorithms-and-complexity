module

public import EpsNetsAnalysis.Transversals.Halfplane.Upper
public import Mathlib.Analysis.Normed.Module.FiniteDimension
public import Mathlib.Analysis.Convex.Topology

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

def lift (x : H) := (x,‖x‖^2)

def hull (A : Finset H) := convexHull ℝ (lift '' (A:Set H))

theorem at_site (h : x ∈ A) : lift x ∈ hull A :=
  subset_convexHull ℝ _ (Set.mem_image_of_mem _ h)

theorem lower (v : H) (w : H × ℝ) (h : w ∈ hull A) :
    2*inner ℝ v w.1 - ‖v‖^2 ≤ w.2 := by
  let D := {p : H × ℝ | 2*inner ℝ v p.1 - ‖v‖^2 ≤ p.2}
  have a : lift '' (A:Set H) ⊆ D := by
    rintro _ ⟨x,_,rfl⟩
    change 2*inner ℝ v x - ‖v‖^2 ≤ ‖x‖^2
    nlinarith [norm_sub_sq_real v x]
  have b : Convex ℝ D := by
    intro p hp q hq x y i j e
    change 2*inner ℝ v (x • p.1 + y • q.1) - ‖v‖^2 ≤ x*p.2+y*q.2
    simp only [D,Set.mem_ofPred_eq] at hp hq
    rw [inner_add_right,real_inner_smul_right,real_inner_smul_right]
    linarith only [mul_le_mul_of_nonneg_left hp i,mul_le_mul_of_nonneg_left hq j,
      congrArg (·*‖v‖^2) e]
  exact convexHull_min a b h

theorem quadratic {w : H × ℝ} (h : w ∈ hull A) : ‖w.1‖^2 ≤ w.2 := by
  have p := lower w.1 w h
  rw [real_inner_self_eq_norm_sq] at p
  linarith

theorem section_at_zero (h : (0:H) ∈ convexHull ℝ (A:Set H)) :
    ∃ R : ℝ,(0,R) ∈ hull A := by
  obtain ⟨w,g,a,c⟩ := Finset.mem_convexHull'.mp h
  have e := (convex_convexHull ℝ (lift '' (A:Set H))).sum_mem g a
    (z:=lift) (fun u k => at_site (A:=A) k)
  refine ⟨(∑ i ∈ A, w i • lift i).2,?_⟩
  have l : (∑ i ∈ A, w i • lift i).1 = 0 := by simp [lift,Prod.fst_sum,c]
  rw [←l,Prod.mk.eta];exact e

theorem expand (h : (0,R) ∈ hull A) :
    ∃ w : H → ℝ, (∀ i ∈ A,0 ≤ w i) ∧ (∑ i ∈ A,w i)=1 ∧
      (∑ i ∈ A,w i • i)=0 ∧ (∑ i ∈ A,w i*‖i‖^2)=R := by
  have t : Function.Injective (lift (H:=H)) := fun _ _ g => congrArg Prod.fst g
  rw [hull,←coe_image] at h
  obtain ⟨w,g,a,c⟩ := Finset.mem_convexHull'.mp h
  rw [sum_image t.injOn] at a c
  have e := congrArg Prod.fst c
  have f := congrArg Prod.snd c
  refine ⟨w ∘ lift,fun i m => g _ (mem_image_of_mem _ m),a,?_,?_⟩
  · simpa [Prod.fst_sum,lift] using e
  simpa [Prod.snd_sum,lift] using f

theorem compact (A : Finset H) : IsCompact (hull A) :=
  ((finite_toSet A).image lift).isCompact_convexHull ℝ

end
end EpsNets3D.Transversals.Energy
