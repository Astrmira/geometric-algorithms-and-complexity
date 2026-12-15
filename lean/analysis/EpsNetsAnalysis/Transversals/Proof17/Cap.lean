module

public import EpsNetsAnalysis.Transversals.Proof17.LiftPlane

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

def Clique (v : A → Space 3) (T : Finset A) :=
  ∀ ⦃i⦄, i ∈ T → ∀ ⦃j⦄, j ∈ T → i ≠ j → i ∈ nb v j

structure Rim (v : A → Space 3) (T : Finset A) : Prop where
  size : T.card = 3
  edges : Clique v T
  hidden : ¬Fan.facet v T

structure Cap (v : A → Space 3) (T U : Finset A) : Prop extends Rim v T where
  plane : ∃ a : Score, ∃ r : ℝ, (∀ i, a (v i) = r ↔ i ∈ T) ∧ (∀ i, r < a (v i) ↔ i ∈ U)

theorem Rim.walls (t : Rim v T) (i) (h : i ∈ T) : Fan.facet v (T.erase i) := by
  obtain ⟨x,y,n,l⟩ := card_eq_two.mp (show (T.erase i).card = 2 by
    rw [card_erase_of_mem h,t.size])
  rw [l]
  have q : ({x,y} : Finset A) ⊆ T := l ▸ erase_subset _ _
  exact (in_nb.mp (t.edges (q (by simp : x ∈ _) ) (q (by simp : y ∈ _)) n)).2

theorem Rim.cut (t : Rim v T) (g : General v univ) : ∃ U, Cap v T U := by
  obtain ⟨b⟩ := can_select v
  let D : Parts A 3 := ⟨T,mem_powersetCard.mpr ⟨subset_univ _,t.size⟩⟩
  exact ⟨high b D,t,rim b D,baseVal b D,
    fun i => ⟨fun h => Classical.byContradiction fun u => off_base g b (T:=D) u h,
      fun h => on_base b (T:=D) h⟩,fun i => by simp [high]⟩

theorem Cap.other (u : Cap v T U) : Cap v T (T ∪ U)ᶜ := by
  obtain ⟨a,r,m,l⟩ := u.plane
  refine ⟨u.toRim,-a,-r,fun i => by simp [m],fun i => ?_⟩
  rw [LinearMap.neg_apply,neg_lt_neg_iff,mem_compl,mem_union,← m,← l]
  exact ⟨fun f h => h.elim f.ne f.asymm,fun h => lt_of_le_of_ne
    (le_of_not_gt fun q => h (.inr q)) (fun q => h (.inl q))⟩

theorem Cap.ne (u : Cap v T U) : U.Nonempty := by
  obtain ⟨a,r,m,l⟩ := u.plane
  by_contra n
  apply u.hidden
  refine ⟨a,fun i hi j hj => ((m i).mpr hi).trans ((m j).mpr hj).symm,
    fun i hi j hj => ?_⟩
  rw [shift_eq,sub_pos,(m j).mpr hj]
  exact lt_of_le_of_ne (le_of_not_gt fun q => n ⟨i,(l i).mp q⟩) (mt (m i).mp hi)

theorem Cap.away (u : Cap v T U) (h : x ∈ U) : x ∉ T := by
  obtain ⟨_,_,m,l⟩ := u.plane
  exact fun q => ((l x).mpr h).ne' ((m x).mpr q)

theorem Cap.disjoint (u : Cap v T U) : Disjoint T U :=
  disjoint_left.mpr fun _ m h => u.away h m

theorem Cap.move (u : Cap v T U) (g : General v univ) (p : x ∈ U) (q : y ∈ (T ∪ U)ᶜ)
    {c : Score} {s : ℝ} (f : ∀ j ∈ T, c (v j) ≤ s) (a : s ≤ c (v x)) :
    c (v y) ≤ s := by
  obtain ⟨b,r,t,l⟩ := u.plane
  have yn := mem_compl.mp q
  have yl : b (v y) < r := lt_of_le_of_ne
    (le_of_not_gt fun h => yn (mem_union_right _ ((l y).mp h)))
    (fun h => yn (mem_union_left _ ((t y).mp h)))
  obtain ⟨d,k,m,o⟩ := level_up (by rw [u.size];decide) u.walls c s f
  let z := (d (v x)-k)/(b (v x)-r)
  have bp := sub_pos.mpr ((l x).mpr p)
  have dx := (sub_nonneg.mpr a).trans (o x (u.away p))
  have z0 : 0 ≤ z := div_nonneg dx bp.le
  have eq : z*(b (v x)-r) = d (v x)-k := div_mul_cancel₀ _ bp.ne'
  have nn : 4 ≤ (insert x T).card := by rw [card_insert_of_notMem (u.away p),u.size]
  have h := unique_flat g nn (d-z • b) (k-z*r) (fun i h => by
    simp only [LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul]
    rcases mem_insert.mp h with rfl|w
    · linarith
    rw [m i w,(t i).mpr w]) y
  simp only [LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul] at h
  linarith [o y (u.other.away q),mul_le_mul_of_nonneg_left yl.le z0]

end
end EpsNets3D.Transversals.Records.Small
