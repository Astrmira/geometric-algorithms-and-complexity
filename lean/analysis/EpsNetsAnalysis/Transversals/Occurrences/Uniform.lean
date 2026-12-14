module

public import EpsNetsAnalysis.Transversals.Occurrences.Groups
public import EpsNetsAnalysis.Transversals.TimeGrid.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Occurrences
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β : Type} {X : Finset I} {A : Finset J} {Z : Finset α}
  {U : α → Finset I} {F : α → ℝ} {k : J → α} {w : ℝ}

open Raffle Ordered Shallow CurveOrder
variable [DecidableEq I] [DecidableEq J] [DecidableEq α] [Fintype I]
  {d s p b : ℕ} {G : J → Finset I} {P : I → Test d}


def chargeRate (d s p : ℕ) (q u : ℝ) := q*factor s*(overhead s p+u)*repair d s

theorem positive {q u : ℝ} (p₀ : 0 < q) (g : 0 ≤ u) (d s p : ℕ) :
    0 < chargeRate d s p q u := by
  have l : 0 < overhead s p+u := by linarith [overhead_pos s p]
  exact mul_pos (mul_pos (mul_pos p₀ (factor_pos s)) l) (repair_pos d s)

theorem uniform {q u : ℝ} {i : ℕ} (dim : 4 ≤ d) (b : X.card ≤ 2^p)
    (h : ∀ j ∈ A,Strict P (G j))
    (sub : ∀ a ∈ A.image k,U a ⊆ X)
    (cost : ∑ a ∈ A.image k,((U a).card:ℝ) ≤ exp u*X.card)
    (e : 0 < q) (v : 0 ≤ u)
    (data : ∀ a ∈ A.image k,∃ (f : I → ℝ) (E Y : J → Finset I),
      Raffle.Tree f E Y G (assigned A k a) (U a) s ∧
      ∀ j ∈ assigned A k a,2^i/q ≤ (Y j).card) :
    Raffle.Linear G A (2^i) (chargeRate d s p q u*X.card) := by
  let y := q*factor s*(overhead s p+u)
  have o : 0 < overhead s p+u := by linarith [overhead_pos s p]
  have f := factor_pos s
  have l : 0 < y := mul_pos (mul_pos e f) o
  rw [chargeRate,mul_assoc _ (repair ..)]
  apply TimeGrid.increase _ l
  apply groups (k:=k) (U:=U) (F:=fun _ => u) dim b h sub (fun _ _ => v) _ (by positivity)
  · intro a m
    obtain ⟨f₀,E,Y,r,t⟩ := data a m
    refine ⟨f₀,E,Y,r,fun j n => ?_⟩
    apply le_trans _ (t j n)
    exact le_of_eq (by unfold y;field_simp)
  rw [←mul_sum,exp_neg,inv_mul_le_iff₀ (exp_pos _)]
  exact cost

omit [DecidableEq α] in
theorem alone {q : ℝ} {i : ℕ} {f : I → ℝ} {E Y : J → Finset I}
    (dim : 4 ≤ d) (b : X.card ≤ 2^p) (h : ∀ j ∈ A,Strict P (G j))
    (e : 0 < q) (r : Raffle.Tree f E Y G A X s) (a : ∀ j ∈ A,2^i/q ≤ (Y j).card) :
    Raffle.Linear G A (2^i) (chargeRate d s p q 0*X.card) := by
  apply uniform (k:=fun _ => ()) (U:=fun _ => X) dim b h (fun _ _ => Subset.refl _) _ e le_rfl
  · intro u _
    have m : assigned A (fun _ => ()) u ⊆ A := filter_subset ..
    exact ⟨_,_,_,r.restrict m,fun _ t => a _ (m t)⟩
  rw [exp_zero,one_mul,sum_const,nsmul_eq_mul]
  exact mul_le_of_le_one_left (Nat.cast_nonneg _)
    (by exact_mod_cast (card_le_univ (A.image (fun _ => ()))).trans_eq Fintype.card_unit)

end
end EpsNets3D.Transversals.Occurrences
