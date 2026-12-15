module

public import EpsNetsAnalysis.Transversals.Oct16.Count

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

open Dyadic16

variable (p : 1 ≤ k) (S : Finset (Row b k)) (T : Finset (Query b p))

theorem tradeoff {X : ℝ} (c : 8*(2:ℝ)^k*b*k ≤ X*base^b) (h : ∀ a : Query b p,
    (∀ i ∈ S,¬takes p i a.val) → ∃ v ∈ T,bad (word v.val) (word a.val)) :
    (Fintype.card (Row b k):ℝ) ≤ 2 * (S.card+X*T.card) := by
  let M : ℝ := Fintype.card (Row b k)
  let W : ℝ := Fintype.card (Word b)
  let U : ℝ := 2^(k-1)
  have y : 0 < W := by simp [W,Word,Dir]
  have z : 0 < U := by unfold U;positivity
  have f (u : Start k) :
      8*(2:ℝ)^k * (∑ e,mass p S u e) ≤ W*(M+2*X*T.card) := by
    have a := sum_le_sum (s:=univ) fun e _ => toll p S T h u e
    rw [←mul_sum,sum_add_distrib,sum_const,card_univ,nsmul_eq_mul,←mul_sum,spent] at a
    have v : 0 < base := zero_lt_one.trans base_bounds.1
    refine a.trans ?_
    rw [mul_add W]
    exact add_le_add le_rfl (by
      apply (mul_le_mul_of_nonneg_right c (show 0 ≤ (T.card:ℝ)*(W*(2/base^b)) by positivity)).trans_eq
      field_simp)
  have g := sum_le_sum (s:=univ) fun u _ => f u
  rw [←mul_sum,sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,Nat.cast_pow,Nat.cast_ofNat,
    show (2:ℝ)^k = 2*U by unfold U;exact_mod_cast (half p).symm] at g
  have a := mul_le_mul_of_nonneg_left (start_cost p S) (by positivity : 0 ≤ 2*U)
  apply le_of_mul_le_mul_left _ (mul_pos z y)
  unfold W M at *
  linarith only [a,g]

theorem combined (c : 8*(2:ℝ)^k*b*k ≤ base^b) (h : ∀ a : Query b p,
    (∀ i ∈ S,¬takes p i a.val) → ∃ v ∈ T,bad (word v.val) (word a.val)) :
    (Fintype.card (Row b k):ℝ) ≤ 2 * (S.card+(T.card:ℝ)) := by
  have u := tradeoff p S T (X:=1) (by simpa using c) h
  simpa using u

theorem purchase (c : 8*(2:ℝ)^k*b*k ≤ base^b) (F : Finset (Site b p)) (h : Cover (broad p) F) :
    (b:ℝ)*(k+1)*2^k ≤ F.card := by
  have a := combined p F.toLeft F.toRight c (by
    intro j l
    obtain ⟨i,m,e⟩ := h (.inr j)
    rcases i with i|q
    · exact (l i (mem_toLeft.mpr m) e).elim
    exact ⟨q,mem_toRight.mpr m,e⟩)
  rw [←Nat.cast_add,card_toLeft_add_card_toRight,row_count b p] at a
  push_cast at a
  linarith only [a]

theorem labels_only (a : 1 ≤ b) : lp (narrow (b:=b) p) ≤ 8*2^k := by
  let M : ℝ := Fintype.card (Row b k)
  have m : 0 < M := by unfold M;rw [row_count b p];positivity
  let w := fun _ : Row b k => 8*(2:ℝ)^k/M
  let v : Site b p → ℝ := Sum.elim w (fun _ => 0)
  have q : ∀ i,0 ≤ v i := by
    rintro (i|j)
    · change 0 ≤ 8*(2:ℝ)^k/M
      positivity
    exact le_rfl
  have f : Lim (narrow p) v := by
    intro j
    rw [load,sum_filter,Fintype.sum_sum_type]
    cases j with
    | inl i =>
      simp only [v,Sum.elim_inl,Sum.elim_inr,w,ite_self,sum_const_zero,add_zero]
      rw [sum_congr rfl (g:=fun _ => 8*(2:ℝ)^k/M) (fun _ _ => ite_eq_left (by trivial)),
        sum_const,card_univ,nsmul_eq_mul]
      change 1 ≤ M * (8*2^k/M)
      rw [mul_div_cancel₀ _ m.ne']
      linarith [one_le_pow₀ (by norm_num : (1:ℝ)≤2) (n:=k)]
    | inr j =>
      have u : M ≤ 8*(2:ℝ)^k * Dyadic16.count (takes p) j.val := by
        unfold M
        exact_mod_cast j.property
      simp only [v,Sum.elim_inl,Sum.elim_inr,ite_self,sum_const_zero,add_zero]
      rw [←sum_filter]
      unfold w
      rw [sum_const,nsmul_eq_mul,←mul_div_assoc,le_div_iff₀ m,one_mul,mul_comm]
      exact u
  apply (total_le q f).trans_eq
  rw [Fintype.sum_sum_type]
  simp only [v,Sum.elim_inl,Sum.elim_inr,w,sum_const_zero,add_zero,sum_const,card_univ,nsmul_eq_mul]
  exact mul_div_cancel₀ _ m.ne'

end
end EpsNets3D.Transversals.Oct16
