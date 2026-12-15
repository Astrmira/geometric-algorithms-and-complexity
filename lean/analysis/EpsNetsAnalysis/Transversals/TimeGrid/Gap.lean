module

public import EpsNetsAnalysis.Transversals.TimeGrid.Marks

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


/-- 从最后一次损失向前截取。两段之间留下的空隙足以支付下一段的开销。 -/
theorem gap_sum [DecidableEq I] (g : Sparse f A w h)
    (p : 0 ≤ M) (d : 0 ≤ w) (b : M*h ≤ W) (r : W ≤ D)
    (m : ∀ x ∈ A,∃ k,k < f x ∧ M*((f x:ℝ)-k) ≤ D ∧
      ∀ y ∈ A,f y ≤ k → M*((f x:ℝ)-k)+W ≤ (f x:ℝ)-f y)
    (j : ℕ) (e : ∀ x ∈ A,f x ≤ j) :
    M*A.card ≤ w*(2*(D:ℝ)+j) := by
  induction j using Nat.strong_induction_on generalizing A with
  | ind j ih =>
    rcases A.eq_empty_or_nonempty with u|u
    · rw [u,card_empty,Nat.cast_zero,mul_zero];positivity
    obtain ⟨x,t,v⟩ := exists_max_image A f u
    obtain ⟨k,q,a,c⟩ := m x t
    let L := A.filter fun y => f y ≤ k
    let R := A.filter fun y => ¬f y ≤ k
    have sl : L ⊆ A := filter_subset ..
    have y := g R (filter_subset ..) k (f x) q.le (fun z n =>
      ⟨(not_le.mp (mem_filter.mp n).2).le,v _ (mem_filter.mp n).1⟩)
    have z : M*R.card ≤ w*(M*((f x:ℝ)-k)+W) := by
      apply (mul_le_mul_of_nonneg_left y p).trans
      rw [mul_left_comm]
      apply mul_le_mul_of_nonneg_left _ d
      linarith
    have eq : (L.card:ℝ)+R.card = A.card := by
      exact_mod_cast (show L.card+R.card=A.card from card_filter_add_card_filter_not ..)
    rw [←eq,mul_add]
    rcases L.eq_empty_or_nonempty with l|l
    · rw [l,card_empty,Nat.cast_zero,mul_zero,zero_add]
      exact z.trans (mul_le_mul_of_nonneg_left
        (by linarith [Nat.cast_nonneg (α:=ℝ) j]) d)
    obtain ⟨y,o,i⟩ := exists_max_image L f l
    have f₀ := (mem_filter.mp o).2
    have u := c y (sl o) f₀
    have h₀ := ih (f y) (f₀.trans_lt (q.trans_le (e x t))) (g.restrict sl)
      (fun z n => by
        obtain ⟨b,a,u,l⟩ := m z (sl n)
        exact ⟨b,a,u,fun r t => l r (sl t)⟩) i
    apply (add_le_add h₀ z).trans
    rw [←mul_add]
    exact mul_le_mul_of_nonneg_left (by linarith [show (f x:ℝ) ≤ j from Nat.cast_le.mpr (e x t)]) d

theorem Marks.lost_bound (g : Marks R f A D K W z) (u : Sparse f A w h)
    (p : 0 ≤ M) (d : 0 ≤ w) (b : M*h ≤ W) (r : W ≤ D)
    (c : z ≤ D) (l : 0 ≤ W) (y : K ≤ W) :
    M*(A.filter (lost M W z f R)).card ≤ 3*w*D := by
  let U := A.filter (lost M W z f R)
  have a : U ⊆ A := filter_subset ..
  rw [show 3*w*D=w*(2*(D:ℝ)+D) by ring]
  refine gap_sum (u.restrict a) p d b r ?_ D (fun x t => (g.times x (a t)).le)
  intro x t
  obtain ⟨k,o,j,e⟩ := g.jump (a t) l y (mem_filter.mp t).2
  exact ⟨k,o,j.trans c,fun y v => e y (a v)⟩

end
end EpsNets3D.Transversals.TimeGrid
