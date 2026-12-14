module

public import EpsNetsAnalysis.Transversals.GridLift.Disk

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

open Hyp Nav

namespace Disk


theorem dot (B : ℕ) (p q : ℤ × ℤ) :
    (lift B p).dot (lift B q) =
      (lift B p).den*(lift B q).den + 2 * D B^2 * sq p q := by
  simp only [Code.dot,lift,rad,Lattice.sq]
  ring

theorem key (h : Box P B) (e : sq (P i) (P k) < sq (P j) (P k)) :
    sq (P i) (P k) * (lift B (P j)).den < sq (P j) (P k) * (lift B (P i)).den := by
  have q : sq (P j) (P k) < D B :=
    (bounded_sq (h.x j) (h.y j) (h.x k) (h.y k)).trans_lt (D_room _)
  have u := mul_lt_mul_of_le_of_lt_of_nonneg_of_pos q.le (rad_le h i)
    (nonneg_sq (P i) (0,0)) (D_pos B)
  have v := mul_nonneg (nonneg_sq (P i) (P k)) (show 0 ≤ rad (P j) from nonneg_sq _ _)
  have t := mul_le_mul_of_nonneg_right (Int.add_one_le_of_lt e) (sq_nonneg (D B))
  simp only [lift]
  linarith only [u,v,t]

theorem strict (h : Box P B) (e : sq (P i) (P k) < sq (P j) (P k)) :
    form (xy (lift B (P i))) (xy (lift B (P k))) <
    form (xy (lift B (P j))) (xy (lift B (P k))) := by
  rw [xy_form,xy_form]
  change Code.score (lift B ∘ P) i k < Code.score (lift B ∘ P) j k
  rw [← Code.correct_tests (C:=lift B ∘ P) (correct h) j i k,Code.tests,decide_eq_true_eq]
  simp only [Function.comp_apply,dot]
  have p := D_pos B
  linarith only [mul_lt_mul_of_pos_left (key h e) (show 0 < 2 * D B ^ 2 by positivity)]

def d (P : Fin n → ℤ × ℤ) (B : ℕ) (i j : Fin n) : ℝ :=
  Real.arcosh (form (xy (lift B (P i))) (xy (lift B (P j))))

def Unique (P : Fin n → ℤ × ℤ) :=
  ∀ i j k, i ≠ j → sq (P i) (P k) ≠ sq (P j) (P k)

theorem preserve (h : Box P B) (u : Unique P) (i j k : Fin n) :
    d P B i k < d P B j k ↔ distP P i k < distP P j k := by
  rw [d,d,xy_form,xy_form]
  change Code.distance (lift B ∘ P) i k < Code.distance (lift B ∘ P) j k ↔
    dist (point (P i)) (point (P k)) < dist (point (P j)) (point (P k))
  rw [Code.distance_lt (C:=lift B ∘ P) (correct h),← closer]
  by_cases r : i = j
  · subst j; simp
  rcases lt_or_gt_of_ne (u i j k r) with a|a
  · have v := strict h a
    rw [xy_form,xy_form] at v
    exact iff_of_true v a
  have v := strict h a
  rw [xy_form,xy_form] at v
  exact iff_of_false v.not_gt a.not_gt

theorem injective (h : Box P B) : Function.Injective (xy ∘ lift B ∘ P) := by
  intro i j eq
  by_contra e
  have z : sq (P i) (P i) < sq (P j) (P i) := by
    rw [closer,dist_self]
    exact dist_pos.mpr ((point_inj.comp h.inj).ne (Ne.symm e))
  have t := strict h z
  simp only [Function.comp_apply] at eq
  rw [eq] at t
  exact lt_irrefl _ t

/-- 无平局时，对每一张图逐行保持可行性，故任意整数预算也保持。 -/
theorem transfer (h : Box P B) (u : Unique P) :
    Function.Injective (xy ∘ lift B ∘ P) ∧
    (∀ i, Surface (xy (lift B (P i))) ∧ RationalForm (xy (lift B (P i))) ∧
      (lift B (P i)).Size (128*((B:ℤ)+1)^4)) ∧
    (∀ i S, Row (d P B) i S ↔ Row (distP P) i S) ∧
    (∀ G, Directed (d P B) G ↔ Directed (distP P) G) ∧
    (∀ G, good (d P B) G ↔ good (distP P) G) ∧
    (∀ k, (DirectedYes (d P B) k ↔ DirectedYes (distP P) k) ∧
      (UndirectedYes (d P B) k ↔ UndirectedYes (distP P) k)) := by
  refine ⟨injective h,fun i => ⟨(valid h i).1,(valid h i).2,?_⟩,?_,?_,?_,?_⟩
  · rw [show 128*((B:ℤ)+1)^4 = 2*D B^2 by unfold D;ring]
    exact size h i
  all_goals simp [DirectedYes,UndirectedYes,good,NetGraph.Directed,Row,preserve h u]

end Disk

end
end EpsNets3D.Transversals.GridLift
