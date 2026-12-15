module

public import EpsNetsAnalysis.Transversals.Proof17.Halfspaces

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

/-- 在穿过指定两点的平面中取最浅的开侧。方向可正可负，也可穿过第三点。 -/
def Exposed (v : A → Space 3) (p q : A) (r : ℕ) :=
  p ≠ q ∧ ∃ a : Score, a ≠ 0 ∧ a (v p) = a (v q) ∧ (topAt v p a).card ≤ r

omit [DecidableEq A] in
theorem swap (h : Exposed v p q r) : Exposed v q p r := by
  obtain ⟨n,a,w,e,k⟩ := h
  exact ⟨n.symm,a,w,e.symm,by simpa only [topAt,e] using k⟩

omit [DecidableEq A] in
theorem more (h : Exposed v p q r) (t : r ≤ m) : Exposed v p q m := by
  obtain ⟨n,a,w,e,k⟩ := h
  exact ⟨n,a,w,e,k.trans t⟩

theorem avoid (g : General v univ) (h : Exposed v p q r) :
    ∃ a : Score, a ∈ LinearMap.ker (gapAt v p q) ∧ Clear (gapAt v p) (tieSide p q) a ∧
      (plusSet (gapAt v p) (tieSide p q) a).card ≤ r := by
  obtain ⟨n,a,w,e,k⟩ := h
  let U := Flat v a (a (v p))
  obtain ⟨⟨x,d⟩,j⟩ := g U (subset_univ _) ((flat_size g w _).trans (by decide))
    (fun i => if i=p ∨ i=q then 1 else 0)
  let y : Score := (innerSL ℝ x).toLinearMap
  have t (i) (m : a (v i) = a (v p)) : y (v i)+d = if i=p ∨ i=q then 1 else 0 :=
    j i (mem_filter.mpr ⟨mem_univ _,m⟩)
  have f : y (v p) + d = 1 := by simpa using t p rfl
  have b : y (v q) + d = 1 := by simpa using t q e.symm
  let L := fun u : ℝ => a+u • y
  have c (i) : Continuous (fun u => gapAt v p i (L u)) := by
    simp only [L,map_add,map_smul,smul_eq_mul]
    fun_prop
  have z : ∀ᶠ u : ℝ in 𝓝 0, ∀ i, gapAt v p i a ≠ 0 →
      (0 < gapAt v p i (L u) ∧ 0 < gapAt v p i a) ∨ gapAt v p i (L u) < 0 := by
    refine eventually_all.mpr fun i => ?_
    by_cases h : gapAt v p i a = 0
    · simp [h]
    rcases lt_or_gt_of_ne h with l|l
    · exact ((c i).continuousAt.eventually (eventually_lt_nhds
        (show gapAt v p i (L 0) < 0 by simpa [L]))).mono fun _ o _ => Or.inr o
    exact ((c i).continuousAt.eventually (eventually_gt_nhds
      (show 0 < gapAt v p i (L 0) by simpa [L]))).mono fun _ o _ => Or.inl ⟨o,l⟩
  obtain ⟨u,c,u0⟩ := ((z.filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0))).and
    (show ∀ᶠ u : ℝ in 𝓝[>] 0, 0 < u from self_mem_nhdsWithin)).exists
  have cases (i) (m : i ∈ tieSide p q) :
      (0 < gapAt v p i (L u) ∧ 0 < gapAt v p i a) ∨ gapAt v p i (L u) < 0 := by
    by_cases h : gapAt v p i a = 0
    · obtain ⟨r,l⟩ := tie_mem.mp m
      have s := t i (sub_eq_zero.mp h)
      simp only [l,r,or_self,ite_false] at s
      right
      rw [show gapAt v p i (L u) = gapAt v p i a + u*gapAt v p i y by simp [L],h,shift_eq]
      nlinarith
    exact c i h
  refine ⟨L u,?_,fun i m => (cases i m).elim (fun o => o.1.ne') (fun o => o.ne),
    (card_le_card ?_).trans k⟩
  · rw [LinearMap.mem_ker,shift_eq,sub_eq_zero]
    simp [L,e,show y (v q) = y (v p) by linarith]
  intro i l
  obtain ⟨m,r⟩ := mem_filter.mp l
  exact mem_filter.mpr ⟨mem_univ _,sub_pos.mp (((cases i m).resolve_right r.not_gt).2)⟩

end
end EpsNets3D.Transversals.Records.PairDepth
