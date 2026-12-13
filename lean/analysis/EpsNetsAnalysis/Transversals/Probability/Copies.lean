module

public import EpsNetsAnalysis.Transversals.Probability.Sparse
public import EpsNetsAnalysis.Transversals.Probability.Pasch

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] [DecidableEq I]

def copies (I : Type) [Fintype I] [DecidableEq I] := univ.filter (@Pasch I)

theorem copies_mem {F : Finset (Triple I)} : F ∈ copies I ↔ Pasch F :=
  mem_filter.trans (and_iff_right (mem_univ _))

theorem copies_min :
    (Fintype.card I).choose 6 ≤ (copies I).card := by
  have h : (univ : Finset I).powersetCard 6 ⊆ (copies I).image sitesOf := by
    intro S s
    have k := (mem_powersetCard.mp s).2
    let t := (Fintype.equivFinOfCardEq (show Fintype.card ↥S = 6 by rwa [Fintype.card_coe])).symm
    let f : Fin 6 ↪ I := ⟨fun i => (t i).val,Subtype.val_injective.comp t.injective⟩
    refine mem_image.mpr ⟨copy f,copies_mem.mpr ⟨f,rfl⟩,?_⟩
    rw [copy_sites]
    apply eq_of_subset_of_card_le
    · intro i hi
      obtain ⟨j,_,rfl⟩ := mem_map.mp hi
      exact (t j).property
    rw [card_map,card_univ,Fintype.card_fin,k]
  have eq := (card_le_card h).trans card_image_le
  rwa [card_powersetCard,card_univ] at eq

theorem copies_max (n : 0 < Fintype.card I) :
    (copies I).card ≤ 7 * (Fintype.card I)^6 * 2^(2^6:ℕ) := by
  have h := support_count n (copies I) ∅ 6 (fun F hf => by
    rw [sdiff_empty,(copies_mem.mp hf).six])
  rwa [card_empty,zero_add] at h

theorem copies_lower (n : 12 ≤ Fintype.card I) :
    (Fintype.card I:ℝ)^6 ≤ (46080:ℝ) * (copies I).card := by
  have h := binom_lower (k := 6) n
  norm_num [Nat.factorial] at h
  exact h.trans (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr copies_min) (by norm_num))

def overlap (j : ℕ) := if j = 0 then 1 else shared j

theorem overlap_le (j : ℕ) : overlap j ≤ 6 := by unfold overlap shared;split_ifs <;> omega
theorem overlap_main {j : ℕ} (h : j ≤ 4) : 3*j ≤ 2*overlap j := by
  unfold overlap shared
  split_ifs <;> omega

omit [Fintype I] in
theorem pair_sites {F G : Finset (Triple I)} (f : Pasch F) (g : Pasch G)
    (meet : ¬Disjoint (sitesOf F) (sitesOf G)) :
    (sitesOf G \ sitesOf F).card ≤ 6-overlap (F ∩ G).card := by
  have low : overlap (F ∩ G).card ≤ (sitesOf G ∩ sitesOf F).card := by
    unfold overlap
    split
    · rw [inter_comm]
      exact card_pos.mpr (not_disjoint_iff_nonempty_inter.mp meet)
    apply le_trans (f.share (inter_subset_left (s₂ := G)))
    apply card_le_card
    intro i hi
    obtain ⟨e,v,m⟩ := mem_sites.mp hi
    obtain ⟨a,b⟩ := mem_inter.mp v
    exact mem_inter.mpr ⟨mem_sites.mpr ⟨e,b,m⟩,mem_sites.mpr ⟨e,a,m⟩⟩
  have sum := card_sdiff_add_card_inter (sitesOf G) (sitesOf F)
  rw [g.six] at sum
  omega

def multiplicity (j : ℕ) : ℝ :=
  ((6-overlap j:ℕ)+1:ℝ) * 2^(2^(6+(6-overlap j)):ℕ)

theorem multiplicity_pos (j : ℕ) : 0 < multiplicity j := by unfold multiplicity;positivity

theorem pair_count (n : 0 < Fintype.card I) {F : Finset (Triple I)} (f : Pasch F)
    {Y : Finset (Finset (Triple I))} (h : ∀ G ∈ Y, Pasch G ∧
      ¬Disjoint (sitesOf F) (sitesOf G)) (j : ℕ) (same : ∀ G ∈ Y, (F ∩ G).card = j) :
    (Y.card:ℝ) ≤ multiplicity j * (Fintype.card I:ℝ)^(6-overlap j) := by
  have c := support_count n Y (sitesOf F) (6-overlap j) fun G m =>
    by rw [←same G m];exact pair_sites f (h G m).1 (h G m).2
  rw [f.six] at c
  unfold multiplicity
  rw [mul_right_comm]
  exact_mod_cast c

end
end EpsNets3D.Transversals.Prob
