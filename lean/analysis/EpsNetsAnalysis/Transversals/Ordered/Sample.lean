module

public import EpsNetsAnalysis.Transversals.Ordered.Rate

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


open LocalSample Real Shallow

variable {C : Type} [Fintype I] [Fintype J] [DecidableEq J] [DecidableEq C] [Nonempty I]
    {tag : J → C} {ord : C → I → κ} {U : C → Finset I} {G : J → Finset I}
    {b h c : ℕ} {A : I → Test 4} {t : ℝ}

theorem Pieces.sample (g : Pieces F tag ord U s (h*b)) (a : 0 < l) (e : 1 ≤ h) (v : 1 ≤ b)
    (p0 : Fintype.card I ≤ 2^(16*b) ∨ Fintype.card J ≤ 2^(16*b))
    (hi : ∀ j, Strict A (G j)) (sub : ∀ j,F j ⊆ G j)
    (y : ∀ j,4^(s+1)*l ≤ (F j).card) :
    ∃ V : Finset I, (V.card:ℝ) ≤ rate s h*(1+log b) * (Fintype.card I:ℝ)/l + 1 ∧
      ∀ j,∃ i ∈ V,i ∈ G j := by
  obtain ⟨B,T,w,k,u⟩ := representatives g a p0 y
  let H := univ.image G
  have strict : ∀ S ∈ H,Strict A S := by
    intro S m
    obtain ⟨j,_,rfl⟩ := mem_image.mp m
    exact hi j
  have cov : ∀ S ∈ H,∃ i ∈ B,l ≤ (S ∩ T i).card := by
    intro S m
    obtain ⟨j,_,rfl⟩ := mem_image.mp m
    obtain ⟨i,r,f⟩ := u j
    rw [inter_comm] at f
    exact ⟨i,r,f.trans (card_le_card (inter_subset_inter (sub j) (Subset.refl _)))⟩
  have cap : (B.card:ℝ)*l ≤ (overhead s h * (b:ℝ)^(s+2))*Fintype.card I := by
    apply le_trans _ (mul_le_mul_of_nonneg_right (price_le s h v) (Nat.cast_nonneg _))
    rw [mul_assoc _ ((h:ℝ)*b)]
    exact_mod_cast w
  obtain ⟨V,n,r⟩ := net le_rfl a (by positivity : 0 < 4^(s+1))
    (one_le_mul_of_one_le_of_one_le (overhead_one s e)
      (one_le_pow₀ (show (1:ℝ) ≤ b by exact_mod_cast v))) strict B T k cap cov
  rw [Nat.cast_pow,Nat.cast_ofNat] at n
  exact ⟨V,n.trans (add_le_add_left (div_le_div_of_nonneg_right
    (mul_le_mul_of_nonneg_right (rate_le s e v) (Nat.cast_nonneg _)) (Nat.cast_nonneg _)) _),
    fun j => r _ (mem_image_of_mem _ (mem_univ j))⟩

end
end EpsNets3D.Transversals.Ordered
