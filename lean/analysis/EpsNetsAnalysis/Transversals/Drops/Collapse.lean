module

public import EpsNetsAnalysis.Transversals.Drops.Depth

@[expose] public section

namespace EpsNets3D.Transversals.Drops
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ : Type} {X : Finset I} {A : Finset J}
  {i j D m N : ℕ} {v w u K : ℝ} {t : J → ℤ} {r : J → ℝ}


variable {B C E : J → Finset I}

theorem shrink (h : Set.InjOn t A) (e : 0 < K) (l : 0 ≤ v)
    (b : ∀ x ∈ A,0 < (C x).card ∧ log (C x).card ≤ v)
    (z : ∀ x ∈ A,∀ y ∈ A,t x+m ≤ t y → C y ⊆ B x)
    (g : ∀ x ∈ A,exp K*(B x).card ≤ (C x).card) :
    (A.card:ℝ) ≤ allowance m v K := by
  apply count (r:=fun x => log (C x).card) h e l
  · exact fun x p => ⟨log_nonneg (by exact_mod_cast (b x p).1),(b x p).2⟩
  intro x p y q u
  have r := (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_le_card (z x p y q u)))
    (exp_pos K).le).trans (g x p)
  have c := (b y q).1
  have w := log_le_log (by positivity) r
  rw [log_mul (exp_pos _).ne' (by positivity),log_exp,add_comm] at w
  exact w

theorem escape {a b : ℝ} (p : 0 ≤ a) (u : b+a*exp (-K) ≤ a) :
    exp (exp (-K))*b ≤ a := by
  rw [←le_div_iff₀' (exp_pos _),div_eq_mul_inv,←exp_neg]
  have r := mul_le_mul_of_nonneg_left (add_one_le_exp (-exp (-K))) p
  linarith only [r,u]

/-- 当相邻路径未发生大损失时，原路径每次至少让出一定比例的点。 -/
theorem neighbors (h : Set.InjOn t A) (l : 0 ≤ v)
    (b : ∀ x ∈ A,0 < (C x).card ∧ log (C x).card ≤ v)
    (z : ∀ x ∈ A,∀ y ∈ A,t x+m ≤ t y → C y ⊆ B x)
    (u : ∀ x ∈ A,(B x).card+(E x).card ≤ (C x).card)
    (g : ∀ x ∈ A,((C x).card:ℝ) ≤ exp K*(E x).card) :
    (A.card:ℝ) ≤ allowance m v (exp (-K)) := by
  apply shrink h (exp_pos _) l b z
  intro x p
  apply escape (Nat.cast_nonneg _)
  have y := g x p
  rw [←div_le_iff₀' (exp_pos _),div_eq_mul_inv,←exp_neg] at y
  apply le_trans (add_le_add_right y _)
  exact_mod_cast u x p

end
end EpsNets3D.Transversals.Drops
