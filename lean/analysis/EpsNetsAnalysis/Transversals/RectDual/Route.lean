module

public import EpsNetsAnalysis.Transversals.Grid.Sizes
public import EpsNetsAnalysis.Transversals.Multi.Sites

@[expose] public section

namespace EpsNets3D.Transversals.RectDual
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Multi Real
variable {α ρ : Type} {R : ρ → α → Prop} {N r m n d k : ℕ} {t : ℝ}


variable {L : Finset (Label × ℕ)} {f : Label × ℕ → α} {q : Cell → ρ}

theorem count_slots (sub : L ⊆ labels d ×ˢ range m) (e : L.card=N)
    (inj : Set.InjOn f ↑L) (D : 1 ≤ d) (p : 0 < N)
    (test : ∀ z ∈ L, ∀ c ∈ cells d,R (q c) (f z) ↔ hit d c z.1)
    {V : Finset α} (v : StrongNetAtLeast R ((r:ℝ)/N) (L.image f) V) :
    N ≤ V.card*m+2^(d-1)*r := by
  let S := L.filter fun z => f z ∈ V
  let A := S.image Prod.fst
  have ac : A.card ≤ V.card := by
    have u : S.image f ⊆ V := by
      intro x t
      obtain ⟨i,j,rfl⟩ := mem_image.mp t
      exact (mem_filter.mp j).2
    have c := card_le_card u
    rw [card_image_of_injOn (inj.mono (filter_subset _ _ : S ⊆ L))] at c
    exact card_image_le.trans c
  obtain ⟨Q,c,b,no,yes⟩ := paths_cover D A
  let G := fun t => L.filter fun z => hit d t z.1
  have small (t) (u : t ∈ Q) : (G t).card ≤ r := by
    have a : (G t).image f ⊆ (L.image f).filter (R (q t)) := by
      intro x y
      obtain ⟨z,g,rfl⟩ := mem_image.mp y
      obtain ⟨l,h⟩ := mem_filter.mp g
      exact mem_filter.mpr ⟨mem_image_of_mem _ l,(test z l t (c u)).mpr h⟩
    have cap := card_le_card a
    rw [card_image_of_injOn (inj.mono (filter_subset _ _ : G t ⊆ L))] at cap
    by_contra! g
    have low := g.le.trans cap
    obtain ⟨x,m,y⟩ := v.2 (q t) (by
      rw [card_image_of_injOn inj,e,div_mul_cancel₀ _ (by positivity)]
      exact_mod_cast low)
    obtain ⟨z,l,rfl⟩ := mem_image.mp (v.1 m)
    exact no t u z.1 (mem_product.mp (sub l)).1 ((test z l t (c u)).mp y)
      (mem_image_of_mem _ (show z ∈ S from mem_filter.mpr ⟨l,m⟩))
  have cov : L ⊆ (A ×ˢ range m) ∪ Q.biUnion G := by
    intro i t
    obtain ⟨l,p⟩ := mem_product.mp (sub t)
    by_cases x : i.1 ∈ A
    · exact mem_union_left _ (mem_product.mpr ⟨x,p⟩)
    obtain ⟨z,g,w⟩ := yes _ l x
    exact mem_union_right _ (mem_biUnion.mpr ⟨z,g,mem_filter.mpr ⟨t,w⟩⟩)
  rw [←e]
  apply ((card_le_card cov).trans (card_union_le ..)).trans
  rw [card_product,card_range]
  exact Nat.add_le_add (Nat.mul_le_mul_right _ ac)
    ((card_biUnion_le_card_mul _ _ r small).trans (Nat.mul_le_mul_right _ b))

theorem copies (N : ℕ) (l : 0 < k) :
    ∃ m : ℕ,N ≤ k*m ∧ m*min N k ≤ 2*N := by
  refine ⟨N/k+1,?_,?_⟩
  · rw [Nat.mul_comm]
    exact ((Nat.div_lt_iff_lt_mul l).mp (show N/k < N/k+1 by omega)).le
  rw [add_mul,one_mul]
  have c := (Nat.mul_le_mul_left (N/k) (min_le_right N k)).trans (Nat.div_mul_le_self N k)
  omega


end
end EpsNets3D.Transversals.RectDual
