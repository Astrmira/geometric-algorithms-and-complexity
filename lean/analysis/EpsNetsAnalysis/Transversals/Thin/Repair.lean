module

public import EpsNetsAnalysis.Transversals.Thin.Loss

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]

def Hits (M : V → X → Prop) (I : Finset V) (k : ℕ) (T : Finset V) :=
  T ⊆ I ∧ ∀ x, k ≤ (row M I x).card → ∃ i ∈ T, M i x

theorem Hits.repair (a : 0 < m) (s : J ⊆ I) (h : Hits M J (threshold m n) H) :
    ∃ T, Hits M I (threshold m (n+1)) T ∧ T.card ≤ H.card + (lost M I m n J).card := by
  let W := lost M I m n J
  have r (E) (p : E ∈ W) : E.Nonempty :=
    card_pos.mp ((threshold_pos a _).trans_le (mem_filter.mp (mem_filter.mp p).1).2)
  let f : W → V := fun E => (r E.val E.property).choose
  let Z := univ.image f
  have c : Z.card ≤ W.card := card_image_le.trans_eq (by simp)
  have z (E : W) : f E ∈ E.val := (r E.val E.property).choose_spec
  refine ⟨H ∪ Z,⟨union_subset (h.1.trans s) ?_,?_⟩,
    (card_union_le _ _).trans (Nat.add_le_add_left c _)⟩
  · intro i u
    obtain ⟨e,_,rfl⟩ := mem_image.mp u
    exact sub (mem_filter.mp (mem_filter.mp e.property).1).1 (z e)
  intro x q
  by_cases v : threshold m n ≤ (row M J x).card
  · obtain ⟨i,p,t⟩ := h.2 _ v
    exact ⟨i,mem_union_left _ p,t⟩
  rw [row_cut s] at v
  have e : row M I x ∈ W := mem_filter.mpr ⟨mem_filter.mpr
    ⟨in_views.mpr ⟨_,rfl⟩,q⟩,lt_of_not_ge v⟩
  exact ⟨f ⟨_,e⟩,mem_union_right _ (mem_image_of_mem f (mem_univ _)),(in_row.mp (z ⟨_,e⟩)).2⟩

def price (n : ℕ) := (4-tol n)/16^n

theorem price_pos (n : ℕ) : 0 < price n :=
  div_pos (by linarith [(tol_bounds n).2]) (by positivity)

theorem charge (n : ℕ) : price n*chance n + toll n ≤ price (n+1) := by
  have t : tol (n+1) = tol n/2 := by rw [tol,tol,pow_succ];ring
  have k : (32:ℝ)^n = 2^n*16^n := by rw [←mul_pow];norm_num
  have w : toll n = tol n/(64*16^n) := by rw [toll,k,tol];ring
  rw [w,price,price,t,pow_succ,chance]
  field_simp
  nlinarith [sq_nonneg (tol n)]

end
end EpsNets3D.Transversals.Thin
