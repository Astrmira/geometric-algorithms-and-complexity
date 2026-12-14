module

public import EpsNetsAnalysis.Transversals.Remaining.WrongSide

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {d : Stars.Task I} {D : I → I → ℝ}
  {G : NetGraph.Graph I} {V : Finset I} {z : I}

-- 向同一目标严格下降的首步不可能在两个相反方向共用。
theorem starts (h : ∀ v ∈ V, ∃ u ∈ G.adj v, D u z < D v z) :
    V.card ≤ NetGraph.cost G := by
  let f := fun v => if m : v ∈ V then Classical.choose (h v m) else v
  have ok : ∀ v ∈ V, f v ∈ G.adj v ∧ D (f v) z < D v z := by
    intro v m
    rw [show f v = Classical.choose (h v m) by unfold f;rw [dite_eq_left m]]
    exact Classical.choose_spec (h v m)
  rw [← edge_cost]
  refine card_le_card_of_injOn (fun v => {v,f v}) (fun v m => edges_iff.mpr (ok v m).1) ?_
  intro v mv w mw e
  dsimp only at e
  by_contra n
  have a : v ∈ ({w,f w} : Finset I) := by rw [← e];simp
  have b : w ∈ ({v,f v} : Finset I) := by rw [e];simp
  have i := mem_singleton.mp ((mem_insert.mp a).resolve_left n)
  have j := mem_singleton.mp ((mem_insert.mp b).resolve_left (Ne.symm n))
  have x := (ok v mv).2
  have y := (ok w mw).2
  rw [← j] at x
  rw [← i] at y
  exact x.not_ge y.le

theorem connected (g : NetGraph.good D G) (z : I) :
    Fintype.card I ≤ NetGraph.cost G + 1 := by
  have c := starts (D:=D) (G:=G) (z:=z) (V:=univ.erase z)
    (fun v m => (g v).2 z (mem_erase.mp m).1.symm)
  have u := card_erase_add_one (mem_univ z)
  rw [card_univ] at u
  omega

def blocked (D : I → I → ℝ) (S : Graph I) (z : I) :=
  univ.filter fun v => v ≠ z ∧ ∀ u, {v,u} ∈ S → D v z ≤ D u z

theorem forced_count (g : NetGraph.good D G) (z : I) :
    (blocked D (edges (NetGraph.rest D G)) z).card ≤ NetGraph.cost (NetGraph.forced D) := by
  apply starts (D:=D) (z:=z)
  intro v m
  obtain ⟨a,b⟩ := (mem_filter.mp m).2
  obtain ⟨u,r,p⟩ := (g v).2 z a.symm
  refine ⟨u,?_,p⟩
  by_contra n
  exact p.not_ge (b u (edges_iff.mpr (mem_sdiff.mpr ⟨r,n⟩)))

theorem pair_frozen (s : d.serve S) (D : I → I → ℝ) (n : z ∉ low d S) :
    (paired d S).card ≤ (blocked D S z ∩ vertices S).card := by
  have one : ∀ e ∈ paired d S, ∃ v ∈ blocked D S z ∩ vertices S, incident S v = {e} := by
    intro e m
    obtain ⟨me,l⟩ := mem_filter.mp m
    obtain ⟨v,mv,b⟩ := exists_min_image e (fun i => D i z)
      (card_pos.mp (show 0 < e.card by rw [d.simple e (s.1 me)]; decide))
    have i : incident S v = {e} :=
      (eq_of_subset_of_card_le (singleton_subset_iff.mpr (inc.mpr ⟨me,mv⟩))
        (by rw [card_singleton,low_row s (l mv)])).symm
    refine ⟨v,mem_inter.mpr ⟨mem_filter.mpr ⟨mem_univ _,fun t => n (t ▸ l mv),?_⟩,into me mv⟩,i⟩
    intro u r
    have t : {v,u} ∈ incident S v := inc.mpr ⟨r,by simp⟩
    rw [i,mem_singleton] at t
    exact b _ (by rw [← t]; simp)
  let f := fun e => if m : e ∈ paired d S then Classical.choose (one e m) else z
  have b : ∀ e ∈ paired d S, f e ∈ blocked D S z ∩ vertices S ∧ incident S (f e) = {e} := by
    intro e m
    unfold f; rw [dite_eq_left m]
    exact Classical.choose_spec (one e m)
  refine card_le_card_of_injOn f (fun e m => (b e m).1) ?_
  intro x a y r t
  have w := (b x a).2
  rw [t,(b y r).2] at w
  exact (singleton_inj.mp w).symm

end
end EpsNets3D.Transversals.Choice
