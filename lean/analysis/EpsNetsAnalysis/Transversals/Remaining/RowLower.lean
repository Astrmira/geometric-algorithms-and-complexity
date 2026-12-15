module

public import EpsNetsAnalysis.Transversals.Remaining.RowLists
public import EpsNetsAnalysis.Transversals.Remaining.SideLists

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {R n k h : ℕ} {J T : Type} [Fintype J] [Fintype T] (L : Layout R n k h J T)

variable {S : Finset (Sites R n k T)} {i : Fin R}

theorem Layout.root_lower (r : Row (metricZ L.place) (.inl i) S)
    (b : S.card ≤ (adj i).card+k) : L.input.clique := by
  obtain ⟨A,asub,acard,a⟩ := L.sides r
  have q : (S \ A).card ≤ k := by rw [card_sdiff_of_subset asub,acard];omega
  obtain ⟨z,p⟩ := L.cage.protect i (rootList (S \ A)) ((roots_le _).trans q)
  obtain ⟨j,f⟩ := unused_copy q
  apply Input.to_clique ((vertices_le _).trans q)
  intro t
  obtain ⟨u,m,w⟩ := r.2 (.inr (.inr (t,j,z))) (by simp)
  have step := less.mp w
  rcases u with u|v|⟨s,l,y⟩
  · have bad : u ∈ rootList (S \ A) ∨ delta i u ≤ 2 := by
      by_cases d : Sum.inl u ∈ A
      · obtain ⟨u',e,h⟩ := a _ d
        rw [Sum.inl.inj e]
        exact .inr h
      exact .inl (mem_filter.mpr ⟨mem_univ _,mem_sdiff.mpr ⟨m,d⟩⟩)
    have ne : i ≠ u := by intro e;subst u; exact r.1 m
    exact ((L.protected i u z (p u ne bad) t j).asymm step).elim
  · have d : Sum.inr (.inl v) ∉ A := by
      intro m'
      obtain ⟨u',e,_⟩ := a _ m'
      cases e
    refine ⟨v,mem_filter.mpr ⟨mem_univ _,mem_sdiff.mpr ⟨m,d⟩⟩,?_⟩
    by_contra fail
    exact (L.bad_step i (.inl v) (.inr (t,j,z)) (misses _ _ _ _ _ fail)).asymm step
  have d : Sum.inr (.inr (s,l,y)) ∉ A := by
    intro m'
    obtain ⟨u',e,_⟩ := a _ m'
    cases e
  have ne := f s l y (mem_sdiff.mpr ⟨m,d⟩)
  exact ((L.bad_step i (.inr (s,l,y)) (.inr (t,j,z)) (pair_gap _ _ s t ne)).asymm step).elim
def budget (R k m : ℕ) := R*k+2*(R-1)+m^2

theorem Layout.all_upper (q : 0 < k) (p : L.input.clique) (r : 0 < R) :
    DirectedYes (metricZ L.place) (budget R k (Fintype.card (Core n k T))) := by
  choose U hu cu using L.root_upper q p
  choose V hv cv using L.core_upper ⟨0,r⟩
  let G := Sum.elim U V
  refine ⟨G,?_,?_⟩
  · rintro (i|v)
    · exact hu i
    exact hv v
  unfold mass budget
  rw [Fintype.sum_sum_type]
  have a := sum_le_sum (s:=univ) fun i _ => cu i
  have b := sum_le_sum (s:=univ) fun i _ => cv i
  rw [sum_add_distrib,adj_total r,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,add_comm] at a
  rw [sum_const,card_univ,smul_eq_mul,← pow_two] at b
  exact add_le_add a b

end
end EpsNets3D.Transversals.Parametric
