/-
  A 66-point sample with threshold 10 and normalized size at least 100/33.
  The underlying comparisons are checked in MomentClusterData.
-/
module

public import EpsNetsAnalysis.MomentClusterData
public import Mathlib.Tactic.Linarith

@[expose] public section

namespace EpsNets3D.MomentClusters
open Finset EpsNets3D.FiniteBallTables

private def holes (f : IntPt3 → Bool) (i : ℕ) := ((block i).filter f).length

private theorem leaves_five {f : IntPt3 → Bool} {i : ℕ} (h : 5 ≤ holes f i) :
    ∃ a ∈ columns, ∀ p ∈ omitOne i a, f p = true := by
  let g := f ∘ site i
  let miss := columns.filter (fun a => ¬g a)
  have hn : columns.length = 6 := rfl
  have hc := List.length_eq_countP_add_countP g (l := columns)
  rw [List.countP_eq_length_filter, List.countP_eq_length_filter] at hc
  have hh : holes f i = (columns.filter g).length := by
    rw [holes, block, List.filter_map, List.length_map]
  have hsmall : miss.length ≤ 1 := by
    change columns.length = (columns.filter g).length + miss.length at hc
    omega
  have hw : ∃ a ∈ columns, ∀ b ∈ miss, b = a := by
    cases he : miss with
    | nil => exact ⟨0, by decide, by simp⟩
    | cons a l =>
      have hp : a ∈ miss := by rw [he]; exact List.mem_cons_self
      rw [he, List.length_cons] at hsmall
      have hl : l = [] := List.length_eq_zero_iff.mp (by omega)
      exact ⟨a, (List.mem_filter.mp hp).1, by simp [hl]⟩
  obtain ⟨a, ha, hall⟩ := hw
  refine ⟨a, ha, ?_⟩
  intro p hp
  obtain ⟨b, hb, rfl⟩ := List.mem_map.mp hp
  by_contra hn'
  have hb' : b ∈ miss :=
    List.mem_filter.mpr ⟨List.mem_of_mem_erase hb, decide_eq_true hn'⟩
  have hba := hall b hb'
  subst b
  exact List.Nodup.not_mem_erase (show columns.Nodup by decide) hb

private theorem one_per_pair {f : IntPt3 → Bool} {i j : ℕ}
    (hi : i ∈ rows) (hj : j ∈ rows) (hij : i < j)
    (hu : 5 ≤ holes f i) (hv : 5 ≤ holes f j) :
    ∃ b, valid full b 10 ∧ ∀ p ∈ full, inside b p = true → f p = true := by
  obtain ⟨a, ha, hleft⟩ := leaves_five hu
  obtain ⟨b, hb, hright⟩ := leaves_five hv
  obtain ⟨validity, ht⟩ := checks hi hj hij ha hb
  refine ⟨curveBall i j a b, validity, ?_⟩
  intro p hp hit
  have hm : p ∈ full.filter (inside (curveBall i j a b)) := List.mem_filter.mpr ⟨hp, hit⟩
  rw [ht, List.mem_append] at hm
  exact hm.elim (hleft p) (hright p)

private theorem at_most_four (f : IntPt3 → Bool) (xs : List ℕ)
    (h : ∀ i ∈ xs, holes f i ≤ 4) :
    ((xs.flatMap block).filter f).length ≤ 4*xs.length := by
  induction xs with
  | nil => simp
  | cons i tail ih =>
    have h1 := h i List.mem_cons_self
    have h2 := ih (fun j hj => h j (List.mem_cons_of_mem _ hj))
    rw [List.flatMap_cons, List.filter_append, List.length_append, List.length_cons]
    unfold holes at h1
    omega

private theorem at_most_one_extra (f : IntPt3 → Bool) (xs : List ℕ)
    (hn : xs.Nodup) (h : ∀ i ∈ xs, ∀ j ∈ xs, i ≠ j → 5 ≤ holes f i → 5 ≤ holes f j → False) :
    ((xs.flatMap block).filter f).length ≤ 4*xs.length+2 := by
  induction xs with
  | nil => simp
  | cons i tail ih =>
    obtain ⟨hi, ht⟩ := List.nodup_cons.mp hn
    rw [List.flatMap_cons, List.filter_append, List.length_append, List.length_cons]
    by_cases hu : 5 ≤ holes f i
    · have hb : ((block i).filter f).length ≤ 6 :=
        (List.length_filter_le _ _).trans (by simp [block, columns])
      have hs := at_most_four f tail (fun j hj =>
        Nat.le_of_not_gt (fun hv => h i List.mem_cons_self j (List.mem_cons_of_mem _ hj)
          (by intro eq; subst j; contradiction) hu hv))
      omega
    · have hs := ih ht (fun a ha b hb => h a (List.mem_cons_of_mem _ ha)
          b (List.mem_cons_of_mem _ hb))
      unfold holes at hu
      omega

noncomputable section
open scoped Classical

/-- All sets of at most 19 choices miss a ten-site open ball. -/
theorem lower_fixed :
    ∀ S ⊆ sites full, S.card < 20 → ∃ B : ContinuousBall3 ℝ,
      ((sites full).filter B.contains).card = 10 ∧
      Disjoint S ((sites full).filter B.contains) := by
  have hn := sample_ok.1
  have hc : (sites full).card = 66 := (card_sites hn).trans sample_ok.2
  intro S hS hs
  let A := sites full \ S
  let f := flags A
  have ha : 47 ≤ A.card := by
    dsimp [A]
    rw [card_sdiff_of_subset hS]
    omega
  have hm : (full.filter f).length = A.card := omitted_length hn A sdiff_subset
  have ex : ∃ b, valid full b 10 ∧ ∀ p ∈ full, inside b p = true → f p = true := by
    by_contra bad
    have h := at_most_one_extra f rows (by decide) (by
      intro i hi j hj ne hu hv
      rcases lt_or_gt_of_ne ne with hl | hg
      · exact bad (one_per_pair hi hj hl hu hv)
      · exact bad (one_per_pair hj hi hg hv hu))
    change (full.filter f).length ≤ 4*11+2 at h
    omega
  obtain ⟨b, vb, hit⟩ := ex
  obtain ⟨B, hsize, hsub⟩ := realize hn A vb hit
  refine ⟨B, hsize, disjoint_left.mpr ?_⟩
  intro p hp ht
  exact (mem_sdiff.mp (hsub ht)).2 hp

theorem threshold_ten :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 66 ∧
      ∀ S ⊆ P, S.card < 20 → ∃ B : ContinuousBall3 ℝ,
        (P.filter B.contains).card = 10 ∧ Disjoint S (P.filter B.contains) :=
  ⟨sites full, (card_sites sample_ok.1).trans sample_ok.2, lower_fixed⟩

/-- The normalized size is strictly above three in the prescribed window. -/
theorem above_three :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 66 ∧
      ∀ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (10/66) P S →
        (3:ℝ) < (10/66 : ℝ)*S.card := by
  obtain ⟨P, hP, h⟩ := threshold_ten
  refine ⟨P, hP, ?_⟩
  intro S hS
  have hs : 20 ≤ S.card := by
    by_contra! hlt
    obtain ⟨B, hc, hd⟩ := h S hS.1 hlt
    obtain ⟨p, hp, hit⟩ := hS.2 B (by rw [hP, hc]; norm_num)
    exact disjoint_left.mp hd hp (mem_filter.mpr ⟨hS.1 hp, hit⟩)
  have hs' : (20:ℝ) ≤ S.card := by exact_mod_cast hs
  linarith

end
end EpsNets3D.MomentClusters
