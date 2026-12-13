module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Exterior

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {L : I → I → Prop} {f : I ⊕ J → ℝ × Space d}
  {p : J → Space d} {U : I → Space d}

structure Caps (R : I → J → Prop) (L : I → I → Prop)
    (U : I → Space d) (p : J → Space d) : Prop where
  inject : Function.Injective U
  exterior : ∀ i,1 < ‖U i‖
  unique : Function.Injective p
  unit : ∀ j,‖p j‖=1
  yes : ∀ i j, R i j → 1 < inner ℝ (U i) (p j)
  no : ∀ i j, ¬R i j → inner ℝ (U i) (p j) < 1
  cross : ∀ i k,L i k → ‖U k‖^2+1 < 2*inner ℝ (U i) (U k)

structure Induced (R : I → J → Prop) (L : I → I → Prop)
    (f : I ⊕ J → ℝ × Space d) : Prop extends Configuration f where
  target : ∀ i j, compare (source _) f (.inl i) (.inr j) ↔ R i j
  isolated : ∀ j k, compare (source _) f (.inr j) k ↔ Sum.inr j = k
  core : ∀ i k,L i k → compare (source _) f (.inl i) (.inl k)

def both (U : I → Space d) (p : J → Space d) : I ⊕ J → Space d := Sum.elim (pole ∘ U) p

theorem Caps.distinct (e : Caps R L U p) : Function.Injective (both U p) := by
  have l (i j) : pole (U i) ≠ p j := by
    intro h
    have z := Hyp.exterior (e.exterior i)
    rw [disk,h,e.unit] at z
    exact lt_irrefl _ z
  rintro (i|i) (j|j) g
  · change pole (U i) = pole (U j) at g
    congr 1
    apply e.inject
    rw [←pole_twice (beyond (e.exterior i)),g,pole_twice (beyond (e.exterior j))]
  · exact False.elim (l i j g)
  · exact False.elim (l j i g.symm)
  exact congrArg Sum.inr (e.unique g)

theorem Caps.geometry [Fintype I] [Fintype J] (e : Caps R L U p) :
    ∃ f : I ⊕ J → ℝ × Space d, Induced R L f := by
  have a : Valid (both U p) := by
    rintro (i|j)
    · exact pole_ne (beyond (e.exterior i))
    exact norm_pos_iff.mp (by change 0 < ‖p j‖;rw [e.unit];norm_num)
  have b : ∀ i, ‖both U p i‖ ≤ 1 := by
    rintro (i|j)
    · exact le_of_lt (Hyp.exterior (e.exterior i))
    exact (e.unit _).le
  obtain ⟨f,g⟩ := perturb a e.distinct b
  refine ⟨f,g.toConfiguration,?_,?_,?_⟩
  · intro i j
    obtain ⟨v,t⟩ := cap_sign (e.exterior i) (e.unit j)
    exact ⟨fun h => Classical.byContradiction fun u => g.no (.inl i) (.inr j) (t.mpr (e.no i j u)) h,
      fun h => g.yes (.inl i) (.inr j) (v.mpr (e.yes i j h))⟩
  · intro j k
    by_cases t : Sum.inr j = k
    · rw [←t];exact iff_of_true (g.toConfiguration.self _) rfl
    exact iff_of_false (g.no (.inr j) k (boundary (u:=both U p (.inr j)) (e.unit j) (e.distinct.ne t))) t
  intro i k h
  exact g.yes (.inl i) (.inl k) ((exterior_hit (e.exterior i) (e.exterior k)).mpr (e.cross _ _ h))

theorem Induced.lower [Fintype I] [Fintype J] (e : Induced R L f) (s : Solvable R) :
    opt R ≤ opt (compare (source _) f) := by
  choose z h using s
  obtain ⟨S,t,m⟩ := (show Solvable (compare (source _) f) from
    fun i => ⟨i,e.toConfiguration.self i⟩).attains
  have u : Cover R (S.image (Sum.elim id z)) := by
    intro j
    obtain ⟨i,v,b⟩ := t (.inr j)
    refine ⟨_,mem_image_of_mem _ v,?_⟩
    cases i with
    | inl i => exact (e.target _ _).mp b
    | inr i =>
      have l := Sum.inr.inj ((e.isolated _ _).mp b)
      subst i
      exact h _
  exact u.opt_le.trans (card_image_le.trans m.le)

end
end EpsNets3D.Transversals.Hyp
