module

public import EpsNetsAnalysis.Transversals.Remaining.LayerSlope

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def energy (k : ℕ) := (k:ℝ)*(2-k)/2
def gain (k : ℕ) := (1-2*(k:ℝ))/2

theorem energy_change (k : ℕ) : energy (k+1)-energy k = gain k := by
  simp only [energy,gain,Nat.cast_add,Nat.cast_one]
  ring

theorem gain_change (k : ℕ) : gain (k+1)-gain k = -1 := by
  simp only [gain,Nat.cast_add,Nat.cast_one]
  ring

def tally (b : Selector v) (r : ℕ) (p : A) (S : Finset A) :=
  bend (Fintype.card A) r S.card +
   ∑ T : Parts A 3, if p ∈ T.val then onLayer b T r * energy (T.val ∩ S).card else 0

def diffTally (b : Selector v) (r : ℕ) (p q : A) (S : Finset A) :=
  slope (Fintype.card A) r S.card +
   ∑ T : Parts A 3, if p ∈ T.val ∧ q ∈ T.val then onLayer b T r * gain (T.val ∩ S).card else 0

omit [Fintype A] in
theorem inter_add {i : A} (u : i ∉ S) (T : Finset A) :
    (T ∩ insert i S).card = (T ∩ S).card + if i ∈ T then 1 else 0 := by
  by_cases n : i ∈ T
  · rw [ite_eq_left n,show T ∩ insert i S = insert i (T ∩ S) by ext;simp;grind,
      card_insert_of_notMem (fun a => u (mem_inter.mp a).2)]
  rw [ite_eq_right n,show T ∩ insert i S = T ∩ S by ext;simp;grind,add_zero]

theorem tally_diff (b : Selector v) (r : ℕ) (p : A) (u : q ∉ S) :
    tally b r p (insert q S) - tally b r p S = diffTally b r p q S := by
  unfold tally diffTally
  rw [card_insert_of_notMem u,add_sub_add_comm,← sum_sub_distrib]
  congr 1
  refine sum_congr rfl fun T _ => ?_
  rw [inter_add u]
  by_cases e : p ∈ T.val
  · by_cases l : q ∈ T.val
    · simp only [e,l,ite_true,true_and,← mul_sub,energy_change]
    simp [e,l]
  simp [e]

theorem diff_change (b : Selector v) (r : ℕ) (p q : A) {i : A} (u : i ∉ S)
    (n : S.card+3 ≤ Fintype.card A) :
    diffTally b r p q (insert i S) - diffTally b r p q S =
      curve (Fintype.card A) r S.card -
      ∑ T : Parts A 3, if p ∈ T.val ∧ q ∈ T.val ∧ i ∈ T.val then onLayer b T r else 0 := by
  unfold diffTally
  rw [card_insert_of_notMem u,add_sub_add_comm,slope_step n,← sum_sub_distrib,
    sub_eq_add_neg (curve ..),← sum_neg_distrib]
  congr 1
  refine sum_congr rfl fun T _ => ?_
  rw [inter_add u]
  by_cases e : p ∈ T.val
  · by_cases l : q ∈ T.val
    · by_cases w : i ∈ T.val
      · simp only [e,l,w,ite_true,true_and,← mul_sub,gain_change,mul_neg_one]
      simp [e,l,w]
    simp [e,l]
  simp [e]

end
end EpsNets3D.Transversals.Records
