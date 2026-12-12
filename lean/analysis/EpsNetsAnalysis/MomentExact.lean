/-
  Exact integral and fractional optima for the 66 sites of note 54.
  Both problems quantify over all real open balls at threshold ten.
-/
module

public import EpsNetsAnalysis.MomentClusters
public import EpsNetsAnalysis.MomentUpper
public import Mathlib.Algebra.BigOperators.Group.Finset.Basic
public import Mathlib.Tactic.Linarith

@[expose] public section

namespace EpsNets3D.MomentClusters
open Finset EpsNets3D.FiniteBallTables
noncomputable section
open scoped Classical

/-- The chosen twenty endpoints meet every open ball on at least ten sites.
    In fact every ball they miss contains points of at most one cluster. -/
theorem endpoint_net :
    (sites endpoints).card = 20 ∧
    StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (10/66)
      (sites full) (sites endpoints) := by
  have hf : (sites full).card = 66 := (card_sites sample_ok.1).trans sample_ok.2
  refine ⟨(card_sites endpoints_ok.1).trans endpoints_ok.2.1, ?_, ?_⟩
  · intro x hx
    obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
    exact mem_image.mpr ⟨p, List.mem_toFinset.mpr (endpoints_ok.2.2 _ (List.mem_toFinset.mp hp)), rfl⟩
  intro B hB
  by_contra hn
  have hmiss : ∀ r ∈ endpoints, ¬B.contains (embed r) :=
    fun r hr h => hn ⟨embed r, mem_image.mpr ⟨r,List.mem_toFinset.mpr hr,rfl⟩,h⟩
  rw [hf] at hB
  have hcard : 10 ≤ ((sites full).filter B.contains).card := by
    rw [show (10/66:ℝ)*↑(66:ℕ) = 10 by norm_num] at hB
    exact_mod_cast hB
  obtain ⟨x,hx⟩ := card_pos.mp (Nat.lt_of_lt_of_le (by decide : 0 < 10) hcard)
  obtain ⟨hx,hb⟩ := mem_filter.mp hx
  obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
  obtain ⟨i,hi,hp⟩ := List.mem_flatMap.mp (List.mem_toFinset.mp hp)
  have hsub : (sites full).filter B.contains ⊆ sites (block i) := by
    intro y hy
    obtain ⟨hy,hy'⟩ := mem_filter.mp hy
    obtain ⟨q,hq,rfl⟩ := mem_image.mp hy
    obtain ⟨j,hj,hq⟩ := List.mem_flatMap.mp (List.mem_toFinset.mp hq)
    rcases lt_trichotomy i j with hij | rfl | hji
    · exact (cross_block_exclusion hi hj hij hp hq B hmiss hb hy').elim
    · exact mem_image.mpr ⟨q,List.mem_toFinset.mpr hq,rfl⟩
    · exact (cross_block_exclusion hj hi hji hq hp B hmiss hy' hb).elim
  have hsmall : (sites (block i)).card ≤ 6 := by
    exact card_image_le.trans ((List.toFinset_card_le _).trans (by simp [block, columns]))
  have := card_le_card hsub
  omega

/-- Real nonnegative weights on sample sites, with every heavy open ball covered. -/
def FractionalTen (w : ℝ × ℝ × ℝ → ℝ) : Prop :=
  (∀ p ∈ sites full, 0 ≤ w p) ∧ ∀ B : ContinuousBall3 ℝ,
    10 ≤ ((sites full).filter B.contains).card →
    1 ≤ ∑ p ∈ (sites full).filter B.contains, w p

private theorem total_as_list (w : ℝ × ℝ × ℝ → ℝ) {ps : List IntPt3}
    (hn : ps.Nodup) :
    ∑ p ∈ sites ps, w p = (ps.map (w ∘ embed)).sum := by
  unfold sites
  rw [sum_image embed_injective.injOn]
  exact List.sum_toFinset _ hn

private def mass (f : IntPt3 → ℝ) (i : ℕ) : ℝ := ((block i).map f).sum

/-- Omit a heaviest site to leave at most five sixths of a cluster's mass. -/
private theorem cheap_omission (f : IntPt3 → ℝ) (i : ℕ) :
    ∃ a ∈ columns, 6*((omitOne i a).map f).sum ≤ 5*mass f i := by
  let g := f ∘ site i
  obtain ⟨a,ha,hm⟩ := exists_max_image columns.toFinset g ⟨0, by decide⟩
  have h := List.mem_toFinset.mp ha
  have hsum := ((List.perm_cons_erase h).map g).sum_eq
  rw [List.map_cons, List.sum_cons] at hsum
  have hu := List.sum_le_length_nsmul (columns.map g) (g a) (by
    intro v hv
    obtain ⟨b,hb,rfl⟩ := List.mem_map.mp hv
    exact hm b (List.mem_toFinset.mpr hb))
  rw [List.length_map, show columns.length = 6 from rfl, nsmul_eq_mul] at hu
  refine ⟨a,h,?_⟩
  rw [omitOne, List.map_map, mass, block, List.map_map]
  change 6*((columns.erase a).map g).sum ≤ 5*(columns.map g).sum
  norm_num at hu
  linarith

private theorem paired_mass {w : ℝ × ℝ × ℝ → ℝ} (hw : FractionalTen w)
    {i j : ℕ} (hi : i ∈ rows) (hj : j ∈ rows) (hij : i < j) :
    6 ≤ 5 * (mass (w ∘ embed) i + mass (w ∘ embed) j) := by
  obtain ⟨a,ha,hu⟩ := cheap_omission (w ∘ embed) i
  obtain ⟨b,hb,hv⟩ := cheap_omission (w ∘ embed) j
  obtain ⟨⟨hd,hr,hc⟩,ht⟩ := checks hi hj hij ha hb
  let Q := curveBall i j a b
  let B := scaledToContinuousBall (F := ℝ) Q hd hr
  have tr : (sites full).filter B.contains = sites (full.filter (inside Q)) :=
    continuous_trace full Q hd hr
  have hf := sample_ok.1.filter (inside Q)
  have h := hw.2 B (by rw [tr, card_sites hf, hc])
  rw [tr, total_as_list w hf] at h
  change 1 ≤ ((full.filter (inside (curveBall i j a b))).map (w ∘ embed)).sum at h
  rw [ht, List.map_append, List.sum_append] at h
  linarith only [hu,hv,h]

private theorem sum_blocks (f : IntPt3 → ℝ) (xs : List ℕ) :
    ((xs.flatMap block).map f).sum = (xs.map (mass f)).sum := by
  induction xs with
  | nil => rfl
  | cons i xs ih =>
    rw [List.flatMap_cons, List.map_append, List.sum_append, ih, List.map_cons, List.sum_cons]
    rfl

/-- Four disjoint pairs and a triangle suffice for an exact fractional lower bound. -/
private theorem eleven (f : ℕ → ℝ)
    (h : ∀ i ∈ rows, ∀ j ∈ rows, i < j → 6 ≤ 5*(f i+f j)) :
    33/5 ≤ (rows.map f).sum := by
  rw [show rows = [0,1,2,3,4,5,6,7,8,9,10] from rfl]
  simp only [List.map_cons, List.map_nil, List.sum_cons, List.sum_nil]
  linarith only [
    h 0 (by decide) 1 (by decide) (by decide),
    h 2 (by decide) 3 (by decide) (by decide),
    h 4 (by decide) 5 (by decide) (by decide),
    h 6 (by decide) 7 (by decide) (by decide),
    h 8 (by decide) 9 (by decide) (by decide),
    h 9 (by decide) 10 (by decide) (by decide),
    h 8 (by decide) 10 (by decide) (by decide)]

theorem fractional_optimum :
    (∃ w, FractionalTen w ∧ ∑ p ∈ sites full, w p = 33/5) ∧
    ∀ w, FractionalTen w → 33/5 ≤ ∑ p ∈ sites full, w p := by
  have hc : (sites full).card = 66 := (card_sites sample_ok.1).trans sample_ok.2
  constructor
  · refine ⟨fun _ => 1/10, ⟨fun _ _ => by norm_num, ?_⟩, ?_⟩
    · intro B hB
      rw [sum_const, nsmul_eq_mul]
      have h : (10:ℝ) ≤ ((sites full).filter B.contains).card := by exact_mod_cast hB
      linarith
    · rw [sum_const, nsmul_eq_mul, hc]
      norm_num
  · intro w hw
    rw [total_as_list w sample_ok.1, full, sum_blocks]
    exact eleven _ (fun _ hi _ hj hij => paired_mass hw hi hj hij)

theorem integral_optimum :
    (sites full).card = 66 ∧
    (∃ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (10/66)
      (sites full) S ∧ S.card = 20) ∧
    ∀ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (10/66)
      (sites full) S → 20 ≤ S.card := by
  have hf : (sites full).card = 66 := (card_sites sample_ok.1).trans sample_ok.2
  refine ⟨hf, ⟨_, endpoint_net.2, endpoint_net.1⟩, ?_⟩
  intro S hS
  by_contra! hlt
  obtain ⟨B,hc,hd⟩ := lower_fixed S hS.1 hlt
  obtain ⟨p,hp,hit⟩ := hS.2 B (by rw [hf, hc]; norm_num)
  exact disjoint_left.mp hd hp (mem_filter.mpr ⟨hS.1 hp, hit⟩)

end
end EpsNets3D.MomentClusters
