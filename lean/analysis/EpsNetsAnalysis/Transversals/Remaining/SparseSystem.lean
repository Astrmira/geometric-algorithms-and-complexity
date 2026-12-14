module

public import EpsNetsAnalysis.Transversals.Remaining.LiftBoard

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

abbrev Tri (X Y : Type) := Y → Pin → X

variable {X Y : Type} {A : Tri X Y} {S : Finset Y}

def Uses (A : Tri X Y) (r : Y) (x : X) := ∃ a, A r a = x
def Shared (A : Tri X Y) (S : Finset Y) (r : Y) (a : Pin) :=
  ∃ t ∈ S, t ≠ r ∧ Uses A t (A r a)
def Active (A : Tri X Y) (S : Finset Y) (r : Y) :=
  ∃ a b, a ≠ b ∧ Shared A S r a ∧ Shared A S r b

def Rigid (A : Tri X Y) (g : ℕ) :=
  ∀ S : Finset Y, S.card < g → (∀ y ∈ S, Active A S y) → S = ∅

def Regular (A : Tri X Y) [Fintype X] [Fintype Y] :=
  ∀ f : X → ℕ, ∑ r : Y, ∑ a, f (A r a) = 3 * ∑ x : X, f x

def Simple (A : Tri X Y) := ∀ r t, (∀ x, Uses A r x ↔ Uses A t x) → r=t

theorem active_away {y : Y} (act : Active A S y) (a : Pin) :
    ∃ b, b ≠ a ∧ Shared A S y b := by
  obtain ⟨b,c,n,m,k⟩ := act
  by_cases v : b=a
  · exact ⟨c,v ▸ n.symm,k⟩
  exact ⟨b,v,m⟩

theorem two_rows {r t : Y} (n : r ≠ t) (e : ∀ x, Uses A r x → Uses A t x)
    (_p : r ∈ S) (q : t ∈ S) : Active A S r := by
  exact ⟨0,1,by decide,⟨t,q,n.symm,e _ ⟨0,rfl⟩⟩,⟨t,q,n.symm,e _ ⟨1,rfl⟩⟩⟩

theorem Rigid.simple {g : ℕ} (p : 2 < g) (h : Rigid A g) : Simple A := by
  intro r t e
  by_contra n
  have y := h {r,t} (by simp [n,p]) (by
    intro u m
    rcases mem_insert.mp m with rfl|m
    · exact two_rows n (fun x => (e x).mp) (by simp) (by simp)
    rw [mem_singleton.mp m]
    exact two_rows (Ne.symm n) (fun x => (e x).mpr) (by simp) (by simp))
  simp at y

end
end EpsNets3D.Transversals.LongGap
