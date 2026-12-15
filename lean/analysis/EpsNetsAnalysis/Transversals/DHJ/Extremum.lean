module

public import EpsNetsAnalysis.Transversals.DHJ.Mean

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


theorem av_unique [Nonempty X] {i j : Fintype X} (f : X → ℝ) :
    @av X i _ f = @av X j _ f := by cases Subsingleton.elim i j;rfl

abbrev Pool (A : Type) := (I : Type) → ((I → A) → ℝ) → Prop

def Closed (F : Pool A) :=
  ∀ {I J} {f},F I f → ∀ E : Chart A J I,F J (f ∘ E.read)

def Capped (F : Pool A) := ∀ {I} {f},F I f → ∀ x,f x ≤ 1

variable [Fintype A] [Nonempty A] {F : Pool A} {r : ℝ}

def Ceiling (F : Pool A) (I : Type) [Fintype I] (u : ℝ) :=
  ∀ f,F I f → av f ≤ u

def Level (F : Pool A) (u : ℝ) :=
  ∃ (I : Type) (_ : Fintype I),Ceiling F I u

theorem Level.mono (h : Level F u) (e : u ≤ v) : Level F v := by
  obtain ⟨I,k,t⟩ := h
  exact ⟨I,k,fun f m => (t f m).trans e⟩

def Sharp (F : Pool A) (δ : ℝ) :=
  (∀ u,u < δ → ¬Level F u) ∧ ∀ v,δ < v → Level F v

theorem sharp (h : Capped F) (e : ¬Level F u) :
    ∃ δ : ℝ,u ≤ δ ∧ Sharp F δ := by
  let S : Set ℝ := {v | Level F v}
  have n : S.Nonempty := ⟨1,Empty,inferInstance,fun _ p => av_upper (h p)⟩
  have m : u ∈ lowerBounds S := fun _ v => le_of_not_ge
    (fun l => e (Level.mono v l))
  refine ⟨sInf S,le_csInf n m,fun v t l => ?_,fun v t => ?_⟩
  · exact t.not_ge (csInf_le ⟨u,m⟩ (show v ∈ S from l))
  obtain ⟨w,p,q⟩ := exists_lt_of_csInf_lt n t
  exact Level.mono p q.le

theorem uniform_row (t : 0 < ε) [Fintype X] [Nonempty X] {g : X → ℝ}
    (s : ∀ x,g x ≤ δ+ε) (m : δ-ε < av g) (x : X) :
    δ-2*ε*size X < g x := by
  have a := single_le_sum (s:=univ) (f:=fun y => δ+ε-g y)
    (fun y _ => sub_nonneg.mpr (s y)) (mem_univ x)
  rw [sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul] at a
  rw [av_eq,lt_div_iff₀ (size_pos _)] at m
  unfold size at *
  linarith only [t,m,a]

theorem Sharp.rows (h : Sharp F δ) (q : Closed F) (X : Type) [Fintype X]
    (p : 0 < ε) : ∃ (Y : Type) (_ : Fintype Y) (f : (X ⊕ Y → A) → ℝ),
      F (X ⊕ Y) f ∧ Ceiling F Y (δ+ε) ∧ δ-ε < av f ∧
      ∀ x,δ-2*ε*size (X → A) < av (fun y => f (join x y)) := by
  obtain ⟨Y,k,g⟩ := h.2 (δ+ε) (by linarith)
  have n : ¬Ceiling F (X ⊕ Y) (δ-ε) :=
    fun a => h.1 _ (by linarith) ⟨_,inferInstance,a⟩
  unfold Ceiling at n
  push Not at n
  obtain ⟨f,m,t⟩ := n
  have a : δ-ε < av f := t.trans_eq (av_unique f)
  refine ⟨Y,k,f,m,g,a,uniform_row p ?_ ?_⟩
  · intro x
    have l := g _ (q m (Chart.right x))
    simp only [Function.comp_def,Chart.read,Chart.right_run,id] at l
    exact l
  · rwa [split_av] at a

end
end EpsNets3D.Transversals.DHJ
