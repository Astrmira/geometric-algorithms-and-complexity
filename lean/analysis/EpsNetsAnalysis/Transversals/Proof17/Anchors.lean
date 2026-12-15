module

public import EpsNetsAnalysis.Transversals.Proof17.Central

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

def above (w : A → E) (S : Finset A) (f : E →ₗ[ℝ] ℝ) := S.filter fun i => 0 < f (w i)

structure Shield (d k : ℕ) (w : A → E) (S T : Finset A) : Prop where
  sub : T ⊆ S
  count : T.card = d+1
  out : ∀ i ∈ T, vertex w S i
  off : ∀ f : E →ₗ[ℝ] ℝ, (above w S f).card ≤ k → ¬T ⊆ above w S f

theorem shield (g : Chart d w S) (a : 1 ≤ d) (y : (d+2)*k < S.card) (h : d+1 ≤ S.card) :
    ∃ T, Shield d k w S T := by
  obtain ⟨x,m,f⟩ := center g y
  obtain ⟨U,l,t,z⟩ := skeleton g a
  obtain ⟨Q,o,r,s⟩ := Caratheodory g l (t m)
  obtain ⟨T,v,n,e⟩ := exists_subsuperset_card_eq o r (g.big h l t)
  refine ⟨T,n.trans l,e,fun _ w => z _ (n w),?_⟩
  intro b k u
  have p : 0 < b x := by
    have w0 : w '' (Q:Set A) ⊆ {y | 0 < b y} := by
      rintro _ ⟨i,d,rfl⟩
      exact (mem_filter.mp (u (v d))).2
    exact convexHull_min w0 (convex_halfSpace_gt b.isLinear 0) s
  have q : b x ≤ 0 := by
    have w0 : w '' (↑(S \ above w S b) : Set A) ⊆ {y | b y ≤ 0} := by
      rintro _ ⟨i,d,rfl⟩
      obtain ⟨i1,i2⟩ := Finset.mem_sdiff.mp d
      exact le_of_not_gt fun j => i2 (mem_filter.mpr ⟨i1,j⟩)
    exact convexHull_min w0 (convex_halfSpace_le b.isLinear 0) (f _
      (filter_subset _ S) k)
  exact p.not_ge q

def counts (d k : ℕ) (w : A → E) (S : Finset A) :=
  (S.powersetCard d).filter fun T => ∃ f : E →ₗ[ℝ] ℝ,
    f ≠ 0 ∧ (∀ i ∈ T, f (w i)=0) ∧ (above w S f).card < k

omit [DecidableEq A] [FiniteDimensional ℝ E] in
theorem counted : Q ∈ counts d k w S ↔ Q ⊆ S ∧ Q.card = d ∧
    ∃ f : E →ₗ[ℝ] ℝ, f ≠ 0 ∧ (∀ i ∈ Q, f (w i)=0) ∧ (above w S f).card < k := by
  rw [counts,mem_filter,mem_powersetCard,and_assoc]

omit [FiniteDimensional ℝ E] in
theorem carry (h : Shield d k w S T) : counts d (k-d) w (S \ T) ⊆ counts d k w S := by
  intro Q m
  obtain ⟨u,t,b,n,e,v⟩ := counted.mp m
  refine counted.mpr ⟨u.trans sdiff_subset,t,b,n,e,?_⟩
  have i : above w S b ⊆ above w (S \ T) b ∪ (T ∩ above w S b) := by
    intro p k
    by_cases x : p ∈ T
    · exact mem_union_right _ (mem_inter.mpr ⟨x,k⟩)
    obtain ⟨r,s⟩ := mem_filter.mp k
    exact mem_union_left _ (mem_filter.mpr ⟨mem_sdiff.mpr ⟨r,x⟩,s⟩)
  have a := (card_le_card i).trans (card_union_le ..)
  have j := card_le_card (inter_subset_left (s₁:=T) (s₂:=above w S b))
  have c := h.count
  have z := h.off b (by omega)
  have y : (T ∩ above w S b).card ≠ T.card := fun l => z
    ((eq_of_subset_of_card_le inter_subset_left l.ge).ge.trans inter_subset_right)
  omega

end
end EpsNets3D.Transversals.Records.Peel
