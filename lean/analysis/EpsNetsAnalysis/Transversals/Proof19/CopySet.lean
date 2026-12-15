module

public import EpsNetsAnalysis.Transversals.Proof19.NearLinear

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}

def many (L : Type) (R : I → J → Prop) (x : L × I) (y : L × J) :=
  x.1 = y.1 ∧ R x.2 y.2

theorem solvable (L : Type) (h : Solvable R) : Solvable (many L R) := by
  intro j
  obtain ⟨i,z⟩ := h j.2
  exact ⟨(j.1,i),rfl,z⟩

variable [Fintype I] [Fintype L]

theorem row (j : L × J) :
    req (many L R) j = (req R j.2).image (fun i => (j.1,i)) := by
  ext ⟨l,x⟩
  simp [many,eq_comm,and_comm]

theorem arity (h : ∀ j, (req R j).card ≤ k) (j : L × J) :
    (req (many L R) j).card ≤ k := by
  rw [row]
  exact card_image_le.trans (h _)

theorem unique_rows (h : Solvable R) (b : Function.Injective (req R)) :
    Function.Injective (req (many L R)) := by
  rintro ⟨u,i⟩ ⟨v,j⟩ e
  have w (x) : many L R x (u,i) ↔ many L R x (v,j) := by
    exact (mem_req (i:=x) (R:=many L R) (j:=(u,i))).symm.trans (by rw [e,mem_req])
  obtain ⟨y,p⟩ := h i
  have g : u=v := ((w (u,y)).mp ⟨rfl,p⟩).1
  subst v
  have t : i = j := b (by
    ext x
    simpa [many] using w (u,x))
  rw [t]

def part (A : Finset (L × I)) (l : L) := univ.filter fun i => (l,i) ∈ A

omit [Fintype L] in
theorem single {A : Finset (L × I)} (h : Cover (many L R) A) (l : L) :
    Cover R (part A l) := by
  intro j
  obtain ⟨⟨e,i⟩,a,u,p⟩ := h (l,j)
  change e=l at u
  subst e
  exact ⟨i,mem_filter.mpr ⟨mem_univ _,a⟩,p⟩

end
end EpsNets3D.Transversals.Hard.Reduce
