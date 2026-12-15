module

public import EpsNetsAnalysis.Transversals.Fan.Back
public import EpsNetsAnalysis.Transversals.Fan.Corner

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Service Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}

open Vander
variable {o s : ℝ}

variable {k₀ : Key}


def Wing (U : Finset I) (V Y : I → ℝ) (b : ℕ) : Class I :=
  fun S A => ∃ F : Panel b,F.covers U S V Y ∧ Solid F ∧ A ⊆ U ∧
    ∀ p ∈ A,F.valid (V p) (Y p) ∧ far F (V p)

def parts (U : Finset I) (V Y : I → ℝ) (B H n b : ℕ) :=
  either (Flat U V Y) (either (Front U V Y B H n) (Back U V Y B H b))

def tail (U : Finset I) (V Y : I → ℝ) (B H : ℕ) (k : Key) (F : Panel b) (x : I) :=
  x ∈ group U V B H k ∧ 0 < F.P.eval (peak U V B H k)+F.Q.eval (Y x) ∧
    0 ≤ F.P.eval (V x)+F.Q.eval F.D

theorem tail_back (s : F.covers U S V Y) (w : Solid F)
    (m : peak U V B H k₀ ∈ Set.Icc F.L F.R)
    (e : A.Nonempty) (h : ∀ x ∈ A,F.valid (V x) (Y x) ∧ far F (V x) ∧
      tail U V Y B H k₀ F x) :
    Back U V Y B H b S A := by
  obtain ⟨p,r⟩ := e
  obtain ⟨t,_,l,q,_⟩ := h p r
  obtain ⟨a,g⟩ := root w m t.2.1 q
  refine ⟨k₀,⟨p,group_sub l⟩,F,a,s.sub (group_sub.trans side_sub),g,
    fun _ d => (h _ d).2.2.1,?_⟩
  intro x d
  obtain ⟨v,f,k,u,c⟩ := h x d
  refine ⟨v,(mem_filter.mp k).2,?_,c,f⟩
  by_contra! z
  have : F.Q.eval (Y x) ≤ F.Q.eval a := F.second.monotoneOn v.2.1 g.in_y z
  linarith only [g.root,this,u]

theorem flat_clear (s : F.covers U S V Y) (r : o ∈ Set.Icc F.L F.R)
    (a : A ⊆ U) (h : ∀ x ∈ A,F.valid (V x) (Y x))
    (q : ∀ x ∈ A,V x < o ∧ F.P.eval o+F.Q.eval (Y x) ≤ 0) :
    Flat U V Y S A := by
  apply flat s a h
  intro x p y z
  have t : F.P.eval (V x) < F.P.eval o := F.first (h _ p).1 r (q _ p).1
  linarith only [(q _ z).2,t]

theorem flat_full (s : F.covers U S V Y) (a : A ⊆ U)
    (h : ∀ x ∈ A,F.valid (V x) (Y x))
    (q : ∀ x ∈ A,F.P.eval (V x)+F.Q.eval F.D < 0) :
    Flat U V Y S A := by
  apply flat s a h
  intro x p y z
  have r := (h y z).2.1
  have t : F.Q.eval (Y y) ≤ F.Q.eval F.D :=
    F.second.monotoneOn r ⟨r.1.trans r.2,le_rfl⟩ r.2
  linarith only [q _ p,t]

end
end EpsNets3D.Transversals.Fan
