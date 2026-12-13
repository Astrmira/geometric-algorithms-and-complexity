module

public import EpsNetsAnalysis.Transversals.Nodes.Small
public import EpsNetsAnalysis.Transversals.Rank.Fix

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

variable {I : Type} [Fintype I] {c : Bool}

theorem narrow (h : 2 ≤ k) (g : Fintype.card I < 512*k)
    (q : k ≤ Fintype.card I) (c : Bool) :
    Fintype.card I-k+1 ≤ 131072 * level (sym I k) c := by
  let r := Fintype.card I-k
  let l := r/512
  have z := (level_spec (sym I k) c).1
  by_cases e : r < 1024
  · unfold r at e;omega
  have p : 2 ≤ l := by unfold l;omega
  have a : l ≤ k := by unfold l r;omega
  obtain ⟨A,_,v⟩ := exists_subset_card_eq
    (show r+l ≤ (univ : Finset I).card by rw [card_univ];unfold r;omega)
  have t := padding (A:=A) c (l:=l) (k:=k) (by omega) (by omega) (by omega) q (by unfold r at *;omega)
  have b : 512*l ≤ Fintype.card A := by rw [Fintype.card_coe,v];unfold l;omega
  have w := wide A p b c
  have u : 16*l ≤ 2048*level (sym A l) c := by
    by_contra! f
    nlinarith only [w,Nat.mul_le_mul_right l b,Nat.mul_self_lt_mul_self f,Nat.zero_le (l^2)]
  have y : r+1 ≤ 1024*l := by unfold l;omega
  unfold r at y
  omega

/-- 对称实例的下界，对任意 n,k 联合有效。两边平方，避免实数开方取整。 -/
theorem lower (I : Type) [Fintype I] (h : 2 ≤ k) (q : k ≤ Fintype.card I) (c : Bool) :
    min (Fintype.card I*k) ((Fintype.card I-k+1)^2) ≤
      (131072 * level (sym I k) c)^2 := by
  rcases lt_or_ge (Fintype.card I) (512*k) with a|a
  · exact min_le_of_right_le (Nat.pow_le_pow_left (narrow h a q c) _)
  exact min_le_of_left_le ((wide I h a c).le.trans (Nat.pow_le_pow_left (by omega) _))

end
end EpsNets3D.Transversals.Rank
