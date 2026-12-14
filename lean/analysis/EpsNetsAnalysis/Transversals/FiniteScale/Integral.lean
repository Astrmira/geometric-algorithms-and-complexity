module

public import EpsNetsAnalysis.Transversals.FiniteScale.Totals

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/-- 若强网避不开每个恰有七点的球，每个完整块中未选的点就不超过十一。 -/
theorem local_seven {S : Finset (ℝ × ℝ × ℝ)}
    (hs : StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (7/51) (sites sampleA) S)
    (i : ℕ) (hi : i < 3) :
    ((setA.group i).filter (flags (sites sampleA \ S))).length ≤ 11 := by
  let A := sites sampleA \ S
  let f := flags A
  change ((small.map (move i)).filter f).length ≤ 11
  rw [List.filter_map,List.length_map]
  by_contra! many
  rcases trace_or_exception seven_table (f ∘ move i) many with h|h
  · obtain ⟨b,hb,ht⟩ := h
    have g := List.all_eq_true.mp (List.all_eq_true.mp seven_translate
      i (List.mem_range.mpr hi)) b hb
    obtain ⟨hvalid,hmap⟩ := of_decide_eq_true g
    have hn := sampleA_checked.1
    have hc := (card_sites hn).trans sampleA_checked.2.1
    obtain ⟨B,he,hf⟩ := realize hn A hvalid (by
      intro p hp hin
      have hm := List.mem_filter.mpr ⟨hp,hin⟩
      rw [hmap] at hm
      obtain ⟨q,m,rfl⟩ := List.mem_map.mp hm
      exact ht q (List.mem_filter.mp m).1 (List.mem_filter.mp m).2)
    obtain ⟨x,hx,hz⟩ := hs.2 B (by rw [he,hc]; norm_num)
    exact (mem_sdiff.mp (hf (mem_filter.mpr ⟨hs.1 hx,hz⟩))).2 hx
  · simp at h

theorem lowerA (S : Finset (ℝ × ℝ × ℝ))
    (hs : StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (7/51) (sites sampleA) S) :
    18 ≤ S.card := by
  have hn := sampleA_checked.1
  have hc := (card_sites hn).trans sampleA_checked.2.1
  have h := omitted_length hn (sites sampleA \ S) sdiff_subset
  rw [card_sdiff_of_subset hs.1,hc] at h
  have a := local_seven hs 0 (by decide)
  have b := local_seven hs 1 (by decide)
  have c := local_seven hs 2 (by decide)
  rw [show sampleA.filter (flags (sites sampleA \ S)) =
    (setA.group 0).filter (flags (sites sampleA \ S)) ++
    (setA.group 1).filter (flags (sites sampleA \ S)) ++
    (setA.group 2).filter (flags (sites sampleA \ S)) by
      simp only [sampleA,List.filter_append],List.length_append,List.length_append] at h
  omega

theorem lowerB (S : Finset (ℝ × ℝ × ℝ))
    (hs : StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (8/115) (sites full) S) :
    36 ≤ S.card := by
  by_contra! h
  obtain ⟨B,hc,hd⟩ := fixed_eight.2 S hs.1 h
  obtain ⟨p,hp,hit⟩ := hs.2 B (by rw [fixed_eight.1,hc]; norm_num)
  exact disjoint_left.mp hd hp (mem_filter.mpr ⟨hs.1 hp,hit⟩)

theorem from_missed {ps N : List IntPt3} {n k : ℕ} (hn : ps.Nodup)
    (hlen : ps.length = n) (hp : 0 < n) (hsub : N.all (fun p => ps.contains p) = true)
    (hm : ∀ B, missed B N → (ps.filter (seen B)).length < k) :
    StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (k/n) (sites ps) (sites N) := by
  constructor
  · intro p m
    obtain ⟨a,ha,rfl⟩ := mem_image.mp m
    exact mem_image.mpr ⟨a, List.mem_toFinset.mpr
      (List.contains_iff_mem.mp (List.all_eq_true.mp hsub a (List.mem_toFinset.mp ha))),rfl⟩
  · intro B h
    have hn' : (n:ℝ) ≠ 0 := by exact_mod_cast hp.ne'
    rw [card_sites hn,hlen,div_mul_cancel₀ _ hn'] at h
    by_contra no
    have hmiss : missed B N := fun p m ht =>
      no ⟨_,mem_image.mpr ⟨p,List.mem_toFinset.mpr m,rfl⟩,ht⟩
    have eq : (sites ps).filter B.contains = sites (ps.filter (seen B)) := by
      ext p
      simp only [sites,mem_filter,mem_image,List.mem_toFinset,List.mem_filter,seen_iff]
      constructor
      · rintro ⟨⟨q,m,rfl⟩,hb⟩
        exact ⟨q,⟨m,hb⟩,rfl⟩
      · rintro ⟨q,⟨m,hb⟩,rfl⟩
        exact ⟨⟨q,m,rfl⟩,hb⟩
    rw [eq,card_sites (hn.filter _)] at h
    exact (not_le.mpr (hm B hmiss)) (by exact_mod_cast h)

end
end EpsNets3D.Transversals.FiniteScale
