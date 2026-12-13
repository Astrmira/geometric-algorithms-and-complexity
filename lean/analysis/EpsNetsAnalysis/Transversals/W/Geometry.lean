module

public import EpsNetsAnalysis.Transversals.W.Dyadic

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

/-- W1 的一般位置输入，包括达到最大深度的共点族。 -/
structure Scene (I : Type) where
  X : Span I
  Y : Span I
  gx : X.Generic
  gy : Y.Generic
  nc : ∀ i j, X.Inside i j → Y.Inside i j → i = j
  D : ℕ
  four : 4 ≤ D
  peak : ∃ C : Finset I, X.Common Y C ∧ C.card = D
  max : ∀ C, X.Common Y C → C.card ≤ D

variable {I : Type}

theorem scene_of [Fintype I] (X Y : Span I) (gx : X.Generic) (gy : Y.Generic)
    (nc : ∀ i j, X.Inside i j → Y.Inside i j → i = j)
    (ex : ∃ C, X.Common Y C ∧ 4 ≤ C.card) : ∃ g : Scene I, g.X = X ∧ g.Y = Y := by
  let A := univ.filter (X.Common Y)
  obtain ⟨C,c,h⟩ := ex
  obtain ⟨M,hm,top⟩ := exists_max_image A card ⟨C,mem_filter.mpr ⟨mem_univ _,c⟩⟩
  exact ⟨⟨X,Y,gx,gy,nc,M.card,h.trans (top C (mem_filter.mpr ⟨mem_univ _,c⟩)),
      ⟨M,(mem_filter.mp hm).2,rfl⟩,fun F hf => top F (mem_filter.mpr ⟨mem_univ _,hf⟩)⟩,rfl,rfl⟩

def Has (A : Span I) (i : I) (x : ℝ) := A.lo i ≤ x ∧ x ≤ A.hi i
def Wide (A : Span I) (i j : I) := A.lo i < A.lo j ∧ A.hi j < A.hi i

variable {A : Span I} {i j k : I} {x : ℝ}

theorem lo_mem (A : Span I) (i : I) : Has A i (A.lo i) := ⟨le_rfl,A.valid _⟩
theorem hi_mem (A : Span I) (i : I) : Has A i (A.hi i) := ⟨A.valid _,le_rfl⟩

theorem Has.overlap (h : Has A i x) (e : Has A j x) : A.Near i j :=
  ⟨h.1.trans e.2,e.1.trans h.2⟩

theorem Wide.ins (h : Wide A i j) : A.Inside j i := ⟨h.1.le,h.2.le⟩
theorem Wide.has (h : Wide A i j) (e : Has A j x) : Has A i x :=
  ⟨h.1.le.trans e.1,e.2.trans h.2.le⟩
theorem Wide.ne (h : Wide A i j) : i ≠ j := fun e => h.1.ne (congrArg A.lo e)

theorem Wide.trans (h : Wide A i j) (e : Wide A j k) : Wide A i k :=
  ⟨h.1.trans e.1,e.2.trans h.2⟩

theorem Wide.near (h : Wide A i j) : A.Near i j :=
  (h.has (lo_mem A j)).overlap (lo_mem A j)

theorem near_cases (h : A.Near i j) : Wide A i j ∨ Has A j (A.lo i) ∨ Has A j (A.hi i) := by
  by_cases a : A.lo j ≤ A.lo i
  · exact Or.inr (Or.inl ⟨a,h.1⟩)
  by_cases b : A.hi i ≤ A.hi j
  · exact Or.inr (Or.inr ⟨h.2,b⟩)
  exact Or.inl ⟨not_le.mp a,not_le.mp b⟩

theorem near_grow (h : A.Near i j) (e : Wide A k j) : A.Near i k :=
  ⟨h.1.trans e.2.le,e.1.le.trans h.2⟩

theorem near_swap (h : A.Near i j) : A.Near j i := ⟨h.2,h.1⟩

namespace Scene

variable (g : Scene I)

def ax (d : Bool) := if d then g.Y else g.X

def In (i : I) (x y : ℝ) := Has g.X i x ∧ Has g.Y i y

def Touch (i j : I) := g.X.Near i j ∧ g.Y.Near i j

def Over (d : Bool) (i j : I) := Wide (g.ax d) i j ∧ (g.ax (!d)).Near i j

def Cross (d : Bool) (i j : I) := Wide (g.ax d) i j ∧ Wide (g.ax (!d)) j i

variable {g} {d : Bool} {y : ℝ}

theorem Touch.symm (h : g.Touch i j) : g.Touch j i := ⟨near_swap h.1,near_swap h.2⟩

theorem Cross.over (h : g.Cross d i j) : g.Over d i j := ⟨h.1,near_swap h.2.near⟩

theorem Cross.rev (h : g.Cross d i j) : g.Cross (!d) j i := by
  exact ⟨h.2,by simpa using h.1⟩

theorem Over.comp (h : g.Over d i j) (e : g.Cross d j k) : g.Over d i k :=
  ⟨h.1.trans e.1,near_grow h.2 e.2⟩

theorem Over.only (h : g.Over d i j) : ¬Wide (g.ax (!d)) i j := by
  intro a
  apply h.1.ne
  symm
  cases d
  · exact g.nc _ _ h.1.ins a.ins
  · exact g.nc _ _ a.ins h.1.ins

theorem Over.ends (h : g.Over d i j) :
    Has (g.ax (!d)) j ((g.ax (!d)).lo i) ∨ Has (g.ax (!d)) j ((g.ax (!d)).hi i) :=
  (near_cases h.2).resolve_left h.only

theorem depth {C : Finset I} (h : ∀ i ∈ C, g.In i x y) : C.card ≤ g.D :=
  g.max C fun i hi j hj => ⟨(h i hi).1.overlap (h j hj).1,(h i hi).2.overlap (h j hj).2⟩

end Scene

end
end EpsNets3D.Transversals.W
