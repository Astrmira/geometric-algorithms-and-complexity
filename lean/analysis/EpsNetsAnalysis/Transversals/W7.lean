module

public import EpsNetsAnalysis.Transversals.QuadWeights

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

variable {A B : Family} {S : Finset Point} {w : Point → ℝ} {s m : ℕ} {r θ : ℝ}

theorem average_many (hw : ∀ y ∈ S, 0 ≤ w y) (hm : (∑ x ∈ S, w x) = 1)
    {t : ℝ} (ht : ∀ Q ∈ B, t ≤ mass S w Q) {a : Set Point → ℝ} (ha : ∀ Q, 0 ≤ a Q)
    (s m : ℕ) : draws S w m (fun U => potential (residual B U) a s) ≤
      Real.exp (-(s*t))^m * potential B a s := by
  induction m generalizing B with
  | zero => simp [draws,residual]
  | succ m ih =>
    have eq [DecidableEq Point] (x : Point) (T : Finset Point) :
        residual B (insert x T) = residual (residual B {x}) T := by
      rw [← residual_union]
      congr 1
      ext; simp
    rw [draws,pow_succ,mul_assoc]
    simp only [@eq]
    apply le_trans _ (mul_le_mul_of_nonneg_left (average_step hm ht ha s) (by positivity))
    rw [mul_sum]
    refine sum_le_sum fun x hx => ?_
    rw [mul_left_comm (Real.exp _ ^ m)]
    exact mul_le_mul_of_nonneg_left (ih (fun _ h => ht _ (mem_filter.mp h).1)) (hw x hx)

def miss_event (A : Family) (s : ℕ) (U : Finset Point) : ℝ :=
  if s ≤ packing (residual A U) then 1 else 0

theorem weighted_tail (va : Valid A) (hw : ∀ y ∈ S, 0 ≤ w y) (hm : (∑ x ∈ S, w x) = 1)
    (cover : ∀ Q ∈ A, 1/r ≤ mass S w Q) {t : ℝ} (ht : 0 < t) (tr : t ≤ 1/r) (s m : ℕ) :
    draws S w m (miss_event A s) * ((1/r-t)^4)^s ≤
      Real.exp (-(s*t))^m * potential (candidates S w t) (quad S w) s := by
  let B := candidates S w t
  have heavy : ∀ Q ∈ B, t ≤ mass S w Q := fun _ h => (mem_filter.mp h).2
  apply le_trans _ (average_many hw hm heavy (quad_nonneg hw) s m)
  have step (V : Finset Point) : miss_event A s V * ((1/r-t)^4)^s ≤
      potential (residual B V) (quad S w) s := by
    unfold miss_event
    split
    next h =>
      obtain ⟨C,sub,cardC,pc⟩ := packing_subset h
      have avoid : ∀ R ∈ C, AxisRect R ∧ 1/r ≤ mass S w R ∧ ¬ ∃ x ∈ V, x ∈ R := by
        intro R hR
        obtain ⟨a,b⟩ := mem_filter.mp (sub hR)
        exact ⟨(va _ a).1,cover _ a,b⟩
      have low := subbox_lower hw ht tr pc avoid
      rw [one_mul]
      rwa [cardC] at low
    next =>
      rw [zero_mul]
      exact sum_nonneg fun _ _ => prod_nonneg fun Q _ => quad_nonneg hw Q
  rw [draws_expansion,draws_expansion,sum_mul]
  refine sum_le_sum fun x _ => ?_
  rw [mul_assoc]
  exact mul_le_mul_of_nonneg_left (step _) (prod_nonneg fun i _ => hw _ (x i).property)

end
end EpsNets3D.Transversals
