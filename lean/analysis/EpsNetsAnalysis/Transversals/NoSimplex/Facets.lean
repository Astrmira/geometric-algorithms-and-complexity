module

public import EpsNetsAnalysis.Transversals.NoSimplex.Obstruction
public import EpsNetsAnalysis.Transversals.Polyhedral.Union

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

abbrev Sites (G : Grid A n) (Z : I → Form (Aux r)) := (Fin n × I) ⊕ Additions G Z

variable {U : Additions G Z → Form (Space r)}

def joined (G : Grid A n) (Z : I → Form (Aux r)) (U : Additions G Z → Form (Space r)) :
    Sites G Z → Form (Space r) := Sum.elim (body G Z) U

theorem join_unit (u : Good G Z U) : UnitAt (joined G Z U) (origin r) := by
  rintro (i|m)
  · exact body_unit G Z i
  exact u.unit m

def copyline (G : Grid A n) (Z : I → Form (Aux r)) (l : Fin n) (s : Finset I) :
    Finset (Sites G Z) := (slice l s).image Sum.inl

theorem join_design (u : Good G Z U) (z : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1)
    (h : s ∈ A.lines) (l : Fin n) :
    Wall (joined G Z U) (copyline G Z l s) (cert G r l s) := by
  have t := designated G z k h l
  unfold joined copyline
  convert wall_union t (u.inside _ (axis_small.mpr rfl) t.proper t.nonneg) using 1
  ext i
  simp

theorem join_vertices (u : Good G Z U) (z : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1) :
    ∀ a,Vertex (joined G Z U) a := by
  rintro (⟨l,i⟩|m)
  · obtain ⟨s,h,b⟩ := A.cover i
    obtain ⟨y,g⟩ := local_vertex G Z l i
    have a := join_design u z k h l
    have p : Sum.inl (l,i) ∈ copyline G Z l s :=
      mem_image_of_mem Sum.inl (slice_mem.mpr ⟨rfl,b⟩)
    refine vertex_in_face (y:=y) a.toTouch p ?_
    intro j f d
    obtain ⟨⟨m,t⟩,v,rfl⟩ := mem_image.mp f
    obtain ⟨rfl,_⟩ := slice_mem.mp v
    exact g t (fun e => d (by rw [e]))
  exact add_vertex (u.extreme m)

/-- 纯原顶点刻面由投影控制，混合刻面由平行的生成方向控制。 -/
theorem large_facets (u : Good G Z U) (k : A.k=5+r+1) (d : 0 < r) (a : 5+r < n)
    (s : Finset (Sites G Z)) (h : Facet (joined G Z U) s) : 5+r+1 ≤ s.card := by
  obtain ⟨x,h⟩ := h
  have e := h.size
  rw [dimension] at e
  by_contra! o
  have f : s.card=5+r := by omega
  have u' : Wall (Sum.elim (body G Z) U) s x := h
  have m := total_card s
  have v : (left s).card < n := by omega
  by_cases b : right s=∅
  · have y := wall_original u' b
    have p := u.exclude _ _ y (fun j => u'.nonneg (Sum.inr j))
    rw [b,card_empty] at m
    have g := small_body y.toTouch y.proper p v (by omega)
    omega
  have fit := u'.fits (by rw [dimension,f])
  obtain ⟨l,w⟩ := u.edge _ _ (added u'.toTouch) (nonempty_iff_ne_empty.mpr b) (fits_added fit)
  obtain ⟨y,g⟩ := indicator (original u'.toTouch) v (by omega)
  obtain ⟨q,r⟩ := fit (Sum.elim y (fun _ => 0))
  obtain ⟨j,t,c⟩ := g q (fun i e => r (.inl i) (mem_left.mp e))
  exact c (w _ t q (fun j e => r (.inr j) (mem_right.mp e)))

end
end EpsNets3D.Transversals.NoSimplex
