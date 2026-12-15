module

public import EpsNetsAnalysis.Transversals.CurveOrder.Tree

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


def assigned (A : Finset J) (k : J → α) (a : α) := A.filter fun j => k j=a

omit [DecidableEq I] [DecidableEq J] [Fintype I] in
theorem member {a : α} {j : J} : j ∈ assigned A k a ↔ j ∈ A ∧ k j=a := mem_filter

def overhead (s p : ℕ) := 2 + log (price (s+2) p)
def factor (s : ℕ) := (4:ℝ)^(s+3)
def repair (d s : ℕ) := repairRate d (4^(s+3))

theorem repair_pos (d s : ℕ) : 0 < repair d s := zero_lt_one.trans_le (rate_one d _)

theorem factor_pos (s : ℕ) : 0 < factor s := by unfold factor;positivity

theorem overhead_pos (s p : ℕ) : 2 ≤ overhead s p := by
  have a : (1:ℝ) ≤ price (s+2) p := by
    exact_mod_cast Nat.le_trans (by decide : 1 ≤ 4) (price_pos ..)
  unfold overhead
  exact le_add_of_nonneg_right (log_nonneg a)

theorem groups (dim : 4 ≤ d) (b : X.card ≤ 2^p)
    (h : ∀ j ∈ A,Strict P (G j))
    (sub : ∀ a ∈ A.image k,U a ⊆ X)
    (r : ∀ a ∈ A.image k,0 ≤ F a)
    (cost : ∑ a ∈ A.image k,exp (-F a)*(U a).card ≤ X.card)
    (e : 0 < w)
    (data : ∀ a ∈ A.image k,∃ (f : I → ℝ) (E Y : J → Finset I),
      Raffle.Tree f E Y G (assigned A k a) (U a) s ∧
      ∀ j ∈ assigned A k a,factor s*(w*(overhead s p+F a)) ≤ (Y j).card) :
    Raffle.Linear G A w (repair d s*X.card) := by
  have t : Groups s X G A (A.image k) (assigned A k) U F p w ℝ := by
    refine ⟨?_,sub,r,b,cost,?_⟩
    · exact fun j m => ⟨k j,mem_image_of_mem _ m,member.mpr ⟨m,rfl⟩⟩
    exact data
  exact t.net dim h e

end
end EpsNets3D.Transversals.Occurrences
