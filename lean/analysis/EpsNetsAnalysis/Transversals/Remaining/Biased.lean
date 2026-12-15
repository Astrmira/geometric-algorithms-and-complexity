module

public import EpsNetsAnalysis.Transversals.Remaining.CostAll

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {Z : Finset I} {P : Law I}
  {M : I → ℝ} {R : ℝ}

def bill (P : Law I) (M : I → ℝ) := P.avg (fun i => 1+log (M i))

theorem bill_pos (P : Law I) (p : ∀ i, 1 ≤ M i) : 0 < bill P M :=
  zero_lt_one.trans_le ((P.avg_const _).ge.trans
    (P.avg_le fun i => le_add_of_nonneg_right (log_nonneg (p i))))

def biased (P : Law I) (p : ∀ i, 1 ≤ M i) : Law I where
  mass i := P.mass i * (1+log (M i)) / bill P M
  nonneg i := div_nonneg (mul_nonneg (P.nonneg _)
    (add_nonneg zero_le_one (log_nonneg (p i)))) (bill_pos P p).le
  total := by rw [← sum_div]; exact div_self (bill_pos P p).ne'

def restrictedTo (P : Law I) (Z : Finset I) (p : 0 < mass P Z) : Law I where
  mass i := if i ∈ Z then P.mass i / mass P Z else 0
  nonneg i := by split <;> [exact div_nonneg (P.nonneg i) p.le; exact le_rfl]
  total := by
    rw [← sum_filter,filter_mem_eq_inter,univ_inter,← sum_div]
    exact div_self p.ne'

theorem portion (p : 0 < mass P Z) (T : Finset I) :
    mass (restrictedTo P Z p) T = mass P (T ∩ Z) / mass P Z := by
  simp only [mass,restrictedTo,← sum_filter,filter_mem_eq_inter,← sum_div]

theorem quota {T : Finset I} (rp : 0 < R) (b : 1/R ≤ mass P (T ∩ Z)) :
    1 ≤ R * mass P Z := by
  have x : mass P (T ∩ Z) ≤ mass P Z :=
    sum_le_sum_of_subset_of_nonneg inter_subset_right (fun _ _ _ => P.nonneg _)
  rw [mul_comm]
  exact (div_le_iff₀ rp).mp (b.trans x)

def rateAt (P : Law I) (M : I → ℝ) (Z : Finset I) (R : ℝ) :=
  mass P Z * (1 + log (R*mass P Z)) / bill P M

theorem controls (p : ∀ i, 1 ≤ M i) (pos : 0 < mass P Z)
    (a : 1 ≤ R * mass P Z) (dominates : ∀ i ∈ Z, R * mass P Z ≤ M i) :
    Dominates (biased P p) (restrictedTo P Z pos) (rateAt P M Z R) := by
  have b := bill_pos P p
  have l := log_nonneg a
  refine ⟨by unfold rateAt; positivity,?_⟩
  intro i
  change rateAt P M Z R * (if i ∈ Z then P.mass i / mass P Z else 0) ≤
    P.mass i * (1+log (M i)) / bill P M
  split
  · rename_i u
    calc
      _ = P.mass i * (1+log (R*mass P Z)) / bill P M := by unfold rateAt; field_simp
      _ ≤ _ := div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left
        (add_le_add le_rfl (log_le_log (zero_lt_one.trans_le a) (dominates i u)))
        (P.nonneg _)) b.le
  · rw [mul_zero]
    exact (biased P p).nonneg i

def budget (d : ℕ) (P : Law I) (M : I → ℝ) (R : ℝ) :=
  ⌈16*grain d*R*bill P M⌉₊

theorem pay (d : ℕ) (p : ∀ i, 1 ≤ M i) (pos : 0 < mass P Z)
    (a : 1 ≤ R * mass P Z) :
    16*loadAt d (R*mass P Z) ≤ (budget d P M R:ℝ)*rateAt P M Z R := by
  have b := bill_pos P p
  have l := log_nonneg a
  calc
    _ = (16*grain d*R*bill P M)*rateAt P M Z R := by
      unfold loadAt rateAt; field_simp
    _ ≤ _ := mul_le_mul_of_nonneg_right (Nat.le_ceil _) (by unfold rateAt; positivity)

end
end EpsNets3D.Transversals.GridEntropy
