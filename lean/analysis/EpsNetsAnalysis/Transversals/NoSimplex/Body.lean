module

public import EpsNetsAnalysis.Transversals.Copies.Projected

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}


abbrev Space (r : ℕ) := V × Aux r

def origin (r : ℕ) : Space r := (c0,0)

theorem dimension (r : ℕ) : finrank ℝ (Space r)=5+r+1 := by
  simp [Space,finrank_prod,V,Aux];omega

def body (G : Grid A n) (Z : I → Form (Aux r)) (a : Fin n × I) : Form (Space r) :=
  (G.proj a).coprod (Z a.2)

theorem eval_body (G : Grid A n) (Z : I → Form (Aux r)) (l : Fin n) (i : I)
    (x : Space r) : body G Z (l,i) x=G.Q l i x.1+Z i x.2 := rfl

theorem body_unit (G : Grid A n) (Z : I → Form (Aux r)) : UnitAt (body G Z) (origin r) := by
  rintro ⟨l,i⟩
  simp [eval_body,origin]

theorem slice_fit (G : Grid A n) (a : Spread (joint A.P Z) (5+r))
    (b : s.card ≤ 5+r) (l : Fin n) : Fit (body G Z) (slice l s) := by
  intro y
  obtain ⟨⟨x,v⟩,g⟩ := a s b (fun i => y (l,i))
  refine ⟨(restore A (centers G.D l) (G.η l) x,v),?_⟩
  rintro ⟨m,i⟩ p
  obtain ⟨rfl,h⟩ := slice_mem.mp p
  rw [eval_body,Grid.Q]
  simpa using g i h

def cert (G : Grid A n) (r : ℕ) (l : Fin n) (s : Finset I) : Space r := (G.design l s,0)

theorem designated (G : Grid A n) (a : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1)
    (e : s ∈ A.lines) (l : Fin n) : Wall (body G Z) (slice l s) (cert G r l s) := by
  have m := A.length s e
  obtain ⟨u,h,f⟩ := exists_subset_card_eq (show 5+r ≤ s.card by omega)
  have t := G.contact e l
  have v (i : Fin n × I) : body G Z i (cert G r l s)=G.proj i (G.design l s) := by
    simp [body,cert]
  refine wall_of_fit ⟨fun i => by rw [v];exact t.nonneg i,fun i => by rw [v,t.hit]⟩
    ?_ (slice_fit G a f.le l) (image_mono _ h) ?_
  · intro o
    have d : G.design l s=0 := congrArg Prod.fst o
    have j := A.lean s e
    rw [← restore_v A (centers G.D l) (G.η l) (A.normal s)] at j
    change 0 < A.v (G.design l s) at j
    rw [d,map_zero] at j
    exact lt_irrefl _ j
  rw [slice_size,f,dimension]

theorem body_full [Nonempty I] (G : Grid A n) (a : Spread (joint A.P Z) (5+r))
    (k : A.k=5+r+1) : Full (body G Z) := by
  obtain ⟨s,e,_⟩ := A.cover (Classical.arbitrary I)
  let l : Fin n := ⟨0,by have := G.count;omega⟩
  let m : Fin n := ⟨1,by have := G.count;omega⟩
  apply Full.of_wall (designated G a k e l)
  exact ⟨(m,Classical.arbitrary I),fun t => absurd (slice_mem.mp t).1 (by
    intro o
    have u := congrArg Fin.val o
    simp [m,l] at u)⟩

end
end EpsNets3D.Transversals.NoSimplex
