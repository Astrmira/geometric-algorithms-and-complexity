module

public import EpsNetsAnalysis.Transversals.Circle.Track

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable {T : Jumps p} {r n : ℕ}

def prev (p : I → ℝ) (S : Finset I) (y : I) (l : ℝ) :=
  S.filter fun i => 0 < arc (p i) (p y) ∧ arc (p i) (p y) < l

theorem Chart.pos (h : Chart p) (g : Function.Injective p) (z : i ≠ j) :
    0 < arc (p i) (p j) := by
  rcases opposite (p i) (p j) with e|e
  · linarith [(h j i).lt]
  exact (z (g e)).elim

theorem Track.most (h : Track T S r) (g : Function.Injective p) (y : I) :
    r-1 ≤ (prev p S y 2).card := by
  have a : (past T S y).erase y ⊆ prev p S y 2 := by
    intro i v
    obtain ⟨b,w⟩ := mem_erase.mp v
    obtain ⟨t,e⟩ := mem_filter.mp w
    exact mem_filter.mpr ⟨t,T.chart.pos g b,Jumps.near e⟩
  exact le_trans (by rw [←h.many y];exact pred_card_le_card_erase) (card_le_card a)

theorem Track.further (h : Track T S r) (g : Function.Injective p) (y : I)
    {l : ℝ} (d : l ≤ 4) (v : 2 ≤ r) (o : 2 ≤ l) :
    (prev p S y l).card + (r-1) ≤ (prev p S y (l+2)).card := by
  have b : (prev p S y l).Nonempty := by
    have s : prev p S y 2 ⊆ prev p S y l := by
      intro i u
      obtain ⟨w,t,z⟩ := mem_filter.mp u
      exact mem_filter.mpr ⟨w,t,z.trans_le o⟩
    exact card_pos.mp ((show 0 < r-1 by omega).trans_le ((h.most g y).trans (card_le_card s)))
  obtain ⟨c,u,m⟩ := exists_max_image _ (fun i => arc (p i) (p y)) b
  obtain ⟨_,q,k⟩ := mem_filter.mp u
  have w (i) (j : i ∈ prev p S c 2) :
      i ∈ prev p S y (l+2) ∧ arc (p c) (p y) < arc (p i) (p y) := by
    obtain ⟨s,t,z⟩ := mem_filter.mp j
    have e := arc_add (T.chart i c) (T.chart i y) (T.chart c y) (by linarith)
    exact ⟨mem_filter.mpr ⟨s,by linarith,by linarith⟩,by linarith⟩
  have a : Disjoint (prev p S y l) (prev p S c 2) :=
    disjoint_left.mpr fun i e t => (w i t).2.not_ge (m i e)
  apply (Nat.add_le_add le_rfl (h.most g c)).trans
  rw [←card_union_of_disjoint a]
  refine card_le_card (union_subset ?_ (fun i z => (w i z).1))
  intro i z
  obtain ⟨j,i',p⟩ := mem_filter.mp z
  exact mem_filter.mpr ⟨j,i',by linarith⟩

theorem Track.three (h : Track T S r) (g : Function.Injective p)
    (e : opt (ringCover p) = 3) : 7*r ≤ 3*S.card := by
  have b := h.fewer (n:=2) (by omega)
  by_cases v : 3 ≤ r
  · obtain ⟨y,o⟩ := h.cycle.ne
    have k := h.further g y (l:=2) (by norm_num) (by omega) (by norm_num)
    have l := h.further g y (l:=4) le_rfl (by omega) (by norm_num)
    have a : (prev p S y 6).card < S.card := by
      apply card_lt_card
      exact ⟨filter_subset ..,fun s => by have := (mem_filter.mp (s o)).2.1;simp at this⟩
    norm_num at k l
    have z := h.most g y
    omega
  omega

end
end EpsNets3D.Transversals.Circle
