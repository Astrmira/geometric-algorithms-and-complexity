module

public import EpsNetsAnalysis.Transversals.Proof17.SingleTile

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

variable {B : Type} [Fintype B] {d : ℕ}

omit [Fintype A] in
theorem row_coeff (G : Gallery A B d) (r : ℕ) :
    (∑ i, ((X:Poly)^(G.lower i).card).coeff r) = (Fintype.card (G.row r) : ℝ) := by
  simp only [coeff_X_pow]
  rw [sum_boole,Fintype.card_subtype (fun i => (G.lower i).card = r)]
  congr 2
  ext
  simp [eq_comm]

theorem monotone_loss (G : Gallery A B d) (h : 2*r ≤ d+1) :
    0 ≤ ∑ i, acc 4 r (X^(G.lower i).card * Y^5) := by
  have t (n) : acc 4 r (X^n * Y^5) = ((X:Poly)^n - X*X^n).coeff r := by
    rw [show (X:Poly)^n * Y^5 = (Y*X^n)*Y^4 by ring,cancel_pow 0 r 4,plain,Y,sub_mul,one_mul]
  simp_rw [t,coeff_sub]
  rw [sum_sub_distrib,row_coeff]
  cases r with
  | zero =>
    simp only [coeff_X_mul_zero,sum_const_zero,sub_zero]
    positivity
  | succ r =>
    simp_rw [coeff_X_mul]
    rw [row_coeff]
    have e := increasing (k:=r) G (show 2*r < d by omega)
    exact sub_nonneg.mpr (Nat.cast_le.mpr e)

theorem miss_nonnegative (g : General v univ) (n : 2*r+4 ≤ S.card) :
    0 ≤ ∑ D ∈ S.powerset, pay S r D * missed v S (S \ D) := by
  unfold missed
  simp_rw [mul_sum]
  rw [sum_comm]
  refine sum_nonneg fun p m => ?_
  have a := removed_general (p:=p) g (notMem_erase p S)
  have b := general_tuple g (x:=(Subtype.val : S.erase p → A)) Subtype.val_injective
  obtain ⟨G,h⟩ := Gale.partition b a rfl
  rw [invisible_one g m G h]
  apply monotone_loss
  rw [Fintype.card_coe]
  have := card_erase_add_one m
  omega

/-- 三维浅层有向面数界。删点算子把凸包面数转为所求的前缀和，
    被遮住的顶点逐个贡献非负的相邻层之差。 -/
theorem shallow : Welzl3 := by
  intro A _ _ v g b S r n
  have e := filtered S r (boundary b) (missed v S) n (fun _ u l => true_count g b u l)
  rw [boundary_avg] at e
  exact le_trans (le_add_of_nonneg_right (mul_nonneg (by norm_num) (miss_nonnegative g n))) e.le

end
end EpsNets3D.Transversals.Records.Prefix
