module

public import EpsNetsAnalysis.Transversals.TimeGrid.Cluster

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


theorem Sparse.small (r : Sparse f A w h) (s : Y ⊆ A) (p : 0 ≤ M)
    (e : 0 ≤ w) (t : 0 ≤ u+M*h) (v : ∀ x ∈ Y,∀ y ∈ Y,M*((f y:ℝ)-f x) ≤ u) :
    M*Y.card ≤ w*(u+M*h) := by
  rcases Y.eq_empty_or_nonempty with q|q
  · simp only [q,card_empty,Nat.cast_zero,mul_zero]
    exact mul_nonneg e t
  obtain ⟨x,a,b⟩ := exists_min_image Y f q
  obtain ⟨y,c,d⟩ := exists_max_image Y f q
  have m := r Y s (f x) (f y) (b y c) (fun j g => ⟨b j g,d j g⟩)
  apply (mul_le_mul_of_nonneg_left m p).trans
  rw [mul_left_comm,mul_add]
  exact mul_le_mul_of_nonneg_left (add_le_add_left (v x a y c) _) e

theorem Marks.two_windows [DecidableEq I] (g : Marks R f A D K W z)
    (c : Step n B M K W δ) (r : Sparse f A w h)
    (u : 0 ≤ w) (b : 0 ≤ h) (k : M*h ≤ ((n*B:ℕ):ℝ))
    (v : ∀ x ∈ A,Retained n B a M K W δ z f R x) :
    M*A.card ≤ 258*w*((n*B:ℕ):ℝ) := by
  rcases A.eq_empty_or_nonempty with q|q
  · rw [q,card_empty,Nat.cast_zero,mul_zero];positivity
  have p : 0 ≤ M := by linarith [c.cap]
  obtain ⟨x,q₁,e₁⟩ := exists_min_image A f q
  obtain ⟨y,q₂,e₂⟩ := exists_max_image A f q
  let m := 128*((n*B:ℕ):ℝ)
  let L := A.filter fun j => M*((f j:ℝ)-f x) ≤ m
  let U := A.filter fun j => M*((f y:ℝ)-f j) ≤ m
  have t : A ⊆ L ∪ U := by
    intro j a
    rcases g.cluster c q₁ a q₂ (v x q₁) (v j a) (v y q₂) with l|l
    · exact mem_union_left _ (mem_filter.mpr ⟨a,l⟩)
    exact mem_union_right _ (mem_filter.mpr ⟨a,l⟩)
  have left (i) (l : i ∈ L) (j) (s : j ∈ L) : M*((f j:ℝ)-f i) ≤ m := by
    exact le_trans (mul_le_mul_of_nonneg_left (sub_le_sub_left
      (Nat.cast_le.mpr (e₁ i (mem_filter.mp l).1)) _) p) (mem_filter.mp s).2
  have right (i) (l : i ∈ U) (j) (s : j ∈ U) : M*((f j:ℝ)-f i) ≤ m := by
    exact le_trans (mul_le_mul_of_nonneg_left (sub_le_sub_right
      (Nat.cast_le.mpr (e₂ j (mem_filter.mp s).1)) _) p) (mem_filter.mp l).2
  have h₀ : 0 ≤ m+M*h := by unfold m;positivity
  have l := r.small (filter_subset ..) p u h₀ left
  have e := r.small (filter_subset ..) p u h₀ right
  have d : (A.card:ℝ) ≤ L.card+U.card := by exact_mod_cast (card_le_card t).trans (card_union_le ..)
  unfold m at l e
  linarith only [l,e,mul_le_mul_of_nonneg_left d p,mul_le_mul_of_nonneg_left k u]

end
end EpsNets3D.Transversals.TimeGrid
