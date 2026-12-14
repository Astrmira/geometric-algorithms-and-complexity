module

public import EpsNetsAnalysis.Transversals.NetGraph.Core

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}


/-- 三种预算的语义。单源、有向和无向分别计一个行长、所有行长及去重边数。 -/
def SingleYes (d : I → I → ℝ) (s : I) (k : ℕ) : Prop :=
  ∃ s' : Finset I, Row d s s' ∧ s'.card ≤ k

variable [Fintype I] {k : ℕ}

def DirectedYes (d : I → I → ℝ) (k : ℕ) : Prop :=
  ∃ G, Directed d G ∧ mass G ≤ k

def UndirectedYes (d : I → I → ℝ) (k : ℕ) : Prop :=
  ∃ G, good d G ∧ cost G ≤ k

abbrev Table (I : Type) := I → I → I → Bool

def Exact (d : I → I → ℝ) (T : Table I) :=
  ∀ i j t, T i j t = true ↔ d j t < d i t

def rowBits (b : I → Bool) : Finset I := univ.filter fun i => b i = true

def lineOK (T : Table I) (i : I) (b : I → Bool) : Prop :=
  b i ≠ true ∧ ∀ t, t ≠ i → ∃ j, b j = true ∧ T i j t = true

def verifyOne (T : Table I) (i : I) (k : ℕ) (b : I → Bool) : Prop :=
  lineOK T i b ∧ (rowBits b).card ≤ k

def verifyDir (T : Table I) (k : ℕ) (b : I → I → Bool) : Prop :=
  (∀ i, lineOK T i (b i)) ∧ (∑ i, (rowBits (b i)).card) ≤ k

def verifyUndir (T : Table I) (k : ℕ) (b : I → I → Bool) : Prop :=
  (∀ i j, b i j = b j i) ∧ verifyDir T (2*k) b

variable {T : Table I}

theorem row_to_bits (S : Finset I) :
    rowBits (fun i => decide (i ∈ S)) = S := by ext; simp [rowBits]

theorem check_line (g : Exact d T) (i : I) (b : I → Bool) :
    lineOK T i b ↔ Row d i (rowBits b) := by
  unfold Exact at g
  simp only [lineOK,Row,rowBits,mem_filter,mem_univ,true_and,g]

theorem check_one (g : Exact d T) (i : I) :
    SingleYes d i k ↔ ∃ b, verifyOne T i k b := by
  simp only [verifyOne,check_line g]
  constructor
  · rintro ⟨S,m,n⟩
    exact ⟨fun i => decide (i ∈ S),by rw [row_to_bits];exact ⟨m,n⟩⟩
  rintro ⟨b,h⟩
  exact ⟨_,h⟩

theorem check_dir (g : Exact d T) :
    DirectedYes d k ↔ ∃ b, verifyDir T k b := by
  simp only [verifyDir,check_line g]
  constructor
  · rintro ⟨G,p,q⟩
    exact ⟨fun i j => decide (j ∈ G i),by simp only [row_to_bits];exact ⟨p,q⟩⟩
  rintro ⟨b,m,n⟩
  exact ⟨fun i => rowBits (b i),m,n⟩

theorem check_undir (g : Exact d T) :
    UndirectedYes d k ↔ ∃ b, verifyUndir T k b := by
  simp only [verifyUndir,verifyDir,check_line g]
  constructor
  · rintro ⟨G,p,q⟩
    refine ⟨fun i j => decide (j ∈ G.adj i),?_,?_⟩
    · intro i j; simp only [G.symm i j]
    simp only [row_to_bits]
    exact ⟨p,(twice G).symm.le.trans (Nat.mul_le_mul_left 2 q)⟩
  rintro ⟨b,s,g,k'⟩
  let G : Graph I := {
    adj := fun i => rowBits (b i)
    symm := fun i j => by simp only [rowBits,mem_filter,mem_univ,true_and,s i j]
    free := fun i => (g i).1 }
  refine ⟨G,g,?_⟩
  have h : total G ≤ 2*k := k'
  have q := twice G
  omega

/-- 证书位数与全部比较表的规模。 -/
theorem table_size (I : Type) [Fintype I] :
    Fintype.card (I × I) = Fintype.card I ^ 2 ∧
    Fintype.card (I × I × I) = Fintype.card I ^ 3 := by
  simp only [Fintype.card_prod]
  constructor <;> ring

end
end EpsNets3D.Transversals.NetGraph
