module

public import EpsNetsAnalysis.Transversals.NoSimplex.Body
public import EpsNetsAnalysis.Transversals.Segments.Weights

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

variable {x y : Space r}


def axis (r : ℕ) (k : Fin r) : Form (Space r) :=
  (LinearMap.proj k).comp (LinearMap.snd _ _ _)

theorem axis_nonzero (h : 0 < r) : ∃ k,axis r k ≠ 0 := by
  let k : Fin r := ⟨0,h⟩
  refine ⟨k,fun a => ?_⟩
  have l := DFunLike.congr_fun a (0,fun _ => 1)
  exact one_ne_zero (α:=ℝ) l

theorem axis_small : Segments.Small (axis r) x ↔ x.2=0 :=
  ⟨fun a => funext a,fun h i => congrFun h i⟩

theorem body_winners (h : Touch (body G Z) S x) (b : S.card<n) : Winners G x.1 S := by
  refine ⟨b,?_,?_⟩
  · intro l i e m
    have p := h.zero e
    have q := h.nonneg (m,i)
    rw [eval_body] at p q
    linarith only [p,q]
  intro v w l i e m
  have o := h.zero e
  rw [eval_body] at o
  apply (h.hit _).mp
  rw [eval_body,flat_all v w m l i]
  exact o

theorem small_body (h : Touch (body G Z) S x) (a : x ≠ 0) (v : Segments.Small (axis r) x)
    (b : S.card<n) (e : 6 ≤ S.card) : S.card=A.k := by
  have g := axis_small.mp v
  have p (i) : body G Z i x=G.proj i x.1 := by simp [body,g]
  have f : Touch G.proj S x.1 := ⟨fun i => by rw [← p];exact h.nonneg i,
    fun i => by rw [← p,h.hit]⟩
  exact projected f b e (fun m => a (Prod.ext m g))

theorem local_vertex (G : Grid A n) (Z : I → Form (Aux r)) (l : Fin n) (i : I) :
    ∃ y,∀ j,j ≠ i → body G Z (l,i) y < body G Z (l,j) y := by
  obtain ⟨x,e⟩ := A.extreme i
  refine ⟨(restore A (centers G.D l) (G.η l) x,0),fun j d => ?_⟩
  simpa [eval_body,Grid.Q] using e j d

end
end EpsNets3D.Transversals.NoSimplex
