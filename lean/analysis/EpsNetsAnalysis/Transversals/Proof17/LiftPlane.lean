module

public import EpsNetsAnalysis.Transversals.Proof17.Degrees

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

omit [Fintype A] [DecidableEq A] in
theorem under (s : S.Nonempty) (h : Fan.facet v S) :
    ∃ a : Score, ∃ d : ℝ, (∀ i ∈ S, a (v i) = d) ∧ (∀ i ∉ S, a (v i) < d) := by
  obtain ⟨i,u⟩ := s
  obtain ⟨a,t,f⟩ := h
  exact ⟨a,a (v i),fun j m => t j m i u,fun j m => sub_pos.mp (f j m i u)⟩

omit [Fintype A] in
/-- 用缺一个顶点的支撑面逐点消去负值。其余顶点不变，外部点的值只增不减。 -/
theorem level_up (n : 2 ≤ T.card) (h : ∀ i ∈ T, Fan.facet v (T.erase i))
    (c : Score) (r : ℝ) (hc : ∀ i ∈ T, c (v i) ≤ r) :
    ∃ a : Score, ∃ d : ℝ, (∀ i ∈ T, a (v i) = d) ∧
      ∀ j ∉ T, c (v j) - r ≤ a (v j) - d := by
  suffices l : ∀ S ⊆ T, ∃ a : Score, ∃ d : ℝ,
      (∀ i ∈ T, a (v i) - d = if i ∈ S then 0 else c (v i) - r) ∧
      ∀ j ∉ T, c (v j) - r ≤ a (v j) - d by
    obtain ⟨a,d,t,u⟩ := l T Subset.rfl
    exact ⟨a,d,fun i m => sub_eq_zero.mp (by simpa [m] using t i m),u⟩
  intro S
  induction S using Finset.induction_on with
  | empty => exact fun _ => ⟨c,r,fun i _ => by simp,fun _ _ => le_rfl⟩
  | @insert i S f ih =>
    intro e
    obtain ⟨m,g⟩ := insert_subset_iff.mp e
    obtain ⟨a,d,t,u⟩ := ih g
    have ep : (T.erase i).Nonempty := card_pos.mp (by rw [card_erase_of_mem m];omega)
    obtain ⟨b,w,o,l⟩ := under ep (h i m)
    have p := sub_pos.mpr (l i (notMem_erase _ _))
    let z := (r-c (v i))/(w-b (v i))
    have z0 : 0 ≤ z := div_nonneg (sub_nonneg.mpr (hc i m)) p.le
    have eq : z*(w-b (v i)) = r-c (v i) := div_mul_cancel₀ _ p.ne'
    refine ⟨a-z • b,d-z*w,fun j y => ?_,fun j y => ?_⟩
    · simp only [LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul]
      by_cases bji : j = i
      · subst j
        have k := t i m
        rw [ite_eq_right f] at k
        rw [ite_eq_left (mem_insert_self ..)]
        linarith
      have k := o j (mem_erase.mpr ⟨bji,y⟩)
      rw [k,sub_sub_sub_cancel_right,t j y]
      simp [bji]
    simp only [LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul]
    have k := l j (fun h' => y (mem_erase.mp h').2)
    linarith [u j y,mul_le_mul_of_nonneg_left k.le z0]

omit [DecidableEq A] in
theorem unique_flat (g : General v univ) (n : 4 ≤ S.card) (a : Score)
    (r : ℝ) (t : ∀ i ∈ S, a (v i) = r) : ∀ j, a (v j) = r := by
  have z : a = 0 := by
    by_contra h
    have p : S ⊆ Flat v a r := fun i m => mem_filter.mpr ⟨mem_univ _,t i m⟩
    have := (card_le_card p).trans (flat_size g h _)
    omega
  obtain ⟨i,h⟩ := card_pos.mp (show 0 < S.card by omega)
  intro j
  rw [← t i h,z];rfl

theorem tetra (g : General v univ) (e : points v univ = univ)
    (n : T.card = 4) (h : ∀ i ∈ T, Fan.facet v (T.erase i)) :
    Fintype.card A ≤ 4 := by
  by_contra! b
  obtain ⟨p,_,o⟩ := exists_mem_notMem_of_card_lt_card
    (show T.card < (univ : Finset A).card by rw [card_univ,n];exact b)
  obtain ⟨c,H⟩ := (mem_filter.mp (show p ∈ points v univ by rw [e];simp)).2
  obtain ⟨q,j,m⟩ := exists_max_image T (fun i => c (v i)) (card_pos.mp (by omega))
  obtain ⟨a,d,t,u⟩ := level_up (by omega : 2 ≤ T.card) h c _ m
  have z := u p o
  rw [unique_flat g n.ge a d t p,sub_self] at z
  exact (sub_pos.mpr (H q (mem_univ _) (by rintro rfl;contradiction))).not_ge z

end
end EpsNets3D.Transversals.Records.Small
