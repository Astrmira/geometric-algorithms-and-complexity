module

public import EpsNetsAnalysis.Transversals.Remaining.LayerRanks

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def visible (v : A → Space 3) (j : ℕ) :=
  univ.filter fun p => ∃ a, Ordered v a ∧ (topAt v p a).card ≤ j

omit [DecidableEq A] in
theorem visible_iff {j : ℕ} {p : A} : p ∈ visible v j ↔
    ∃ a, Ordered v a ∧ (topAt v p a).card ≤ j := by simp [visible]

omit [DecidableEq A] in
theorem general_injective (g : General v univ) : Function.Injective v :=
  fun _ _ z => g.inj (by decide) (mem_univ _) (mem_univ _) z

-- 把指定样本移到并列组之首，再排开其余各点。高于它的集合同原来完全相同。
theorem order_first (g : General v univ) (p : A) {a : Score} (n : a ≠ 0) :
    ∃ u, Ordered v u ∧ topAt v p u = topAt v p a := by
  let T := Flat v a (a (v p))
  have m : p ∈ T := mem_filter.mpr ⟨mem_univ _,rfl⟩
  obtain ⟨⟨x,d⟩,z⟩ := g T (subset_univ _) ((flat_size g n _).trans (by decide))
    (fun i => if i = p then 1 else 0)
  let b : Score := (innerSL ℝ x).toLinearMap
  have e (i) (l : i ∈ T) : b (v i)+d = if i = p then 1 else 0 := z i l
  let L := fun r : ℝ => a+r • b
  have c (i) : Continuous (fun r => gapAt v p i (L r)) := by
    simp only [L,map_add,map_smul,smul_eq_mul]
    fun_prop
  have up : ∀ᶠ r : ℝ in 𝓝 0, ∀ i, (a (v i) < a (v p) → L r (v i) < L r (v p)) ∧
      (a (v p) < a (v i) → L r (v p) < L r (v i)) := by
    refine eventually_all.mpr fun i => ?_
    rcases lt_trichotomy (a (v i)) (a (v p)) with e|e|e
    · have t := (c i).continuousAt.eventually (eventually_lt_nhds
        (show gapAt v p i (L 0) < 0 by simpa [L,shift_eq]))
      exact t.mono fun _ y => ⟨fun _ => sub_neg.mp y,fun t => (e.not_gt t).elim⟩
    · simp [e]
    have t := (c i).continuousAt.eventually (eventually_gt_nhds
      (show 0 < gapAt v p i (L 0) by simpa [L,shift_eq]))
    exact t.mono fun _ y => ⟨fun t => (e.not_gt t).elim,fun _ => sub_pos.mp y⟩
  obtain ⟨r,h,l⟩ := ((up.filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0))).and
    (show ∀ᶠ r : ℝ in 𝓝[>] 0, 0 < r from self_mem_nhdsWithin)).exists
  obtain ⟨u,k,o⟩ := order_score (general_injective g) (L r)
  refine ⟨u,o,?_⟩
  ext i
  simp only [topAt,mem_filter,mem_univ,true_and]
  refine ⟨fun y => lt_of_not_ge fun f => y.not_ge ?_,fun y => k _ _ ((h i).2 y)⟩
  by_cases b0 : i = p
  · subst i;exact le_rfl
  apply le_of_lt
  apply k
  rcases f.eq_or_lt with s|s
  · have t := e i (mem_filter.mpr ⟨mem_univ _,s⟩)
    rw [ite_eq_right b0] at t
    have w := e p m
    rw [ite_eq_left rfl] at w
    simp only [L,LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul,s]
    exact add_lt_add_right (mul_lt_mul_of_pos_left (by linarith) l) _
  exact (h i).1 s

end
end EpsNets3D.Transversals.Records
