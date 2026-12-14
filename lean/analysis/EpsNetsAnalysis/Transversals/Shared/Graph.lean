module

public import EpsNetsAnalysis.Transversals.Shared.Single

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {V : Type} [LinearOrder V] [Fintype V] {d : ℕ} {u : Bool} {P : V → Space d}


abbrev Dest (v : V) := {w : V // v ≠ w}
abbrev Demand (V : Type) := {a : V × V // a.1 ≠ a.2}

/-- 无向情形使用端点递增的唯一表示，有向情形保留两个方向。 -/
abbrev Link (V : Type) [LinearOrder V] (u : Bool) :=
  {a : V × V // a.1 ≠ a.2 ∧ (u = true → a.1 < a.2)}

def origin (j : Demand V) := j.val.1
def move (P : V → Space d) (v : V) (w : Dest v) := P w.val-P v
def goes (i : Link V u) (v w : V) :=
  (i.val.1=v ∧ i.val.2=w) ∨ (u=true ∧ i.val.2=v ∧ i.val.1=w)

def reacts (u : Bool) (v : V) : Finset (Link V u) :=
  univ.filter fun i => i.val.1=v ∨ (u=true ∧ i.val.2=v)

def step (P : V → Space d) (v : V) (i : Link V u) :=
  if i.val.1=v then P i.val.2-P v else
  if u=true ∧ i.val.2=v then P i.val.1-P v else 0

def graph (P : V → Space d) (u : Bool) (i : Link V u) (j : Demand V) :=
  edge (step P (origin j) i) (P j.val.2-P (origin j))

def fromSite (P : V → Space d) (v : V) := Eucl (move P v)

omit [Fintype V] [LinearOrder V] in
theorem shifted (h : Function.Injective P) (v : V) : Valid (move P v) :=
  fun i => sub_ne_zero.mpr (h.ne i.property.symm)

omit [Fintype V] in
theorem moves {i : Link V u} {v w : V} (g : goes i v w) :
    step P v i = P w-P v := by
  rcases g with ⟨rfl,rfl⟩|⟨e,rfl,rfl⟩
  · simp [step]
  simp [step,i.property.1,e]

omit [Fintype V] in
theorem link (v : V) (w : Dest v) (u : Bool) : ∃ i : Link V u, goes i v w.val := by
  by_cases b : u=true
  · rcases w.property.lt_or_gt with l|l
    · exact ⟨⟨(v,w.val),w.property,fun _ => l⟩,Or.inl ⟨rfl,rfl⟩⟩
    exact ⟨⟨(w.val,v),w.property.symm,fun _ => l⟩,Or.inr ⟨b,rfl,rfl⟩⟩
  exact ⟨⟨(v,w.val),w.property,fun k => (b k).elim⟩,Or.inl ⟨rfl,rfl⟩⟩

omit [Fintype V] in
theorem graph_iff {i : Link V u} {j : Demand V} :
    graph P u i j ↔ ∃ w, goes i (origin j) w ∧ dist (P w) (P j.val.2) <
      dist (P (origin j)) (P j.val.2) := by
  have eq (w : V) (a : goes i (origin j) w) : graph P u i j ↔
      dist (P w) (P j.val.2) < dist (P (origin j)) (P j.val.2) := by
    rw [graph,moves a,edge_iff,dist_sub_right,dist_zero_left,←dist_eq_norm,dist_comm (P j.val.2)]
  constructor
  · intro g
    by_cases m : i.val.1=origin j
    · have e : goes i (origin j) i.val.2 := Or.inl ⟨m,rfl⟩
      exact ⟨_,e,(eq _ e).mp g⟩
    by_cases n : u=true ∧ i.val.2=origin j
    · have e : goes i (origin j) i.val.1 := Or.inr ⟨n.1,n.2,rfl⟩
      exact ⟨_,e,(eq _ e).mp g⟩
    simp [graph,step,m,n,edge] at g
  rintro ⟨w,e,g⟩
  exact (eq _ e).mpr g

omit [Fintype V] in
theorem solvable_graph (h : Function.Injective P) (u : Bool) : Solvable (graph P u) := by
  intro j
  let k : Dest (origin j) := ⟨_,j.property⟩
  obtain ⟨i,g⟩ := link _ k u
  exact ⟨i,graph_iff.mpr ⟨k.val,g,by rw [show k.val=j.val.2 from rfl,dist_self];exact dist_pos.mpr (h.ne j.property)⟩⟩

theorem linked_graph (P : V → Space d) (u : Bool) :
    linked (graph P u) origin (reacts u) := by
  intro i j e
  refine mem_filter.mpr ⟨mem_univ _,?_⟩
  obtain ⟨w,a,_⟩ := graph_iff.mp e
  rcases a with a|a
  · exact Or.inl a.1
  exact Or.inr ⟨a.1,a.2.1⟩

theorem double_graph (V : Type) [Fintype V] [LinearOrder V] (u : Bool) :
    Double (reacts (V:=V) u) := by
  intro i
  have a : touches (reacts u) i ⊆ {i.val.1,i.val.2} := by
    intro v b
    rcases (mem_filter.mp (mem_filter.mp b).2).2 with rfl|⟨_,rfl⟩ <;> simp
  exact (card_le_card a).trans (by simp [i.property.1])

end
end EpsNets3D.Transversals.Shared
