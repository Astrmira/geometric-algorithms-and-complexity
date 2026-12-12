module

public import EpsNetsAnalysis.BinaryGrid

@[expose] public section

namespace EpsNets3D.BinaryGrid
noncomputable section
open scoped Classical
open Finset

/-- 同一组点的若干个互不干扰的副本。局部阈值按全局重数换算。 -/
theorem independent_copies {α ρ κ : Type} {ranges : ρ → α → Prop}
    {t M : ℕ} (P : ℕ → Finset α) (test : ℕ → κ → ρ)
    (size : ∀ i, (P i).card = M)
    (sep : ∀ i j, i ≠ j → Disjoint (P i) (P j))
    (iso : ∀ i j, i ≠ j → ∀ q, ∀ x ∈ P j, ¬ ranges (test i q) x)
    {ε L : ℝ} (hard : ∀ i N, StrongNet (fun q => ranges (test i q)) (ε*t) (P i) N → L ≤ N.card) :
    let U := (range t).biUnion P
    U.card = t*M ∧ ∀ N, StrongNet ranges ε U N → (t:ℝ)*L ≤ N.card := by
  let U := (range t).biUnion P
  have hU : U.card = t*M := by
    unfold U
    rw [card_biUnion (fun i _ j _ h => sep i j h)]
    simp [size]
  refine ⟨hU,?_⟩
  intro N hN
  let part := fun i => N ∩ P i
  have hp : ∀ i ∈ range t, L ≤ ((part i).card : ℝ) := by
    intro i hi
    apply hard i
    refine ⟨inter_subset_right,?_⟩
    intro q hq
    have sub : P i ⊆ U := fun x hx => mem_biUnion.mpr ⟨i,hi,hx⟩
    have hbig : ε*U.card < ((U.filter (ranges (test i q))).card : ℝ) := by
      rw [hU, Nat.cast_mul,← mul_assoc,← size i]
      exact hq.trans_le (Nat.cast_le.mpr (card_le_card (filter_subset_filter _ sub)))
    obtain ⟨x,hx,hr⟩ := hN.2 (test i q) hbig
    obtain ⟨j,hj,hx'⟩ := mem_biUnion.mp (hN.1 hx)
    have he : i = j := by_contra fun h => iso i j h q x hx' hr
    exact ⟨x,mem_inter.mpr ⟨hx,he.symm ▸ hx'⟩,hr⟩
  have hpart : (↑(range t) : Set ℕ).PairwiseDisjoint part := by
    intro i _ j _ h
    exact (sep i j h).mono inter_subset_right inter_subset_right
  have sub : (range t).biUnion part ⊆ N := by
    intro x hx
    obtain ⟨i,_,hx'⟩ := mem_biUnion.mp hx
    exact (mem_inter.mp hx').1
  have h := card_le_card sub
  rw [card_biUnion hpart] at h
  have h' := sum_le_sum hp
  rw [sum_const,card_range,nsmul_eq_mul] at h'
  exact h'.trans (by exact_mod_cast h)

/-- 深度零是单点表。保留它使同心圆盘的基准也能沿用复制引理。 -/
theorem labels_zero : labels 0 = {(0,0,0)} := by
  ext r
  obtain ⟨i,a,b⟩ := r
  simp only [mem_labels,mem_singleton,Prod.mk.injEq]
  by_cases h : i = 0
  · simp [h]
  · simp [h]

theorem labels_lower (d : ℕ) : ((d:ℝ)+1)*2^d ≤ 4*((labels d).card : ℝ) := by
  by_cases h : d = 0
  · simp [h,labels_zero]
  have hc : 4*((labels d).card : ℝ) = (d+3:ℝ)*2^d := by
    exact_mod_cast labels_card (show 1 ≤ d by omega)
  rw [hc]; exact mul_le_mul_of_nonneg_right (by linarith) (by positivity)

theorem Represents.half {α ρ : Type} {ranges : ρ → α → Prop} {d : ℕ} {p : Label → α}
    (rep : Represents ranges d p) {ε : ℝ} (he : 0 ≤ ε) (hs : ε*2^d ≤ 1/2)
    (N : Finset α) (hN : StrongNet ranges ε ((labels d).image p) N) :
    ((labels d).card : ℝ) / 2 ≤ N.card := by
  by_cases h : d = 0
  · subst d
    obtain ⟨A,hA⟩ := rep (0,0) (by simp)
    have ha := (hA (0,0,0) (by simp)).mpr (corner_hit 0 (0,0,0))
    obtain ⟨x,hx,_⟩ := hN.2 A (by simp [labels_zero,filter_singleton,ha]; norm_num at hs; linarith)
    have hpos : (1:ℝ) ≤ N.card := by exact_mod_cast (card_pos.mpr ⟨x,hx⟩)
    simp [labels_zero]; linarith
  apply le_trans _ (rep.bound (by omega) he N hN)
  have e : ε*2^(d-1) ≤ 1/2 := (mul_le_mul_of_nonneg_left
    (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) (Nat.sub_le d 1)) he).trans hs
  linarith only [mul_le_mul_of_nonneg_left e (Nat.cast_nonneg (α := ℝ) (labels d).card)]

theorem Represents.copies {α ρ : Type} {ranges : ρ → α → Prop} {d t : ℕ}
    (p : ℕ → Label → α) (test : ℕ → {q // q ∈ cells d} → ρ)
    (rep : ∀ i, Represents (fun q => ranges (test i q)) d (p i))
    (sep : ∀ i j, i ≠ j → ∀ r s, p i r ≠ p j s)
    (iso : ∀ i j, i ≠ j → ∀ q r, ¬ ranges (test i q) (p j r))
    {ε : ℝ} (he : 0 < ε) (hs : ε*t*2^d ≤ 1/2) (ht : 0 < t) :
    ∃ P : Finset α, P.Nonempty ∧ ∀ N, StrongNet ranges ε P N →
      (t:ℝ)*(((labels d).card : ℝ)/2) ≤ N.card := by
  let P := fun i => (labels d).image (p i)
  have size : ∀ i, (P i).card = (labels d).card :=
    fun i => card_image_of_injOn (rep i).inj
  have hsep : ∀ i j, i ≠ j → Disjoint (P i) (P j) := by
    intro i j h
    rw [disjoint_left]
    intro x hx hy
    obtain ⟨r,_,rfl⟩ := mem_image.mp hx
    obtain ⟨s,_,e⟩ := mem_image.mp hy
    exact sep i j h r s e.symm
  have hiso : ∀ i j, i ≠ j → ∀ q, ∀ x ∈ P j, ¬ ranges (test i q) x := by
    intro i j h q x hx
    obtain ⟨r,_,rfl⟩ := mem_image.mp hx
    exact iso i j h q r
  have both := independent_copies (t := t) (ε := ε) P test size hsep hiso
    (fun i => (rep i).half (by positivity) hs)
  refine ⟨_,?_,both.2⟩
  refine ⟨p 0 (0,0,0),mem_biUnion.mpr ⟨0,mem_range.mpr ht,?_⟩⟩
  exact mem_image.mpr ⟨_,mem_labels.mpr (by simp),rfl⟩

end
end EpsNets3D.BinaryGrid
