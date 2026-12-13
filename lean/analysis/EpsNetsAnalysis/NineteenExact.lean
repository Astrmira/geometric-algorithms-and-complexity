/-
  All real open balls, threshold three. Four nested samples from note 57.
  One obstruction table gives all four lower bounds, and four Radon
  certificates give a common pairwise exclusion on the five omitted sites.
-/
module

public import EpsNetsAnalysis.NineteenData
public import Mathlib.Algebra.BigOperators.Group.Finset.Basic
public import Mathlib.Tactic.Linarith

@[expose] public section

namespace EpsNets3D.Nineteen
open Finset EpsNets3D.FiniteBallTables
noncomputable section
open scoped Classical

theorem nineteen_site_obstruction :
    (sites full).card = 19 ∧
      ∀ A ⊆ sites full, 6 ≤ A.card → ∃ B : ContinuousBall3 ℝ,
        ((sites full).filter B.contains).card = 3 ∧
          (sites full).filter B.contains ⊆ A := by
  obtain ⟨hn, hc, hv, ht⟩ := checked
  refine ⟨(card_sites hn).trans hc, ?_⟩
  intro A hA h6
  rw [← omitted_length hn A hA] at h6
  rcases trace_or_exception ht (flags A) h6 with ⟨b, hb, hsub⟩ | bad
  · exact realize hn A (of_decide_eq_true (List.all_eq_true.mp hv b hb)) hsub
  · simp at bad

private theorem site_mono {xs ys : List IntPt3} (h : ∀ x ∈ xs, x ∈ ys) :
    sites xs ⊆ sites ys := by
  intro p hp
  obtain ⟨x,hx,rfl⟩ := mem_image.mp hp
  exact mem_image.mpr ⟨x,List.mem_toFinset.mpr (h x (List.mem_toFinset.mp hx)),rfl⟩

private theorem clique_bound {xs : List IntPt3} (hc : clique xs)
    (B : ContinuousBall3 ℝ) (hm : ∀ i ∈ guards, ¬B.contains (embed (point i))) :
    ((sites xs).filter B.contains).card ≤ 1 := by
  apply card_le_one.mpr
  intro p hp q hq
  obtain ⟨hp,hp'⟩ := mem_filter.mp hp
  obtain ⟨hq,hq'⟩ := mem_filter.mp hq
  obtain ⟨x,hx,rfl⟩ := mem_image.mp hp
  obtain ⟨y,hy,rfl⟩ := mem_image.mp hq
  rcases hc x (List.mem_toFinset.mp hx) y (List.mem_toFinset.mp hy) with h | h
  · exact congrArg embed h
  unfold blocked at h
  obtain ⟨z,_,hz⟩ := List.any_eq_true.mp h
  rw [Bool.and_eq_true] at hz
  obtain ⟨ok,hs⟩ := hz
  have hpos : ∀ a ∈ z.1, B.containsInt (getPt3D full a.1) := by
    intro a ha
    change B.contains (embed (point a.1))
    rcases of_decide_eq_true (List.all_eq_true.mp hs _ ha) with e | e
    · rw [e]; exact hp'
    · rw [e]; exact hq'
  obtain ⟨j,hj,inB⟩ := radonCore_blocks_any_continuous_ballF full guards z B ok hpos
  exact (hm j hj inB).elim

private theorem missed (n : ℕ) (B : ContinuousBall3 ℝ)
    (hm : ¬∃ p ∈ sites (chosen n), B.contains p) :
    ((sites (sample n)).filter B.contains).card ≤ 2 := by
  have hguard : ∀ i ∈ guards, ¬B.contains (embed (point i)) := by
    intro i hi h
    apply hm
    have mem : point i ∈ chosen n :=
      List.mem_map.mpr ⟨i,List.mem_append_left _ hi,rfl⟩
    exact ⟨_,mem_image.mpr ⟨_,List.mem_toFinset.mpr mem,rfl⟩,h⟩
  have hsub : (sites (sample n)).filter B.contains ⊆
      (sites triangle).filter B.contains ∪ (sites pair).filter B.contains := by
    intro p hp
    obtain ⟨hp,hb⟩ := mem_filter.mp hp
    obtain ⟨x,hx,rfl⟩ := mem_image.mp hp
    have hx' := List.mem_toFinset.mp hx
    rw [sample,List.mem_append,List.mem_append] at hx'
    rcases hx' with h | h | h
    · exact (hm ⟨_,mem_image.mpr ⟨x,List.mem_toFinset.mpr h,rfl⟩,hb⟩).elim
    · exact mem_union_left _ (mem_filter.mpr ⟨mem_image.mpr
        ⟨x,List.mem_toFinset.mpr h,rfl⟩,hb⟩)
    · exact mem_union_right _ (mem_filter.mpr ⟨mem_image.mpr
        ⟨x,List.mem_toFinset.mpr h,rfl⟩,hb⟩)
  exact (card_le_card hsub).trans ((card_union_le _ _).trans
    (Nat.add_le_add (clique_bound two_cliques.1 B hguard)
                    (clique_bound two_cliques.2 B hguard)))

/-- The same five omitted sites work at all four sizes. -/
theorem integral_optimum (n : ℕ) (lo : 16 ≤ n) (hi : n ≤ 19) :
    (sites (sample n)).card = n ∧
    (StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (3/n)
      (sites (sample n)) (sites (chosen n)) ∧ (sites (chosen n)).card = n-5) ∧
    ∀ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (3/n)
      (sites (sample n)) S → n-5 ≤ S.card := by
  obtain ⟨h₁,h₂,h₃,h₄,h₅,_⟩ := sample_ok n lo hi
  have hs := (card_sites h₁).trans h₂
  have hpos : (0:ℝ) < n := by exact_mod_cast (show 0 < n by omega)
  have hsize : (3:ℝ)/n*(sites (sample n)).card = 3 := by
    rw [hs,div_mul_cancel₀ _ hpos.ne']
  refine ⟨hs,⟨⟨site_mono (fun _ h => List.mem_append_left _ h),?_⟩,
    (card_sites h₃).trans h₄⟩,?_⟩
  · intro B hB
    rw [hsize] at hB
    by_contra hm
    have h : 3 ≤ ((sites (sample n)).filter B.contains).card := by exact_mod_cast hB
    exact (by decide : ¬(3 ≤ 2)) (h.trans (missed n B hm))
  · intro S hS
    by_contra! hlt
    let Q := sites (sample n)
    have hQ : Q ⊆ sites full := site_mono h₅
    have ha : 6 ≤ (Q \ S).card := by
      rw [card_sdiff_of_subset hS.1,hs]
      omega
    obtain ⟨B, hc, hsub⟩ := nineteen_site_obstruction.2 (Q \ S) (sdiff_subset.trans hQ) ha
    have he : Q.filter B.contains = (sites full).filter B.contains := by
      apply Subset.antisymm
      · exact filter_subset_filter _ hQ
      · intro p hp
        exact mem_filter.mpr ⟨(mem_sdiff.mp (hsub hp)).1, (mem_filter.mp hp).2⟩
    obtain ⟨p,hp,hb⟩ := hS.2 B (by
      rw [hsize, show ((sites (sample n)).filter B.contains).card = 3 from (congrArg Finset.card he).trans hc]
      norm_num)
    exact (mem_sdiff.mp (hsub (mem_filter.mpr ⟨hQ (hS.1 hp),hb⟩))).2 hp

/-- Fractional feasibility at threshold three for every continuous open ball. -/
def FractionalThree (P : Finset (ℝ × ℝ × ℝ)) (w : ℝ × ℝ × ℝ → ℝ) : Prop :=
  (∀ p ∈ P, 0 ≤ w p) ∧ ∀ B : ContinuousBall3 ℝ,
    3 ≤ (P.filter B.contains).card → 1 ≤ ∑ p ∈ P.filter B.contains, w p

private def load (bs : List ScaledBall3) (p : IntPt3) : ℝ :=
  ((bs.filter fun b => inside b p).length : ℝ)

/-- Add one inequality per ball, keeping repeated balls with multiplicity. -/
private theorem dual_bound {ps : List IntPt3} (hn : ps.Nodup)
    {w : ℝ × ℝ × ℝ → ℝ} (hw : FractionalThree (sites ps) w)
    (bs : List ScaledBall3) (hv : ∀ b ∈ bs, valid ps b 3) :
    (bs.length : ℝ) ≤ ∑ p ∈ ps.toFinset, load bs p * w (embed p) := by
  induction bs with
  | nil => simp [load]
  | cons b bs ih =>
    obtain ⟨hd,hr,hsize⟩ := hv b List.mem_cons_self
    let B := scaledToContinuousBall (F := ℝ) b hd hr
    have tr : (sites ps).filter B.contains = sites (ps.filter (inside b)) :=
      continuous_trace ps b hd hr
    have h := hw.2 B (by rw [tr, card_sites (hn.filter _), hsize])
    have ht : (ps.filter (inside b)).toFinset =
        ps.toFinset.filter (fun p => inside b p = true) := by
      ext p
      simp
    rw [tr,sites,sum_image embed_injective.injOn,ht,sum_filter] at h
    have hrest := ih (fun c hc => hv c (List.mem_cons_of_mem _ hc))
    rw [List.length_cons,Nat.cast_add,Nat.cast_one]
    refine (add_le_add hrest h).trans_eq ?_
    rw [← sum_add_distrib]
    apply sum_congr rfl
    intro p _
    cases e : inside b p <;> simp [load,List.filter,e,add_mul]

theorem fractional_optimum (n : ℕ) (lo : 16 ≤ n) (hi : n ≤ 19) :
    (∃ w, FractionalThree (sites (sample n)) w ∧
      ∑ p ∈ sites (sample n), w p = (n:ℝ)/3) ∧
    ∀ w, FractionalThree (sites (sample n)) w →
      (n:ℝ)/3 ≤ ∑ p ∈ sites (sample n), w p := by
  obtain ⟨hn,hsize,_,_,_,hd,hv,hdeg⟩ := sample_ok n lo hi
  have hs := (card_sites hn).trans hsize
  constructor
  · refine ⟨fun _ => 1/3, ⟨fun _ _ => by norm_num, ?_⟩, ?_⟩
    · intro B hB
      rw [sum_const,nsmul_eq_mul]
      have h : (3:ℝ) ≤ ((sites (sample n)).filter B.contains).card := by exact_mod_cast hB
      linarith
    · rw [sum_const,nsmul_eq_mul,hs]
      ring
  · intro w hw
    have h := dual_bound hn hw (dual n) hv
    have sumLoad : ∑ p ∈ (sample n).toFinset, load (dual n) p * w (embed p) =
        3 * ∑ p ∈ sites (sample n), w p := by
      rw [sites,sum_image embed_injective.injOn,mul_sum]
      apply sum_congr rfl
      intro p hp
      rw [load, hdeg p (List.mem_toFinset.mp hp)]
      norm_num
    rw [hd,sumLoad] at h
    linarith

end
end EpsNets3D.Nineteen
