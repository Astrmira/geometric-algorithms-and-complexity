module

public import EpsNetsAnalysis.Transversals.BandCover.Labels

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}


theorem weight (N i : ℕ) (t : ℝ) (p : 0 ≤ t) :
    (∑ r ∈ Icc 1 N,if r ≤ 2*2^i then t else 0) ≤ 2*(2^i*t) := by
  rw [←sum_filter,sum_const,nsmul_eq_mul,←mul_assoc]
  apply mul_le_mul_of_nonneg_right _ p
  have a : (Icc 1 N).filter (fun r => r ≤ 2*2^i) ⊆ Icc 1 (2*2^i) := by
    intro r m
    obtain ⟨v,t⟩ := mem_filter.mp m
    exact mem_Icc.mpr ⟨(mem_Icc.mp v).1,t⟩
  have b := card_le_card a
  rw [Nat.card_Icc,Nat.add_sub_cancel] at b
  exact_mod_cast b

def total (S : J → Finset I) (N : ℕ) := ∑ r ∈ Icc 1 N,(optimum S r:ℝ)

theorem costs [DecidableEq I] (g : covers S A) (m : ∀ j,(S j).card ≤ N) (l : N < 2^L)
    (p : 0 ≤ M) (b : Budget S (band S A) L M C) : M*total S N ≤ 2*C := by
  obtain ⟨c,t,u⟩ := b
  unfold Raffle.Linear at u
  choose! V y z using u
  have w (r) (h : r ∈ Icc 1 N) : (optimum S r:ℝ) ≤
      ∑ i ∈ range L,if r ≤ 2*2^i then ((V i).card:ℝ) else 0 := by
    have e := Nat.cast_le (α:=ℝ) |>.mpr (combine g m l z (mem_Icc.mp h).1)
    rw [used,Nat.cast_sum,sum_filter] at e
    exact e
  have f := sum_le_sum w
  rw [sum_comm] at f
  have a (i) (h : i ∈ range L) := (weight N i _ (Nat.cast_nonneg (V i).card)).trans
    (mul_le_mul_of_nonneg_left (y i h) (by norm_num : (0:ℝ) ≤ 2))
  apply (mul_le_mul_of_nonneg_left (f.trans (sum_le_sum a)) p).trans
  rw [←mul_sum,mul_left_comm]
  exact mul_le_mul_of_nonneg_left t (by norm_num)

end
end EpsNets3D.Transversals.BandCover
