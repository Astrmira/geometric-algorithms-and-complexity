module

public import EpsNetsAnalysis.Transversals.Remaining.CutSigns

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {h : ℕ} {code : I → Fin h → Bool} {u v w : I}

def team (code : I → Fin h → Bool) (m : Masks h) :=
  univ.filter (fun v => sign code m v = 1)

theorem team_iff (m : Masks h) : v ∈ team code m ↔ sign code m v = 1 := by simp [team]

theorem half (code : I → Fin h → Bool) (v : I) :
    2*∑ m, (if v ∈ team code m then (1:ℕ) else 0) = Fintype.card (Masks h) := by
  have a (m : Masks h) : 2*((if v ∈ team code m then 1 else 0 : ℕ) : ℤ) = 1 + sign code m v := by
    simp only [team_iff]; rcases sign_bit code m v with l|l <;> rw [l] <;> decide
  have b := sum_congr (s₁:=univ) rfl (fun m _ => a m)
  rw [← mul_sum,sum_add_distrib,single_zero,add_zero,sum_const,nsmul_eq_mul,card_univ,mul_one] at b
  exact_mod_cast b

theorem quarter (inj : Function.Injective code) (n : v ≠ u) :
    4*∑ m, (if v ∉ team code m ∧ u ∈ team code m then (1:ℕ) else 0) =
      Fintype.card (Masks h) := by
  have a (m : Masks h) : 4*((if v ∉ team code m ∧ u ∈ team code m then 1 else 0 : ℕ) : ℤ) =
      1 + sign code m u - sign code m v - sign code m v * sign code m u := by
    simp only [team_iff]
    rcases sign_bit code m v with l|l <;> rcases sign_bit code m u with k|k <;>
      rw [l,k] <;> decide
  have b := sum_congr (s₁:=univ) rfl (fun m _ => a m)
  rw [← mul_sum,sum_sub_distrib,sum_sub_distrib,sum_add_distrib,
    single_zero,single_zero,pair_zero inj n,sum_const,nsmul_eq_mul,card_univ] at b
  simp only [sub_zero,add_zero,mul_one] at b
  exact_mod_cast b

theorem three_eighths (inj : Function.Injective code) (a : v ≠ u) (b : v ≠ w) (c : u ≠ w) :
    8*∑ m, (if v ∉ team code m ∧ (u ∈ team code m ∨ w ∈ team code m) then (1:ℕ) else 0) =
      3*Fintype.card (Masks h) := by
  have f (m : Masks h) :
      8*((if v ∉ team code m ∧ (u ∈ team code m ∨ w ∈ team code m) then 1 else 0 : ℕ) : ℤ) =
      3 + sign code m u + sign code m w - sign code m u*sign code m w -
      3*sign code m v - sign code m v*sign code m u - sign code m v*sign code m w +
        sign code m v*sign code m u*sign code m w := by
    simp only [team_iff]
    rcases sign_bit code m v with e|e <;> rcases sign_bit code m u with l|l <;>
      rcases sign_bit code m w with k|k <;> rw [e,l,k] <;> decide
  have r := sum_congr (s₁:=univ) rfl (fun m _ => f m)
  simp only [sum_sub_distrib,sum_add_distrib,← mul_sum,single_zero,pair_zero inj a,pair_zero inj b,
    pair_zero inj c,triple_zero,sum_const,nsmul_eq_mul,card_univ,mul_zero,sub_zero,add_zero] at r
  rw [mul_comm _ (3:ℤ)] at r
  exact_mod_cast r

abbrev Length (I : Type) [Fintype I] := Nat.clog 2 (Fintype.card I)
def words (I : Type) [Fintype I] : I ↪ (Fin (Length I) → Bool) :=
  Classical.choice (Function.Embedding.nonempty_of_card_le (by
    rw [Fintype.card_fun,Fintype.card_fin,Fintype.card_bool]
    exact Nat.le_pow_clog (by decide) _))

theorem menu_number (I : Type) [Fintype I] :
    Fintype.card (Masks (Length I)) ≤ 4*Fintype.card I + 2 := by
  unfold Masks
  rw [Fintype.card_fun,Fintype.card_option,Fintype.card_fin,Fintype.card_bool,pow_succ]
  by_cases k : 1 < Fintype.card I
  · have r := Nat.pow_pred_clog_lt_self 2 k
    have u := Nat.le_pow_clog (b:=2) (by decide) (Fintype.card I)
    unfold Length
    cases t : Nat.clog 2 (Fintype.card I) with
    | zero => rw [t,pow_zero] at u; omega
    | succ n => rw [t,Nat.pred_succ] at r; rw [pow_succ];omega
  have e : Length I = 0 := Nat.clog_of_right_le_one (by omega) _
  rw [e,pow_zero];omega

end
end EpsNets3D.Transversals.Choice
