module

public import EpsNetsAnalysis.Transversals.Progress.Marks

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

abbrev Word (h : ℕ) := Fin (8*h) → Bool
variable {h : ℕ}

def same (x y : Word h) := (univ.filter fun i => x i = y i).card
def close (x : Word h) := univ.filter fun y => 6*h ≤ same x y

-- 给每个相同位乘三。全立方体上的总权重按坐标相乘。
theorem weight_sum (x : Word h) : ∑ y : Word h, 3^(same x y) = (4:ℕ)^(8*h) := by
  let f := fun (i : Fin (8*h)) (y : Bool) => if x i = y then (3:ℕ) else 1
  have g (y : Word h) : 3^same x y = ∏ i, f i (y i) := by
    unfold f same
    rw [← prod_filter,prod_const]
  have s (i : Fin (8*h)) : ∑ y, f i y = 4 := by
    rw [Fintype.sum_bool]
    unfold f
    cases x i <;> decide
  simp_rw [g,← Fintype.prod_sum f,s,prod_const,card_univ,Fintype.card_fin]

theorem ball_size (p : 0 < h) (x : Word h) :
    2^h*(close x).card < Fintype.card (Word h) := by
  have w : (close x).card * 3^(6*h) ≤ 4^(8*h) := by
    have t := sum_le_sum (s:=close x) (f:=fun _ => 3^(6*h)) (g:=fun y => 3^same x y)
      (fun y m => Nat.pow_le_pow_right (by decide) (mem_filter.mp m).2)
    rw [sum_const,smul_eq_mul] at t
    rw [← weight_sum x]
    exact t.trans (sum_le_sum_of_subset (subset_univ _))
  unfold Word
  rw [Fintype.card_fun,Fintype.card_fin,Fintype.card_bool]
  have a : 2^h * 4^(8*h) < 2^(8*h)*3^(6*h) := by
    rw [pow_mul,pow_mul,pow_mul,← mul_pow,← mul_pow]
    exact Nat.pow_lt_pow_left (by decide) p.ne'
  exact Nat.lt_of_mul_lt_mul_right (by rw [mul_assoc];exact (Nat.mul_le_mul_left (2^h) w).trans_lt a)

def Far (S : Finset (Word h)) := ∀ x ∈ S, ∀ y ∈ S, x ≠ y → same x y < 6*h

theorem fresh (p : 0 < h) {S : Finset (Word h)} (s : S.card < 2^h) :
    ∃ y, ∀ x ∈ S, same x y < 6*h := by
  have t : (S.biUnion close).card < Fintype.card (Word h) := by
    have e : 2^h * (S.biUnion close).card ≤ S.card * Fintype.card (Word h) := by
      refine (Nat.mul_le_mul_left _ card_biUnion_le).trans ?_
      rw [mul_sum]
      simpa using sum_le_sum (s:=S) (fun x _ => (ball_size p x).le)
    exact Nat.lt_of_mul_lt_mul_left (e.trans_lt
      (Nat.mul_lt_mul_of_pos_right s Fintype.card_pos))
  obtain ⟨y,_,n⟩ := exists_mem_notMem_of_card_lt_card (t.trans_eq card_univ.symm)
  exact ⟨y,fun x m => lt_of_not_ge fun k => n (mem_biUnion.mpr
    ⟨x,m,mem_filter.mpr ⟨mem_univ _,k⟩⟩)⟩

end
end EpsNets3D.Transversals.Parametric
